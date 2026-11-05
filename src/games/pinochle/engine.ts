/**
 * Pinochle: partnership auction Pinochle with a single 48-card deck, the most played form in the US.
 * Pure rules + bots, shared by the browser and the online table plug-in
 * (tables/src/plugins/pinochle.ts), so both play by exactly the same rules.
 *
 * Seats go clockwise: 0 South (you), 1 West, 2 North (your partner), 3 East.
 * Team 0 = seats 0 and 2, team 1 = seats 1 and 3. The player left of the dealer bids first.
 *
 * Rules (the common US set):
 *  - The deck: two of each 9, J, Q, K, 10 and A in every suit (48 cards), 12 each. Cards rank
 *    A 10 K Q J 9; of two identical cards the one played first wins.
 *  - The auction: bids start at 250 and go up by at least 10. A player who passes is out of the
 *    auction. It ends when three players have passed. If the first three pass, the dealer must take
 *    it at 250.
 *  - The highest bidder names trumps. No cards are passed.
 *  - Meld: everyone shows their melds and they're scored for the team. Trump class: run (A 10 K Q J
 *    of trumps) 150, double run 1500, royal marriage (K Q of trumps) 40, dix (9 of trumps) 10 each.
 *    Arounds (one of the rank in every suit): Aces 100 (double 1000), Kings 80 (800), Queens 60
 *    (600), Jacks 40 (400). Pinochle (Q♠ J♦) 40, double pinochle 300. Marriage (K Q of another suit)
 *    20. A card can count in different classes, never twice in the same one; the King and Queen of a
 *    run aren't a royal marriage as well.
 *  - Tricks: the bidder leads the first one; the winner of a trick leads the next. Follow suit, and
 *    play higher than the card winning the trick if you can ("head the trick"). Out of the suit you
 *    must play a trump, a higher trump than any on the trick if you can. Trumps can be led any time.
 *  - Counters: every A, 10 and K taken is 10; the last trick is 10 more (250 in all).
 *  - A team keeps its meld only if it takes at least one trick. The bidding team needs meld +
 *    counters of at least the bid; if it falls short it loses the bid and scores nothing that hand.
 *    The other team always scores its meld (with a trick) and counters.
 *  - First team to the target (1500) wins. If both get there on the same hand, the bidding team
 *    wins when it made its bid.
 */
