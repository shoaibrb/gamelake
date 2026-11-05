import { bid, botBid, botPlay, botTrump, chooseTrump, nextHand, newMatch, play, startPlay, type Match } from "../../../src/games/pinochle/engine";
import type { TurnPlugin } from "./types";

/** Points to win an online game (shorter than the 1500 of a game with Hops, so a table plays in about twenty minutes). */
export const PINOCHLE_ONLINE_TARGET = 1000;

/**
 * Partnership auction Pinochle for 2–4 people. Engine seat i is table seat i; partners sit across
 * (0 + 2 against 1 + 3). A table of 2 or 3 people leaves engine seats without a table seat: Hops'
 * pond friends play those right here, straight after whatever came before (the browser shows their
 * bids and cards one by one from the log). At a full table of 4, the table server's own Hops fills
 * seats nobody took and plays for players who leave, through `bot`.
 *
 * Every call is checked by the engine: bids in turn, from 250 up in tens over the last bid, a pass is
 * final and the dealer can't pass when everyone else has; only the winning bidder names trumps;
 * cards must follow suit and head the trick, trump when void (over-trumping if possible). Hands stay
 * private: each seat sees only its own cards, how many the others hold, and everyone's melds once
 * trumps are named (those are shown to the table anyway). After the melds, and between hands,
 * everyone taps on (`pending`; the clock taps for them).
 */
type S = {
  m: Match;
  size: number;
  ready: boolean[];
  /** Changes with every event, so the browser can tell one state from the next. */
  n: number;
};
type M = { bid?: number; trump?: number; card?: number; ready?: boolean; next?: boolean };

const rules = { target: PINOCHLE_ONLINE_TARGET };
const NONE = [false, false, false, false];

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
const waiting = (m: Match) => m.phase === "meld" || m.phase === "between";

export const pinochle: TurnPlugin<S, M> = {
  kind: "turn",
  init(size, rand, round) {
    const n = Math.max(2, Math.min(4, size));
    // the deal moves round the table from one game to the next
    const m = newMatch(rules, rand, (round + 2) % 4);
    return advance({ m, size: n, ready: NONE.slice(), n: 0 }, rand);
  },
  turn: (s) => (acting(s.m) ? s.m.turn : null),
  pending: (s) => (waiting(s.m) ? Array.from({ length: s.size }, (_, i) => i).filter((i) => !s.ready[i]) : []),
  move(s, seat, mv, rand) {
    const m = s.m;
    if (m.phase === "over") return null;
    if (waiting(m)) {
      const ok = m.phase === "meld" ? !!mv?.ready : !!mv?.next;
      if (!ok || s.ready[seat] || seat >= s.size) return null;
      const ready = s.ready.slice();
      ready[seat] = true;
      if (!ready.slice(0, s.size).every(Boolean)) return { ...s, ready, n: s.n + 1 };
      const after = m.phase === "meld" ? startPlay(m) : nextHand(m, rand);
      return advance({ ...s, m: after, ready: NONE.slice(), n: s.n + 1 }, rand);
    }
    if (seat !== m.turn) return null;
    let next: Match | null = null;
    if (m.phase === "bid" && mv?.bid !== undefined) next = bid(m, seat, Number(mv.bid));
    else if (m.phase === "trump" && mv?.trump !== undefined) next = chooseTrump(m, seat, Number(mv.trump));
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
      high: m.high,
      bidder: m.bidder,
      trump: m.trump,
      melds: m.melds,
      tricks: m.tricks,
      counters: m.counters,
      turn: acting(m) ? m.turn : null,
      phase: m.phase,
      dealer: m.dealer,
      handNo: m.handNo,
      score: m.score,
      target: m.rules.target,
      last: m.last,
      ready: s.ready.slice(0, s.size),
      winner: m.winner,
      n: s.n,
    };
  },
  bot(s, seat, rand) {
    const m = s.m;
    if (m.phase === "meld") return s.ready[seat] ? null : { ready: true };
    if (m.phase === "between") return s.ready[seat] ? null : { next: true };
    if (m.turn !== seat) return null;
    if (m.phase === "bid") return { bid: botBid(m, seat, "medium", rand).b };
    if (m.phase === "trump") return { trump: botTrump(m, seat, "medium").suit };
    if (m.phase === "play") return { card: botPlay(m, seat, "medium", rand).c };
    return null;
  },
};
