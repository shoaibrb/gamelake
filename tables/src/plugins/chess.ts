import { assess, botMove, fromFEN, inCheck, key, legal, make, outcome, START, type Color, type Move, type State } from "../../../src/games/chess/engine";
import { parseTc } from "../../../src/games/shared/tableProtocol";
import type { TurnPlugin, BotLevel } from "./types";

type Reason = "checkmate" | "stalemate" | "fifty" | "material" | "repetition" | "resign" | "agreed" | "time";
/** The table's time control (option `tc`, e.g. "5+0"); quick match plays 10 minutes each plus 5 seconds a move. */
const DEFAULT_TC = parseTc("10+5");
/** Hops takes a draw once the game is this old and he isn't better by more than half a pawn. */
const HOPS_DRAW_PLY = 20;
const HOPS_DRAW_EVAL = 0.5;
/**
 * Seat `white` plays white; seats swap each round.
 * `hist` holds the positions since the last pawn move or capture (the only ones a repetition can
 * involve), so the stored state stays small however long the game runs.
 * `clock`: ms left per colour, and when the side to move's clock last started. The clocks only run
 * from Black's first move (ply 2); before that the table's normal turn limit applies.
 * `tc`: the time control, base and increment in ms.
 * `draw`: the seat whose draw offer is standing; any move clears it.
 */
type S = {
  s: State;
  hist: string[];
  white: 0 | 1;
  last: Move | null;
  ply: number;
  end: { winner: number | "draw"; reason: Reason } | null;
  clock: { w: number; b: number; at: number };
  tc: { base: number; inc: number };
  draw: number | null;
};

const seatOf = (st: S, c: Color) => (c === "w" ? st.white : st.white === 0 ? 1 : 0);
const square = (x: unknown) => (Number.isInteger(x) && (x as number) >= 0 && (x as number) < 64 ? (x as number) : -1);
const other = (c: Color): Color => (c === "w" ? "b" : "w");
const tcOf = (st: S) => st.tc ?? DEFAULT_TC;
// a game started before the clocks existed gets full clocks from now on
const clockOf = (st: S) => st.clock ?? { w: tcOf(st).base, b: tcOf(st).base, at: st.ply >= 2 ? Date.now() : 0 };
const running = (st: S): Color | null => (st.end || st.ply < 2 ? null : st.s.turn);
const agreed = (st: S): S => ({ ...st, draw: null, end: { winner: "draw", reason: "agreed" } });

export const chess: TurnPlugin<S, { from: number; to: number; promo?: string }> = {
  kind: "turn",
  init: (_n, _r, round, ctx) => {
    const s = fromFEN(START);
    const tc = parseTc(ctx?.options?.tc ?? "10+5");
    return {
      s,
      hist: [key(s)],
      white: round % 2 === 1 ? 0 : 1,
      last: null,
      ply: 0,
      end: null,
      clock: { w: tc.base, b: tc.base, at: 0 },
      tc,
      draw: null,
    };
  },
  turn: (st) => (st.end ? null : seatOf(st, st.s.turn)),
  move(st, seat, m) {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const now = Date.now();
    const c = st.s.turn;
    const clock = { ...clockOf(st) };
    if (st.ply >= 2) {
      const left = clock[c] - (now - clock.at);
      // the flag fell before the move arrived: the move doesn't count
      if (left <= 0) return { ...st, clock: { ...clock, [c]: 0, at: now }, draw: null, end: { winner: seatOf(st, other(c)), reason: "time" } };
      clock[c] = left + tcOf(st).inc;
    }
    clock.at = now;
    const from = square(m?.from);
    const to = square(m?.to);
    const promo = typeof m?.promo === "string" ? m.promo.toLowerCase() : undefined;
    if (from < 0 || to < 0) return null;
    // a promotion must name its piece; any other move must not
    const mv = legal(st.s).find((x) => x.from === from && x.to === to && (x.promo ? x.promo.toLowerCase() === promo : promo === undefined));
    if (!mv) return null;
    const s = make(st.s, mv);
    const hist = s.half === 0 ? [key(s)] : [...st.hist, key(s)];
    const o = outcome(s, hist);
    return {
      s,
      hist,
      white: st.white,
      last: mv,
      ply: st.ply + 1,
      end: o.over ? { winner: o.result === "draw" ? "draw" : seatOf(st, o.result), reason: o.reason } : null,
      clock,
      tc: st.tc,
      draw: null,
    };
  },
  result: (st) => (st.end ? { winner: st.end.winner } : null),
  deadline: (st) => {
    const c = running(st);
    if (!c) return null;
    const clock = clockOf(st);
    return clock.at + clock[c];
  },
  /** At any time: `{ resign: true }`, or `{ draw: "offer" | "accept" | "decline" }`. Hops answers an offer at once. */
  act(st, seat, d, { bots }) {
    if (st.end || (seat !== 0 && seat !== 1) || !d || typeof d !== "object") return null;
    const opp = seat === 0 ? 1 : 0;
    const a = d as { resign?: unknown; draw?: unknown };
    if (a.resign === true) return { ...st, draw: null, end: { winner: opp, reason: "resign" } };
    switch (a.draw) {
      case "offer": {
        if (st.draw === opp) return agreed(st);
        if (st.draw === seat) return null;
        if (bots[opp]) {
          const v = assess(st.s);
          const forHops = seatOf(st, "w") === opp ? v : -v;
          return st.ply >= HOPS_DRAW_PLY && forHops <= HOPS_DRAW_EVAL ? agreed(st) : { ...st, draw: null };
        }
        return { ...st, draw: seat };
      }
      case "accept":
        return st.draw === opp ? agreed(st) : null;
      case "decline":
        return st.draw === opp ? { ...st, draw: null } : null;
      default:
        return null;
    }
  },
  view: (st, seat) => {
    const now = Date.now();
    const clock = clockOf(st);
    const run = running(st);
    const left = (c: Color) => Math.max(0, c === run ? clock[c] - (now - clock.at) : clock[c]);
    return {
      s: st.s,
      color: seat === st.white ? "w" : "b",
      last: st.last,
      check: inCheck(st.s),
      ply: st.ply,
      end: st.end?.reason ?? null,
      clock: { w: left("w"), b: left("b"), running: run, at: now },
      tc: tcOf(st),
      draw: typeof st.draw !== "number" ? null : st.draw === seat ? "mine" : "theirs",
    };
  },
  bot: (st, seat, _rand, lv: BotLevel = "medium") => {
    if (st.end || seatOf(st, st.s.turn) !== seat) return null;
    const mv = botMove(st.s, lv);
    return { from: mv.from, to: mv.to, promo: mv.promo };
  },
};