import { mulberry32, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
export { suitOf };
export const MIN_BID = 250;
export const BID_STEP = 10;
export const MAX_BID = 1500;
export const TARGET = 1500;
export const PASS = 0;
export const team = (seat: number) => seat % 2;
export const partnerOf = (seat: number) => (seat + 2) % 4;

/** Rank index in a suit (cards.ts: A 0, 9 8, 10 9, J 10, Q 11, K 12). */
const R_A = 0;
const R_9 = 8;
const R_10 = 9;
const R_J = 10;
const R_Q = 11;
const R_K = 12;
/** The six ranks in a Pinochle deck, low to high. */
export const RANKS_LOW_HIGH = [R_9, R_J, R_Q, R_K, R_10, R_A];
const POW: Record<number, number> = { [R_9]: 1, [R_J]: 2, [R_Q]: 3, [R_K]: 4, [R_10]: 5, [R_A]: 6 };
/** Card strength within its suit: 9 1, J 2, Q 3, K 4, 10 5, A 6. */
export const pow = (c: Card) => POW[c % 13] ?? 0;
/** The card without its copy: two identical cards share it. */
export const base = (c: Card) => c % 52;
/** A, 10 and K are worth 10 points each in tricks. */
export const isCounter = (c: Card) => pow(c) >= 4;
export const counterPts = (c: Card) => (pow(c) >= 4 ? 10 : 0);
const cardOf = (copy: number, suit: number, r: number) => copy * 52 + suit * 13 + r;

/** All 48 cards. */
export const DECK: Card[] = [0, 1].flatMap((copy) => [0, 1, 2, 3].flatMap((su) => RANKS_LOW_HIGH.map((r) => cardOf(copy, su, r))));

export type Level = "easy" | "medium" | "hard";
export type Rules = { target: number };

export type MeldKind = "run" | "royal" | "marriage" | "dix" | "aces" | "kings" | "queens" | "jacks" | "pinochle";
/** One meld: `n` is 2 for a double (double run, double aces, double pinochle) or the count of marriages / dix. */
export type Meld = { k: MeldKind; n: number; suit: number | null; pts: number; cards: Card[] };

export type Ev =
  | { t: "bid"; s: number; b: number }
  | { t: "trump"; s: number; suit: number }
  | { t: "play"; s: number; c: Card };
export type Play = { s: number; c: Card };

export type HandResult = {
  bidder: number;
  bid: number;
  trump: number;
  /** Meld shown by each team. */
  meld: [number, number];
  /** The team took at least one trick, so its meld counts. */
  kept: [boolean, boolean];
  /** Points from counters, the last trick included. */
  counters: [number, number];
  /** Team that took the last trick. */
  lastTrick: number;
  tricks: [number, number];
  made: boolean;
  pts: [number, number];
  score: [number, number];
};

export type Match = {
  rules: Rules;
  score: [number, number];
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
  /** Each seat's melds, once trumps are named (public: everyone shows them). */
  melds: Meld[][];
  /** Tricks taken per seat. */
  tricks: number[];
  /** Counter points taken per team so far (the last trick's 10 added at the end). */
  counters: [number, number];
  trick: Play[];
  turn: number;
  phase: "bid" | "trump" | "meld" | "play" | "between" | "over";
  /** The hand that just finished. */
  last: HandResult | null;
  history: HandResult[];
  winner: 0 | 1 | null;
};

/** Suit order in a hand: spades, hearts, clubs, diamonds (colours alternate); trumps first once named. */
const SUIT_ORDER = [0, 1, 3, 2];
export const sortHand = (h: Card[], trump: number | null = null) =>
  h
    .slice()
    .sort(
      (a, b) =>
        (suitOf(a) === trump ? -1 : 0) - (suitOf(b) === trump ? -1 : 0) ||
        SUIT_ORDER.indexOf(suitOf(a)) - SUIT_ORDER.indexOf(suitOf(b)) ||
        pow(a) - pow(b) ||
        a - b,
    );

export function deal(rand: () => number): Card[][] {
  const d = shuffle(DECK, rand);
  return [0, 1, 2, 3].map((k) => sortHand(d.slice(k * 12, k * 12 + 12)));
}

const freshHand = (dealer: number, hands: Card[][]) => ({
  dealer,
  hands,
  log: [] as Ev[],
  bids: [null, null, null, null] as (number | null)[],
  high: 0,
  bidder: null,
  trump: null,
  melds: [[], [], [], []] as Meld[][],
  tricks: [0, 0, 0, 0],
  counters: [0, 0] as [number, number],
  trick: [] as Play[],
  turn: (dealer + 1) % 4,
  phase: "bid" as const,
});

export function newMatch(rules: Rules, rand: () => number, dealer = 3, hands?: Card[][]): Match {
  return {
    rules,
    score: [0, 0],
    handNo: 1,
    ...freshHand(dealer, hands ?? deal(rand)),
    last: null,
    history: [],
    winner: null,
  };
}

/** The next hand: the deal passes to the left. */
export function nextHand(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  return { ...m, handNo: m.handNo + 1, ...freshHand((m.dealer + 1) % 4, deal(rand)) };
}

/* ------------------------------------------------------------------ */
/* Meld                                                                */
/* ------------------------------------------------------------------ */

const AROUND: [MeldKind, number, number, number][] = [
  // kind, rank, single, double
  ["aces", R_A, 100, 1000],
  ["kings", R_K, 80, 800],
  ["queens", R_Q, 60, 600],
  ["jacks", R_J, 40, 400],
];

/** Every meld in a hand with `trump` as trumps. */
export function findMelds(hand: Card[], trump: number): Meld[] {
  const ids = new Map<number, Card[]>();
  for (const c of hand) {
    const b = base(c);
    const l = ids.get(b);
    if (l) l.push(c);
    else ids.set(b, [c]);
  }
  const cnt = (su: number, r: number) => ids.get(su * 13 + r)?.length ?? 0;
  const take = (su: number, r: number, n: number) => (ids.get(su * 13 + r) ?? []).slice(0, n);
  const out: Meld[] = [];
  // trump class: runs, royal marriages outside the runs, dix
  const runs = Math.min(...[R_A, R_10, R_K, R_Q, R_J].map((r) => cnt(trump, r)));
  if (runs > 0)
    out.push({
      k: "run",
      n: runs,
      suit: trump,
      pts: runs === 2 ? 1500 : 150,
      cards: [R_A, R_10, R_K, R_Q, R_J].flatMap((r) => take(trump, r, runs)),
    });
  for (let su = 0; su < 4; su++) {
    const used = su === trump ? runs : 0;
    const pairs = Math.min(cnt(su, R_K), cnt(su, R_Q)) - used;
    if (pairs > 0) {
      const cards = [...(ids.get(su * 13 + R_K) ?? []).slice(used, used + pairs), ...(ids.get(su * 13 + R_Q) ?? []).slice(used, used + pairs)];
      out.push(su === trump ? { k: "royal", n: pairs, suit: su, pts: 40 * pairs, cards } : { k: "marriage", n: pairs, suit: su, pts: 20 * pairs, cards });
    }
  }
  const dix = cnt(trump, R_9);
  if (dix > 0) out.push({ k: "dix", n: dix, suit: trump, pts: 10 * dix, cards: take(trump, R_9, dix) });
  // arounds
  for (const [k, r, one, two] of AROUND) {
    const n = Math.min(cnt(0, r), cnt(1, r), cnt(2, r), cnt(3, r));
    if (n > 0) out.push({ k, n, suit: null, pts: n === 2 ? two : one, cards: [0, 1, 2, 3].flatMap((su) => take(su, r, n)) });
  }
  // pinochle: Q♠ and J♦
  const p = Math.min(cnt(0, R_Q), cnt(2, R_J));
  if (p > 0) out.push({ k: "pinochle", n: p, suit: null, pts: p === 2 ? 300 : 40, cards: [...take(0, R_Q, p), ...take(2, R_J, p)] });
  return out;
}

export const meldTotal = (ms: Meld[]) => ms.reduce((a, x) => a + x.pts, 0);
export const meldPoints = (hand: Card[], trump: number) => meldTotal(findMelds(hand, trump));
/** A team's meld, from the four seats' melds. */
export const teamMeld = (melds: Meld[][], t: number) => meldTotal(melds[t]) + meldTotal(melds[t + 2]);
/** The cards a seat shows for its melds, each once. */
export const meldCards = (ms: Meld[]) => sortHand([...new Set(ms.flatMap((x) => x.cards))]);

/* ------------------------------------------------------------------ */
/* The auction                                                         */
/* ------------------------------------------------------------------ */

/** The dealer can't pass when the other three have and nobody has bid. */
export function canPass(m: Pick<Match, "bids" | "high" | "dealer">, seat: number) {
  if (m.high > 0 || seat !== m.dealer) return true;
  return !m.bids.every((b, i) => i === seat || b === PASS);
}

/** The lowest bid allowed now. */
export const minNext = (high: number) => (high > 0 ? high + BID_STEP : MIN_BID);

/** Is `b` a bid that may be made over `high`? */
export const validBid = (b: number, high: number) => Number.isInteger(b) && b % BID_STEP === 0 && b >= minNext(high) && b <= MAX_BID;

/** Bid `b` points, or pass with 0. */
export function bid(m: Match, seat: number, b: number): Match | null {
  if (m.phase !== "bid" || m.turn !== seat || m.bids[seat] === PASS) return null;
  if (!Number.isInteger(b)) return null;
  if (b === PASS) {
    if (!canPass(m, seat)) return null;
  } else if (!validBid(b, m.high)) return null;
  const bids = m.bids.slice();
  bids[seat] = b;
  const high = b === PASS ? m.high : b;
  const bidder = b === PASS ? m.bidder : seat;
  const log: Ev[] = [...m.log, { t: "bid", s: seat, b }];
  const active = [0, 1, 2, 3].filter((i) => bids[i] !== PASS);
  if (high > 0 && (active.length === 1 || b === MAX_BID)) return { ...m, bids, high, bidder, log, phase: "trump", turn: bidder! };
  let next = (seat + 1) % 4;
  while (bids[next] === PASS) next = (next + 1) % 4;
  return { ...m, bids, high, bidder, log, turn: next };
}

/** The winning bidder names trumps; everyone's melds are laid down. */
export function chooseTrump(m: Match, seat: number, suit: number): Match | null {
  if (m.phase !== "trump" || m.bidder !== seat || !Number.isInteger(suit) || suit < 0 || suit > 3) return null;
  const melds = m.hands.map((h) => findMelds(h, suit));
  return { ...m, trump: suit, melds, phase: "meld", turn: seat, log: [...m.log, { t: "trump", s: seat, suit }], hands: m.hands.map((h) => sortHand(h, suit)) };
}

/** Everyone has seen the melds: the bidder leads the first trick. */
export function startPlay(m: Match): Match {
  if (m.phase !== "meld") return m;
  return { ...m, phase: "play", turn: m.bidder! };
}

/* ------------------------------------------------------------------ */
/* Tricks                                                              */
/* ------------------------------------------------------------------ */

/** Does card a (played later) beat card b, with `led` the suit led? Identical cards: the first wins. */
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

/** The cards a hand may play on this trick: follow suit and head it; trump (and over-trump) when out of the suit. */
export function legalFor(h: Card[], trick: Play[], trump: number | null): Card[] {
  if (!trick.length) return h.slice();
  const led = suitOf(trick[0].c);
  const win = trick[winningIndex(trick, trump)].c;
  const follow = h.filter((c) => suitOf(c) === led);
  if (follow.length) {
    // the trick has been trumped: just follow suit
    if (suitOf(win) !== led) return follow;
    const higher = follow.filter((c) => pow(c) > pow(win));
    return higher.length ? higher : follow;
  }
  const trumps = trump === null ? [] : h.filter((c) => suitOf(c) === trump);
  if (!trumps.length) return h.slice();
  if (suitOf(win) === trump) {
    const over = trumps.filter((c) => pow(c) > pow(win));
    return over.length ? over : trumps;
  }
  return trumps;
}

export const legal = (m: Pick<Match, "hands" | "trick" | "trump">, seat: number) => legalFor(m.hands[seat], m.trick, m.trump);

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || !legal(m, seat).includes(c)) return null;
  const hands = m.hands.map((h, i) => (i === seat ? h.filter((x) => x !== c) : h));
  const trick = [...m.trick, { s: seat, c }];
  const log: Ev[] = [...m.log, { t: "play", s: seat, c }];
  if (trick.length < 4) return { ...m, hands, trick, log, turn: (seat + 1) % 4 };
  const w = trick[winningIndex(trick, m.trump)].s;
  const tricks = m.tricks.slice();
  tricks[w]++;
  const counters = m.counters.slice() as [number, number];
  counters[team(w)] += trick.reduce((a, p) => a + counterPts(p.c), 0);
  const after: Match = { ...m, hands, trick: [], log, tricks, counters, turn: w };
  return hands[0].length ? after : settle(after, team(w));
}

