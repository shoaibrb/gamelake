/* Couple Show: a retro TV studio: a red marquee ringed with bulbs, two score podiums (pink and blue) and a big red buzzer. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).coupleshow = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#3A1450", "#0F0618", { light: "#FFDC96", lo: 0.42, lx: 50, ly: 0, vig: 0.3 });
  o += glowAt(100, 360, 120, "#FF3C78", 0.3, 30) + glowAt(300, 360, 120, "#508CFF", 0.3, 30);
  // spotlight cone
  o += `<path d="M170 0 L230 0 L330 400 L70 400Z" fill="#FFE9A8" opacity=".07"/>`;
  // marquee
  o += `<rect x="60" y="40" width="280" height="96" rx="16" fill="#8A0A1F"/><rect x="60" y="36" width="280" height="96" rx="16" fill="#C8102E" stroke="#FFCF5A" stroke-width="5"/>`;
  for (let x = 74; x <= 326; x += 18) o += `<circle cx="${x}" cy="48" r="4.5" fill="#FFE9A8"/><circle cx="${x}" cy="120" r="4.5" fill="#FFE9A8"/>`;
  for (let y = 66; y <= 102; y += 18) o += `<circle cx="72" cy="${y}" r="4.5" fill="#FFE9A8"/><circle cx="328" cy="${y}" r="4.5" fill="#FFE9A8"/>`;
  o += `<path transform="translate(172 58) scale(2.3)" d="${H}" fill="#FFF4D6"/>`;
  // podiums with digit boards
  const pod = (x, col, n) => {
    let g = ssh(x, 372, 64, 8, 0.4, 6);
    g += `<path d="M${x - 58} 270 h116 l-8 100 h-100z" fill="${col}"/><path d="M${x - 58} 270 h116 v14 h-116z" fill="#fff" opacity=".25"/>`;
    String(n).padStart(3, "0").split("").forEach((d, k) => {
      g += `<rect x="${x - 45 + k * 31}" y="214" width="27" height="40" rx="5" fill="#141018"/>` + T(x - 31.5 + k * 31, 242, d, 26, "#FFD76B");
    });
    return g;
  };
  o += pod(92, "#FF4F86", 60) + pod(308, "#4F8BFF", 40);
  // buzzer
  o += ssh(200, 372, 52, 8, 0.4, 6);
  o += `<ellipse cx="200" cy="350" rx="56" ry="18" fill="#2A2230"/><ellipse cx="200" cy="346" rx="60" ry="20" fill="none" stroke="#FFCF5A" stroke-width="4"/>`;
  o += `<path d="M156 340 a44 34 0 0 1 88 0 z" fill="#E0281F"/><ellipse cx="200" cy="340" rx="44" ry="12" fill="#8A0A06"/><ellipse cx="188" cy="318" rx="14" ry="7" fill="#FF9A8A" opacity=".8"/>`;
  o += sparkle(40, 180, 10, "#FFE9A8") + sparkle(364, 170, 9, "#FFE9A8") + sparkle(200, 190, 7, "#FFFFFF", 0.8);
  return o;
};
