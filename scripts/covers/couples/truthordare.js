(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).truthordare = function () {
  let o = bgFill("#6B2A8F", "#1E1650", { light: "#FF7AD0", lo: 0.3, lx: 50, ly: 38, vig: 0.3 });
  o += ssh(200, 356, 150, 14, 0.5, 10);
  // left card: "?"
  o += `<g transform="rotate(-11 139 200)">` + slab(78, 100, 122, 170, 17, "#FFF6E8", "#D9C6A6", 8);
  o += T(139, 188, "?", 104, "#B02A9E");
  o += `<rect x="108" y="238" width="62" height="9" rx="4.5" fill="#1E1650" opacity=".14"/></g>`;
  // right card: lightning bolt
  o += `<g transform="rotate(11 261 200)">` + slab(200, 100, 122, 170, 17, "#FFD23F", "#E0A216", 8);
  o += `<path d="M274 128 L242 196 L262 196 L250 246 L286 172 L265 172 Z" fill="#4A1C7A"/>`;
  o += `</g>`;
  // heart between
  const heart = (dy, c) => `<path transform="translate(158 ${f(262 + dy)}) scale(3.5)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  o += heart(5, "#C42E6E") + heart(0, "#FF5C9A");
  o += sparkle(338, 84, 11, "#FFD23F") + sparkle(64, 92, 8, "#FFF6C8", 0.85) + sparkle(334, 312, 7, "#FFF6C8", 0.8) + sparkle(62, 316, 6, "#FF9CD0", 0.8);
  return o;
};
