/* Flirty Questions: a chat — a big rose bubble with a winking face, a cream reply bubble with a heart, heart reactions floating up. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).flirty = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  const heart = (x, y, s, a, b, rot = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-12 -12.5)"><path transform="translate(0 1.4)" d="${H}" fill="${b}"/><path d="${H}" fill="${a}"/><path d="M5.2 9.2c.5-1.6 1.7-2.4 3-2.4" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round" fill="none"/></g>`;
  let o = bgFill("#2A4A6A", "#150E2A", { light: "#FF8FB8", lo: 0.34, lx: 40, ly: 36, vig: 0.32 });
  o += glowAt(180, 170, 140, "#FF6FA8", 0.34, 40);
  // soft floor reflection
  o += ssh(200, 368, 170, 16, 0.5, 14);
  // big rose bubble
  const bub1 = "M60 74 H296 a34 34 0 0 1 34 34 V196 a34 34 0 0 1 -34 34 H150 L96 282 L104 230 H60 a34 34 0 0 1 -34 -34 V108 a34 34 0 0 1 34 -34Z";
  const [g1, f1] = lg("#FF7DB0", "#E0357F");
  o += `<g transform="translate(0 10)"><path d="${bub1}" fill="#8E1A55"/></g>` + g1 + `<path d="${bub1}" fill="${f1}"/>`;
  o += `<path d="M44 112 Q44 92 66 90 H150" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".35"/>`;
  // winking face
  const fx = 178, fy = 152;
  const [gf, ff] = rg("#FFF0A0", "#FFB92E", 38, 30, 80);
  o += `<circle cx="${fx}" cy="${fy + 6}" r="62" fill="#C97A12"/>` + gf + `<circle cx="${fx}" cy="${fy}" r="62" fill="${ff}"/>`;
  o += `<path d="M${fx - 48} ${fy - 24} Q${fx - 36} ${fy - 52} ${fx - 10} ${fy - 54}" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5"/>`;
  o += `<ellipse cx="${fx - 22}" cy="${fy - 10}" rx="8.5" ry="11" fill="#3A1A2E"/><circle cx="${fx - 24.5}" cy="${fy - 14}" r="3" fill="#fff"/>`;
  o += `<path d="M${fx + 8} ${fy - 8} Q${fx + 24} ${fy - 24} ${fx + 40} ${fy - 8}" stroke="#3A1A2E" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  o += `<path d="M${fx - 28} ${fy + 20} Q${fx} ${fy + 52} ${fx + 32} ${fy + 14}" stroke="#3A1A2E" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  o += `<ellipse cx="${fx - 38}" cy="${fy + 16}" rx="10" ry="6" fill="#FF6F8F" opacity=".6"/><ellipse cx="${fx + 44}" cy="${fy + 8}" rx="10" ry="6" fill="#FF6F8F" opacity=".6"/>`;
  // cream reply bubble with a heart
  const bub2 = "M196 262 H340 a28 28 0 0 1 28 28 V324 a28 28 0 0 1 -28 28 H322 L338 380 L296 352 H196 a28 28 0 0 1 -28 -28 V290 a28 28 0 0 1 28 -28Z";
  o += `<g transform="translate(0 8)"><path d="${bub2}" fill="#C9B79A"/></g><path d="${bub2}" fill="#FFF8EA"/>`;
  o += `<path d="M184 288 Q184 276 200 276 H250" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  o += heart(268, 308, 3.4, "#FF4F93", "#C42A6B");
  // reaction pill on the rose bubble
  o += `<g transform="translate(0 6)"><rect x="262" y="40" width="88" height="42" rx="21" fill="#7A2A6E" opacity=".5"/></g>`;
  o += `<rect x="262" y="40" width="88" height="42" rx="21" fill="#FFF8EA"/>`;
  o += heart(288, 61, 1.5, "#FF4F93", "#C42A6B") + heart(318, 61, 1.5, "#FF9AC4", "#D8588F");
  // floating hearts
  o += heart(354, 190, 2.2, "#FF9AC4", "#D8588F", 14) + heart(40, 308, 2.4, "#FF4F93", "#C42A6B", -16) + heart(100, 356, 1.4, "#FF9AC4", "#D8588F", 8);
  o += sparkle(46, 50, 11, "#FFF6C8") + sparkle(366, 120, 8, "#FFF6C8", 0.85) + sparkle(130, 40, 7, "#FF9AC4", 0.9) + sparkle(376, 256, 7, "#FFF6C8", 0.8);
  return o;
};
