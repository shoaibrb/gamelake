import { bid, botBid, botPlay, botTrump, chooseTrump, leaders, nextHand, newMatch, play, type Match } from "../../../src/games/batak/engine";
import type { TurnPlugin, BotLevel } from "./types";

/** Hands in an online game (about a quarter of an hour at a full table). */
export const BATAK_ONLINE_HANDS = 5;

/**
 * İhaleli Batak for 2–4 people, every player for themselves. Engine seat i is table seat i; a table of
 * 2 or 3 people leaves engine seats without a table seat: Hops' pond friends play those right here,
 * straight after whatever came before (the browser shows their bids and cards one by one from the log).
 * At a full table of 4, the table server's own Hops fills seats nobody took and plays for players who
 * leave, through `bot`.
 *
 * Every call is checked by the engine: bids in turn, higher than the last and at least 4, the dealer
 * can't pass when everyone else has; only the winning bidder names trumps; cards must follow suit and
 * go higher, trump when void, and trumps can't be led before they're broken. Hands stay private: each
 * seat sees only its own cards and how many the others hold. Between hands everyone taps "Next hand"
 * (`pending`; the clock taps it for them).
 */
type S = {
  m: Match;
  size: number;
  ready: boolean[];
  /** Changes with every event, so the browser can tell one state from the next. */
  n: number;
};
type M = { bid?: number; trump?: number; card?: number; next?: boolean };

const rules = { variant: "solo" as const, hands: BATAK_ONLINE_HANDS };

/** One move for an engine seat by Hops' pond friends (Medium). */
function friendMove(m: Match, seat: number, rand: () => number): Match | null {
  if (m.phase === "bid") return bid(m, seat, botBid(m, seat, "medium", rand).b);
  if (m.phase === "trump") return chooseTrump(m, seat, botTrump(m, seat, "medium").suit);
  if (m.phase === "play") return play(m, seat, botPlay(m, seat, "medium", rand).c);
  return null;
}

/** The friends' moves for the engine seats that have no table seat, until a person is due to act. */
function advance(s: S, rand: () => number): S {
  let m = s.m;
  let n = s.n;
  for (let guard = 0; guard < 80; guard++) {
    if ((m.phase !== "bid" && m.phase !== "trump" && m.phase !== "play") || m.turn < s.size) break;
    const next = friendMove(m, m.turn, rand);
    if (!next) break;
    m = next;
    n++;
  }
  return { ...s, m, n };
}

const acting = (m: Match) => m.phase === "bid" || m.phase === "trump" || m.phase === "play";

export const batak: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = Math.max(2, Math.min(4, size));
    // the deal moves round the table from one game to the next
    const m = newMatch(rules, rand, (round + 2) % 4);
    return advance({ m, size: n, ready: [false, false, false, false], n: 0 }, rand);
  },
  turn: (s) => (acting(s.m) ? s.m.turn : null),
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
    else if (m.phase === "trump" && mv?.trump !== undefined) next = chooseTrump(m, seat, Number(mv.trump));
    else if (m.phase === "play" && mv?.card !== undefined) next = play(m, seat, Number(mv.card));
    if (!next) return null;
    return advance({ ...s, m: next, n: s.n + 1 }, rand);
  },
  result(s) {
    if (s.m.phase !== "over") return null;
    // the person at the table with the most points wins (the pond friends just keep the game going)
    const mine = s.m.score.slice(0, s.size);
    const top = leaders(s.m.rules, mine);
    return { winner: top.length === 1 ? top[0] : "draw" };
  },
  view(s, seat) {
    const m = s.m;
    return {
      size: s.size,
      hand: m.hands[seat] ?? [],
      counts: m.hands.map((h) => h.length),
      log: m.log,
      bids: m.bids,
      high: m.high,
      bidder: m.bidder,
      trump: m.trump,
      tricks: m.tricks,
      turn: acting(m) ? m.turn : null,
      phase: m.phase,
      dealer: m.dealer,
      handNo: m.handNo,
      of: m.rules.hands,
      score: m.score,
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
    if (m.phase === "bid") return { bid: botBid(m, seat, lv, rand).b };
    if (m.phase === "trump") return { trump: botTrump(m, seat, lv).suit };
    if (m.phase === "play") return { card: botPlay(m, seat, lv, rand).c };
    return null;
  },
};
