/* How Well Do You Know Me?: a magnifier over a pink heart with a question mark, two speech bubbles behind, teal lake. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).knowme = function () {
  let o = bgFill("#1F7A8C", "#082C38", { light: "#7FE3D6", lo: 0.3, lx: 28, ly: 22, vig: 0.3 });
  o += ssh(200, 356, 140, 13, 0.5, 10);
  // two overlapping speech bubbles behind
  o += `<g transform="rotate(-8 130 150)">` + slab(48, 66, 150, 104, 26, "#FFF6E8", "#D9C6A6", 7) +
    `<path d="M78 170 l-8 32 l38 -30z" fill="#FFF6E8"/>` +
    `<rect x="72" y="100" width="82" height="10" rx="5" fill="#0A1F2B" opacity=".14"/><rect x="72" y="124" width="56" height="10" rx="5" fill="#0A1F2B" opacity=".1"/></g>`;
  o += `<g transform="rotate(8 280 130)">` + slab(212, 44, 140, 98, 26, "#1FD1C1", "#12A193", 7) +
    `<path d="M322 142 l10 30 l-38 -26z" fill="#1FD1C1"/>` +
    `<rect x="238" y="74" width="76" height="10" rx="5" fill="#0A1F2B" opacity=".18"/><rect x="238" y="98" width="50" height="10" rx="5" fill="#0A1F2B" opacity=".14"/></g>`;
  // magnifier: handle, ring, glass with heart and question mark
  o += `<line x1="262" y1="296" x2="326" y2="360" stroke="#B8761F" stroke-width="26" stroke-linecap="round"/>`;
  o += `<line x1="262" y1="294" x2="324" y2="356" stroke="#F5A623" stroke-width="20" stroke-linecap="round"/>`;
  o += `<circle cx="200" cy="244" r="94" fill="#0A1F2B" opacity=".25" transform="translate(0 8)"/>`;
  o += `<circle cx="200" cy="244" r="90" fill="#FFD36B"/>`;
  o += `<circle cx="200" cy="244" r="72" fill="#E8FBF7"/>`;
  o += `<path transform="translate(139 188) scale(5.1)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FF7AA2"/>`;
  o += T(200, 246, "?", 74, "#FFF6E8", `stroke="#B83A63" stroke-width="3" paint-order="stroke"`);
  o += `<path d="M150 214 a62 62 0 0 1 36 -34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
  o += sparkle(352, 214, 11, "#C8F53B") + sparkle(60, 300, 8, "#C8F53B", 0.8) + sparkle(100, 36, 6, "#FFF6C8", 0.8);
  return o;
};
