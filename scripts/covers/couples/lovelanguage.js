/* Love Language Match: a big rose heart ringed by five love-language badges (words, time, gift, help, hug), rose-to-teal. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).lovelanguage = function () {
  let o = bgFill("#C2527F", "#0E3F4A", { light: "#FFC2D6", lo: 0.3, lx: 50, ly: 38, vig: 0.32 });
  const cx = 200, cy = 204, R = 138;
  // soft ring behind the badges
  o += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#FFF6E8" stroke-opacity=".16" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>`;
  o += glowAt(cx, cy, 110, "#FF9BBB", 0.5, 30) + ssh(200, 336, 100, 12, 0.45, 10);
  // the heart
  const hp = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  o += `<path transform="translate(${cx - 12 * 8.4} ${cy - 13 * 8.4 + 7}) scale(8.4)" d="${hp}" fill="#B93A66"/>`;
  const [hgd, hgu] = rg("#FFB3CB", "#E8497E", 36, 28, 80);
  o += hgd + `<path transform="translate(${cx - 12 * 8.4} ${cy - 13 * 8.4}) scale(8.4)" d="${hp}" fill="${hgu}"/>`;
  o += `<path d="M232 156c10 4 16 12 16 24" fill="none" stroke="#B93A66" stroke-opacity=".35" stroke-width="8" stroke-linecap="round"/>`;
  o += `<path d="M146 168c4-14 16-20 28-14" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>`;
  // five badges
  const pts = [-90, -18, 54, 126, 198].map((a) => [cx + R * Math.cos((a * Math.PI) / 180), cy + R * Math.sin((a * Math.PI) / 180)]);
  const RING = ["#1FD1C1", "#F5A623", "#FF7AA2", "#F5A623", "#1FD1C1"], RING_D = ["#0C7C72", "#B36F0A", "#B83A63", "#B36F0A", "#0C7C72"];
  let bi = 0;
  const disc = (x, y, face) => {
    const k = bi++, [dd, du] = rg("#FFFFFF", "#F0DFC2", 35, 28, 80);
    return ssh(x, y + 8, 40, 10, 0.5, 5) + `<circle cx="${f(x)}" cy="${f(y + 6)}" r="43" fill="${RING_D[k]}"/><circle cx="${f(x)}" cy="${f(y)}" r="43" fill="${RING[k]}"/>` + dd +
      `<circle cx="${f(x)}" cy="${f(y)}" r="35" fill="${du}"/><path d="M${f(x - 30)} ${f(y - 8)} A32 32 0 0 1 ${f(x + 4)} ${f(y - 32)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>` +
      `<path d="M${f(x - 36)} ${f(y - 22)} A43 43 0 0 1 ${f(x - 8)} ${f(y - 42)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
  };
  // 1 words: speech bubble
  let [x, y] = pts[0];
  o += disc(x, y, "#FFF6E8");
  o += `<path d="M${f(x - 20)} ${f(y - 15)}h40a8 8 0 0 1 8 8v16a8 8 0 0 1 -8 8h-22l-12 11v-11h-6a8 8 0 0 1 -8 -8v-16a8 8 0 0 1 8 -8z" fill="#1FD1C1"/>`;
  for (const dx of [-11, 0, 11]) o += `<circle cx="${f(x + dx)}" cy="${f(y - 1)}" r="3.4" fill="#FFF6E8"/>`;
  // 2 time: clock
  [x, y] = pts[1];
  o += disc(x, y, "#FFF6E8");
  o += `<circle cx="${f(x)}" cy="${f(y)}" r="22" fill="#F5A623"/><circle cx="${f(x)}" cy="${f(y)}" r="16.5" fill="#FFF6E8"/>`;
  o += `<path d="M${f(x)} ${f(y - 10)}V${f(y)}l8 5" fill="none" stroke="#C97D0E" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 3 gifts: present
  [x, y] = pts[2];
  o += disc(x, y, "#FFF6E8");
  o += `<rect x="${f(x - 21)}" y="${f(y - 8)}" width="42" height="28" rx="5" fill="#D94F78"/><rect x="${f(x - 24)}" y="${f(y - 17)}" width="48" height="12" rx="5" fill="#FF7AA2"/>`;
  o += `<rect x="${f(x - 4)}" y="${f(y - 17)}" width="8" height="37" fill="#FFD23F"/>`;
  o += `<path d="M${f(x)} ${f(y - 17)}c-4-12-18-12-15-3c1 3 10 3 15 3zM${f(x)} ${f(y - 17)}c4-12 18-12 15-3c-1 3-10 3-15 3z" fill="#FFD23F"/>`;
  // 4 help: open hand
  [x, y] = pts[3];
  o += disc(x, y, "#FFF6E8");
  o += `<g fill="#F5A623"><rect x="${f(x - 17)}" y="${f(y - 21)}" width="8" height="26" rx="4"/><rect x="${f(x - 8)}" y="${f(y - 25)}" width="8" height="30" rx="4"/><rect x="${f(x + 1)}" y="${f(y - 24)}" width="8" height="29" rx="4"/><rect x="${f(x + 10)}" y="${f(y - 19)}" width="8" height="24" rx="4"/>`;
  o += `<path d="M${f(x - 19)} ${f(y - 2)}h38v10c0 11-9 20-19 20s-19-9-19-20z"/><path d="M${f(x - 18)} ${f(y + 4)}l-9-8c-3-3-8 1-5 5l11 14z"/></g>`;
  // 5 touch: a hug
  [x, y] = pts[4];
  o += disc(x, y, "#FFF6E8");
  o += `<path d="M${f(x - 28)} ${f(y + 24)}c0-16 3-28 15-28s13 12 13 28z" fill="#12A193"/><path d="M${f(x + 28)} ${f(y + 24)}c0-16-3-28-15-28s-13 12-13 28z" fill="#D94F78"/>`;
  o += `<circle cx="${f(x - 11)}" cy="${f(y - 15)}" r="9.5" fill="#1FD1C1"/><circle cx="${f(x + 11)}" cy="${f(y - 15)}" r="9.5" fill="#FF7AA2"/>`;
  o += `<path d="M${f(x - 27)} ${f(y + 3)}q27 12 54 0M${f(x - 27)} ${f(y + 13)}q27-12 54 0" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linecap="round"/>`;
  o += sparkle(cx + 8, cy - 118, 8, "#FFF6C8", 0.0) + sparkle(54, 56, 8, "#FFF6C8", 0.85) + sparkle(350, 350, 7, "#FFF6C8", 0.8) + sparkle(342, 62, 6, "#FFF6C8", 0.7);
  return o;
};
