/**
 * French Tarot (jeu de tarot), FFT rules, for 3, 4 or 5 players. Pure: shared by the page, the bots and the online table.
 *
 * Cards: suits 0 ♠ 1 ♥ 2 ♦ 3 ♣, id = suit × 14 + rank − 1 (rank 1–10, 11 Jack, 12 Knight, 13 Queen, 14 King) → 0–55; trumps 1–21 are
 * 56–76 (id = 55 + n); the Excuse is 77. Points are kept doubled (half points become whole): an oudler (1, 21, Excuse) or a King 9,
 * a Queen 7, a Knight 5, a Jack 3, any other card 1; the deck holds 182 (= 91).
 *
 * Play goes counter-clockwise, as in France: seat s + 1 is on s's right. The deal and every Hops decision come only from the seed and
 * what that seat can see (fair-play rule: Hops never reads hidden hands; Hard guesses them from the play so far).
 */

export const EXCUSE = 77;
export const PETIT = 56;
export const VINGT_ET_UN = 76;
export const isTrump = (c: number) => c >= 56 && c <= 76;
export const trumpN = (c: number) => c - 55;
export const suitOf = (c: number) => (c < 56 ? Math.floor(c / 14) : c === EXCUSE ? 5 : 4); // 4 = trump, 5 = Excuse
export const rankOf = (c: number) => (c < 56 ? (c % 14) + 1 : c === EXCUSE ? 0 : trumpN(c));
export const isOudler = (c: number) => c === PETIT || c === VINGT_ET_UN || c === EXCUSE;
export const isKing = (c: number) => c < 56 && rankOf(c) === 14;
export const kingOf = (suit: number) => suit * 14 + 13;
export const queenOf = (suit: number) => suit * 14 + 12;
/** Doubled points. */
export function pts2(c: number): number {
  if (isOudler(c)) return 9;
  if (c >= 56) return 1;
  const r = rankOf(c);
  return r === 14 ? 9 : r === 13 ? 7 : r === 12 ? 5 : r === 11 ? 3 : 1;
}

export type Level = "easy" | "medium" | "hard";
/** 0 none / pass, 1 Petite, 2 Garde, 3 Garde sans, 4 Garde contre. */
export const MULT = [0, 1, 2, 4, 6];
export const NEED = [56, 51, 41, 36];
/** Handful sizes (simple, double, triple) by number of players. */
export const HANDFUL: Record<number, [number, number, number]> = { 3: [13, 15, 18], 4: [10, 13, 15], 5: [8, 10, 13] };
export const HANDFUL_PTS = [0, 20, 30, 40];
export const HAND_SIZE: Record<number, number> = { 3: 24, 4: 18, 5: 15 };
export const DOG_SIZE: Record<number, number> = { 3: 6, 4: 6, 5: 3 };

export type Play = { s: number; c: number };
export type Trick = { cards: Play[]; w: number };
export type Phase = "bid" | "call" | "dog" | "play" | "done";
export type Handful = { s: number; k: number; cards: number[] };
export type Result = {
  made: boolean;
  /** attack's points, doubled */
  att2: number;
  oudlers: number;
  need: number;
  diff: number;
  mult: number;
  base: number;
  /** petit au bout, from the attack's side (+ / −) */
  pb: number;
  hand: number;
  slam: number;
  /** one unit, from the attack's side */
  unit: number;
  scores: number[];
  /** the seats playing for the contract */
  attack: number[];
};
export type Last = { kind: "bid" | "call" | "dog" | "play" | "trick" | "handful" | "redeal"; seat: number; card?: number; bid?: number; k?: number };
export interface Game {
  n: number;
  seed: number;
  dealer: number;
  hands: number[][];
  dog: number[];
  phase: Phase;
  /** -1 not yet spoken, 0 pass, 1–4 a contract */
  bids: number[];
  bidTurn: number;
  contract: number;
  taker: number;
  /** five players: the card the taker called (a King, or a Queen when they hold all four Kings), −1 otherwise */
  called: number;
  /** the seat holding the called card (−1 = in the dog or the taker's own: the taker plays alone) */
  partner: number;
  /** the called card has been played, so everyone knows the partner */
  revealed: boolean;
  /** the taker's discards (Petite, Garde), the dog itself (Garde sans) or nothing */
  ecart: number[];
  /** the dog was turned face up (Petite, Garde) */
  dogShown: boolean;
  turn: number;
  trick: Play[];
  tricks: Trick[];
  /** cards each seat has won */
  won: number[][];
  /** the Excuse: who played it, in which trick (index), and whether it went to the other side (played last) */
  excuse: { s: number; t: number } | null;
  handfuls: Handful[];
  /** seats that already played a card (a handful is shown with the first one) */
  played: boolean[];
  result: Result | null;
  seq: number;
  last: Last | null;
}

