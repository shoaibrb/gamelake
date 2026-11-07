/* Hot Takes for Couples: a big flame with a heart in its core on a round spotlit stage, a thumb-up and a thumb-down paddle raised either side. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).hottakes = function () {
  const HP = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#1F6477", "#0A2A35", { light: "#FF8A4C", lo: 0.26, lx: 50, ly: 52, vig: 0.36 });
  // spotlight beams from the top corners
  o += `<path d="M-20 -10 L60 -10 L250 330 L120 340Z" fill="#FFE6B0" opacity=".08"/><path d="M340 -10 L420 -10 L280 340 L150 330Z" fill="#FFE6B0" opacity=".08"/>`;

  // round stage: front edge, top with planks, lit rim
  o += ssh(200, 384, 196, 22, 0.5, 10);
  o += `<ellipse cx="200" cy="350" rx="190" ry="44" fill="#5A1E2A"/><path d="M10 330 V350 A190 44 0 0 0 390 350 V330Z" fill="#7A2A36"/>`;
  const [sd, su] = rg("#E9775A", "#9C3442", 50, 30, 70);
  o += sd + `<ellipse cx="200" cy="330" rx="190" ry="44" fill="${su}"/>`;
  for (const x of [-120, -60, 0, 60, 120]) o += `<path d="M${200 + x * 0.6} 288 L${200 + x * 1.5} 372" stroke="#5A1E2A" stroke-width="2.4" opacity=".3"/>`;
  o += `<ellipse cx="200" cy="330" rx="190" ry="44" fill="none" stroke="#FFC39A" stroke-width="3" opacity=".5"/>`;
  o += `<ellipse cx="200" cy="326" rx="110" ry="24" fill="#FFD27A" opacity=".28"/>`;

  // flame
  o += glowAt(200, 200, 120, "#FF7A3C", 0.55, 34);
  const fl = (s, dy, c) => `<path transform="translate(200 ${330 + dy}) scale(${s}) translate(-200 -330)" d="M200 24 C218 74 290 104 290 196 C290 270 252 334 200 334 C148 334 110 270 110 196 C110 152 136 126 148 96 C162 122 170 134 180 140 C182 96 186 58 200 24Z" fill="${c}"/>`;
  const [f1, u1] = lg("#FF5A2C", "#C22A2A");
  const [f2, u2] = lg("#FFB02E", "#FF6A2B");
  const [f3, u3] = lg("#FFF0A8", "#FFB02E");
  o += f1 + f2 + f3 + fl(1, 0, u1) + fl(0.84, -4, u2) + fl(0.6, -8, u3);
  // licks of flame either side
  o += `<path d="M120 236 C96 210 104 180 116 164 C120 190 132 200 140 210Z" fill="#FF6A2B"/><path d="M280 236 C304 210 296 180 284 164 C280 190 268 200 260 210Z" fill="#FF6A2B"/>`;
  // heart in the core
  const hs = 3.6, heart = (dy, c) => `<path transform="translate(${200 - 12 * hs} ${262 - 13 * hs + dy}) scale(${hs})" d="${HP}" fill="${c}"/>`;
  o += heart(6, "#B3213A") + heart(0, "#FFF6EE");
  o += `<path d="M176 244 q4 -10 14 -10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // embers
  for (const [x, y, r] of [[150, 60, 5], [262, 44, 4], [240, 90, 3.5], [130, 112, 3], [286, 128, 4.5], [176, 30, 3]]) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFC85A"/>`;

  // thumb paddles on sticks
  const thumb = `<g fill="#FFF6E8"><rect x="34" y="6" width="24" height="56" rx="12" transform="rotate(-8 46 34)"/><rect x="28" y="44" width="58" height="54" rx="15"/></g>` +
    `<rect x="8" y="46" width="22" height="52" rx="7" fill="#14303A" opacity=".55"/>` +
    `<path d="M62 60 H84 M62 74 H84 M62 88 H82" stroke="#14303A" stroke-width="4" stroke-linecap="round" opacity=".22"/>` +
    `<path d="M40 16 V40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  const paddle = (cx, cy, face, side, hi, rot, down) => {
    const [pd, pu] = rg(hi, face, 38, 30, 75);
    return `<g transform="rotate(${rot} ${cx} ${cy + 120})">` +
      `<rect x="${cx - 9}" y="${cy + 40}" width="18" height="160" rx="9" fill="#7A4A22"/><rect x="${cx - 9}" y="${cy + 40}" width="7" height="160" rx="3.5" fill="#B07A45"/>` +
      `<circle cx="${cx}" cy="${cy + 9}" r="62" fill="${side}"/>` + pd + `<circle cx="${cx}" cy="${cy}" r="62" fill="${pu}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="54" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>` +
      `<g transform="translate(${cx} ${cy}) ${down ? "rotate(180)" : ""} scale(.78) translate(-50 -52)">${thumb}</g></g>`;
  };
  o += ssh(66, 384, 50, 8, 0.4, 6) + ssh(334, 384, 50, 8, 0.4, 6);
  o += paddle(70, 236, "#2FBF63", "#16803F", "#7FEA9E", -10, false);
  o += paddle(330, 236, "#FF5D52", "#B5302A", "#FFA096", 10, true);
  o += sparkle(48, 70, 10, "#FFE08A") + sparkle(350, 64, 12, "#FFE08A") + sparkle(304, 160, 6, "#FFF6C8", 0.8);
  return o;
};
