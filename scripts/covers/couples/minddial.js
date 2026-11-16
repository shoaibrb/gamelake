/* Mind Dial: a big half-moon dial at sunset, blue to orange, with the scoring wedge glowing where the
   target is and a lime needle swinging right into it; two speech bubbles with a clue mark float above. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).minddial = function () {
  let o = bgFill("#2A2650", "#120E22", { light: "#FFB37A", lo: 0.32, lx: 50, ly: 92, vig: 0.34 });
  o += sparkle(48, 46, 8, "#FFF1D8", 0.85) + sparkle(356, 60, 10, "#FFF1D8") + sparkle(330, 150, 5, "#FFF1D8", 0.6);
  const cx = 200, cy = 318, R = 170;
  const P = (v, r) => { const a = Math.PI - (v / 100) * Math.PI; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  const wedge = (a, b, r) => { const [x1, y1] = P(a, r), [x2, y2] = P(b, r); return `M${cx} ${cy} L${f(x1)} ${f(y1)} A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)} Z`; };
  const g = U("dg");
  o += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3D8FD1"/><stop offset=".5" stop-color="#B37AD6"/><stop offset="1" stop-color="#FF9A5C"/></linearGradient></defs>`;
  o += ssh(cx, cy + 22, 200, 16, 0.5, 10);
  // base slab (thickness) and face
  o += `<path d="${wedge(0, 100, R + 12)}" fill="#0E0A1C" transform="translate(0 12)"/><path d="${wedge(0, 100, R + 12)}" fill="url(#${g})"/>`;
  o += `<path d="${wedge(0, 100, R - 6)}" fill="#221A3C"/>`;
  const t = 64;
  o += glowAt(...P(t, 120), 70, "#FF9A5C", 0.45, 18);
  o += `<path d="${wedge(t - 18, t + 18, R - 10)}" fill="#FFD166"/><path d="${wedge(t - 11, t + 11, R - 10)}" fill="#FF9A5C"/><path d="${wedge(t - 4, t + 4, R - 10)}" fill="#FF4F6D"/>`;
  o += `<path d="${wedge(0, 100, 80)}" fill="#2D2450"/>`;
  for (let k = 0; k <= 20; k++) { const [x1, y1] = P(k * 5, 84), [x2, y2] = P(k * 5, k % 5 ? 92 : 100); o += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#8F80B8" stroke-width="${k % 5 ? 2 : 3}" stroke-linecap="round"/>`; }
  // needle (with a motion ghost) landing on the bullseye
  const [gx, gy] = P(40, R - 22), [nx, ny] = P(t, R - 18);
  o += `<line x1="${cx}" y1="${cy}" x2="${f(gx)}" y2="${f(gy)}" stroke="#D8FF7A" stroke-width="8" stroke-linecap="round" opacity=".18"/>`;
  o += glowAt(nx, ny, 26, "#D8FF7A", 0.6, 8);
  o += `<line x1="${cx}" y1="${cy + 4}" x2="${f(nx)}" y2="${f(ny + 4)}" stroke="#0E0A1C" stroke-width="12" stroke-linecap="round" opacity=".5"/>`;
  o += `<line x1="${cx}" y1="${cy}" x2="${f(nx)}" y2="${f(ny)}" stroke="#D8FF7A" stroke-width="10" stroke-linecap="round"/>`;
  o += `<circle cx="${f(nx)}" cy="${f(ny)}" r="14" fill="#D8FF7A" stroke="#16122A" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="22" fill="#D8FF7A" stroke="#16122A" stroke-width="6"/>`;
  // clue bubbles
  const bubble = (x, y, w, h, rot, face, side, tail, inner) => {
    const [bd, bu] = lg(face, side);
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">` + `<path d="${tail}" fill="${side}" transform="translate(0 6)"/><rect x="${x}" y="${y + 6}" width="${w}" height="${h}" rx="24" fill="${side}"/>` +
      bd + `<path d="${tail}" fill="${bu}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${bu}"/>` + inner + `</g>`;
  };
  o += bubble(40, 40, 150, 84, -6, "#FFF6EC", "#D8C7B1", "M80 118 l-10 34 l40 -34z",
    `<rect x="62" y="66" width="90" height="12" rx="6" fill="#1B2240" opacity=".75"/><rect x="62" y="88" width="56" height="12" rx="6" fill="#1B2240" opacity=".35"/>`);
  o += bubble(232, 70, 124, 80, 7, "#5BA6E6", "#2D6BA8", "M300 144 l14 30 l-40 -30z", T(294, 128, "?", 58, "#FFF6EC"));
  return o;
};
