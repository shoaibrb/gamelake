import { mulberry32, shuffle } from "../cards/cards";

/**
 * Scala 40 for 2–4 players: two decks and four jokers (108 cards), 13 cards each, one card turned up to start
 * the discard pile. Be first to get rid of every card.
 *
 *  - A turn: draw the top of the stock, or take the top of the discard pile; lay down melds; discard one card.
 *  - Melds: a set (3–4 cards of one rank, every suit different) or a run (3+ cards of one suit in a row; the Ace is
 *    low before the 2 or high after the King, never both: Q-K-A is fine, K-A-2 is not). A joker stands in for any
 *    card (one joker per meld). 2s are ordinary cards.
 *  - Opening: your first lay-down must be worth at least 40 points in one go (Ace 11, or 1 low in A-2-3; 2–9 face
 *    value; 10 J Q K 10; a joker counts as the card it replaces). After that you may add to any meld on the table,
 *    yours or anyone's, and lay down new melds of any value.
 *  - The top discard can be taken only if you can use it at once: to open (the lay-down with it must reach 40) or,
 *    once opened, in a meld or added to one.
 *  - A joker on the table can be swapped for the natural card it stands for; you take the joker.
 *  - Going out: when your hand is empty (after a meld or your last discard) the hand ends.
 *  - Score: everyone else counts the cards left in hand (Ace 11, face cards and 10 are 10, joker 25); a player who never
 *    opened gets 100. Totals add up; at 101 or more you are out. The last player standing wins.
 *
 * A card is a number: 0–103 are the two decks (id % 52 → suit * 13 + rank - 1; suits 0 spades, 1 hearts,
 * 2 diamonds, 3 clubs) and 104–107 are the jokers.
 */
export type Card = number;

export const JOKER_FIRST = 104;
export const DECK_SIZE = 108;
export const HAND = 13;
export const OPEN_POINTS = 40;
export const OUT_AT = 101;
export const NEVER_OPENED = 100;
/** A hand nobody can win (no one can open, the pile just goes round) ends after this many turns, counted as no one going out. */
export const MAX_TURNS = 240;

export const isJoker = (c: Card) => c >= JOKER_FIRST;
export const rankOf = (c: Card) => (isJoker(c) ? 0 : (c % 13) + 1);
export const suitOf = (c: Card) => (isJoker(c) ? -1 : Math.floor((c % 52) / 13));
export const isRedCard = (c: Card) => suitOf(c) === 1 || suitOf(c) === 2;

/** What a card left in hand costs. */
export function handPts(c: Card): number {
  if (isJoker(c)) return 25;
  const r = rankOf(c);
  return r === 1 ? 11 : r >= 10 ? 10 : r;
}

/** Points of a rank placed in a meld: rank 1 is a low Ace (1) in a run, 14 is a high Ace (11). */
function placed(rank: number, inRun: boolean): number {
  if (rank === 14) return 11;
  if (rank === 1) return inRun ? 1 : 11;
  return rank >= 10 ? 10 : rank;
}

export type Meld = {
  kind: "run" | "set";
  /** Run: its suit. Set: -1. */
  suit: number;
  /** Set: its rank. Run: 0. */
  rank: number;
  /** Run: the rank (1–14, an Ace on top is 14) of cards[0]. */
  lo: number;
  /** A run from low to high; a set in any order (the joker last). */
  cards: Card[];
  /** Index in `cards` of the joker standing in for a card, or -1. */
  wild: number;
};

export const meldPoints = (m: Meld) =>
  m.cards.reduce((a, _, i) => a + (m.kind === "run" ? placed(m.lo + i, true) : placed(m.rank, false)), 0);

/** Try to read the cards as ONE meld, with at most one joker. */
export function arrange(cards: Card[]): Meld | null {
  if (cards.length < 3 || cards.length > 14) return null;
  const jokers = cards.filter(isJoker).length;
  if (jokers > 1) return null;
  const w = cards.findIndex(isJoker);
  const nat = cards.filter((c) => !isJoker(c));
  if (nat.length < 2) return null;
  return arrangeSet(cards, nat, w) ?? arrangeRun(cards, nat, w);
}

