/* Heartstring: twilight over the lantern rooftops. Rosa stands firm on a tiled roof and holds the glowing
   string; Blu swings across the gap towards the lit lantern door. A line of paper lanterns and the moon above. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).heartstring = function () {
  let o = bgFill("#2C1D55", "#5A3260", { light: "#FFE7BF", lo: 0.3, lx: 80, ly: 16, vig: 0.36 });
  // moon and stars
  o += glowAt(326, 70, 70, "#FFE7BF", 0.35, 22) + `<circle cx="326" cy="70" r="34" fill="#FFE7BF"/><circle cx="316" cy="64" r="7" fill="#E9C99B" opacity=".55"/><circle cx="338" cy="80" r="5" fill="#E9C99B" opacity=".45"/>`;
  o += sparkle(46, 40, 6, "#FFF4E0", 0.8) + sparkle(150, 26, 4, "#FFF4E0", 0.7) + sparkle(250, 120, 5, "#FFF4E0", 0.6);
  // far roofs
  o += `<path d="M0 250 L30 236 L60 250 L60 226 L104 226 L104 244 L140 222 L176 244 L176 232 L230 232 L230 246 L262 228 L296 246 L300 230 L352 230 L352 244 L400 226 V400 H0Z" fill="#3A2350"/>`;
  o += `<path d="M0 280 L46 262 L92 280 L92 266 L150 266 L150 282 L196 262 L240 282 L282 270 L330 284 L370 266 L400 278 V400 H0Z" fill="#2B1A3E"/>`;
  // lantern string
  o += `<path d="M-4 118 Q120 168 260 134 T404 120" stroke="#2A1428" stroke-width="2" fill="none" opacity=".8"/>`;
  [[40, 132, "#FF8A5C"], [96, 146, "#FFB36B"], [156, 150, "#FF6F99"], [216, 143, "#FFD36B"], [372, 120, "#FF8A5C"]].forEach(([x, y, c]) => {
    o += glowAt(x, y + 12, 26, "#FFB46E", 0.4, 8) + `<rect x="${x - 9}" y="${y}" width="18" height="22" rx="8" fill="${c}"/><rect x="${x - 6}" y="${y}" width="12" height="3" fill="#5A2418" opacity=".6"/><rect x="${x - 6}" y="${y + 19}" width="12" height="3" fill="#5A2418" opacity=".6"/>`;
  });
  // the two roofs: brick body, roof-tile lip
  const roof = (x, y, w) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${400 - y}" fill="#5A3A33"/>`;
    for (let r = y + 24; r < 400; r += 20) s += `<rect x="${x}" y="${r}" width="${w}" height="2" fill="#000" opacity=".16"/>`;
    s += `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="16" rx="4" fill="#8A5A48"/>`;
    for (let k = x; k < x + w; k += 16) s += `<path d="M${k} ${y + 12} a8 8 0 0 0 16 0z" fill="#A8705A"/>`;
    return s + `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="3" rx="1.5" fill="#FFDCB4" opacity=".35"/>`;
  };
  o += roof(-10, 300, 150) + roof(262, 262, 150);
  // spikes in the gap
  for (let k = 0; k < 7; k++) o += `<path d="M${144 + k * 17} 400 l8.5 -26 l8.5 26z" fill="#B7A1B4"/>`;
  // the door on the right roof
  o += glowAt(342, 214, 70, "#FFB36B", 0.5, 18);
  o += `<path d="M310 262 V214 a32 32 0 0 1 64 0 V262z" fill="#3A2030"/><path d="M316 262 V216 a26 26 0 0 1 52 0 V262z" fill="#FFC27A"/><line x1="342" y1="192" x2="342" y2="262" stroke="#8A3A22" stroke-width="2.5" opacity=".6"/>`;
  o += `<path d="M342 182 c-14 -10 -8 -24 0 -16 c8 -8 14 6 0 16z" fill="#FF6F99"/>`;
  // a star waiting over the gap
  const star = (x, y, r) => { let p = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; p += `${i ? "L" : "M"}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`; } return p + "Z"; };
  o += glowAt(196, 176, 30, "#FFD76B", 0.6, 8) + `<path d="${star(196, 176, 17)}" fill="#FFD76B"/><path d="${star(194, 173, 7)}" fill="#FFF3C4"/>`;
  // lantern spirits
  const spirit = (x, y, s, face, deep, glow, look, rot = 0) => {
    const [fd, fu] = rg(glow, deep, 36, 28, 80);
    let g = glowAt(x, y, s * 1.45, glow, 0.42, 12) + fd;
    g += `<g transform="rotate(${rot} ${x} ${y})">`;
    g += `<ellipse cx="${x}" cy="${y + 5}" rx="${s}" ry="${s * 1.08}" fill="${deep}"/>`;
    g += `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * 1.08}" fill="${fu}"/>`;
    g += `<ellipse cx="${x}" cy="${y}" rx="${s * 0.5}" ry="${s * 1.05}" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/><ellipse cx="${x}" cy="${y}" rx="${s * 0.82}" ry="${s * 1.06}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".18"/>`;
    g += `<rect x="${x - s * 0.45}" y="${y - s * 1.16}" width="${s * 0.9}" height="9" rx="3" fill="#3A2030"/><rect x="${x - s * 0.4}" y="${y + s * 1.0}" width="${s * 0.8}" height="8" rx="3" fill="#3A2030"/>`;
    for (const k of [-1, 1]) g += `<ellipse cx="${x + look + k * s * 0.3}" cy="${y - 2}" rx="${s * 0.09}" ry="${s * 0.13}" fill="#2A1020"/><circle cx="${x + look + k * s * 0.3 + 2}" cy="${y - 6}" r="${s * 0.035}" fill="#fff"/>`;
    for (const k of [-1, 1]) g += `<ellipse cx="${x + look + k * s * 0.52}" cy="${y + s * 0.3}" rx="${s * 0.11}" ry="${s * 0.06}" fill="#fff" opacity=".28"/>`;
    return g + `</g>`;
  };
  // string: from Rosa (left roof) curving down to Blu mid-swing
  const ax = 84, ay = 262, bx = 272, by = 196;
  o += `<defs><linearGradient id="hsS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF6F99"/><stop offset="1" stop-color="#4F9BFF"/></linearGradient></defs>`;
  o += `<path d="M${ax} ${ay} Q176 288 ${bx} ${by}" stroke="url(#hsS)" stroke-width="16" fill="none" opacity=".35" stroke-linecap="round"/>`;
  o += `<path d="M${ax} ${ay} Q176 288 ${bx} ${by}" stroke="url(#hsS)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  o += glowAt(172, 252, 16, "#FFD1DE", 0.6, 6) + `<path d="M172 262 c-18 -12 -10 -28 0 -18 c10 -10 18 6 0 18z" fill="#FFF0F4"/>`;
  o += ssh(ax, 302, 34, 6, 0.4, 4);
  o += spirit(ax, 260, 38, "#FF6F99", "#C23A66", "#FFD1DE", 8);
  o += spirit(bx, 194, 34, "#4F9BFF", "#2A5FC0", "#D7ECFF", 6, 14);
  // motion lines behind Blu
  o += `<path d="M226 214 q-12 8 -28 8 M232 230 q-10 6 -22 6" stroke="#D7ECFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>`;
  return o;
};