/* ---------------------------------------------------------------------------------------------------- dealing */

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffle = <T,>(a: T[], r: () => number) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Hand order on screen: trumps low to high, the Excuse, then ♠ ♥ ♣ ♦ (colours alternate), each high to low. */
const SUIT_ORDER = [0, 1, 3, 2];
export function sortHand(h: number[]): number[] {
  const key = (c: number) => (isTrump(c) ? c - 56 : c === EXCUSE ? 30 : 100 + SUIT_ORDER.indexOf(suitOf(c)) * 20 + (14 - rankOf(c)));
  return [...h].sort((a, b) => key(a) - key(b));
}

/** Petit sec: the 1 as your only trump (the Excuse doesn't count) cancels the deal. */
const petitSec = (h: number[]) => h.includes(PETIT) && h.filter(isTrump).length === 1;

/** A new deal. A petit sec deals again from the next seed. */
export function deal(n: number, seed: number, dealer: number): Game {
  let sd = seed >>> 0;
  for (let guard = 0; guard < 50; guard++) {
    const r = rng(sd);
    const deck = shuffle(Array.from({ length: 78 }, (_, i) => i), r);
    const hs = HAND_SIZE[n];
    const hands = Array.from({ length: n }, (_, i) => sortHand(deck.slice(i * hs, (i + 1) * hs)));
    const dog = deck.slice(n * hs);
    if (!hands.some(petitSec)) {
      const first = (dealer + 1) % n;
      return {
        n,
        seed: sd,
        dealer,
        hands,
        dog,
        phase: "bid",
        bids: new Array(n).fill(-1),
        bidTurn: first,
        contract: 0,
        taker: -1,
        called: -1,
        partner: -1,
        revealed: false,
        ecart: [],
        dogShown: false,
        turn: first,
        trick: [],
        tricks: [],
        won: Array.from({ length: n }, () => []),
        excuse: null,
        handfuls: [],
        played: new Array(n).fill(false),
        result: null,
        seq: 0,
        last: null,
      };
    }
    sd = (sd + 0x9e3779b9) >>> 0;
  }
  throw new Error("no deal");
}

/* ---------------------------------------------------------------------------------------------------- bidding */

export const bidMax = (g: Game) => Math.max(0, ...g.bids);
/** The contracts this seat may still say (always with pass). */
export function bidOptions(g: Game): number[] {
  const m = bidMax(g);
  return [1, 2, 3, 4].filter((b) => b > m);
}

/** Say a contract (1–4) or pass (0). After everyone has spoken once: the highest takes, or nobody did and the next dealer deals. */
export function bid(g: Game, seat: number, b: number): Game {
  if (g.phase !== "bid" || seat !== g.bidTurn || g.bids[seat] !== -1) return g;
  if (b !== 0 && (b < 1 || b > 4 || b <= bidMax(g))) return g;
  const bids = g.bids.slice();
  bids[seat] = b;
  const next: Game = { ...g, bids, seq: g.seq + 1, last: { kind: "bid", seat, bid: b } };
  if (bids.some((x) => x === -1)) return { ...next, bidTurn: (seat + 1) % g.n };
  const m = Math.max(...bids);
  if (m === 0) {
    const again = deal(g.n, (g.seed * 2654435761 + 1) >>> 0, (g.dealer + 1) % g.n);
    return { ...again, seq: g.seq + 1, last: { kind: "redeal", seat: g.dealer } };
  }
  const taker = bids.indexOf(m);
  const base = { ...next, contract: m, taker };
  if (g.n === 5) return { ...base, phase: "call", turn: taker };
  return afterCall(base);
}

/** Five players: the card the taker may call (Kings; Queens when they hold all four Kings). */
export function callOptions(g: Game): number[] {
  const h = g.hands[g.taker];
  const kings = [0, 1, 2, 3].map(kingOf);
  if (kings.every((k) => h.includes(k))) return [0, 1, 2, 3].map(queenOf);
  return kings;
}
export function callCard(g: Game, seat: number, card: number): Game {
  if (g.phase !== "call" || seat !== g.taker || !callOptions(g).includes(card)) return g;
  const holder = g.hands.findIndex((h) => h.includes(card));
  return afterCall({ ...g, called: card, partner: holder === g.taker ? -1 : holder, seq: g.seq + 1, last: { kind: "call", seat, card } });
}

