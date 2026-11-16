/* Seesaw: an arctic night. A wooden plank balanced on an ice peak; the blue-scarf penguin has just landed on the
   low end and the pink-scarf penguin is flung up towards a golden fish. Aurora, moon, icebergs, a calm sea. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).seesaw = function () {
  let o = bgFill("#101A44", "#3C6AA8", { light: "#7CFFD0", lo: 0.18, lx: 30, ly: 20, vig: 0.34 });
  // stars
  for (let i = 0; i < 40; i++) o += `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 180}" r="${0.8 + (i % 3) * 0.5}" fill="#fff" opacity="${0.4 + (i % 4) * 0.15}"/>`;
  // aurora ribbons
  const [au] = [`<defs><linearGradient id="sau" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7CFFD0" stop-opacity="0"/><stop offset=".35" stop-color="#7CFFD0" stop-opacity=".5"/><stop offset=".7" stop-color="#B48CFF" stop-opacity=".45"/><stop offset="1" stop-color="#B48CFF" stop-opacity="0"/></linearGradient></defs>`];
  o += au + `<path d="M-10 92 Q90 40 200 96 T410 80 V128 Q300 112 200 140 T-10 132Z" fill="url(#sau)"/>` + `<path d="M-10 140 Q120 100 230 146 T410 132 V160 Q300 150 220 170 T-10 166Z" fill="url(#sau)" opacity=".55"/>`;
  // moon
  o += glowAt(330, 64, 60, "#FFF6E0", 0.4, 18) + `<circle cx="330" cy="64" r="26" fill="#FFF6E0"/><circle cx="322" cy="58" r="5" fill="#EADFC6" opacity=".6"/>`;
  // far icebergs
  o += `<path d="M-10 268 L30 218 L52 234 L84 200 L130 268Z" fill="#CFE4F6" opacity=".45"/><path d="M270 268 L310 222 L330 236 L362 206 L410 268Z" fill="#CFE4F6" opacity=".4"/>`;
  // sea
  o += `<defs><linearGradient id="ssea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A6AA8"/><stop offset="1" stop-color="#0F3768"/></linearGradient><linearGradient id="sice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".25" stop-color="#E2F2FF"/><stop offset="1" stop-color="#8FC4EA"/></linearGradient></defs>`;
  o += `<rect y="262" width="400" height="138" fill="url(#ssea)"/>`;
  for (let i = 0; i < 4; i++) {
    let d = `M-10 ${284 + i * 26}`;
    for (let x = -10; x < 410; x += 40) d += ` q10 -6 20 0 t20 0`;
    o += `<path d="${d}" stroke="#FFFFFF" stroke-opacity="${0.3 - i * 0.06}" stroke-width="2.5" fill="none"/>`;
  }
  // middle floe with the ice peak
  o += `<path d="M140 300 h120 l-12 32 h-96z" fill="url(#sice)"/><rect x="138" y="294" width="124" height="10" rx="5" fill="#fff"/>`;
  o += `<path d="M184 296 L200 262 L216 296Z" fill="#E2F2FF" stroke="#9FC4E8" stroke-width="2"/>`;
  // the plank, tipped down to the right
  o += `<g transform="translate(0 7) rotate(16 200 255)"><rect x="56" y="250" width="288" height="14" rx="6" fill="#C98B4F"/><rect x="56" y="250" width="288" height="4" rx="2" fill="#E8B47A"/><rect x="56" y="247" width="288" height="4" rx="2" fill="#fff" opacity=".9"/>` +
    [0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${72 + k * 40}" y="252" width="2.5" height="10" fill="#A46C3A"/>`).join("") + `</g>`;
  // penguin
  const peng = (x, y, s, scarf, flip, wing) => {
    const fx = flip ? -1 : 1;
    return `<g transform="translate(${x} ${y}) scale(${s * fx} ${s})">` +
      `<ellipse cx="-8" cy="-2" rx="7" ry="3.2" fill="#FF9A3C"/><ellipse cx="9" cy="-2" rx="7" ry="3.2" fill="#FF9A3C"/>` +
      `<ellipse cx="0" cy="-22" rx="18" ry="21" fill="#1D2433"/><ellipse cx="3" cy="-19" rx="12" ry="16" fill="#FBFDFF"/>` +
      `<ellipse cx="-17" cy="-18" rx="4.5" ry="11" fill="#1D2433" transform="rotate(${wing} -15 -26)"/>` +
      `<ellipse cx="2" cy="-30" rx="4.2" ry="5" fill="#fff"/><ellipse cx="11" cy="-30" rx="4.2" ry="5" fill="#fff"/><circle cx="3.5" cy="-29.5" r="2.4" fill="#1D2433"/><circle cx="12.5" cy="-29.5" r="2.4" fill="#1D2433"/><circle cx="4.2" cy="-30.6" r=".8" fill="#fff"/><circle cx="13.2" cy="-30.6" r=".8" fill="#fff"/>` +
      `<path d="M6 -25 L15 -23 L6 -21Z" fill="#FF9A3C"/><circle cx="-1" cy="-22" r="3" fill="#FF96B4" opacity=".55"/><circle cx="15" cy="-22" r="3" fill="#FF96B4" opacity=".55"/>` +
      `<rect x="-16" y="-18" width="32" height="6" rx="3" fill="${scarf}"/><path d="M-12 -14 L-19 -2 L-12 -4 L-8 -13Z" fill="${scarf}"/></g>`;
  };
  // blue penguin, landed on the low right end
  o += peng(318, 304, 1.25, "#4FB0FF", true, 20);
  o += `<path d="M300 318 q-10 6 -22 4 M340 320 q10 6 22 2" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>`;
  // pink penguin flying up with speed lines
  o += `<path d="M96 210 v40 M110 196 v36 M82 200 v30" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  o += peng(100, 172, 1.35, "#FF6FA3", false, -60);
  // the golden fish
  o += glowAt(118, 96, 34, "#FFE28C", 0.55, 10) + `<g transform="translate(118 96) scale(1.6)"><path d="M-12 0 Q-3 -9 6 0 Q-3 9 -12 0Z M4 0 L12 -7 L12 7Z" fill="#FFCF5A" stroke="#D99A2A" stroke-width="1.2"/><circle cx="-6" cy="-1.5" r="1.6" fill="#3A2A10"/></g>`;
  o += sparkle(150, 78, 6, "#FFF6C8", 0.9) + sparkle(84, 74, 4, "#FFF6C8", 0.8) + sparkle(250, 150, 4, "#FFFFFF", 0.6);
  return o;
};
