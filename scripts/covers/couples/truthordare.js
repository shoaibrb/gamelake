/* Truth or Dare for Couples: a "?" card and a lightning card standing on a round table, a spinner in front pointing at the dare */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).truthordare = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#6B2A8F", "#1E1650", { light: "#FF7AD0", lo: 0.3, lx: 50, ly: 30, vig: 0.3 });
  o += glowAt(200, 150, 130, "#FF7AD0", 0.28, 34);
  // round table in perspective (rim, top, lit centre)
  const [tg, tf] = rg("#B45BC4", "#6A2C86", 50, 30, 75);
  o += tg;
  o += ssh(200, 372, 210, 30, 0.55, 14);
  o += `<ellipse cx="200" cy="318" rx="214" ry="86" fill="#3E1A5E"/>`;
  o += `<ellipse cx="200" cy="304" rx="214" ry="84" fill="${tf}"/>`;
  o += `<ellipse cx="200" cy="296" rx="150" ry="52" fill="#FFB8F0" opacity=".14"/>`;
  // a card standing on the table, leaning back a little
  const card = (cx, rot, face, side, inner) => {
    let g = ssh(cx + (rot < 0 ? -6 : 6), 274, 78, 14, 0.5, 7);
    g += `<g transform="rotate(${rot} ${cx} 270)">`;
    g += `<rect x="${cx - 68}" y="74" width="136" height="196" rx="20" fill="${side}" transform="translate(${rot < 0 ? -7 : 7} 4)"/>`;
    g += `<rect x="${cx - 68}" y="74" width="136" height="196" rx="20" fill="${face}"/>`;
    g += `<rect x="${cx - 56}" y="86" width="112" height="172" rx="13" fill="none" stroke="${side}" stroke-width="4" opacity=".6"/>`;
    g += `<path d="M${cx - 52} 92 Q${cx - 60} 150 ${cx - 54} 220" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/>`;
    return g + inner + `</g>`;
  };
  // truth: cream card with a big "?"
  o += card(122, -13, "#FFF6E8", "#D9C1A6",
    T(122 + 4, 176 + 5, "?", 132, "#7A1C6E", 'opacity=".35"') + T(122, 176, "?", 132, "#C2309E"));
  // dare: yellow card with a bolt
  const bolt = "M0 -66 L-40 10 L-10 10 L-24 70 L34 -18 L4 -18 Z";
  o += card(278, 13, "#FFD23F", "#D99A12",
    `<path transform="translate(${282} ${178})" d="${bolt}" fill="#4A1C7A" opacity=".35"/>` +
    `<path transform="translate(${278} ${172})" d="${bolt}" fill="#5B2A9A"/>` +
    `<path transform="translate(${278} ${172})" d="M0 -66 L-40 10 L-28 10Z" fill="#8A5BD0"/>`);
  // spinner lying on the table, arrow pointing at the dare card
  o += ssh(200, 338, 92, 22, 0.55, 8);
  o += `<ellipse cx="200" cy="334" rx="88" ry="34" fill="#C9A23A"/>`;
  o += `<ellipse cx="200" cy="326" rx="88" ry="34" fill="#FFF6E8"/>`;
  const seg = (a0, a1, c) => {
    const p = (a) => `${f(200 + 80 * Math.cos(a))} ${f(326 + 30 * Math.sin(a))}`;
    return `<path d="M200 326 L${p(a0)} A80 30 0 0 1 ${p(a1)} Z" fill="${c}"/>`;
  };
  const cols = ["#FF5C9A", "#FFD23F", "#8A5BD0", "#1FD1C1", "#FF5C9A", "#FFD23F", "#8A5BD0", "#1FD1C1"];
  for (let i = 0; i < 8; i++) o += seg((i * Math.PI) / 4, ((i + 1) * Math.PI) / 4, cols[i]);
  o += `<ellipse cx="200" cy="326" rx="88" ry="34" fill="none" stroke="#FFF6E8" stroke-width="6"/>`;
  o += `<ellipse cx="200" cy="320" rx="60" ry="18" fill="#fff" opacity=".18"/>`;
  // arrow (shadow, side, face)
  const arrow = `M-58 6 L30 -2 L28 -16 L70 -6 L30 14 L30 4 L-56 14 Z`;
  o += `<path transform="translate(200 334) rotate(-22)" d="${arrow}" fill="#14102E" opacity=".3"/>`;
  o += `<path transform="translate(200 328) rotate(-22)" d="${arrow}" fill="#2A1A55"/>`;
  o += `<path transform="translate(200 324) rotate(-22)" d="${arrow}" fill="#3E2A7A"/>`;
  o += `<path transform="translate(200 324) rotate(-22)" d="M-56 4 L30 -3 L28 -14 L66 -6" fill="none" stroke="#8C74E0" stroke-width="3" stroke-linecap="round"/>`;
  o += `<circle cx="200" cy="324" r="11" fill="#FFD23F"/><circle cx="197" cy="321" r="4" fill="#fff" opacity=".7"/>`;
  // small heart between the cards
  o += `<path transform="translate(176 ${110}) scale(2)" d="${H}" fill="#C42E6E"/><path transform="translate(176 104) scale(2)" d="${H}" fill="#FF5C9A"/>`;
  o += sparkle(200, 54, 12, "#FFD23F") + sparkle(354, 64, 9, "#FFF6C8", 0.85) + sparkle(46, 70, 8, "#FF9CD0", 0.85) + sparkle(30, 210, 6, "#FFF6C8", 0.7) + sparkle(372, 200, 6, "#FFF6C8", 0.7);
  return o;
};
