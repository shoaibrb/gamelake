/**
 * Batak (İhaleli Batak, auction Batak), the Turkish trick-taking game. Pure rules + bots, shared by
 * the browser and the online table plug-in (tables/src/plugins/batak.ts), so both play by exactly
 * the same rules.
 *
 * Seats: 0 South (you), 1 East (on your right), 2 North (across), 3 West (on your left). Play goes
 * round to the right (counter-clockwise), as Batak is played in Turkey: seat s is followed by s + 1.
 * The deal passes to the right too, and the player right of the dealer speaks first in the auction.
 *
 * Rules (the common online set):
 *  - 13 cards each. The auction (ihale): in turn, bid a number of tricks higher than the last bid,
 *    or pass. A player who passes is out of the auction. The minimum bid is 4 (7 in the partners
 *    game). The auction ends when everyone else has passed (or someone bids 13). If the first three
 *    pass, the dealer must take it at the minimum or more.
 *  - The highest bidder names trumps (koz) and leads the first trick.
 *  - Follow suit if you can, and play higher than the highest card of that suit already in the trick
 *    if you can (yükseltme zorunluluğu). With none of the suit you must trump, with a higher trump
 *    than any already in the trick if you can. With neither, play anything.
 *  - Trumps can't be led until one has been played (koz kırılmadan koz açılmaz), unless you hold
 *    nothing but trumps.
 *  - Scoring, every player for themselves: each trick is 1 point. The bidder who takes at least the
 *    bid scores the tricks taken; one who takes fewer loses the bid ("batar"). The others score the
 *    tricks they took.
 *  - Partners (Eşli Batak): seats across from each other play together and their tricks count
 *    together, for the contract too; minimum bid 7.
 *  - The game is a set number of hands (5 by default); the highest total wins. A tie at the top
 *    plays another hand.
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
/** Card strength within its suit: 2 … 10, J 11, Q 12, K 13, A 14. */
export const pow = (c: Card) => (rankOf(c) === 1 ? 14 : rankOf(c));
export const partnerOf = (seat: number) => (seat + 2) % 4;
export const team = (seat: number) => seat % 2;
export const PASS = 0;

export type Level = "easy" | "medium" | "hard";
export type Variant = "solo" | "partners";
export type Rules = { variant: Variant; hands: number };
export const HAND_CHOICES = [3, 5, 10] as const;
export const minBid = (r: Pick<Rules, "variant">) => (r.variant === "partners" ? 7 : 4);

export type Ev =
  | { t: "bid"; s: number; b: number }
  | { t: "trump"; s: number; suit: number }
  | { t: "play"; s: number; c: Card };
export type Play = { s: number; c: Card };

export type HandResult = {
  bidder: number;
  bid: number;
  trump: number;
  tricks: number[];
  /** The bidder (or the bidder's side) took at least the bid. */
  made: boolean;
  /** Points each seat scored this hand (partners: both seats of a side get the side's points). */
  pts: number[];
  score: number[];
};

export type Match = {
  rules: Rules;
  /** Totals per seat (partners: both seats of a side hold the side's total). */
  score: number[];
  dealer: number;
  handNo: number;
  hands: Card[][];
  /** Everything that happened this hand, in order: bids, the trump, then plays. */
  log: Ev[];
  /** Each seat's last call this hand: null nothing yet, 0 passed, n bid n. */
  bids: (number | null)[];
  /** The highest bid so far (0: none yet) and who made it. */
  high: number;
  bidder: number | null;
  trump: number | null;
  tricks: number[];
  trick: Play[];
  broken: boolean;
  turn: number;
  phase: "bid" | "trump" | "play" | "between" | "over";
  /** The hand that just finished. */
  last: HandResult | null;
  history: HandResult[];
  /** The winning seat (partners: 0 or 1 for the side). */
  winner: number | null;
};

