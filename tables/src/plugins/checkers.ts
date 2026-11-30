import { botMove, initial, key, legal, make, notation, outcome, type Move, type Side, type State } from "../../../src/games/checkers/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Positions Hops may look at a move: the Worker's clock stands still while it searches, so a time limit never ends. */
const SERVER_NODES = 150_000;

/**
 * Seat `first` plays black (side 1, moves first); seats swap each round.
 * `hist` holds the positions since the last capture or man move: earlier ones can never come back,
 * so the repetition check needs nothing older and the stored state stays small.
 * `log` is the game's moves in checkers notation ("22-18", "18x11"), for the move list.
 */
type Reason = "captured" | "blocked" | "quiet" | "repeat" | "resign";
type S = {
  s: State;
  hist: string[];
  first: 0 | 1;
  last: Move | null;
  ply: number;
  log?: string[];
  end: { winner: number | "draw"; reason: Reason } | null;
};

const seatOf = (st: S, side: Side) => (side === 1 ? st.first : st.first === 0 ? 1 : 0);
const squares = (a: unknown, max: number): number[] | null =>
  Array.isArray(a) && a.length >= 1 && a.length <= max && a.every((x) => Number.isInteger(x) && x >= 0 && x < 64) ? (a as number[]) : null;

export const checkers: TurnPlugin<S, { from: number; path: number[] }> = {
  kind: "turn",
  init: (_n, _r, round) => {
    const s = initial();
    return { s, hist: [key(s)], first: round % 2 === 1 ? 0 : 1, last: null, ply: 0, log: [], end: null };
  },
  turn: (st) => (st.end ? null : seatOf(st, st.s.turn)),
  move(st, seat, m) {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const from = Number(m?.from);
    const path = squares(m?.path, 12);
    if (!Number.isInteger(from) || !path) return null;
    // the whole jump sequence must match one of the engine's legal moves exactly (captures are a must)
    const mv = legal(st.s).find((x) => x.from === from && x.path.length === path.length && x.path.every((p, i) => p === path[i]));
    if (!mv) return null;
    const s = make(st.s, mv);
    const hist = s.quiet === 0 ? [key(s)] : [...st.hist, key(s)];
    const o = outcome(s, hist);
    return {
      s,
      hist,
      first: st.first,
      last: mv,
      ply: st.ply + 1,
      log: [...(st.log ?? []), notation(mv)].slice(-400),
      end: o.over ? { winner: o.winner === 0 ? "draw" : seatOf(st, o.winner), reason: o.reason } : null,
    };
  },
  /** At any time: `{ resign: true }` ends the game, the other seat wins. */
  act(st, seat, d) {
    if (st.end || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...st, end: { winner: seat === 0 ? 1 : 0, reason: "resign" } };
  },
  result: (st) => (st.end ? { winner: st.end.winner } : null),
  view: (st, seat) => ({
    b: st.s.b,
    turn: st.s.turn,
    side: seat === st.first ? 1 : -1,
    last: st.last,
    ply: st.ply,
    moves: st.log ?? [],
    end: st.end?.reason ?? null,
    by: st.end?.reason === "resign" ? (st.end.winner === 0 ? 1 : 0) : null,
  }),
  bot: (st, seat, _rand, lv: BotLevel = "medium") => {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const mv = botMove(st.s, lv, Math.random, SERVER_NODES);
    return { from: mv.from, path: mv.path };
  },
};
