/**
 * Cribbage for two: six cards each, two to the dealer's crib, the starter cut (His Heels), pegging to 31,
 * then the show (non-dealer, dealer, crib). First to 121 wins, at once, whenever the points come.
 * Cards are the shared ids (suit * 13 + rank - 1). The table server plays by these same rules
 * (tables/src/plugins/cribbage.ts), so keep this free of React and browser APIs.
 */
import { makeDeck, rankOf, shuffle, suitOf, type Card } from "../cards/cards";
import { CRIB_EV } from "./cribTable";

export type Seat = 0 | 1;
export type Level = "easy" | "medium" | "hard";
export type Score = [number, number];
export type Rand = () => number;

export const WIN = 121;
export const SKUNK = 91;
export const DOUBLE_SKUNK = 61;
export const other = (p: Seat): Seat => (p === 0 ? 1 : 0);
export const valueOf = (c: Card) => Math.min(10, rankOf(c));

/** One scoring combination in the show. */
export type ItemKind = "fifteen" | "pair" | "run" | "flush" | "nobs";
export type Item = { k: ItemKind; cards: Card[]; pts: number };
/** Points for one card in pegging. `n`: cards in the pair or run. */
export type PegKind = "fifteen" | "thirtyone" | "pair" | "run";
export type PegPts = { k: PegKind; n: number; pts: number };
/** One hand counted in the show. */
export type ShowCount = { p: Seat; crib: boolean; cards: Card[]; starter: Card; items: Item[]; total: number };
export type Play = { p: Seat; c: Card };

/** What happened, numbered, so a board can animate it in order (and the table server can send it). */
export type Ev =
  | { n: number; k: "deal"; dealer: Seat; no: number }
  | { n: number; k: "thrown"; p: Seat }
  | { n: number; k: "cut"; c: Card; heels: number; score: Score }
  | { n: number; k: "play"; p: Seat; c: Card; count: number; pegs: PegPts[]; pts: number; score: Score }
  | { n: number; k: "go"; p: Seat }
  | { n: number; k: "point"; p: Seat; last: boolean; score: Score }
  | { n: number; k: "reset" }
  | { n: number; k: "show"; show: ShowCount; score: Score }
  | { n: number; k: "win"; p: Seat };
/** An event before it gets its number (each kind keeps its own fields). */
type NewEv = Ev extends infer E ? (E extends unknown ? Omit<E, "n"> : never) : never;

export type Hand = {
  dealer: Seat;
  phase: "discard" | "peg" | "done";
  /** The six cards dealt, then the four kept (for the show). */
  hands: Card[][];
  /** The two cards each player put in the crib (null until they have). */
  thrown: (Card[] | null)[];
  crib: Card[];
  /** Chosen at the deal, seen only once `cut` (when both have thrown). */
  starter: Card;
  cut: boolean;
  /** Cards not pegged yet. */
  left: Card[][];
  count: number;
  /** Cards played since the count was last 0. */
  series: Play[];
  /** Earlier series of this hand. */
  old: Play[];
  turn: Seat;
  last: Seat | null;
  /** Who has said "Go" in this series. */
  goSaid: boolean[];
  shows: ShowCount[];
};

export type Game = {
  scores: Score;
  /** Where each back peg sits (the score before the last points). */
  backs: Score;
  dealNo: number;
  hand: Hand;
  over: boolean;
  winner: Seat | null;
  n: number;
  ev: Ev[];
};

const KEEP_EV = 40;

/* ------------------------------------------------------------------ */
/* Counting                                                             */
/* ------------------------------------------------------------------ */

