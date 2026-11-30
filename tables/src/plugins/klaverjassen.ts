import { bid, botBid, botPlay, nextHand, newMatch, play, type Match, type Rules } from "../../../src/games/klaverjassen/engine";
import type { TableOptions } from "../../../src/games/shared/tableProtocol";
import type { TurnPlugin, BotLevel } from "./types";

/**
 * Klaverjassen for 2–4 people. Engine seat i is table seat i; partners sit across (0 + 2 against 1 + 3).
 * A table of 2 or 3 people leaves engine seats without a table seat: Hops plays those himself, right
 * here, straight after whatever came before (the browser shows his choices and cards one by one from the
 * log). At a full table of 4, the table server's own Hops fills seats nobody took and plays for players
 * who leave, through `bot`.
 *
 * Options: `rules` Rotterdam (always trump) or Amsterdam (no need to trump when your partner is winning),
 * `deals` 8 (quick match) or 16. Trump is a drawn suit to play or pass; if all pass, voorhand must pick.
 * Every choice and card is checked by the engine. Hands stay private: each seat sees only its own cards,
 * how many the others hold and the public log. Between deals everyone taps "Next deal" (`pending`).
 */
type S = {
  m: Match;
  size: number;
  ready: boolean[];
  /** Changes with every event, so the browser can tell one state from the next. */
  n: number;
};
type M = { take?: number; pass?: boolean; card?: number; next?: boolean };

const rulesOf = (o: TableOptions | undefined): Rules => ({
  variant: o?.rules === "amsterdam" ? "amsterdam" : "rotterdam",
  deals: o?.deals === "16" ? 16 : 8,
  choose: "draw",
});

/** Hops' moves for the engine seats that have no table seat, until a person is due to act. */
function advance(s: S, rand: () => number): S {
  let m = s.m;
  let n = s.n;
  for (let guard = 0; guard < 120; guard++) {
    if ((m.phase !== "bid" && m.phase !== "play") || m.turn < s.size) break;
    const seat = m.turn;
    const next = m.phase === "bid" ? bid(m, seat, botBid(m, seat, "medium", rand).suit) : play(m, seat, botPlay(m, seat, "medium", rand).c);
    if (!next) break;
    m = next;
    n++;
  }
  return { ...s, m, n };
}

export const klaverjassen: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round, ctx) {
    const n = Math.max(2, Math.min(4, size));
    // the deal moves round the table from one game to the next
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
      if (ready.slice(0, s.size).every(Boolean)) return advance({ ...s, m: nextHand(m, rand), ready: [false, false, false, false], n: s.n + 1 }, rand);
      return { ...s, ready, n: s.n + 1 };
    }
    if (seat !== m.turn) return null;
    let next: Match | null = null;
    if (m.phase === "bid" && mv?.pass === true) next = bid(m, seat, null);
    else if (m.phase === "bid" && typeof mv?.take === "number") next = bid(m, seat, mv.take);
    else if (m.phase === "play" && typeof mv?.card === "number") next = play(m, seat, mv.card);
    if (!next) return null;
    return advance({ ...s, m: next, n: s.n + 1 }, rand);
  },
  result: (s) => (s.m.winner === null ? null : { winner: s.m.winner }),
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      log: m.log,
      proposed: m.proposed,
      round: m.round,
      taker: m.taker,
      trump: m.trump,
      turn: m.phase === "bid" || m.phase === "play" ? m.turn : null,
      phase: m.phase,
      dealer: m.dealer,
      handNo: m.handNo,
      score: m.score,
      rules: m.rules,
      last: m.last,
      history: m.history,
      ready: s.ready.slice(0, s.size),
      winner: m.winner,
      n: s.n,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const m = s.m;
    if (m.phase === "between") return s.ready[seat] ? null : { next: true };
    if (m.turn !== seat) return null;
    if (m.phase === "bid") {
      const b = botBid(m, seat, lv, rand).suit;
      return b === null ? { pass: true } : { take: b };
    }
    if (m.phase === "play") return { card: botPlay(m, seat, lv, rand).c };
    return null;
  },
};