function arrangeSet(cards: Card[], nat: Card[], w: number): Meld | null {
  if (cards.length > 4) return null;
  const r = rankOf(nat[0]);
  if (!nat.every((c) => rankOf(c) === r)) return null;
  if (new Set(nat.map(suitOf)).size !== nat.length) return null;
  const ordered = w >= 0 ? [...nat, cards[w]] : nat.slice();
  return { kind: "set", suit: -1, rank: r, lo: 0, cards: ordered, wild: w >= 0 ? ordered.length - 1 : -1 };
}

function arrangeRun(cards: Card[], nat: Card[], w: number): Meld | null {
  const suit = suitOf(nat[0]);
  if (!nat.every((c) => suitOf(c) === suit)) return null;
  const aces = nat.filter((c) => rankOf(c) === 1);
  const base = nat.filter((c) => rankOf(c) !== 1);
  const variants: Map<number, Card>[] = [];
  const tryAces = (assign: boolean[]) => {
    const byRank = new Map<number, Card>();
    for (const c of base) {
      const r = rankOf(c);
      if (byRank.has(r)) return;
      byRank.set(r, c);
    }
    for (let i = 0; i < aces.length; i++) {
      const r = assign[i] ? 14 : 1;
      if (byRank.has(r)) return;
      byRank.set(r, aces[i]);
    }
    variants.push(byRank);
  };
  if (aces.length === 0) tryAces([]);
  else if (aces.length === 1) {
    tryAces([false]);
    tryAces([true]);
  } else return null; // a run holds one Ace: low or high
  for (const byRank of variants) {
    const ranks = [...byRank.keys()].sort((a, b) => a - b);
    const lo0 = ranks[0];
    const hi0 = ranks[ranks.length - 1];
    const missing = hi0 - lo0 + 1 - ranks.length;
    if (missing > 1) continue;
    if (missing === 1 && w < 0) continue;
    let lo = lo0;
    const order: Card[] = [];
    let wildAt = -1;
    if (missing === 1) {
      for (let r = lo0; r <= hi0; r++) {
        if (byRank.has(r)) order.push(byRank.get(r)!);
        else {
          wildAt = order.length;
          order.push(cards[w]);
        }
      }
    } else {
      for (let r = lo0; r <= hi0; r++) order.push(byRank.get(r)!);
      if (w >= 0) {
        if (hi0 < 14) {
          wildAt = order.length;
          order.push(cards[w]);
        } else if (lo0 > 1) {
          wildAt = 0;
          order.unshift(cards[w]);
          lo = lo0 - 1;
        } else continue;
      }
    }
    if (order.length < 3 || order.length > 14) continue;
    return { kind: "run", suit, rank: 0, lo, cards: order, wild: wildAt };
  }
  return null;
}

/** The meld that results from adding cards to an existing one (the joker may move to an end), or null. */
export function attach(meld: Meld, add: Card[]): Meld | null {
  if (!add.length) return null;
  const m = arrange([...meld.cards, ...add]);
  if (!m || m.kind !== meld.kind) return null;
  if (m.kind === "run" && m.suit !== meld.suit) return null;
  if (m.kind === "set" && m.rank !== meld.rank) return null;
  return m;
}

/** The natural card a joker in this meld may be swapped for, as {rank, suits that fit} (rank 1–14), or null. */
export function swapTarget(meld: Meld): { rank: number; suits: number[] } | null {
  if (meld.wild < 0) return null;
  if (meld.kind === "run") return { rank: meld.lo + meld.wild, suits: [meld.suit] };
  const used = new Set(meld.cards.filter((c) => !isJoker(c)).map(suitOf));
  return { rank: meld.rank, suits: [0, 1, 2, 3].filter((s) => !used.has(s)) };
}

/** Does this natural card fit the joker's place in the meld? */
export function fitsSwap(meld: Meld, card: Card): boolean {
  const t = swapTarget(meld);
  if (!t || isJoker(card)) return false;
  const r = rankOf(card);
  return (r === t.rank || (r === 1 && t.rank === 14)) && t.suits.includes(suitOf(card));
}

