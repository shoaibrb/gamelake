/**
 * Spades: four players in two partnerships (seats across from each other), 13 tricks a hand,
 * spades always trump. Pure rules + bots, shared by the browser and the online table plug-in
 * (tables/src/plugins/spades.ts), so both play by exactly the same rules.
 *
 * Seats go clockwise: 0 South (you), 1 West, 2 North (your partner), 3 East.
 * Team 0 = seats 0 and 2, team 1 = seats 1 and 3. The player left of the dealer bids first and
 * leads the first trick.
 *
 * House rules (the common "standard" set):
 *  - Bids 1–13, or Nil (0): a nil bidder tries to take no tricks at all (+100 / −100).
 *    Blind Nil (optional) is bid before looking at your cards, only when your team trails by
 *    100 or more (+200 / −200).
 *  - A team makes its contract (the two non-nil bids added up) with 10 points per trick bid,
 *    plus 1 point per extra trick ("bag"). Missing it costs 10 points per trick bid.
 *  - Tricks a nil bidder takes don't help the partner's contract; they count as bags.
 *  - Every 10 bags a team collects costs 100 points (and the 10 bags are taken off).
 *  - Spades can't be led until one has been played on another suit ("broken"), unless you hold
 *    nothing but spades.
 *  - First team to the target (500, or 250 in a short game) wins; a tie at the top plays another
 *    hand. A team that sinks to −200 loses.
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
export const SPADE = 0;
/** Card strength within its suit: 2 … 10, J 11, Q 12, K 13, A 14. */
export const pow = (c: Card) => (rankOf(c) === 1 ? 14 : rankOf(c));
export const team = (seat: number) => seat % 2;
export const partnerOf = (seat: number) => (seat + 2) % 4;
export const NIL = 0;
export const LOSE_AT = -200;

export type Level = "easy" | "medium" | "hard";
export type Rules = { target: number; blindNil: boolean };
export type Ev =
  | { t: "bid"; s: number; b: number; blind?: boolean }
  | { t: "play"; s: number; c: Card };
export type Play = { s: number; c: Card };

export type TeamResult = {
  /** The two non-nil bids added up. */
  bid: number;
  /** Tricks the non-nil bidders took. */
  took: number;
  made: boolean;
  /** Points from the contract (positive or negative), not counting nils or the bag penalty. */
  contract: number;
  /** Bags this hand (extra tricks plus tricks taken by a nil bidder). */
  bags: number;
  nils: { s: number; blind: boolean; made: boolean; pts: number }[];
  /** The 10-bag penalty hit this hand. */
  penalty: boolean;
  /** Points this hand, all in. */
  pts: number;
};
export type HandResult = {
  teams: [TeamResult, TeamResult];
  score: [number, number];
  bags: [number, number];
};

export type Match = {
  rules: Rules;
  score: [number, number];
  bags: [number, number];
  dealer: number;
  handNo: number;
  hands: Card[][];
  /** Everything that happened this hand, in order: bids, then plays. */
  log: Ev[];
  bids: (number | null)[];
  blind: boolean[];
  tricks: number[];
  trick: Play[];
  broken: boolean;
  turn: number;
  phase: "bid" | "play" | "between" | "over";
  /** The hand that just finished. */
  last: HandResult | null;
  history: HandResult[];
  winner: 0 | 1 | null;
};

/** Suit order in a hand: spades, hearts, clubs, diamonds (colours alternate). */
const SUIT_ORDER = [0, 1, 3, 2];
export const sortHand = (h: Card[]) =>
  h
    .slice()
    .sort(
      (a, b) =>
        SUIT_ORDER.indexOf(suitOf(a)) - SUIT_ORDER.indexOf(suitOf(b)) ||
        pow(a) - pow(b),
    );

export function deal(rand: () => number): Card[][] {
  const d = shuffle(
    Array.from({ length: 52 }, (_, i) => i),
    rand,
  );
  return [0, 1, 2, 3].map((k) => sortHand(d.slice(k * 13, k * 13 + 13)));
}

export function newMatch(
  rules: Rules,
  rand: () => number,
  dealer = 3,
  hands?: Card[][],
): Match {
  return {
    rules,
    score: [0, 0],
    bags: [0, 0],
    dealer,
    handNo: 1,
    hands: hands ?? deal(rand),
    log: [],
    bids: [null, null, null, null],
    blind: [false, false, false, false],
    tricks: [0, 0, 0, 0],
    trick: [],
    broken: false,
    turn: (dealer + 1) % 4,
    phase: "bid",
    last: null,
    history: [],
    winner: null,
  };
}

/** The next hand: the deal passes to the left. */
export function nextHand(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  const dealer = (m.dealer + 1) % 4;
  return {
    ...m,
    dealer,
    handNo: m.handNo + 1,
    hands: deal(rand),
    log: [],
    bids: [null, null, null, null],
    blind: [false, false, false, false],
    tricks: [0, 0, 0, 0],
    trick: [],
    broken: false,
    turn: (dealer + 1) % 4,
    phase: "bid",
  };
}

