/* Duet Rhythm: a little night stage. Two turtles (pink shell on keytar, blue shell on drums) under two spotlights,
   two neon note highways coming down towards them, gold duet notes on both, a glowing "harmony" ribbon. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).duet = function () {
  let o = bgFill("#170B2A", "#2A1248", { light: "#FF6FA3", lo: 0.2, lx: 50, ly: 10, vig: 0.4 });
  o += `<defs>
<linearGradient id="dbeamP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6FA3" stop-opacity=".55"/><stop offset="1" stop-color="#FF6FA3" stop-opacity="0"/></linearGradient>
<linearGradient id="dbeamB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FB0FF" stop-opacity=".55"/><stop offset="1" stop-color="#4FB0FF" stop-opacity="0"/></linearGradient>
<linearGradient id="dfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A1A5C"/><stop offset="1" stop-color="#140826"/></linearGradient>
<linearGradient id="dhwP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6FA3" stop-opacity="0"/><stop offset="1" stop-color="#FF6FA3" stop-opacity=".35"/></linearGradient>
<linearGradient id="dhwB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FB0FF" stop-opacity="0"/><stop offset="1" stop-color="#4FB0FF" stop-opacity=".35"/></linearGradient>
<linearGradient id="dgold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF6FA3"/><stop offset=".5" stop-color="#FFD36B"/><stop offset="1" stop-color="#4FB0FF"/></linearGradient>
</defs>`;
  // stars and lights strung across the top
  for (let i = 0; i < 30; i++) o += `<circle cx="${(i * 89) % 400}" cy="${(i * 37) % 120}" r="${0.7 + (i % 3) * 0.4}" fill="#fff" opacity="${0.25 + (i % 4) * 0.12}"/>`;
  o += `<path d="M-10 40 Q200 86 410 40" stroke="#5A3A7A" stroke-width="1.5" fill="none"/>`;
  for (let i = 0; i < 11; i++) {
    const x = -2 + i * 40, y = 40 + 46 * (1 - Math.pow((x - 200) / 210, 2)) * 1;
    const c = ["#FF6FA3", "#FFD36B", "#4FB0FF"][i % 3];
    o += glowAt(x, y + 5, 10, c, 0.5, 4) + `<circle cx="${x}" cy="${y + 5}" r="4" fill="${c}"/>`;
  }
  // spotlights
  o += `<path d="M80 0 L20 330 L170 330Z" fill="url(#dbeamP)" opacity=".6"/><path d="M320 0 L230 330 L380 330Z" fill="url(#dbeamB)" opacity=".6"/>`;
  // two note highways in perspective
  const hw = (x0, x1, col, grad) => `<path d="M${x0 - 22} 90 L${x0 + 22} 90 L${x1 + 62} 262 L${x1 - 62} 262Z" fill="url(#${grad})" stroke="${col}" stroke-opacity=".7" stroke-width="2"/>` +
    `<path d="M${x0 - 7} 90 L${x1 - 21} 262 M${x0 + 7} 90 L${x1 + 21} 262" stroke="${col}" stroke-opacity=".25" stroke-width="1.5"/>` +
    `<rect x="${x1 - 64}" y="256" width="128" height="6" rx="3" fill="${col}"/>`;
  o += hw(120, 104, "#FF6FA3", "dhwP") + hw(280, 296, "#4FB0FF", "dhwB");
  const gem = (x, y, s, c) => glowAt(x, y, 16 * s, c, 0.5, 6) + `<rect x="${x - 14 * s}" y="${y - 6 * s}" width="${28 * s}" height="${12 * s}" rx="${6 * s}" fill="${c}" stroke="#fff" stroke-width="${1.5 * s}" stroke-opacity=".7"/>`;
  o += gem(108, 140, 0.75, "#FF6FA3") + gem(96, 208, 1, "#FF6FA3") + gem(304, 120, 0.7, "#4FB0FF") + gem(276, 180, 0.9, "#4FB0FF");
  // the gold duet notes on both highways, joined by a ribbon
  o += `<path d="M126 236 Q200 214 274 236" stroke="url(#dgold)" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`;
  o += gem(126, 236, 1.15, "#FFD36B") + gem(274, 236, 1.15, "#FFD36B");
  o += sparkle(200, 214, 7, "#FFF6C8", 0.95) + sparkle(160, 200, 4, "#FFF6C8", 0.7) + sparkle(244, 200, 4, "#FFF6C8", 0.7);
  // stage floor
  o += `<path d="M-10 290 Q200 270 410 290 V410 H-10Z" fill="url(#dfloor)"/><path d="M-10 290 Q200 270 410 290" stroke="#FFD36B" stroke-width="2.5" fill="none" opacity=".6"/>`;
  o += `<ellipse cx="96" cy="350" rx="70" ry="12" fill="#FF6FA3" opacity=".18"/><ellipse cx="304" cy="350" rx="70" ry="12" fill="#4FB0FF" opacity=".18"/>`;
  // turtle (feet at x,y), shell in the player's colour
  const turtle = (x, y, shell, s, face) => {
    let rim = "";
    for (let k = 0; k < 9; k++) rim += `<circle cx="${(-22 + (44 * k) / 8).toFixed(1)}" cy="${-4 - 1.5 * (k % 2)}" r="4" fill="${shell}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s * face} ${s})">` +
      `<ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(0,0,0,.3)"/><ellipse cx="0" cy="-24" rx="25" ry="24" fill="${shell}"/>` +
      `<ellipse cx="0" cy="-24" rx="25" ry="24" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>${rim}` +
      `<path d="M-17 -38 L-8 -44 L8 -44 L17 -38 M-24 -24 L-16 -26 M24 -24 L16 -26" stroke="rgba(255,255,255,.45)" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
      `<ellipse cx="-9" cy="-1" rx="7" ry="4.5" fill="#7CC56C"/><ellipse cx="9" cy="-1" rx="7" ry="4.5" fill="#7CC56C"/>` +
      `<ellipse cx="0" cy="-18" rx="14" ry="16" fill="#FFF1C4"/><path d="M-12 -24 H12 M-13 -16 H13 M-11 -8 H11 M0 -33 V-3" stroke="#E6C98A" stroke-width="1.6" fill="none"/>` +
      `<g transform="translate(2 -44)"><ellipse cx="0" cy="0" rx="15" ry="13.5" fill="#9ED98A"/>` +
      `<ellipse cx="-5" cy="-2" rx="4.4" ry="5.4" fill="#fff"/><ellipse cx="6" cy="-2" rx="4.4" ry="5.4" fill="#fff"/>` +
      `<circle cx="-4" cy="-1" r="2.7" fill="#1D2433"/><circle cx="7" cy="-1" r="2.7" fill="#1D2433"/><circle cx="-3.2" cy="-2.3" r=".9" fill="#fff"/><circle cx="7.8" cy="-2.3" r=".9" fill="#fff"/>` +
      `<path d="M-2 5 Q1.5 8 5 5" stroke="#2A5A2A" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="4" r="2.6" fill="#FF96B4" opacity=".6"/><circle cx="11" cy="4" r="2.6" fill="#FF96B4" opacity=".6"/></g></g>`;
  };
  // pink turtle with a keytar
  o += turtle(96, 352, "#FF6FA3", 1.7, 1);
  o += `<g transform="translate(96 322) rotate(-18)"><rect x="-44" y="-9" width="84" height="20" rx="8" fill="#FFFFFF" stroke="#C2185B" stroke-width="2.5"/>` +
    [0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${-34 + k * 9}" y="-6" width="7" height="13" rx="1.5" fill="${k % 3 === 1 ? "#1D2433" : "#FFE4EE"}"/>`).join("") +
    `<rect x="36" y="-5" width="22" height="8" rx="3" fill="#FF6FA3"/></g>`;
  o += `<ellipse cx="68" cy="320" rx="7" ry="10" fill="#9ED98A" transform="rotate(30 68 320)"/><ellipse cx="124" cy="314" rx="7" ry="10" fill="#9ED98A" transform="rotate(-30 124 314)"/>`;
  // blue turtle behind a little drum kit
  o += turtle(304, 340, "#4FB0FF", 1.7, -1);
  o += `<ellipse cx="304" cy="360" rx="38" ry="30" fill="#1565C0" stroke="#4FB0FF" stroke-width="3"/><ellipse cx="304" cy="360" rx="24" ry="18" fill="#0D2A55"/><circle cx="304" cy="360" r="8" fill="#FFD36B" opacity=".85"/>`;
  o += `<ellipse cx="256" cy="318" rx="20" ry="6" fill="#FFD36B" stroke="#C29A2A" stroke-width="1.5"/><rect x="255" y="318" width="2" height="40" fill="#8A8FA8"/>`;
  o += `<ellipse cx="352" cy="324" rx="18" ry="9" fill="#4FB0FF" stroke="#fff" stroke-width="1.5"/><rect x="342" y="324" width="20" height="18" fill="#1565C0"/>`;
  o += `<path d="M282 300 L262 284 M326 300 L348 286" stroke="#E8B47A" stroke-width="4" stroke-linecap="round"/>`;
  // music notes drifting up
  const nt = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="6" ry="4.5" transform="rotate(-20)"/><rect x="4.5" y="-22" width="2.4" height="22"/><path d="M6.9 -22 q10 4 8 14 q-2 -7 -8 -8z"/></g>`;
  o += nt(40, 260, "#FF9EC0", 1.1) + nt(372, 250, "#8FCBFF", 1) + nt(200, 300, "#FFD36B", 1.3);
  return o;
};
