/* Paper Fortune Teller: an origami fortune teller in four candy colours, pinched open on kraft paper, a fortune slip beside it. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).fortune = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#EBD3B2", "#B8916A", { light: "#FFF6E8", lo: 0.45, lx: 35, ly: 25, vig: 0.28 });
  for (let i = 0; i < 60; i++) o += `<rect x="${i * 7}" y="0" width="2" height="400" fill="#7A5028" opacity=".04"/>`;
  const cols = [["#FF8FB1", "#D9577E", "#C24A6F"], ["#B9A2FF", "#8A6BE0", "#7A5BD0"], ["#8FE0C0", "#4FB08C", "#3F9C79"], ["#FFD36B", "#D9A531", "#C9952A"]];
  const cx = 180, cy = 190, P = 70, g = 22;
  o += ssh(cx, 340, 140, 14, 0.4, 10);
  // the open gap with numbers
  o += `<rect x="${cx - g}" y="${cy - 150}" width="${g * 2}" height="300" rx="8" fill="#5A2F22"/>`;
  [[-110, "1"], [-40, "2"], [40, "5"], [110, "6"]].forEach(([y, n]) => {
    o += `<circle cx="${cx}" cy="${cy + y}" r="17" fill="#FFF4E8"/>` + T(cx, cy + y + 6, n, 20, "#7A3A2A");
  });
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], k) => {
    const x = cx + sx * (P + 2 + g), y = cy + sy * (P + 2);
    const [a, b, c] = cols[k];
    o += `<g transform="translate(${x} ${y})"><path d="M${-P} ${-P}H${P}L0 0Z" fill="${a}"/><path d="M${P} ${-P}V${P}L0 0Z" fill="${b}"/><path d="M${P} ${P}H${-P}L0 0Z" fill="${c}"/><path d="M${-P} ${P}V${-P}L0 0Z" fill="${a}" opacity=".85"/><path d="M${-P} ${-P}L${P} ${P}M${P} ${-P}L${-P} ${P}" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/><rect x="${-P}" y="${-P}" width="${P * 2}" height="${P * 2}" fill="none" stroke="${c}" stroke-width="2"/></g>`;
  });
  // fortune slip
  o += `<g transform="rotate(-8 330 300)">` + ssh(330, 352, 50, 6, 0.3, 5) + `<rect x="276" y="262" width="110" height="74" rx="3" fill="#FFFAF2"/><rect x="290" y="282" width="80" height="7" rx="3.5" fill="#B0233A" opacity=".55"/><rect x="290" y="298" width="62" height="7" rx="3.5" fill="#B0233A" opacity=".35"/><path transform="translate(354 306) scale(1.1)" d="${H}" fill="#E2465B"/></g>`;
  o += sparkle(352, 70, 12, "#FFFFFF") + sparkle(40, 340, 8, "#FFF6E8", 0.9) + sparkle(370, 200, 7, "#FFFFFF", 0.8);
  return o;
};
