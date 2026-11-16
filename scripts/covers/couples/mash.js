/* MASH: a sheet of lined notebook paper lying a little crooked on a dark desk: the four MASH letters in
   inked boxes, a spiral drawn in blue pen, options crossed out in red and the winners circled, a yellow
   highlighter resting across the corner. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).mash = function () {
  let o = bgFill("#26324A", "#0E1420", { light: "#8FA8D6", lo: 0.2, lx: 30, ly: 20, vig: 0.4 });
  // the sheet (shadow, page, lines, margin, holes)
  o += `<g transform="rotate(-4 200 210)">` + ssh(206, 386, 170, 14, 0.5, 10);
  o += `<rect x="46" y="34" width="318" height="350" rx="10" fill="#D2CAA9" transform="translate(4 8)"/><rect x="46" y="34" width="318" height="350" rx="10" fill="#FFFDF4"/>`;
  for (let y = 70; y < 380; y += 22) o += `<line x1="46" y1="${y}" x2="364" y2="${y}" stroke="#BCD4EE" stroke-width="2"/>`;
  o += `<line x1="92" y1="34" x2="92" y2="384" stroke="#F08A9B" stroke-width="3"/>`;
  for (const y of [80, 200, 320]) o += `<circle cx="66" cy="${y}" r="8" fill="#1A2234"/>`;
  // MASH boxes
  "MASH".split("").forEach((ch, k) => {
    const x = 110 + k * 58, rot = [-5, 4, -3, 6][k];
    o += `<g transform="rotate(${rot} ${x + 22} 74)"><rect x="${x}" y="50" width="44" height="46" rx="5" fill="#fff" stroke="#1F2A5C" stroke-width="4"/>` + T(x + 22, 79, ch, 34, k === 0 ? "#E2346A" : "#1F2A5C") + `</g>`;
  });
  // spiral in blue pen
  let d = "";
  const cx = 290, cy = 190;
  for (let i = 0; i <= 5 * 40; i++) { const a = (i / 40) * Math.PI * 2, r = (i / 200) * 46; d += `${i ? "L" : "M"}${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`; }
  o += `<path d="${d}" fill="none" stroke="#2A4FD6" stroke-width="3.5" stroke-linecap="round"/>`;
  // option lines: pen strokes, some crossed out, some circled
  const row = (x, y, w, state) => {
    let s = `<path d="M${x} ${y} q${w / 4} -5 ${w / 2} 0 t${w / 2} 0" stroke="#1F2A5C" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
    if (state === "x") s += `<path d="M${x - 4} ${y + 1} L${x + w + 4} ${y - 3}" stroke="#E2346A" stroke-width="4" stroke-linecap="round"/>`;
    if (state === "o") s += `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2 + 14}" ry="15" fill="none" stroke="#E2346A" stroke-width="4" transform="rotate(-3 ${x + w / 2} ${y})"/>`;
    return s;
  };
  o += row(116, 138, 70, "x") + row(116, 160, 84, "o") + row(116, 182, 60, "x") + row(116, 204, 76, "x");
  o += row(116, 248, 66, "x") + row(116, 270, 80, "x") + row(116, 292, 58, "o") + row(116, 314, 72, "x");
  o += row(236, 270, 70, "o") + row(236, 292, 84, "x") + row(236, 314, 64, "x");
  o += `</g>`;
  // highlighter across the corner
  o += `<g transform="rotate(32 330 340)">` + ssh(330, 372, 80, 10, 0.4, 6) +
    `<rect x="250" y="324" width="150" height="34" rx="12" fill="#C9B400"/><rect x="250" y="318" width="150" height="34" rx="12" fill="#FFF27A"/>` +
    `<rect x="250" y="318" width="52" height="34" rx="12" fill="#1F2A5C"/><rect x="262" y="324" width="34" height="6" rx="3" fill="#fff" opacity=".35"/>` +
    `<path d="M400 322 l20 13 l-20 13z" fill="#FFE233"/></g>`;
  return o;
};