function startPlay(g: Game): Game {
  const first = (g.dealer + 1) % g.n;
  return { ...g, phase: "play", turn: first };
}
function afterCall(g: Game): Game {
  if (g.contract <= 2) {
    // the dog is turned over for everyone, then goes into the taker's hand
    const hands = g.hands.slice();
    hands[g.taker] = sortHand([...hands[g.taker], ...g.dog]);
    // a called card found in the dog: the taker plays alone
    const partner = g.called >= 0 && g.dog.includes(g.called) ? -1 : g.partner;
    return { ...g, hands, partner, phase: "dog", dogShown: true, turn: g.taker };
  }
  if (g.contract === 3) return startPlay({ ...g, ecart: g.dog.slice(), partner: g.called >= 0 && g.dog.includes(g.called) ? -1 : g.partner });
  return startPlay({ ...g, partner: g.called >= 0 && g.dog.includes(g.called) ? -1 : g.partner });
}

/** May this card go to the taker's discards? Never Kings or oudlers; trumps only when nothing else is left. */
export function canDiscard(g: Game, hand: number[], c: number): boolean {
  if (isKing(c) || isOudler(c)) return false;
  if (!isTrump(c)) return true;
  const plain = hand.filter((x) => !isTrump(x) && !isKing(x) && x !== EXCUSE).length;
  return plain < DOG_SIZE[g.n];
}
export function discard(g: Game, seat: number, cards: number[]): Game {
  if (g.phase !== "dog" || seat !== g.taker) return g;
  const k = DOG_SIZE[g.n];
  const h = g.hands[seat];
  if (cards.length !== k || new Set(cards).size !== k || !cards.every((c) => h.includes(c) && canDiscard(g, h, c))) return g;
  const hands = g.hands.slice();
  hands[seat] = h.filter((c) => !cards.includes(c));
  return startPlay({ ...g, hands, ecart: cards.slice(), seq: g.seq + 1, last: { kind: "dog", seat } });
}

/* ---------------------------------------------------------------------------------------------------- play */

/** The suit the trick follows: the first card that isn't the Excuse (−1 = none yet). */
export function leadSuit(trick: Play[]): number {
  for (const p of trick) if (p.c !== EXCUSE) return suitOf(p.c);
  return -1;
}
const topTrump = (trick: Play[]) => Math.max(0, ...trick.filter((p) => isTrump(p.c)).map((p) => trumpN(p.c)));

/** Who takes the trick (by seat): the highest trump, else the highest card of the suit led. */
export function trickWinner(trick: Play[]): number {
  const ls = leadSuit(trick);
  let best: Play | null = null;
  let bv = -1;
  for (const p of trick) {
    if (p.c === EXCUSE) continue;
    const v = isTrump(p.c) ? 100 + trumpN(p.c) : suitOf(p.c) === ls ? rankOf(p.c) : -1;
    if (v > bv) {
      bv = v;
      best = p;
    }
  }
  return best ? best.s : trick[0].s;
}

export function legalFor(g: Game, hand: number[], trick: Play[]): number[] {
  if (!trick.length) {
    // five players: nobody leads the called suit in the first trick, except with the called card itself
    if (g.n === 5 && g.tricks.length === 0 && g.called >= 0 && g.called < 56) {
      const cs = suitOf(g.called);
      const ok = hand.filter((c) => suitOf(c) !== cs || c === g.called);
      if (ok.length) return ok;
    }
    return hand.slice();
  }
  const ls = leadSuit(trick);
  if (ls < 0) return hand.slice();
  const hasEx = hand.includes(EXCUSE);
  const withEx = (a: number[]) => (hasEx ? [...a, EXCUSE] : a);
  const trumps = hand.filter(isTrump);
  const over = (t: number[]) => {
    const h = topTrump(trick);
    const up = t.filter((c) => trumpN(c) > h);
    return up.length ? up : t;
  };
  if (ls === 4) return trumps.length ? withEx(over(trumps)) : hand.slice();
  const follow = hand.filter((c) => c < 56 && suitOf(c) === ls);
  if (follow.length) return withEx(follow);
  if (trumps.length) return withEx(over(trumps));
  return hand.slice();
}
export const legal = (g: Game): number[] => (g.phase === "play" ? legalFor(g, g.hands[g.turn], g.trick) : []);