// ---------------------------------------------------------------- the match

export type Phase = "draw" | "play" | "handEnd" | "over";
export type TableMeld = Meld & { owner: number };

export type HandResult = {
  /** The seat that went out, or -1 (the stock ran dry). */
  closer: number;
  /** Per seat: points added this hand (0 for the player who went out and for players already out). */
  add: number[];
  /** Per seat: laid down at least once this hand. */
  opened: boolean[];
  /** Per seat: totals after this hand. */
  total: number[];
  /** Seats that reached 101 this hand. */
  fell: number[];
  /** The player left standing once the game is over. */
  winner: number | null;
};

export type Match = {
  seed: number;
  handNo: number;
  players: number;
  dealer: number;
  turn: number;
  phase: Phase;
  stock: Card[];
  discard: Card[];
  hands: Card[][];
  /** Everything on the table: any player may add to any of it once they have opened. */
  melds: TableMeld[];
  opened: boolean[];
  /** Out of the game (101 or more). */
  out: boolean[];
  total: number[];
  /** The top discard that was picked up and must be used before the turn ends. */
  mustUse: Card | null;
  result: HandResult | null;
  turns: number;
};

export const clone = <T,>(x: T): T => structuredClone(x);
export const sortHand = (h: Card[]): Card[] =>
  h.slice().sort((a, b) => {
    const sa = isJoker(a) ? 9 : suitOf(a);
    const sb = isJoker(b) ? 9 : suitOf(b);
    return sa - sb || ((rankOf(a) + 11) % 14) - ((rankOf(b) + 11) % 14) || a - b;
  });

const nextActive = (m: Match, from: number): number => {
  for (let k = 1; k <= m.players; k++) {
    const p = (from + k) % m.players;
    if (!m.out[p]) return p;
  }
  return from;
};

export function newMatch(seed: number, players: number, dealer?: number): Match {
  const n = Math.max(2, Math.min(4, players));
  const m: Match = {
    seed,
    handNo: 0,
    players: n,
    dealer: dealer ?? n - 1,
    turn: 0,
    phase: "draw",
    stock: [],
    discard: [],
    hands: [],
    melds: [],
    opened: [],
    out: Array(n).fill(false),
    total: Array(n).fill(0),
    mustUse: null,
    result: null,
    turns: 0,
  };
  deal(m);
  return m;
}

function deal(m: Match) {
  const rand = mulberry32(m.seed * 7919 + m.handNo * 104729 + 31);
  const deck = shuffle(Array.from({ length: DECK_SIZE }, (_, i) => i), rand);
  m.hands = Array.from({ length: m.players }, (_, p) => (m.out[p] ? [] : sortHand(deck.splice(0, HAND))));
  m.discard = [deck.pop()!];
  m.stock = deck;
  m.melds = [];
  m.opened = Array(m.players).fill(false);
  m.turn = nextActive(m, m.dealer);
  m.phase = "draw";
  m.mustUse = null;
  m.result = null;
  m.turns = 0;
}

/** Next hand (the deal moves on to the next player still in the game). */
export function nextHand(m: Match): Match {
  const n = clone(m);
  n.handNo += 1;
  n.dealer = nextActive(n, n.dealer);
  deal(n);
  return n;
}

/** Take the top of the stock (the pile under the top discard is shuffled back in when the stock runs dry). */
export function drawStock(m: Match): boolean {
  if (m.phase !== "draw") return false;
  refill(m);
  if (!m.stock.length) return false;
  m.hands[m.turn] = sortHand([...m.hands[m.turn], m.stock.pop()!]);
  m.phase = "play";
  m.mustUse = null;
  return true;
}

function refill(m: Match) {
  if (m.stock.length || m.discard.length < 2) return;
  const top = m.discard.pop()!;
  const rand = mulberry32(m.seed * 31 + m.handNo * 977 + m.turns * 13 + 5);
  m.stock = shuffle(m.discard, rand);
  m.discard = [top];
}

