import { botMove, clone, newMatch, nextDeal, playCard, resolve, type DealScore, type Match, type Play } from "../../../src/games/tressette/engine";
import type { TurnPlugin } from "./types";
import { seatLevel } from "./botLevel";

/**
 * Tressette for 2 people, or 4 in partners (seats 0 + 2 against 1 + 3), played to 21 over as many deals as it takes. Engine seat i is
 * table seat i; seats nobody took are filled by the table's own Hops, who also plays for people who leave or run out of time (`auto`).
 *
 * A turn is one `play: card` (or `auto`), checked by the engine (follow suit once the deck is gone). A full trick is resolved at once:
 * the winner takes it, the deck is dealt (winner first) and the winner leads; `last` keeps that trick so both screens can show it.
 * When a deal ends its score is kept in `sum` (with the deal number) and the next deal starts at once.
 * Hands stay private: each seat sees its own cards and how many the others hold.
 */
type S = {
  m: Match;
  size: number;
  last: { plays: Play[]; winner: number; thirds: number } | null;
  sum: { deal: number; score: DealScore } | null;
  n: number;
};
type M = { play?: number; auto?: boolean };

const finish = (m: Match): S["sum"] => {
  if (m.phase === "resolve") resolve(m);
  if (m.phase === "over" && m.lastDeal) return { deal: m.deal, score: m.lastDeal };
  if (m.phase !== "dealover") return null;
  const sum = { deal: m.deal, score: m.lastDeal! };
  nextDeal(m);
  return sum;
};

export const tressette: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = size >= 4 ? 4 : 2;
    const seed = Math.floor(rand() * 2147483647) + 1;
    return { m: newMatch(seed, n, (round + n - 1) % n), size: n, last: null, sum: null, n: 0 };
  },
  turn: (s) => (s.m.phase === "play" ? s.m.turn : null),
  move(s, seat, mv, rand, ctx) {
    const m0 = s.m;
    if (!mv || m0.phase !== "play" || seat !== m0.turn) return null;
    const m = clone(m0);
    if (mv.auto) {
      if (!botMove(m, seatLevel(ctx, seat, rand))) return null;
    } else if (typeof mv.play === "number" && Number.isInteger(mv.play)) {
      if (!playCard(m, mv.play)) return null;
    } else return null;
    const sum = finish(m);
    return { ...s, m, last: m.last && m.last !== s.m.last ? m.last : s.last, sum: sum ?? s.sum, n: s.n + 1 };
  },
  result(s) {
    const m = s.m;
    if (m.phase !== "over" || !m.result) return null;
    return m.result.winner === null ? { winner: "draw" } : { winner: m.result.winner };
  },
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      trick: m.trick,
      stock: m.stock.length,
      turn: m.phase === "play" ? m.turn : null,
      phase: m.phase,
      taken: m.taken,
      totals: m.totals,
      target: m.target,
      deal: m.deal,
      result: m.result,
      last: s.last,
      sum: s.sum,
      n: s.n,
    };
  },
  bot(s, seat) {
    const m = s.m;
    return m.phase === "play" && m.turn === seat ? { auto: true } : null;
  },
};
