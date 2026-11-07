/* Red Flag or Green Flag: a green and a red flag planted side by side on a little hill, a heart between them */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).redgreen = function () {
  let o = bgFill("#2A6F7E", "#0A2A35", { light: "#9FE8C4", lo: 0.26, lx: 50, ly: 30, vig: 0.3 });
  o += sparkle(66, 70, 9, "#FFF6C8", 0.85) + sparkle(338, 56, 12, "#FFF6C8") + sparkle(350, 168, 6, "#FFF6C8", 0.7) + sparkle(52, 176, 6, "#FFF6C8", 0.7);
  o += ssh(200, 346, 170, 14, 0.5, 10);
  // hill
  o += `<path d="M20 352 C60 262 140 236 200 236 S340 262 380 352 Z" fill="#12805F"/>`;
  o += `<path d="M20 352 C60 262 140 236 200 236 S340 262 380 352 Z" fill="#2FBF84" opacity=".35" transform="translate(0 -6)"/>`;
  o += `<path d="M96 300 q10 -8 20 0 M280 312 q10 -8 20 0 M214 330 q9 -7 18 0" stroke="#0B5A47" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>`;
  // flags: green planted left flying outward, red planted right flying outward
  const pole = (x) => `<rect x="${x - 4}" y="92" width="8" height="170" rx="4" fill="#E9F2EE"/><circle cx="${x}" cy="90" r="8" fill="#FFD23F"/>`;
  o += pole(150) + pole(250);
  const gf = "M146 104 C122 90 104 120 74 106 V184 C104 198 122 168 146 182 Z";
  o += `<path d="${gf}" fill="#1D9B4A" transform="translate(0 6)"/><path d="${gf}" fill="#3CCF6E"/>`;
  o += `<path d="M96 146 l13 13 l25 -27" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(-6 0)"/>`;
  const rf = "M254 104 C278 90 296 120 326 106 V184 C296 198 278 168 254 182 Z";
  o += `<path d="${rf}" fill="#C93434" transform="translate(0 6)"/><path d="${rf}" fill="#FF5D5D"/>`;
  o += `<path d="M274 134 l24 24 M298 134 l-24 24" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
  // heart between them
  const heart = (dy, c) => `<path transform="translate(${200 - 12 * 3.4} ${166 + dy}) scale(3.4)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  o += heart(5, "#D94F78") + heart(0, "#FF7AA2");
  o += sparkle(226, 168, 8, "#FFF6C8", 0.9);
  return o;
};