/** The handful this seat could show now (before its first card), as its best level and the cards shown. */
export function handfulOf(g: Game, seat: number): { k: number; cards: number[] } | null {
  if (g.phase !== "play" || g.played[seat]) return null;
  const h = g.hands[seat];
  const tr = h.filter(isTrump);
  const ex = h.includes(EXCUSE);
  const sizes = HANDFUL[g.n];
  let k = 0;
  for (let i = 2; i >= 0; i--) if (tr.length + (ex ? 1 : 0) >= sizes[i]) {
    k = i + 1;
    break;
  }
  if (!k) return null;
  const need = sizes[k - 1];
  // shown trumps: the lowest first keeps the big ones a surprise? No: FFT shows exactly the number; the Excuse only if short
  const cards = tr.length >= need ? tr.slice(0, need) : [...tr, EXCUSE];
  return { k, cards };
}

/** Play a card; `show` = show the handful with it (first card only). */
export function playCard(g: Game, seat: number, c: number, show = false): Game {
  if (g.phase !== "play" || seat !== g.turn) return g;
  const hand = g.hands[seat];
  if (!legalFor(g, hand, g.trick).includes(c)) return g;
  let handfuls = g.handfuls;
  if (show) {
    const hf = handfulOf(g, seat);
    if (hf) handfuls = [...handfuls, { s: seat, ...hf }];
  }
  const hands = g.hands.slice();
  hands[seat] = hand.filter((x) => x !== c);
  const played = g.played.slice();
  played[seat] = true;
  const trick = [...g.trick, { s: seat, c }];
  const revealed = g.revealed || c === g.called;
  let next: Game = { ...g, hands, played, trick, handfuls, revealed, seq: g.seq + 1, last: { kind: "play", seat, card: c } };
  if (c === EXCUSE) next.excuse = { s: seat, t: g.tricks.length };
  if (trick.length < g.n) return { ...next, turn: (seat + 1) % g.n };
  // the trick is complete
  const w = trickWinner(trick);
  const won = next.won.map((x) => x.slice());
  for (const p of trick) {
    if (p.c === EXCUSE) continue;
    won[w].push(p.c);
  }
  if (next.excuse && next.excuse.t === g.tricks.length) won[next.excuse.s].push(EXCUSE);
  const tricks = [...g.tricks, { cards: trick, w }];
  next = { ...next, trick: [], tricks, won, turn: w, last: { kind: "trick", seat: w } };
  if (hands.every((h) => h.length === 0)) return finish(next);
  return next;
}

/** The seats on the taker's side (five players: with the partner, once there is one). */
export function attackers(g: Game): number[] {
  if (g.taker < 0) return [];
  return g.n === 5 && g.partner >= 0 && g.partner !== g.taker ? [g.taker, g.partner] : [g.taker];
}

function finish(g: Game): Game {
  const att = attackers(g);
  const isA = (s: number) => att.includes(s);
  const nT = g.tricks.length;
  const ex = g.excuse;
  // slam: one side took every trick; the Excuse played in the last trick by that side counts as theirs
  const exLast = !!ex && ex.t === nT - 1;
  const others = exLast ? g.tricks.slice(0, nT - 1) : g.tricks;
  const allA = others.every((t) => isA(t.w));
  const allD = others.every((t) => !isA(t.w));
  const slamSide = exLast ? (allA && isA(ex!.s) ? 1 : allD && !isA(ex!.s) ? -1 : 0) : allA ? 1 : allD ? -1 : 0;

  let att2 = 0;
  let oud = 0;
  for (let s = 0; s < g.n; s++) {
    if (!isA(s)) continue;
    for (const c of g.won[s]) {
      att2 += pts2(c);
      if (isOudler(c)) oud++;
    }
  }
  // the discards: the taker's (Petite, Garde, Garde sans = the dog); Garde contre: the dog goes to the defence
  if (g.contract <= 3) for (const c of g.ecart) {
    att2 += pts2(c);
    if (isOudler(c)) oud++;
  }
  // the Excuse: kept by its owner, who gives a half point for it; played in the last trick (no slam) it goes to the trick's winners
  if (ex) {
    const exSideA = isA(ex.s);
    const winA = isA(g.tricks[ex.t].w);
    if (exLast && !slamSide && exSideA !== winA) {
      att2 += exSideA ? -9 : 9;
      oud += exSideA ? -1 : 1;
    } else if (exSideA !== winA) att2 += exSideA ? -1 : 1;
  }
  const need = NEED[Math.max(0, Math.min(3, oud))];
  const diff2 = att2 - need * 2;
  const made = diff2 >= 0;
  const diff = Math.round(Math.abs(diff2) / 2);
  const mult = MULT[g.contract];
  const base = (25 + diff) * mult * (made ? 1 : -1);
  // petit au bout: the 1 in the last trick, taken by its side
  const lastT = g.tricks[nT - 1];
  let pb = 0;
  const petit = lastT.cards.find((p) => p.c === PETIT);
  if (petit && isA(petit.s) === isA(lastT.w)) pb = 10 * mult * (isA(petit.s) ? 1 : -1);
  const hand = g.handfuls.reduce((a, h) => a + HANDFUL_PTS[h.k], 0) * (made ? 1 : -1);
  const slam = slamSide * 200;
  const unit = base + pb + hand + slam;
  const scores = new Array(g.n).fill(-unit);
  if (g.n === 5) {
    if (att.length === 2) {
      scores[g.taker] = 2 * unit;
      scores[att[1]] = unit;
    } else scores[g.taker] = 4 * unit;
  } else scores[g.taker] = (g.n - 1) * unit;
  return {
    ...g,
    phase: "done",
    result: { made, att2, oudlers: Math.max(0, Math.min(3, oud)), need, diff, mult, base, pb, hand, slam, unit, scores, attack: att },
  };
}

