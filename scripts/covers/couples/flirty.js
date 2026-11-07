(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).flirty = function () {
  let o = bgFill("#1D6070", "#0A2530", { light: "#FF8FB8", lo: 0.26, lx: 50, ly: 44, vig: 0.3 });
  o += ssh(200, 344, 150, 14, 0.5, 10);
  const heart = (x, y, s, rot, a, b) =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-12 -12.5)">` +
    `<path transform="translate(0 1.2)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${b}"/>` +
    `<path d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${a}"/>` +
    `<path d="M5.2 9.2c.5-1.6 1.7-2.4 3-2.4" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" fill="none"/></g>`;
  o += glowAt(200, 200, 120, "#FF8FB8", 0.28, 30);
  o += heart(130, 222, 6.6, -14, "#FF4F93", "#C42A6B");
  o += heart(272, 222, 6.6, 14, "#FF9AC4", "#D8588F");
  o += sparkle(200, 190, 46, "#FFF6C8");
  o += sparkle(200, 190, 20, "#FFFFFF");
  o += sparkle(262, 98, 14, "#FFF6C8", 0.9) + sparkle(120, 96, 10, "#FF9AC4", 0.9) + sparkle(336, 150, 8, "#FFF6C8", 0.8);
  o += sparkle(64, 150, 8, "#FFF6C8", 0.8) + sparkle(84, 318, 9, "#FF9AC4", 0.85) + sparkle(324, 306, 12, "#FFF6C8", 0.85);
  return o;
};
