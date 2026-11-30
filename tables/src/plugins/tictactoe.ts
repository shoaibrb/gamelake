import { botMove, empty, full, winner, type Cell } from "../../../src/games/tictactoe/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Seat 0 chalks the X, seat 1 the O; the seats take turns going first. `{ resign: true }` (act) gives up the match:
 *  `resigned` = that seat (the pages end the first-to-3 match there). */
type S = { board: Cell[]; turn: 0 | 1; last: number | null; line: number[] | null; over: number | "draw" | null; resigned?: number | null };

export const tictactoe: TurnPlugin<S, { i: number }> = {
  kind: "turn",
  init: (_n, _r, round) => ({ board: empty(), turn: round % 2 === 1 ? 0 : 1, last: null, line: null, over: null, resigned: null }),
  turn: (s) => s.turn,
  move(s, seat, m) {
    const i = Number(m?.i);
    if (!Number.isInteger(i) || i < 0 || i > 8 || s.board[i]) return null;
    const board = s.board.slice();
    board[i] = seat === 0 ? "X" : "O";
    const w = winner(board);
    return {
      board,
      last: i,
      line: w?.line ?? null,
      turn: seat === 0 ? 1 : 0,
      over: w ? seat : full(board) ? "draw" : null,
      resigned: null,
    };
  },
  /** At any time: `{ resign: true }` ends it, the other seat wins. */
  act(s, seat, d) {
    if (s.over !== null || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, over: seat === 0 ? 1 : 0, resigned: seat };
  },
  bot: (s, seat, rand, lv: BotLevel = "medium") => {
    if (s.over !== null || s.turn !== seat) return null;
    const i = botMove(s.board, seat === 0 ? "X" : "O", lv, rand);
    return i >= 0 ? { i } : null;
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ board: s.board, last: s.last, line: s.line, resigned: s.resigned ?? null }),
};
