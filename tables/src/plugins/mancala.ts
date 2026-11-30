import {
  botMove,
  isLegal,
  sow,
  start,
  winner,
  type Board,
  type Capture,
  type Side,
  type Sweep,
} from "../../../src/games/mancala/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Seat 0 plays side 0 (pits 0–5, store 6), seat 1 side 1 (pits 7–12, store 13); the seats take turns
 * going first. The server sows every move itself, so a seat can only pick one of its own non-empty pits
 * on its own turn; extra turns and captures follow the engine the browser plays by.
 */
type S = {
  board: Board;
  turn: Side;
  /** Moves played this round, so the browser can tell one sowing from the next. */
  n: number;
  /** The last move, for the sowing animation: who sowed which pit, from what board. */
  last: {
    side: Side;
    pit: number;
    from: Board;
    extra: boolean;
    capture: Capture | null;
    sweep: Sweep[];
  } | null;
  over: number | "draw" | null;
  /** Per side: the biggest capture and the free turns earned (the end line under the board). */
  st?: [number, number][];
  /** A seat resigned. */
  resigned?: number;
};

export const mancala: TurnPlugin<S, { pit: number }> = {
  kind: "turn",
  init: (_n, _r, round) => ({
    board: start(),
    turn: round % 2 === 1 ? 0 : 1,
    n: 0,
    last: null,
    over: null,
    st: [
      [0, 0],
      [0, 0],
    ],
  }),
  turn: (s) => (s.over === null ? s.turn : null),
  move(s, seat, m) {
    if (s.over !== null || seat !== s.turn) return null;
    const pit = Number(m?.pit);
    if (!isLegal(s.board, s.turn, pit)) return null;
    const st = sow(s.board, s.turn, pit);
    const stats = (s.st ?? [[0, 0], [0, 0]]).map((x, k) =>
      k === s.turn ? [Math.max(x[0], st.capture?.n ?? 0), x[1] + (st.extra ? 1 : 0)] : x,
    ) as [number, number][];
    return {
      st: stats,
      board: st.board,
      turn: st.next,
      n: s.n + 1,
      last: {
        side: s.turn,
        pit,
        from: s.board,
        extra: st.extra,
        capture: st.capture,
        sweep: st.sweep,
      },
      over: st.over ? winner(st.board) : null,
    };
  },
  /** At any time: `{ resign: true }` ends the game, the other seat wins. */
  act(s, seat, d) {
    if (s.over !== null || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...s, over: seat === 0 ? 1 : 0, resigned: seat };
  },
  result: (s) => (s.over === null ? null : { winner: s.over }),
  view: (s) => ({ board: s.board, n: s.n, last: s.last, st: s.st ?? null, resigned: s.resigned ?? null }),
  bot: (s, seat, _rand, lv: BotLevel = "medium") =>
    s.over === null && seat === s.turn
      ? { pit: botMove(s.board, s.turn, lv) }
      : null,
};