/** Every scoring combination in a hand (four cards and the starter), in the order players count them. */
export function scoreCards(hand: Card[], starter: Card | null, crib: boolean): Item[] {
  const all = starter === null ? hand.slice() : [...hand, starter];
  const items: Item[] = [];
  const n = all.length;
  // fifteens: every set of cards adding up to 15, smaller sets first
  const fifteens: Card[][] = [];
  for (let m = 1; m < 1 << n; m++) {
    let sum = 0;
    const cs: Card[] = [];
    for (let i = 0; i < n; i++)
      if ((m >> i) & 1) {
        sum += valueOf(all[i]);
        cs.push(all[i]);
      }
    if (sum === 15) fifteens.push(cs);
  }
  fifteens.sort((a, b) => a.length - b.length);
  for (const cs of fifteens) items.push({ k: "fifteen", cards: cs, pts: 2 });
  // pairs: two of a kind 2, three of a kind 6, four of a kind 12
  const byRank = new Map<number, Card[]>();
  for (const c of all) byRank.set(rankOf(c), [...(byRank.get(rankOf(c)) ?? []), c]);
  for (const [, cs] of [...byRank.entries()].sort((a, b) => a[0] - b[0]))
    if (cs.length >= 2) items.push({ k: "pair", cards: cs, pts: cs.length * (cs.length - 1) });
  // runs: the longest stretch of ranks in a row, once for each way to pick one card of each rank
  const ranks = [...byRank.keys()].sort((a, b) => a - b);
  let i = 0;
  while (i < ranks.length) {
    let j = i;
    while (j + 1 < ranks.length && ranks[j + 1] === ranks[j] + 1) j++;
    const len = j - i + 1;
    if (len >= 3) {
      let combos: Card[][] = [[]];
      for (let k = i; k <= j; k++) {
        const cs = byRank.get(ranks[k])!;
        combos = combos.flatMap((pre) => cs.map((c) => [...pre, c]));
      }
      for (const cs of combos) items.push({ k: "run", cards: cs, pts: len });
    }
    i = j + 1;
  }
  // flush: four in the hand (not in the crib), five with the starter
  if (hand.length === 4) {
    const s = suitOf(hand[0]);
    if (hand.every((c) => suitOf(c) === s)) {
      if (starter !== null && suitOf(starter) === s) items.push({ k: "flush", cards: all, pts: 5 });
      else if (!crib) items.push({ k: "flush", cards: hand.slice(), pts: 4 });
    }
  }
  // His Nobs: the Jack of the starter's suit
  if (starter !== null)
    for (const c of hand) if (rankOf(c) === 11 && suitOf(c) === suitOf(starter)) items.push({ k: "nobs", cards: [c, starter], pts: 1 });
  return items;
}

export const total = (items: Item[]) => items.reduce((a, x) => a + x.pts, 0);

const hist = new Int8Array(16);
/** The same count as scoreCards, as a number only and fast (Hops counts thousands of hands to discard). */
export function quickScore(hand: Card[], starter: Card | null, crib: boolean): number {
  const n = hand.length + (starter === null ? 0 : 1);
  const v = [0, 0, 0, 0, 0];
  const r = [0, 0, 0, 0, 0];
  for (let i = 0; i < hand.length; i++) {
    r[i] = rankOf(hand[i]);
    v[i] = r[i] > 10 ? 10 : r[i];
  }
  if (starter !== null) {
    r[n - 1] = rankOf(starter);
    v[n - 1] = r[n - 1] > 10 ? 10 : r[n - 1];
  }
  let pts = 0;
  for (let m = 1; m < 1 << n; m++) {
    let s = 0;
    for (let i = 0; i < n; i++) if ((m >> i) & 1) s += v[i];
    if (s === 15) pts += 2;
  }
  hist.fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) if (r[i] === r[j]) pts += 2;
    hist[r[i]]++;
  }
  let i = 1;
  while (i <= 13) {
    if (!hist[i]) {
      i++;
      continue;
    }
    let j = i;
    let mult = 1;
    while (j <= 13 && hist[j]) mult *= hist[j++];
    if (j - i >= 3) pts += (j - i) * mult;
    i = j;
  }
  if (hand.length === 4) {
    const s = suitOf(hand[0]);
    if (suitOf(hand[1]) === s && suitOf(hand[2]) === s && suitOf(hand[3]) === s) {
      if (starter !== null && suitOf(starter) === s) pts += 5;
      else if (!crib) pts += 4;
    }
  }
  if (starter !== null) {
    const ss = suitOf(starter);
    for (const c of hand) if (rankOf(c) === 11 && suitOf(c) === ss) pts += 1;
  }
  return pts;
}

