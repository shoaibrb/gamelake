import { cluesOf, FILLED, isSolved, UNKNOWN, type CellState, type Clues, type Puzzle } from "../../../src/games/nonograms/engine";
import puzzles from "../../../src/games/nonograms/puzzles.json";
import type { RacePlugin } from "./types";

const MEDIUM = (puzzles as Record<string, Puzzle[]>).medium;

type Sec = { id: string; w: number; h: number; pix: string; clues: Clues };

/**
 * Both players get the clues of the same Medium picture; the picture stays here. A finished grid is
 * accepted if it matches every clue (the puzzles have one solution, but any grid that fits wins).
 */
export const nonograms: RacePlugin<Sec, null> = {
  kind: "race",
  setup(_locale, rand) {
    const p = MEDIUM[Math.floor(rand() * MEDIUM.length)];
    const clues = cluesOf(p);
    return { secret: { id: p.id, w: p.w, h: p.h, pix: p.pix, clues }, pub: { w: p.w, h: p.h, clues } };
  },
  act(sec, _mine, d) {
    const msg = d as { pct?: unknown; cells?: unknown } | null;
    const n = sec.w * sec.h;
    if (Array.isArray(msg?.cells)) {
      const cells = msg.cells;
      if (cells.length > n || !cells.every((c) => Number.isInteger(c) && c >= 0 && c < n)) return null;
      const grid: CellState[] = new Array(n).fill(UNKNOWN);
      for (const c of cells as number[]) grid[c] = FILLED;
      const p: Puzzle = { id: sec.id, w: sec.w, h: sec.h, pix: sec.pix };
      return isSolved(p, sec.clues, grid) ? { done: true, pct: 100 } : { reply: { bad: true } };
    }
    // progress is counted in the browser (filled squares / squares the clues ask for); trust only 0–99
    if (typeof msg?.pct === "number" && Number.isFinite(msg.pct)) return { pct: Math.max(0, Math.min(99, Math.round(msg.pct))) };
    return null;
  },
  /** Once the round is over, both see the picture in colour. */
  reveal: (sec) => ({ id: sec.id, pix: sec.pix }),
};
