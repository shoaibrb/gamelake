/* Who's Most Likely: two round characters on a rug pointing at each other, hearts and sparks popping between them. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).mostlikely = function () {
  const HP = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#1E8A82", "#08303A", { light: "#C8F53B", lo: 0.24, lx: 50, ly: 34, vig: 0.32 });
  o += glowAt(200, 150, 130, "#E6FF8A", 0.25, 34);
  // floor with a round rug seen in perspective
  const [fd, fu] = lg("#0F5560", "#06242E");
  o += fd + `<path d="M0 300 H400 V400 H0Z" fill="${fu}"/><path d="M0 300 H400" stroke="#7FE0D0" stroke-width="3" opacity=".25"/>`;
  o += `<ellipse cx="200" cy="356" rx="196" ry="44" fill="#5A1E3A"/><ellipse cx="200" cy="350" rx="196" ry="44" fill="#C2527F"/><ellipse cx="200" cy="350" rx="160" ry="34" fill="none" stroke="#FFD2E0" stroke-width="4" opacity=".4" stroke-dasharray="3 12" stroke-linecap="round"/><ellipse cx="200" cy="350" rx="120" ry="25" fill="#D9648F"/>`;

  const person = (cx, face, faceD, shirt, shirtD, dir, armY, armTipY) => {
    const [bd, bu] = rg(shirt, shirtD, 35, 25, 90), [hd, hu] = rg(face, faceD, 35, 28, 80);
    let p = ssh(cx, 372, 78, 11, 0.55, 6);
    // body
    p += `<path d="M${cx - 56} 372 V312 a56 56 0 0 1 112 0 V372Z" fill="${shirtD}" transform="translate(0 5)"/>` + bd + `<path d="M${cx - 56} 372 V312 a56 56 0 0 1 112 0 V372Z" fill="${bu}"/>`;
    p += `<path d="M${cx - 42} 296 q10 -16 28 -18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".35"/>`;
    // pointing arm: sleeve then hand with an index finger
    const sx = cx + dir * 40, sy = 306, ex = cx + dir * 100, ey = armTipY;
    p += `<path d="M${sx} ${sy + 5} L${ex} ${ey + 5}" stroke="${shirtD}" stroke-width="30" stroke-linecap="round"/><path d="M${sx} ${sy} L${ex} ${ey}" stroke="${bu}" stroke-width="30" stroke-linecap="round"/>`;
    p += `<circle cx="${ex + dir * 6}" cy="${ey + 4}" r="17" fill="${faceD}"/><circle cx="${ex + dir * 6}" cy="${ey}" r="17" fill="${hu}"/>`;
    p += `<rect x="${dir > 0 ? ex + dir * 6 : ex + dir * 6 - 34}" y="${ey - 7}" width="34" height="13" rx="6.5" fill="${faceD}" transform="translate(0 3)"/><rect x="${dir > 0 ? ex + dir * 6 : ex + dir * 6 - 34}" y="${ey - 7}" width="34" height="13" rx="6.5" fill="${hu}"/>`;
    // head
    p += `<circle cx="${cx}" cy="234" r="56" fill="${faceD}" transform="translate(0 6)"/>` + hd + `<circle cx="${cx}" cy="234" r="56" fill="${hu}"/>`;
    p += `<path d="M${cx - 38} 208 q12 -16 32 -18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/>`;
    p += `<circle cx="${cx - 19}" cy="230" r="7" fill="#0A1F2B"/><circle cx="${cx + 19}" cy="230" r="7" fill="#0A1F2B"/><circle cx="${cx - 17}" cy="227.5" r="2.4" fill="#fff"/><circle cx="${cx + 21}" cy="227.5" r="2.4" fill="#fff"/>`;
    p += `<path d="M${cx - 16} 252 q16 16 32 0" fill="none" stroke="#0A1F2B" stroke-width="6" stroke-linecap="round"/>`;
    p += `<circle cx="${cx - 38}" cy="248" r="8" fill="#FF7AA2" opacity=".5"/><circle cx="${cx + 38}" cy="248" r="8" fill="#FF7AA2" opacity=".5"/>`;
    return p;
  };
  o += person(72, "#D9FF5A", "#8FB51C", "#1FD1C1", "#0C8F83", 1, 0, 258);
  o += person(328, "#FFF6E8", "#D2BC96", "#F5A623", "#B8730A", -1, 0, 300);
  o += sparkle(212, 240, 8, "#E6FF8A") + sparkle(188, 330, 8, "#FFFFFF");
  // heart popping above
  const hs = 4.4, heart = (dy, c) => `<path transform="translate(${200 - 12 * hs} ${70 - 13 * hs + dy}) scale(${hs})" d="${HP}" fill="${c}"/>`;
  o += glowAt(200, 72, 50, "#FF7AA2", 0.5, 16) + heart(6, "#B52E58") + heart(0, "#FF7AA2");
  o += `<path d="M182 56 q4 -9 14 -9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
  o += sparkle(344, 70, 12, "#C8F53B") + sparkle(52, 76, 9, "#FFF6C8", 0.85) + sparkle(356, 170, 6, "#FFF6C8", 0.8) + sparkle(44, 160, 6, "#FFF6C8", 0.7);
  return o;
};