/** Suit order in a hand: spades, hearts, clubs, diamonds (colours alternate). */
const SUIT_ORDER = [0, 1, 3, 2];
export const sortHand = (h: Card[], trump: number | null = null) =>
  h
    .slice()
    .sort(
      (a, b) =>
        (suitOf(a) === trump ? -1 : 0) - (suitOf(b) === trump ? -1 : 0) ||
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

const freshHand = (dealer: number, hands: Card[][]) => ({
  dealer,
  hands,
  log: [] as Ev[],
  bids: [null, null, null, null] as (number | null)[],
  high: 0,
  bidder: null,
  trump: null,
  tricks: [0, 0, 0, 0],
  trick: [] as Play[],
  broken: false,
  turn: (dealer + 1) % 4,
  phase: "bid" as const,
});

export function newMatch(rules: Rules, rand: () => number, dealer = 3, hands?: Card[][]): Match {
  return {
    rules,
    score: [0, 0, 0, 0],
    handNo: 1,
    ...freshHand(dealer, hands ?? deal(rand)),
    last: null,
    history: [],
    winner: null,
  };
}

/** The next hand: the deal passes to the right. */
export function nextHand(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  return { ...m, handNo: m.handNo + 1, ...freshHand((m.dealer + 1) % 4, deal(rand)) };
}

/* ------------------------------------------------------------------ */
/* The auction                                                         */
/* ------------------------------------------------------------------ */

/** The dealer can't pass when the other three have and nobody has bid. */
export function canPass(m: Pick<Match, "bids" | "high" | "dealer">, seat: number) {
  if (m.high > 0 || seat !== m.dealer) return true;
  return !m.bids.every((b, i) => i === seat || b === PASS);
}

/** The bids `seat` may make now (passing aside). */
export function bidOptions(m: Pick<Match, "rules" | "high">): number[] {
  const lo = Math.max(minBid(m.rules), m.high + 1);
  const out: number[] = [];
  for (let b = lo; b <= 13; b++) out.push(b);
  return out;
}

/** Bid `b` tricks, or pass with 0. */
export function bid(m: Match, seat: number, b: number): Match | null {
  if (m.phase !== "bid" || m.turn !== seat || m.bids[seat] === PASS) return null;
  if (!Number.isInteger(b)) return null;
  if (b === PASS) {
    if (!canPass(m, seat)) return null;
  } else if (b < minBid(m.rules) || b <= m.high || b > 13) return null;
  const bids = m.bids.slice();
  bids[seat] = b;
  const high = b === PASS ? m.high : b;
  const bidder = b === PASS ? m.bidder : seat;
  const log: Ev[] = [...m.log, { t: "bid", s: seat, b }];
  const active = [0, 1, 2, 3].filter((i) => bids[i] !== PASS);
  if (b === 13 || (high > 0 && active.length === 1)) return { ...m, bids, high, bidder, log, phase: "trump", turn: bidder! };
  let next = (seat + 1) % 4;
  while (bids[next] === PASS) next = (next + 1) % 4;
  return { ...m, bids, high, bidder, log, turn: next };
}

/** The winning bidder names trumps; they lead the first trick. */
export function chooseTrump(m: Match, seat: number, suit: number): Match | null {
  if (m.phase !== "trump" || m.bidder !== seat || !Number.isInteger(suit) || suit < 0 || suit > 3) return null;
  return { ...m, trump: suit, phase: "play", turn: seat, log: [...m.log, { t: "trump", s: seat, suit }] };
}

/* ------------------------------------------------------------------ */
/* Playing                                                             */
/* ------------------------------------------------------------------ */

type TableState = { trick: Play[]; broken: boolean; trump: number | null };

/** The cards a hand may play on this trick (follow suit and go higher; trump and over-trump). */
export function legalFor(h: Card[], st: TableState): Card[] {
  const { trick, broken, trump } = st;
  if (!trick.length) {
    if (broken || trump === null) return h.slice();
    const side = h.filter((c) => suitOf(c) !== trump);
    return side.length ? side : h.slice();
  }
  const led = suitOf(trick[0].c);
  const follow = h.filter((c) => suitOf(c) === led);
  if (follow.length) {
    let top = 0;
    for (const p of trick) if (suitOf(p.c) === led && pow(p.c) > top) top = pow(p.c);
    const higher = follow.filter((c) => pow(c) > top);
    return higher.length ? higher : follow;
  }
  const trumps = trump === null ? [] : h.filter((c) => suitOf(c) === trump);
  if (!trumps.length) return h.slice();
  let topT = 0;
  for (const p of trick) if (suitOf(p.c) === trump && pow(p.c) > topT) topT = pow(p.c);
  const over = trumps.filter((c) => pow(c) > topT);
  return over.length ? over : trumps;
}

export const legal = (m: Pick<Match, "hands" | "trick" | "broken" | "trump">, seat: number) => legalFor(m.hands[seat], m);

/** Does card a beat card b, with `led` the suit led? */
export function beats(a: Card, b: Card, led: number, trump: number | null) {
  const sa = suitOf(a);
  const sb = suitOf(b);
  if (sa === sb) return pow(a) > pow(b);
  if (sa === trump) return true;
  if (sb === trump) return false;
  return sa === led && sb !== led;
}

/** Index in the trick of the card winning it so far. */
export function winningIndex(trick: Play[], trump: number | null) {
  if (!trick.length) return -1;
  const led = suitOf(trick[0].c);
  let w = 0;
  for (let i = 1; i < trick.length; i++) if (beats(trick[i].c, trick[w].c, led, trump)) w = i;
  return w;
}

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || !legal(m, seat).includes(c)) return null;
  const hands = m.hands.map((h, i) => (i === seat ? h.filter((x) => x !== c) : h));
  const trick = [...m.trick, { s: seat, c }];
  const log: Ev[] = [...m.log, { t: "play", s: seat, c }];
  const broken = m.broken || suitOf(c) === m.trump;
  if (trick.length < 4) return { ...m, hands, trick, log, broken, turn: (seat + 1) % 4 };
  const w = trick[winningIndex(trick, m.trump)].s;
  const tricks = m.tricks.slice();
  tricks[w]++;
  const after: Match = { ...m, hands, trick: [], log, broken, tricks, turn: w };
  return hands[0].length ? after : settle(after);
}