/** Score a finished hand (or a played-out simulation): points per team. */
export function handPoints(
  bidder: number,
  bidN: number,
  meld: [number, number],
  counters: [number, number],
  tricks: [number, number],
): { pts: [number, number]; made: boolean; kept: [boolean, boolean] } {
  const kept: [boolean, boolean] = [tricks[0] > 0, tricks[1] > 0];
  const raw = [0, 1].map((t) => (kept[t] ? meld[t] : 0) + counters[t]);
  const bt = team(bidder);
  const made = raw[bt] >= bidN;
  const pts = [0, 1].map((t) => (t === bt && !made ? -bidN : raw[t])) as [number, number];
  return { pts, made, kept };
}

/** Who wins once a hand is scored: the target reached; both there, the bidding team if it made it. */
export function gameWinner(score: [number, number], target: number, bidTeam: number, made: boolean): 0 | 1 | null {
  const over = [score[0] >= target, score[1] >= target];
  if (over[0] && over[1]) {
    if (made) return bidTeam as 0 | 1;
    return (1 - bidTeam) as 0 | 1;
  }
  if (over[0]) return 0;
  if (over[1]) return 1;
  return null;
}

function settle(m: Match, lastTeam: number): Match {
  const bidder = m.bidder!;
  const counters = m.counters.slice() as [number, number];
  counters[lastTeam] += 10;
  const meld: [number, number] = [teamMeld(m.melds, 0), teamMeld(m.melds, 1)];
  const tricks: [number, number] = [m.tricks[0] + m.tricks[2], m.tricks[1] + m.tricks[3]];
  const { pts, made, kept } = handPoints(bidder, m.high, meld, counters, tricks);
  const score: [number, number] = [m.score[0] + pts[0], m.score[1] + pts[1]];
  const res: HandResult = { bidder, bid: m.high, trump: m.trump!, meld, kept, counters, lastTrick: lastTeam, tricks, made, pts, score };
  const winner = gameWinner(score, m.rules.target, team(bidder), made);
  return { ...m, counters, score, last: res, history: [...m.history, res], phase: winner === null ? "between" : "over", winner };
}