/** Points for laying `c` on the series (`seq`: the cards since the count was 0) at `count`. */
export function pegPoints(seq: Card[], c: Card, count: number): PegPts[] {
  return pegPointsRanks(
    seq.map((x) => rankOf(x)),
    rankOf(c),
    count,
  );
}
function pegPointsRanks(seq: number[], r: number, count: number): PegPts[] {
  const out: PegPts[] = [];
  const nc = count + (r > 10 ? 10 : r);
  if (nc === 15) out.push({ k: "fifteen", n: 0, pts: 2 });
  if (nc === 31) out.push({ k: "thirtyone", n: 0, pts: 2 });
  // pairs: the same rank as the cards just before
  let same = 1;
  for (let i = seq.length - 1; i >= 0 && seq[i] === r; i--) same++;
  if (same >= 2) out.push({ k: "pair", n: same, pts: same * (same - 1) });
  // runs: the last k cards (with this one) are k ranks in a row, in any order
  const all = [...seq, r];
  let best = 0;
  for (let k = all.length; k >= 3; k--) {
    const tail = all.slice(all.length - k);
    const lo = Math.min(...tail);
    const hi = Math.max(...tail);
    if (hi - lo === k - 1 && new Set(tail).size === k) {
      best = k;
      break;
    }
  }
  if (best) out.push({ k: "run", n: best, pts: best });
  return out;
}
/** The fast form for Hops' look-ahead: ranks only, points only. */
function pegPtsFast(seq: number[], r: number, count: number): number {
  let pts = 0;
  const nc = count + (r > 10 ? 10 : r);
  if (nc === 15 || nc === 31) pts += 2;
  let same = 1;
  for (let i = seq.length - 1; i >= 0 && seq[i] === r; i--) same++;
  if (same >= 2) pts += same * (same - 1);
  const len = seq.length + 1;
  if (len >= 3) {
    let lo = r;
    let hi = r;
    let mask = 1 << r;
    let dup = false;
    let best = 0;
    for (let k = 2; k <= len; k++) {
      const x = seq[len - k];
      if (mask & (1 << x)) dup = true;
      mask |= 1 << x;
      if (x < lo) lo = x;
      if (x > hi) hi = x;
      if (dup) break;
      if (k >= 3 && hi - lo === k - 1) best = k;
    }
    pts += best;
  }
  return pts;
}

/* ------------------------------------------------------------------ */
/* The game                                                             */
/* ------------------------------------------------------------------ */

function push(g: Game, e: NewEv): Game {
  const n = g.n + 1;
  return { ...g, n, ev: [...g.ev, { ...e, n } as Ev].slice(-KEEP_EV) };
}

/** Move `p`'s pegs on by `pts`; the game ends the moment someone reaches 121. */
function addPts(g: Game, p: Seat, pts: number): Game {
  if (pts <= 0 || g.over) return g;
  const scores = g.scores.slice() as Score;
  const backs = g.backs.slice() as Score;
  backs[p] = scores[p];
  scores[p] = Math.min(WIN, scores[p] + pts);
  const over = scores[p] >= WIN;
  return { ...g, scores, backs, over, winner: over ? p : g.winner };
}
function won(g: Game, p: Seat): Game {
  return g.over && g.winner === p ? push(g, { k: "win", p }) : g;
}

function dealHand(dealer: Seat, rand: Rand): Hand {
  const deck = shuffle(makeDeck(1), rand);
  const pone = other(dealer);
  const hands: Card[][] = [[], []];
  // one at a time, the non-dealer first
  for (let i = 0; i < 12; i++) hands[i % 2 === 0 ? pone : dealer].push(deck[i]);
  return {
    dealer,
    phase: "discard",
    hands: hands.map(sortHand),
    thrown: [null, null],
    crib: [],
    starter: deck[12 + Math.floor(rand() * 40)],
    cut: false,
    left: [[], []],
    count: 0,
    series: [],
    old: [],
    turn: pone,
    last: null,
    goSaid: [false, false],
    shows: [],
  };
}

