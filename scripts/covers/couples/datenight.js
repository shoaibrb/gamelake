/* Date Night Questions: a candle with a heart-shaped glow and two mugs on a small table */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).datenight = function () {
  let o = bgFill("#6B2D5C", "#2A1030", { light: "#FFB35C", lo: 0.34, lx: 50, ly: 46, vig: 0.34 });
  // soft warm glow behind the candle
  o += glowAt(200, 190, 120, "#FFB35C", 0.5, 30);
  // little stars / sparkles
  o += sparkle(70, 70, 9, "#FFE3A8", 0.9) + sparkle(338, 96, 7, "#FFE3A8", 0.8) + sparkle(318, 40, 5, "#FFF6C8", 0.7) + sparkle(96, 150, 5, "#FFF6C8", 0.6);
  // table
  o += ssh(200, 350, 160, 16, 0.55, 10);
  o += `<ellipse cx="200" cy="316" rx="150" ry="30" fill="#4A1F3E"/>`;
  o += `<ellipse cx="200" cy="308" rx="150" ry="30" fill="#8C4672"/>`;
  o += `<ellipse cx="200" cy="304" rx="132" ry="23" fill="#A35A88" opacity=".55"/>`;
  // candle
  o += ssh(200, 308, 34, 7, 0.5, 4);
  o += slab(180, 226, 40, 82, 10, "#FFF2D8", "#E2C79B", 5);
  o += `<rect x="186" y="232" width="8" height="64" rx="4" fill="#fff" opacity=".45"/>`;
  o += `<rect x="197" y="212" width="6" height="18" rx="3" fill="#3A1E2E"/>`;
  // heart flame
  o += glowAt(200, 190, 40, "#FFC15E", 0.75, 16);
  o += `<path transform="translate(168 152) scale(2.7)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FF9F43"/>`;
  o += `<path transform="translate(179 168) scale(1.7)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FFE79A"/>`;
  // two mugs of something warm
  const glass = (x, tilt) => {
    let g = `<g transform="rotate(${tilt} ${x} 300)">`;
    g += `<ellipse cx="${x}" cy="306" rx="32" ry="6" fill="#0A1F2B" opacity=".18"/>`;
    g += `<path d="M${x + 30} 238 C${x + 58} 232 ${x + 58} 280 ${x + 28} 276" fill="none" stroke="#FFE9F2" stroke-width="9" stroke-linecap="round"/>`;
    g += `<path d="M${x - 32} 220 H${x + 32} V268 C${x + 32} 294 ${x + 20} 304 ${x} 304 C${x - 20} 304 ${x - 32} 294 ${x - 32} 268Z" fill="#FFE9F2"/>`;
    g += `<ellipse cx="${x}" cy="220" rx="32" ry="7" fill="#C97A4B"/>`;
    g += `<path d="M${x - 22} 238 C${x - 23} 256 ${x - 18} 270 ${x - 12} 278" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
    g += `<path d="M${x - 8} 206 C${x - 14} 194 ${x - 2} 186 ${x - 8} 174 M${x + 8} 208 C${x + 2} 196 ${x + 14} 188 ${x + 8} 176" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
    return g + `</g>`;
  };
  o += glass(92, -6) + glass(308, 6);
  return o;
};