/* ------------------------------------------------------------------ */
/* What a player can know                                              */
/* ------------------------------------------------------------------ */

export type Seen = {
  /** Cards already played this hand. */
  played: Set<Card>;
  /**
   * ceil[seat][suit]: the strongest card of the suit that seat can still hold (0: none at all). Heading
   * the trick gives a lot away: following with a lower card means nothing higher is left.
   */
  ceil: number[][];
  /** Meld cards each seat showed and still holds. */
  shown: Card[][];
};

export function seen(m: Pick<Match, "log" | "trump" | "melds">): Seen {
  const played = new Set<Card>();
  const ceil = [0, 1, 2, 3].map(() => [6, 6, 6, 6]);
  const cap = (s: number, suit: number, v: number) => {
    if (v < ceil[s][suit]) ceil[s][suit] = v;
  };
  const trump = m.trump;
  let trick: Play[] = [];
  for (const e of m.log) {
    if (e.t !== "play") continue;
    const su = suitOf(e.c);
    if (trick.length) {
      const led = suitOf(trick[0].c);
      const win = trick[winningIndex(trick, trump)].c;
      if (su === led) {
        // must head when the trick isn't trumped: a lower card means nothing higher
        if (suitOf(win) === led && pow(e.c) <= pow(win)) cap(e.s, led, pow(win));
      } else {
        cap(e.s, led, 0);
        if (trump !== null && led !== trump) {
          if (su !== trump) cap(e.s, trump, 0);
          else if (suitOf(win) === trump && pow(e.c) <= pow(win)) cap(e.s, trump, pow(win));
        }
      }
    }
    played.add(e.c);
    trick.push({ s: e.s, c: e.c });
    if (trick.length === 4) trick = [];
  }
  const shown = m.melds.map((ms) => meldCards(ms).filter((c) => !played.has(c)));
  return { played, ceil, shown };
}

/** Is `c` the strongest card of its suit still out (nobody else can hold a stronger one)? */
export function isMaster(c: Card, hand: Card[], played: Set<Card>) {
  const su = suitOf(c);
  for (const r of RANKS_LOW_HIGH) {
    if (POW[r] <= pow(c)) continue;
    for (const copy of [0, 1]) {
      const id = cardOf(copy, su, r);
      if (!played.has(id) && !hand.includes(id)) return false;
    }
  }
  return true;
}

/** Could `seat` still hold a card of `suit`? */
const mayHold = (k: Seen, seat: number, suit: number) => k.ceil[seat][suit] > 0;

/* ------------------------------------------------------------------ */
/* Bidding                                                             */
/* ------------------------------------------------------------------ */

const bySuit = (h: Card[], s: number) => h.filter((c) => suitOf(c) === s);

/**
 * Rough count of the counter points the bidding side takes with `trump` as trumps (out of 250), from
 * the bidder's hand: trump length and strength, Aces, and short suits to trump in.
 */
export function trickEstimate(hand: Card[], trump: number): number {
  const tr = bySuit(hand, trump);
  const n = tr.length;
  const trA = tr.filter((c) => pow(c) === 6).length;
  const tr10 = tr.filter((c) => pow(c) === 5).length;
  // weights fitted to many played-out hands
  let v = 47 + n * 13.4 + trA * 12.5 + tr10 * 7.5 + Math.max(0, n - 5) * 2;
  for (let su = 0; su < 4; su++) {
    if (su === trump) continue;
    const cs = bySuit(hand, su);
    const aces = cs.filter((c) => pow(c) === 6).length;
    const tens = cs.filter((c) => pow(c) === 5).length;
    v += aces * 11.8 + tens * (aces ? 1.7 : 1.5);
    // a short suit lets small trumps take tricks
    if (cs.length === 0) v += 14;
  }
  return Math.max(60, Math.min(235, v));
}

/** What an unseen partner adds in meld, on average, from what their bidding showed. */
function partnerMeldGuess(m: Pick<Match, "bids">, seat: number) {
  const pb = m.bids[partnerOf(seat)];
  return pb === null ? 40 : pb === PASS ? 25 : 70;
}

export type BidWhy =
  | { kind: "bid"; n: number; trump: number; meld: number; tricks: number; limit: number }
  | { kind: "forced"; n: number; trump: number; meld: number }
  | { kind: "pass"; limit: number; meld: number; trump: number }
  | { kind: "partner"; limit: number };