/** Points per seat for a finished hand. */
export function handPoints(variant: Variant, bidder: number, bidN: number, tricks: number[]): { pts: number[]; made: boolean } {
  if (variant === "partners") {
    const side = [tricks[0] + tricks[2], tricks[1] + tricks[3]];
    const bt = team(bidder);
    const made = side[bt] >= bidN;
    const sidePts = side.map((n, t) => (t === bt ? (made ? n : -bidN) : n));
    return { pts: [0, 1, 2, 3].map((s) => sidePts[team(s)]), made };
  }
  const made = tricks[bidder] >= bidN;
  return { pts: tricks.map((n, s) => (s === bidder ? (made ? n : -bidN) : n)), made };
}

/** The leaders on the score (seats; partners: sides). */
export function leaders(rules: Rules, score: number[]): number[] {
  const units = rules.variant === "partners" ? [score[0], score[1]] : score;
  const top = Math.max(...units);
  return units.map((v, i) => (v === top ? i : -1)).filter((i) => i >= 0);
}

function settle(m: Match): Match {
  const bidder = m.bidder!;
  const { pts, made } = handPoints(m.rules.variant, bidder, m.high, m.tricks);
  const score = m.score.map((v, i) => v + pts[i]);
  const res: HandResult = { bidder, bid: m.high, trump: m.trump!, tricks: m.tricks.slice(), made, pts, score };
  let winner: number | null = null;
  if (m.handNo >= m.rules.hands) {
    const top = leaders(m.rules, score);
    if (top.length === 1) winner = top[0];
  }
  return { ...m, score, last: res, history: [...m.history, res], phase: winner === null ? "between" : "over", winner };
}

/* ------------------------------------------------------------------ */
/* What a player can know                                              */
/* ------------------------------------------------------------------ */

export type Seen = {
  /** Cards already played this hand. */
  played: Set<Card>;
  /**
   * ceil[seat][suit]: the highest card of the suit that seat can still hold (0: none at all). The
   * must-raise rule gives a lot away: following with a lower card means nothing higher is left.
   */
  ceil: number[][];
};

export function seen(m: Pick<Match, "log" | "trump">): Seen {
  const played = new Set<Card>();
  const ceil = [0, 1, 2, 3].map(() => [14, 14, 14, 14]);
  const cap = (s: number, suit: number, v: number) => {
    if (v < ceil[s][suit]) ceil[s][suit] = v;
  };
  const trump = m.trump;
  let trick: Play[] = [];
  let broken = false;
  for (const e of m.log) {
    if (e.t !== "play") continue;
    const su = suitOf(e.c);
    if (!trick.length) {
      // led a trump before they were broken: nothing but trumps left
      if (trump !== null && su === trump && !broken) for (let x = 0; x < 4; x++) if (x !== trump) cap(e.s, x, 0);
    } else {
      const led = suitOf(trick[0].c);
      let topLed = 0;
      let topT = 0;
      for (const p of trick) {
        if (suitOf(p.c) === led && pow(p.c) > topLed) topLed = pow(p.c);
        if (suitOf(p.c) === trump && pow(p.c) > topT) topT = pow(p.c);
      }
      if (su === led) {
        if (pow(e.c) < topLed) cap(e.s, led, topLed);
      } else {
        cap(e.s, led, 0);
        if (trump !== null && led !== trump) {
          if (su !== trump) cap(e.s, trump, 0);
          else if (pow(e.c) < topT) cap(e.s, trump, topT);
        }
      }
    }
    if (su === trump) broken = true;
    played.add(e.c);
    trick.push({ s: e.s, c: e.c });
    if (trick.length === 4) trick = [];
  }
  return { played, ceil };
}

/** Is `c` the highest card of its suit still out (nobody else can hold a higher one)? */
export function isMaster(c: Card, hand: Card[], k: Pick<Seen, "played">) {
  const s = suitOf(c);
  for (let r = pow(c) + 1; r <= 14; r++) {
    const id = s * 13 + (r === 14 ? 0 : r - 1);
    if (!k.played.has(id) && !hand.includes(id)) return false;
  }
  return true;
}