// ---------------------------------------------------------------- searching melds in a hand

type Cand = { types: number[]; joker: boolean; value: number };

/** Every set and run that can be made from a hand, by card type (suit * 13 + rank - 1), so duplicates don't multiply them. */
function candidates(cnt: number[], jokers: number): Cand[] {
  const out: Cand[] = [];
  // sets
  for (let r = 1; r <= 13; r++) {
    const suits = [0, 1, 2, 3].filter((s) => cnt[s * 13 + r - 1] > 0);
    const v = placed(r, false);
    const subsets = (min: number, max: number) => {
      const res: number[][] = [];
      for (let mask = 0; mask < 16; mask++) {
        const ss = suits.filter((s) => mask & (1 << s));
        if (ss.length >= min && ss.length <= max && ss.length === suits.filter((s) => mask & (1 << s)).length) res.push(ss);
      }
      return res;
    };
    for (const ss of subsets(3, 4)) out.push({ types: ss.map((s) => s * 13 + r - 1), joker: false, value: v * ss.length });
    if (jokers > 0) for (const ss of subsets(2, 3)) out.push({ types: ss.map((s) => s * 13 + r - 1), joker: true, value: v * (ss.length + 1) });
  }
  // runs
  for (let s = 0; s < 4; s++) {
    const has = (pos: number) => cnt[s * 13 + ((pos - 1) % 13)] > 0;
    for (let lo = 1; lo <= 14; lo++)
      for (let hi = lo + 2; hi <= 14; hi++) {
        if (lo === 1 && hi === 14) continue;
        const missing: number[] = [];
        const types: number[] = [];
        let value = 0;
        for (let pos = lo; pos <= hi; pos++) {
          value += placed(pos, true);
          if (has(pos)) types.push(s * 13 + ((pos - 1) % 13));
          else missing.push(pos);
        }
        if (missing.length > 1 || (missing.length === 1 && jokers < 1)) continue;
        if (types.length < 2) continue;
        // a run holds each card once: needs a copy per position
        out.push({ types, joker: missing.length === 1, value });
      }
  }
  return out;
}

/**
 * The best way to lay cards down from a hand: a list of melds (as card ids) that uses as many cards as possible and,
 * if `minPoints` is set, is worth at least that many in total. `must` is a card that has to be in the lay-down.
 */
export function bestLayout(hand: Card[], opts: { minPoints?: number; must?: Card | null; keep?: number } = {}): Card[][] | null {
  const cnt = Array(52).fill(0);
  let jokers = 0;
  for (const c of hand) if (isJoker(c)) jokers++;
  else cnt[c % 52]++;
  const cands = candidates(cnt, jokers);
  const must = opts.must ?? null;
  const mustType = must === null ? -1 : isJoker(must) ? -2 : must % 52;
  const keep = opts.keep ?? 0;
  const min = opts.minPoints ?? 0;
  let best: { cards: number; value: number; pick: number[] } | null = null;
  let nodes = 0;
  const pick: number[] = [];
  const dfs = (from: number, used: number, value: number, usesMust: boolean) => {
    if (++nodes > 40000) return;
    if (pick.length && value >= min && (mustType === -1 || usesMust) && hand.length - used >= keep) {
      if (!best || used > best.cards || (used === best.cards && value > best.value)) best = { cards: used, value, pick: pick.slice() };
    }
    if (pick.length >= 5) return;
    for (let i = from; i < cands.length; i++) {
      const c = cands[i];
      let ok = true;
      for (const t of c.types) if (--cnt[t] < 0) ok = false;
      if (c.joker && --jokers < 0) ok = false;
      if (ok) {
        pick.push(i);
        dfs(i + 1, used + c.types.length + (c.joker ? 1 : 0), value + c.value, usesMust || (mustType === -2 ? c.joker : c.types.includes(mustType)));
        pick.pop();
      }
      for (const t of c.types) cnt[t]++;
      if (c.joker) jokers++;
    }
  };
  dfs(0, 0, 0, false);
  const b = best as { cards: number; value: number; pick: number[] } | null;
  if (!b) return null;
  // turn the types back into card ids (the card that must be used goes first)
  const pool = hand.slice();
  const take = (type: number): Card => {
    let i = -1;
    if (must !== null && pool.includes(must) && (type === -2 ? isJoker(must) : must % 52 === type && !isJoker(must))) i = pool.indexOf(must);
    if (i < 0) i = pool.findIndex((c) => (type === -2 ? isJoker(c) : !isJoker(c) && c % 52 === type));
    return pool.splice(i, 1)[0];
  };
  const groups: Card[][] = [];
  for (const i of b.pick) {
    const c = cands[i];
    const g = c.types.map((t) => take(t));
    if (c.joker) g.push(take(-2));
    groups.push(g);
  }
  return groups.every((g) => arrange(g)) ? groups : null;
}