/** The best trump suit for a hand: meld + expected counters with it. */
export function bestTrump(m: Match, seat: number, level: Level): { suit: number; meld: number; tricks: number; value: number } {
  const hand = m.hands[seat];
  let best = { suit: 0, meld: 0, tricks: 0, value: -1 };
  for (let su = 0; su < 4; su++) {
    if (!hand.some((c) => suitOf(c) === su)) continue;
    const meld = meldPoints(hand, su);
    let tricks = trickEstimate(hand, su);
    if (level === "hard") tricks = 0.4 * tricks + 0.6 * mcCounters(m, seat, su);
    // equal values: the longer suit makes the safer trump
    const value = meld + tricks + bySuit(hand, su).length * 0.5;
    if (value > best.value) best = { suit: su, meld, tricks: Math.round(tricks), value };
  }
  return best;
}

export function botBid(m: Match, seat: number, level: Level, rand: () => number): { b: number; why: BidWhy } {
  const bt = bestTrump(m, seat, level);
  const lo = minNext(m.high);
  if (!canPass(m, seat)) return { b: MIN_BID, why: { kind: "forced", n: MIN_BID, trump: bt.suit, meld: bt.meld } };
  const raw = bt.meld + bt.tricks + partnerMeldGuess(m, seat);
  const margin = level === "easy" ? rand() * 50 - 30 : level === "hard" ? 30 : 40;
  const limit = Math.floor((raw - margin) / BID_STEP) * BID_STEP;
  // partner holds the bid: only go over with real meld of your own to add
  if (m.bidder === partnerOf(seat) && level !== "easy" && (bt.meld < 60 || limit < lo + 20)) return { b: PASS, why: { kind: "partner", limit } };
  // a higher bid earns nothing more: bid just enough to win the auction
  if (lo <= Math.min(MAX_BID, limit)) return { b: lo, why: { kind: "bid", n: lo, trump: bt.suit, meld: bt.meld, tricks: bt.tricks, limit } };
  return { b: PASS, why: { kind: "pass", limit: Math.max(0, limit), meld: bt.meld, trump: bt.suit } };
}

export function botTrump(m: Match, seat: number, level: Level): { suit: number; meld: number } {
  const bt = bestTrump(m, seat, level === "easy" ? "medium" : level);
  return { suit: bt.suit, meld: bt.meld };
}

/* ------------------------------------------------------------------ */
/* Card play                                                           */
/* ------------------------------------------------------------------ */

export type PlayWhy =
  | "only" // just one card may be played
  | "leadAce" // highest card left in its suit: it should win
  | "leadTrump" // pull the other side's trumps
  | "leadVoid" // lead a suit the partner is out of, so they can trump it
  | "leadLow" // lead a small card, keep the big ones
  | "feed" // partner is winning: give them a counter
  | "partnerWins" // partner is winning, no counter to spare: play low
  | "mustHead" // the rules make you go higher: the smallest that does
  | "winCheap" // the smallest card that takes the trick
  | "winHigh" // a card nobody after you can beat
  | "trump" // out of the suit: trump it
  | "overTrump" // a higher trump than the one on the trick
  | "mustTrump" // out of the suit and the trick is lost, but trumping is compulsory
  | "save" // can't win: keep your counters, play one worth nothing
  | "discard"; // out of the suit and trumps: throw away junk

export type BotPlay = { c: Card; why: PlayWhy };

const low = (cs: Card[]) => cs.reduce((a, b) => (pow(b) < pow(a) ? b : a));
const high = (cs: Card[]) => cs.reduce((a, b) => (pow(b) > pow(a) ? b : a));
/** Smallest card worth nothing if there is one, else the smallest. */
const cheap = (cs: Card[], trump: number | null) => {
  const nonTrump = cs.filter((c) => suitOf(c) !== trump);
  const pool = nonTrump.length ? nonTrump : cs;
  const blanks = pool.filter((c) => !isCounter(c));
  return low(blanks.length ? blanks : pool);
};
/** The counter to give a partner who is winning: a King or 10 before an Ace (Aces win tricks of their own). */
const feedCard = (cs: Card[], hand: Card[], played: Set<Card>, trump: number | null) => {
  const counters = cs.filter((c) => isCounter(c) && !(suitOf(c) === trump && pow(c) === 6));
  if (!counters.length) return null;
  const nonMaster = counters.filter((c) => !isMaster(c, hand, played) || pow(c) < 6);
  const pool = nonMaster.length ? nonMaster : counters;
  // prefer side suits, then the lowest counter (K before 10 before A)
  return pool.reduce((a, b) => {
    const ka = (suitOf(a) === trump ? 10 : 0) + pow(a);
    const kb = (suitOf(b) === trump ? 10 : 0) + pow(b);
    return kb < ka ? b : a;
  });
};
const declares = (m: Pick<Match, "bidder">, seat: number) => m.bidder !== null && team(seat) === team(m.bidder);

/** Trumps the other seats may still hold. */
function trumpsOut(m: Match, seat: number, k: Seen) {
  if (m.trump === null) return 0;
  let n = 12;
  for (const c of k.played) if (suitOf(c) === m.trump) n--;
  for (const c of m.hands[seat]) if (suitOf(c) === m.trump) n--;
  return n;
}