/** A hand sorted by rank, then suit (how most people hold their cards). */
export const sortHand = (cs: Card[]) => cs.slice().sort((a, b) => rankOf(a) - rankOf(b) || suitOf(a) - suitOf(b));

export function newGame(rand: Rand, dealer: Seat): Game {
  const g: Game = { scores: [0, 0], backs: [0, 0], dealNo: 1, hand: dealHand(dealer, rand), over: false, winner: null, n: 0, ev: [] };
  return push(g, { k: "deal", dealer, no: 1 });
}

/** The next deal, after the show: the deal passes to the other player. */
export function nextHand(g: Game, rand: Rand): Game {
  if (g.over || g.hand.phase !== "done") return g;
  const dealer = other(g.hand.dealer);
  const ng = { ...g, dealNo: g.dealNo + 1, hand: dealHand(dealer, rand) };
  return push(ng, { k: "deal", dealer, no: ng.dealNo });
}

/** `p` puts two of their six cards in the crib. Null if that isn't allowed. */
export function discard(g: Game, p: Seat, cards: Card[]): Game | null {
  const h = g.hand;
  if (g.over || h.phase !== "discard" || h.thrown[p]) return null;
  if (!Array.isArray(cards) || cards.length !== 2 || cards[0] === cards[1]) return null;
  if (!cards.every((c) => h.hands[p].includes(c))) return null;
  const hands = h.hands.slice();
  hands[p] = h.hands[p].filter((c) => !cards.includes(c));
  const thrown = h.thrown.slice();
  thrown[p] = cards.slice();
  let ng: Game = push({ ...g, hand: { ...h, hands, thrown } }, { k: "thrown", p });
  if (thrown[0] && thrown[1]) ng = cut(ng);
  return ng;
}

/** Both have thrown: the crib is made, the starter turned (a Jack is His Heels: 2 for the dealer), pegging starts. */
function cut(g0: Game): Game {
  const h0 = g0.hand;
  const pone = other(h0.dealer);
  const h: Hand = {
    ...h0,
    crib: [...h0.thrown[pone]!, ...h0.thrown[h0.dealer]!],
    cut: true,
    phase: "peg",
    left: h0.hands.map((x) => x.slice()),
    turn: pone,
  };
  const heels = rankOf(h.starter) === 11 ? 2 : 0;
  let g = addPts({ ...g0, hand: h }, h.dealer, heels);
  g = push(g, { k: "cut", c: h.starter, heels, score: g.scores });
  g = won(g, h.dealer);
  if (g.over) return g;
  return settle(g);
}

export const canPlay = (h: Hand, p: Seat) => h.left[p].some((c) => h.count + valueOf(c) <= 31);
export function legalPlays(h: Hand, p: Seat): Card[] {
  if (h.phase !== "peg" || h.turn !== p) return [];
  return h.left[p].filter((c) => h.count + valueOf(c) <= 31);
}

/** `p` lays `c` in pegging. Null if it isn't their turn or the card would take the count past 31. */
export function playCard(g0: Game, p: Seat, c: Card): Game | null {
  const h0 = g0.hand;
  if (g0.over || h0.phase !== "peg" || h0.turn !== p) return null;
  if (!h0.left[p].includes(c) || h0.count + valueOf(c) > 31) return null;
  const pegs = pegPoints(
    h0.series.map((x) => x.c),
    c,
    h0.count,
  );
  const pts = pegs.reduce((a, x) => a + x.pts, 0);
  const left = h0.left.slice();
  left[p] = h0.left[p].filter((x) => x !== c);
  const count = h0.count + valueOf(c);
  let h: Hand = { ...h0, left, count, series: [...h0.series, { p, c }], last: p, turn: other(p) };
  let g = addPts({ ...g0, hand: h }, p, pts);
  g = push(g, { k: "play", p, c, count, pegs, pts, score: g.scores });
  g = won(g, p);
  if (g.over) return g;
  if (count === 31) {
    h = { ...g.hand, count: 0, old: [...g.hand.old, ...g.hand.series], series: [], goSaid: [false, false], last: null };
    g = push({ ...g, hand: h }, { k: "reset" });
  }
  return settle(g);
}