/** May `seat` bid Blind Nil now (before looking at the cards)? */
export function canBlind(m: Match, seat: number) {
  if (
    !m.rules.blindNil ||
    m.phase !== "bid" ||
    m.turn !== seat ||
    m.bids[seat] !== null
  )
    return false;
  const t = team(seat);
  return m.score[t] <= m.score[1 - t] - 100;
}

export function bid(
  m: Match,
  seat: number,
  b: number,
  blind = false,
): Match | null {
  if (m.phase !== "bid" || m.turn !== seat || m.bids[seat] !== null)
    return null;
  if (!Number.isInteger(b) || b < 0 || b > 13) return null;
  if (blind && (b !== NIL || !canBlind(m, seat))) return null;
  const bids = m.bids.slice();
  bids[seat] = b;
  const bl = m.blind.slice();
  bl[seat] = !!blind;
  const log: Ev[] = [
    ...m.log,
    blind ? { t: "bid", s: seat, b, blind: true } : { t: "bid", s: seat, b },
  ];
  const done = bids.every((x) => x !== null);
  return {
    ...m,
    bids,
    blind: bl,
    log,
    turn: done ? (m.dealer + 1) % 4 : (seat + 1) % 4,
    phase: done ? "play" : "bid",
  };
}

/** Cards `seat` may play now. */
export function legal(
  m: Pick<Match, "hands" | "trick" | "broken">,
  seat: number,
): Card[] {
  const h = m.hands[seat];
  if (!m.trick.length) {
    if (m.broken) return h.slice();
    const side = h.filter((c) => suitOf(c) !== SPADE);
    return side.length ? side : h.slice();
  }
  const led = suitOf(m.trick[0].c);
  const follow = h.filter((c) => suitOf(c) === led);
  return follow.length ? follow : h.slice();
}

/** Does card a beat card b, with `led` the suit led? */
export function beats(a: Card, b: Card, led: number) {
  const sa = suitOf(a);
  const sb = suitOf(b);
  if (sa === sb) return pow(a) > pow(b);
  if (sa === SPADE) return true;
  if (sb === SPADE) return false;
  return sa === led && sb !== led;
}

/** Index in the trick of the card winning it so far. */
export function winningIndex(trick: Play[]) {
  if (!trick.length) return -1;
  const led = suitOf(trick[0].c);
  let w = 0;
  for (let i = 1; i < trick.length; i++)
    if (beats(trick[i].c, trick[w].c, led)) w = i;
  return w;
}

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || !legal(m, seat).includes(c))
    return null;
  const hands = m.hands.map((h, i) =>
    i === seat ? h.filter((x) => x !== c) : h,
  );
  const trick = [...m.trick, { s: seat, c }];
  const log: Ev[] = [...m.log, { t: "play", s: seat, c }];
  const broken = m.broken || suitOf(c) === SPADE;
  if (trick.length < 4)
    return { ...m, hands, trick, log, broken, turn: (seat + 1) % 4 };
  const w = trick[winningIndex(trick)].s;
  const tricks = m.tricks.slice();
  tricks[w]++;
  const after: Match = { ...m, hands, trick: [], log, broken, tricks, turn: w };
  return hands[0].length ? after : settle(after);
}

/** Score one team's hand. */
export function scoreTeam(
  t: number,
  bids: (number | null)[],
  blind: boolean[],
  tricks: number[],
  bagsBefore: number,
): TeamResult {
  const seats = [t, t + 2];
  const nils = seats.filter((s) => bids[s] === NIL);
  const players = seats.filter((s) => bids[s] !== NIL);
  const bidSum = players.reduce((a, s) => a + (bids[s] ?? 0), 0);
  const took = players.reduce((a, s) => a + tricks[s], 0);
  const made = took >= bidSum;
  const contract = bidSum ? (made ? 10 * bidSum : -10 * bidSum) : 0;
  const nilTricks = nils.reduce((a, s) => a + tricks[s], 0);
  const bags = (made && bidSum ? took - bidSum : bidSum ? 0 : took) + nilTricks;
  const nilRes = nils.map((s) => {
    const ok = tricks[s] === 0;
    const v = blind[s] ? 200 : 100;
    return { s, blind: blind[s], made: ok, pts: ok ? v : -v };
  });
  let pts = contract + bags + nilRes.reduce((a, n) => a + n.pts, 0);
  const penalty = bagsBefore + bags >= 10;
  if (penalty) pts -= 100 * Math.floor((bagsBefore + bags) / 10);
  return {
    bid: bidSum,
    took,
    made: made || !bidSum,
    contract,
    bags,
    nils: nilRes,
    penalty,
    pts,
  };
}

