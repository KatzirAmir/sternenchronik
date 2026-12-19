let endReplay = () => {};

// Static, symbolic officer profiles, not likenesses.
function officer(side) {
  return `<svg class="officer" viewBox="0 0 48 54" aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" opacity=".4"/>
    <g transform="${side === "blue" ? "" : "translate(48 0) scale(-1 1)"}" fill="currentColor">
      <path opacity=".8" d="M13 20Q11 7 25 8Q35 9 34 20L38 26L35 27L34 33Q34 36 28 35L27 41L13 36L17 29Z"/>
      <path fill="#152637" d="M28 20L34 21L30 22M31 30L35 29L34 30M23 17L19 23Q14 18 17 26L20 28L18 34L12 30L10 17Q12 5 24 6Q35 6 36 17Z"/>
      ${side === "blue" ? '<path d="M11 20Q8 5 24 6Q36 5 36 16L32 13L33 17L27 13L25 17L23 14L19 21L17 18L13 24Z"/>' : '<path d="M9 17L7 11Q23 2 36 11L33 16L41 18L30 19L28 16Z"/>'}
      <path d="M1 54L4 45L13 40L12 34L27 38L31 44L43 50L45 54Z"/><path d="M11 40L27 45L33 54M6 46L12 44L16 46L10 48Z" fill="none" stroke="#162234"/>
    </g></svg>`;
}
function commandCard(side, force, faction) {
  const number = (value) => value.toLocaleString("en-US");
  return `<div class="command ${side}"><div>${officer(side)}<div><small>${faction}</small><strong>${force.commander}</strong></div></div>
    <dl>${[
      ["Ships", force.ships],
      ["Ships lost", force.lost],
      ["Deaths", force.dead],
      ["Casualties", force.casualties],
    ]
      .filter(([, count]) => count != null)
      .map(
        ([label, count]) =>
          `<div><dt>${label}</dt><dd>${number(count)}</dd></div>`,
      )
      .join("")}</dl></div>`;
}
function tacticalChart(phases) {
  const ships = [0, 1, 2, 3]
    .map((i) =>
      Array.from(
        { length: i + 1 },
        (_, j) =>
          `<path transform="translate(${2.6 - i * 1.85} ${(j - i / 2) * 1.75})" d="M1.05 0L-.85 -.59L-.5 0L-.85 .59Z"/>`,
      ).join(""),
    )
    .join("");
  return `<svg class="tactical" viewBox="0 0 100 60" aria-label="Schematic fleet positions" role="img">
    <defs><pattern id="sectorGrid" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" stroke="#adcaef" stroke-width=".08" opacity=".38" fill="none"/></pattern></defs>
    <path fill="url(#sectorGrid)" d="M0 0H100V60H0Z"/>
    <g stroke="#b1d4ff" opacity=".3" stroke-width=".09" fill="none"><path d="M0 30H100M50 0V60M20 0L80 60M20 60L80 0" stroke-dasharray=".5 1"/>
    ${[8, 16, 24, 32, 40].map((r) => `<circle cx="50" cy="30" r="${r}"/>`).join("")}</g>
    <g class="enclosure" fill="none" stroke="#f4cf86" stroke-width=".22" stroke-dasharray="1 1"><ellipse cx="50" cy="30" rx="16" ry="16"/></g>
    ${["blue", "green"].map((side) => `<g class="${side}">${phases[0][side].map(() => `<g class="unit"><path fill="none" stroke="currentColor" stroke-width=".35" stroke-dasharray=".8 .55"/><g fill="currentColor">${ships}</g></g>`).join("")}</g>`).join("")}
  </svg>`;
}
function battle(id) {
  const { place, year, title, phases } = eventsUC[id];
  const record = forces[place],
    last = phases.length - 1;
  const control = (name, symbol, label) =>
    `<button class="${name}" aria-label="${label}" title="${label}">${icon(symbol)}</button>`;
  show(
    title,
    `<div class="replay"><div class="plot">
    <div class="plot-label"><span>UC ${year} · ${place}</span><span>Fleet movements</span></div>
    ${tacticalChart(phases)}
    <div class="transport">${control("rewind", "history", "Restart")}${control("previous", "skip-back", "Previous phase")}${control("run", "play", "Play")}${control("next", "skip-forward", "Next phase")}
      <input aria-label="Replay position" type="range" min="0" max="${last}" step="0.01" value="0"><button class="rate" title="Playback speed">1×</button>
    </div>
    <div class="dispatch" aria-live="polite"><div class="kicker"></div><h3></h3><p></p></div>
    </div><div class="report"><div class="kicker">After-action report</div>
    ${commandCard("blue", record.blue, "Galactic Empire")}${commandCard("green", record.green, place === "Shiva" ? "Iserlohn Republic" : "Free Planets Alliance")}
    <p>${record.note}</p>
    <p>Formations and officer profiles are illustrative. <a href="${record.url}" target="_blank" rel="noopener noreferrer">Battle source ↗</a></p>
    <div class="row">${button("Campaigns", "swords", "Campaigns")}${button("jump:" + id, "map-pin", "Show on atlas")}</div></div></div>`,
  );
  const root = $(".replay"),
    slider = root.querySelector("input"),
    run = $(".run"),
    ring = $(".enclosure");
  const groups = ["blue", "green"].flatMap((side) =>
    Array.from(root.querySelectorAll("." + side + " .unit"), (node, i) => ({
      side,
      i,
      trail: node.firstElementChild,
      ships: node.lastElementChild,
    })),
  );
  let t = 0,
    phase = -1,
    speed = 1,
    playing = false,
    frame,
    previousTime;
  function draw(position) {
    t = Math.max(0, Math.min(last, position));
    const index = Math.floor(t),
      from = phases[index],
      to = phases[Math.min(index + 1, last)];
    const u = t - index,
      progress = u * u * (3 - 2 * u);
    slider.value = t;
    if (index !== phase) {
      phase = index;
      $(".dispatch .kicker").textContent = `Phase 0${index + 1} / 0${last + 1}`;
      $(".dispatch h3").textContent = from.title;
      $(".dispatch p").textContent = from.text;
      $(".previous").disabled = index === 0;
      $(".next").disabled = index === last;
      ring.style.opacity = Number(
        (place === "Astarte" && index === last) ||
          (place === "Amritsar" && [2, 3].includes(index)) ||
          (place === "Vermilion" && index === 3),
      );
    }
    for (const { side, i, trail, ships } of groups) {
      const [x, y] = from[side][i],
        [a, b] = to[side][i];
      const bend = i % 2 ? -0.16 : 0.16;
      const dx = a - x,
        dy = b - y,
        curve = progress * (1 - progress) * 2 * bend;
      const cx = x + progress * dx - dy * curve,
        cy = y + progress * dy + dx * curve;
      const [px, py] = phases[Math.max(0, index - 1)][side][i];
      const heading = (Math.atan2(cy - py, cx - px) * 180) / Math.PI;
      ships.setAttribute(
        "transform",
        `translate(${cx} ${cy}) rotate(${cx === px && cy === py ? (side === "blue" ? 0 : 180) : heading})`,
      );
      trail.setAttribute("d", `M${px} ${py}L${x} ${y}L${cx} ${cy}`);
    }
  }
  function tick(now) {
    draw(t + (Math.max(0, Math.min(100, now - previousTime)) * speed) / 7400);
    previousTime = now;
    if (t === last) play(false);
    else frame = requestAnimationFrame(tick);
  }
  function play(active) {
    cancelAnimationFrame(frame);
    playing = active;
    run.innerHTML = icon(active ? "pause" : "play");
    run.title = active ? "Pause" : "Play";
    run.setAttribute("aria-label", run.title);
    if (active) {
      if (t === last) draw(0);
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function seek(position) {
    play(false);
    draw(position);
  }
  run.onclick = () => play(!playing);
  $(".previous").onclick = () => seek(phase - 1);
  $(".next").onclick = () => seek(phase + 1);
  $(".rewind").onclick = () => seek(0);
  slider.oninput = () => seek(slider.valueAsNumber);
  $(".rate").onclick = (e) => {
    speed = speed === 2 ? 0.5 : speed * 2;
    e.currentTarget.textContent = speed + "×";
  };
  draw(0);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) play(true);
  endReplay = () => {
    cancelAnimationFrame(frame);
    endReplay = () => {};
  };
}
