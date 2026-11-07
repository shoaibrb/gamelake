/* How Well Do You Know Me?: a gold magnifier over a quiz card on a table, the lens enlarging a heart with a question mark; two speech bubbles behind. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).knowme = function () {
  const HP = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  const heartAt = (cx, cy, s, c) => `<path transform="translate(${f(cx - 12 * s)} ${f(cy - 13 * s)}) scale(${s})" d="${HP}" fill="${c}"/>`;
  let o = bgFill("#1F7A8C", "#082C38", { light: "#7FE3D6", lo: 0.3, lx: 30, ly: 20, vig: 0.32 });

  // speech bubbles behind (3D slabs with tails)
  const bubble = (x, y, w, h, rot, face, side, tail, inner) => {
    const [gd, gu] = lg(face, side);
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">` + ssh(x + w / 2, y + h + 16, w / 2, 8, 0.35, 8) +
      `<path d="${tail}" fill="${side}" transform="translate(0 7)"/>` + `<rect x="${x}" y="${y + 7}" width="${w}" height="${h}" rx="28" fill="${side}"/>` +
      gd + `<path d="${tail}" fill="${gu}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="${gu}"/>` +
      `<path d="M${x + 18} ${y + 22} q4 -12 22 -12 h30" stroke="#fff" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/>` + inner + `</g>`;
  };
  o += bubble(26, 40, 160, 104, -8, "#FFF6E8", "#CDB894", "M60 140 l-14 40 l52 -40z",
    T(106, 94, "?", 74, "#1F7A8C"));
  o += bubble(222, 30, 152, 98, 8, "#4FE6D6", "#129A8C", "M330 124 l16 36 l-50 -36z",
    [262, 298, 334].map((x) => `<circle cx="${x}" cy="80" r="11" fill="#0A3A40" opacity=".55"/>`).join(""));

  // table in perspective
  const [td, tu] = lg("#F2B36B", "#B5672E");
  o += `<path d="M-10 262 H410 V400 H-10Z" fill="#7A3E1E"/>`;
  o += td + `<path d="M-10 252 H410 V400 H-10Z" fill="${tu}"/>`;
  for (const y of [272, 300, 336, 378]) o += `<path d="M-10 ${y} C120 ${y - 4} 280 ${y + 4} 410 ${y - 2}" stroke="#7A3E1E" stroke-width="2" opacity=".18" fill="none"/>`;
  o += `<path d="M-10 252 H410" stroke="#FFD9A0" stroke-width="3" opacity=".6"/>`;

  // quiz card lying on the table
  o += ssh(200, 350, 150, 22, 0.4, 8);
  o += `<path d="M84 268 L316 268 L350 372 L50 372Z" fill="#D9C6A6" transform="translate(0 5)"/><path d="M84 268 L316 268 L350 372 L50 372Z" fill="#FFF8EA"/>`;
  for (const [y, a, b] of [[300, 116, 250], [326, 106, 220], [352, 96, 260]]) o += `<path d="M${a} ${y} H${b}" stroke="#14303A" stroke-width="7" stroke-linecap="round" opacity=".14"/>`;
  for (const [x, y] of [[282, 300], [296, 352]]) o += `<path d="M${x - 9} ${y} l7 7 l13 -14" stroke="#2FBF84" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // magnifier: shadow, handle, gold ring, glass
  const cx = 186, cy = 218, R = 104;
  o += ssh(cx + 36, 340, 104, 18, 0.45, 10);
  o += `<line x1="${cx + 72}" y1="${cy + 74}" x2="${cx + 150}" y2="${cy + 152}" stroke="#7A2E4A" stroke-width="40" stroke-linecap="round"/>`;
  o += `<line x1="${cx + 70}" y1="${cy + 70}" x2="${cx + 148}" y2="${cy + 148}" stroke="#D94F78" stroke-width="34" stroke-linecap="round"/>`;
  o += `<line x1="${cx + 78}" y1="${cy + 70}" x2="${cx + 146}" y2="${cy + 138}" stroke="#FF9DBA" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
  o += `<rect x="${cx + 60}" y="${cy + 52}" width="34" height="40" rx="8" fill="#B57A12" transform="rotate(-45 ${cx + 77} ${cy + 72})"/>`;
  const [rd, ru] = rg("#FFE7A0", "#D99A1E", 35, 30, 80);
  o += `<circle cx="${cx}" cy="${cy + 8}" r="${R}" fill="#8E5A0E"/>` + rd + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${ru}"/>`;
  const [gd, gu] = rg("#FFFFFF", "#BFEFEA", 40, 34, 75);
  o += gd + `<circle cx="${cx}" cy="${cy}" r="${R - 16}" fill="${gu}"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${R - 16}" fill="none" stroke="#8E5A0E" stroke-width="4" opacity=".35"/>`;
  // magnified heart with ?
  o += heartAt(cx, cy + 8, 5.4, "#B83A63") + heartAt(cx, cy + 2, 5.4, "#FF7AA2");
  o += `<path d="M${cx - 44} ${cy - 30} q8 -18 28 -18" stroke="#FFD0DD" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  o += T(cx, cy + 2, "?", 80, "#FFF6E8", `stroke="#B83A63" stroke-width="4" paint-order="stroke"`);
  // glass glare
  o += `<path d="M${cx - 70} ${cy - 18} A72 72 0 0 1 ${cx - 22} ${cy - 70}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>`;
  o += `<path d="M${cx + 52} ${cy + 46} A72 72 0 0 1 ${cx + 30} ${cy + 64}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>`;
  o += sparkle(cx + 70, cy - 74, 13, "#FFF6C8") + sparkle(364, 196, 9, "#C8F53B", 0.9) + sparkle(36, 206, 7, "#C8F53B", 0.8);
  return o;
};
