function enliven(orbit, name, owner) {
  const previous = orbit && orbit.querySelector(":scope > .living");
  if (previous) previous.remove();
  if (!orbit) return function () {};

  const fortress = name === "Iserlohn";
  const dense = /^(Odin|Heinessen|Phezzan|Earth|Ba'alat)$/.test(name);
  const hue = ["#8cbdff", "#70e2c0", "#f4c77f", "#b4c1da", "#c4acff"][owner] || "#b4c1da";
  let hash = 2166136261;
  const label = String(name || "");
  for (let i = 0; i < label.length; i++) hash = Math.imul(hash ^ label.charCodeAt(i), 16777619);
  hash >>>= 0;
  const pick = (span, salt) => ((hash >>> salt) % span);

  const root = document.createElement("div");
  root.className = "living" + (fortress ? " living-fortress" : "") + (dense ? " living-dense" : "");
  root.setAttribute("aria-hidden", "true");
  root.style.setProperty("--ship", hue);
  root.style.setProperty("--dur-surface", 108 + pick(48, 1) + "s");
  root.style.setProperty("--dur-cloud", 54 + pick(28, 3) + "s");
  root.style.setProperty("--dur-cirrus", 36 + pick(18, 5) + "s");
  root.style.setProperty("--dur-cities", 92 + pick(40, 7) + "s");
  root.style.setProperty("--phase-moon", "-" + pick(30, 2) + "s");
  root.style.setProperty("--phase-sat", "-" + pick(16, 4) + "s");
  root.style.setProperty("--phase-dock", "-" + pick(40, 6) + "s");

  const sat = `<svg class="lv-glyph" viewBox="0 0 64 18" aria-hidden="true">
    <rect x="1.5" y="5" width="18" height="8" rx="0.7" fill="#d5deea" stroke="#8ea0b4" stroke-width="0.45"/>
    <rect x="44.5" y="5" width="18" height="8" rx="0.7" fill="#d5deea" stroke="#8ea0b4" stroke-width="0.45"/>
    <path d="M4 7.2h13M4 9h13M4 10.8h13M47 7.2h13M47 9h13M47 10.8h13" stroke="#7d92a8" stroke-width="0.35"/>
    <path d="M19.5 9h3.2M41.3 9h3.2" stroke="#9aafc4" stroke-width="1.1"/>
    <rect x="22.2" y="6.1" width="19.6" height="5.8" rx="1" fill="#e7eef6"/>
    <rect x="28.4" y="3.5" width="7.2" height="2.5" rx="0.4" fill="#b7c6d6"/>
    <circle cx="32" cy="2.6" r="1.35" fill="#f4f7fb" stroke="#9aafc4" stroke-width="0.35"/>
    <circle class="lv-lamp" cx="32" cy="9" r="0.7" fill="currentColor"/>
  </svg>`;

  const dock = `<svg class="lv-glyph" viewBox="0 0 96 36" aria-hidden="true">
    <ellipse cx="48" cy="18" rx="30" ry="9.2" fill="none" stroke="#d5deea" stroke-width="1.5"/>
    <ellipse cx="48" cy="18" rx="24" ry="6.4" fill="none" stroke="#8aa0b8" stroke-width="0.6" opacity="0.8"/>
    <rect x="16" y="16.7" width="14" height="2.2" rx="0.4" fill="#b7c4d4"/>
    <rect x="66" y="16.7" width="14" height="2.2" rx="0.4" fill="#b7c4d4"/>
    <rect x="41.5" y="11.5" width="13" height="13" rx="2" fill="#e4ebf3" stroke="#93a6ba" stroke-width="0.45"/>
    <rect x="45" y="6.2" width="6" height="5.4" rx="0.6" fill="#c5d2e0"/>
    <circle class="lv-lamp" cx="20" cy="17.8" r="1.15" fill="currentColor"/>
    <circle class="lv-lamp" cx="76" cy="17.8" r="1.15" fill="currentColor" style="animation-delay:-1.2s"/>
    <circle cx="48" cy="18" r="1.35" fill="#fff6e4"/>
    <circle class="lv-lamp" cx="34" cy="13.2" r="0.55" fill="currentColor" style="animation-delay:-.6s"/>
    <circle class="lv-lamp" cx="63" cy="23" r="0.55" fill="currentColor" style="animation-delay:-2s"/>
  </svg>`;

  const wedge = `<svg viewBox="0 0 88 26" aria-hidden="true">
    <g class="lv-hull">
      <ellipse class="lv-exhaust" cx="7" cy="13" rx="4.2" ry="1.15" fill="#ffe0b0"/>
      <path d="M8 13 L58 6.2 L80 13 L58 19.8 Z" fill="currentColor"/>
      <path d="M24 7.4 L30 2.6 L46 6.4 Z" fill="currentColor" opacity="0.88"/>
      <path d="M24 18.6 L30 23.4 L46 19.6 Z" fill="currentColor" opacity="0.88"/>
      <path d="M34 10.6 H54" stroke="#f7fbff" stroke-width="0.55" opacity="0.5"/>
      <circle cx="72" cy="13" r="0.7" fill="#fff"/>
    </g>
  </svg>`;

  const cruiser = `<svg viewBox="0 0 96 30" aria-hidden="true">
    <g class="lv-hull">
      <ellipse class="lv-exhaust" cx="8" cy="16" rx="4.4" ry="1.2" fill="#ffe0b0"/>
      <path d="M10 16 L68 9.2 L86 16 L68 22.8 Z" fill="currentColor"/>
      <path d="M36 10.2 L41 4.6 L56 9.4 L50 12 Z" fill="currentColor"/>
      <rect x="42" y="5.4" width="7" height="2.6" rx="0.3" fill="#eef3f8" opacity="0.85"/>
      <path d="M20 12.2 L27 8.2 L42 11.2 Z" fill="currentColor" opacity="0.75"/>
      <path d="M20 19.8 L27 23.8 L42 20.8 Z" fill="currentColor" opacity="0.75"/>
      <circle cx="78" cy="16" r="0.75" fill="#fff"/>
    </g>
  </svg>`;

  root.innerHTML = `
    <div class="lv-skin">
      <div class="lv-film lv-surface"><div class="lv-scroll" style="--dur:var(--dur-surface)"></div></div>
      <div class="lv-film lv-clouds"><div class="lv-scroll" style="--dur:var(--dur-cloud);--phase:-${pick(20, 8)}s"></div></div>
      <div class="lv-film lv-cirrus"><div class="lv-scroll" style="--dur:var(--dur-cirrus);--phase:-${pick(14, 9)}s"></div></div>
      <div class="lv-film lv-cities"><div class="lv-scroll" style="--dur:var(--dur-cities);--phase:-${pick(30, 10)}s"></div></div>
    </div>
    <div class="lv-arm lv-moon" style="--dur:${38 + pick(16, 11)}s;--phase:var(--phase-moon)">
      <div class="lv-body"><div class="lv-moon-face"></div></div>
    </div>
    <div class="lv-arm lv-sat" style="--dur:${15 + pick(8, 12)}s;--phase:var(--phase-sat)">
      <div class="lv-body">${sat}</div>
    </div>
    <div class="lv-arm lv-dock" style="--dur:${58 + pick(22, 13)}s;--phase:var(--phase-dock)">
      <div class="lv-body">${dock}</div>
    </div>
    <div class="lv-ship lv-ship-a" style="--w:${fortress ? "12%" : "14%"};--dur:${32 + pick(10, 14)}s;--phase:-${pick(24, 15)}s;--y0:${fortress ? "30%" : "12%"};--y1:${fortress ? "38%" : "22%"}">${wedge}</div>
    <div class="lv-ship lv-ship-b" style="--w:${fortress ? "11%" : "12%"};--dur:${40 + pick(14, 16)}s;--phase:-${pick(28, 17)}s;--y0:${fortress ? "58%" : "66%"};--y1:${fortress ? "64%" : "74%"}">${cruiser}</div>
    <div class="lv-ship lv-ship-c" style="--w:${fortress ? "7.5%" : "8.5%"};--dur:${48 + pick(16, 18)}s;--phase:-${pick(36, 19)}s;--y0:${fortress ? "26%" : "6%"};--y1:${fortress ? "30%" : "11%"};--layer:6">${wedge}</div>`;

  orbit.classList.add("living-on");
  if (fortress) orbit.classList.add("living-fortress");
  orbit.appendChild(root);

  return function () {
    root.remove();
    orbit.classList.remove("living-on", "living-fortress");
  };
}
