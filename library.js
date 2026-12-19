const records = [
  [
    "Reinhard von Lohengramm",
    "Imperial commander",
    "A young admiral who treats speed as a way of creating local superiority. The court sees his rise as a question of patronage; his opponents must reckon with his timing.",
    "Astarte",
    1,
  ],
  [
    "Yang Wen-li",
    "Alliance commander",
    "An aspiring historian turned naval officer. Yang reads battles as political events: a withdrawal that saves lives can be worth more than the capture of an empty system.",
    "El Facil",
    1,
  ],
  [
    "Siegfried Kircheis",
    "Imperial commander",
    "A childhood friend of Reinhard and a trusted voice in his command. His ability to carry out an independent assignment makes him especially valuable when fleets divide.",
    "Odin",
    1,
  ],
  [
    "Jessica Edwards",
    "Civilian advocate",
    "A music teacher drawn into the debate over the price of war. Her challenge to the language of patriotic sacrifice puts civilian grief at the center of Alliance politics.",
    "Heinessen",
    3,
  ],
  [
    "Brünhild",
    "Imperial flagship",
    "Reinhard’s distinctive white flagship serves as a mobile headquarters. Its high visibility turns the ship into a rallying point as well as a command post.",
    "Astarte",
    2,
  ],
  [
    "Hyperion",
    "Alliance flagship",
    "The command ship of Yang’s Thirteenth Fleet. Its importance lies less in its guns than in the people gathered on the bridge.",
    "Iserlohn",
    7,
  ],
  [
    "Goldenbaum dynasty",
    "Imperial house",
    "A hereditary monarchy founded by Rudolf. Titles and landed wealth bind the nobility to the throne while giving great houses the means to contest its authority.",
    "Odin",
    0,
  ],
];
const section = $("section");
function show(title, html) {
  stop();
  endReplay();
  $("#popup").hidden = true;
  $("#dialogHead").innerHTML =
    `<h2>${title}</h2>${button("dismiss", "x", "", "Close")}`;
  section.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function row(action, title, tag) {
  return `<button class="row" data-action="${action}"><span>${title}</span><small>${tag} ›</small></button>`;
}
function timeline(entries) {
  return (
    entries
      .map(
        (e) =>
          `<article><div class="kicker">UC ${e.year} · ${e.place}</div><h3>${e.title}</h3><p>${e.text}</p><div class="row">${button("jump:" + eventsUC.indexOf(e), "map-pin", "Show on atlas")}${e.phases ? button("battle:" + eventsUC.indexOf(e), "swords", "Battle replay") : ""}</div></article>`,
      )
      .join("") || "<p>No entries available at this episode limit.</p>"
  );
}
function archive(query = "") {
  const matches = (n) => n.toLowerCase().includes(query.trim().toLowerCase());
  $("#results").innerHTML =
    keys
      .filter((n) => visible(n) && matches(n))
      .map((n) => row("file:" + n, n, systems[n][3]))
      .join("") +
      records
        .map(([name, type, , , ep], i) =>
          ep <= episode && matches(name) ? row("record:" + i, name, type) : "",
        )
        .join("") +
      available()
        .filter((e) => matches(e.title))
        .map((e) =>
          row("event:" + eventsUC.indexOf(e), e.title, "UC " + e.year),
        )
        .join("") || "<p>No matching records.</p>";
}
function search() {
  show(
    "Archives",
    '<input type="search" placeholder="Search archives" aria-label="Search systems, people, ships and events"><div id="results"></div>',
  );
  archive();
  $("section input").oninput = (e) => archive(e.target.value);
  $("section input").focus();
}
function dossier(n) {
  show(
    n,
    `<div class="kicker">${systems[n][3]} · UC ${year}</div><p>${systems[n][4]}</p>${row("node:" + n, "Locate on atlas", factions[control(n)])}${records.map(([name, type, , place, ep], i) => (place === n && ep <= episode ? row("record:" + i, name, type) : "")).join("")}<h3>Historical record</h3>${timeline(available().filter((e) => e.place === n))}`,
  );
}
function observatory() {
  const entries = current(),
    places = keys.filter(visible);
  show(
    "Observatory",
    `<div class="kicker">UC ${year} · Archive coverage</div><h3>Control of charted locations</h3><p>Counts include only named markers in this atlas, not the total territory or strength of each power.</p>${factions
      .map((name, i) => {
        const count = places.filter((n) => control(n) === i).length;
        return count
          ? `<div class="row"><span>${name}</span>${count}</div><div style="width:${(100 * count) / places.length}%;background:${colors[i]};height:5px;margin:8px 0 18px"></div>`
          : "";
      })
      .join(
        "",
      )}${row("Chronicle", "Chronicle entries through this year", entries.length)}${row("Campaigns", "Tactical records through this year", entries.filter((e) => e.phases).length)}${row("about", "How to read this chart", "Notes")}`,
  );
}
function shield() {
  show(
    "Spoiler settings",
    `<p>Choose the last episode you finished in the original 110-episode OVA. This limits events, tactical records, profiles and changes of control. The base map still shows location names and background lore.</p><label for="limit">Watched through</label><select id="limit">${Array.from({ length: 111 }, (_, i) => `<option value="${i}" ${i === episode ? "selected" : ""}>${i === 0 ? "Before episode 1" : i === 110 ? "All episodes" : `Episode ${i}`}</option>`).join("")}</select><button class="cta" data-action="save">${icon("shield-check")}Apply episode limit</button>`,
  );
}
function locate(name) {
  dialog.close();
  systemView.close();
  selectNode(name);
}
function guide() {
  show(
    "System guide",
    `<div class="kicker">${selected} · UC ${year}</div>
    <h3>Explore nearby worlds</h3>
    <p>Choose Previous or Next, or use the left and right arrow keys, to browse the locations available in this year.</p>
    <h3>Read the historical record</h3>
    <p>View archive opens profiles and events for this location. Your episode limit still applies. Close the panel or press Escape to come back here.</p>
    <h3>Replay a battle</h3>
    <p>Battle replay appears when a campaign has taken place here by the selected year. Use the arrows to step through dispatches, or drag the playhead to study a maneuver. The report covers the entire battle.</p>
    <h3>Return to the map</h3>
    <p>Return to atlas keeps your selection. Locate on atlas opens a specific location. Show on atlas also changes the year to the date of the event.</p>
    ${row("details", "View archive", selected)}
    ${row("about", "Chart notes", "Map and artwork")}`,
  );
}
const actions = {
  Atlas: () => {
    dialog.close();
    selected = null;
    reset();
    render();
  },
  Chronicle: () => show("Chronicle", timeline(available())),
  Campaigns: () =>
    show("Campaigns", timeline(available().filter((e) => e.phases))),
  Archives: search,
  Observatory: observatory,
  search,
  shield,
  save() {
    episode = +$("#limit").value;
    localStorage.setItem("episode", episode);
    dialog.close();
    setYear(Math.min(lastYear(), year));
  },
  layers() {
    $("#popup").hidden = !$("#popup").hidden;
  },
  in: () => magnify(1.25),
  out: () => magnify(0.8),
  reset,
  close: () => selectNode(null),
  dismiss: () => dialog.close(),
  details: () => dossier(selected),
  enter: () => enterSystem(selected),
  leave: () => systemView.close(),
  onward: (direction) => {
    const destinations = keys.filter(visible);
    const i = destinations.indexOf(selected);
    enterSystem(
      destinations[
        (i + Number(direction) + destinations.length) % destinations.length
      ],
    );
  },
  guide,
  file: dossier,
  node(n) {
    if (!dialog.open && selected === n) return enterSystem(n);
    locate(n);
  },
  jump(id) {
    const event = eventsUC[id];
    year = event.year;
    locate(event.place);
  },
  event: (id) => show("Chronicle", timeline([eventsUC[id]])),
  battle,
  record(id) {
    const [name, type, text, place] = records[id];
    show(
      name,
      `<div class="kicker">${type}</div><p>${text}</p>${visible(place) ? row("file:" + place, place, "Related location") : ""}${row("Archives", "Archives", "All records")}`,
    );
  },
  previous() {
    stop();
    step(-1);
  },
  next() {
    stop();
    step(1);
  },
  play: () => (timer ? stop() : play()),
  about() {
    show(
      "Chart notes",
      "<p>Die Sternenchronik is an unofficial historical atlas inspired by the original Legend of the Galactic Heroes OVA (1988–1997).</p><p>Planet illustrations, star positions, borders, trade routes and fleet movements are artistic interpretations, not canonical coordinates or recorded deployments. Frontiers show historical regions; colors and system markers indicate control at selected milestones. Early eras use later place names for orientation.</p><p>The timeline jumps between selected years of the Universal Calendar. Each marker shows the latest recorded situation for that year within your episode limit. Select a star to see its dossier, then choose Enter system or select the star again. Disable Fleet routes under Map layers to hide moving formations.</p>",
    );
  },
};
document.addEventListener("click", (e) => {
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!e.target.closest("#layers,#popup")) $("#popup").hidden = true;
  if (!action) return;
  const [name, ...args] = action.split(":");
  actions[name](...args);
});
dialog.addEventListener("close", () => {
  if (!dialog.open) endReplay();
});
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
document.onkeydown = (e) => {
  if (dialog.open || systemView.open) return;
  if (e.key === "Escape") {
    $("#popup").hidden = true;
    selectNode(null);
  }
  if (e.key === "/") {
    e.preventDefault();
    search();
  }
};
transport();
render();
