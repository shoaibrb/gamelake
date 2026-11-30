import { botMove, clone, newMatch, nextDeal, playCard, type DealScore, type Match } from "../../../src/games/scopa/engine";
import type { TurnPlugin } from "./types";
import { seatLevel } from "./botLevel";

/**
 * Scopa for 2 people, or 4 in partners (seats 0 + 2 against 1 + 3), played to 11 over as many deals as it takes. Engine seat i is
 * table seat i; seats nobody took are filled by the table's own Hops, who also plays for people who leave or run out of time (`auto`).
 *
 * A turn is `play: card` (plus `take: [cards]` when the card can capture in more than one way) or `auto`, all checked by the engine.
 * When a deal ends its score is kept in `sum` (with the deal number) and the next deal starts at once, so both screens can show it.
 * Hands stay private: each seat sees its own cards and how many the others hold.
 */
type S = {
  m: Match;
  size: number;
  sum: { deal: number; score: DealScore } | null;
  n: number;
};
type M = { play?: number; take?: number[]; auto?: boolean };

const afterMove = (m: Match): { m: Match; sum: S["sum"] } => {
  if (m.phase === "over" && m.lastDeal) return { m, sum: { deal: m.deal, score: m.lastDeal } };
  if (m.phase !== "dealover") return { m, sum: null };
  const sum = { deal: m.deal, score: m.lastDeal! };
  nextDeal(m);
  return { m, sum };
};

export const scopa: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = size >= 4 ? 4 : 2;
    const seed = Math.floor(rand() * 2147483647) + 1;
    return { m: newMatch(seed, n, (round + n - 1) % n), size: n, sum: null, n: 0 };
  },
  turn: (s) => (s.m.phase === "play" ? s.m.turn : null),
  move(s, seat, mv, rand, ctx) {
    const m0 = s.m;
    if (!mv || m0.phase !== "play" || seat !== m0.turn) return null;
    const m = clone(m0);
    if (mv.auto) {
      if (!botMove(m, seatLevel(ctx, seat, rand))) return null;
    } else if (typeof mv.play === "number" && Number.isInteger(mv.play)) {
      const take = Array.isArray(mv.take) ? mv.take.filter((c) => Number.isInteger(c)) : undefined;
      if (!playCard(m, mv.play, take)) return null;
    } else return null;
    const r = afterMove(m);
    return { ...s, m: r.m, sum: r.sum ?? s.sum, n: s.n + 1 };
  },
  result(s) {
    const m = s.m;
    if (m.phase !== "over" || !m.result) return null;
    return m.result.winner === null ? { winner: "draw" } : { winner: m.result.winner };
  },
  view(s, seat) {
    const m = s.m;
    const sc = m.won.map((w) => w.length);
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      table: m.table,
      stock: m.stock.length,
      turn: m.phase === "play" ? m.turn : null,
      phase: m.phase,
      piles: sc,
      scope: m.scope,
      totals: m.totals,
      deal: m.deal,
      last: m.last,
      sum: s.sum,
      result: m.result,
      n: s.n,
    };
  },
  bot(s, seat) {
    const m = s.m;
    return m.phase === "play" && m.turn === seat ? { auto: true } : null;
  },
};
