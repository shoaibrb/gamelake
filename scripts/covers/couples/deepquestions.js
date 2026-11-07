/* Deep Questions for Couples: a glowing lantern over a still violet lake, its light reflected in the water between two small ripples */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).deepquestions = function () {
  let o = bgFill("#4B3E96", "#150F3A", { light: "#B9A8FF", lo: 0.3, lx: 50, ly: 34, vig: 0.32 });
  /* water line */
  o += `<rect x="0" y="262" width="400" height="138" fill="#0F0A2E" opacity=".45"/>`;
  o += `<path d="M0 262 H400" stroke="#9C8CFF" stroke-width="3" opacity=".35"/>`;
  /* warm glow */
  o += glowAt(200, 168, 110, "#FFC857", 0.4, 26);
  /* hanger and cap */
  o += `<path d="M200 36 V74" stroke="#C9BFFF" stroke-width="7" stroke-linecap="round"/>`;
  o += `<path d="M168 100 Q168 70 200 70 Q232 70 232 100Z" fill="#7B6BE0"/>`;
  o += slab(158, 98, 84, 14, 7, "#9C8CFF", "#6455C4", 4);
  /* lantern body */
  o += slab(166, 112, 68, 106, 20, "#FFD36B", "#E3A02B", 7);
  o += `<ellipse cx="200" cy="164" rx="19" ry="30" fill="#FFF6C8"/>`;
  o += `<rect x="196" y="112" width="8" height="106" fill="#6455C4" opacity=".55"/>`;
  o += slab(158, 218, 84, 14, 7, "#9C8CFF", "#6455C4", 4);
  /* reflection */
  o += `<g opacity=".8"><rect x="172" y="278" width="56" height="9" rx="4.5" fill="#FFD36B"/><rect x="180" y="298" width="40" height="8" rx="4" fill="#FFD36B" opacity=".75"/><rect x="188" y="316" width="24" height="7" rx="3.5" fill="#FFD36B" opacity=".5"/></g>`;
  /* two small ripples with a dot each */
  for (const [x, y] of [[84, 322], [316, 322]]) {
    o += `<ellipse cx="${x}" cy="${y}" rx="40" ry="11" fill="none" stroke="#C9BFFF" stroke-width="4" opacity=".55"/>`;
    o += `<ellipse cx="${x}" cy="${y}" rx="20" ry="5.5" fill="none" stroke="#C9BFFF" stroke-width="4" opacity=".85"/>`;
    o += `<circle cx="${x}" cy="${y - 1}" r="5" fill="#FFD36B"/>`;
  }
  o += sparkle(90, 90, 10, "#FFF6C8", 0.9) + sparkle(318, 68, 7, "#FFF6C8", 0.75) + sparkle(332, 190, 6, "#C9BFFF", 0.8) + sparkle(62, 204, 6, "#C9BFFF", 0.7);
  return o;
};