/** Could `seat` still hold a card of `suit`? */
const mayHold = (k: Seen, seat: number, suit: number) => k.ceil[seat][suit] > 0;

/* ------------------------------------------------------------------ */
/* Bidding                                                             */
/* ------------------------------------------------------------------ */

const bySuit = (h: Card[], s: number) => h.filter((c) => suitOf(c) === s).sort((a, b) => pow(b) - pow(a));

/**
 * Rough count of the tricks a hand should take as the bidder with `trump` as trumps (leading the
 * first trick), with the cards that are likely winners.
 */
export function estimate(hand: Card[], trump: number): { tricks: number; winners: Card[] } {
  const winners: Card[] = [];
  const tr = bySuit(hand, trump);
  const n = tr.length;
  // top trumps in an unbroken run from the Ace win the rounds that draw the other trumps
  let top = 0;
  for (const c of tr) {
    if (pow(c) === 14 - top) top++;
    else break;
  }
  let honours = top;
  for (const c of tr.slice(top)) {
    const p = pow(c);
    if (p === 13 && n >= 2) honours += 0.8;
    else if (p === 12 && n >= 3) honours += 0.55;
    else if (p === 11 && n >= 4) honours += 0.35;
  }
  // the others hold 13 − n trumps between them; the longest of them about a third, plus one
  const longest = (13 - n) / 3 + 1;
  const byLength = n - Math.max(0, longest - top - (honours - top) * 0.6);
  const trumpTricks = Math.max(honours, byLength);
  winners.push(...tr.slice(0, Math.max(top, Math.min(n, Math.round(trumpTricks)))));
  let t = trumpTricks;
  // trumps to spare once theirs are gone: they can ruff short side suits
  let spare = Math.max(0, n - longest - 0.5);
  for (const s of [0, 1, 2, 3]) {
    if (s === trump) continue;
    const cs = bySuit(hand, s);
    const len = cs.length;
    const has = (p: number) => cs.find((c) => pow(c) === p);
    const a = has(14);
    const k = has(13);
    const q = has(12);
    if (a) {
      t += len <= 6 ? 1 : 0.7;
      winners.push(a);
    }
    if (k) {
      if (a && len <= 6) {
        t += len <= 4 ? 0.9 : 0.7;
        winners.push(k);
      } else if (len >= 2 && len <= 5) t += 0.45;
      else if (len >= 6) t += 0.3;
    }
    if (q && len >= 3 && len <= 5) t += a && k ? 0.7 : a || k ? 0.35 : 0.15;
    // a long side suit runs once trumps are drawn
    if (len >= 5 && (a || k) && n >= 4) t += (len - 4) * 0.45;
    if (spare > 0 && len <= 1) {
      const use = Math.min(spare, len === 0 ? 2 : 1);
      t += use * 0.8;
      spare -= use;
    } else if (spare > 0 && len === 2 && !a) {
      t += 0.3;
      spare -= 0.5;
    }
  }
  // choosing trumps and leading first is worth most to a middling hand
  t += Math.max(0.2, 1 - t * 0.1);
  return { tricks: Math.min(13, t), winners };
}

export type BidWhy =
  | { kind: "bid"; n: number; trump: number; winners: Card[] }
  | { kind: "forced"; n: number; trump: number }
  | { kind: "pass"; est: number }
  | { kind: "partner"; est: number };

/** The best trump suit for a hand, and how many tricks it should take with it. */
export function bestTrump(m: Match, seat: number, level: Level): { suit: number; est: number; winners: Card[] } {
  const hand = m.hands[seat];
  let best = { suit: 0, est: -1, winners: [] as Card[] };
  for (const s of [0, 1, 2, 3]) {
    if (!hand.some((c) => suitOf(c) === s)) continue;
    const e = estimate(hand, s);
    let est = e.tricks;
    if (level === "hard") est = 0.35 * est + 0.65 * mcTricks(m, seat, s);
    // equal counts: the longer suit makes the safer trump
    est += bySuit(hand, s).length * 0.01;
    if (est > best.est) best = { suit: s, est, winners: e.winners };
  }
  return best;
}

/** What `seat`'s side can count on as a contract (partners: what the partner should add). */
function sideEstimate(m: Match, seat: number, own: number) {
  if (m.rules.variant !== "partners") return own;
  const pb = m.bids[partnerOf(seat)];
  // an average partner takes about three tricks; one who bid has shown more, one who passed less
  const help = pb === null ? 3 : pb === PASS ? 2.4 : Math.max(3, pb - 3.5);
  return own + help;
}