/** Could this hand be laid down for 40 or more (with the card that must be used, if any)? */
export function canOpenWith(hand: Card[], must: Card | null = null): Card[][] | null {
  return bestLayout(hand, { minPoints: OPEN_POINTS, must });
}

// ---------------------------------------------------------------- the player's moves

export type Step = { ok: true; closed?: boolean } | { ok: false; why: "phase" | "cards" | "invalid" | "mustUse" | "open" | "points" | "notOpen" };

function removeCards(hand: Card[], cards: Card[]): Card[] | null {
  const h = hand.slice();
  for (const c of cards) {
    const i = h.indexOf(c);
    if (i < 0) return null;
    h.splice(i, 1);
  }
  return h;
}

/** Take the top discard: only if it can be used at once (to open with it, or in a meld once you have opened). */
export function discardUse(m: Match, p: number = m.turn): boolean {
  if (!m.discard.length) return false;
  const top = m.discard[m.discard.length - 1];
  const hand = m.hands[p];
  if (!m.opened[p]) return !!canOpenWith([...hand, top], top);
  if (m.melds.some((x) => attach(x, [top]))) return true;
  if (m.melds.some((x) => fitsSwap(x, top))) return true;
  for (let i = 0; i < hand.length; i++)
    for (let j = i + 1; j < hand.length; j++) if (arrange([top, hand[i], hand[j]])) return true;
  return false;
}

export function takeDiscard(m: Match): boolean {
  if (m.phase !== "draw" || !m.discard.length) return false;
  if (!discardUse(m)) return false;
  const top = m.discard.pop()!;
  m.hands[m.turn] = sortHand([...m.hands[m.turn], top]);
  m.mustUse = top;
  m.phase = "play";
  return true;
}

function afterAction(m: Match, p: number, placedCards: Card[]): Step {
  if (m.mustUse !== null && placedCards.includes(m.mustUse)) m.mustUse = null;
  if (m.hands[p].length === 0) {
    finishHand(m, p);
    return { ok: true, closed: true };
  }
  return { ok: true };
}

/** The first lay-down of a hand: one or more melds worth 40 points or more together. */
export function open(m: Match, groups: Card[][]): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  if (m.opened[p]) return { ok: false, why: "open" };
  const all = groups.flat();
  const rest = removeCards(m.hands[p], all);
  if (!rest) return { ok: false, why: "cards" };
  const melds: Meld[] = [];
  for (const g of groups) {
    const x = arrange(g);
    if (!x) return { ok: false, why: "invalid" };
    melds.push(x);
  }
  if (melds.reduce((a, x) => a + meldPoints(x), 0) < OPEN_POINTS) return { ok: false, why: "points" };
  if (m.mustUse !== null && !all.includes(m.mustUse)) return { ok: false, why: "mustUse" };
  m.hands[p] = rest;
  for (const x of melds) m.melds.push({ ...x, owner: p });
  m.opened[p] = true;
  return afterAction(m, p, all);
}

/** Lay down a new meld (after opening). */
export function meldNew(m: Match, cards: Card[]): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  if (!m.opened[p]) return { ok: false, why: "notOpen" };
  const rest = removeCards(m.hands[p], cards);
  if (!rest) return { ok: false, why: "cards" };
  const x = arrange(cards);
  if (!x) return { ok: false, why: "invalid" };
  m.hands[p] = rest;
  m.melds.push({ ...x, owner: p });
  return afterAction(m, p, cards);
}