/** Can anyone after `seat` in this trick (not the partner) still beat card `c`? */
function beatable(m: Match, seat: number, c: Card, k: Seen) {
  const trump = m.trump;
  const led = m.trick.length ? suitOf(m.trick[0].c) : suitOf(c);
  const hand = m.hands[seat];
  const toPlay = [1, 2, 3].map((d) => (seat + d) % 4).slice(0, 3 - m.trick.length);
  const opps = toPlay.filter((o) => team(o) !== team(seat));
  const higherOut = (su: number, above: number, o: number) => {
    for (const r of RANKS_LOW_HIGH) {
      if (POW[r] <= above || POW[r] > k.ceil[o][su]) continue;
      for (const copy of [0, 1]) {
        const id = cardOf(copy, su, r);
        if (!k.played.has(id) && !hand.includes(id)) return true;
      }
    }
    return false;
  };
  return opps.some((o) => {
    if (mayHold(k, o, led)) return suitOf(c) === led && higherOut(led, pow(c), o);
    if (trump === null || !mayHold(k, o, trump)) return false;
    if (suitOf(c) !== trump) return true;
    return higherOut(trump, pow(c), o);
  });
}

export function botPlay(m: Match, seat: number, level: Level, rand: () => number): BotPlay {
  const opts = legal(m, seat);
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.4) return { c: opts[Math.floor(rand() * opts.length)], why: "leadLow" };
  const hand = m.hands[seat];
  const trump = m.trump;
  const k = seen(m);
  const partner = partnerOf(seat);
  const opps = [(seat + 1) % 4, (seat + 3) % 4];
  const master = (c: Card) => (level === "easy" ? pow(c) === 6 : isMaster(c, hand, k.played));

  // ---- leading ----
  if (!m.trick.length) {
    const tOut = trumpsOut(m, seat, k);
    const oppTrumps = trump !== null && opps.some((o) => mayHold(k, o, trump));
    const myTrumps = trump === null ? [] : opts.filter((c) => suitOf(c) === trump);
    // the bidding side draws trumps with its top ones
    if (declares(m, seat) && tOut > 0 && oppTrumps && myTrumps.length) {
      const top = myTrumps.filter(master);
      if (top.length) return { c: high(top), why: "leadTrump" };
      if (myTrumps.length >= 5 && myTrumps.length * 2 > tOut) return { c: low(myTrumps), why: "leadTrump" };
    }
    // Aces (and other masters) in side suits the other side still follows
    const ms = opts.filter(
      (c) => suitOf(c) !== trump && master(c) && !opps.some((o) => !mayHold(k, o, suitOf(c)) && trump !== null && mayHold(k, o, trump)),
    );
    if (ms.length) return { c: high(ms), why: "leadAce" };
    // a suit the partner is out of, while they still have trumps
    if (trump !== null && level !== "easy") {
      const toVoid = opts.filter((c) => suitOf(c) !== trump && !mayHold(k, partner, suitOf(c)) && mayHold(k, partner, trump));
      if (toVoid.length) return { c: cheap(toVoid, trump), why: "leadVoid" };
    }
    // lead low: a card worth nothing from a suit the other side follows
    const side = opts.filter((c) => suitOf(c) !== trump);
    const pool = side.length ? side : opts;
    const len = (c: Card) => hand.filter((x) => suitOf(x) === suitOf(c)).length;
    const score = (c: Card) => {
      const su = suitOf(c);
      let v = -pow(c) * 2 + (isCounter(c) ? -8 : 0) + len(c) * 0.5;
      if (opps.some((o) => !mayHold(k, o, su) && trump !== null && mayHold(k, o, trump))) v -= 6;
      return v;
    };
    const pickC = pool.reduce((a, b) => (score(b) > score(a) ? b : a));
    return { c: pickC, why: suitOf(pickC) === trump ? "leadTrump" : "leadLow" };
  }

  // ---- following ----
  const led = suitOf(m.trick[0].c);
  const wi = winningIndex(m.trick, trump);
  const best = m.trick[wi];
  const winners = opts.filter((c) => beats(c, best.c, led, trump));
  const losers = opts.filter((c) => !beats(c, best.c, led, trump));
  const following = suitOf(opts[0]) === led;
  const last = m.trick.length === 3;
  const partnerAfter = !last && m.trick.length === 1;
  const onTable = m.trick.reduce((a, p) => a + counterPts(p.c), 0);

  // partner winning and safe: feed a counter
  if (best.s === partner) {
    const safe = last || !beatable(m, seat, best.c, k);
    if (losers.length && safe) {
      const f = feedCard(losers, hand, k.played, trump);
      if (f !== null) return { c: f, why: "feed" };
      return { c: cheap(losers, trump), why: "partnerWins" };
    }
    if (losers.length && level === "easy") return { c: cheap(losers, trump), why: "partnerWins" };
  }
  if (winners.length) {
    const safe = winners.filter((c) => last || !beatable(m, seat, c, k));
    if (safe.length) {
      // the cheapest safe winner, but a counter rather than a blank of the same use when it's last
      const counters = safe.filter(isCounter);
      const c = last && counters.length && suitOf(counters[0]) !== trump ? low(counters) : low(safe);
      if (!following) return { c, why: suitOf(best.c) === trump ? "overTrump" : "trump" };
      return { c, why: master(c) && !last ? "winHigh" : "winCheap" };
    }
    if (!following) return { c: low(winners), why: suitOf(best.c) === trump ? "overTrump" : "trump" };
    // following, no sure winner: the partner after may still take it
    if (!losers.length) return { c: low(winners), why: "mustHead" };
    if (partnerAfter || onTable === 0) return { c: cheap(losers, trump), why: "save" };
    return { c: low(winners), why: "winCheap" };
  }
  if (following) return { c: cheap(opts, trump), why: opts.length < bySuit(hand, led).length ? "mustHead" : "save" };
  if (trump !== null && suitOf(opts[0]) === trump) return { c: low(opts), why: "mustTrump" };
  return { c: cheap(opts, trump), why: "discard" };
}