/**
 * After a play: whoever can't play says Go and the other plays on; when neither can, the last to play
 * pegs 1 and the count starts again; when every card is out, the last card pegs 1 and the show is counted.
 */
function settle(g0: Game): Game {
  let g = g0;
  for (let guard = 0; guard < 20 && !g.over; guard++) {
    const h = g.hand;
    if (!h.left[0].length && !h.left[1].length) {
      if (h.count > 0 && h.last !== null) {
        const p = h.last;
        g = addPts(g, p, 1);
        g = push(g, { k: "point", p, last: true, score: g.scores });
        g = won(g, p);
        if (g.over) return g;
      }
      const old = [...g.hand.old, ...g.hand.series];
      return show({ ...g, hand: { ...g.hand, old, series: [], count: 0 } });
    }
    const t = h.turn;
    if (canPlay(h, t)) return g;
    const o = other(t);
    if (h.left[t].length && !h.goSaid[t]) {
      const goSaid = h.goSaid.slice();
      goSaid[t] = true;
      g = push({ ...g, hand: { ...h, goSaid } }, { k: "go", p: t });
    }
    if (canPlay(g.hand, o)) {
      g = { ...g, hand: { ...g.hand, turn: o } };
      return g;
    }
    // neither can play: 1 for the go, and a fresh count
    const last = g.hand.last;
    if (g.hand.count > 0 && last !== null) {
      g = addPts(g, last, 1);
      g = push(g, { k: "point", p: last, last: false, score: g.scores });
      g = won(g, last);
      if (g.over) return g;
    }
    const hh = g.hand;
    g = push(
      {
        ...g,
        hand: { ...hh, count: 0, old: [...hh.old, ...hh.series], series: [], goSaid: [false, false], turn: last === null ? o : other(last), last: null },
      },
      { k: "reset" },
    );
  }
  return g;
}

/** The show: the non-dealer's hand, the dealer's hand, then the crib, each with the starter. */
function show(g0: Game): Game {
  let g = g0;
  const h = g.hand;
  const pone = other(h.dealer);
  const order: [Seat, Card[], boolean][] = [
    [pone, h.hands[pone], false],
    [h.dealer, h.hands[h.dealer], false],
    [h.dealer, h.crib, true],
  ];
  const shows: ShowCount[] = [];
  for (const [p, cards, crib] of order) {
    const items = scoreCards(cards, h.starter, crib);
    const sc: ShowCount = { p, crib, cards: sortHand(cards), starter: h.starter, items, total: total(items) };
    shows.push(sc);
    g = addPts(g, p, sc.total);
    g = push({ ...g, hand: { ...g.hand, shows: shows.slice() } }, { k: "show", show: sc, score: g.scores });
    g = won(g, p);
    if (g.over) break;
  }
  return { ...g, hand: { ...g.hand, phase: "done", shows } };
}

/** Skunked (under 91) = 2, double skunked (under 61) = 3, else 1: how big the win was. */
export function skunkOf(g: Game): 0 | 1 | 2 {
  if (!g.over || g.winner === null) return 0;
  const lo = g.scores[other(g.winner)];
  return lo < DOUBLE_SKUNK ? 2 : lo < SKUNK ? 1 : 0;
}

/* ------------------------------------------------------------------ */
/* Hops: discarding                                                     */
/* ------------------------------------------------------------------ */

export type DiscardOption = {
  keep: Card[];
  toss: Card[];
  /** Points in the four kept cards before the cut. */
  now: number;
  /** Average of the kept hand over every possible starter. */
  hand: number;
  /** What the two tossed cards are worth on average in a crib. */
  crib: number;
  /** hand ± crib: the crib counts for you when you deal, against you when you don't. */
  value: number;
};

/** Average crib value of two cards thrown together (worked out over many random cribs). */
export function cribValue(a: Card, b: Card): number {
  const x = rankOf(a);
  const y = rankOf(b);
  const lo = Math.min(x, y);
  const hi = Math.max(x, y);
  // the table lists rank pairs lo ≤ hi row by row: (1,1) (1,2) … (1,13) (2,2) …
  const idx = (lo - 1) * 13 - ((lo - 1) * (lo - 2)) / 2 + (hi - lo);
  return CRIB_EV[idx] + (suitOf(a) === suitOf(b) ? 0.05 : 0);
}

