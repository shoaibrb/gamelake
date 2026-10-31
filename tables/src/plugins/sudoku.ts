import { mulberry32 } from "../../../src/games/minesweeper/engine";
import { generate, UNITS, type Grid } from "../../../src/games/sudoku/engine";
import type { RacePlugin } from "./types";

type Sec = { givens: Grid; solution: Grid };

/** A full grid is a solve when every row, column and box holds 1–9 once and the givens are untouched. */
export function validSolve(givens: Grid, g: Grid): boolean {
  if (g.some((v, i) => givens[i] && v !== givens[i])) return false;
  return UNITS.every((u) => new Set(u.map((i) => g[i])).size === 9);
}

/** Both players get the same Medium puzzle: only the givens go out, the solution stays here. */
export const sudoku: RacePlugin<Sec, null> = {
  kind: "race",
  setup(_locale, rand) {
    const p = generate("medium", mulberry32(Math.floor(rand() * 2 ** 32)));
    return { secret: { givens: p.puzzle, solution: p.solution }, pub: { givens: p.puzzle } };
  },
  act(sec, _mine, d) {
    const msg = d as { pct?: unknown; grid?: unknown } | null;
    if (Array.isArray(msg?.grid)) {
      const g = msg.grid;
      if (g.length !== 81 || !g.every((v) => Number.isInteger(v) && v >= 1 && v <= 9)) return null;
      if (validSolve(sec.givens, g as Grid)) return { done: true, pct: 100 };
      // the puzzle has one solution, so every square that differs from it is wrong
      const wrong = sec.solution.filter((v, i) => g[i] !== v).length;
      return { reply: { wrong } };
    }
    if (typeof msg?.pct === "number" && Number.isFinite(msg.pct)) return { pct: Math.max(0, Math.min(99, Math.round(msg.pct))) };
    return null;
  },
};
