/**
 * Card sizes for the four-player trick tables (Spades, Batak, Pinochle, Belote): the approved "Card games: table layouts"
 * canvas (23 Nov 2026). Your hand and the trick take the table's width AND height, so full screen makes the cards bigger
 * instead of leaving empty felt round a small table.
 */
export function fitTrick(w: number, h: number): { phone: boolean; cw: number; ch: number; tw: number; th: number } {
  const W = Math.max(280, w || 340);
  const H = Math.max(440, h || 520);
  const phone = W < 520;
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const cw = Math.round(clamp(Math.min(W / (phone ? 5.2 : 6.4), (H * (phone ? 0.2 : 0.25)) / 1.4), phone ? 52 : 60, phone ? 92 : 136));
  // the trick: two cards' height and a bit, in what's left above your seat and hand
  const room = H - cw * 1.4 - (phone ? 150 : 170);
  const tw = Math.round(clamp(Math.min(cw * 0.88, room / 2.7 / 1.4, W / (phone ? 6.2 : 8)), 44, 118));
  return { phone, cw, ch: Math.round(cw * 1.4), tw, th: Math.round(tw * 1.4) };
}