/* ---------------------------------------------------------------------------------------------------- what a seat knows */

/** The cards a seat can't see (other hands, and the dog/discards it hasn't seen). */
export function unseenBy(g: Game, seat: number): number[] {
  const seen = new Set<number>(g.hands[seat]);
  for (const t of g.tricks) for (const p of t.cards) seen.add(p.c);
  for (const p of g.trick) seen.add(p.c);
  if (g.dogShown) for (const c of g.dog) seen.add(c);
  if (seat === g.taker) for (const c of g.ecart) seen.add(c);
  for (const h of g.handfuls) for (const c of h.cards) if (h.s !== seat) seen.add(c);
  const out: number[] = [];
  for (let c = 0; c < 78; c++) if (!seen.has(c)) out.push(c);
  return out;
}

/** What the play so far says about a seat's hand: suits it has none of, and the highest trump it can still hold. */
export function voidsOf(g: Game): { suits: boolean[][]; maxTrump: number[] } {
  const suits = Array.from({ length: g.n }, () => [false, false, false, false, false]);
  const maxTrump = new Array(g.n).fill(21);
  const look = (cards: Play[]) => {
    for (let i = 1; i < cards.length; i++) {
      const before = cards.slice(0, i);
      const ls = leadSuit(before);
      const p = cards[i];
      if (ls < 0 || p.c === EXCUSE) continue;
      const sp = suitOf(p.c);
      if (ls < 4 && sp !== ls) suits[p.s][ls] = true;
      if (sp !== 4 && (ls === 4 || sp !== ls)) suits[p.s][4] = true;
      if (sp === 4) {
        const h = topTrump(before);
        if (trumpN(p.c) < h) maxTrump[p.s] = Math.min(maxTrump[p.s], h);
      }
    }
  };
  for (const t of g.tricks) look(t.cards);
  look(g.trick);
  return { suits, maxTrump };
}

/** Is `b` known by `a` to play on a's side? */
export function friendOf(g: Game, a: number, b: number): boolean {
  if (a === b) return true;
  if (g.taker < 0) return false;
  if (g.n < 5) return a !== g.taker && b !== g.taker;
  if (g.revealed || a === g.partner) {
    const att = attackers(g);
    return att.includes(a) === att.includes(b);
  }
  // before the partner shows: the taker trusts nobody, a defender only knows the taker is not a friend
  return false;
}

/* ---------------------------------------------------------------------------------------------------- Hops */

