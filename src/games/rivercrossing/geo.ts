import { LAND, PORT } from "./Art";

/**
 * Where everything stands in each layout, in picture units (see Art.tsx for the two play boxes).
 * Landscape: the river runs top to bottom and the boat rows left and right.
 * Portrait (phones): the river runs across, the safe bank with its barn is at the top, the start bank at the bottom,
 * and the boat rows up and down. The far bank's animals stand in rows going back, the near bank's in rows coming forward.
 */

export type Bank = 0 | 1;

/** Sprite size for this many animals on a bank. */
const scaleOf = (total: number) => (total <= 3 ? 1.05 : total <= 5 ? 1 : total <= 8 ? 0.82 : total <= 10 ? 0.7 : 0.62);

export function boxOf(land: boolean) {
  return land ? LAND : PORT;
}

/** Size, and the left and feet line of a bank animal's picture. */
export function slotOf(land: boolean, total: number, bank: Bank, index: number) {
  const sc = scaleOf(total);
  const size = (land ? 142 : 104) * sc;
  const cell = size * (land ? 0.8 : 0.86);
  if (land) {
    const x0 = bank === 0 ? 28 : 884;
    const cols = Math.max(2, Math.floor(392 / cell));
    const row = Math.floor(index / cols);
    const col = index % cols;
    return { size, x: x0 + col * cell + (row % 2 ? cell / 2 : 0) * 0.8, feet: 566 - row * size * 0.42 };
  }
  const cols = Math.max(2, Math.floor(364 / cell));
  const row = Math.floor(index / cols);
  const col = index % cols;
  const x = 12 + col * cell + (row % 2 ? cell / 2 : 0) * 0.8;
  // the far bank's rows go back (up), the near bank's come forward (down)
  return { size, x, feet: bank === 1 ? 206 - row * size * 0.3 : 520 + row * size * 0.3 };
}

/** The boat: its width, the picture height of its hull, where it docks on each bank and how big its passengers are. */
export function boatOf(land: boolean, cap: number, farmer: boolean) {
  const seats = cap + (farmer ? 1 : 0);
  const bw = (land ? 120 : 92) + seats * 50;
  const k = bw / 240;
  const people = land ? [0, 128, 112, 96, 84][cap] ?? 84 : [0, 74, 66, 58, 52][cap] ?? 52;
  const x = (bank: Bank) => (land ? (bank === 0 ? 468 : 832 - bw) : (PORT.w - bw) / 2);
  const y = (bank: Bank) => (land ? 450 : bank === 0 ? 352 : 280);
  return { bw, k, seats, people, x, y, deck: 20 * k };
}
