import { at, botMove, COLS, dropRow, full, winLine, type Grid } from "../../../src/games/connect4/engine";
import type { TurnPlugin } from "./types";

/** Seat 0 plays disc 1, seat 1 plays disc 2. */
type S = { grid: Grid; turn: 0 | 1; last: number | null; line: number[] | null; over: number | "draw" | null };

export const connect4: TurnPlugin<S, { col: number }> = {
  kind: "turn",
  init: (_n, _r, round) => ({ grid: new Array(42).fill(0), turn: round % 2 === 1 ? 0 : 1, last: null, line: null, over: null }),
  turn: (s) => s.turn,
  move(s, seat, m) {
    const col = Math.floor(Number(m?.col));
    if (!(col >= 0 && col < COLS)) return null;
    const r = dropRow(s.grid, col);
    if (r < 0) return null;
    const grid = s.grid.slice() as Grid;
    grid[at(r, col)] = seat === 0 ? 1 : 2;
    const line = winLine(grid);
    return {
      grid,
      last: at(r, col),
      line,
      turn: seat === 0 ? 1 : 0,
      over: line ? seat : full(grid) ? "draw" : null,
    };
  },
  // fillers and Hops in a seat: the same Medium move as the game against Hops
  bot: (s, seat) => {
    if (s.over !== null || s.turn !== seat) return null;
    const col = botMove(s.grid, seat === 0 ? 1 : 2, "medium");
    return col >= 0 ? { col } : null;
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ grid: s.grid, last: s.last, line: s.line }),
};
