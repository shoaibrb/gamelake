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

/** Size, and the left and feet line of a bank animal's picture.
 * Places come from the level's total, not the bank's count, so an animal keeps its spot as the others come and go.
 * Rows are spread so no animal hides another: up to 6 a row on phones (two rows for 12), the far bank drawn smaller (further away). */
export function slotOf(land: boolean, total: number, bank: Bank, index: number) {
  const sc = scaleOf(total);
  if (land) {
    const size = 142 * sc;
    const cell = size * 0.8;
    const x0 = bank === 0 ? 28 : 884;
    const cols = Math.max(2, Math.floor(392 / cell));
    const row = Math.floor(index / cols);
    const col = index % cols;
    return { size, x: x0 + col * cell + (row % 2 ? cell * 0.4 : 0), feet: 604 - row * size * 0.6 };
  }
  const cols = total <= 3 ? total : Math.min(6, Math.ceil(total / 2));
  const rows = Math.ceil(total / cols);
  const near = Math.min(104 * sc, 364 / (cols * 0.88), rows > 1 ? 90 : 120);
  const size = bank === 1 ? near * 0.82 : near;
  const cell = size * 0.88;
  const row = Math.floor(index / cols);
  const col = index % cols;
  const stagger = rows > 1 && row % 2 ? cell * 0.35 : 0;
  const x = (PORT.w - cols * cell - (rows > 1 ? cell * 0.35 : 0)) / 2 + col * cell + stagger - (size - cell) / 2;
  // the near bank's back row first, its front row on the bottom edge; the far bank's front row on its shore, then back
  const step = bank === 1 ? size * 0.66 : Math.min(size * 0.82, 70);
  return { size, x, feet: bank === 1 ? 238 - row * step : 594 - (rows - 1 - row) * step };
}

/** The boat: its width, the picture height of its hull, where it docks on each bank and how big its passengers are. */
export function boatOf(land: boolean, cap: number, farmer: boolean) {
  const seats = cap + (farmer ? 1 : 0);
  const bw = land ? 120 + seats * 50 : 70 + seats * 46;
  const k = bw / 240;
  const people = land ? [0, 128, 112, 96, 84][cap] ?? 84 : [0, 74, 66, 58, 52][cap] ?? 52;
  const x = (bank: Bank) => (land ? (bank === 0 ? 468 : 832 - bw) : PORT.w - bw - 14);
  const y = (bank: Bank) => (land ? 450 : bank === 0 ? 350 : 272);
  return { bw, k, seats, people, x, y, deck: 20 * k };
}