/** Every way to keep four of six cards, with what each is worth. */
export function discardOptions(six: Card[], dealer: boolean): DiscardOption[] {
  const out: DiscardOption[] = [];
  const unseen = makeDeck(1).filter((c) => !six.includes(c));
  for (let i = 0; i < six.length; i++)
    for (let j = i + 1; j < six.length; j++) {
      const toss = [six[i], six[j]];
      const keep = six.filter((_, k) => k !== i && k !== j);
      let sum = 0;
      for (const st of unseen) sum += quickScore(keep, st, false);
      // a Jack cut is His Heels for the dealer
      const hand = sum / unseen.length;
      const crib = cribValue(toss[0], toss[1]);
      out.push({ keep, toss, now: quickScore(keep, null, false), hand, crib, value: hand + (dealer ? crib : -crib) });
    }
  return out;
}

export function botDiscard(six: Card[], dealer: boolean, level: Level, rand: Rand): Card[] {
  const opts = discardOptions(six, dealer);
  let best = opts[0];
  let bestV = -Infinity;
  for (const o of opts) {
    let v: number;
    if (level === "hard") v = o.value;
    // Medium only half-minds the crib and slips now and then
    else if (level === "medium") v = o.hand + (dealer ? 0.5 : -0.5) * o.crib + (rand() - 0.5) * 1.6;
    // Easy keeps whatever scores right now and doesn't think about the cut or the crib
    else v = o.now + rand() * 4;
    if (v > bestV) {
      bestV = v;
      best = o;
    }
  }
  return best.toss;
}

/** Why a crib throw is good or bad, in a word, for "Teach me". */
export type CribNote = "mine15" | "minePair" | "mine5" | "mineRun" | "mine" | "theirsSafe" | "theirs5" | "theirs";
export type DiscardAdvice = { toss: Card[]; keep: Card[]; now: number; hand: number; note: CribNote };

export function adviseDiscard(six: Card[], dealer: boolean): DiscardAdvice {
  const opts = discardOptions(six, dealer);
  const best = opts.reduce((a, b) => (b.value > a.value ? b : a));
  const [a, b] = best.toss;
  const ra = rankOf(a);
  const rb = rankOf(b);
  let note: CribNote;
  if (dealer) {
    note =
      valueOf(a) + valueOf(b) === 15 ? "mine15" : ra === rb ? "minePair" : ra === 5 || rb === 5 ? "mine5" : Math.abs(ra - rb) <= 2 ? "mineRun" : "mine";
  } else {
    const risky = ra === 5 || rb === 5 || ra === rb || valueOf(a) + valueOf(b) === 15 || Math.abs(ra - rb) <= 1;
    note = ra === 5 || rb === 5 ? "theirs5" : risky ? "theirs" : "theirsSafe";
  }
  return { toss: best.toss, keep: best.keep, now: best.now, hand: best.hand, note };
}

/* ------------------------------------------------------------------ */
/* Hops: pegging                                                        */
/* ------------------------------------------------------------------ */

const val = (r: number) => (r > 10 ? 10 : r);

/**
 * The rest of pegging played out with both hands known (ranks only): the best points difference
 * player 0 can make (player 0 takes the most, player 1 the least).
 */