export function botBid(m: Match, seat: number, level: Level, rand: () => number): { b: number; why: BidWhy } {
  const bt = bestTrump(m, seat, level);
  const lo = Math.max(minBid(m.rules), m.high + 1);
  const forced = !canPass(m, seat);
  if (forced) return { b: minBid(m.rules), why: { kind: "forced", n: minBid(m.rules), trump: bt.suit } };
  // partners: don't bid over your partner, it only raises your own side's contract
  if (m.rules.variant === "partners" && m.bidder === partnerOf(seat) && level !== "easy") return { b: PASS, why: { kind: "partner", est: bt.est } };
  const side = sideEstimate(m, seat, bt.est);
  const limit = level === "easy" ? Math.round(side + rand() * 1.6 - 0.6) : Math.floor(side + (level === "hard" ? 0.2 : 0.3));
  // in this scoring a higher bid earns nothing more: bid just enough to win the auction
  if (lo <= Math.min(13, limit)) return { b: lo, why: { kind: "bid", n: lo, trump: bt.suit, winners: bt.winners } };
  return { b: PASS, why: { kind: "pass", est: bt.est } };
}

export function botTrump(m: Match, seat: number, level: Level): { suit: number; winners: Card[] } {
  const bt = bestTrump(m, seat, level === "easy" ? "medium" : level);
  return { suit: bt.suit, winners: bt.winners };
}

/* ------------------------------------------------------------------ */
/* Card play                                                           */
/* ------------------------------------------------------------------ */

export type PlayWhy =
  | "only" // just one card may be played
  | "leadMaster" // highest card left in its suit: it should win
  | "leadTrump" // pull the other trumps out
  | "leadLow" // lead a small card, keep the big ones
  | "partnerWins" // partner already winning: play low
  | "winCheap" // lowest card that takes the trick
  | "winHigh" // a strong card, so the players after you can't beat it
  | "mustRaise" // the rules make you go higher: the smallest that does
  | "trump" // out of the suit: trump it
  | "overTrump" // a higher trump than the one on the trick
  | "mustTrump" // out of the suit and the trick is lost, but trumping is compulsory
  | "cantWin" // can't win: get rid of your smallest
  | "discard"; // out of the suit and trumps: throw away junk

export type BotPlay = { c: Card; why: PlayWhy };

const low = (cs: Card[]) => cs.reduce((a, b) => (pow(b) < pow(a) ? b : a));
const high = (cs: Card[]) => cs.reduce((a, b) => (pow(b) > pow(a) ? b : a));
/** Is this seat on the side of the contract? */
const declares = (m: Pick<Match, "bidder" | "rules">, seat: number) =>
  m.bidder !== null && (seat === m.bidder || (m.rules.variant === "partners" && team(seat) === team(m.bidder)));
const mates = (m: Pick<Match, "rules">, a: number, b: number) => a === b || (m.rules.variant === "partners" && team(a) === team(b));

/** Smallest card, from the shortest side suit (to make a void for trumping), keeping trumps. */
function junk(cs: Card[], hand: Card[], trump: number | null) {
  const side = cs.filter((c) => suitOf(c) !== trump);
  const pool = side.length ? side : cs;
  const len = (c: Card) => hand.filter((x) => suitOf(x) === suitOf(c)).length;
  return pool.reduce((a, b) => {
    // never bare a King or Queen
    const guard = (c: Card) => (pow(c) >= 12 && len(c) === 2 ? 1 : 0);
    const ka = len(a) * 20 + pow(a) + guard(a) * 40;
    const kb = len(b) * 20 + pow(b) + guard(b) * 40;
    return kb < ka ? b : a;
  });
}

/** Trumps the other seats may still hold. */
function trumpsOut(m: Match, seat: number, k: Seen) {
  if (m.trump === null) return 0;
  let n = 13;
  for (const c of k.played) if (suitOf(c) === m.trump) n--;
  for (const c of m.hands[seat]) if (suitOf(c) === m.trump) n--;
  return n;
}

