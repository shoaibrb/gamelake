/* Date Night Questions: a picnic blanket at night under string lights, two plates with heart cookies, a question card and a jar candle. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).datenight = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#6B2D5C", "#1E0C28", { light: "#FFB35C", lo: 0.3, lx: 50, ly: 50, vig: 0.36 });
  o += glowAt(200, 220, 150, "#FFB35C", 0.32, 36);
  // distant grass horizon
  o += `<path d="M0 214 C90 200 160 220 240 208 S350 200 400 212 V400 H0Z" fill="#24102F"/>`;
  // string lights
  o += `<path d="M-10 40 Q100 118 200 70 T410 44" fill="none" stroke="#2B1030" stroke-width="3.5"/>`;
  const bulbs = [[34, 72], [82, 92], [132, 98], [182, 80], [236, 74], [290, 86], [340, 70], [384, 52]];
  for (const [x, y] of bulbs) {
    o += glowAt(x, y + 12, 22, "#FFC76B", 0.55, 8);
    o += `<rect x="${x - 3}" y="${y - 4}" width="6" height="8" rx="2" fill="#3A2038"/>`;
    o += `<ellipse cx="${x}" cy="${y + 12}" rx="8.5" ry="11" fill="#FFD98A"/><ellipse cx="${x - 2.5}" cy="${y + 8}" rx="3" ry="4.5" fill="#FFF8DC"/>`;
  }
  // blanket in perspective with gingham
  const A = [96, 214], B = [304, 214], C = [440, 400], D = [-40, 400];
  o += ssh(200, 396, 230, 14, 0.5, 12);
  o += `<clipPath id="bl"><path d="M${A} L${B} L${C} L${D}Z"/></clipPath>`;
  o += `<path d="M${A} L${B} L${C} L${D}Z" fill="#E84B7A"/>`;
  o += `<g clip-path="url(#bl)">`;
  for (let i = -3; i <= 9; i++) {
    const xt = 96 + i * 26, xb = -40 + i * 60;
    o += `<path d="M${xt} 214 L${xb} 400 L${xb + 30} 400 L${xt + 13} 214Z" fill="#FFF0F4" opacity=".55"/>`;
  }
  let y = 214, step = 8;
  while (y < 410) { o += `<rect x="-60" y="${y}" width="520" height="${step * 0.5}" fill="#FFF0F4" opacity=".5"/>`; y += step; step *= 1.32; }
  o += `<rect x="-60" y="214" width="520" height="190" fill="#FFB35C" opacity=".1"/>`;
  o += `</g>`;
  o += `<path d="M${A} L${B}" stroke="#FFC9D8" stroke-width="4"/>`;
  o += `<path d="M${A} L${D}" stroke="#B02A58" stroke-width="3" opacity=".6"/><path d="M${B} L${C}" stroke="#B02A58" stroke-width="3" opacity=".6"/>`;
  // plates with heart cookies
  const plate = (x, y, rx, ry, cookie) => {
    let g = ssh(x + 6, y + 14, rx, ry * 0.8, 0.5, 6);
    g += `<ellipse cx="${x}" cy="${y + 7}" rx="${rx}" ry="${ry}" fill="#C9B79A"/>`;
    g += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFF6E8"/>`;
    g += `<ellipse cx="${x}" cy="${y + 2}" rx="${rx * 0.72}" ry="${ry * 0.72}" fill="#EAD9BD"/>`;
    g += `<ellipse cx="${x}" cy="${y + 1}" rx="${rx * 0.7}" ry="${ry * 0.68}" fill="#FFF9EE"/>`;
    const s = rx / 24;
    g += `<path transform="translate(${x - 12 * s} ${y - 13 * s + 4}) scale(${s})" d="${H}" fill="${cookie[1]}"/>`;
    g += `<path transform="translate(${x - 12 * s} ${y - 13 * s - 1}) scale(${s})" d="${H}" fill="${cookie[0]}"/>`;
    g += `<path d="M${x - 8 * s} ${y - 5 * s} q${2 * s} ${-5 * s} ${7 * s} ${-5 * s}" stroke="#fff" stroke-width="${3 * s}" stroke-linecap="round" fill="none" opacity=".55"/>`;
    return g;
  };
  o += plate(98, 324, 80, 23, ["#FF8FB0", "#C23A68"]);
  o += plate(306, 324, 80, 23, ["#FFC66B", "#D98A22"]);
  // question card lying between the plates
  o += ssh(202, 336, 50, 8, 0.5, 5);
  o += `<g transform="translate(202 304) skewX(-8) rotate(-4)">`;
  o += `<rect x="-42" y="-34" width="84" height="76" rx="12" fill="#C9B79A" transform="translate(0 6)"/>`;
  o += `<rect x="-42" y="-34" width="84" height="76" rx="12" fill="#FFF8EA"/>`;
  o += `<rect x="-34" y="-26" width="68" height="60" rx="8" fill="none" stroke="#E84B7A" stroke-width="3" opacity=".5"/>`;
  o += T(2, 10, "?", 68, "#8C2A6E", 'opacity=".3"') + T(0, 6, "?", 68, "#C2309E");
  o += `</g>`;
  // jar candle at the back
  o += ssh(200, 238, 30, 6, 0.5, 4);
  o += `<path d="M176 196 h48 v34 a24 8 0 0 1 -48 0z" fill="#FFE2B8" opacity=".95"/>`;
  o += `<ellipse cx="200" cy="196" rx="24" ry="6" fill="#FFF6DC"/>`;
  o += `<path d="M182 202 v24" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
  o += glowAt(200, 180, 34, "#FFC15E", 0.8, 12);
  o += `<path d="M200 156 C212 170 214 184 200 192 C186 184 188 170 200 156Z" fill="#FFA43F"/><path d="M200 170 C206 178 206 186 200 190 C194 186 194 178 200 170Z" fill="#FFE79A"/>`;
  o += sparkle(46, 160, 7, "#FFE3A8", 0.9) + sparkle(356, 150, 9, "#FFE3A8", 0.9) + sparkle(250, 130, 5, "#FFF6C8", 0.7);
  return o;
};