/** The hand is over: score it and see if the match is decided. */
function settle(m: Match): Match {
  const teams = [0, 1].map((t) =>
    scoreTeam(t, m.bids, m.blind, m.tricks, m.bags[t]),
  ) as [TeamResult, TeamResult];
  const score = [m.score[0] + teams[0].pts, m.score[1] + teams[1].pts] as [
    number,
    number,
  ];
  const bags = [0, 1].map((t) => (m.bags[t] + teams[t].bags) % 10) as [
    number,
    number,
  ];
  const res: HandResult = { teams, score, bags };
  let winner: 0 | 1 | null = null;
  const top = Math.max(...score);
  if (
    (top >= m.rules.target || Math.min(...score) <= LOSE_AT) &&
    score[0] !== score[1]
  )
    winner = score[0] > score[1] ? 0 : 1;
  return {
    ...m,
    score,
    bags,
    last: res,
    history: [...m.history, res],
    phase: winner === null ? "between" : "over",
    winner,
  };
}

/* ------------------------------------------------------------------ */
/* What a player can know                                              */
/* ------------------------------------------------------------------ */

export type Seen = {
  /** Cards already played this hand. */
  played: Set<Card>;
  /** voids[seat][suit]: that seat has shown it has none of the suit. */
  voids: boolean[][];
};

export function seen(m: Pick<Match, "log">): Seen {
  const played = new Set<Card>();
  const voids = [0, 1, 2, 3].map(() => [false, false, false, false]);
  let trick: Play[] = [];
  for (const e of m.log) {
    if (e.t !== "play") continue;
    if (trick.length && suitOf(e.c) !== suitOf(trick[0].c))
      voids[e.s][suitOf(trick[0].c)] = true;
    // led a spade before they were broken: nothing but spades left
    played.add(e.c);
    trick.push({ s: e.s, c: e.c });
    if (trick.length === 4) trick = [];
  }
  return { played, voids };
}

/** Is `c` the highest card of its suit still out (nobody else can hold a higher one)? */
export function isMaster(c: Card, hand: Card[], k: Seen) {
  const s = suitOf(c);
  for (let r = pow(c) + 1; r <= 14; r++) {
    const id = s * 13 + (r === 14 ? 0 : r - 1);
    if (!k.played.has(id) && !hand.includes(id)) return false;
  }
  return true;
}

/* ------------------------------------------------------------------ */
/* Bidding                                                             */
/* ------------------------------------------------------------------ */

const bySuit = (h: Card[], s: number) =>
  h.filter((c) => suitOf(c) === s).sort((a, b) => pow(b) - pow(a));

/** Rough count of the tricks a hand should take, with the cards that are likely winners. */
export function estimate(hand: Card[]): { tricks: number; winners: Card[] } {
  const winners: Card[] = [];
  let t = 0;
  const sp = bySuit(hand, SPADE);
  const n = sp.length;
  // high spades: the ace always, the king with a guard, the queen with two
  const need: Record<number, number> = { 14: 1, 13: 2, 12: 3, 11: 4 };
  let honours = 0;
  for (const c of sp) {
    const p = pow(c);
    if (need[p] && n >= need[p]) {
      t += p === 11 ? 0.7 : 1;
      honours++;
      winners.push(c);
    } else if (p === 13 && n === 1) t += 0.4;
    else if (p === 12 && n === 2) t += 0.4;
  }
  // long spades win the late tricks
  const longSp = Math.max(0, n - Math.max(3, honours));
  t += longSp * 0.9;
  winners.push(
    ...sp.filter((c) => !winners.includes(c)).slice(0, Math.round(longSp)),
  );
  let ruffs = 0;
  for (const s of [1, 2, 3]) {
    const cs = bySuit(hand, s);
    const len = cs.length;
    const has = (p: number) => cs.find((c) => pow(c) === p);
    const a = has(14);
    const k = has(13);
    const q = has(12);
    if (a) {
      t += len <= 5 ? 1 : 0.6;
      winners.push(a);
    }
    if (k) {
      if (a && len <= 5) {
        t += len <= 4 ? 0.9 : 0.6;
        winners.push(k);
      } else if (len >= 2 && len <= 5) t += 0.6;
      else if (len === 1) t += 0.1;
      else t += 0.3;
    }
    if (q && len >= 3 && len <= 4) t += a && k ? 0.6 : 0.3;
    // a short side suit lets the small spades win by trumping
    const spare = n - honours - longSp - ruffs;
    if (len === 0 && spare >= 1) {
      t += Math.min(spare, 2) >= 2 ? 1.4 : 0.9;
      ruffs += Math.min(spare, 2);
    } else if (len === 1 && spare >= 1) {
      t += 0.6;
      ruffs += 1;
    } else if (len === 2 && spare >= 2) t += 0.25;
  }
  return { tricks: Math.min(13, t), winners };
}