export function botPlay(m: Match, seat: number, level: Level, rand: () => number): BotPlay {
  const opts = legal(m, seat);
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.45) return { c: opts[Math.floor(rand() * opts.length)], why: "leadLow" };
  const hand = m.hands[seat];
  const trump = m.trump;
  const k = seen(m);
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  const opps = others.filter((o) => !mates(m, seat, o));
  const master = (c: Card) => (level === "easy" ? pow(c) === 14 : isMaster(c, hand, k));

  // ---- leading ----
  if (!m.trick.length) {
    const tOut = trumpsOut(m, seat, k);
    const oppTrumps = trump !== null && opps.some((o) => mayHold(k, o, trump));
    // the contract side draws trumps with its top ones
    if (declares(m, seat) && tOut > 0 && oppTrumps) {
      const tr = opts.filter((c) => suitOf(c) === trump);
      const top = tr.filter(master);
      if (top.length) return { c: high(top), why: "leadTrump" };
      // long trumps and the master gone: keep pulling with a small one
      if (tr.length >= 4 && hand.filter((c) => suitOf(c) === trump).length > tOut) return { c: low(tr), why: "leadTrump" };
    }
    // a sure winner in a side suit nobody on the other side can trump
    const ms = opts.filter(
      (c) => master(c) && suitOf(c) !== trump && !opps.some((o) => !mayHold(k, o, suitOf(c)) && trump !== null && mayHold(k, o, trump)),
    );
    if (ms.length) return { c: high(ms), why: "leadMaster" };
    // lead low: from a suit the other side still follows; short suits when we have trumps to ruff with later
    const side = opts.filter((c) => suitOf(c) !== trump);
    const pool = side.length ? side : opts;
    const myTrumps = trump === null ? 0 : hand.filter((c) => suitOf(c) === trump).length;
    const len = (c: Card) => hand.filter((x) => suitOf(x) === suitOf(c)).length;
    const score = (c: Card) => {
      const su = suitOf(c);
      let v = myTrumps >= 2 ? -len(c) : len(c);
      // someone on the other side would trump it
      if (opps.some((o) => !mayHold(k, o, su) && trump !== null && mayHold(k, o, trump))) v -= 8;
      // a partner who can trump it
      if (m.rules.variant === "partners" && !mayHold(k, partnerOf(seat), su) && trump !== null && mayHold(k, partnerOf(seat), trump)) v += 6;
      // don't lead away from a guarded King or Queen
      if (hand.some((x) => suitOf(x) === su && pow(x) >= 12 && !master(x))) v -= 3;
      return v - pow(c) / 20;
    };
    const pickFrom = pool.reduce((a, b) => (score(b) > score(a) ? b : a));
    const suit = suitOf(pickFrom);
    return { c: low(pool.filter((c) => suitOf(c) === suit)), why: "leadLow" };
  }

  // ---- following ----
  const led = suitOf(m.trick[0].c);
  const wi = winningIndex(m.trick, trump);
  const best = m.trick[wi];
  const winners = opts.filter((c) => beats(c, best.c, led, trump));
  const following = suitOf(opts[0]) === led;
  const last = m.trick.length === 3;
  const toPlay = others.slice(0, 3 - m.trick.length);
  const after = toPlay.filter((o) => !mates(m, seat, o));
  const partnerAfter = toPlay.some((o) => o !== seat && mates(m, seat, o));

  // can anyone still to play beat card c?
  const beatable = (c: Card) => {
    const su = suitOf(c);
    return after.some((o) => {
      if (mayHold(k, o, led)) {
        if (su !== led) return false;
        // they follow suit; do they still have something higher?
        for (let r = pow(c) + 1; r <= Math.min(14, k.ceil[o][led]); r++) {
          const id = led * 13 + (r === 14 ? 0 : r - 1);
          if (!k.played.has(id) && !hand.includes(id)) return true;
        }
        return false;
      }
      if (trump === null || !mayHold(k, o, trump)) return false;
      if (su !== trump) return true;
      for (let r = pow(c) + 1; r <= Math.min(14, k.ceil[o][trump]); r++) {
        const id = trump * 13 + (r === 14 ? 0 : r - 1);
        if (!k.played.has(id) && !hand.includes(id)) return true;
      }
      return false;
    });
  };

  if (mates(m, seat, best.s) && best.s !== seat) {
    // partner winning: stay under if the rules allow it and the trick looks safe
    const losers = opts.filter((c) => !beats(c, best.c, led, trump));
    if (losers.length && (last || !beatable(best.c))) return { c: following ? low(losers) : junk(losers, hand, trump), why: "partnerWins" };
  }
  if (winners.length) {
    const safe = winners.filter((c) => last || !beatable(c));
    if (safe.length) {
      const c = low(safe);
      if (!following) return { c, why: suitOf(best.c) === trump ? "overTrump" : "trump" };
      return { c, why: last ? "winCheap" : "winHigh" };
    }
    if (!following) {
      // trumping is compulsory anyway: the smallest that wins for now
      return { c: low(winners), why: suitOf(best.c) === trump ? "overTrump" : "trump" };
    }
    // following with no safe winner: a partner still to play may cover, otherwise go cheap
    if (partnerAfter || level === "easy") return { c: low(opts), why: winners.includes(low(opts)) ? "mustRaise" : "cantWin" };
    return { c: low(winners), why: "winCheap" };
  }
  if (following) return { c: low(opts), why: opts.length < hand.filter((c) => suitOf(c) === led).length ? "mustRaise" : "cantWin" };
  if (trump !== null && suitOf(opts[0]) === trump) return { c: low(opts), why: "mustTrump" };
  return { c: junk(opts, hand, trump), why: "discard" };
}

