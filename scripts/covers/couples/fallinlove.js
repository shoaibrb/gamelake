/* 36 Questions to Fall in Love: three cards fanning out, a heart on the top one, sparkles */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).fallinlove = function () {
  let o = bgFill("#8A3A6E", "#2A1226", { light: "#FF9FC0", lo: 0.3, lx: 50, ly: 38, vig: 0.32 });
  o += ssh(200, 346, 128, 14, 0.5, 10);
  const card = (rot, face, side, inner) =>
    `<g transform="rotate(${rot} 200 330)">` + slab(120, 112, 160, 218, 20, face, side, 8) + inner + `</g>`;
  const lines = (c) => `<rect x="146" y="262" width="108" height="10" rx="5" fill="${c}" opacity=".2"/><rect x="162" y="282" width="76" height="10" rx="5" fill="${c}" opacity=".14"/>`;
  o += card(-22, "#F3C6DA", "#C98AAA", lines("#4A1D3C"));
  o += card(22, "#C9A3E8", "#9A72BD", lines("#2A1226"));
  const heart = (dx, dy, s, c) => `<path transform="translate(${dx} ${dy}) scale(${s})" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  o += card(0, "#FFF6E8", "#D9C6A6", heart(144, 150, 4.6, "#B5305E") + heart(144, 144, 4.6, "#FF5C8A") + lines("#4A1D3C"));
  o += sparkle(334, 92, 15, "#FFE3A8") + sparkle(64, 150, 10, "#FFF6C8", 0.85) + sparkle(318, 300, 9, "#FFF6C8", 0.8) + sparkle(88, 306, 7, "#FF9FC0", 0.8);
  return o;
};
