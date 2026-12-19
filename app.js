const $ = (s) => document.querySelector(s),
  icon = (name) =>
    `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const button = (action, img, label = "", title = label) =>
  `<button data-action="${action}" title="${title}" aria-label="${title}">${img ? icon(img) : ""}${label}</button>`;
const factions = [
  "Galactic Empire",
  "Free Planets Alliance",
  "Dominion of Phezzan",
  "Independent",
  "Galactic Federation",
];
const colors = ["#8cbdff", "#70e2c0", "#f4c77f", "#b4c1da", "#c4acff"];
const systems = {
  Odin: [
    298,
    387,
    0,
    "Capital",
    "At the heart of the Empire, the gardens and palaces of the Neue Sanssouci conceal a court where family rank can carry as much weight as a fleet.",
  ],
  Iserlohn: [
    808,
    355,
    0,
    "Fortress",
    "A vast spherical fortress guarding the Iserlohn Corridor, one of only two navigable passages between the Empire and the Alliance. Its main weapon is known as Thor’s Hammer.",
  ],
  Heinessen: [
    1337,
    390,
    1,
    "Capital",
    "Named for the leader of the Long March, the capital of the Alliance is home to the High Council and the seat of republican government.",
  ],
  Phezzan: [
    809,
    685,
    2,
    "Trade hub",
    "A merchant world in the second passage between the great powers. Credit, cargo and intelligence all travel through its port.",
  ],
  Geiersburg: [
    542,
    313,
    0,
    "Fortress",
    "An armored Imperial stronghold. Its massive cannon, the Vulture’s Claw, makes a direct assault a dangerous proposition.",
  ],
  Amritsar: [
    575,
    534,
    0,
    "Starzone",
    "A strategic concentration point on the Imperial side of the Iserlohn Corridor. Long supply lines make this region difficult for an invading fleet to hold.",
  ],
  Astarte: [
    1059,
    338,
    1,
    "Starzone",
    "A meeting point for fleets approaching the Alliance frontier. Open space offers little protection to a force caught in isolation.",
  ],
  "El Facil": [
    993,
    512,
    1,
    "Frontier world",
    "A civilian settlement near the frontier. Its exposed position makes evacuation planning as important as the local garrison.",
  ],
  Rantemario: [
    1283,
    608,
    1,
    "Starzone",
    "One of the approaches to the Alliance capital from the Phezzan side of the frontier.",
  ],
  Vermilion: [
    1492,
    142,
    1,
    "Starzone",
    "A remote stretch of Alliance space, far from the capital and the main supply depots.",
  ],
  Doria: [
    1204,
    112,
    1,
    "Starzone",
    "A strategic sector in the Alliance interior, within reach of forces operating around Heinessen.",
  ],
  Earth: [
    210,
    580,
    3,
    "Ancestral world",
    "The birthplace of humanity, now far from the political and economic centers of interstellar civilization.",
  ],
  "Van-Fleet": [
    434,
    685,
    0,
    "Starzone",
    "A frontier system of difficult terrain, where even a moon can become a contested supply base.",
  ],
  Tiamat: [
    619,
    114,
    0,
    "Starzone",
    "An Imperial approach to the corridor and a recurring meeting ground for rival expeditionary fleets.",
  ],
  Shiva: [
    1470,
    658,
    1,
    "Starzone",
    "A starzone on the approaches to the Iserlohn theater.",
  ],
  "Ba'alat": [
    1522,
    495,
    1,
    "Star system",
    "The system containing Heinessen, the political center of the Alliance. The chart separates the planet and system markers for readability.",
  ],
};
const keys = Object.keys(systems),
  caps = ["Odin", "Heinessen", "Phezzan"];
const links = [
  [11, 0, 4, 1, 6, 2, 15],
  [13, 4, 5, 12, 11],
  [0, 5, 3, 8, 2, 10],
  [1, 7, 8, 14],
  [6, 10, 9, 2],
  [12, 3],
  [7, 6],
  [0, 13],
];
const eagle = `<svg viewBox="0 0 100 68"><g id="wing"><path d="M49 25L33 13 0 1 7 10 31 22 5 14 13 24 32 29 12 27 21 35 35 35 21 39 29 43 43 37 32 49 24 49 20 54 33 53 47 42Z"/></g><use href="#wing" transform="translate(100) scale(-1 1)"/><path d="M43 27L47 16 41 11 35 12 39 7 50 7 55 13 57 30 54 44 65 60 55 56 50 67 45 56 35 60 46 43Z"/></svg>`;
const wreath = `<svg viewBox="0 0 100 70"><path d="M50 6L56 23 74 23 59 34 65 52 50 41 35 52 41 34 26 23 44 23Z"/>${[-1, 1].map((s) => `<g transform="translate(50 31) scale(${s} 1)">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 17 - 44})" d="M33 3Q23 -2 26 -11Q33 -7 33 3M34 4Q33 -6 41 -11Q42 -2 34 4"/>`).join("")}</g>`).join("")}</svg>`;
const nav = ["Atlas", "Chronicle", "Campaigns", "Archives", "Observatory"];
$("nav").innerHTML = nav
  .map((n, i) =>
    button(n, ["orbit", "book-open", "swords", "archive", "telescope"][i], n),
  )
  .join("");