/** Seeded randomness for one decision, so a deal always plays out the same way (the Daily, replays). */
export function decisionRand(seed: number, m: Match, seat: number) {
  return mulberry32((seed ^ Math.imul(m.handNo * 977 + m.log.length * 131 + seat * 17 + 1, 2654435761)) >>> 0);
}

/** One bot decision for whoever is to act, at their level. */
export function botStep(m: Match, level: Level, rand: () => number, look = true): Match | null {
  const s = m.turn;
  if (m.phase === "bid") return bid(m, s, botBid(m, s, level, rand).b);
  if (m.phase === "trump") return chooseTrump(m, s, botTrump(m, s, level).suit);
  if (m.phase === "play") return play(m, s, (level === "hard" && look ? hardPlay(m, s, rand) : botPlay(m, s, level, rand)).c);
  return null;
}

/** Let the bots play a whole hand from here (seat → level); used for the Daily par and simulations. */
export function autoplay(m0: Match, levels: Level[], seed: number, look = true): Match {
  let m = m0;
  for (let guard = 0; guard < 120 && (m.phase === "bid" || m.phase === "trump" || m.phase === "play"); guard++) {
    const next = botStep(m, levels[m.turn], decisionRand(seed, m, m.turn), look);
    if (!next) break;
    m = next;
  }
  return m;
}

/* ------------------------------------------------------------------ */
/* Hard: deal the unseen cards out and play the hand to the end        */
/* ------------------------------------------------------------------ */

/** How good a finished hand is for `seat`: own points against the others' (partners: side against side). */
function valueFor(m: Match, seat: number, tricks: number[]) {
  const { pts } = handPoints(m.rules.variant, m.bidder!, m.high, tricks);
  if (m.rules.variant === "partners") return pts[team(seat)] - pts[1 - team(seat)];
  return pts[seat] - (pts.reduce((a, b) => a + b, 0) - pts[seat]) / 3;
}

/**
 * Hard's look-ahead: deal the unseen cards out at random many times (respecting what each seat has
 * shown it can't hold), play each candidate card to the end of the hand with a quick sensible policy
 * in every seat, and keep the card that does best on average.
 */
export function lookAhead(m: Match, seat: number, rand: () => number, samples = 28): Card | null {
  const opts = legal(m, seat);
  if (opts.length <= 1) return opts[0] ?? null;
  const k = seen(m);
  const total = new Map<Card, number>(opts.map((c) => [c, 0]));
  let worlds = 0;
  for (let n = 0; n < samples; n++) {
    const hands = sampleWorld(m, seat, k, rand);
    if (!hands) continue;
    worlds++;
    for (const c of opts) {
      const tricks = rollout(m, hands, seat, c, k.played);
      total.set(c, total.get(c)! + valueFor(m, seat, tricks));
    }
  }
  if (!worlds) return null;
  let best = opts[0];
  for (const c of opts) {
    const d = total.get(c)! - total.get(best)!;
    // ties: keep the smaller card
    if (d > 0.001 || (Math.abs(d) <= 0.001 && pow(c) < pow(best))) best = c;
  }
  return best;
}

/**
 * Play the hand out fast from `seat` putting down `first`, with a quick sensible policy in every
 * seat (mutable arrays, no copying). Returns the tricks each seat ends up with.
 */
function rollout(m: Pick<Match, "tricks" | "trick" | "broken" | "trump" | "bidder" | "rules">, hands0: Card[][], seat: number, first: Card | null, played: Set<Card>): number[] {
  const hands = hands0.map((h) => h.slice());
  const tricks = m.tricks.slice();
  const out = new Uint8Array(52);
  for (const c of played) out[c] = 1;
  const trump = m.trump;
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
    const opts = legalFor(hand, { trick, broken, trump });
    if (opts.length === 1) return opts[0];
    if (!trick.length) {
      if (declares(m, s) && broken) {
        const tops = opts.filter((c) => suitOf(c) === trump && isTop(c, hand));
        if (tops.length) return tops[0];
      }
      const tops = opts.filter((c) => suitOf(c) !== trump && isTop(c, hand));
      if (tops.length) return tops[0];
      const side = opts.filter((c) => suitOf(c) !== trump);
      return low(side.length ? side : opts);
    }
    const led = suitOf(trick[0].c);
    const best = trick[winningIndex(trick, trump)];
    const lastSeat = trick.length === 3;
    const following = suitOf(opts[0]) === led;
    if (best.s !== s && mates(m, s, best.s) && (lastSeat || isTop(best.c, hand))) {
      const losers = opts.filter((c) => !beats(c, best.c, led, trump));
      if (losers.length) return low(losers);
    }
    const winners = opts.filter((c) => beats(c, best.c, led, trump));
    if (winners.length) {
      if (!following || lastSeat) return low(winners);
      const sure = winners.filter((c) => isTop(c, hand));
      return sure.length ? low(sure) : low(opts);
    }
    if (following) return low(opts);
    const side = opts.filter((c) => suitOf(c) !== trump);
    return low(side.length ? side : opts);
  };
  for (;;) {
    if (card === null) card = pick(s);
    const h = hands[s];
    h.splice(h.indexOf(card), 1);
    out[card] = 1;
    if (suitOf(card) === trump) broken = true;
    trick.push({ s, c: card });
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump)].s;
      tricks[w]++;
      trick = [];
      s = w;
      if (!hands[s].length) return tricks;
    } else s = (s + 1) % 4;
    card = null;
  }
}

