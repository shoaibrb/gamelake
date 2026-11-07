/* Never Have I Ever for Couples: two hands with a few fingers up and a heart between them. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).neverhaveiever = function () {
  let o = bgFill("#8A3A5E", "#2A1228", { light: "#FF9A86", lo: 0.32, lx: 50, ly: 36, vig: 0.32 });
  o += ssh(200, 360, 160, 14, 0.5, 10);
  // a hand: palm at (x,y) 108 wide; up[i] = finger height (long = raised, short = folded)
  const hand = (x, y, up, rot, cx, cy) => {
    let h = `<g transform="rotate(${rot} ${cx} ${cy})">`;
    up.forEach((u, i) => {
      const fx = x + 6 + i * 20.5, top = y - u;
      h += `<rect x="${f(fx)}" y="${f(top + 5)}" width="18" height="${f(u + 20)}" rx="9" fill="#E59A86"/>`;
      h += `<rect x="${f(fx)}" y="${f(top)}" width="18" height="${f(u + 20)}" rx="9" fill="#FFD3B8"/>`;
    });
    h += slab(x - 4, y + 4, 116, 92, 30, "#FFD3B8", "#E59A86", 6);
    return h + "</g>";
  };
  // left hand: 3 up, 2 folded; right hand: 2 up, 3 folded
  o += hand(50, 250, [4, 84, 96, 88, 4], -8, 100, 290);
  o += hand(242, 250, [4, 4, 4, 92, 100], 8, 300, 290);
  const heart = (dy, c) => `<path transform="translate(145 ${f(60 + dy)}) scale(4.6)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="${c}"/>`;
  o += heart(5, "#C23A64") + heart(0, "#FF7AA2");
  o += sparkle(344, 70, 11, "#FFE29A") + sparkle(58, 78, 8, "#FFE29A", 0.8) + sparkle(332, 330, 6, "#FFF6C8", 0.8);
  return o;
};