/** Add hand cards to a meld on the table (after opening); it may be anyone's. */
export function meldAttach(m: Match, idx: number, cards: Card[]): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  if (!m.opened[p]) return { ok: false, why: "notOpen" };
  const target = m.melds[idx];
  if (!target) return { ok: false, why: "invalid" };
  const rest = removeCards(m.hands[p], cards);
  if (!rest) return { ok: false, why: "cards" };
  const next = attach(target, cards);
  if (!next) return { ok: false, why: "invalid" };
  m.hands[p] = rest;
  m.melds[idx] = { ...next, owner: target.owner };
  return afterAction(m, p, cards);
}

/** Swap the natural card a joker stands for into the meld and take the joker (after opening). */
export function swapJoker(m: Match, idx: number, card: Card): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  if (!m.opened[p]) return { ok: false, why: "notOpen" };
  const target = m.melds[idx];
  if (!target || !fitsSwap(target, card)) return { ok: false, why: "invalid" };
  const rest = removeCards(m.hands[p], [card]);
  if (!rest) return { ok: false, why: "cards" };
  const joker = target.cards[target.wild];
  const cards = target.cards.slice();
  cards[target.wild] = card;
  m.melds[idx] = { ...target, cards, wild: -1 };
  m.hands[p] = sortHand([...rest, joker]);
  if (m.mustUse === card) m.mustUse = null;
  return { ok: true };
}

/** Throw a card on the discard pile: that ends the turn (or the hand, when it is the last card). */
export function discardCard(m: Match, c: Card): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  if (m.mustUse !== null && m.hands[p].includes(m.mustUse)) return { ok: false, why: "mustUse" };
  const rest = removeCards(m.hands[p], [c]);
  if (!rest) return { ok: false, why: "cards" };
  m.hands[p] = rest;
  m.discard.push(c);
  if (rest.length === 0) {
    finishHand(m, p);
    return { ok: true, closed: true };
  }
  m.turns += 1;
  m.turn = nextActive(m, p);
  m.phase = "draw";
  m.mustUse = null;
  // nobody can draw and the pile can't be taken: the hand is over
  if (stuck(m) || m.turns >= MAX_TURNS) finishHand(m, -1);
  return { ok: true };
}

/** The stock is dry, the pile can't be turned over and the top discard is of no use to the player to move. */
export function stuck(m: Match): boolean {
  return m.phase === "draw" && !m.stock.length && m.discard.length < 2 && !discardUse(m);
}

export function endStuck(m: Match) {
  if (stuck(m)) finishHand(m, -1);
}

function finishHand(m: Match, closer: number) {
  const add = m.hands.map((h, p) => (m.out[p] || p === closer ? 0 : m.opened[p] ? h.reduce((a, c) => a + handPts(c), 0) : NEVER_OPENED));
  const total = m.total.map((t, p) => t + add[p]);
  const fell: number[] = [];
  const out = m.out.slice();
  total.forEach((t, p) => {
    if (!out[p] && t >= OUT_AT) {
      out[p] = true;
      fell.push(p);
    }
  });
  const left = out.map((o, p) => (o ? -1 : p)).filter((p) => p >= 0);
  const winner = left.length === 1 ? left[0] : null;
  m.result = { closer, add, opened: m.opened.slice(), total, fell, winner };
  m.total = total;
  m.out = out;
  m.phase = left.length <= 1 ? "over" : "handEnd";
}

// ---------------------------------------------------------------- Hops

export type Level = "easy" | "medium" | "hard";

/** What a hand would still be able to use: a rough "closeness" for each card (pairs, neighbours, same rank). */
function synergy(hand: Card[], c: Card): number {
  let s = 0;
  const r = rankOf(c);
  const su = suitOf(c);
  for (const d of hand) {
    if (d === c || isJoker(d)) continue;
    const dr = rankOf(d);
    if (dr === r && suitOf(d) !== su) s += 2;
    else if (suitOf(d) === su) {
      const gap = Math.min(Math.abs(dr - r), r === 1 ? Math.abs(dr - 14) : 99, dr === 1 ? Math.abs(r - 14) : 99);
      if (gap === 1) s += 3;
      else if (gap === 2) s += 1.5;
    }
  }
  return s;
}

