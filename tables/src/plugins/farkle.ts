import { decide, keep, newGame, randomDice, roll, type State } from "../../../src/games/farkle/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Farkle for 2–4 seats. Table seat i is engine player i. The dice are rolled here, never in the
 * browser: a turn starts with `{ act: "roll" }`; after every roll the seat sets dice aside and either
 * rolls the rest (`{ keep, act: "roll" }`, the new roll happens in the same move) or banks
 * (`{ keep, act: "bank" }`). A roll with nothing to score is a Farkle and passes the turn.
 */
type Ev = {
  /** Event number, so the browser can tell one move from the next. */
  n: number;
  seat: number;
  /** Faces set aside by this move (from the roll before it), and their points. */
  kept: number[] | null;
  pts: number;
  /** All six scored: the roll that follows used six fresh dice. */
  hot: boolean;
  /** The new roll, if the move rolled. */
  roll: number[] | null;
  farkle: boolean;
  /** Points banked by this move. */
  banked: number | null;
  /** The seat's turn total before the move (what a Farkle lost). */
  before: number;
};
type S = { g: State; n: number; last: Ev | null };
type M = { keep?: number[]; act?: "roll" | "bank" };

export const farkle: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, _r, round) {
    const n = size >= 2 && size <= 4 ? size : 2;
    // seats take turns going first, round by round
    return { g: newGame(n, { first: (round - 1) % n }), n: 0, last: null };
  },
  turn: (s) => (s.g.over ? null : s.g.cur),
  move(s, seat, m, rand) {
    const g = s.g;
    if (g.over || seat !== g.cur || !m || (m.act !== "roll" && m.act !== "bank")) return null;
    const n = s.n + 1;
    const ev: Ev = { n, seat, kept: null, pts: 0, hot: false, roll: null, farkle: false, banked: null, before: g.turnPts };
    let st = g;
    if (g.dice.length) {
      // set dice aside first
      const idx = Array.isArray(m.keep) ? m.keep.map(Number) : [];
      const k = keep(g, idx, m.act);
      if (!k) return null;
      ev.kept = idx.map((i) => g.dice[i]);
      ev.pts = k.pts;
      ev.hot = k.hot;
      if (m.act === "bank") return { g: k.state, n, last: { ...ev, banked: k.banked } };
      st = k.state;
    } else if (m.act !== "roll" || (Array.isArray(m.keep) && m.keep.length)) return null;
    const faces = randomDice(st.left, rand);
    const r = roll(st, faces);
    if (!r) return null;
    ev.roll = faces;
    ev.farkle = r.farkle;
    ev.before = st.turnPts;
    return { g: r.state, n, last: ev };
  },
  result: (s) => (s.g.over ? { winner: s.g.winner ?? "draw" } : null),
  // nothing is hidden in Farkle: everyone sees every roll
  view: (s) => ({
    scores: s.g.scores,
    cur: s.g.cur,
    turnPts: s.g.turnPts,
    dice: s.g.dice,
    sets: s.g.sets,
    left: s.g.left,
    final: s.g.final,
    farkles: s.g.farkles,
    hots: s.g.hots,
    bestTurn: s.g.bestTurn,
    n: s.n,
    last: s.last,
  }),
  midTurn: (s) => !s.g.over && s.g.dice.length > 0,
  // Hops plays like the Medium bot: rolls, then keeps the dice worth the most points on average
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const g = s.g;
    if (g.over || seat !== g.cur) return null;
    if (!g.dice.length) return { act: "roll" };
    const d = decide(g, lv, rand);
    return d ? { keep: d.keep, act: d.act } : null;
  },
};

