import { botMove, count, flipsFor, legalMoves, play, start, type Board, type Side } from "../../../src/games/reversi/engine";
import type { TurnPlugin } from "./types";

/**
 * Seat 0 plays the lily pads (side 1), seat 1 the lotus flowers (side 2); the seats take turns going first.
 * A seat with no legal move passes automatically; the game ends when neither side can move, most discs wins.
 */
type S = {
  board: Board;
  turn: 0 | 1;
  /** Moves played, so the browser can tell one move's flip wave from the next. */
  n: number;
  last: number | null;
  flipped: number[];
  /** The seat that had to pass after the last move, if any. */
  passed: number | null;
  over: number | "draw" | null;
};

const side = (seat: number): Side => (seat === 0 ? 1 : 2);

export const reversi: TurnPlugin<S, { i: number }> = {
  kind: "turn",
  init: (_n, _r, round) => ({
    board: start(),
    turn: round % 2 === 1 ? 0 : 1,
    n: 0,
    last: null,
    flipped: [],
    passed: null,
    over: null,
  }),
  turn: (s) => s.turn,
  move(s, seat, m) {
    const i = Number(m?.i);
    if (!Number.isInteger(i) || i < 0 || i > 63 || !flipsFor(s.board, i, side(seat)).length) return null;
    const { board, flipped } = play(s.board, i, side(seat));
    const next: 0 | 1 = seat === 0 ? 1 : 0;
    const base = { board, n: s.n + 1, last: i, flipped };
    if (legalMoves(board, side(next)).length) return { ...base, turn: next, passed: null, over: null };
    // the other seat has no move: it passes and this seat goes again
    if (legalMoves(board, side(seat)).length) return { ...base, turn: seat as 0 | 1, passed: next, over: null };
    const c = count(board);
    return { ...base, turn: next, passed: null, over: c[1] === c[2] ? "draw" : c[1] > c[2] ? 0 : 1 };
  },
  bot: (s, seat, rand) => {
    if (s.over !== null || s.turn !== seat || !legalMoves(s.board, side(seat)).length) return null;
    const i = botMove(s.board, side(seat), "medium", rand);
    return i >= 0 ? { i } : null;
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ board: s.board, n: s.n, last: s.last, flipped: s.flipped, passed: s.passed }),
};
