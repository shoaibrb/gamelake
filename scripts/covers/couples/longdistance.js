(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).longdistance = function () {
  let o = bgFill("#1B6F8C", "#0B2C45", { light: "#FFB38A", lo: 0.34, lx: 50, ly: 78, vig: 0.3 });
  // sunset glow on the horizon and a calm lake
  o += glowAt(200, 292, 120, "#FF8A6B", 0.55, 26);
  o += `<path d="M0 290 C80 280 140 296 200 288 S330 280 400 292 V400 H0Z" fill="#0E4560"/>`;
  o += `<path d="M0 330 C90 320 150 340 220 328 S340 322 400 334 V400 H0Z" fill="#0A3550"/>`;
  for (const [x, y, w] of [[150, 306, 60], [220, 318, 70], [110, 350, 50], [270, 352, 56]])
    o += `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#FFB38A" opacity=".35"/>`;
  // dotted arc between the two islands
  o += `<path d="M96 236 C140 70 260 70 304 236" fill="none" stroke="#FFF6E8" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14" opacity=".9"/>`;
  // left island + house
  o += ssh(90, 296, 70, 10, 0.4, 8);
  o += `<ellipse cx="90" cy="274" rx="66" ry="26" fill="#C9664F"/><ellipse cx="90" cy="266" rx="66" ry="24" fill="#FF8A6B"/>`;
  o += slab(62, 222, 52, 38, 5, "#FFF6E8", "#E5CDB0", 5);
  o += `<path d="M54 226 L88 190 L122 226Z" fill="#E0503F"/><rect x="82" y="238" width="12" height="22" rx="3" fill="#0E4560"/>`;
  o += `<rect x="98" y="232" width="9" height="9" rx="2" fill="#FFD23F"/>`;
  // right island + house
  o += ssh(310, 296, 70, 10, 0.4, 8);
  o += `<ellipse cx="310" cy="274" rx="66" ry="26" fill="#C9664F"/><ellipse cx="310" cy="266" rx="66" ry="24" fill="#FF8A6B"/>`;
  o += slab(286, 222, 52, 38, 5, "#FFF6E8", "#E5CDB0", 5);
  o += `<path d="M278 226 L312 190 L346 226Z" fill="#1FB6A8"/><rect x="306" y="238" width="12" height="22" rx="3" fill="#0E4560"/>`;
  o += `<rect x="292" y="232" width="9" height="9" rx="2" fill="#FFD23F"/>`;
  // paper plane at the top of the arc
  o += `<g transform="translate(200 118) rotate(-12)">` +
    `<path d="M-52 4 L52 -30 L10 38 L-2 14Z" fill="#FFF6E8"/>` +
    `<path d="M-52 4 L52 -30 L-2 14Z" fill="#FFFFFF"/>` +
    `<path d="M-2 14 L52 -30 L10 38Z" fill="#D8C4A6"/>` +
    `<path d="M-2 14 L10 38 L12 20Z" fill="#B9A284"/></g>`;
  // small heart over the plane
  o += `<path transform="translate(174 156) scale(1.7)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FF6F7D"/>`;
  o += sparkle(330, 80, 11, "#FFD23F") + sparkle(64, 100, 8, "#FFF6C8", 0.85) + sparkle(250, 50, 6, "#FFF6C8", 0.8) + sparkle(140, 52, 7, "#FFD23F", 0.8);
  return o;
};
