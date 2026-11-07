/* Our Story: Memory Lane. Three polaroids pegged on a string across a golden-hour lake, the middle one holding a heart. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).memories = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#F7A860", "#6A2450", { light: "#FFE2A8", lo: 0.6, lx: 50, ly: 74, vig: 0.3 });
  o += glowAt(200, 296, 170, "#FFD58A", 0.7, 36);
  // light rays
  for (const a of [-50, -28, -8, 12, 32, 52])
    o += `<path d="M200 296 L${200 + Math.tan((a * Math.PI) / 180) * 300} -4 L${200 + Math.tan(((a + 7) * Math.PI) / 180) * 300} -4Z" fill="#FFE7B8" opacity=".09"/>`;
  o += `<circle cx="200" cy="300" r="52" fill="#FFF0BC"/><circle cx="200" cy="300" r="52" fill="#FFB86B" opacity=".25"/>`;
  // lake and distant hills
  o += `<path d="M0 296 C60 270 110 284 160 292 L240 292 C300 282 350 266 400 290 V300 H0Z" fill="#8E3560"/>`;
  o += `<rect x="0" y="298" width="400" height="102" fill="#5B2A52"/><rect x="0" y="298" width="400" height="102" fill="#E0668A" opacity=".4"/>`;
  for (const [y, w] of [[306, 100], [318, 84], [332, 68], [348, 52], [366, 38], [384, 26]])
    o += `<rect x="${200 - w / 2}" y="${y}" width="${w}" height="5" rx="2.5" fill="#FFD58A" opacity=".8"/>`;
  o += `<rect x="0" y="296" width="400" height="4" fill="#FFE7A8" opacity=".6"/>`;
  // the string: quadratic from (-10,50) via (200,190) to (410,50)
  const sy = (x) => { const t = (x + 10) / 420; return (1 - t) * (1 - t) * 50 + 2 * t * (1 - t) * 190 + t * t * 50; };
  o += `<path d="M-10 50 Q200 190 410 50" fill="none" stroke="#7A4A2A" stroke-width="6" stroke-linecap="round" opacity=".35" transform="translate(0 5)"/>`;
  o += `<path d="M-10 50 Q200 190 410 50" fill="none" stroke="#FFF1D6" stroke-width="4.5" stroke-linecap="round"/>`;
  const frame = (cx, w, rot, photo, inner) => {
    const top = sy(cx), h = w * 1.22, x = cx - w / 2, y = top;
    let g = ssh(cx + 12, y + h + 6, w * 0.55, 10, 0.45, 9);
    g += `<g transform="rotate(${rot} ${cx} ${top})">`;
    g += `<rect x="${x}" y="${y + 8}" width="${w}" height="${h}" rx="7" fill="#C9A06E"/>`;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#FFF8EC"/>`;
    g += `<rect x="${x + w * 0.07}" y="${y + w * 0.07}" width="${w * 0.86}" height="${w * 0.86}" rx="3" fill="#E9D3B0"/>`;
    g += `<clipPath id="pc${cx}"><rect x="${x + w * 0.08}" y="${y + w * 0.08}" width="${w * 0.84}" height="${w * 0.84}" rx="3"/></clipPath>`;
    g += `<g clip-path="url(#pc${cx})"><rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${photo}"/>${inner(x + w * 0.08, y + w * 0.08, w * 0.84)}<rect x="${x}" y="${y}" width="${w}" height="${w * 0.5}" fill="#fff" opacity=".1"/></g>`;
    // clothes peg
    g += `<rect x="${cx - 7}" y="${top - 12}" width="14" height="30" rx="4" fill="#C98A4B"/><rect x="${cx - 7}" y="${top - 12}" width="6" height="30" rx="3" fill="#E8B070"/><rect x="${cx - 8}" y="${top + 2}" width="16" height="4" fill="#7A4A2A"/>`;
    return g + `</g>`;
  };
  o += frame(84, 112, -8, "#8FD0DC", (x, y, s) =>
    `<rect x="${x}" y="${y}" width="${s}" height="${s * 0.6}" fill="#FFD9A0"/><circle cx="${x + s * 0.62}" cy="${y + s * 0.48}" r="${s * 0.17}" fill="#FFF0BC"/><rect x="${x}" y="${y + s * 0.6}" width="${s}" height="${s * 0.4}" fill="#2F7F95"/><rect x="${x + s * 0.4}" y="${y + s * 0.68}" width="${s * 0.5}" height="5" rx="2.5" fill="#FFE7A8" opacity=".8"/>`);
  o += frame(316, 112, 8, "#F7B7A3", (x, y, s) =>
    `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFC9A8"/><circle cx="${x + s * 0.3}" cy="${y + s * 0.3}" r="${s * 0.14}" fill="#FFF6D8"/><path d="M${x} ${y + s} L${x} ${y + s * 0.7} Q${x + s * 0.3} ${y + s * 0.4} ${x + s * 0.6} ${y + s * 0.7} L${x + s * 0.7} ${y + s}Z" fill="#D2587B"/><path d="M${x + s * 0.4} ${y + s} Q${x + s * 0.7} ${y + s * 0.5} ${x + s} ${y + s * 0.62} V${y + s}Z" fill="#9F3A63"/>`);
  o += frame(200, 146, 0, "#FFD6D0", (x, y, s) =>
    glowAt(x + s / 2, y + s / 2, s * 0.3, "#FF8FAE", 0.8, 12) +
    `<path transform="translate(${x + s / 2 - 12 * 4.3} ${y + s / 2 - 12 * 4.3 + 4}) scale(4.3)" d="${H}" fill="#C42E5E"/><path transform="translate(${x + s / 2 - 12 * 4.3} ${y + s / 2 - 12 * 4.3 - 1}) scale(4.3)" d="${H}" fill="#FF6F91"/><path d="M${x + s * 0.2} ${y + s * 0.34} q4 -9 13 -10" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>`);
  // bokeh and sparkles
  for (const [x, y, r] of [[40, 250, 14], [366, 230, 18], [330, 330, 10], [60, 340, 10]]) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFE7B8" opacity=".25"/>`;
  o += sparkle(300, 270, 11) + sparkle(98, 262, 8, "#FFF6C8", 0.9) + sparkle(356, 120, 7, "#FFF6C8", 0.85) + sparkle(50, 116, 6, "#FFF6C8", 0.8);
  return o;
};