$("nav button").className = "active";
$("#utilities").innerHTML =
  button("search", "search", "", "Search atlas") +
  button("shield", "shield-check", "", "Spoiler settings");
$("#layers").innerHTML =
  `<button data-action="layers">${icon("layers")} Map layers ${icon("chevron-down")}</button>`;
$("#zoom").innerHTML =
  button("in", "plus", "", "Zoom in") +
  button("out", "minus", "", "Zoom out") +
  button("reset", "locate-fixed", "", "Reset view");
const layers = {
  Territories: true,
  "Trade routes": true,
  "Fleet routes": true,
  "Faction names": true,
  "System labels": true,
  "Sector grid": true,
};
$("#popup").innerHTML =
  Object.keys(layers)
    .map(
      (n) => `<label><input type="checkbox" checked value="${n}">${n}</label>`,
    )
    .join("") + button("about", "info", "Chart notes");
$("#popup").onchange = (e) => {
  layers[e.target.value] = e.target.checked;
  render();
};
const range = $("#ruler input"),
  dialog = $("dialog"),
  panel = $("aside");
let episode = Number(localStorage.getItem("episode") ?? 110),
  year = 796,
  selected = "Iserlohn",
  zoom = 1,
  dx = 0,
  dy = 0,
  timer,
  speed = 1;
const available = () => eventsUC.filter((e) => e.ep <= episode);
const lastYear = () => Math.max(796, ...available().map((e) => e.year));
const years = () =>
  [
    ...new Set([
      1,
      310,
      527,
      682,
      745,
      788,
      794,
      795,
      796,
      797,
      798,
      799,
      800,
      801,
      year,
    ]),
  ]
    .filter((y) => y <= lastYear())
    .sort((a, b) => a - b);
