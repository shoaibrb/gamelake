/* 21 Questions for Couples: a glass jar of folded paper notes on a dusty-rose table, one note unfolded beside it with "21". */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).twentyone = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#C98B8B", "#4A2630", { light: "#FFE8DC", lo: 0.4, lx: 30, ly: 30, vig: 0.3 });
  o += glowAt(150, 150, 140, "#FFF0E6", 0.35, 30);
  // table edge
  o += `<rect x="0" y="330" width="400" height="70" fill="#8A5560"/><rect x="0" y="326" width="400" height="8" fill="#A86C76"/>`;
  // the jar
  const jx = 150, top = 92, bot = 340, w = 108;
  const body = `M${jx - w + 8} ${top + 22} Q${jx - w} ${top + 32} ${jx - w} ${top + 56} V${bot - 26} Q${jx - w} ${bot} ${jx - w + 26} ${bot} H${jx + w - 26} Q${jx + w} ${bot} ${jx + w} ${bot - 26} V${top + 56} Q${jx + w} ${top + 32} ${jx + w - 8} ${top + 22} Z`;
  o += ssh(jx, bot + 6, w + 10, 10, 0.4, 8);
  o += `<clipPath id="tqj"><path d="${body}"/></clipPath>`;
  const cols = ["#F6C9C4", "#F3E1B8", "#CFE2CC", "#D9CDEA", "#F8D7E3", "#E9D3BD"];
  const rnd = rng(2101);
  let notes = "";
  for (let i = 0; i < 46; i++) {
    const x = jx - w + 14 + rnd() * (2 * w - 28), y = top + 120 + rnd() * (bot - top - 130), r = -45 + rnd() * 90, c = cols[i % cols.length];
    notes += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)})"><rect x="-22" y="-12" width="44" height="24" rx="3" fill="${c}" stroke="rgba(90,50,50,.25)" stroke-width="1.5"/><path d="M-22 0H22" stroke="rgba(90,50,50,.18)" stroke-width="1.5"/></g>`;
  }
  o += `<g clip-path="url(#tqj)"><rect x="0" y="0" width="400" height="400" fill="rgba(255,240,235,.12)"/>${notes}</g>`;
  o += `<path d="${body}" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.8)" stroke-width="4"/>`;
  o += `<path d="M${jx - w + 18} ${top + 70} V${bot - 40}" stroke="rgba(255,255,255,.6)" stroke-width="9" stroke-linecap="round"/>`;
  o += `<path d="M${jx + w - 22} ${top + 90} V${top + 150}" stroke="rgba(255,255,255,.4)" stroke-width="6" stroke-linecap="round"/>`;
  // lid with twine and bow
  o += `<rect x="${jx - w + 10}" y="${top - 20}" width="${2 * w - 20}" height="40" rx="7" fill="#B08A6A"/><rect x="${jx - w + 10}" y="${top - 20}" width="${2 * w - 20}" height="12" rx="6" fill="#C9A483"/>`;
  o += `<path d="M${jx - w + 6} ${top + 14} C${jx - 40} ${top + 34} ${jx + 40} ${top + 34} ${jx + w - 6} ${top + 14}" stroke="#C46A7A" stroke-width="6" fill="none"/>`;
  o += `<path d="M${jx + 62} ${top + 22} q22 8 16 30 M${jx + 62} ${top + 22} q-6 24 12 32" stroke="#C46A7A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // one note unfolded on the table, with 21 and a heart
  o += `<g transform="rotate(8 310 270)">` + ssh(312, 336, 70, 8, 0.35, 6);
  o += `<rect x="248" y="206" width="128" height="112" rx="4" fill="#FDF6EA"/>`;
  o += `<path d="M248 262 H376 M312 206 V318" stroke="rgba(120,80,60,.14)" stroke-width="2"/>`;
  o += T(312, 266, "21", 52, "#A8576A");
  o += `<path transform="translate(334 214) scale(1.3)" d="${H}" fill="#E07A8E"/>`;
  o += `</g>`;
  o += sparkle(350, 70, 11, "#FFF6E8") + sparkle(40, 60, 8, "#FFE8DC", 0.8) + sparkle(372, 170, 7, "#FFF6E8", 0.8);
  return o;
};
