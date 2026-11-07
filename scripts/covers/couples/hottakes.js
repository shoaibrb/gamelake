/* Hot Takes for Couples: a big flame with a heart in it, a thumb up and a thumb down on round badges */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).hottakes = function () {
  let o = bgFill("#1F6477", "#0A2A35", { light: "#FF8A4C", lo: 0.22, lx: 50, ly: 60, vig: 0.32 });
  o += ssh(200, 356, 140, 13, 0.5, 10);
  o += glowAt(200, 190, 110, "#FF7A3C", 0.45, 30);
  // flame: outer, mid, inner
  o += `<path d="M200 36 C214 78 276 108 276 190 C276 250 242 316 200 316 C158 316 124 250 124 190 C124 150 148 128 158 104 C170 124 176 134 184 140 C186 100 190 66 200 36Z" fill="#D9382B"/>`;
  o += `<path d="M200 56 C212 92 262 118 262 190 C262 244 234 302 200 302 C166 302 138 244 138 190 C138 158 154 140 162 124 C172 140 178 148 186 152 C188 116 192 86 200 56Z" fill="#FF6A2B"/>`;
  o += `<path d="M200 120 C210 148 244 166 244 214 C244 262 224 294 200 294 C176 294 156 262 156 214 C156 192 170 178 176 166 C184 178 190 184 194 186 C194 160 196 140 200 120Z" fill="#FFB02E"/>`;
  // heart in the flame
  o += `<path transform="translate(158 190) scale(3.6)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#B3213A"/>`;
  o += `<path transform="translate(158 183) scale(3.6)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="#FFF1E4"/>`;
  // thumb badges
  const badge = (cx, cy, face, side, hand, hs, rot) =>
    `<circle cx="${cx}" cy="${cy + 6}" r="52" fill="${side}"/><circle cx="${cx}" cy="${cy}" r="52" fill="${face}"/>` +
    `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${hs})">${hand}</g>`;
  const up = `<g transform="translate(-48 -48)"><path d="M14 42h16v40H14z" fill="#FFF6E8"/><path d="M34 44l14-30c6 0 10 5 9 11l-2 13h22c5 0 8 4 7 9l-5 28c-1 4-4 7-8 7H34z" fill="#FFF6E8"/></g>`;
  const down = `<g transform="translate(-48 -48)"><path d="M14 8h16v40H14z" fill="#FFF6E8"/><path d="M34 46l14 30c6 0 10-5 9-11l-2-13h22c5 0 8-4 7-9l-5-28c-1-4-4-7-8-7H34z" fill="#FFF6E8"/></g>`;
  o += badge(80, 304, "#3CCF6E", "#1D9B4A", up, 0.8, -8);
  o += badge(320, 304, "#FF6B5E", "#C23A2F", down, 0.8, 8);
  o += sparkle(334, 76, 12, "#FFD23F") + sparkle(64, 92, 8, "#FFF6C8", 0.85) + sparkle(112, 40, 6, "#FFD23F", 0.8) + sparkle(350, 168, 6, "#FFF6C8", 0.8);
  return o;
};
