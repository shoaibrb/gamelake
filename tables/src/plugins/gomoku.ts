import { botMove, CELLS, full, lineThrough, type Grid } from "../../../src/games/gomoku/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Seat 0 plays Black (1), seat 1 White (2); Black moves first and the first mover swaps every round. */
type S = { grid: Grid; turn: 0 | 1; first: 0 | 1; last: number | null; line: number[] | null; over: number | "draw" | null };

export const gomoku: TurnPlugin<S, { i: number }> = {
  kind: "turn",
  init: (_n, _r, round) => {
    const first: 0 | 1 = round % 2 === 1 ? 0 : 1;
    return { grid: new Array(CELLS).fill(0), turn: first, first, last: null, line: null, over: null };
  },
  turn: (s) => s.turn,
  move(s, seat, m) {
    const i = Math.floor(Number(m?.i));
    if (!(i >= 0 && i < CELLS) || s.grid[i]) return null;
    const grid = s.grid.slice() as Grid;
    // whoever moves first plays Black
    grid[i] = seat === s.first ? 1 : 2;
    const line = lineThrough(grid, i);
    return { ...s, grid, last: i, line, turn: seat === 0 ? 1 : 0, over: line ? seat : full(grid) ? "draw" : null };
  },
  // Hops covers a missed turn or a leaver: Medium is a few milliseconds, so the table step stays small
  bot: (s, seat, rand, lv: BotLevel = "medium") => {
    const i = botMove(s.grid, seat === s.first ? 1 : 2, lv, rand);
    return i >= 0 ? { i } : null;
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ grid: s.grid, last: s.last, line: s.line, first: s.first }),
};
