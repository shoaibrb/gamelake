/* 36 Questions to Fall in Love: three stacks of question cards on a table (the three sets), a glowing heart rising from the open middle stack */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).fallinlove = function () {
  const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  const heart = (cx, cy, s, c, extra = "") => `<path transform="translate(${f(cx - 12 * s)} ${f(cy - 13 * s)}) scale(${s})" d="${H}" fill="${c}" ${extra}/>`;
  let o = bgFill("#8A3A6E", "#2A1226", { light: "#FF9FC0", lo: 0.32, lx: 50, ly: 30, vig: 0.32 });
  // table top in perspective
  const [tg, tf] = lg("#B8577F", "#6E2A52");
  o += tg;
  o += `<path d="M40 228 H360 L420 400 H-20 Z" fill="${tf}"/>`;
  o += `<path d="M40 228 H360 L364 236 H36 Z" fill="#E58AAE" opacity=".5"/>`;
  o += spot(200, 300, 190, 70, 0.22);
  // a stack of cards seen from slightly above: card top is a trapezoid, the edges show as stripes
  const stack = (cx, by, w, n, face, edge, edge2, inner = "") => {
    const d = w * 0.62, th = 3.2; // depth of the card top and thickness of one card
    let g = ssh(cx, by + 6, w * 0.62, 12, 0.55, 8);
    for (let i = 0; i < n; i++) {
      const y = by - i * th;
      g += `<path d="M${f(cx - w / 2)} ${f(y - th)} H${f(cx + w / 2)} V${f(y)} H${f(cx - w / 2)} Z" fill="${i % 2 ? edge : edge2}"/>`;
    }
    const ty = by - n * th, k = w * 0.08;
    g += `<path d="M${f(cx - w / 2)} ${f(ty)} L${f(cx - w / 2 + k)} ${f(ty - d)} H${f(cx + w / 2 - k)} L${f(cx + w / 2)} ${f(ty)} Z" fill="${face}"/>`;
    g += `<path d="M${f(cx - w / 2 + k + 8)} ${f(ty - d + 8)} H${f(cx + w / 2 - k - 8)}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
    // a loose card on top, turned a little, so the stack reads as cards
    const t2 = ty - th * 1.4, rot = cx < 200 ? 7 : cx > 200 ? -7 : 4;
    g += `<g transform="rotate(${rot} ${cx} ${f(t2 - d / 2)})">` +
      `<path d="M${f(cx - w / 2)} ${f(t2 + th)} L${f(cx - w / 2 + k)} ${f(t2 - d + th)} H${f(cx + w / 2 - k)} L${f(cx + w / 2)} ${f(t2 + th)} Z" fill="${edge}"/>` +
      `<path d="M${f(cx - w / 2)} ${f(t2)} L${f(cx - w / 2 + k)} ${f(t2 - d)} H${f(cx + w / 2 - k)} L${f(cx + w / 2)} ${f(t2)} Z" fill="${face}"/>` +
      `<path d="M${f(cx - w / 2 + k + 8)} ${f(t2 - d + 8)} H${f(cx + w / 2 - k - 8)}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/></g>`;
    return g + inner;
  };
  // side stacks (set I and set III), slightly smaller and further back
  o += stack(82, 296, 112, 10, "#F3C6DA", "#C98AAA", "#E2AFC6",
    "");
  o += stack(318, 296, 112, 10, "#C9A3E8", "#9A72BD", "#B48ED6");
  // little heart marks on the side stacks
  o += heart(82, 238, 1.5, "#C25A8A") + heart(318, 238, 1.5, "#7E55AE");
  // the front stack: set II, with its top card lifted and the heart rising
  o += stack(200, 352, 150, 12, "#FFF6E8", "#D9C6A6", "#EADBC2");
  // lifted card, tilted toward us
  o += `<g transform="rotate(-8 200 270)">` + ssh(200, 296, 70, 10, 0.35, 6) +
    slab(132, 196, 136, 92, 16, "#FFF6E8", "#D9C1A6", 7) +
    T(203, 245, "?", 64, "#8A3A6E", 'opacity=".3"') + T(200, 242, "?", 64, "#D9467E") +
    `<path d="M142 206 Q138 236 142 268" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/></g>`;
  // the heart: glow, shadow side, face, highlight
  o += glowAt(200, 128, 92, "#FF7FA8", 0.6, 26);
  o += glowAt(200, 128, 44, "#FFE3EC", 0.55, 14);
  o += heart(200, 140, 6, "#B5305E");
  o += heart(200, 131, 6, "#FF5C8A");
  o += `<path d="M156 98 Q160 82 178 82" stroke="#FFD0DF" stroke-width="8" stroke-linecap="round" fill="none" opacity=".85"/>`;
  // small hearts floating up
  o += heart(118, 92, 1.5, "#FF9FC0", 'opacity=".85"') + heart(290, 74, 1.9, "#FFB7CF", 'opacity=".9"') + heart(312, 150, 1.1, "#FF9FC0", 'opacity=".7"');
  o += sparkle(340, 52, 13, "#FFE3A8") + sparkle(56, 60, 10, "#FFF6C8", 0.85) + sparkle(250, 210, 7, "#FFF6C8", 0.85) + sparkle(46, 168, 6, "#FF9FC0", 0.8);
  return o;
};
