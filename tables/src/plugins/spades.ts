import { bid, botBid, botPlay, nextHand, newMatch, play, type Match } from "../../../src/games/spades/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Points to win an online game (the short game, so a table plays in about a quarter of an hour). */
export const SPADES_ONLINE_TARGET = 250;

/**
 * Spades for 2–4 people. Engine seat i is table seat i; partners sit across (0 + 2 against 1 + 3).
 * A table of 2 or 3 people leaves engine seats without a table seat: Hops plays those himself, right
 * here, straight after whatever came before (the browser shows his cards one by one from the log).
 * At a full table of 4, the table server's own Hops fills seats nobody took and plays for players
 * who leave, through `bot`.
 *
 * Every bid and card is checked by the engine: bids 0 (Nil) to 13 in turn, cards must follow suit,
 * spades can't be led before they're broken. Hands stay private: each seat sees only its own cards
 * and how many the others hold. Blind Nil is not offered online. Between hands everyone taps
 * "Next hand" (`pending`; the clock taps it for them).
 */
type S = {
  m: Match;
  size: number;
  ready: boolean[];
  /** Changes with every event, so the browser can tell one state from the next. */
  n: number;
};
type M = { bid?: number; card?: number; next?: boolean };

const rules = { target: SPADES_ONLINE_TARGET, blindNil: false };

/** Hops' moves for the engine seats that have no table seat, until a person is due to act. */
function advance(s: S, rand: () => number): S {
  let m = s.m;
  let n = s.n;
  for (let guard = 0; guard < 60; guard++) {
    if ((m.phase !== "bid" && m.phase !== "play") || m.turn < s.size) break;
    const seat = m.turn;
    const next = m.phase === "bid" ? bid(m, seat, botBid(m, seat, "medium", rand).b) : play(m, seat, botPlay(m, seat, "medium", rand).c);
    if (!next) break;
    m = next;
    n++;
  }
  return { ...s, m, n };
}

export const spades: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = Math.max(2, Math.min(4, size));
    // the deal moves round the table from one game to the next
    const m = newMatch(rules, rand, (round + 2) % 4);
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
    if (m.phase === "bid" && mv?.bid !== undefined) next = bid(m, seat, Number(mv.bid));
    else if (m.phase === "play" && mv?.card !== undefined) next = play(m, seat, Number(mv.card));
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
      bids: m.bids,
      blind: m.blind,
      tricks: m.tricks,
      turn: m.phase === "bid" || m.phase === "play" ? m.turn : null,
      phase: m.phase,
      dealer: m.dealer,
      handNo: m.handNo,
      broken: m.broken,
      score: m.score,
      bags: m.bags,
      target: m.rules.target,
      last: m.last,
      ready: s.ready.slice(0, s.size),
      winner: m.winner,
      n: s.n,
    };
  },
  bot(s, seat, rand, lv: BotLevel = "medium") {
    const m = s.m;
    if (m.phase === "between") return s.ready[seat] ? null : { next: true };
    if (m.turn !== seat) return null;
    if (m.phase === "bid") return { bid: botBid(m, seat, lv, rand).b };
    if (m.phase === "play") return { card: botPlay(m, seat, lv, rand).c };
    return null;
  },
};
