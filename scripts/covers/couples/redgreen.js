/* Red Flag or Green Flag: a green and a red flag with folded cloth planted on a rolling hill under a moonlit sky, a heart between them */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).redgreen = function () {
  const HP = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#2A7C8A", "#0A2A35", { light: "#9FE8C4", lo: 0.3, lx: 50, ly: 34, vig: 0.32 });
  // moon with glow, clouds, stars
  o += glowAt(200, 110, 110, "#CFFFE2", 0.28, 30) + `<circle cx="200" cy="118" r="62" fill="#EFFFF4" opacity=".1"/>`;
  const cloud = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><rect x="0" y="14" width="86" height="22" rx="11"/><circle cx="28" cy="16" r="16"/><circle cx="52" cy="10" r="19"/></g>`;
  o += cloud(18, 70, 0.9, "#BFF2E0") .replace('fill="#BFF2E0"', 'fill="#BFF2E0" opacity=".3"') + cloud(300, 120, 0.7, "#BFF2E0").replace('fill="#BFF2E0"', 'fill="#BFF2E0" opacity=".25"');
  o += sparkle(66, 36, 8, "#FFF6C8", 0.85) + sparkle(346, 40, 11, "#FFF6C8") + sparkle(360, 190, 6, "#FFF6C8", 0.7) + sparkle(40, 170, 6, "#FFF6C8", 0.7);
  // far hills
  o += `<path d="M-10 300 C40 232 110 236 160 262 C210 236 300 214 410 290 V400 H-10Z" fill="#14665F"/>`;
  o += `<path d="M-10 300 C40 232 110 236 160 262 C210 236 300 214 410 290" fill="none" stroke="#7FE0B8" stroke-width="3" opacity=".3"/>`;
  // front hill, lit from above
  const hill = "M-20 400 V318 C30 262 120 244 200 244 S370 262 420 318 V400Z";
  const [hd, hu] = rg("#5CE39A", "#0E6B4B", 50, 10, 85);
  o += ssh(200, 390, 220, 14, 0.4, 8) + `<path d="${hill}" fill="#0A4A38" transform="translate(0 8)"/>` + hd + `<path d="${hill}" fill="${hu}"/>`;
  o += `<path d="M30 306 C80 266 130 252 200 250 S330 264 372 306" fill="none" stroke="#C8FFD8" stroke-width="5" stroke-linecap="round" opacity=".4"/>`;
  // grass tufts and flowers
  for (const [x, y, s] of [[60, 342, 1], [112, 372, 1.2], [176, 336, 0.9], [236, 360, 1.1], [300, 338, 1], [342, 376, 1.2], [28, 380, 0.9]])
    o += `<path transform="translate(${x} ${y}) scale(${s})" d="M-9 0 q2 -14 5 -17 q1 10 4 17 q2 -12 9 -16 q-1 10 -2 16z" fill="#0B5A40" opacity=".7"/>`;
  for (const [x, y, c] of [[84, 366, "#FFE29A"], [270, 372, "#FFC2D6"], [324, 350, "#FFE29A"]]) o += `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#E08A2A"/>`;

  // poles with a gold ball, planted in little mounds
  const pole = (x) => ssh(x + 14, 300, 26, 5, 0.45, 4) + `<rect x="${x - 5}" y="62" width="10" height="238" rx="5" fill="#C9DAD5"/><rect x="${x - 5}" y="62" width="4" height="238" rx="2" fill="#F4FBF8"/>` +
    `<circle cx="${x}" cy="58" r="10" fill="#C99512"/><circle cx="${x}" cy="55" r="9" fill="#FFD23F"/><circle cx="${x - 3}" cy="51" r="3" fill="#FFF6C8"/>` +
    `<ellipse cx="${x}" cy="302" rx="22" ry="8" fill="#0E7A57"/><ellipse cx="${x}" cy="299" rx="22" ry="8" fill="#37C98A"/>`;
  o += pole(146) + pole(254);
  // cloth with folds: three darker and two lighter bands clipped to the flag
  const cloth = (path, base, dark, light, bands) => {
    const c = U("fc");
    let s = `<clipPath id="${c}"><path d="${path}"/></clipPath><path d="${path}" fill="${dark}" transform="translate(0 7)"/><path d="${path}" fill="${base}"/><g clip-path="url(#${c})">`;
    bands.forEach(([x, w, k], i) => (s += `<path d="M${x} 40 q${k} 50 0 150 h${w} q${k} -100 0 -150z" fill="${i % 2 ? light : dark}" opacity="${i % 2 ? 0.2 : 0.28}"/>`));
    return s + `</g>`;
  };
  const gp = "M141 76 C118 62 98 96 70 80 C54 72 40 74 28 80 V170 C40 164 54 162 70 170 C98 186 118 152 141 166 Z";
  o += cloth(gp, "#2FD16A", "#17803F", "#B8FFD0", [[44, 16, 6], [78, 18, -6], [110, 16, 6]]);
  o += `<path d="M62 124 l16 16 l30 -34" stroke="#0E5A2C" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35" transform="translate(0 4)"/><path d="M62 124 l16 16 l30 -34" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rp = "M259 76 C282 62 302 96 330 80 C346 72 360 74 372 80 V170 C360 164 346 162 330 170 C302 186 282 152 259 166 Z";
  o += cloth(rp, "#FF5A55", "#B02A2E", "#FFC0B8", [[286, 16, 6], [320, 18, -6], [346, 16, 6]]);
  o += `<path d="M298 106 l34 34 M332 106 l-34 34" stroke="#7A1418" stroke-width="13" stroke-linecap="round" opacity=".35" transform="translate(0 4)"/><path d="M298 106 l34 34 M332 106 l-34 34" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`;
  // heart between them
  const hs = 3.4, heart = (dy, c) => `<path transform="translate(${200 - 12 * hs} ${200 - 13 * hs + dy}) scale(${hs})" d="${HP}" fill="${c}"/>`;
  o += glowAt(200, 200, 40, "#FF7AA2", 0.5, 14) + heart(5, "#C23C68") + heart(0, "#FF7AA2");
  o += `<path d="M184 188 q4 -8 12 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
  return o;
};