/** Seeded randomness for one decision, so a deal always plays out the same way. */
export function decisionRand(seed: number, m: Match, seat: number) {
  return mulberry32((seed ^ Math.imul(m.handNo * 977 + m.log.length * 131 + seat * 17 + 1, 2654435761)) >>> 0);
}

/** One bot decision for whoever is to act, at their level. The meld phase moves on by itself. */
export function botStep(m: Match, level: Level, rand: () => number, look = true): Match | null {
  const s = m.turn;
  if (m.phase === "bid") return bid(m, s, botBid(m, s, level, rand).b);
  if (m.phase === "trump") return chooseTrump(m, s, botTrump(m, s, level).suit);
  if (m.phase === "meld") return startPlay(m);
  if (m.phase === "play") return play(m, s, (level === "hard" && look ? hardPlay(m, s, rand) : botPlay(m, s, level, rand)).c);
  return null;
}

/** Let the bots play a whole hand from here (seat → level); used for simulations and tests. */
export function autoplay(m0: Match, levels: Level[], seed: number, look = true): Match {
  let m = m0;
  for (let guard = 0; guard < 160 && (m.phase === "bid" || m.phase === "trump" || m.phase === "meld" || m.phase === "play"); guard++) {
    const next = botStep(m, levels[m.turn], decisionRand(seed, m, m.turn), look);
    if (!next) break;
    m = next;
  }
  return m;
}

/* ------------------------------------------------------------------ */
/* Hard: deal the unseen cards out and play the hand to the end        */
/* ------------------------------------------------------------------ */

type Sim = Pick<Match, "trick" | "trump" | "bidder" | "tricks" | "counters">;

/** How good a finished play-out is for `seat`'s team: its hand points against the other team's. */
function valueFor(m: Pick<Match, "bidder" | "high" | "melds">, seat: number, counters: [number, number], tricks: [number, number]) {
  const meld: [number, number] = [teamMeld(m.melds, 0), teamMeld(m.melds, 1)];
  const { pts } = handPoints(m.bidder!, m.high, meld, counters, tricks);
  return pts[team(seat)] - pts[1 - team(seat)];
}

/**
 * Hard's look-ahead: deal the unseen cards out at random many times (respecting the melds shown and
 * what each seat has given away), play each candidate card to the end of the hand with a quick
 * sensible policy in every seat, and keep the card that does best on average.
 */
export function lookAhead(m: Match, seat: number, rand: () => number, samples = 24): Card | null {
  const opts = legal(m, seat);
  if (opts.length <= 1) return opts[0] ?? null;
  // two identical cards play the same: try each once
  const distinct = opts.filter((c, i) => opts.findIndex((x) => base(x) === base(c)) === i);
  if (distinct.length === 1) return distinct[0];
  const k = seen(m);
  const total = new Map<Card, number>(distinct.map((c) => [c, 0]));
  let worlds = 0;
  for (let n = 0; n < samples; n++) {
    const hands = sampleWorld(m.hands, seat, k, rand);
    if (!hands) continue;
    worlds++;
    for (const c of distinct) {
      const r = rollout(m, hands, seat, c, k.played);
      total.set(c, total.get(c)! + valueFor(m, seat, r.counters, r.tricks));
    }
  }
  if (!worlds) return null;
  let best = distinct[0];
  for (const c of distinct) {
    const d = total.get(c)! - total.get(best)!;
    // ties: keep the smaller card, and a blank rather than a counter
    if (d > 0.001 || (Math.abs(d) <= 0.001 && pow(c) < pow(best))) best = c;
  }
  return best;
}

/**
 * Play the hand out fast from `seat` putting down `first`, with a quick sensible policy in every seat
 * (mutable arrays, no copying). Returns the counters (with the last trick) and tricks per team.
 */
function rollout(m: Sim, hands0: Card[][], seat: number, first: Card | null, played: Set<Card>): { counters: [number, number]; tricks: [number, number] } {
  const hands = hands0.map((h) => h.slice());
  const counters = m.counters.slice() as [number, number];
  const tricks: [number, number] = [m.tricks[0] + m.tricks[2], m.tricks[1] + m.tricks[3]];
  const out = new Uint8Array(104);
  for (const c of played) out[c] = 1;
  const trump = m.trump;
  let trick: Play[] = m.trick.slice();
  let s = seat;
  let card: Card | null = first;
  const isTop = (c: Card, h: Card[]) => {
    const su = suitOf(c);
    for (const r of RANKS_LOW_HIGH) {
      if (POW[r] <= pow(c)) continue;
      for (const copy of [0, 1]) {
        const id = cardOf(copy, su, r);
        if (!out[id] && !h.includes(id)) return false;
      }
    }
    return true;
  };
  const pick = (s: number): Card => {
    const hand = hands[s];
    const opts = legalFor(hand, trick, trump);
    if (opts.length === 1) return opts[0];
    if (!trick.length) {
      if (declares(m, s)) {
        const tops = opts.filter((c) => suitOf(c) === trump && isTop(c, hand));
        if (tops.length) return tops[0];
      }
      const tops = opts.filter((c) => suitOf(c) !== trump && isTop(c, hand));
      if (tops.length) return tops[0];
      return cheap(opts, trump);
    }
    const led = suitOf(trick[0].c);
    const best = trick[winningIndex(trick, trump)];
    const lastSeat = trick.length === 3;
    const losers = opts.filter((c) => !beats(c, best.c, led, trump));
    if (best.s === (s + 2) % 4 && losers.length && (lastSeat || isTop(best.c, hand))) {
      const f = losers.filter((c) => isCounter(c) && !(suitOf(c) === trump && pow(c) === 6));
      return f.length ? low(f) : low(losers);
    }
    const winners = opts.filter((c) => beats(c, best.c, led, trump));
    if (winners.length) {
      const following = suitOf(opts[0]) === led;
      if (!following || lastSeat) return low(winners);
      const sure = winners.filter((c) => isTop(c, hand));
      if (sure.length) return low(sure);
      return losers.length ? cheap(losers, trump) : low(winners);
    }
    return cheap(opts, trump);
  };
  for (;;) {
    if (card === null) card = pick(s);
    const h = hands[s];
    h.splice(h.indexOf(card), 1);
    out[card] = 1;
    trick.push({ s, c: card });
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump)].s;
      let p = 0;
      for (const x of trick) p += counterPts(x.c);
      counters[team(w)] += p;
      tricks[team(w)]++;
      trick = [];
      s = w;
      if (!hands[s].length) {
        counters[team(w)] += 10;
        return { counters, tricks };
      }
    } else s = (s + 1) % 4;
    card = null;
  }
}

