/**
 * Okey and 101 Okey table geometry (the approved "table layouts" canvas, 23 Nov 2026): the rack is the biggest thing on
 * screen, with the tile you may take on its left and your throws on its right; tile size comes from the game's width AND
 * height, so full screen makes tiles bigger instead of leaving empty felt.
 */
export type Geo = {
  /** rack tile width; its height is ×1.38 */
  tw: number;
  /** gap between rack columns, and the rack's side padding */
  gap: number;
  pad: number;
  /** the two piles beside the rack */
  ptw: number;
  /** the stack, indicator and the top piles on the table */
  ttw: number;
  /** width of the columns beside the rack */
  side: number;
  /** a short frame (a phone on its side): tighter bar, no labels on the top piles */
  small: boolean;
};

export const ROW = (tw: number) => Math.round(tw * 0.12) + Math.round(tw * 1.38) + lip(tw);
export const lip = (tw: number) => Math.max(10, Math.round(tw * 0.22));

/**
 * The biggest rack that fits: `w` × `h` is the game's own box, `cols` the rack's columns, `tableMin` the felt the table
 * needs above the rack ([short frame, tall frame]).
 */
export function fitTable(w: number, h: number, cols: number, tableMin: [number, number]): Geo {
  const small = h < 500 || w < 640;
  const barH = small ? 40 : 52;
  let best: Geo | null = null;
  for (let tw = 72; tw >= 18; tw--) {
    const gap = Math.max(2, Math.round(tw * 0.07));
    const pad = Math.max(6, Math.round(tw * 0.22));
    const ptw = Math.min(tw, 64);
    const side = Math.max(ptw + 22, small ? 62 : 104);
    const rackW = cols * (tw + gap) - gap + 2 * pad;
    const rackH = 2 * ROW(tw) + 8;
    const table = h - rackH - barH - 10;
    best = { tw, gap, pad, ptw, side, small, ttw: 24 };
    if (rackW + 2 * side + 12 > w) continue;
    if (table < tableMin[small ? 0 : 1]) continue;
    best.ttw = Math.max(24, Math.min(tw, 66, Math.round(((table - (small ? 24 : 40)) / 1.38) * 0.5)));
    return best;
  }
  return best!;
}

/** Runs of tiles side by side on one rack row: the rack underlines the ones that make a meld. */
export function rackBlocks<T>(slots: (T | null)[], cols: number): { row: number; col: number; tiles: T[] }[] {
  const out: { row: number; col: number; tiles: T[] }[] = [];
  for (let r = 0; r * cols < slots.length; r++) {
    let cur: T[] = [];
    let start = 0;
    for (let c = 0; c <= cols; c++) {
      const t = c < cols ? slots[r * cols + c] : null;
      if (t !== null && t !== undefined) {
        if (!cur.length) start = c;
        cur.push(t);
      } else if (cur.length) {
        out.push({ row: r, col: start, tiles: cur });
        cur = [];
      }
    }
  }
  return out;
}
