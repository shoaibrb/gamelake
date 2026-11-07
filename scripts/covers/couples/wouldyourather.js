/* Would You Rather for Couples: two speech-bubble cards (A and B) leaning together, a heart between them. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).wouldyourather = function () {
  let o = bgFill("#5B3A8C", "#12303E", { light: "#7FE3D6", lo: 0.26, lx: 72, ly: 18, vig: 0.3 });
  o += ssh(200, 356, 160, 14, 0.5, 10);
  // left bubble: purple with a tail pointing down-left
  o += `<g transform="rotate(-8 130 196)">`;
  o += `<path d="M70 268 L52 318 L108 276z" fill="#7B4FC0"/>`;
  o += slab(56, 104, 150, 164, 30, "#B58CFF", "#7B4FC0", 9);
  o += T(131, 190, "A", 104, "#2A1659");
  o += `<rect x="86" y="236" width="90" height="9" rx="4.5" fill="#2A1659" opacity=".18"/></g>`;
  // right bubble: teal with a tail pointing down-right
  o += `<g transform="rotate(8 270 196)">`;
  o += `<path d="M330 268 L348 318 L292 276z" fill="#12A193"/>`;
  o += slab(194, 104, 150, 164, 30, "#3EE0CF", "#12A193", 9);
  o += T(269, 190, "B", 104, "#07322F");
  o += `<rect x="224" y="236" width="90" height="9" rx="4.5" fill="#07322F" opacity=".18"/></g>`;
  // heart in the middle
  const heart = (dy, c) => `<path transform="translate(168 ${f(132 + dy)}) scale(2.7)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  o += heart(5, "#D94F78") + heart(0, "#FF7AA2");
  o += sparkle(344, 70, 11, "#FFE08A") + sparkle(56, 70, 8, "#FFF6C8", 0.8) + sparkle(332, 336, 7, "#C8F5EE", 0.8);
  return o;
};
