/* Love Tester: the front of a retro arcade love machine at night. A neon heart marquee, a glass love meter
   glowing up through its levels, and two big chrome-rimmed thumb buttons (rose and sky) lit from inside. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).lovetester = function () {
  const HP = "M12 21s-9-5.6-9-12A5 5 0 0 1 12 6a5 5 0 0 1 9 3c0 6.4-9 12-9 12z";
  let o = bgFill("#5A0F2A", "#14030B", { light: "#FF6F9A", lo: 0.3, lx: 50, ly: 10, vig: 0.42 });
  // cabinet body: lacquered red with chrome edges, in perspective
  const [cd, cu] = lg("#A3173F", "#4C0A1E");
  o += ssh(200, 392, 170, 14, 0.5, 10);
  o += `<path d="M58 30 H342 L360 400 H40 Z" fill="#2A0510"/>` + cd + `<path d="M64 24 H336 L352 400 H48 Z" fill="${cu}"/>`;
  o += `<path d="M64 24 L48 400" stroke="#F3DCE3" stroke-width="5" opacity=".7"/><path d="M336 24 L352 400" stroke="#F3DCE3" stroke-width="5" opacity=".45"/>`;
  for (let y = 40; y < 400; y += 14) o += `<path d="M${70 - (y - 24) * 0.043} ${y} H${330 + (y - 24) * 0.043}" stroke="#fff" stroke-width="1" opacity=".035"/>`;

  // marquee: a glass box with a neon heart and lettering made of light dots
  o += `<rect x="82" y="40" width="236" height="88" rx="18" fill="#12020A" stroke="#FF4F86" stroke-width="4"/>`;
  o += glowAt(200, 84, 90, "#FF4F86", 0.35, 16);
  const hs = 2.2;
  o += `<path transform="translate(${200 - 12 * hs} ${86 - 13 * hs}) scale(${hs})" d="${HP}" fill="none" stroke="#FF8FB0" stroke-width="2.6"/>`;
  o += `<path transform="translate(${200 - 12 * hs} ${86 - 13 * hs}) scale(${hs})" d="${HP}" fill="none" stroke="#FFE3EA" stroke-width="1"/>`;
  for (let k = 0; k < 9; k++) {
    o += `<circle cx="${96 + k * 9}" cy="${58 + (k % 2) * 0}" r="3" fill="#FFD1DE" opacity="${k % 3 ? 0.9 : 0.4}"/><circle cx="${304 - k * 9}" cy="58" r="3" fill="#FFD1DE" opacity="${k % 3 ? 0.4 : 0.9}"/>`;
    o += `<circle cx="${96 + k * 9}" cy="112" r="3" fill="#FFD1DE" opacity="${k % 3 ? 0.4 : 0.9}"/><circle cx="${304 - k * 9}" cy="112" r="3" fill="#FFD1DE" opacity="${k % 3 ? 0.9 : 0.4}"/>`;
  }

  // love meter: a tall glass tube filled most of the way, with level ticks
  const tx = 118, ty = 146, th = 128;
  o += `<rect x="${tx - 4}" y="${ty - 4}" width="44" height="${th + 8}" rx="22" fill="#E9D6DC"/><rect x="${tx}" y="${ty}" width="36" height="${th}" rx="18" fill="#12020A"/>`;
  const fg = U("mf");
  o += `<defs><linearGradient id="${fg}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6FD3FF"/><stop offset=".4" stop-color="#C78BFF"/><stop offset=".75" stop-color="#FF4F86"/><stop offset="1" stop-color="#FF2D5F"/></linearGradient></defs>`;
  o += glowAt(tx + 18, ty + 60, 50, "#FF4F86", 0.35, 12);
  o += `<rect x="${tx + 4}" y="${ty + 22}" width="28" height="${th - 26}" rx="14" fill="url(#${fg})"/><rect x="${tx + 9}" y="${ty + 28}" width="6" height="${th - 40}" rx="3" fill="#fff" opacity=".35"/>`;
  for (let k = 1; k < 6; k++) o += `<path d="M${tx + 40} ${ty + k * (th / 6)} h10" stroke="#FFD1DE" stroke-width="3" stroke-linecap="round" opacity="${k === 1 ? 1 : 0.5}"/>`;
  o += `<circle cx="${tx + 18}" cy="${ty + th + 18}" r="20" fill="#E9D6DC"/><circle cx="${tx + 18}" cy="${ty + th + 18}" r="15" fill="#FF2D5F"/>` + glowAt(tx + 18, ty + th + 18, 26, "#FF2D5F", 0.5, 8);

  // the pulsing heart with rings closing in, on the right
  const hx = 250, hy = 206;
  for (const [r, op] of [[62, 0.25], [46, 0.5]]) o += `<circle cx="${hx}" cy="${hy}" r="${r}" fill="none" stroke="#FFD1DE" stroke-width="4" opacity="${op}"/>`;
  o += glowAt(hx, hy, 50, "#FF2D5F", 0.6, 14);
  const h2 = 2.6;
  o += `<path transform="translate(${hx - 12 * h2} ${hy - 13 * h2 + 3}) scale(${h2})" d="${HP}" fill="#B3123F"/><path transform="translate(${hx - 12 * h2} ${hy - 13 * h2}) scale(${h2})" d="${HP}" fill="#FF2D5F"/>`;
  o += `<path d="M${hx - 18} ${hy - 12} q4 -8 12 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
  o += sparkle(hx + 44, hy - 46, 8, "#FFFFFF", 0.9) + sparkle(hx - 50, hy + 40, 6, "#FFE3EA", 0.8);

  // control deck and two big thumb buttons
  o += `<path d="M44 312 H356 L366 400 H34 Z" fill="#2A0510"/><path d="M48 306 H352 L360 330 H40 Z" fill="#7A1A34"/>`;
  const button = (cx, base, deep, hi, glow) => {
    const [bd, bu] = rg(hi, base, 40, 30, 75);
    return glowAt(cx, 350, 70, glow, 0.5, 18) + `<ellipse cx="${cx}" cy="364" rx="64" ry="24" fill="#1A030A"/>` +
      `<ellipse cx="${cx}" cy="356" rx="62" ry="26" fill="#E9D6DC"/><ellipse cx="${cx}" cy="352" rx="52" ry="20" fill="${deep}"/>` +
      bd + `<ellipse cx="${cx}" cy="346" rx="50" ry="19" fill="${bu}"/><ellipse cx="${cx - 14}" cy="340" rx="20" ry="6" fill="#fff" opacity=".45"/>`;
  };
  o += button(124, "#FF4F86", "#7A0E30", "#FFC2D6", "#FF4F86");
  o += button(276, "#3F8FE0", "#123E7A", "#CDEBFF", "#6FD3FF");
  return o;
};
