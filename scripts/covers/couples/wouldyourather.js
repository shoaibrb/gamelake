/* Would You Rather for Couples: two arched doors, A and B, standing ajar on a lit floor; two paths fork to them from a heart. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).wouldyourather = function () {
  const HP = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
  let o = bgFill("#5B3A8C", "#12303E", { light: "#FFD9A8", lo: 0.22, lx: 50, ly: 30, vig: 0.34 });
  // floor in perspective
  const [fd, fl] = lg("#3A2766", "#0E2C3A");
  o += fd + `<path d="M0 286 H400 V400 H0Z" fill="${fl}"/>`;
  o += `<path d="M0 286 H400" stroke="#8D6BD0" stroke-width="3" opacity=".35"/>`;
  for (const x of [-260, -120, 20, 160, 240, 380, 520, 660]) o += `<path d="M${f(200 + (x - 200) * 0.32)} 286 L${x} 400" stroke="#C9B4FF" stroke-width="2" opacity=".08"/>`;
  for (const y of [304, 330, 364]) o += `<path d="M0 ${y} H400" stroke="#C9B4FF" stroke-width="2" opacity=".07"/>`;
  // light spilling onto the floor from each doorway
  o += `<path d="M148 296 L182 296 L216 400 L112 400Z" fill="#FFE6A8" opacity=".13"/>`;
  o += `<path d="M218 296 L252 296 L288 400 L184 400Z" fill="#FFE6A8" opacity=".13"/>`;
  // the two paths forking from the heart to the doors
  o += `<path d="M200 400 C200 352 118 340 114 298 M200 400 C200 352 282 340 286 298" fill="none" stroke="#0A1626" stroke-width="40" stroke-linecap="round" opacity=".28"/>`;
  o += `<path d="M200 400 C200 350 116 338 114 296" fill="none" stroke="#B58CFF" stroke-width="30" stroke-linecap="round" opacity=".55"/>`;
  o += `<path d="M200 400 C200 350 284 338 286 296" fill="none" stroke="#3EE0CF" stroke-width="30" stroke-linecap="round" opacity=".55"/>`;
  o += `<path d="M200 400 C200 350 116 338 114 296 M200 400 C200 350 284 338 286 296" fill="none" stroke="#FFF6E8" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 16" opacity=".85"/>`;

  // a door: frame arch, glowing doorway, panel ajar (hinge on the outer side), letter, knob
  const door = (x, w, top, bot, letter, face, side, dark, ink, hinge) => {
    const r = w / 2, arch = (x0, w0, t0, b0) => `M${f(x0)} ${f(b0)} V${f(t0 + w0 / 2)} A${f(w0 / 2)} ${f(w0 / 2)} 0 0 1 ${f(x0 + w0)} ${f(t0 + w0 / 2)} V${f(b0)}Z`;
    let d = ssh(x + r, bot + 4, r + 16, 10, 0.55, 6);
    // frame
    d += `<path d="${arch(x - 14, w + 28, top - 14, bot + 6)}" fill="${dark}"/>`;
    d += `<path d="${arch(x - 14, w + 28, top - 14, bot)}" fill="${side}"/>`;
    d += `<path d="M${f(x - 6)} ${f(top + r)} A${f(r + 8)} ${f(r + 8)} 0 0 1 ${f(x + r)} ${f(top - 8)}" fill="none" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/>`;
    // glowing doorway
    const [gd, gu] = lg("#FFF6D6", "#FFC266");
    d += gd + `<path d="${arch(x, w, top, bot)}" fill="${gu}"/>`;
    // the panel, ajar
    const hx = hinge < 0 ? x : x + w;
    const [pd, pu] = lg(face, side);
    d += pd + `<g transform="translate(${hx} 0) scale(.8 1) translate(${-hx} 0)">`;
    d += `<path d="${arch(x, w, top, bot)}" fill="${pu}"/>`;
    d += `<path d="${arch(x + 16, w - 32, top + 16, bot - 120)}" fill="${dark}" opacity=".18"/>`;
    d += `<rect x="${f(x + 16)}" y="${f(bot - 98)}" width="${f(w - 32)}" height="80" rx="10" fill="${dark}" opacity=".16"/>`;
    d += `<path d="M${f(x + 10)} ${f(top + r + 4)} A${f(r - 10)} ${f(r - 10)} 0 0 1 ${f(x + r - 6)} ${f(top + 10)}" fill="none" stroke="#fff" stroke-width="5" opacity=".45" stroke-linecap="round"/>`;
    d += T(x + r, top + r + 32, letter, 112, dark, `opacity=".35"`) + T(x + r, top + r + 26, letter, 112, ink);
    const kx = hinge < 0 ? x + w - 18 : x + 18;
    d += `<circle cx="${f(kx)}" cy="${f(bot - 112)}" r="9" fill="#B57A12"/><circle cx="${f(kx)}" cy="${f(bot - 114)}" r="8" fill="#FFD36B"/><circle cx="${f(kx - 2)}" cy="${f(bot - 117)}" r="2.6" fill="#FFF6D6"/>`;
    d += `</g>`;
    return d;
  };
  o += glowAt(200, 170, 120, "#FFD58A", 0.22, 36);
  o += door(48, 132, 58, 300, "A", "#C2A0FF", "#7B4FC0", "#3E2378", "#2A1659", -1);
  o += door(220, 132, 58, 300, "B", "#5CF0DF", "#12A193", "#07524B", "#07322F", 1);

  // heart at the fork
  const heart = (dy, c) => `<path transform="translate(${200 - 12 * 2.8} ${336 - 13 * 2.8 + dy}) scale(2.8)" d="${HP}" fill="${c}"/>`;
  o += ssh(200, 372, 30, 6, 0.5, 4) + heart(5, "#B83A63") + heart(0, "#FF7AA2");
  o += `<path d="M184 320 q4 -8 12 -8" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>`;
  o += sparkle(352, 40, 10, "#FFE08A") + sparkle(36, 48, 8, "#FFF6C8", 0.8) + sparkle(200, 40, 7, "#C8F53B", 0.9);
  return o;
};
