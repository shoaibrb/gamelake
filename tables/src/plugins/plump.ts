import { bid, botBid, botPlay, newMatch, nextRound, play, type Match, type Rules } from "../../../src/games/plump/engine";
import type { TableOptions } from "../../../src/games/shared/tableProtocol";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Plump / Oh Hell / Boerenbridge for 2–4 people (everyone for themselves). Engine seat i is table seat i; engine seats without
 * a table seat are played by Hops right here; at a full table the server's Hops fills empty seats through `bot`.
 * Options: `rules` plump / ohhell / boeren (the table's language picks the default) and `length` 10 or 19 rounds.
 * Each seat sees its own cards, how many the others hold, every bid and the turned trump card.
 */
type S = { m: Match; size: number; ready: boolean[]; n: number };
type M = { bid?: number; card?: number; next?: boolean };

const rulesOf = (o: TableOptions | undefined): Rules => ({
  preset: o?.rules === "plump" ? "plump" : o?.rules === "boeren" ? "boeren" : "ohhell",
  length: o?.length === "19" ? "full" : "short",
});

function advance(s: S, rand: () => number): S {
  let m = s.m;
  let n = s.n;
  for (let guard = 0; guard < 80; guard++) {
    if ((m.phase !== "bid" && m.phase !== "play") || m.turn < s.size) break;
    const seat = m.turn;
    const next = m.phase === "bid" ? bid(m, seat, botBid(m, seat, "medium", rand).n) : play(m, seat, botPlay(m, seat, "medium", rand).c);
    if (!next) break;
    m = next;
    n++;
  }
  return { ...s, m, n };
}

export const plump: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    const m = newMatch(rulesOf(ctx?.options), rand, (round + 2) % 4);
    return advance({ m, size: n, ready: [false, false, false, false], n: 0 }, rand);
  },
  turn: (s) => (s.m.phase === "bid" || s.m.phase === "play" ? s.m.turn : null),
  pending: (s) => (s.m.phase === "between" ? Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.ready[i]) : []),
  move(s, seat, mv, rand) {
    const m = s.m;
    if (m.phase === "over") return null;
    if (m.phase === "between") {
      if (!mv?.next || s.ready[seat] || seat >= s.size) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (ready.slice(0, s.size).every(Boolean)) return advance({ ...s, m: nextRound(m, rand), ready: [false, false, false, false], n: s.n + 1 }, rand);
      return { ...s, ready, n: s.n + 1 };
    }
    if (seat !== m.turn || !mv) return null;
    let next: Match | null = null;
    if (m.phase === "bid" && typeof mv.bid === "number") next = bid(m, seat, mv.bid);
    else if (m.phase === "play" && typeof mv.card === "number") next = play(m, seat, mv.card);
    if (!next) return null;
    return advance({ ...s, m: next, n: s.n + 1 }, rand);
  },
  result: (s) => (s.m.phase === "over" && s.m.winner !== null ? { winner: s.m.winner } : null),
  view(s, seat) {
    const { hands, ...pub } = s.m;
    return { ...pub, hand: hands[seat] ?? [], counts: hands.map((h) => h.length), size: s.size, ready: s.ready.slice(0, s.size), n: s.n };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const m = s.m;
    if (m.phase === "between") return s.ready[seat] ? null : { next: true };
    if (m.turn !== seat) return null;
    if (m.phase === "bid") return { bid: botBid(m, seat, lv, rand).n };
    if (m.phase === "play") return { card: botPlay(m, seat, lv, rand).c };
    return null;
  },
};
