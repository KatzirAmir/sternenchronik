const systemView = $("#system");
let clearOrbit;
const patrols = [
  ["Odin", "Geiersburg", "Iserlohn"],
  ["Van-Fleet", "Amritsar", "Geiersburg"],
  ["Heinessen", "Astarte", "Iserlohn"],
  ["Phezzan", "Rantemario", "Heinessen"],
  ["Doria", "Vermilion", "Heinessen"],
  ["El Facil", "Rantemario", "Shiva"],
  ["Tiamat", "Odin", "Earth"],
];
function drawFleets() {
  $("#fleets").innerHTML = !layers["Fleet routes"]
    ? ""
    : patrols
        .map((route, i) => {
          const points = route.filter(visible);
          if (points.length < 2) return "";
          const d =
            "M" +
            points.map((n) => systems[n].slice(0, 2).join(" ")).join(" L");
          const color = colors[control(points[0])];
          return `<path d="${d}" stroke="${color}" stroke-opacity=".24" fill="none"/>
      <g class="convoy" style="offset-path:path('${d}');animation-duration:${19 + i * 2}s;animation-delay:-${5 + i * 6}s;color:${color}">
        <path fill="url(#wake)" d="M-54 0L0 -1.4V1.4Z"/>
        <path fill="currentColor" stroke="currentColor" stroke-linejoin="round" d="M10 0L-4 -4L-2 0L-4 4Z M-5 -7l-9 -2 1 4Z M-5 7l-9 -2 1 4Z"/>
        <circle fill="white" r="2.3"/>
      </g>`;
        })
        .join("");
}
function illustration(name) {
  if (name === "Iserlohn")
    return '<img class="station" src="fortress.svg" alt="Iserlohn Fortress">';
  const slug = name.toLowerCase().replaceAll(" ", "-").replaceAll("'", "");
  return `<img src="worlds/${slug}.webp" alt="Artist’s impression of ${name}">`;
}
function enterSystem(name) {
  stop();
  clearOrbit?.();
  const campaign = current().find((e) => e.place === name && e.phases);
  if (name !== selected) selectNode(name);
  const [, , , type, description] = systems[name],
    owner = control(name);
  const marker = $(".node.selected").getBoundingClientRect();
  systemView.style.setProperty(
    "--origin",
    `${marker.x + marker.width / 2}px ${marker.y + marker.height / 2}px`,
  );
  systemView.style.setProperty("--c", colors[owner]);
  systemView.innerHTML = `<div class="scene">
    <div class="deep-space"></div>
    <div class="flight-bar">${button("leave", "arrow-left", "Return to atlas")}<span>UC ${year}</span>${button("guide", "info", "Guide")}</div>
    <div class="orbit">${illustration(name)}</div>
    <div class="briefing"><div class="kicker">${icon("orbit")} ${type}</div>
    <h2 id="system-title" style="--letters:${name.length}">${name}</h2>
    <div class="aff"><b class="dot"></b>${factions[owner]}</div>
    <p>${description}</p>
    <button class="cta" data-action="details">${icon("book-open")}View archive ${icon("arrow-right")}</button>
    ${campaign ? button("battle:" + eventsUC.indexOf(campaign), "swords", "Battle replay") : ""}</div>
    <div class="flight-bar">${button("onward:-1", "arrow-left", "Previous")}<small>Artist’s interpretation</small>${button("onward:1", "arrow-right", "Next")}</div>
  </div>`;
  clearOrbit = enliven(systemView.querySelector(".orbit"), name, owner);
  if (!systemView.open) systemView.showModal();
  else systemView.querySelector('[data-action="leave"]').focus();
}
systemView.onclose = () => {
  clearOrbit?.();
  clearOrbit = null;
  systemView.replaceChildren();
  if (!dialog.open) $(".approach")?.focus({ preventScroll: true });
};
systemView.onkeydown = (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight")
    actions.onward(e.key === "ArrowLeft" ? -1 : 1);
};