/** Deal the unseen cards to the other seats: shown meld cards where they are, the rest matching what each seat has given away. */
function sampleWorld(hands0: Card[][], seat: number, k: Seen, rand: () => number): Card[][] | null {
  const mine = new Set(hands0[seat]);
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  const placed = new Set<Card>();
  for (const o of others) for (const c of k.shown[o]) placed.add(c);
  const unseen: Card[] = [];
  for (const c of DECK) if (!mine.has(c) && !k.played.has(c) && !placed.has(c)) unseen.push(c);
  for (let tries = 0; tries < 30; tries++) {
    const pool = shuffle(unseen, rand);
    const hands: Card[][] = hands0.map((h, i) => (i === seat ? h.slice() : k.shown[i].slice()));
    const room = others.map((s) => hands0[s].length - k.shown[s].length);
    let ok = room.every((r) => r >= 0);
    const fits = (c: Card) => others.map((s, i) => (room[i] > 0 && pow(c) <= k.ceil[s][suitOf(c)] ? i : -1)).filter((i) => i >= 0);
    // place the most constrained cards first: those only one seat could hold
    pool.sort((a, b) => fits(a).length - fits(b).length);
    for (const c of pool) {
      if (!ok) break;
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

/** Hard's bid check: with `trump` as trumps and this seat leading, play the hand out against many deals; the side's counters. */
export function mcCounters(m: Match, seat: number, trump: number, n = 24): number {
  let h = 2166136261 ^ trump;
  for (const c of m.hands[seat]) h = Math.imul(h ^ c, 16777619);
  const rand = mulberry32(h >>> 0);
  const k: Seen = { played: new Set(), ceil: [0, 1, 2, 3].map(() => [6, 6, 6, 6]), shown: [[], [], [], []] };
  const sim: Sim = { tricks: [0, 0, 0, 0], counters: [0, 0], trick: [], trump, bidder: seat };
  let sum = 0;
  let got = 0;
  for (let i = 0; i < n; i++) {
    const hands = sampleWorld(m.hands, seat, k, rand);
    if (!hands) continue;
    sum += rollout(sim, hands, seat, null, k.played).counters[team(seat)];
    got++;
  }
  return got ? sum / got : trickEstimate(m.hands[seat], trump);
}

/** Why a card is a good play here, in the words Teach me uses. */
export function explain(m: Match, seat: number, c: Card): PlayWhy {
  const opts = legal(m, seat);
  if (opts.length === 1 || opts.every((x) => base(x) === base(opts[0]))) return "only";
  const hand = m.hands[seat];
  const k = seen(m);
  const trump = m.trump;
  if (!m.trick.length) {
    if (suitOf(c) === trump) return "leadTrump";
    if (isMaster(c, hand, k.played)) return "leadAce";
    if (trump !== null && !mayHold(k, partnerOf(seat), suitOf(c)) && mayHold(k, partnerOf(seat), trump)) return "leadVoid";
    return "leadLow";
  }
  const led = suitOf(m.trick[0].c);
  const best = m.trick[winningIndex(m.trick, trump)];
  const wins = beats(c, best.c, led, trump);
  const following = suitOf(c) === led;
  const forced = following && opts.length < bySuit(hand, led).length;
  if (!wins) {
    if (best.s === partnerOf(seat)) return isCounter(c) ? "feed" : "partnerWins";
    if (!following && suitOf(c) === trump) return "mustTrump";
    return following ? "save" : "discard";
  }
  if (!following) return suitOf(best.c) === trump ? "overTrump" : "trump";
  if (forced && c === low(opts)) return "mustHead";
  if (m.trick.length === 3) return "winCheap";
  return isMaster(c, hand, k.played) ? "winHigh" : "winCheap";
}

/** Hard: the look-ahead's card, with the reason in plain words. Falls back to the rules of thumb. */
export function hardPlay(m: Match, seat: number, rand: () => number, samples = 24): BotPlay {
  const c = lookAhead(m, seat, rand, samples);
  if (c === null) return botPlay(m, seat, "hard", rand);
  return { c, why: explain(m, seat, c) };
}

/** Teach me: the bid (or pass) Hops would make in this seat, with the reason. */
export const suggestBid = (m: Match, seat: number) => botBid(m, seat, "hard", () => 0.5);