/** How safe the hand is for Nil: higher is safer. Needs low cards and few, low spades. */
export function nilSafety(hand: Card[]) {
  const sp = bySuit(hand, SPADE);
  if (sp.some((c) => pow(c) >= 12) || sp.length > 3) return -1;
  let risk = 0;
  for (const c of sp) risk += pow(c) >= 10 ? 1.2 : pow(c) >= 7 ? 0.5 : 0.15;
  for (const s of [1, 2, 3]) {
    const cs = bySuit(hand, s);
    const lows = cs.filter((c) => pow(c) <= 6).length;
    for (const c of cs) {
      const p = pow(c);
      if (p >= 13) risk += cs.length <= 2 ? 1.5 : 0.9;
      else if (p >= 11) risk += lows >= 2 ? 0.3 : 0.7;
    }
    // a long suit with no small cards is a danger late in the hand
    if (cs.length >= 4 && lows === 0) risk += 0.8;
  }
  return 1.6 - risk;
}

export type BidWhy =
  | { kind: "count"; n: number; winners: Card[] }
  | { kind: "nil" }
  | { kind: "coverNil"; n: number; winners: Card[] };

export function botBid(
  m: Match,
  seat: number,
  level: Level,
  rand: () => number,
): { b: number; blind: boolean; why: BidWhy } {
  const hand = m.hands[seat];
  const { tricks: est, winners } = estimate(hand);
  const partner = partnerOf(seat);
  const partnerBid = m.bids[partner];
  const safety = nilSafety(hand);
  if (level === "easy") {
    if (est < 0.8 && safety > 0 && rand() < 0.5)
      return { b: NIL, blind: false, why: { kind: "nil" } };
    const b = Math.max(1, Math.min(13, Math.round(est + (rand() * 2.2 - 1.1))));
    return { b, blind: false, why: { kind: "count", n: b, winners } };
  }
  // nil when the hand is low and the partner isn't already nil
  const nilLine = level === "hard" ? 0.9 : 0.8;
  if (partnerBid !== NIL && est < 1.6 && safety > nilLine)
    return { b: NIL, blind: false, why: { kind: "nil" } };
  const mc = level === "hard" ? mcTricks(m, seat) : est;
  // the hand-count rule of thumb and the play-outs, weighed
  const W = 0.3;
  let b = Math.round(
    (level === "hard" ? est * W + mc * (1 - W) : est) -
      (level === "hard" ? 0.4 : 0.15),
  );
  if (level === "hard" && partnerBid === NIL) {
    // partner bid nil: bid a little more, I'll be taking the tricks that cover them
    b = Math.round(est + 0.4);
    return {
      b: Math.max(1, Math.min(13, b)),
      blind: false,
      why: { kind: "coverNil", n: Math.max(1, Math.min(13, b)), winners },
    };
  }
  if (level === "hard") {
    // last to bid: don't overbid when the table already adds up to more than 13
    const others = m.bids.reduce<number>(
      (a, x, i) => a + (i !== seat && x ? x : 0),
      0,
    );
    const left = m.bids.filter((x) => x === null).length;
    if (left === 1 && others + b > 14 && b > 1) b--;
  }
  b = Math.max(1, Math.min(13, b));
  return { b, blind: false, why: { kind: "count", n: b, winners } };
}

/* ------------------------------------------------------------------ */
/* Playing                                                             */
/* ------------------------------------------------------------------ */

export type PlayWhy =
  | "only" // just one card may be played
  | "leadMaster" // highest card left in its suit: it should win
  | "leadLow" // lead a small card, keep the big ones
  | "leadSpade" // pull the other side's spades
  | "partnerWins" // partner already winning: play low
  | "winCheap" // lowest card that takes the trick
  | "winHigh" // a strong card, so the players after you can't beat it
  | "secondLow" // second to play: keep your high cards for later
  | "trump" // out of the suit: a small spade wins it
  | "cantWin" // can't win: get rid of your smallest
  | "discard" // out of the suit, trick not needed: throw away junk
  | "nilDuck" // you bid nil: the highest card that still loses
  | "nilLead" // you bid nil: lead your lowest card
  | "nilForced" // you bid nil but have to win: dump your highest
  | "coverNil" // partner bid nil: take the trick for them
  | "setNil" // an opponent bid nil: make them win a trick
  | "noBags"; // contract made: duck, extra tricks become bags

export type BotPlay = { c: Card; why: PlayWhy };

const low = (cs: Card[]) => cs.reduce((a, b) => (pow(b) < pow(a) ? b : a));
const high = (cs: Card[]) => cs.reduce((a, b) => (pow(b) > pow(a) ? b : a));
/** Smallest card, keeping spades if there's anything else. */
const junk = (cs: Card[], hand: Card[], hard: boolean) => {
  const side = cs.filter((c) => suitOf(c) !== SPADE);
  const pool = side.length ? side : cs;
  if (!hard || !side.length) return low(pool);
  // Hard: throw from the shortest side suit, to make a void that a spade can trump later
  const len = (c: Card) => hand.filter((x) => suitOf(x) === suitOf(c)).length;
  return pool.reduce((a, b) => {
    const la = len(a);
    const lb = len(b);
    // never bare a king or queen
    const guard = (c: Card) => (pow(c) >= 12 && len(c) === 2 ? 1 : 0);
    const ka = la * 20 + pow(a) + guard(a) * 40;
    const kb = lb * 20 + pow(b) + guard(b) * 40;
    return kb < ka ? b : a;
  });
};

