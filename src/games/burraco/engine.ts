import { mulberry32, shuffle } from "../cards/cards";

/**
 * Burraco for two (you against Hops, 13 cards each) or for four in partnerships (seats 0 + 2 against 1 + 3, 11 cards
 * each, a team shares its melds and its pozzetto): two decks and four jokers (108 cards), two "pozzetti" of 11 cards,
 * one card turned up to start the discard pile.
 *
 * A card is a number: 0–103 are the two decks (id % 52 → suit * 13 + rank - 1; suits 0 spades, 1 hearts,
 * 2 diamonds, 3 clubs) and 104–107 are the jokers. Jokers and every 2 are wild ("pinella"), but a 2 that sits in
 * its own place in a run of its own suit is a natural card.
 */
export type Card = number;

export const JOKER_FIRST = 104;
export const DECK_SIZE = 108;
export const HAND = 13;
export const POZ = 11;
export const BURRACO = 7;

export const isJoker = (c: Card) => c >= JOKER_FIRST;
export const rankOf = (c: Card) => (isJoker(c) ? 0 : (c % 13) + 1);
export const suitOf = (c: Card) => (isJoker(c) ? -1 : Math.floor((c % 52) / 13));
export const isWildCard = (c: Card) => isJoker(c) || rankOf(c) === 2;
export const isRedCard = (c: Card) => suitOf(c) === 1 || suitOf(c) === 2;

/** Points a card is worth in a meld (and against you when left in hand). */
export function pts(c: Card): number {
  if (isJoker(c)) return 30;
  const r = rankOf(c);
  if (r === 1) return 15;
  if (r === 2) return 20;
  return r >= 8 ? 10 : 5;
}

export type Meld = {
  kind: "run" | "set";
  /** Run: its suit. Set: -1. */
  suit: number;
  /** Set: its rank. Run: 0. */
  rank: number;
  /** Run: the rank (1–14, an Ace on top is 14) of cards[0]. */
  lo: number;
  /** A run from low to high; a set in any order. */
  cards: Card[];
  /** Index in `cards` of the wild card standing in for another, or -1 (a clean meld). */
  wild: number;
};

export const meldPoints = (m: Meld) => m.cards.reduce((a, c) => a + pts(c), 0);
export const isBurraco = (m: Meld) => m.cards.length >= BURRACO;
export const isClean = (m: Meld) => m.wild < 0;
export const burracoBonus = (m: Meld) => (isBurraco(m) ? (isClean(m) ? 200 : 100) : 0);

/** Try to read the cards as ONE meld: a set (same rank) or a run (same suit in a row), at most one wild card. */
export function arrange(cards: Card[]): Meld | null {
  if (cards.length < 3) return null;
  return arrangeSet(cards) ?? arrangeRun(cards);
}

