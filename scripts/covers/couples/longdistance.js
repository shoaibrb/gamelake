/* Long Distance Questions: two little islands with lit houses across a sunset sea, a paper plane carrying a heart along a dotted path. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).longdistance = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#1D6F9A", "#0A2A48", { light: "#FFB38A", lo: 0.42, lx: 50, ly: 66, vig: 0.3 });
  o += glowAt(200, 262, 150, "#FF8A6B", 0.6, 30);
  // sun peeking at the horizon
  o += `<circle cx="200" cy="262" r="40" fill="#FFD9A0" opacity=".9"/>`;
  // clouds
  const cloud = (x, y, s, c, op) => `<g opacity="${op}" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="12" fill="${c}"/><ellipse cx="-14" cy="-8" rx="20" ry="12" fill="${c}"/><ellipse cx="14" cy="-10" rx="24" ry="14" fill="${c}"/></g>`;
  o += cloud(70, 190, 1, "#FFB8A0", 0.55) + cloud(340, 160, 0.9, "#FFB8A0", 0.5) + cloud(300, 232, 0.6, "#FFD0B0", 0.5);
  // sea: horizon + banded waves
  o += `<rect x="0" y="262" width="400" height="138" fill="#0F4A6E"/>`;
  o += `<rect x="0" y="262" width="400" height="138" fill="#FF8A6B" opacity=".18"/>`;
  o += `<path d="M0 300 C70 292 130 306 200 298 S330 292 400 302 V400 H0Z" fill="#0C3D60"/>`;
  o += `<path d="M0 340 C90 330 150 350 220 338 S340 332 400 344 V400 H0Z" fill="#082F4E"/>`;
  for (const [x, y, w] of [[170, 270, 60], [186, 282, 30], [150, 292, 90], [174, 312, 50], [140, 326, 80], [190, 352, 36], [60, 368, 70], [290, 372, 60]])
    o += `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#FFC9A0" opacity="${y < 300 ? 0.55 : 0.28}"/>`;
  // dotted flight path
  o += `<path d="M104 196 C130 40 270 40 296 196" fill="none" stroke="#FFF6E8" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15" opacity=".95"/>`;
  // an island with a house
  const island = (cx, roof, wall, treeC, flip) => {
    let g = `<g transform="translate(${cx} 330) scale(.86) translate(${-cx} -330)">` + ssh(cx, 330, 94, 12, 0.5, 9);
    g += `<path d="M${cx - 92} 292 Q${cx - 80} 336 ${cx} 338 Q${cx + 80} 336 ${cx + 92} 292Z" fill="#8A3F36"/>`;
    g += `<path d="M${cx - 92} 292 Q${cx - 84} 318 ${cx - 40} 326 Q${cx - 60} 306 ${cx - 56} 292Z" fill="#A9503F"/>`;
    g += `<ellipse cx="${cx}" cy="290" rx="94" ry="32" fill="#E8B77A"/>`;
    g += `<ellipse cx="${cx}" cy="284" rx="82" ry="27" fill="#6FC96B"/>`;
    g += `<ellipse cx="${cx - 10}" cy="278" rx="52" ry="14" fill="#9BE57F" opacity=".7"/>`;
    // house
    const hx = cx + (flip ? -8 : 8);
    g += ssh(hx, 292, 42, 8, 0.45, 5);
    g += slab(hx - 34, 230, 68, 54, 7, "#FFF6E8", "#DDBF98", 5);
    g += `<path d="M${hx - 44} 238 L${hx} 190 L${hx + 44} 238Z" fill="${roof[1]}" transform="translate(0 4)"/>`;
    g += `<path d="M${hx - 44} 238 L${hx} 190 L${hx + 44} 238Z" fill="${roof[0]}"/>`;
    g += `<path d="M${hx - 44} 238 L${hx} 190 L${hx - 8} 190 L${hx - 40} 238Z" fill="#fff" opacity=".2"/>`;
    g += `<rect x="${hx - 22}" y="256" width="16" height="28" rx="4" fill="#4A2A38"/>`;
    g += `<rect x="${hx + 6}" y="250" width="20" height="18" rx="4" fill="#FFD23F"/>` + glowAt(hx + 16, 259, 18, "#FFD23F", 0.5, 7);
    g += `<path d="M${hx + 6} 259 h20 M${hx + 16} 250 v18" stroke="#C98A1A" stroke-width="2"/>`;
    // little tree
    const tx = cx + (flip ? 66 : -66);
    g += `<rect x="${tx - 3}" y="262" width="6" height="22" rx="3" fill="#7A4A2A"/><circle cx="${tx}" cy="254" r="17" fill="${treeC[1]}"/><circle cx="${tx - 3}" cy="250" r="14" fill="${treeC[0]}"/>`;
    return g + `</g>`;
  };
  o += island(92, ["#E0503F", "#A9301F"], "", ["#4FBF6A", "#2E8F4F"], false);
  o += island(308, ["#1FB6A8", "#128278"], "", ["#4FBF6A", "#2E8F4F"], true);
  // reflections of the lit windows
  o += `<rect x="112" y="344" width="14" height="4" rx="2" fill="#FFD23F" opacity=".4"/><rect x="298" y="344" width="14" height="4" rx="2" fill="#FFD23F" opacity=".4"/>`;
  // paper plane + heart
  o += glowAt(200, 78, 54, "#FFF1D6", 0.35, 18);
  o += `<g transform="translate(200 88) rotate(-6) scale(1.15)">` +
    `<path d="M-56 6 L58 -34 L12 42 L-2 16Z" fill="#E8D8BC" transform="translate(4 8)" opacity=".5"/>` +
    `<path d="M-56 6 L58 -34 L-2 16Z" fill="#FFFFFF"/>` +
    `<path d="M-2 16 L58 -34 L12 42Z" fill="#E3D0B0"/>` +
    `<path d="M-2 16 L12 42 L14 22Z" fill="#BFA784"/></g>`;
  o += `<path transform="translate(166 118) scale(2.2)" d="${H}" fill="#C43A5A"/><path transform="translate(166 114) scale(2.2)" d="${H}" fill="#FF6F8D"/>`;
  o += sparkle(344, 70, 11, "#FFD23F") + sparkle(52, 90, 8, "#FFF6C8", 0.85) + sparkle(262, 30, 6, "#FFF6C8", 0.8) + sparkle(130, 34, 7, "#FFD23F", 0.8);
  return o;
};
