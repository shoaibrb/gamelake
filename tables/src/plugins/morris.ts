import {
  apply,
  initial,
  isLegal,
  key,
  nextHist,
  outcome,
  serverMove,
  stepsOf,
  type Reason,
  type Side,
  type State,
  type Step,
} from "../../../src/games/morris/engine";
import type { TurnPlugin } from "./types";

/**
 * Seat `first` plays White (moves first); seats swap each round. A turn is one step (place, move or remove), so a
 * player who closes a mill stays to move until a stone is removed (`midTurn`). `hist` holds the positions since the
 * last stone was placed or removed, for the repetition rule. Flying is always on at online tables.
 */
type S = {
  s: State;
  hist: string[];
  first: 0 | 1;
  last: Step | null;
  ply: number;
  end: { winner: number | "draw"; reason: Reason } | null;
  /** Mills closed so far, [White, Black] (the end card says how many). */
  mills: [number, number];
  /** The seat that resigned, if one did. */
  resigned: number | null;
};

const seatOf = (st: S, side: Side) => (side === 1 ? st.first : st.first === 0 ? 1 : 0);
const point = (x: unknown): number | null => (typeof x === "number" && Number.isInteger(x) && x >= 0 && x < 24 ? x : null);

/** A step as a player sent it, or null if it isn't one. */
function parse(m: unknown): Step | null {
  if (!m || typeof m !== "object") return null;
  const o = m as Record<string, unknown>;
  if (o.kind === "place") {
    const to = point(o.to);
    return to === null ? null : { kind: "place", to };
  }
  if (o.kind === "move") {
    const from = point(o.from);
    const to = point(o.to);
    return from === null || to === null ? null : { kind: "move", from, to };
  }
  if (o.kind === "take") {
    const at = point(o.at);
    return at === null ? null : { kind: "take", at };
  }
  return null;
}

export const morris: TurnPlugin<S, Step> = {
  kind: "turn",
  init: (_n, _r, round) => {
    const s = initial(true);
    return { s, hist: [key(s)], first: round % 2 === 1 ? 0 : 1, last: null, ply: 0, end: null, mills: [0, 0], resigned: null };
  },
  turn: (st) => (st.end ? null : seatOf(st, st.s.turn)),
  move(st, seat, m) {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const step = parse(m);
    if (!step || !isLegal(st.s, step)) return null;
    const s = apply(st.s, step);
    const hist = nextHist(st.hist, step, s);
    const o = outcome(s, hist);
    const mills: [number, number] = [...(st.mills ?? [0, 0])] as [number, number];
    if (step.kind !== "take" && s.take) mills[st.s.turn === 1 ? 0 : 1]++;
    return {
      ...st,
      mills,
      s,
      hist,
      first: st.first,
      last: step,
      ply: st.ply + 1,
      end: o.over ? { winner: o.winner === 0 ? "draw" : seatOf(st, o.winner), reason: o.reason } : null,
    };
  },
  /** At any time: `{ resign: true }` ends it, the other seat wins. */
  act(st, seat, d) {
    if (st.end || (d as { resign?: unknown } | null)?.resign !== true) return null;
    return { ...st, end: { winner: seat === 0 ? 1 : 0, reason: "stones" }, resigned: seat };
  },
  result: (st) => (st.end ? { winner: st.end.winner } : null),
  view: (st, seat) => ({
    b: st.s.b,
    turn: st.s.turn,
    hand: st.s.hand,
    take: st.s.take,
    quiet: st.s.quiet,
    side: seat === st.first ? 1 : -1,
    last: st.last,
    ply: st.ply,
    end: st.end?.reason ?? null,
    mills: st.mills ?? [0, 0],
    resigned: st.resigned ?? null,
  }),
  bot: (st, seat) => {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const mv = serverMove(st.s, st.hist);
    return st.s.take ? { kind: "take", at: mv.take } : stepsOf(mv)[0];
  },
  midTurn: (st) => !st.end && st.s.take,
};