/** How strong a hand is to take, in the usual club count. */
export function handStrength(h: number[], n: number): number {
  const tr = h.filter(isTrump);
  let s = 0;
  if (h.includes(VINGT_ET_UN)) s += 10;
  if (h.includes(EXCUSE)) s += 8;
  if (h.includes(PETIT)) s += tr.length >= 6 ? 7 : tr.length >= 4 ? 4 : 1;
  s += tr.length * 2;
  s += tr.filter((c) => trumpN(c) >= 16 && c !== VINGT_ET_UN).length * 2;
  for (let su = 0; su < 4; su++) {
    const cs = h.filter((c) => c < 56 && suitOf(c) === su);
    const r = cs.map(rankOf);
    if (r.includes(14)) s += r.includes(13) ? 10 : 6;
    else if (r.includes(13)) s += 3;
    if (r.includes(12)) s += 2;
    if (r.includes(11)) s += 1;
    if (cs.length >= 5) s += (cs.length - 4) * 2;
    if (cs.length === 0 && tr.length >= 5) s += 6;
    if (cs.length === 1 && tr.length >= 5) s += 3;
  }
  // with fewer players each hand is bigger: scale to the four-player count
  return Math.round((s * HAND_SIZE[4]) / HAND_SIZE[n]);
}
const BID_AT = { easy: [40, 52, 66, 80], medium: [37, 48, 62, 76], hard: [36, 47, 61, 75] };
export function botBid(g: Game, seat: number, level: Level, r: () => number = Math.random): number {
  const st = handStrength(g.hands[seat], g.n) + (level === "easy" ? Math.round((r() - 0.5) * 16) : 0);
  const at = BID_AT[level];
  let want = 0;
  for (let i = 0; i < 4; i++) if (st >= at[i]) want = i + 1;
  // Garde contre only with a hand that needs nothing from the dog
  return want > bidMax(g) ? want : 0;
}
/** Five players: call the King of the suit with the most points held, among the Kings not held (a held one is calling oneself). */
export function botCall(g: Game): number {
  const h = g.hands[g.taker];
  const opts = callOptions(g);
  const notHeld = opts.filter((c) => !h.includes(c));
  const pool = notHeld.length ? notHeld : opts;
  let best = pool[0];
  let bv = -1;
  for (const c of pool) {
    const su = suitOf(c);
    const v = h.filter((x) => x < 56 && suitOf(x) === su).reduce((a, x) => a + rankOf(x), 0);
    if (v > bv) {
      bv = v;
      best = c;
    }
  }
  return best;
}
/** The discards: empty the shortest suits (voids let you trump), low cards first; Queens and Knights only when needed. */
export function botDiscard(g: Game): number[] {
  const h = g.hands[g.taker];
  const k = DOG_SIZE[g.n];
  const ok = h.filter((c) => canDiscard(g, h, c));
  const len = (su: number) => h.filter((c) => c < 56 && suitOf(c) === su).length;
  const hasKing = (su: number) => h.includes(kingOf(su));
  const key = (c: number) => {
    if (isTrump(c)) return 1000 + trumpN(c);
    const su = suitOf(c);
    // short suits without their King first, then low ranks; keep a Queen with its King
    return len(su) * 30 + (hasKing(su) ? 200 : 0) + rankOf(c) * (rankOf(c) >= 11 ? 4 : 1);
  };
  return [...ok].sort((a, b) => key(a) - key(b)).slice(0, k);
}

/** Has every trump above `n` been played or does `seat` hold it? */
function masterTrump(g: Game, seat: number, n: number): boolean {
  const gone = new Set<number>();
  for (const t of g.tricks) for (const p of t.cards) gone.add(p.c);
  for (const p of g.trick) gone.add(p.c);
  for (let k = n + 1; k <= 21; k++) {
    const c = 55 + k;
    if (!gone.has(c) && !g.hands[seat].includes(c)) return false;
  }
  return true;
}
const cheapest = (cs: number[]) => [...cs].sort((a, b) => pts2(a) - pts2(b) || (isTrump(a) && isTrump(b) ? a - b : rankOf(a) - rankOf(b)))[0];
const richest = (cs: number[]) => [...cs].sort((a, b) => pts2(b) - pts2(a) || rankOf(b) - rankOf(a))[0];

export type Why = "lead" | "leadTrump" | "leadKing" | "win" | "overtrump" | "charge" | "duck" | "save" | "excuse" | "petit" | "only";

