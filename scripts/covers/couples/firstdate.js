/* First Date Questions: two cups on a small table, their steam curling into one heart. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).firstdate = function () {
  let o = bgFill("#2A8A8C", "#0B2E3A", { light: "#FFC9A8", lo: 0.34, lx: 50, ly: 30, vig: 0.3 });
  // soft sun glow behind the heart
  o += glowAt(200, 130, 70, "#FFB48F", 0.5, 22);
  // table
  o += ssh(200, 332, 160, 14, 0.5, 10);
  o += slab(40, 296, 320, 30, 15, "#F6D9BE", "#C99A78", 8);
  // steam: two ribbons rising into a heart
  const steam = (d) => `<path d="${d}" fill="none" stroke="#FFF1E4" stroke-width="9" stroke-linecap="round" opacity=".92"/>`;
  o += steam("M138 214 C118 190 160 176 146 150 C138 134 150 118 170 108");
  o += steam("M262 214 C282 190 240 176 254 150 C262 134 250 118 230 108");
  // heart
  o += `<path transform="translate(150 54) scale(4.2)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#D94F78"/>`;
  o += `<path transform="translate(150 50) scale(4.2)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FF8FA8"/>`;
  // cups
  const cup = (x, face, side, rim) =>
    `<path d="M${x + 76} 242 h18 a20 20 0 0 1 0 40 h-24" fill="none" stroke="${side}" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M${x} 232 h82 v34 a40 40 0 0 1 -40 40 a40 40 0 0 1 -42 -40z" fill="${side}" transform="translate(0 5)"/>` +
    `<path d="M${x} 232 h82 v34 a40 40 0 0 1 -40 40 a40 40 0 0 1 -42 -40z" fill="${face}"/>` +
    `<ellipse cx="${x + 41}" cy="232" rx="41" ry="9" fill="${rim}"/>`;
  o += cup(64, "#FF9C7A", "#D86A4C", "#7A3A2C");
  o += cup(254 - 20, "#FFF6E8", "#D9C6A6", "#6B4A3A");
  o += sparkle(340, 70, 11, "#FFF6C8") + sparkle(62, 120, 8, "#FFF6C8", 0.8) + sparkle(332, 190, 6, "#FFD9C0", 0.8);
  return o;
};