/** Tricks a team still needs for its contract (nil bidders don't count). */
export function need(m: Match, t: number) {
  const seats = [t, t + 2].filter((s) => m.bids[s] !== NIL);
  return seats.reduce((a, s) => a + (m.bids[s] ?? 0) - m.tricks[s], 0);
}
const nilAlive = (m: Match, s: number) =>
  m.bids[s] === NIL && m.tricks[s] === 0;

export function botPlay(
  m: Match,
  seat: number,
  level: Level,
  rand: () => number,
): BotPlay {
  const opts = legal(m, seat);
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.5)
    return { c: opts[Math.floor(rand() * opts.length)], why: "leadLow" };
  const hard = level === "hard";
  const hand = m.hands[seat];
  const k = seen(m);
  const partner = partnerOf(seat);
  const t = team(seat);
  const myNil = m.bids[seat] === NIL;
  const partnerNil = level !== "easy" && nilAlive(m, partner);
  const opps = [(seat + 1) % 4, (seat + 3) % 4];
  const oppNil = hard ? opps.filter((s) => nilAlive(m, s)) : [];
  const myNeed = need(m, t);
  const master = (c: Card) =>
    hard
      ? isMaster(c, hand, k)
      : pow(c) === 14 || (pow(c) === 13 && k.played.has(suitOf(c) * 13));
  // Hard keeps clear of bags once the contract is in, when the bags are piling up
  const dodge =
    hard &&
    myNeed <= 0 &&
    !partnerNil &&
    (need(m, 1 - t) <= 0 || m.bags[t] >= 7);

  // ---- leading ----
  if (!m.trick.length) {
    if (myNil) return { c: low(opts), why: "nilLead" };
    if (partnerNil) {
      const ms = opts.filter(master);
      if (ms.length) return { c: high(ms), why: "coverNil" };
      return { c: high(opts), why: "coverNil" };
    }
    if (oppNil.length) {
      const nilSeat = oppNil[0];
      const ok = opts.filter(
        (c) => suitOf(c) !== SPADE && !k.voids[nilSeat][suitOf(c)],
      );
      if (ok.length) return { c: low(ok), why: "setNil" };
    }
    if (dodge) return { c: low(opts), why: "noBags" };
    // a sure winner in a side suit nobody is out of
    const ms = opts.filter(
      (c) =>
        master(c) &&
        suitOf(c) !== SPADE &&
        (!hard || !opps.some((o) => k.voids[o][suitOf(c)])),
    );
    if (ms.length && myNeed > 0) return { c: high(ms), why: "leadMaster" };
    if (ms.length && !hard) return { c: high(ms), why: "leadMaster" };
    // Hard: strong in spades, pull the opponents' trumps out
    if (hard && myNeed > 0) {
      const sp = opts.filter((c) => suitOf(c) === SPADE);
      const spMaster = sp.filter(master);
      if (spMaster.length && sp.length >= 4)
        return { c: high(spMaster), why: "leadSpade" };
    }
    // lead low from the longest side suit (Hard: one the partner can trump or win)
    const side = opts.filter((c) => suitOf(c) !== SPADE);
    const pool = side.length ? side : opts;
    const len = (c: Card) => hand.filter((x) => suitOf(x) === suitOf(c)).length;
    const pickFrom = pool.reduce((a, b) => {
      const sa =
        hard && k.voids[partner][suitOf(a)] && !k.voids[partner][SPADE]
          ? 10
          : 0;
      const sb =
        hard && k.voids[partner][suitOf(b)] && !k.voids[partner][SPADE]
          ? 10
          : 0;
      // don't lead away from a guarded king
      const kingA =
        hand.some((x) => suitOf(x) === suitOf(a) && pow(x) === 13) && !master(a)
          ? -6
          : 0;
      const kingB =
        hand.some((x) => suitOf(x) === suitOf(b) && pow(x) === 13) && !master(b)
          ? -6
          : 0;
      const va = len(a) + sa + kingA - pow(a) / 20;
      const vb = len(b) + sb + kingB - pow(b) / 20;
      return vb > va ? b : a;
    });
    const suit = suitOf(pickFrom);
    return { c: low(pool.filter((c) => suitOf(c) === suit)), why: "leadLow" };
  }

  // ---- following ----
  const led = suitOf(m.trick[0].c);
  const wi = winningIndex(m.trick);
  const best = m.trick[wi];
  const winners = opts.filter((c) => beats(c, best.c, led));
  const losers = opts.filter((c) => !beats(c, best.c, led));
  const following =
    suitOf(opts[0]) === led && opts.every((c) => suitOf(c) === led);
  const last = m.trick.length === 3;
  const toPlay = [1, 2, 3]
    .map((d) => (seat + d) % 4)
    .slice(0, 3 - m.trick.length);

  if (myNil) {
    if (losers.length) return { c: high(losers), why: "nilDuck" };
    return { c: high(opts), why: "nilForced" };
  }
  if (partnerNil) {
    const partnerPlayed = m.trick.some((p) => p.s === partner);
    if (partnerPlayed && best.s === partner) {
      if (winners.length)
        return { c: last ? low(winners) : high(winners), why: "coverNil" };
      return {
        c: following ? low(opts) : junk(opts, hand, hard),
        why: "cantWin",
      };
    }
    if (!partnerPlayed) {
      // partner still to play: win big so they can play under
      if (winners.length) return { c: high(winners), why: "coverNil" };
    }
  }
  if (oppNil.length) {
    const nilSeat = oppNil[0];
    if (best.s === nilSeat && losers.length)
      return { c: high(losers), why: "setNil" };
    if (
      toPlay.includes(nilSeat) &&
      best.s !== partner &&
      losers.length &&
      following
    )
      return { c: low(losers), why: "setNil" };
  }
  if (best.s === partner) {
    const safe =
      last ||
      dodge ||
      pow(best.c) >= 13 ||
      (suitOf(best.c) === SPADE && led !== SPADE) ||
      (hard && isMaster(best.c, hand, k));
    // Hard: only step over the partner's small card with a sure winner of its own
    const sure = hard
      ? winners.filter((c) => isMaster(c, hand, k) && following)
      : [];
    if (safe || !sure.length) {
      if (safe || hard)
        return {
          c: following ? low(opts) : junk(opts, hand, hard),
          why: "partnerWins",
        };
    } else return { c: low(sure), why: "winHigh" };
  }
  if (dodge) {
    if (losers.length) return { c: high(losers), why: "noBags" };
  }
  if (winners.length) {
    if (!following) {
      // out of the suit: trump with the smallest spade that wins, if we want the trick
      const sp = winners.filter((c) => suitOf(c) === SPADE);
      if (sp.length && (myNeed > 0 || !hard))
        return { c: low(sp), why: "trump" };
      if (sp.length && hard && need(m, 1 - t) > 0)
        return { c: low(sp), why: "trump" };
      return { c: junk(opts, hand, hard), why: "discard" };
    }
    if (last) return { c: low(winners), why: "winCheap" };
    if (m.trick.length === 1 && !hard && rand() < 0.5) {
      // second to play: often keeps the high cards back
      const top = high(winners);
      if (pow(top) < 14 && losers.length)
        return { c: low(losers), why: "secondLow" };
    }
    const sure = winners.filter(master);
    if (sure.length) return { c: low(sure), why: "winHigh" };
    if (hard) {
      // someone after me is out of the suit and can trump: don't waste a high card
      const trumpAfter =
        led !== SPADE &&
        toPlay.some(
          (s) => s !== partner && k.voids[s][led] && !k.voids[s][SPADE],
        );
      if (trumpAfter && losers.length)
        return { c: low(losers), why: "cantWin" };
      if (m.trick.length === 1 && losers.length && pow(high(winners)) < 13)
        return { c: low(losers), why: "secondLow" };
    }
    return {
      c:
        m.trick.length === 1
          ? high(winners)
          : low(winners.filter((c) => pow(c) >= Math.min(...winners.map(pow)))),
      why: m.trick.length === 1 ? "winHigh" : "winCheap",
    };
  }
  return {
    c: following ? low(opts) : junk(opts, hand, hard),
    why: following ? "cantWin" : "discard",
  };
}

