import { botMove, empty, full, winner, type Cell } from "../../../src/games/tictactoe/engine";
import type { TurnPlugin } from "./types";

/** Seat 0 plays the bamboo X, seat 1 the rings; the seats take turns going first. */
type S = { board: Cell[]; turn: 0 | 1; last: number | null; line: number[] | null; over: number | "draw" | null };

export const tictactoe: TurnPlugin<S, { i: number }> = {
  kind: "turn",
  init: (_n, _r, round) => ({ board: empty(), turn: round % 2 === 1 ? 0 : 1, last: null, line: null, over: null }),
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
    };
  },
  bot: (s, seat, rand) => {
    if (s.over !== null || s.turn !== seat) return null;
    const i = botMove(s.board, seat === 0 ? "X" : "O", "medium", rand);
    return i >= 0 ? { i } : null;
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ board: s.board, last: s.last, line: s.line }),
};
