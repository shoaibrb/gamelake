/* Deep Questions for Couples: a night dock on a still violet lake, two floor cushions by a glowing lantern, a "?" card lit between them, stars and a moon above */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).deepquestions = function () {
  let o = bgFill("#4B3E96", "#150F3A", { light: "#B9A8FF", lo: 0.26, lx: 50, ly: 22, vig: 0.32 });
  // moon and stars
  o += glowAt(318, 70, 34, "#E8E0FF", 0.45, 14);
  o += `<circle cx="318" cy="70" r="24" fill="#F4EEFF"/><circle cx="330" cy="62" r="21" fill="#4B3E96"/>`;
  const r = rng(11);
  for (let i = 0; i < 18; i++) {
    const x = 20 + r() * 360, y = 18 + r() * 150;
    if (Math.hypot(x - 318, y - 70) < 44 || (x > 130 && x < 270 && y > 60)) continue;
    o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.2 + r() * 1.8)}" fill="#F4EEFF" opacity="${f(0.45 + r() * 0.5)}"/>`;
  }
  // lake: far shore line, water, soft horizon glow
  o += `<path d="M0 176 C60 168 110 174 160 170 S280 166 400 174 V190 H0Z" fill="#2A2266"/>`;
  const [wg, wf] = lg("#2E2878", "#0E0A2C");
  o += wg + `<rect x="0" y="186" width="400" height="214" fill="${wf}"/>`;
  o += `<rect x="0" y="186" width="400" height="3" fill="#B9A8FF" opacity=".35"/>`;
  for (const [x, y, w] of [[40, 214, 60], [300, 206, 70], [20, 262, 40], [350, 250, 40], [60, 320, 36], [340, 330, 44]])
    o += `<rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="#B9A8FF" opacity=".25"/>`;
  // lantern light on the water either side of the dock
  o += glowAt(200, 250, 150, "#FFC857", 0.3, 34);
  // the dock: planks in perspective, with a dark front edge
  const top = 196, bot = 400, xl0 = 128, xr0 = 272, xl1 = 24, xr1 = 376;
  o += ssh(200, 404, 190, 20, 0.5, 10);
  const [dg, df] = lg("#9C6A4E", "#C98A5E");
  o += dg + `<path d="M${xl0} ${top} H${xr0} L${xr1} ${bot} H${xl1} Z" fill="${df}"/>`;
  for (let i = 1; i < 6; i++) {
    const a = xl0 + ((xr0 - xl0) * i) / 6, b = xl1 + ((xr1 - xl1) * i) / 6;
    o += `<path d="M${f(a)} ${top} L${f(b)} ${bot}" stroke="#6E4330" stroke-width="2.5" opacity=".55"/>`;
  }
  for (const y of [232, 290, 360]) {
    const t = (y - top) / (bot - top), xa = xl0 + (xl1 - xl0) * t, xb = xr0 + (xr1 - xr0) * t;
    o += `<path d="M${f(xa)} ${y} H${f(xb)}" stroke="#6E4330" stroke-width="2" opacity=".35"/>`;
  }
  o += `<path d="M${xl0} ${top} H${xr0} V${top + 6} H${xl0} Z" fill="#5A3626"/>`;
  // warm pool of light on the planks
  o += spot(200, 290, 150, 70, 0.34);
  // two cushions (soft rounded, seam, highlight)
  const cushion = (cx, cy, rx, face, side, hi) =>
    ssh(cx, cy + 22, rx * 1.02, 12, 0.55, 7) +
    `<ellipse cx="${cx}" cy="${cy + 14}" rx="${rx}" ry="${f(rx * 0.5)}" fill="${side}"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${f(rx * 0.5)}" fill="${face}"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${f(rx * 0.78)}" ry="${f(rx * 0.36)}" fill="none" stroke="${side}" stroke-width="3" stroke-dasharray="6 6" opacity=".7"/>` +
    `<ellipse cx="${f(cx - rx * 0.25)}" cy="${f(cy - rx * 0.16)}" rx="${f(rx * 0.36)}" ry="${f(rx * 0.1)}" fill="${hi}" opacity=".6"/>` +
    `<circle cx="${cx}" cy="${cy}" r="5" fill="${side}"/>`;
  o += cushion(92, 318, 74, "#FF7AA2", "#C2466F", "#FFC2D4");
  o += cushion(308, 318, 74, "#3FC9C0", "#1E8F8A", "#B6F2EC");
  // lantern at the back of the dock
  o += glowAt(200, 196, 70, "#FFC857", 0.55, 22);
  o += ssh(200, 270, 40, 8, 0.6, 5);
  o += `<path d="M184 128 Q184 108 200 108 Q216 108 216 128" fill="none" stroke="#C9BFFF" stroke-width="5" stroke-linecap="round"/>`;
  o += `<path d="M170 150 Q170 124 200 124 Q230 124 230 150Z" fill="#7B6BE0"/><path d="M178 148 Q180 132 196 130" stroke="#B9A8FF" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  o += slab(162, 148, 76, 12, 6, "#9C8CFF", "#6455C4", 4);
  o += slab(170, 160, 60, 92, 16, "#FFD36B", "#E3A02B", 6);
  o += `<ellipse cx="200" cy="204" rx="16" ry="28" fill="#FFF6C8"/>`;
  o += `<rect x="196" y="160" width="8" height="92" fill="#6455C4" opacity=".5"/>`;
  o += `<rect x="176" y="168" width="7" height="72" rx="3.5" fill="#fff" opacity=".35"/>`;
  o += slab(162, 252, 76, 12, 6, "#9C8CFF", "#6455C4", 4);
  // the question card, leaning in front of the lantern
  o += ssh(200, 346, 58, 9, 0.5, 6);
  o += glowAt(200, 312, 56, "#FFE7A0", 0.35, 16);
  o += `<g transform="rotate(-4 200 340)">` + slab(152, 272, 96, 70, 12, "#FFF6E8", "#D9C6A6", 7) +
    T(203, 310, "?", 56, "#4B3E96", 'opacity=".25"') + T(200, 307, "?", 56, "#6455C4") + `</g>`;
  o += sparkle(70, 64, 10, "#FFF6C8", 0.95) + sparkle(250, 40, 7, "#FFF6C8", 0.8) + sparkle(150, 96, 6, "#C9BFFF", 0.8);
  return o;
};
