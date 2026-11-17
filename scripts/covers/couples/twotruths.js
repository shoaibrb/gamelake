/* Two Truths and a Lie: an interrogation-room desk under one lamp: three cream case-file cards fanned out, the middle one
   stamped with a red cross, two with green ticks, and a polygraph strip with its red line spiking below. No words, so it
   works in every language. */
(window.COUPLE_COVERS = window.COUPLE_COVERS || {}).twotruths = function () {
  let o = bgFill("#2A2F4A", "#0D0F1A", { light: "#FFC878", lo: 0.38, lx: 50, ly: 0, vig: 0.38 });
  // lamp cone and lamp
  o += `<path d="M168 0 L232 0 L360 300 L40 300Z" fill="#FFE2A8" opacity=".06"/>`;
  o += glowAt(200, 10, 90, "#FFC878", 0.35, 22);
  // desk edge
  o += `<rect x="0" y="300" width="400" height="100" fill="#141626"/><rect x="0" y="300" width="400" height="3" fill="#FFB547" opacity=".25"/>`;
  // a card: cream paper with typed lines
  const card = (cx, cy, rot, mark) => {
    let g = `<g transform="translate(${cx} ${cy}) rotate(${rot})">`;
    g += `<rect x="-62" y="-84" width="124" height="168" rx="6" fill="#000" opacity=".35" transform="translate(4 8)"/>`;
    g += `<rect x="-62" y="-84" width="124" height="168" rx="6" fill="#F3EAD7"/>`;
    g += `<rect x="-62" y="-84" width="124" height="22" rx="6" fill="#E3D6B8"/><circle cx="-44" cy="-73" r="7" fill="#1B1A22"/>`;
    for (let k = 0; k < 5; k++) g += `<rect x="-48" y="${-44 + k * 18}" width="${[92, 74, 86, 60, 80][k]}" height="6" rx="3" fill="#B9AE96"/>`;
    if (mark === "x")
      g += `<g transform="rotate(-12)" opacity=".95"><circle cx="0" cy="16" r="40" fill="none" stroke="#E2433B" stroke-width="7"/><path d="M-20 -4 L20 36 M20 -4 L-20 36" stroke="#E2433B" stroke-width="9" stroke-linecap="round"/></g>`;
    else g += `<g transform="translate(${mark === "vl" ? -28 : 28} 52) rotate(-10)"><circle r="17" fill="none" stroke="#22966C" stroke-width="4"/><path d="M-8 0 L-2 7 L9 -6" fill="none" stroke="#22966C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return g + `</g>`;
  };
  o += card(110, 170, -12, "vl") + card(290, 170, 12, "v") + card(200, 150, 0, "x");
  // polygraph strip
  o += ssh(200, 372, 170, 8, 0.4, 8);
  o += `<rect x="30" y="314" width="340" height="62" rx="8" fill="#F3EAD7"/>`;
  for (let x = 44; x < 370; x += 20) o += `<rect x="${x}" y="314" width="1" height="62" fill="#D9CDB3"/>`;
  o += `<rect x="30" y="344" width="340" height="1" fill="#D9CDB3"/>`;
  let d = "M34 345";
  for (let i = 1; i <= 66; i++) {
    const x = 34 + i * 5;
    const amp = i > 34 && i < 52 ? 22 * Math.abs(Math.sin(i * 1.7)) + 6 : 4 + 3 * Math.abs(Math.sin(i * 2.3));
    d += ` L${x} ${(345 + (i % 2 ? -amp : amp)).toFixed(1)}`;
  }
  o += `<path d="${d}" fill="none" stroke="#E2433B" stroke-width="3" stroke-linejoin="round"/>`;
  o += `<circle cx="364" cy="345" r="5" fill="#1B1A22"/>`;
  o += sparkle(48, 70, 8, "#FFE2A8", 0.8) + sparkle(356, 92, 7, "#FFE2A8", 0.7);
  return o;
};