function search(hands: number[][], count: number, seq: number[], turn: 0 | 1, last: -1 | 0 | 1): number {
  const a = hands[0];
  const b = hands[1];
  if (!a.length && !b.length) return count > 0 && last >= 0 ? (last === 0 ? 1 : -1) : 0;
  const mine = hands[turn];
  const opts: number[] = [];
  for (const r of mine) if (count + val(r) <= 31 && !opts.includes(r)) opts.push(r);
  if (!opts.length) {
    const o = (1 - turn) as 0 | 1;
    if (hands[o].some((r) => count + val(r) <= 31)) return search(hands, count, seq, o, last);
    const pt = count > 0 && last >= 0 ? (last === 0 ? 1 : -1) : 0;
    return pt + search(hands, 0, [], last >= 0 ? ((1 - last) as 0 | 1) : o, -1);
  }
  let best = turn === 0 ? -Infinity : Infinity;
  for (const r of opts) {
    const pts = pegPtsFast(seq, r, count);
    const rest = mine.slice();
    rest.splice(rest.indexOf(r), 1);
    const next = turn === 0 ? [rest, b] : [a, rest];
    const nc = count + val(r);
    const v = (turn === 0 ? pts : -pts) + (nc === 31 ? search(next, 0, [], (1 - turn) as 0 | 1, -1) : search(next, nc, [...seq, r], (1 - turn) as 0 | 1, turn));
    if (turn === 0 ? v > best : v < best) best = v;
  }
  return best;
}

/** Cards `p` hasn't seen: not in their own hand or crib throw, not the starter, not played. */
function unseenFor(h: Hand, p: Seat): Card[] {
  const seen = new Set<Card>([...h.hands[p], ...(h.thrown[p] ?? []), ...h.old.map((x) => x.c), ...h.series.map((x) => x.c)]);
  if (h.cut) seen.add(h.starter);
  return makeDeck(1).filter((c) => !seen.has(c));
}

/**
 * How good each legal card is for `p`: the points it makes now plus the rest of pegging played out
 * against `samples` guesses at the other hand (drawn from the cards `p` hasn't seen).
 */
export function pegValues(h: Hand, p: Seat, samples: number, rand: Rand): Map<Card, number> {
  const legal = legalPlays(h, p);
  const out = new Map<Card, number>();
  if (!legal.length) return out;
  const o = other(p);
  const pool = unseenFor(h, p);
  const k = h.left[o].length;
  const seq = h.series.map((x) => rankOf(x.c));
  const myRanks = h.left[p].map((c) => rankOf(c));
  const byRank = new Map<number, number>();
  const ranks = [...new Set(legal.map((c) => rankOf(c)))];
  for (let s = 0; s < samples; s++) {
    // a random guess at what they still hold
    const bag = pool.slice();
    const theirs: number[] = [];
    for (let i = 0; i < k && bag.length; i++) {
      const j = Math.floor(rand() * bag.length);
      theirs.push(rankOf(bag[j]));
      bag[j] = bag[bag.length - 1];
      bag.pop();
    }
    for (const r of ranks) {
      const pts = pegPtsFast(seq, r, h.count);
      const rest = myRanks.slice();
      rest.splice(rest.indexOf(r), 1);
      const nc = h.count + val(r);
      // the search is from player 0's side: p is player 0 here
      const v = pts + (nc === 31 ? search([rest, theirs], 0, [], 1, -1) : search([rest, theirs], nc, [...seq, r], 1, 0));
      byRank.set(r, (byRank.get(r) ?? 0) + v);
    }
  }
  for (const c of legal) out.set(c, (byRank.get(rankOf(c)) ?? 0) / samples);
  return out;
}

/** Average points the other player can make straight back after a card takes the count to `nc`. */
function replyRisk(h: Hand, p: Seat, c: Card): number {
  const pool = unseenFor(h, p);
  const nc = h.count + valueOf(c);
  if (nc === 31) return 0;
  const seq = [...h.series.map((x) => rankOf(x.c)), rankOf(c)];
  let sum = 0;
  for (const x of pool) if (nc + valueOf(x) <= 31) sum += pegPtsFast(seq, rankOf(x), nc);
  // they hold several cards: roughly the chance one of them is that card
  return (sum / Math.max(1, pool.length)) * Math.min(4, h.left[other(p)].length);
}