/** Hops' plain play (Normal), with the reason Teach me gives. */
export function heuristic(g: Game, seat: number): { c: number; why: Why } {
  const hand = g.hands[seat];
  const L = legalFor(g, hand, g.trick);
  if (L.length === 1) return { c: L[0], why: "only" };
  const left = hand.length;
  const noEx = L.filter((c) => c !== EXCUSE);
  // the Excuse: never in the last trick; use it on the next-to-last at the latest
  if (L.includes(EXCUSE) && left === 2) return { c: EXCUSE, why: "excuse" };
  const isAtt = seat === g.taker || (seat === g.partner && g.partner >= 0);
  const tr = hand.filter(isTrump);
  if (!g.trick.length) {
    const pool = noEx.length ? noEx : L;
    if (isAtt && tr.length >= Math.max(4, Math.ceil(left / 2))) {
      const t = pool.filter((c) => isTrump(c) && c !== PETIT);
      if (t.length) {
        const top = t[t.length - 1];
        return masterTrump(g, seat, trumpN(top)) ? { c: top, why: "leadTrump" } : { c: t[0], why: "leadTrump" };
      }
    }
    const kings = pool.filter(isKing);
    if (kings.length) return { c: kings[0], why: "leadKing" };
    // the longest plain suit, its lowest card
    const plain = pool.filter((c) => c < 56);
    if (plain.length) {
      const len = (su: number) => plain.filter((c) => suitOf(c) === su).length;
      const best = [...plain].sort((a, b) => len(suitOf(b)) - len(suitOf(a)) || rankOf(a) - rankOf(b))[0];
      return { c: best, why: "lead" };
    }
    const t = pool.filter((c) => c !== PETIT);
    return { c: t.length ? t[0] : pool[0], why: "lead" };
  }
  const w = trickWinner(g.trick);
  const friend = friendOf(g, seat, w);
  const lastToPlay = g.trick.length === g.n - 1;
  const wCard = g.trick.find((p) => p.s === w)!.c;
  const ls = leadSuit(g.trick);
  const beats = (c: number) => trickWinner([...g.trick, { s: seat, c }]) === seat;
  const sure = (c: number) => lastToPlay || (isTrump(c) && masterTrump(g, seat, trumpN(c))) || (!isTrump(c) && rankOf(c) === 14 && !g.trick.some((p) => isTrump(p.c)));
  const winSafe = friend && (lastToPlay || (isTrump(wCard) ? masterTrump(g, seat, trumpN(wCard)) : rankOf(wCard) === 14 && !g.trick.some((p) => isTrump(p.c)) && ls < 4));
  const plainFollow = noEx.filter((c) => c < 56 && suitOf(c) === ls);
  if (plainFollow.length) {
    if (winSafe) return { c: richest(plainFollow), why: "charge" };
    const winners = plainFollow.filter(beats);
    if (winners.length && !g.trick.some((p) => isTrump(p.c))) {
      const k = winners.filter((c) => rankOf(c) === 14);
      if (k.length) return { c: k[0], why: "win" };
      if (lastToPlay) return { c: cheapest(winners), why: "win" };
    }
    if (L.includes(EXCUSE) && pts2(cheapest(plainFollow)) >= 5) return { c: EXCUSE, why: "excuse" };
    return { c: cheapest(plainFollow), why: "duck" };
  }
  const trumps = noEx.filter(isTrump);
  if (trumps.length) {
    // the petit: play it when it is safe (a friend's master trump, or it wins as the last card)
    if (trumps.includes(PETIT) && ((winSafe && isTrump(wCard)) || (lastToPlay && beats(PETIT)) || (friend && trumps.length === 1))) return { c: PETIT, why: "petit" };
    const winners = trumps.filter(beats);
    const nonPetit = (cs: number[]) => {
      const x = cs.filter((c) => c !== PETIT);
      return x.length ? x : cs;
    };
    if (winSafe) return { c: nonPetit(trumps)[0], why: "duck" };
    if (winners.length) {
      const sureW = winners.filter(sure);
      if (lastToPlay) return { c: nonPetit(winners)[0], why: ls === 4 ? "overtrump" : "win" };
      if (sureW.length) return { c: nonPetit(sureW)[0], why: "win" };
      // not last: a mid trump, enough to make the next player pay
      const ws = nonPetit(winners);
      return { c: ws[Math.min(ws.length - 1, Math.floor(ws.length / 2))], why: ls === 4 ? "overtrump" : "win" };
    }
    return { c: nonPetit(trumps)[0], why: "duck" };
  }
  // nothing to follow and no trump: give points to a friend who wins, else throw the least
  const rest = noEx.length ? noEx : L;
  if (winSafe) {
    const nonK = rest.filter((c) => !isKing(c) || friend);
    return { c: richest(nonK.length ? nonK : rest), why: "charge" };
  }
  if (L.includes(EXCUSE) && pts2(cheapest(rest)) >= 5) return { c: EXCUSE, why: "excuse" };
  return { c: cheapest(rest), why: "duck" };
}

/** Deal the cards this seat can't see to the others, as the play so far allows (a guess, never a peek). */
function guessWorld(g: Game, seat: number, r: () => number): Game {
  const unseen = shuffle(unseenBy(g, seat), r);
  const { suits, maxTrump } = voidsOf(g);
  const need = g.hands.map((h, s) => (s === seat ? 0 : h.length));
  // hidden pile: the discards the seat didn't see (or the unseen dog)
  const pileSize = seat === g.taker ? 0 : g.contract <= 2 ? g.ecart.length : g.dog.length;
  const fits = (s: number, c: number) => {
    const su = suitOf(c);
    if (su === 5) return !suits[s][4] || true;
    if (su === 4) return !suits[s][4] && trumpN(c) <= maxTrump[s];
    return !suits[s][su];
  };
  const hands = g.hands.map((h, s) => (s === seat ? h.slice() : []));
  const pile: number[] = [];
  const pool = unseen.slice();
  // place the most constrained cards first: try seats in a random order, prefer those it fits
  for (const c of pool) {
    const seats = [];
    for (let s = 0; s < g.n; s++) if (s !== seat && hands[s].length < need[s] && fits(s, c)) seats.push(s);
    if (seats.length) hands[seats[Math.floor(r() * seats.length)]].push(c);
    else if (pile.length < pileSize) pile.push(c);
    else {
      const any = [];
      for (let s = 0; s < g.n; s++) if (s !== seat && hands[s].length < need[s]) any.push(s);
      if (any.length) hands[any[Math.floor(r() * any.length)]].push(c);
      else pile.push(c);
    }
  }
  const w: Game = { ...g, hands };
  if (seat !== g.taker && g.contract <= 2) w.ecart = pile.slice(0, g.ecart.length);
  // five players: in the guessed world the partner is whoever holds the called card
  if (g.n === 5 && g.called >= 0 && !g.revealed && seat !== g.partner) {
    const holder = hands.findIndex((h) => h.includes(g.called));
    w.partner = holder === g.taker ? -1 : holder;
  }
  return w;
}

