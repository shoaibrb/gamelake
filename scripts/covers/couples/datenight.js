/* Date Night Questions: a candle with a heart-shaped glow and two glasses on a small table */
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
  // two glasses
  const glass = (x, tilt) => {
    let g = `<g transform="rotate(${tilt} ${x} 300)">`;
    g += `<ellipse cx="${x}" cy="306" rx="26" ry="6" fill="#FFD8E8" opacity=".85"/>`;
    g += `<rect x="${x - 3}" y="262" width="6" height="44" rx="3" fill="#FFD8E8" opacity=".9"/>`;
    g += `<path d="M${x - 30} 196 H${x + 30} C${x + 30} 238 ${x + 16} 264 ${x} 264 C${x - 16} 264 ${x - 30} 238 ${x - 30} 196Z" fill="#FFE9F2" opacity=".55"/>`;
    g += `<path d="M${x - 27} 218 H${x + 27} C${x + 24} 244 ${x + 14} 262 ${x} 262 C${x - 14} 262 ${x - 24} 244 ${x - 27} 218Z" fill="#F0558A"/>`;
    g += `<path d="M${x - 20} 204 C${x - 21} 226 ${x - 14} 244 ${x - 8} 252" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
    return g + `</g>`;
  };
  o += glass(92, -6) + glass(308, 6);
  return o;
};