export function botPeg(h: Hand, p: Seat, level: Level, rand: Rand): Card {
  const legal = legalPlays(h, p);
  if (legal.length <= 1) return legal[0];
  const now = (c: Card) =>
    pegPoints(
      h.series.map((x) => x.c),
      c,
      h.count,
    ).reduce((a, x) => a + x.pts, 0);
  if (level === "easy") {
    // takes points it sees half the time, otherwise any card
    const scoring = legal.filter((c) => now(c) > 0);
    if (scoring.length && rand() < 0.5) return scoring[Math.floor(rand() * scoring.length)];
    return legal[Math.floor(rand() * legal.length)];
  }
  if (level === "medium") {
    let best = legal[0];
    let bestV = -Infinity;
    for (const c of legal) {
      // points now, minus what that hands the other player, keeping a low card for later
      const v = now(c) - 0.8 * replyRisk(h, p, c) + valueOf(c) * 0.03 + (rand() - 0.5) * 0.3;
      if (v > bestV) {
        bestV = v;
        best = c;
      }
    }
    return best;
  }
  const vals = pegValues(h, p, 36, rand);
  return bestOf(legal, vals);
}

function bestOf(legal: Card[], vals: Map<Card, number>): Card {
  let best = legal[0];
  for (const c of legal) {
    const d = (vals.get(c) ?? 0) - (vals.get(best) ?? 0);
    // on a near tie, keep the higher card back less: lay the higher card (low cards are handy late)
    if (d > 0.01 || (Math.abs(d) <= 0.01 && valueOf(c) > valueOf(best))) best = c;
  }
  return best;
}

export type PegWhy =
  | "only"
  | "thirtyone"
  | "fifteen"
  | "pair"
  | "pairRoyal"
  | "double"
  | "run"
  | "leadLow"
  | "leadPair"
  | "lead"
  | "avoid"
  | "squeeze"
  | "safe";
export type PegAdvice = { card: Card; why: PegWhy; run: number; count: number };

/** "Teach me" in pegging: the best card (Hops looks ahead a long way) and the plain reason for it. */
export function advisePeg(h: Hand, p: Seat, rand: Rand): PegAdvice | null {
  const legal = legalPlays(h, p);
  if (!legal.length) return null;
  const vals = pegValues(h, p, 80, rand);
  const card = legal.length === 1 ? legal[0] : bestOf(legal, vals);
  const pegs = pegPoints(
    h.series.map((x) => x.c),
    card,
    h.count,
  );
  const count = h.count + valueOf(card);
  const has = (k: PegKind) => pegs.find((x) => x.k === k);
  const pair = has("pair");
  const run = has("run");
  let why: PegWhy;
  if (legal.length === 1) why = "only";
  else if (has("thirtyone")) why = "thirtyone";
  else if (pair && pair.n === 4) why = "double";
  else if (pair && pair.n === 3) why = "pairRoyal";
  else if (run) why = "run";
  else if (has("fifteen")) why = "fifteen";
  else if (pair) why = "pair";
  else if (h.count === 0) {
    const r = rankOf(card);
    why = valueOf(card) <= 4 ? "leadLow" : h.left[p].filter((c) => rankOf(c) === r).length >= 2 ? "leadPair" : "lead";
  } else if (legal.some((c) => [5, 21].includes(h.count + valueOf(c))) && count !== 5 && count !== 21) why = "avoid";
  else if (count >= 25) why = "squeeze";
  else why = "safe";
  return { card, why, run: run?.n ?? 0, count };
}

/* ------------------------------------------------------------------ */
/* What one player may see                                              */
/* ------------------------------------------------------------------ */

/** The game as `me` may see it: the other hand stays hidden until it's played or counted. */
export function viewOf(g: Game, me: Seat) {
  const o = other(me);
  const h = g.hand;
  return {
    me,
    dealer: h.dealer,
    dealNo: g.dealNo,
    phase: h.phase,
    hand: h.hands[me],
    left: h.left[me],
    thrown: h.thrown[me],
    oppHeld: h.hands[o].length,
    oppLeft: h.left[o].length,
    oppThrown: !!h.thrown[o],
    starter: h.cut ? h.starter : null,
    count: h.count,
    series: h.series,
    old: h.old,
    turn: h.turn,
    legal: legalPlays(h, me),
    // the show reveals the hands as they're counted
    shows: h.shows,
    scores: g.scores,
    backs: g.backs,
    over: g.over,
    winner: g.winner,
    n: g.n,
    ev: g.ev,
  };
}
export type View = ReturnType<typeof viewOf>;
