/* Couple Compatibility Test: a big match gauge at dusk, its arc glowing round to 82%, two heart halves (rose and sky)
   locking together in the middle like puzzle pieces, and two answer cards with the same tick below. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).compatibility = function () {
  const HP = "M12 21s-9-5.6-9-12A5 5 0 0 1 12 6a5 5 0 0 1 9 3c0 6.4-9 12-9 12z";
  let o = bgFill("#4A2E6E", "#120C22", { light: "#FFB8D0", lo: 0.26, lx: 72, ly: 14, vig: 0.36 });
  o += sparkle(54, 52, 9, "#FFE6F0", 0.9) + sparkle(352, 70, 7, "#FFE6F0", 0.8) + sparkle(338, 236, 6, "#FFE6F0", 0.6) + sparkle(46, 226, 6, "#FFE6F0", 0.6);

  // the gauge: a thick track and a bright arc with a cap, on a soft glow
  const cx = 200, cy = 168, R = 118;
  o += glowAt(cx, cy, 150, "#FF7AA2", 0.22, 30);
  o += `<circle cx="${cx}" cy="${cy + 6}" r="${R}" fill="none" stroke="#0B0716" stroke-width="30" opacity=".5"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2E2148" stroke-width="30"/>`;
  const g = U("ag");
  o += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC6D8"/><stop offset=".55" stop-color="#FF6F99"/><stop offset="1" stop-color="#C98BFF"/></linearGradient></defs>`;
  const C = 2 * Math.PI * R;
  o += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="url(#${g})" stroke-width="30" stroke-linecap="round" stroke-dasharray="${f(C * 0.82)} ${f(C)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35" stroke-dasharray="${f(C * 0.3)} ${f(C)}" transform="rotate(-84 ${cx} ${cy})"/>`;
  // tick marks round the inside
  for (let k = 0; k < 40; k++) {
    const a = (k / 40) * Math.PI * 2 - Math.PI / 2, r1 = R - 26, r2 = R - (k % 5 ? 32 : 38);
    o += `<line x1="${f(cx + r1 * Math.cos(a))}" y1="${f(cy + r1 * Math.sin(a))}" x2="${f(cx + r2 * Math.cos(a))}" y2="${f(cy + r2 * Math.sin(a))}" stroke="#FFD6E4" stroke-width="${k % 5 ? 2 : 3}" opacity="${k < 33 ? 0.55 : 0.18}" stroke-linecap="round"/>`;
  }

  // two heart halves with a zigzag seam, pulled a little apart, each lit from the top left
  const hs = 5.6, hx = cx - 12 * hs, hy = cy - 13 * hs + 4;
  const seam = "L10.4 8 L13.4 10.6 L10.6 13.6 L13.2 16.4 L12 24";
  const left = U("hl"), right = U("hr");
  o += `<defs><clipPath id="${left}"><path d="M-2 -2 H12 ${seam} H-2Z"/></clipPath><clipPath id="${right}"><path d="M26 -2 H12 ${seam} H26Z"/></clipPath></defs>`;
  const half = (clip, dx, dy, rot, base, deep, hi) => {
    const [hd, hu] = rg(hi, base, 32, 26, 80);
    return `<g transform="translate(${hx + dx} ${hy + dy}) rotate(${rot} ${12 * hs} ${13 * hs}) scale(${hs})">` +
      `<g clip-path="url(#${clip})"><path d="${HP}" fill="${deep}" transform="translate(0 .9)"/>${hd}<path d="${HP}" fill="${hu}"/></g></g>`;
  };
  o += ssh(cx, cy + 82, 70, 10, 0.45, 8);
  o += half(left, -1, 0, 0, "#FF5F8F", "#9B2350", "#FFC2D6");
  o += half(right, 1, 0, 0, "#5FB4FF", "#1F5C9E", "#CDEBFF");
  o += `<g transform="translate(${hx} ${hy}) scale(${hs})"><path d="M12 4 ${seam.replace(" L12 24", " L12 21")}" fill="none" stroke="#FFF3F8" stroke-width=".55" stroke-linejoin="round" opacity=".9"/></g>`;
  // the click: little sparks along the seam
  o += sparkle(cx - 2, cy - 30, 9, "#FFFFFF", 0.95) + sparkle(cx + 4, cy + 22, 6, "#FFFFFF", 0.8);
  o += `<path d="M${cx - 60} ${cy - 46} q10 -20 34 -22" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`;

  // two answer cards with the same tick, overlapping like a high five
  const cardAt = (x, y, rot, face, edge, letter, lc) => {
    const [cd, cu] = lg(face, edge);
    return `<g transform="rotate(${rot} ${x + 66} ${y + 40})">` + ssh(x + 66, y + 92, 64, 8, 0.45, 6) +
      `<rect x="${x}" y="${y + 7}" width="132" height="80" rx="18" fill="${edge}"/>` + cd + `<rect x="${x}" y="${y}" width="132" height="80" rx="18" fill="${cu}"/>` +
      `<rect x="${x + 14}" y="${y + 14}" width="30" height="30" rx="9" fill="${lc}"/>` + T(x + 29, y + 36, letter, 20, "#241A3A") +
      `<rect x="${x + 54}" y="${y + 20}" width="62" height="9" rx="4.5" fill="#241A3A" opacity=".18"/><rect x="${x + 54}" y="${y + 36}" width="44" height="9" rx="4.5" fill="#241A3A" opacity=".12"/>` +
      `<circle cx="${x + 108}" cy="${y + 58}" r="15" fill="#2FBF84"/><path d="M${x + 101} ${y + 58} l5 5 l10 -11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  };
  o += cardAt(40, 290, -8, "#FFF4F8", "#E3A9BD", "B", "#A9DCFF");
  o += cardAt(228, 290, 8, "#FFF4F8", "#E3A9BD", "B", "#FF8FB1");
  return o;
};