/** Seeded randomness for one decision, so a deal always plays out the same way (the Daily, replays). */
export function decisionRand(seed: number, m: Match, seat: number) {
  return mulberry32(
    (seed ^
      Math.imul(
        m.handNo * 977 + m.log.length * 131 + seat * 17 + 1,
        2654435761,
      )) >>>
      0,
  );
}

/** Let the bots play a whole hand from here (seat → level); used for the Daily par and simulations. */
export function autoplay(
  m0: Match,
  levels: Level[],
  seed: number,
  look = true,
): Match {
  let m = m0;
  for (
    let guard = 0;
    guard < 80 && (m.phase === "bid" || m.phase === "play");
    guard++
  ) {
    const s = m.turn;
    const r = decisionRand(seed, m, s);
    if (m.phase === "bid") {
      const b = botBid(m, s, levels[s], r);
      m = bid(m, s, b.b, b.blind) ?? m;
    } else {
      const p =
        levels[s] === "hard" && look
          ? hardPlay(m, s, r)
          : botPlay(m, s, levels[s], r);
      m = play(m, s, p.c) ?? m;
    }
  }
  return m;
}

/**
 * Hard's look-ahead: deal the unseen cards out at random many times (respecting who has shown
 * they're out of a suit), play each candidate card to the end of the hand with the Medium bot in
 * every seat, and keep the card that does best for the team on average (points this hand, the
 * opponents' points counted against). Classic "deal the rest out and see" play, as strong card
 * programs do it, kept small enough to think in well under a tenth of a second.
 */
