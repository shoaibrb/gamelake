/* Our Story: Memory Lane: a string of polaroids with a heart in the middle one, over a lake at golden hour */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).memories = function () {
  let o = bgFill("#F4A261", "#7A2E55", { light: "#FFE2A8", lo: 0.5, lx: 50, ly: 70, vig: 0.3 });
  // low sun on the horizon and its glow
  o += glowAt(200, 292, 120, "#FFD58A", 0.65, 32);
  o += `<circle cx="200" cy="296" r="46" fill="#FFE7A8"/>`;
  // lake: water below the horizon, with a sun path of light
  o += `<rect x="0" y="296" width="400" height="104" fill="#5B2A52"/>`;
  o += `<rect x="0" y="296" width="400" height="104" fill="#E0668A" opacity=".4"/>`;
  for (const [y, w] of [[304, 86], [316, 70], [330, 56], [346, 42], [364, 30]])
    o += `<rect x="${200 - w / 2}" y="${y}" width="${w}" height="5" rx="2.5" fill="#FFD58A" opacity=".75"/>`;
  o += `<rect x="0" y="294" width="400" height="4" fill="#FFE7A8" opacity=".55"/>`;
  // the string
  o += `<path d="M-10 66 Q200 150 410 66" fill="none" stroke="#FFF1D6" stroke-width="4" stroke-linecap="round" opacity=".9"/>`;
  const frame = (cx, cy, w, rot, photo, inner) => {
    const x = cx - w / 2, h = w * 1.2;
    let g = `<g transform="rotate(${rot} ${cx} ${cy})">`;
    g += slab(x, cy - h / 2, w, h, 8, "#FFF8EC", "#D9B98E", 7);
    g += `<rect x="${x + w * 0.09}" y="${cy - h / 2 + w * 0.09}" width="${w * 0.82}" height="${w * 0.82}" rx="4" fill="${photo}"/>`;
    g += inner;
    g += `<circle cx="${cx}" cy="${cy - h / 2 + 5}" r="5" fill="#C9462F"/></g>`;
    return g;
  };
  const heart = (x, y, s, c) =>
    `<path transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  // left frame: a little sun over water
  let a = `<rect x="0" y="0" width="0" height="0"/>`;
  o += frame(88, 150, 84, -9, "#7DC4D0",
    `<circle cx="88" cy="141" r="12" fill="#FFE7A8" transform="rotate(-9 88 150)"/><rect x="${88 - 31}" y="${160}" width="62" height="13" rx="3" fill="#2F7F95" transform="rotate(-9 88 150)"/>`);
  // right frame: two hills
  o += frame(312, 150, 84, 9, "#F7B7A3",
    `<path d="M278 177 Q300 134 322 177Z" fill="#D2587B" transform="rotate(9 312 150)"/><path d="M304 177 Q326 148 346 177Z" fill="#9F3A63" transform="rotate(9 312 150)"/>`);
  // centre frame, bigger, with the heart
  o += frame(200, 176, 112, 0, "#FFD6D0", glowAt(200, 168, 28, "#FF8FAE", 0.7, 10) + heart(200, 168, 3.4, "#E5436F") + heart(200, 164, 3.4, "#FF6F91"));
  o += sparkle(300, 240, 11) + sparkle(98, 252, 8, "#FFF6C8", 0.9) + sparkle(352, 66, 7, "#FFF6C8", 0.85) + sparkle(52, 60, 6, "#FFF6C8", 0.8) + sparkle(250, 266, 6, "#FFF6C8", 0.8);
  return o;
};
