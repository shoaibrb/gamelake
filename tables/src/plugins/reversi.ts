import { botMove, count, flipsFor, legalMoves, play, start, type Board, type Side } from "../../../src/games/reversi/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Seat 0 plays black (side 1), seat 1 white (side 2); the seats take turns going first.
 * A seat with no legal move passes automatically; the game ends when neither side can move, most discs wins.
 * `log` is the game's moves as squares ("d3"), "--" for a pass, for the move list; `{ resign: true }` ends it at any time.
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
  log?: string[];
  /** The seat that resigned, if the game ended that way. */
  resigned?: number | null;
};

const sq = (i: number) => `${String.fromCharCode(97 + (i % 8))}${8 - Math.floor(i / 8)}`;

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
    log: [],
    resigned: null,
  }),
  turn: (s) => (s.over === null ? s.turn : null),
  move(s, seat, m) {
    const i = Number(m?.i);
    if (!Number.isInteger(i) || i < 0 || i > 63 || !flipsFor(s.board, i, side(seat)).length) return null;
    const { board, flipped } = play(s.board, i, side(seat));
    const next: 0 | 1 = seat === 0 ? 1 : 0;
    if (s.over !== null || s.turn !== seat) return null;
    const log = [...(s.log ?? []), sq(i)];
    const base = { board, n: s.n + 1, last: i, flipped, resigned: null };
    if (legalMoves(board, side(next)).length) return { ...base, log: log.slice(-200), turn: next, passed: null, over: null };
    // the other seat has no move: it passes and this seat goes again
    if (legalMoves(board, side(seat)).length) return { ...base, log: [...log, "--"].slice(-200), turn: seat as 0 | 1, passed: next, over: null };
    const c = count(board);
    return { ...base, log: log.slice(-200), turn: next, passed: null, over: c[1] === c[2] ? "draw" : c[1] > c[2] ? 0 : 1 };
  },
  bot: (s, seat, rand, lv: BotLevel = "medium") => {
    if (s.over !== null || s.turn !== seat || !legalMoves(s.board, side(seat)).length) return null;
    const i = botMove(s.board, side(seat), lv, rand);
    return i >= 0 ? { i } : null;
  },
  /** At any time: `{ resign: true }` ends the game, the other seat wins. */
  act(s, seat, d) {
    if (s.over !== null || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, over: seat === 0 ? 1 : 0, resigned: seat };
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ board: s.board, n: s.n, last: s.last, flipped: s.flipped, passed: s.passed, moves: s.log ?? [], resigned: s.resigned ?? null }),
};