/** Deal the unseen cards to the other seats, matching their hand sizes and what they've shown. */
function sampleWorld(m: Pick<Match, "hands">, seat: number, k: Seen, rand: () => number): Card[][] | null {
  const mine = new Set(m.hands[seat]);
  const unseen: Card[] = [];
  for (let c = 0; c < 52; c++) if (!mine.has(c) && !k.played.has(c)) unseen.push(c);
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  for (let tries = 0; tries < 30; tries++) {
    const pool = shuffle(unseen, rand);
    const hands: Card[][] = m.hands.map((h, i) => (i === seat ? h.slice() : []));
    const room = others.map((s) => m.hands[s].length);
    let ok = true;
    const fits = (c: Card) => others.map((s, i) => (room[i] > 0 && pow(c) <= k.ceil[s][suitOf(c)] ? i : -1)).filter((i) => i >= 0);
    // place the most constrained cards first: those only one seat could hold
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

/** Hard's bid check: with `trump` as trumps and this seat leading, play the hand out against many deals. */
export function mcTricks(m: Match, seat: number, trump: number, n = 32): number {
  let h = 2166136261 ^ trump;
  for (const c of m.hands[seat]) h = Math.imul(h ^ c, 16777619);
  const rand = mulberry32(h >>> 0);
  const k: Seen = { played: new Set(), ceil: [0, 1, 2, 3].map(() => [14, 14, 14, 14]) };
  const sim = { tricks: [0, 0, 0, 0], trick: [] as Play[], broken: false, trump, bidder: seat, rules: m.rules };
  let sum = 0;
  let got = 0;
  for (let i = 0; i < n; i++) {
    const hands = sampleWorld(m, seat, k, rand);
    if (!hands) continue;
    const t = rollout(sim, hands, seat, null, k.played);
    sum += m.rules.variant === "partners" ? t[seat] + t[partnerOf(seat)] - 3.25 : t[seat];
    got++;
  }
  return got ? sum / got : 0;
}

/** Why a card is a good play here, in the words Teach me uses. */
export function explain(m: Match, seat: number, c: Card): PlayWhy {
  const opts = legal(m, seat);
  if (opts.length === 1) return "only";
  const hand = m.hands[seat];
  const k = seen(m);
  const trump = m.trump;
  if (!m.trick.length) {
    if (suitOf(c) === trump) return "leadTrump";
    return isMaster(c, hand, k) ? "leadMaster" : "leadLow";
  }
  const led = suitOf(m.trick[0].c);
  const best = m.trick[winningIndex(m.trick, trump)];
  const wins = beats(c, best.c, led, trump);
  const following = suitOf(c) === led;
  const raised = following && opts.length < hand.filter((x) => suitOf(x) === led).length;
  if (!wins) {
    if (best.s !== seat && mates(m, seat, best.s)) return "partnerWins";
    if (raised) return "mustRaise";
    if (!following && suitOf(c) === trump) return "mustTrump";
    return following ? "cantWin" : "discard";
  }
  if (!following) return suitOf(best.c) === trump ? "overTrump" : "trump";
  if (m.trick.length === 3) return raised && c === low(opts) ? "mustRaise" : "winCheap";
  if (isMaster(c, hand, k)) return "winHigh";
  return raised && c === low(opts) ? "mustRaise" : "winCheap";
}

/** Hard: the look-ahead's card, with the reason in plain words. Falls back to the rules of thumb. */
export function hardPlay(m: Match, seat: number, rand: () => number, samples = 28): BotPlay {
  const c = lookAhead(m, seat, rand, samples);
  if (c === null) return botPlay(m, seat, "hard", rand);
  return { c, why: explain(m, seat, c) };
}

/** Teach me: the bid (or pass) Hops would make in this seat, with the reason. */
export const suggestBid = (m: Match, seat: number) => botBid(m, seat, "hard", () => 0.5);
