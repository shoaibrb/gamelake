import { at, botMove, COLS, dropRow, full, winLine, type Grid } from "../../../src/games/connect4/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Seat 0 plays disc 1, seat 1 plays disc 2. `{ resign: true }` (act) ends it at any time; `resigned` = that seat. */
type S = { grid: Grid; turn: 0 | 1; last: number | null; line: number[] | null; over: number | "draw" | null; resigned?: number | null };

export const connect4: TurnPlugin<S, { col: number }> = {
  kind: "turn",
  init: (_n, _r, round) => ({ grid: new Array(42).fill(0), turn: round % 2 === 1 ? 0 : 1, last: null, line: null, over: null, resigned: null }),
  turn: (s) => (s.over === null ? s.turn : null),
  move(s, seat, m) {
    if (s.over !== null) return null;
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
      resigned: null,
    };
  },
  // fillers and Hops in a seat: the same Medium move as the game against Hops
  bot: (s, seat, _rand, lv: BotLevel = "medium") => {
    if (s.over !== null || s.turn !== seat) return null;
    const col = botMove(s.grid, seat === 0 ? 1 : 2, lv);
    return col >= 0 ? { col } : null;
  },
  /** At any time: `{ resign: true }` ends the game, the other seat wins. */
  act(s, seat, d) {
    if (s.over !== null || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, over: seat === 0 ? 1 : 0, resigned: seat };
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ grid: s.grid, last: s.last, line: s.line, resigned: s.resigned ?? null }),
};
