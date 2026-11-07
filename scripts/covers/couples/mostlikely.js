(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).mostlikely = function () {
  let o = bgFill("#1E7F78", "#08303A", { light: "#C8F53B", lo: 0.22, lx: 50, ly: 30, vig: 0.3 });
  o += ssh(200, 358, 160, 12, 0.5, 9);
  // two round characters, no faces: just a lime one and a teal one
  const person = (cx, face, side, shirt, shirtSide) =>
    `<path d="M${cx - 62} 352 a62 62 0 0 1 124 0z" fill="${shirtSide}" transform="translate(0 6)"/>` +
    `<path d="M${cx - 62} 352 a62 62 0 0 1 124 0z" fill="${shirt}"/>` +
    `<circle cx="${cx}" cy="262" r="46" fill="${side}" transform="translate(0 6)"/><circle cx="${cx}" cy="262" r="46" fill="${face}"/>` +
    `<circle cx="${cx - 15}" cy="258" r="6" fill="#0A1F2B"/><circle cx="${cx + 15}" cy="258" r="6" fill="#0A1F2B"/>` +
    `<path d="M${cx - 14} 278 q14 12 28 0" fill="none" stroke="#0A1F2B" stroke-width="5" stroke-linecap="round"/>`;
  o += person(88, "#C8F53B", "#93B81C", "#1FD1C1", "#12A193");
  o += person(312, "#FFF6E8", "#D9C6A6", "#F5A623", "#C77F0A");
  // two big arrows pointing at each other's person
  const arrow = (x1, x2, y, face, side) => {
    const d = Math.sign(x2 - x1), h = 24;
    const body = (dy) => `<path transform="translate(0 ${dy})" d="M${x1} ${y - 11} H${x2 - d * 34} V${y - h} L${x2} ${y} L${x2 - d * 34} ${y + h} V${y + 11} H${x1}Z" stroke-linejoin="round" stroke="${dy ? side : face}" stroke-width="8" fill="${dy ? side : face}"/>`;
    return body(6) + body(0);
  };
  o += arrow(150, 262, 182, "#C8F53B", "#93B81C");
  o += arrow(250, 138, 232, "#FFFFFF", "#B7CFD2");
  // heart above, between them
  o += `<path transform="translate(150 52) scale(4.2)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#D94F78"/>`;
  o += `<path transform="translate(150 46) scale(4.2)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FF7AA2"/>`;
  o += sparkle(340, 90, 12, "#C8F53B") + sparkle(60, 100, 9, "#FFF6C8", 0.85) + sparkle(352, 168, 6, "#FFF6C8", 0.8);
  return o;
};
