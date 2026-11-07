/* First Date Questions: a café table in perspective, two drinks on saucers, a small flower vase between them, steam curling into a heart. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).firstdate = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#2A8A8C", "#0B2E3A", { light: "#FFC9A8", lo: 0.36, lx: 50, ly: 26, vig: 0.3 });
  o += glowAt(200, 120, 110, "#FFB48F", 0.5, 30);
  // window light bokeh in the background
  for (const [x, y, r, c] of [[48, 70, 20, "#FFD9B8"], [352, 96, 26, "#FFD9B8"], [86, 170, 14, "#8FE3D6"], [330, 190, 12, "#8FE3D6"], [300, 40, 12, "#FFF1D6"]])
    o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".16"/>`;
  // round café table seen from a little above
  const [tg, tf] = rg("#FFE9D2", "#E2B58F", 50, 25, 80);
  o += tg;
  o += ssh(200, 392, 230, 22, 0.5, 14);
  o += `<ellipse cx="200" cy="364" rx="270" ry="96" fill="#B07F5E"/>`;
  o += `<ellipse cx="200" cy="350" rx="270" ry="96" fill="#D3A27E"/>`;
  o += `<ellipse cx="200" cy="344" rx="266" ry="92" fill="${tf}"/>`;
  o += `<ellipse cx="190" cy="318" rx="170" ry="40" fill="#fff" opacity=".22"/>`;
  // cups on saucers
  const cup = (x, face, side, hi, drink, foam) => {
    let g = ssh(x + 8, 322, 74, 14, 0.5, 8);
    g += `<ellipse cx="${x}" cy="316" rx="72" ry="19" fill="${side}"/>`;
    g += `<ellipse cx="${x}" cy="311" rx="72" ry="19" fill="${face}"/>`;
    g += `<ellipse cx="${x}" cy="309" rx="50" ry="11" fill="${side}" opacity=".5"/>`;
    // handle
    g += `<path d="M${x + 44} 252 h14 a22 22 0 0 1 0 44 h-18" fill="none" stroke="${side}" stroke-width="13" stroke-linecap="round"/>`;
    g += `<path d="M${x + 44} 252 h14 a22 22 0 0 1 0 44 h-18" fill="none" stroke="${face}" stroke-width="8" stroke-linecap="round"/>`;
    // body
    const body = `M${x - 54} 246 h108 v26 a54 46 0 0 1 -54 44 a54 46 0 0 1 -54 -44z`;
    g += `<path d="${body}" fill="${side}" transform="translate(0 3)"/>`;
    g += `<path d="${body}" fill="${face}"/>`;
    g += `<path d="M${x - 54} 276 a54 46 0 0 0 54 40 a54 46 0 0 0 54 -40 v10 a54 46 0 0 1 -54 40 a54 46 0 0 1 -54 -40z" fill="${side}" opacity=".35" transform="translate(0 -12)"/>`;
    g += `<path d="M${x - 42} 258 Q${x - 46} 290 ${x - 28} 306" fill="none" stroke="${hi}" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
    // rim + drink
    g += `<ellipse cx="${x}" cy="246" rx="54" ry="14" fill="${hi}"/>`;
    g += `<ellipse cx="${x}" cy="248" rx="46" ry="10.5" fill="${drink}"/>`;
    g += foam;
    return g;
  };
  const latte = (x) => `<ellipse cx="${x}" cy="248" rx="36" ry="7.5" fill="#F7E3C8"/><path transform="translate(${x - 11} 241) scale(.95 .5)" d="${H}" fill="#C98F66"/>`;
  o += cup(98, "#FF9C7A", "#D5603F", "#FFC7AE", "#6B3A24", latte(98));
  o += cup(302, "#FFF6E8", "#CDB690", "#FFFFFF", "#8A4E2E", `<ellipse cx="302" cy="248" rx="34" ry="7" fill="#E9C9A0"/><path d="M286 247 q8 -5 16 0 t16 0" fill="none" stroke="#8A4E2E" stroke-width="2.6" stroke-linecap="round"/>`);
  // flower vase between the cups
  o += ssh(200, 322, 34, 8, 0.5, 5);
  o += `<path d="M176 262 h48 l-5 50 a19 8 0 0 1 -38 0z" fill="#9FE3D6" opacity=".92"/>`;
  o += `<path d="M180 262 h14 l-3 50 a10 5 0 0 1 -9 -2z" fill="#fff" opacity=".45"/>`;
  o += `<ellipse cx="200" cy="262" rx="24" ry="6" fill="#CFF5EC"/>`;
  o += `<path d="M192 264 Q184 236 178 222 M200 264 V214 M208 264 Q216 236 224 224" stroke="#3E9A5A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const daisy = (x, y, r, c) => {
    let g = "";
    for (let i = 0; i < 6; i++) g += `<ellipse cx="${x}" cy="${y - r * 0.62}" rx="${r * 0.38}" ry="${r * 0.52}" fill="${c}" transform="rotate(${i * 60} ${x} ${y})"/>`;
    return g + `<circle cx="${x}" cy="${y}" r="${r * 0.34}" fill="#FFC93F"/><circle cx="${x - r * 0.08}" cy="${y - r * 0.1}" r="${r * 0.12}" fill="#FFF1A8"/>`;
  };
  o += daisy(178, 220, 17, "#FFB3C8") + daisy(224, 222, 16, "#FFF6E8") + daisy(200, 208, 19, "#FF7FA6");
  // steam into one heart
  const steam = (d) => `<path d="${d}" fill="none" stroke="#FFF1E4" stroke-width="9" stroke-linecap="round" opacity=".85"/>`;
  o += steam("M98 232 C70 194 114 178 100 150 C94 132 108 112 140 98");
  o += steam("M302 232 C330 194 286 178 300 150 C306 132 292 112 260 98");
  o += glowAt(200, 100, 60, "#FF8FA8", 0.5, 20);
  o += `<path transform="translate(144 62) scale(5)" d="${H}" fill="#C23A64"/>`;
  o += `<path transform="translate(144 56) scale(5)" d="${H}" fill="#FF7F9F"/>`;
  o += `<path d="M156 84 q4 -10 16 -12" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/>`;
  o += sparkle(352, 150, 11, "#FFF6C8") + sparkle(46, 130, 8, "#FFF6C8", 0.8) + sparkle(250, 40, 7, "#FFD9C0", 0.8);
  return o;
};