const current = () => available().filter((e) => e.year <= year);
function control(n) {
  if (year < 310) return 4;
  if (n === "Iserlohn")
    return year >= 800 && episode >= 73
      ? 3
      : year >= 799 && episode >= 46
        ? 0
        : year >= 796 && episode >= 7
          ? 1
          : 0;
  if (n === "Phezzan" && (year < 682 || (year >= 798 && episode >= 46)))
    return 0;
  if (systems[n][2] === 1 && (year < 527 || (year >= 800 && episode >= 71)))
    return 0;
  return systems[n][2];
}
function visible(n) {
  return !(
    (n === "Iserlohn" && year < 766) ||
    (n === "Heinessen" && year < 527) ||
    (n === "Phezzan" && year < 682)
  );
}
function position(x, y) {
  return `left:${x / 16}%;top:${y / 8}%`;
}
function render() {
  const owners = ["Odin", "Heinessen", "Phezzan"].map(control);
  $("#zones").innerHTML = !layers.Territories
    ? ""
    : borders
        .map(
          (d, i) =>
            `<path d="${d}" fill="${colors[owners[i]]}" fill-opacity=".095" stroke="${colors[owners[i]]}" stroke-opacity=".77" stroke-width="1.5"/><path d="${d}" fill="none" stroke="${colors[owners[i]]}" stroke-width="7" opacity=".5" filter="url(#glow)"/>`,
        )
        .join("");
  $("#routes").innerHTML = layers["Trade routes"]
    ? links
        .map(
          (ids) =>
            `<polyline points="${ids
              .map((i) => keys[i])
              .filter(visible)
              .map((n) => systems[n].slice(0, 2).join(","))
              .join(
                " ",
              )}" stroke="#cce0ff" stroke-opacity=".43" fill="none" stroke-width="1.2" stroke-dasharray="5 6"/>`,
        )
        .join("")
    : "";
  drawFleets();
  $("#chart>path").style.display = layers["Sector grid"] ? "" : "none";
  const labels = [
    [370, 187, eagle],
    [1250, 220, wreath],
  ];
  $("#names").innerHTML = layers["Faction names"]
    ? labels
        .map(([x, y, art], i) =>
          owners[i] !== i && i > 0
            ? ""
            : `<div style="${position(x, y)};--c:${colors[owners[i]]}">${owners[i] === 4 ? "" : art}${["Galactic<br>Empire", "Free Planets<br>Alliance"][owners[i]] || "Federation"}</div>`,
        )
        .join("")
    : "";
  $("#nodes").innerHTML = keys
    .filter(visible)
    .map((n) => {
      const [x, y] = systems[n];
      return `<button class="node ${caps.includes(n) ? "cap" : ""} ${n === selected ? "selected" : ""} ${["Shiva", "Ba'alat", "Doria", "Van-Fleet", "Tiamat"].includes(n) && selected !== n ? "minor" : ""}" aria-label="${n}" data-action="node:${n}" style="${position(x, y)};--c:${colors[control(n)]}"><i></i>${layers["System labels"] || selected === n ? `<span>${n}</span>` : ""}</button>`;
    })
    .join("");
  $("#legend").innerHTML = layers.Territories
    ? [...new Set(owners)]
        .map(
          (i) =>
            `<span><b class="dot" style="--c:${colors[i]}"></b>${factions[i]}</span>`,
        )
        .join("")
    : "";
  $("#legend").hidden = !layers.Territories;
  if (selected && !visible(selected)) selected = null;
  panel.hidden = !selected;
  if (selected) {
    const [, , , type, desc] = systems[selected],
      owner = control(selected),
      col = colors[owner];
    panel.innerHTML = `<button class="approach" data-action="enter" aria-label="Enter ${selected} system">${illustration(selected)}<span>${icon("maximize")} Enter system</span></button><button class="close" aria-label="Close dossier" data-action="close">${icon("x")}</button><div class="copy"><div class="kicker">${icon(type === "Fortress" ? "castle" : "orbit")}${type}</div><h1>${selected}</h1><div class="aff" style="--c:${col}"><b class="dot"></b>${factions[owner]}</div><p>${desc}</p><button class="cta" data-action="details">${icon("book-open")}View archive ${icon("arrow-right")}</button></div>`;
  }
  const list = years();
  range.min = 0;
  range.max = list.length - 1;
  range.value = list.indexOf(year);
  range.setAttribute("aria-valuetext", "UC " + year);
  range.style.setProperty("--pct", (100 * range.value) / range.max + "%");
  $("#ticks").innerHTML = list
    .map((y) => `<span class="${y === year ? "current" : ""}">${y}</span>`)
    .join("");
  $("#date").innerHTML = `UC ${year}<small>Universal Calendar</small>`;
  transform();
}
function transform() {
  const w = innerWidth,
    h = $("#viewport").clientHeight,
    mobile = w <= 700;
  const usable = selected && !mobile ? w - panel.offsetWidth - w * 0.035 : w;
  const width = usable,
    height = mobile && selected ? h - 136 : h;
  const x = mobile && selected ? systems[selected][0] / 1600 : 0.5,
    y = mobile && selected ? systems[selected][1] / 800 : 0.5;
  const left = usable / 2 - width * zoom * x + dx,
    top = height / 2 - height * zoom * y + dy;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const tx = clamp(left, usable - width * zoom * 1.12, width * zoom * 0.12),
    ty = clamp(top, height - height * zoom * 1.24, height * zoom * 0.24);
  dx += tx - left;
  dy += ty - top;
  $("#world").style.cssText =
    `width:${width}px;height:${height}px;left:${tx}px;top:${ty}px;transform-origin:0 0;transform:scale(${zoom});--inv:${1 / zoom}`;
}
function reset() {
  zoom = 1;
  dx = dy = 0;
  transform();
}
function selectNode(n) {
  selected = n;
  dx = dy = 0;
  zoom = 1;
  render();
}
const viewport = $("#viewport");
let drag;
viewport.onpointerdown = (e) => {
  if (e.target.closest("button")) return;
  drag = [e.clientX, e.clientY];
  viewport.setPointerCapture(e.pointerId);
};
viewport.onpointermove = (e) => {
  if (!drag) return;
  dx += e.clientX - drag[0];
  dy += e.clientY - drag[1];
  drag = [e.clientX, e.clientY];
  transform();
};
viewport.onlostpointercapture = () => (drag = null);
function magnify(f) {
  zoom = Math.min(4, Math.max(1, zoom * f));
  transform();
}
viewport.onwheel = (e) => {
  e.preventDefault();
  magnify(Math.exp(-e.deltaY * 0.002));
};
window.onresize = reset;
function transport() {
  $("#transport").innerHTML =
    button("previous", "skip-back", "", "Previous year marker") +
    button(
      "play",
      timer ? "pause" : "play",
      "",
      timer ? "Pause" : "Play timeline",
    ) +
    button("next", "skip-forward", "", "Next year marker");
}
function stop() {
  clearInterval(timer);
  timer = null;
  transport();
}
function setYear(y) {
  year = y;
  render();
  if (y === lastYear()) stop();
}
function step(d) {
  const list = years();
  setYear(list[list.indexOf(year) + d] ?? year);
}
function play() {
  if (year === lastYear()) setYear(1);
  timer = setInterval(() => step(1), 2200 / speed);
  transport();
}
range.oninput = () => {
  stop();
  setYear(years()[range.value]);
};
$("#ticks").onclick = (e) => {
  if (e.target.matches("span")) {
    stop();
    setYear(+e.target.textContent);
  }
};
$("#speed").onclick = () => {
  speed = speed === 4 ? 1 : speed * 2;
  $("#speed").textContent = speed + "×";
  if (timer) {
    stop();
    play();
  }
};