/** Which card (index) is the stand-in wild: none first (cleanest reading), then each wild-capable card. */
function wildOptions(cards: Card[]): number[] {
  const out = [-1];
  const seen = new Set<string>();
  cards.forEach((c, i) => {
    if (!isWildCard(c)) return;
    // two identical-looking wild cards give the same result: try each kind once
    const key = isJoker(c) ? "j" : `${suitOf(c)}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(i);
  });
  return out;
}

function arrangeSet(cards: Card[]): Meld | null {
  for (const w of wildOptions(cards)) {
    const nat = cards.filter((_, i) => i !== w);
    if (nat.length < 2 || nat.some(isJoker)) continue;
    const r = rankOf(nat[0]);
    if (!nat.every((c) => rankOf(c) === r)) continue;
    const ordered = w >= 0 ? [...nat, cards[w]] : nat.slice();
    return { kind: "set", suit: -1, rank: r, lo: 0, cards: ordered, wild: w >= 0 ? ordered.length - 1 : -1 };
  }
  return null;
}

function arrangeRun(cards: Card[]): Meld | null {
  for (const w of wildOptions(cards)) {
    const nat = cards.filter((_, i) => i !== w);
    if (nat.length < 2 || nat.some(isJoker)) continue;
    const suit = suitOf(nat[0]);
    if (!nat.every((c) => suitOf(c) === suit)) continue;
    const aces = nat.filter((c) => rankOf(c) === 1);
    // Aces count low (before the 2) or high (after the King)
    const variants: Map<number, Card>[] = [];
    const base = nat.filter((c) => rankOf(c) !== 1);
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
    } else if (aces.length === 2) tryAces([false, true]);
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
  }
  return null;
}

/** The meld that results from adding cards to an existing one (the wild may slide to an end), or null. */
export function attach(meld: Meld, add: Card[]): Meld | null {
  if (!add.length) return null;
  const m = arrange([...meld.cards, ...add]);
  if (!m || m.kind !== meld.kind) return null;
  if (m.kind === "run" && m.suit !== meld.suit) return null;
  if (m.kind === "set" && m.rank !== meld.rank) return null;
  return m;
}

// ---------------------------------------------------------------- the match

/** What a team (a lone player at a table of two) has on the table. */
export type Team = { melds: Meld[]; poz: boolean };
export type Phase = "draw" | "play" | "handEnd" | "over";

export type Match = {
  seed: number;
  target: number;
  handNo: number;
  /** 2 (every player is a team) or 4 (partners sit across: seats 0 + 2 against 1 + 3). */
  players: 2 | 4;
  dealer: number;
  turn: number;
  phase: Phase;
  stock: Card[];
  discard: Card[];
  pozzetti: Card[][];
  /** One hand per seat. */
  hands: Card[][];
  /** Two teams: seat p plays for team p % 2. */
  teams: [Team, Team];
  /** The top discard that was picked up and must be melded before the turn ends. */
  mustUse: Card | null;
  /** Team scores before this hand. */
  score: [number, number];
  /** Filled when the hand ends. */
  result: HandResult | null;
  /** Number of turns played this hand (a guard against endless hands). */
  turns: number;
};

export type HandResult = {
  /** The team that closed, or -1 (the stock ran out). */
  closer: 0 | 1 | -1;
  /** The seat that closed, or -1. */
  closerSeat: number;
  /** Per team: card points in melds, burraco bonuses, closing bonus, penalty for the cards left in hand, pozzetto penalty. */
  rows: { melds: number; burraco: number; close: number; hand: number; poz: number; total: number }[];
  score: [number, number];
  winner: 0 | 1 | null;
};

export const teamOf = (p: number): 0 | 1 => (p % 2) as 0 | 1;
export const clone = <T,>(x: T): T => structuredClone(x);
export const sortHand = (h: Card[]): Card[] =>
  h.slice().sort((a, b) => {
    const sa = isJoker(a) ? 9 : suitOf(a);
    const sb = isJoker(b) ? 9 : suitOf(b);
    return sa - sb || ((rankOf(a) + 11) % 14) - ((rankOf(b) + 11) % 14) || a - b;
  });

export function newMatch(seed: number, target = 2005, dealer?: number, players: 2 | 4 = 2): Match {
  const m: Match = {
    seed,
    target,
    handNo: 0,
    players,
    dealer: dealer ?? players - 1,
    turn: 0,
    phase: "draw",
    stock: [],
    discard: [],
    pozzetti: [],
    hands: [],
    teams: [
      { melds: [], poz: false },
      { melds: [], poz: false },
    ],
    mustUse: null,
    score: [0, 0],
    result: null,
    turns: 0,
  };
  deal(m);
  return m;
}

function deal(m: Match) {
  const rand = mulberry32(m.seed * 7919 + m.handNo * 104729 + 17);
  const deck = shuffle(Array.from({ length: DECK_SIZE }, (_, i) => i), rand);
  const size = m.players === 2 ? HAND : 11;
  m.hands = Array.from({ length: m.players }, () => sortHand(deck.splice(0, size)));
  m.teams = [
    { melds: [], poz: false },
    { melds: [], poz: false },
  ];
  m.pozzetti = [deck.splice(0, POZ), deck.splice(0, POZ)];
  m.discard = [deck.pop()!];
  m.stock = deck;
  m.turn = (m.dealer + 1) % m.players;
  m.phase = "draw";
  m.mustUse = null;
  m.result = null;
  m.turns = 0;
}

/** Next hand (the deal moves on). */
export function nextHand(m: Match): Match {
  const n = clone(m);
  n.handNo += 1;
  n.dealer = (n.dealer + 1) % n.players;
  deal(n);
  return n;
}

export const hasBurraco = (t: Team) => t.melds.some(isBurraco);

/** The hand-ending conditions a team may use: pozzetto taken and a burraco on the table. */
export const canClose = (t: Team) => t.poz && hasBurraco(t);

function takePozzetto(m: Match, p: number) {
  const t = m.teams[teamOf(p)];
  if (t.poz || !m.pozzetti.length) return;
  const poz = m.pozzetti.shift()!;
  m.hands[p] = sortHand([...m.hands[p], ...poz]);
  t.poz = true;
}

/** Take the top of the stock. Returns false if there is none (the hand is over when the discard can't be taken either). */
export function drawStock(m: Match): boolean {
  if (m.phase !== "draw") return false;
  if (!m.stock.length) return false;
  m.hands[m.turn] = sortHand([...m.hands[m.turn], m.stock.pop()!]);
  m.phase = "play";
  m.mustUse = null;
  return true;
}

/** Could the top discard be melded straight away (with cards in hand or on a meld of the team)? */
export function discardUses(m: Match, p: number = m.turn): { kind: "new"; cards: Card[] } | { kind: "attach"; meld: number } | null {
  if (!m.discard.length) return null;
  const top = m.discard[m.discard.length - 1];
  const t = m.teams[teamOf(p)];
  const hand = m.hands[p];
  // on a meld already on the table
  const after = (used: number) => hand.length + m.discard.length - used;
  for (let i = 0; i < t.melds.length; i++) {
    const n = attach(t.melds[i], [top]);
    if (n && !strands(t, after(1), t.melds.map((x, k) => (k === i ? n : x)))) return { kind: "attach", meld: i };
  }
  // with two or three cards from the hand
  for (let i = 0; i < hand.length; i++)
    for (let j = i + 1; j < hand.length; j++) {
      const n = arrange([top, hand[i], hand[j]]);
      if (n && !strands(t, after(3), [...t.melds, n])) return { kind: "new", cards: [hand[i], hand[j]] };
    }
  return null;
}

/** Take the whole discard pile; its top card must be melded before the turn ends. */
export function takeDiscard(m: Match): boolean {
  if (m.phase !== "draw" || !discardUses(m)) return false;
  const top = m.discard[m.discard.length - 1];
  m.hands[m.turn] = sortHand([...m.hands[m.turn], ...m.discard]);
  m.discard = [];
  m.mustUse = top;
  m.phase = "play";
  return true;
}

function removeCards(hand: Card[], cards: Card[]): Card[] | null {
  const h = hand.slice();
  for (const c of cards) {
    const i = h.indexOf(c);
    if (i < 0) return null;
    h.splice(i, 1);
  }
  return h;
}

export type Step =
  | { ok: true; closed?: boolean }
  | { ok: false; why: "phase" | "cards" | "invalid" | "mustUse" | "close" };

/** With the pozzetto taken and no burraco yet you may not lay down so many cards that you could not discard (or close). */
function strands(t: Team, left: number, meldsAfter: Meld[]): boolean {
  return t.poz && left <= 1 && !meldsAfter.some(isBurraco);
}

function afterMeld(m: Match, p: number): Step {
  const t = m.teams[teamOf(p)];
  if (m.hands[p].length === 0) {
    if (!t.poz) takePozzetto(m, p);
    else if (hasBurraco(t)) {
      finishHand(m, p);
      return { ok: true, closed: true };
    }
  }
  if (m.mustUse !== null && t.melds.some((x) => x.cards.includes(m.mustUse!))) m.mustUse = null;
  return { ok: true };
}

/** Lay down a new meld of the chosen hand cards. */
export function meldNew(m: Match, cards: Card[]): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  const t = m.teams[teamOf(p)];
  const rest = removeCards(m.hands[p], cards);
  if (!rest) return { ok: false, why: "cards" };
  const meld = arrange(cards);
  if (!meld) return { ok: false, why: "invalid" };
  if (strands(t, rest.length, [...t.melds, meld])) return { ok: false, why: "close" };
  m.hands[p] = rest;
  t.melds.push(meld);
  return afterMeld(m, p);
}

/** Add hand cards to a meld of the team on the table. */
export function meldAttach(m: Match, idx: number, cards: Card[]): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  const t = m.teams[teamOf(p)];
  const target = t.melds[idx];
  if (!target) return { ok: false, why: "invalid" };
  const rest = removeCards(m.hands[p], cards);
  if (!rest) return { ok: false, why: "cards" };
  const next = attach(target, cards);
  if (!next) return { ok: false, why: "invalid" };
  if (strands(t, rest.length, t.melds.map((x, i) => (i === idx ? next : x)))) return { ok: false, why: "close" };
  m.hands[p] = rest;
  t.melds[idx] = next;
  return afterMeld(m, p);
}

/** Throw a card on the discard pile: that ends the turn (or the hand, when it is your last card and your team may close). */
export function discardCard(m: Match, c: Card): Step {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const p = m.turn;
  const t = m.teams[teamOf(p)];
  if (m.mustUse !== null) return { ok: false, why: "mustUse" };
  const rest = removeCards(m.hands[p], [c]);
  if (!rest) return { ok: false, why: "cards" };
  if (rest.length === 0 && t.poz && !hasBurraco(t)) return { ok: false, why: "close" };
  m.hands[p] = rest;
  m.discard.push(c);
  if (rest.length === 0) {
    if (!t.poz) {
      takePozzetto(m, p);
    } else {
      finishHand(m, p);
      return { ok: true, closed: true };
    }
  }
  endTurn(m);
  return { ok: true };
}

function endTurn(m: Match) {
  m.turns += 1;
  m.turn = (m.turn + 1) % m.players;
  m.phase = "draw";
  m.mustUse = null;
  // nobody can draw and the pile can't be taken: the stock has run out
  if (!m.stock.length && !discardUses(m)) finishHand(m, -1);
}

function finishHand(m: Match, closerSeat: number) {
  const closer = closerSeat < 0 ? -1 : teamOf(closerSeat);
  const rows = [0, 1].map((tm) => {
    const t = m.teams[tm];
    const melds = t.melds.reduce((a, x) => a + meldPoints(x), 0);
    const burraco = t.melds.reduce((a, x) => a + burracoBonus(x), 0);
    const close = closer === tm ? 100 : 0;
    const hand = -m.hands.reduce((a, h, p) => (teamOf(p) === tm ? a + h.reduce((b, c) => b + pts(c), 0) : a), 0);
    const poz = t.poz ? 0 : -100;
    return { melds, burraco, close, hand, poz, total: melds + burraco + close + hand + poz };
  });
  const score: [number, number] = [m.score[0] + rows[0].total, m.score[1] + rows[1].total];
  let winner: 0 | 1 | null = null;
  if (score[0] >= m.target || score[1] >= m.target) winner = score[0] === score[1] ? null : score[0] > score[1] ? 0 : 1;
  m.result = { closer, closerSeat, rows, score, winner };
  m.score = score;
  m.phase = winner !== null || (score[0] >= m.target && score[0] === score[1]) ? "over" : "handEnd";
}

/** A turn cannot go on: the hand ends in a draw of the stock (used by the table when the stock is empty on a draw). */
export function stuck(m: Match): boolean {
  return m.phase === "draw" && !m.stock.length && !discardUses(m);
}

export function endStuck(m: Match) {
  if (stuck(m)) finishHand(m, -1);
}

// ---------------------------------------------------------------- Hops

export type Level = "easy" | "medium" | "hard";

type Action =
  | { t: "attach"; meld: number; cards: Card[] }
  | { t: "new"; cards: Card[] };

/** Naturals of one rank / suit helpers for the bot's meld search. */
function candidateMelds(hand: Card[], level: Level): Card[][] {
  const out: Card[][] = [];
  const wilds = hand.filter(isWildCard);
  const nat = hand.filter((c) => !isWildCard(c));
  // sets of naturals (2 cards + a wild are used by hard Hops only)
  const byRank = new Map<number, Card[]>();
  for (const c of nat) byRank.set(rankOf(c), [...(byRank.get(rankOf(c)) ?? []), c]);
  for (const [, cs] of byRank) {
    if (cs.length >= 3) out.push(cs);
    else if (cs.length === 2 && wilds.length && level === "hard") out.push([...cs, wilds[0]]);
  }
  // runs: longest consecutive stretch per suit (aces low or high)
  for (let su = 0; su < 4; su++) {
    const bySuit = nat.filter((c) => suitOf(c) === su);
    for (const aceHigh of [false, true]) {
      const cards = new Map<number, Card>();
      for (const c of bySuit) {
        const r = rankOf(c) === 1 && aceHigh ? 14 : rankOf(c);
        if (!cards.has(r)) cards.set(r, c);
      }
      const ranks = [...cards.keys()].sort((a, b) => a - b);
      let run: Card[] = [];
      let prev = -9;
      const flush = () => {
        if (run.length >= 3) out.push(run.slice());
        else if (run.length === 2 && wilds.length && level === "hard") out.push([...run, wilds[0]]);
      };
      for (const r of ranks) {
        if (r === prev + 1) run.push(cards.get(r)!);
        else {
          flush();
          run = [cards.get(r)!];
        }
        prev = r;
      }
      flush();
    }
  }
  return out;
}

/** What Hops (or "Teach me") would lay down with this hand: attachments first, then new melds, longest first. */
export function planMelds(m: Match, p: number, level: Level): Action[] {
  const sim = clone(m);
  const t = sim.teams[teamOf(p)];
  const actions: Action[] = [];
  let guard = 0;
  while (guard++ < 40) {
    const hand = sim.hands[p];
    let best: { score: number; act: Action } | null = null;
    // 1. attach single cards (naturals; a wild only when it makes a burraco and level allows)
    for (let i = 0; i < t.melds.length; i++) {
      for (const c of hand) {
        const wild = isWildCard(c);
        const next = attach(t.melds[i], [c]);
        if (!next) continue;
        if (wild && next.wild >= 0 && t.melds[i].wild < 0) {
          // using a wild on a clean meld: only worth it to complete a burraco
          if (level === "easy" || next.cards.length < BURRACO) continue;
        }
        if (wild && (next.wild < 0 || t.melds[i].wild >= 0) && level !== "hard" && !(next.cards.length >= BURRACO)) continue;
        const gain = pts(c) + (isBurraco(next) && !isBurraco(t.melds[i]) ? burracoBonus(next) : 0) + 5;
        if (!best || gain > best.score) best = { score: gain, act: { t: "attach", meld: i, cards: [c] } };
      }
    }
    // 2. new melds from the hand
    for (const cs of candidateMelds(hand, level)) {
      const meld = arrange(cs);
      if (!meld) continue;
      const gain = meldPoints(meld) + cs.length * 2;
      if (!best || gain > best.score) best = { score: gain, act: { t: "new", cards: cs } };
    }
    if (!best) break;
    const a = best.act;
    sim.turn = p;
    const r = a.t === "attach" ? meldAttach(sim, a.meld, a.cards) : meldNew(sim, a.cards);
    if (!r.ok) break;
    actions.push(a);
    if (sim.phase !== "play") break;
  }
  return actions;
}

/** How much a discard helps the other team (so Hops throws what can't be used against him). */
function danger(m: Match, p: number, c: Card): number {
  const opp = m.teams[teamOf(p) === 0 ? 1 : 0];
  let d = 0;
  for (const meld of opp.melds) if (attach(meld, [c])) d += 6;
  // wild cards are always valuable
  if (isWildCard(c)) d += 10;
  return d;
}

/** The discard Hops makes: a card that doesn't fit anything in his hand and gives the other team little. */
export function chooseDiscard(m: Match, p: number, level: Level, hand = m.hands[p]): Card {
  const t = m.teams[teamOf(p)];
  let best = hand[0];
  let bestScore = Infinity;
  for (const c of hand) {
    // usefulness in the hand: neighbours of the same suit, pairs of the same rank, fits on a meld of the team
    let keep = 0;
    for (const o of hand) {
      if (o === c) continue;
      if (rankOf(o) === rankOf(c) && !isWildCard(c)) keep += 3;
      if (!isJoker(o) && !isJoker(c) && suitOf(o) === suitOf(c) && Math.abs(rankOf(o) - rankOf(c)) <= 2 && !isWildCard(c)) keep += 2.5;
    }
    for (const meld of t.melds) if (attach(meld, [c])) keep += 8;
    if (isWildCard(c)) keep += 12;
    const risk = level === "easy" ? 0 : danger(m, p, c);
    const score = keep + risk * (level === "hard" ? 1 : 0.6) + pts(c) * 0.05;
    if (score < bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

/** Should Hops take the discard pile? Only when it is usable and (for a smart Hops) worth the cards. */
export function wantsDiscard(m: Match, p: number, level: Level): boolean {
  const use = discardUses(m, p);
  if (!use) return false;
  const size = m.discard.length;
  if (level === "easy") return size <= 3 && use.kind === "attach";
  if (level === "medium") return size <= 6 || use.kind === "attach";
  return size <= 10 || use.kind === "attach";
}

/** Play Hops's whole turn on a copy of the match: every action is applied through the same rules the player uses. */
export function botTurn(m: Match, level: Level): { events: string[] } {
  const p = m.turn;
  const events: string[] = [];
  if (m.phase === "draw") {
    if ((wantsDiscard(m, p, level) || !m.stock.length) && takeDiscard(m)) {
      events.push("takeDiscard");
      // the top card must be used first
      const top = m.mustUse!;
      const t = m.teams[teamOf(p)];
      let used = false;
      for (let i = 0; i < t.melds.length && !used; i++)
        if (attach(t.melds[i], [top]) && meldAttach(m, i, [top]).ok) used = true;
      if (!used) {
        const hand = m.hands[p];
        for (let i = 0; i < hand.length && !used; i++)
          for (let j = i + 1; j < hand.length && !used; j++) {
            const a = hand[i];
            const b = hand[j];
            if (a === top || b === top) continue;
            if (arrange([top, a, b]) && meldNew(m, [top, a, b]).ok) used = true;
          }
      }
    } else if (!drawStock(m)) {
      endStuck(m);
      return { events };
    } else events.push("draw");
  }
  if (m.phase !== "play") return { events };
  for (const a of planMelds(m, p, level)) {
    if (m.phase !== "play") return { events };
    const r = a.t === "attach" ? meldAttach(m, a.meld, a.cards) : meldNew(m, a.cards);
    if (!r.ok) break;
    events.push(a.t);
    if (r.closed) return { events };
  }
  if (m.phase !== "play") return { events };
  if (m.hands[p].length === 0) return { events };
  const pick = chooseDiscard(m, p, level);
  const r = discardCard(m, pick);
  if (!r.ok) {
    // not allowed (last card without a burraco): throw any other card, or keep going
    const other = m.hands[p].find((c) => c !== pick);
    if (other !== undefined) discardCard(m, other);
    else if (m.hands[p].length) discardCard(m, m.hands[p][0]);
  }
  events.push("discard");
  return { events };
}

// ---------------------------------------------------------------- Teach me

export type Lesson =
  | { kind: "takeDiscard" }
  | { kind: "draw" }
  | { kind: "attach"; meld: number; cards: Card[] }
  | { kind: "meld"; cards: Card[] }
  | { kind: "discard"; card: Card };

/** The next thing a good player would do for you, with the reason shown by the table. */
export function teach(m: Match, p: number = 0): Lesson | null {
  if (m.phase === "draw") {
    return wantsDiscard(m, p, "hard") || (!m.stock.length && discardUses(m, p)) ? { kind: "takeDiscard" } : { kind: "draw" };
  }
  if (m.phase !== "play") return null;
  const t = m.teams[teamOf(p)];
  const hand = m.hands[p];
  if (m.mustUse !== null) {
    const top = m.mustUse;
    for (let i = 0; i < t.melds.length; i++) if (attach(t.melds[i], [top])) return { kind: "attach", meld: i, cards: [top] };
    for (let i = 0; i < hand.length; i++)
      for (let j = i + 1; j < hand.length; j++)
        if (hand[i] !== top && hand[j] !== top && arrange([top, hand[i], hand[j]])) return { kind: "meld", cards: [top, hand[i], hand[j]] };
  }
  const plan = planMelds(m, p, "hard");
  if (plan.length) {
    const a = plan[0];
    return a.t === "attach" ? { kind: "attach", meld: a.meld, cards: a.cards } : { kind: "meld", cards: a.cards };
  }
  if (!hand.length) return null;
  return { kind: "discard", card: chooseDiscard(m, p, "hard") };
}

// ---------------------------------------------------------------- the whole game (used by the checks)

/** Total card count anywhere on the table (must stay 108). */
export function cardCount(m: Match): number {
  return (
    m.stock.length +
    m.discard.length +
    m.pozzetti.reduce((a, x) => a + x.length, 0) +
    m.hands.reduce((a, h) => a + h.length, 0) +
    m.teams.reduce((a, t) => a + t.melds.reduce((b, x) => b + x.cards.length, 0), 0)
  );
}