/** Which card Hops throws: the one that helps his hand least, high cards first, nothing opponents can add to. */
export function chooseDiscard(m: Match, p: number, level: Level, hand = m.hands[p]): Card {
  let best = hand[0];
  let bestScore = Infinity;
  for (const c of hand) {
    if (isJoker(c)) continue;
    let score = synergy(hand, c) * (level === "easy" ? 0.4 : 1) - handPts(c) * 0.25;
    if (level !== "easy" && m.melds.some((x) => attach(x, [c]) || fitsSwap(x, c))) score += 4;
    if (level === "hard") {
      // a card of the pile's top rank is a gift only if someone has opened; keep it simple: avoid feeding open sets
      const top = m.discard[m.discard.length - 1];
      if (top !== undefined && !isJoker(top) && rankOf(top) === rankOf(c) && suitOf(top) !== suitOf(c)) score += 1;
    }
    if (score < bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

/** Does Hops want the discard? */
export function wantsDiscard(m: Match, p: number, level: Level): boolean {
  if (!discardUse(m, p)) return false;
  if (level === "easy") return !m.opened[p] || m.melds.some((x) => attach(x, [m.discard[m.discard.length - 1]]));
  return true;
}

/** Play Hops's whole turn on a copy of the match: every action goes through the same rules the player uses. */
export function botTurn(m: Match, level: Level): { events: string[] } {
  const p = m.turn;
  const events: string[] = [];
  if (m.phase === "draw") {
    if (wantsDiscard(m, p, level) && takeDiscard(m)) events.push("takeDiscard");
    else if (!drawStock(m)) {
      if (takeDiscard(m)) events.push("takeDiscard");
      else {
        endStuck(m);
        return { events };
      }
    } else events.push("draw");
  }
  if (m.phase !== "play") return { events };
  // open
  if (!m.opened[p]) {
    const lay = canOpenWith(m.hands[p], m.mustUse);
    if (lay) {
      const r = open(m, lay);
      if (r.ok) {
        events.push("open");
        if (r.closed) return { events };
      }
    }
  }
  if (m.opened[p] && m.mustUse !== null) applyMust(m, p, events);
  if (m.opened[p]) {
    for (let guard = 0; guard < 40 && m.phase === "play"; guard++) {
      const acted = playOne(m, p, level, events);
      if (!acted) break;
      if (m.phase !== "play") return { events };
    }
  }
  if (m.phase !== "play") return { events };
  if (m.hands[p].length === 0) return { events };
  // a card that must be used but couldn't be (opening failed): the hand is stuck with it, throw the next best
  let pick = chooseDiscard(m, p, level);
  if (m.mustUse !== null && pick === m.mustUse) pick = m.hands[p].find((c) => c !== m.mustUse) ?? pick;
  const r = discardCard(m, pick);
  if (!r.ok) {
    const other = m.hands[p].find((c) => c !== pick && c !== m.mustUse);
    if (other !== undefined) discardCard(m, other);
  }
  events.push("discard");
  return { events };
}

/** Use the card picked up from the discard pile (after opening): swap, add to a meld, or lay it with two hand cards. */
function applyMust(m: Match, p: number, events: string[]) {
  const top = m.mustUse;
  if (top === null) return;
  const hand = m.hands[p];
  for (let i = 0; i < m.melds.length; i++)
    if (fitsSwap(m.melds[i], top) && swapJoker(m, i, top).ok) return void events.push("swap");
  for (let i = 0; i < m.melds.length; i++)
    if (attach(m.melds[i], [top]) && meldAttach(m, i, [top]).ok) return void events.push("attach");
  for (let i = 0; i < hand.length; i++)
    for (let j = i + 1; j < hand.length; j++) {
      const a = hand[i];
      const b = hand[j];
      if (a === top || b === top) continue;
      if (arrange([top, a, b]) && meldNew(m, [top, a, b]).ok) return void events.push("meld");
    }
}

/** One useful action once opened: swap a joker, add a card to a meld, or lay a new meld. False when there is none. */
function playOne(m: Match, p: number, level: Level, events: string[]): boolean {
  const hand = m.hands[p];
  // swap a joker for the natural card in hand
  for (let i = 0; i < m.melds.length; i++) {
    const c = hand.find((x) => fitsSwap(m.melds[i], x));
    if (c !== undefined && (level !== "easy") && swapJoker(m, i, c).ok) {
      events.push("swap");
      return true;
    }
  }
  // keep one card to throw unless this action closes the hand
  for (const c of hand) {
    if (isJoker(c) && level === "easy") continue;
    for (let i = 0; i < m.melds.length; i++) {
      if (!attach(m.melds[i], [c])) continue;
      const r = meldAttach(m, i, [c]);
      if (r.ok) {
        events.push("attach");
        return true;
      }
    }
  }
  const lay = bestLayout(hand, { keep: hand.length >= 4 ? 1 : 0 });
  if (lay && lay.length) {
    const g = lay[0];
    const r = meldNew(m, g);
    if (r.ok) {
      events.push("meld");
      return true;
    }
  }
  return false;
}

// ---------------------------------------------------------------- Teach me

export type Lesson =
  | { kind: "takeDiscard" }
  | { kind: "draw" }
  | { kind: "open"; groups: Card[][]; points: number }
  | { kind: "attach"; meld: number; cards: Card[] }
  | { kind: "meld"; cards: Card[] }
  | { kind: "swap"; meld: number; card: Card }
  | { kind: "discard"; card: Card };

/** The next thing a good player would do for you. */
export function teach(m: Match, p: number = m.turn): Lesson | null {
  if (m.phase === "draw") return discardUse(m, p) ? { kind: "takeDiscard" } : { kind: "draw" };
  if (m.phase !== "play") return null;
  const hand = m.hands[p];
  if (!m.opened[p]) {
    const lay = canOpenWith(hand, m.mustUse);
    if (lay) return { kind: "open", groups: lay, points: lay.reduce((a, g) => a + meldPoints(arrange(g)!), 0) };
    return hand.length ? { kind: "discard", card: chooseDiscard(m, p, "hard") } : null;
  }
  if (m.mustUse !== null) {
    const top = m.mustUse;
    const sw = m.melds.findIndex((x) => fitsSwap(x, top));
    if (sw >= 0) return { kind: "swap", meld: sw, card: top };
    const at = m.melds.findIndex((x) => attach(x, [top]));
    if (at >= 0) return { kind: "attach", meld: at, cards: [top] };
    for (let i = 0; i < hand.length; i++)
      for (let j = i + 1; j < hand.length; j++)
        if (hand[i] !== top && hand[j] !== top && arrange([top, hand[i], hand[j]])) return { kind: "meld", cards: [top, hand[i], hand[j]] };
  }
  for (let i = 0; i < m.melds.length; i++) {
    const c = hand.find((x) => fitsSwap(m.melds[i], x));
    if (c !== undefined) return { kind: "swap", meld: i, card: c };
  }
  for (const c of hand) {
    const i = m.melds.findIndex((x) => attach(x, [c]));
    if (i >= 0) return { kind: "attach", meld: i, cards: [c] };
  }
  const lay = bestLayout(hand, { keep: hand.length >= 4 ? 1 : 0 });
  if (lay && lay.length) return { kind: "meld", cards: lay[0] };
  if (!hand.length) return null;
  return { kind: "discard", card: chooseDiscard(m, p, "hard") };
}

// ---------------------------------------------------------------- checks

/** Total card count anywhere on the table (must stay 108). */
export function cardCount(m: Match): number {
  return m.stock.length + m.discard.length + m.hands.reduce((a, h) => a + h.length, 0) + m.melds.reduce((a, x) => a + x.cards.length, 0);
}
