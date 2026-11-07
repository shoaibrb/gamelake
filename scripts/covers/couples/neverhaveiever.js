/* Never Have I Ever for Couples: a cosy sofa, two big hands raised from the bottom with fingers up (3 and 2), a heart between them and glowing tally marks on the wall. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).neverhaveiever = function () {
  const HP = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#8A3A5E", "#2A1228", { light: "#FF9A86", lo: 0.34, lx: 50, ly: 40, vig: 0.34 });
  // wall lamp glow and tally marks (3 on the left, 2 on the right, matching the fingers)
  o += glowAt(200, 120, 150, "#FFB88A", 0.28, 40);
  const tally = (x, y, n) => {
    let t = "";
    for (let i = 0; i < n; i++) t += `<path d="M${x + i * 14} ${y} v34" stroke="#C8F53B" stroke-width="7" stroke-linecap="round"/>`;
    return `<g opacity=".28">${t}</g>` + t.replace(/stroke-width="7"/g, 'stroke-width="5"').replace(/#C8F53B/g, "#EAFF9A");
  };
  o += `<g>${tally(30, 38, 3)}${tally(318, 38, 2)}</g>`;
  // sofa back, seat cushions and throw cushions
  const [sbd, sbu] = lg("#E0698A", "#A83E64");
  o += ssh(200, 330, 200, 14, 0.5, 8);
  o += `<rect x="-20" y="156" width="440" height="230" rx="56" fill="#6E1E40"/>` + sbd + `<rect x="-20" y="148" width="440" height="230" rx="56" fill="${sbu}"/>`;
  o += `<path d="M20 172 H380" stroke="#FFC0CF" stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
  // buttons / tufting on the sofa back
  for (const x of [70, 135, 200, 265, 330]) o += `<circle cx="${x}" cy="206" r="6" fill="#7A2347" opacity=".6"/><circle cx="${x - 1}" cy="204" r="2.4" fill="#FFC0CF" opacity=".5"/>`;
  const cush = (x, y, s, rot, a, b) => {
    const [cd, cu] = rg(a, b, 35, 30, 80);
    return `<g transform="rotate(${rot} ${x} ${y})">` + ssh(x, y + s / 2 + 4, s / 2, 7, 0.4, 5) +
      `<rect x="${x - s / 2}" y="${y - s / 2 + 5}" width="${s}" height="${s}" rx="${s * 0.3}" fill="${b}"/>` + cd + `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="${s * 0.3}" fill="${cu}"/>` +
      `<path d="M${x - s * 0.3} ${y - s * 0.3} q${s * 0.2} -4 ${s * 0.42} -2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".4"/></g>`;
  };
  o += cush(36, 190, 70, -14, "#E6FF7A", "#8FB51C");
  o += cush(364, 192, 70, 14, "#7DF2E4", "#13998C");

  // a hand: palm at x..x+w rising from the bottom edge; up[i] = how far each finger rises
  const [hd, hu] = lg("#FFE0C8", "#EDA48C", 0, 1);
  const hand = (x, up, rot, pivotX) => {
    const w = 136, fw = 25, pitch = 27.8, top = 286;
    let h = `<g transform="rotate(${rot} ${pivotX} 400)">` + ssh(x + w / 2, 396, 80, 10, 0.4, 7);
    up.forEach((u, i) => {
      const fx = x + 2 + i * pitch, ty = top - u;
      h += `<rect x="${f(fx)}" y="${f(ty + 4)}" width="${fw}" height="${f(u + 60)}" rx="12.5" fill="#D98A74"/>` + hd +
        `<rect x="${f(fx)}" y="${f(ty)}" width="${fw}" height="${f(u + 60)}" rx="12.5" fill="${hu}"/>`;
      h += `<rect x="${f(fx + 5)}" y="${f(ty + 6)}" width="9" height="${u > 40 ? 22 : 11}" rx="4.5" fill="#fff" opacity=".4"/>`;
      if (u < 40) h += `<path d="M${f(fx + 5)} ${f(ty + 28)} q7.5 6 15 0" stroke="#C8725E" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
      else h += `<path d="M${f(fx + 5)} ${f(ty + 60)} h15" stroke="#C8725E" stroke-width="3" stroke-linecap="round" opacity=".45"/>`;
    });
    h += `<rect x="${x - 6}" y="${top + 8}" width="${w + 12}" height="190" rx="40" fill="#D98A74"/><rect x="${x - 6}" y="${top + 2}" width="${w + 12}" height="190" rx="40" fill="${hu}"/>`;
    // thumb tucked at the side
    const tx = rot < 0 ? x + w - 8 : x - 18;
    h += `<rect x="${tx}" y="${top + 24}" width="26" height="66" rx="13" fill="${hu}" transform="rotate(${rot < 0 ? -32 : 32} ${tx + 13} ${top + 80})"/>`;
    h += `<path d="M${x + 14} ${top + 40} q10 -8 24 -4" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".4"/>`;
    // a lime friendship band on the wrist
    h += `<rect x="${x - 6}" y="372" width="${w + 12}" height="26" rx="12" fill="#7FA00F"/><rect x="${x - 6}" y="368" width="${w + 12}" height="26" rx="12" fill="#C8F53B"/>`;
    return h + "</g>";
  };
  // left hand: 3 up, 2 folded; right hand: 2 up, 3 folded
  o += hand(40, [4, 104, 120, 108, 4], -3, 100);
  o += hand(224, [4, 4, 4, 116, 126], 3, 300);
  const heart = (dy, c) => `<path transform="translate(${200 - 12 * 4.2} ${f(96 - 13 * 4.2 + dy)}) scale(4.2)" d="${HP}" fill="${c}"/>`;
  o += glowAt(200, 100, 52, "#FF7AA2", 0.5, 16) + heart(6, "#B52E58") + heart(0, "#FF7AA2");
  o += `<path d="M182 84 q4 -9 14 -9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
  o += sparkle(356, 130, 11, "#FFE29A") + sparkle(46, 128, 8, "#FFE29A", 0.8) + sparkle(200, 24, 7, "#FFF6C8", 0.8);
  return o;
};