export function lookAhead(
  m: Match,
  seat: number,
  rand: () => number,
  samples = 24,
): Card | null {
  const opts = legal(m, seat);
  if (opts.length <= 1) return opts[0] ?? null;
  const k = seen(m);
  const mine = new Set(m.hands[seat]);
  const unseen: Card[] = [];
  for (let c = 0; c < 52; c++)
    if (!mine.has(c) && !k.played.has(c)) unseen.push(c);
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  const t = team(seat);
  const total = new Map<Card, number>(opts.map((c) => [c, 0]));
  let worlds = 0;
  for (let n = 0; n < samples; n++) {
    const hands = sampleWorld(m, seat, others, unseen, k, rand);
    if (!hands) continue;
    worlds++;
    for (const c of opts) {
      const tricks = rollout(m, hands, seat, c, k);
      const a = scoreTeam(t, m.bids, m.blind, tricks, m.bags[t]).pts;
      const b = scoreTeam(1 - t, m.bids, m.blind, tricks, m.bags[1 - t]).pts;
      total.set(c, total.get(c)! + a - b);
    }
  }
  if (!worlds) return null;
  let best = opts[0];
  for (const c of opts) {
    const d = total.get(c)! - total.get(best)!;
    // ties: keep the smaller card
    if (d > 0 || (d === 0 && pow(c) < pow(best))) best = c;
  }
  return best;
}

/**
 * Play the hand out fast, from `seat` putting down `first`, with a quick sensible policy in every
 * seat (mutable arrays, no copying). Returns the tricks each seat ends up with.
 */
function rollout(
  m: Match,
  hands0: Card[][],
  seat: number,
  first: Card | null,
  k: Seen,
): number[] {
  const hands = hands0.map((h) => h.slice());
  const tricks = m.tricks.slice();
  const out = new Uint8Array(52);
  for (const c of k.played) out[c] = 1;
  const bids = m.bids;
  let trick: Play[] = m.trick.slice();
  let broken = m.broken;
  let s = seat;
  let card: Card | null = first;
  const isTop = (c: Card, h: Card[]) => {
    const su = suitOf(c);
    for (let r = pow(c) + 1; r <= 14; r++) {
      const id = su * 13 + (r === 14 ? 0 : r - 1);
      if (!out[id] && !h.includes(id)) return false;
    }
    return true;
  };
  const pick = (s: number): Card => {
    const hand = hands[s];
    let opts: Card[];
    if (!trick.length) {
      opts = broken ? hand : hand.filter((c) => suitOf(c) !== SPADE);
      if (!opts.length) opts = hand;
    } else {
      const f = hand.filter((c) => suitOf(c) === suitOf(trick[0].c));
      opts = f.length ? f : hand;
    }
    if (opts.length === 1) return opts[0];
    const nil = bids[s] === NIL;
    const pNil = bids[(s + 2) % 4] === NIL && tricks[(s + 2) % 4] === 0;
    if (!trick.length) {
      if (nil) return low(opts);
      if (pNil) return high(opts);
      const tops = opts.filter((c) => suitOf(c) !== SPADE && isTop(c, hand));
      if (tops.length) return tops[0];
      const side = opts.filter((c) => suitOf(c) !== SPADE);
      return low(side.length ? side : opts);
    }
    const led = suitOf(trick[0].c);
    const best = trick[winningIndex(trick)];
    const winners = opts.filter((c) => beats(c, best.c, led));
    const losers = opts.filter((c) => !beats(c, best.c, led));
    const following = suitOf(opts[0]) === led;
    const lastSeat = trick.length === 3;
    const dump = () => {
      const side = opts.filter((c) => suitOf(c) !== SPADE);
      return low(side.length ? side : opts);
    };
    if (nil) return losers.length ? high(losers) : high(opts);
    if (pNil && best.s === (s + 2) % 4)
      return winners.length ? high(winners) : dump();
    if (
      best.s === (s + 2) % 4 &&
      (lastSeat ||
        pow(best.c) >= 13 ||
        (suitOf(best.c) === SPADE && led !== SPADE) ||
        isTop(best.c, hand))
    )
      return following ? low(opts) : dump();
    if (winners.length) {
      if (!following || lastSeat) return low(winners);
      const sure = winners.filter((c) => isTop(c, hand));
      return sure.length
        ? low(sure)
        : trick.length === 1 && losers.length
          ? low(losers)
          : low(winners);
    }
    return following ? low(opts) : dump();
  };
  for (;;) {
    if (card === null) card = pick(s);
    const h = hands[s];
    h.splice(h.indexOf(card), 1);
    out[card] = 1;
    if (suitOf(card) === SPADE) broken = true;
    trick.push({ s, c: card });
    if (trick.length === 4) {
      const w = trick[winningIndex(trick)].s;
      tricks[w]++;
      trick = [];
      s = w;
      if (!hands[s].length) return tricks;
    } else s = (s + 1) % 4;
    card = null;
  }
}

