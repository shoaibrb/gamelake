import {
  actor,
  apply,
  botMove,
  inHand,
  newMatch,
  nextHand,
  type Call,
  type Card,
  type HandEnd,
  type Match,
  type Move,
} from "../../../src/games/truco/engine";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Truco for two. One round is a whole match (to 15 or 30, the host's choice). The engine's seats are the table's
 * seats; the dealer alternates every hand and the round number decides who deals first. Between hands the next
 * deal comes straight away; `last` keeps the hand that just ended so both players see what happened.
 */
type S = { m: Match; last: (HandEnd & { hands: [Card[], Card[]] }) | null };

const CALLS: Call[] = ["envido", "real", "falta", "truco", "retruco", "vale4"];

/** A move as a player sent it, or null if it isn't one. */
function parse(x: unknown): Move | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  if (o.k === "play" && typeof o.c === "number" && Number.isInteger(o.c)) return { k: "play", c: o.c };
  if (o.k === "call" && CALLS.includes(o.call as Call)) return { k: "call", call: o.call as Call };
  if (o.k === "quiero" || o.k === "noquiero" || o.k === "fold") return { k: o.k };
  return null;
}

/** After a hand ends, deal the next one at once (keeping what happened in `last`). */
function settle(st: S, m: Match, rand: () => number): S {
  if (m.phase === "between" && m.end) return { m: nextHand(m, rand), last: { ...m.end, hands: m.hands } };
  if (m.phase === "over" && m.end) return { m, last: { ...m.end, hands: m.hands } };
  return { m, last: st.last };
}

export const truco: TurnPlugin<S, Move> = {
  kind: "turn",
  init: (_n, rand, round, ctx) => ({ m: newMatch(ctx.options.points === "30" ? 30 : 15, rand, round % 2 === 1 ? 1 : 0), last: null }),
  turn: (st) => actor(st.m),
  move(st, seat, mv, rand) {
    const m = parse(mv);
    if (!m) return null;
    const next = apply(st.m, seat, m, rand);
    return next ? settle(st, next, rand) : null;
  },
  result: (st) => (st.m.phase === "over" && st.m.winner !== null ? { winner: st.m.winner } : null),
  view: (st, seat) => {
    const m = st.m;
    const o = 1 - seat;
    return {
      you: seat,
      target: m.target,
      score: m.score,
      dealer: m.dealer,
      hand: inHand(m, seat),
      /** how many cards the other player still holds */
      theirs: inHand(m, o).length,
      played: m.played,
      tricks: m.tricks,
      turn: m.turn,
      truco: m.truco,
      trucoBy: m.trucoBy,
      trucoLast: m.trucoLast,
      pending: m.pending ? { call: m.pending.call, by: m.pending.by } : null,
      envChain: m.envChain,
      envDone: m.envDone,
      envShown: m.envShown,
      handPts: m.handPts,
      phase: m.phase,
      handNo: m.handNo,
      log: m.log,
      // the hand that just ended: both hands are shown at the end, as at a real table
      last: st.last,
    };
  },
  bot: (st, seat, rand, lv: BotLevel = "medium") => (actor(st.m) === seat ? botMove(st.m, seat, lv, rand) : null),
};