/** Play the deal out with the plain policy and return the score unit from the attack's side. */
function rollout(g: Game): Game {
  let x = g;
  for (let guard = 0; guard < 200 && x.phase === "play"; guard++) x = playCard(x, x.turn, heuristic(x, x.turn).c);
  return x;
}

export function botPlay(g: Game, seat: number, level: Level, r: () => number = Math.random): { c: number; why: Why; show: boolean } {
  const L = legalFor(g, g.hands[seat], g.trick);
  const show = !g.played[seat] && !!handfulOf(g, seat) && (seat === g.taker || seat === g.partner || level === "easy");
  if (L.length === 1) return { c: L[0], why: "only", show };
  const h = heuristic(g, seat);
  if (level === "easy") return r() < 0.35 ? { c: L[Math.floor(r() * L.length)], why: "lead", show } : { ...h, show };
  if (level === "medium") return { ...h, show };
  // Hard: guess the hidden hands many times and play each card out
  const samples = g.hands[seat].length > 12 ? 10 : 18;
  const total = new Map<number, number>();
  for (const c of L) total.set(c, 0);
  const isAttOf = (w: Game) => attackers(w).includes(seat);
  for (let i = 0; i < samples; i++) {
    const w = guessWorld(g, seat, r);
    const mine = isAttOf(w) ? 1 : -1;
    for (const c of L) {
      const end = rollout(playCard(w, seat, c));
      if (!end.result) continue;
      total.set(c, total.get(c)! + mine * end.result.unit + (mine * (end.result.att2 - end.result.need * 2)) / 8);
    }
  }
  let best = h.c;
  let bv = total.get(h.c)! + 0.5 * samples; // a small lean to the plain choice breaks ties sensibly
  for (const [c, v] of total)
    if (v > bv) {
      bv = v;
      best = c;
    }
  return { c: best, why: best === h.c ? h.why : whyOf(g, seat, best), show };
}

/** A reason for a card Hard chose over the plain one. */
function whyOf(g: Game, seat: number, c: number): Why {
  if (c === EXCUSE) return "excuse";
  if (c === PETIT) return "petit";
  if (!g.trick.length) return isTrump(c) ? "leadTrump" : isKing(c) ? "leadKing" : "lead";
  const wins = trickWinner([...g.trick, { s: seat, c }]) === seat;
  if (wins) return isTrump(c) && leadSuit(g.trick) === 4 ? "overtrump" : "win";
  return friendOf(g, seat, trickWinner(g.trick)) && pts2(c) >= 5 ? "charge" : "duck";
}

/** One step for whoever must act (the table and the page use it for Hops' seats). */
export function botStep(g: Game, level: Level, r: () => number = Math.random): Game {
  if (g.phase === "bid") return bid(g, g.bidTurn, botBid(g, g.bidTurn, level, r));
  if (g.phase === "call") return callCard(g, g.taker, botCall(g));
  if (g.phase === "dog") return discard(g, g.taker, botDiscard(g));
  if (g.phase === "play") {
    const m = botPlay(g, g.turn, level, r);
    return playCard(g, g.turn, m.c, m.show);
  }
  return g;
}
/** Who has to act now (−1 = nobody). */
export function actor(g: Game): number {
  if (g.phase === "bid") return g.bidTurn;
  if (g.phase === "call" || g.phase === "dog") return g.taker;
  if (g.phase === "play") return g.turn;
  return -1;
}

/* ---------------------------------------------------------------------------------------------------- a match */

export type Match = { n: number; total: number; deal: number; dealer: number; scores: number[]; made: number; taken: number; best: number };
export const newMatch = (n: number, total: number, dealer: number): Match => ({ n, total, deal: 1, dealer, scores: new Array(n).fill(0), made: 0, taken: 0, best: 0 });