/** Hard's bid check: play the hand out against many random deals of the other cards and count. */
export function mcTricks(m: Match, seat: number, n = 40): number {
  let h = 2166136261;
  for (const c of m.hands[seat]) h = Math.imul(h ^ c, 16777619);
  const rand = mulberry32(h >>> 0);
  const k = seen(m);
  const mine = new Set(m.hands[seat]);
  const unseen: Card[] = [];
  for (let c = 0; c < 52; c++) if (!mine.has(c)) unseen.push(c);
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  // undecided bids count as ordinary bids, so nobody plays for nil
  const sim: Match = {
    ...m,
    bids: m.bids.map((b, i) => (i === seat || b === null ? 3 : b)),
  };
  let sum = 0;
  let got = 0;
  for (let i = 0; i < n; i++) {
    const hands = sampleWorld(sim, seat, others, unseen, k, rand);
    if (!hands) continue;
    sum += rollout(sim, hands, (m.dealer + 1) % 4, null, k)[seat];
    got++;
  }
  return got ? sum / got : 0;
}

/** Deal the unseen cards to the other seats, matching their hand sizes and known voids. */
function sampleWorld(
  m: Match,
  seat: number,
  others: number[],
  unseen: Card[],
  k: Seen,
  rand: () => number,
): Card[][] | null {
  for (let tries = 0; tries < 30; tries++) {
    const pool = shuffle(unseen, rand);
    const hands: Card[][] = m.hands.map((h, i) =>
      i === seat ? h.slice() : [],
    );
    const room = others.map((s) => m.hands[s].length);
    let ok = true;
    // place the most constrained cards first: those only one seat could hold
    const fits = (c: Card) =>
      others
        .map((s, i) => (room[i] > 0 && !k.voids[s][suitOf(c)] ? i : -1))
        .filter((i) => i >= 0);
    pool.sort((a, b) => fits(a).length - fits(b).length);
    for (const c of pool) {
      const f = fits(c);
      if (!f.length) {
        ok = false;
        break;
      }
      // weight by space left so hands fill evenly
      let r = rand() * f.reduce((a, i) => a + room[i], 0);
      let pick = f[0];
      for (const i of f) {
        r -= room[i];
        if (r <= 0) {
          pick = i;
          break;
        }
      }
      hands[others[pick]].push(c);
      room[pick]--;
    }
    if (ok) return hands;
  }
  return null;
}

/** Why a card is a good play here, in the words Teach me uses. */
export function explain(m: Match, seat: number, c: Card): PlayWhy {
  const opts = legal(m, seat);
  if (opts.length === 1) return "only";
  const hand = m.hands[seat];
  const k = seen(m);
  const partner = partnerOf(seat);
  const t = team(seat);
  if (m.bids[seat] === NIL) {
    if (!m.trick.length) return "nilLead";
    const best = m.trick[winningIndex(m.trick)];
    return beats(c, best.c, suitOf(m.trick[0].c)) ? "nilForced" : "nilDuck";
  }
  const partnerNil = nilAlive(m, partner);
  const oppNil = [(seat + 1) % 4, (seat + 3) % 4].some((s) => nilAlive(m, s));
  if (!m.trick.length) {
    if (partnerNil) return "coverNil";
    if (oppNil && pow(c) <= 8) return "setNil";
    if (need(m, t) <= 0 && need(m, 1 - t) <= 0) return "noBags";
    if (suitOf(c) === SPADE && isMaster(c, hand, k)) return "leadSpade";
    if (isMaster(c, hand, k)) return "leadMaster";
    return "leadLow";
  }
  const led = suitOf(m.trick[0].c);
  const best = m.trick[winningIndex(m.trick)];
  const wins = beats(c, best.c, led);
  const following = suitOf(c) === led;
  if (partnerNil && wins) return "coverNil";
  if (!wins) {
    if (best.s === partner) return "partnerWins";
    if (oppNil && nilAlive(m, best.s)) return "setNil";
    if (need(m, t) <= 0 && opts.some((x) => beats(x, best.c, led)))
      return "noBags";
    if (
      m.trick.length === 1 &&
      following &&
      opts.some((x) => beats(x, best.c, led))
    )
      return "secondLow";
    return following ? "cantWin" : "discard";
  }
  if (!following) return "trump";
  if (m.trick.length === 3) return "winCheap";
  return isMaster(c, hand, k) ? "winHigh" : "winCheap";
}

/** Hard: the look-ahead's card, with the reason in plain words. Falls back to the rules of thumb. */
export function hardPlay(
  m: Match,
  seat: number,
  rand: () => number,
  samples = 24,
): BotPlay {
  const c = lookAhead(m, seat, rand, samples);
  if (c === null) return botPlay(m, seat, "hard", rand);
  return { c, why: explain(m, seat, c) };
}

/** The card a seat has in mind to suggest as a hint, with the reason (Teach me uses the Hard bot). */
export const suggestPlay = (m: Match, seat: number) =>
  botPlay(m, seat, "hard", () => 0.5);
export const suggestBid = (m: Match, seat: number) =>
  botBid(m, seat, "hard", () => 0.99);
