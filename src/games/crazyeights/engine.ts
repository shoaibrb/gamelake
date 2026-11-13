/**
 * Crazy Eights and its family (Mau Mau, Makao, the "Action" rules people know from the shop-bought game),
 * for four positions: 0 you (bottom), 1 left, 2 top, 3 right; play goes 0 → 1 → 2 → 3 unless reversed.
 *
 * One engine, one rules table: what the wild card is, which cards make the next player draw, skip or
 * reverse, and (Makao) the Jack that demands a rank. The table server (tables/src/plugins/crazyeights.ts)
 * imports this file, so online games are checked by exactly these rules.
 */
import { makeDeck, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type RuleId = "classic" | "action" | "maumau" | "makao";
export type Level = "easy" | "medium" | "hard";

export type Rules = {
  id: RuleId;
  /** Cards dealt to each player. */
  deal: number;
  /** The rank that changes the suit (8, the Jack in Mau Mau, the Ace in Makao). */
  wild: number;
  /** The wild may go on any card (Makao's Ace still has to match the suit or rank). */
  wildOnAny: boolean;
  /** No wild on a wild (Mau Mau: "Jack on Jack" isn't allowed). */
  noWildOnWild: boolean;
  /** Ranks that make the next player draw, and how many. */
  draw: Record<number, number>;
  /** Makao: the King of hearts makes the next player draw 5, the King of spades the player before. */
  kings: boolean;
  /** The rank that skips the next player. */
  skip: number | null;
  /** Makao's 4: the next player may pass the wait on with another 4 (the waits add up). */
  skipStacks: boolean;
  /** The rank that reverses the direction of play. */
  reverse: number | null;
  /** Makao's Jack: demands a rank (5–10) from everyone until it comes back round. */
  demand: number | null;
  /** Cards drawn for not calling your last card. */
  penalty: number;
};

export const RULES: Record<RuleId, Rules> = {
  classic: { id: "classic", deal: 7, wild: 8, wildOnAny: true, noWildOnWild: false, draw: {}, kings: false, skip: null, skipStacks: false, reverse: null, demand: null, penalty: 2 },
  action: { id: "action", deal: 7, wild: 8, wildOnAny: true, noWildOnWild: false, draw: { 2: 2 }, kings: false, skip: 12, skipStacks: false, reverse: 1, demand: null, penalty: 2 },
  maumau: { id: "maumau", deal: 6, wild: 11, wildOnAny: true, noWildOnWild: true, draw: { 7: 2 }, kings: false, skip: 8, skipStacks: false, reverse: null, demand: null, penalty: 2 },
  makao: { id: "makao", deal: 5, wild: 1, wildOnAny: false, noWildOnWild: false, draw: { 2: 2, 3: 3 }, kings: true, skip: 4, skipStacks: true, reverse: null, demand: 11, penalty: 5 },
};
export const RULE_IDS: RuleId[] = ["classic", "action", "maumau", "makao"];

/** Ranks a Makao Jack may demand (no action cards). */
export const DEMANDABLE = [5, 6, 7, 8, 9, 10];

const KH = 1 * 13 + 12; // King of hearts
const KS = 0 * 13 + 12; // King of spades

export type Move =
  | { k: "play"; c: Card; suit?: number; ask?: number; call?: boolean }
  | { k: "draw" }
  | { k: "take" }
  | { k: "keep" };

/** Something that happened, for the screen to show and Hops to talk about. */
export type Ev =
  | { k: "play"; p: number; c: Card; suit?: number; ask?: number }
  | { k: "draw"; p: number; n: number; why: "turn" | "forced" | "penalty" | "demand" }
  | { k: "wait"; p: number; n: number }
  | { k: "skip"; p: number }
  | { k: "reverse"; dir: 1 | -1 }
  | { k: "call"; p: number }
  | { k: "forgot"; p: number; n: number }
  | { k: "keep"; p: number }
  | { k: "out"; p: number }
  | { k: "timeup" }
  | { k: "shuffle" };

export type Hand = {
  rules: RuleId;
  hands: Card[][];
  stock: Card[];
  pile: Card[];
  /** The suit to follow (a wild sets it; otherwise the top card's suit). */
  suit: number;
  turn: number;
  dir: 1 | -1;
  /** Cards the next player has to draw unless they answer with a draw card. */
  draw: number;
  /** Makao: turns the player to move has to sit out unless they answer with a 4. */
  wait: number;
  /** Turns each player still sits out. */
  sit: number[];
  /** Makao's demanded rank and who asked for it (until it comes back to them). */
  ask: { rank: number; by: number } | null;
  /** The card the player to move just drew and may still play. */
  drawn: Card | null;
  /** Players who called their last card and still hold exactly one. */
  called: boolean[];
  winner: number;
  turns: number;
  /** For the bots: suits a player didn't have when they had to draw. */
  lacks: number[][];
  ev: Ev[];
};

export const rulesOf = (h: Hand) => RULES[h.rules];
export const top = (h: Hand) => h.pile[h.pile.length - 1];
export const next = (h: Hand, p = h.turn, dir = h.dir) => (p + dir + 4) % 4;

export const isWild = (r: Rules, c: Card) => rankOf(c) === r.wild;
export const drawValue = (r: Rules, c: Card) => {
  if (r.kings && (c === KH || c === KS)) return 5;
  return r.draw[rankOf(c)] ?? 0;
};
export const isSkip = (r: Rules, c: Card) => r.skip !== null && rankOf(c) === r.skip;
export const isReverse = (r: Rules, c: Card) => r.reverse !== null && rankOf(c) === r.reverse;
export const isDemand = (r: Rules, c: Card) => r.demand !== null && rankOf(c) === r.demand;
/** A card with an effect (wild, draw, skip, reverse, demand). */
export const isAction = (r: Rules, c: Card) => isWild(r, c) || drawValue(r, c) > 0 || isSkip(r, c) || isReverse(r, c) || isDemand(r, c);

/** Card points left in a hand (classic scoring: the wild 50, picture cards 10, others their number). */
export function cardPoints(r: Rules, c: Card) {
  if (isWild(r, c)) return 50;
  const k = rankOf(c);
  return k >= 11 ? 10 : k;
}

/** A first card for the pile that has no effect. */
function plain(r: Rules, c: Card) {
  return !isAction(r, c);
}

export function newHand(ruleId: RuleId, rand: () => number, first = 0): Hand {
  const r = RULES[ruleId];
  let deck = shuffle(makeDeck(1), rand);
  const hands: Card[][] = [[], [], [], []];
  for (let i = 0; i < r.deal; i++) for (let p = 0; p < 4; p++) hands[p].push(deck.pop()!);
  // turn up cards until one has no effect; the others go back under the stock
  let up = deck.pop()!;
  const back: Card[] = [];
  while (!plain(r, up)) {
    back.push(up);
    up = deck.pop()!;
  }
  deck = [...back, ...deck];
  return {
    rules: ruleId,
    hands: hands.map(sortHand),
    stock: deck,
    pile: [up],
    suit: suitOf(up),
    turn: first,
    dir: 1,
    draw: 0,
    wait: 0,
    sit: [0, 0, 0, 0],
    ask: null,
    drawn: null,
    called: [false, false, false, false],
    winner: -1,
    turns: 0,
    lacks: [[], [], [], []],
    ev: [],
  };
}

/** Hands sorted by suit, then rank (♠ ♥ ♣ ♦ so the colours alternate). */
const SUIT_ORDER = [0, 1, 3, 2];
export function sortHand(cs: Card[]) {
  return cs.slice().sort((a, b) => SUIT_ORDER.indexOf(suitOf(a)) - SUIT_ORDER.indexOf(suitOf(b)) || rankOf(a) - rankOf(b));
}

/** Can `c` go on the pile right now (ignoring whose turn it is)? */
export function canPlay(h: Hand, c: Card) {
  const r = rulesOf(h);
  const t = top(h);
  if (h.draw > 0) {
    // answer a draw card with another draw card: same rank, or (Makao) same suit
    const v = drawValue(r, c);
    if (!v) return false;
    if (rankOf(c) === rankOf(t)) return true;
    return h.rules === "makao" && suitOf(c) === suitOf(t);
  }
  if (h.wait > 0) return isSkip(r, c);
  if (h.ask) return rankOf(c) === h.ask.rank || isDemand(r, c);
  if (isWild(r, c)) {
    if (r.noWildOnWild && isWild(r, t)) return false;
    if (r.wildOnAny) return true;
    return suitOf(c) === h.suit || rankOf(c) === rankOf(t);
  }
  return suitOf(c) === h.suit || (rankOf(c) === rankOf(t) && !(isWild(r, t) && h.suit !== suitOf(t)));
}

export function legalPlays(h: Hand, p: number) {
  if (h.winner >= 0 || h.turn !== p) return [];
  if (h.drawn !== null) return canPlay(h, h.drawn) ? [h.drawn] : [];
  return h.hands[p].filter((c) => canPlay(h, c));
}

/** What the player to move can do besides playing a card. */
export function options(h: Hand) {
  if (h.winner >= 0) return { draw: false, take: false, keep: false };
  if (h.draw > 0 || h.wait > 0) return { draw: false, take: true, keep: false };
  if (h.drawn !== null) return { draw: false, take: false, keep: true };
  return { draw: true, take: false, keep: false };
}

function takeCards(h: Hand, p: number, n: number, ev: Ev[]) {
  for (let i = 0; i < n; i++) {
    if (!h.stock.length) {
      if (h.pile.length <= 1) break;
      const t = h.pile.pop()!;
      h.stock = shuffle(h.pile, Math.random);
      h.pile = [t];
      ev.push({ k: "shuffle" });
    }
    h.hands[p].push(h.stock.pop()!);
  }
  h.called[p] = false;
}

/** Hand the turn on to the next player who isn't sitting out. */
function pass(h: Hand, skip = 0) {
  let p = h.turn;
  for (let i = 0; i <= skip; i++) p = next(h, p);
  // players sitting out a Makao wait miss their turns
  for (let guard = 0; guard < 8 && h.sit[p] > 0; guard++) {
    h.sit[p]--;
    h.ev.push({ k: "skip", p });
    p = next(h, p);
  }
  // a Makao demand ends when it comes back round to whoever asked
  if (h.ask && p === h.ask.by) h.ask = null;
  h.turn = p;
  h.drawn = null;
  h.turns++;
  if (h.turns >= MAX_TURNS && h.winner < 0) {
    h.winner = leader(h);
    h.ev.push({ k: "timeup" });
    h.ev.push({ k: "out", p: h.winner });
  }
}

/** Apply a move for player `p`; null if it isn't legal. `rand` is only used to reshuffle the pile. */
export function apply(h0: Hand, p: number, m: Move): Hand | null {
  if (h0.winner >= 0 || h0.turn !== p) return null;
  const r = rulesOf(h0);
  const h: Hand = {
    ...h0,
    hands: h0.hands.map((x) => x.slice()),
    stock: h0.stock.slice(),
    pile: h0.pile.slice(),
    sit: h0.sit.slice(),
    called: h0.called.slice(),
    lacks: h0.lacks.map((x) => x.slice()),
    ev: [],
  };
  const o = options(h0);
  if (m.k === "take") {
    if (!o.take) return null;
    if (h.draw > 0) {
      const n = h.draw;
      h.draw = 0;
      takeCards(h, p, n, h.ev);
      h.ev.push({ k: "draw", p, n, why: "forced" });
    } else {
      const n = h.wait;
      h.wait = 0;
      // this turn is the first of the waits
      h.sit[p] += n - 1;
      h.ev.push({ k: "wait", p, n });
    }
    pass(h);
    return h;
  }
  if (m.k === "draw") {
    if (!o.draw) return null;
    const lackSuit = h.ask ? -1 : h.suit;
    takeCards(h, p, 1, h.ev);
    if (lackSuit >= 0 && !h.lacks[p].includes(lackSuit)) h.lacks[p].push(lackSuit);
    h.ev.push({ k: "draw", p, n: 1, why: h.ask ? "demand" : "turn" });
    const got = h.hands[p][h.hands[p].length - 1];
    h.hands[p] = sortHand(h.hands[p]);
    if (got !== undefined && canPlay(h, got)) h.drawn = got;
    else pass(h);
    return h;
  }
  if (m.k === "keep") {
    if (!o.keep) return null;
    h.ev.push({ k: "keep", p });
    pass(h);
    return h;
  }
  // play a card
  const c = m.c;
  if (!h.hands[p].includes(c) || !legalPlays(h0, p).includes(c)) return null;
  if (isWild(r, c) && !(Number.isInteger(m.suit) && m.suit! >= 0 && m.suit! < 4) && h.draw === 0) return null;
  if (isDemand(r, c) && m.ask !== undefined && m.ask !== 0 && !DEMANDABLE.includes(m.ask)) return null;
  h.hands[p] = h.hands[p].filter((x) => x !== c);
  h.pile.push(c);
  h.drawn = null;
  const ev: Ev = { k: "play", p, c };
  if (isWild(r, c)) {
    h.suit = m.suit!;
    ev.suit = m.suit;
  } else h.suit = suitOf(c);
  h.ev.push(ev);
  // the last card: call it, or draw the penalty
  const left = h.hands[p].length;
  if (left === 0) {
    h.winner = p;
    h.ev.push({ k: "out", p });
    return h;
  }
  if (left === 1) {
    if (m.call) {
      h.called[p] = true;
      h.ev.push({ k: "call", p });
    } else {
      takeCards(h, p, r.penalty, h.ev);
      h.hands[p] = sortHand(h.hands[p]);
      h.ev.push({ k: "forgot", p, n: r.penalty });
    }
  }
  // what the card does
  let skip = 0;
  const dv = drawValue(r, c);
  if (dv) {
    h.draw += dv;
    // Makao's King of spades hits the player before
    if (r.kings && c === KS) {
      h.dir = (h.dir === 1 ? -1 : 1) as 1 | -1;
      h.ev.push({ k: "reverse", dir: h.dir });
    }
  } else if (isSkip(r, c)) {
    if (r.skipStacks) h.wait += 1;
    else skip = 1;
  } else if (isReverse(r, c)) {
    h.dir = (h.dir === 1 ? -1 : 1) as 1 | -1;
    h.ev.push({ k: "reverse", dir: h.dir });
  }
  if (isDemand(r, c)) h.ask = m.ask ? { rank: m.ask, by: p } : null;
  if (skip) h.ev.push({ k: "skip", p: next(h, p) });
  pass(h, skip);
  // the King of spades turned play round only to hit the player before: turn it back for later
  if (r.kings && c === KS) h.dir = (h.dir === 1 ? -1 : 1) as 1 | -1;
  return h;
}

/** A hand that goes on too long (everyone keeps drawing): the fewest cards wins. */
export const MAX_TURNS = 240;
export function stalled(h: Hand) {
  return h.turns >= MAX_TURNS;
}
export function leader(h: Hand) {
  let best = 0;
  for (let p = 1; p < 4; p++) if (h.hands[p].length < h.hands[best].length) best = p;
  return best;
}

/* ------------------------------------------------------------------ */
/* Bots and Teach me                                                   */
/* ------------------------------------------------------------------ */

export type Why =
  | "stack"
  | "take"
  | "wait"
  | "demandMatch"
  | "demandNew"
  | "attack"
  | "match"
  | "switchSuit"
  | "dumpHigh"
  | "saveWild"
  | "wildNow"
  | "draw"
  | "playDrawn"
  | "keepDrawn"
  | "lastCard";

const count = (cs: Card[], f: (c: Card) => boolean) => cs.reduce((n, c) => n + (f(c) ? 1 : 0), 0);

/** The suit a player should ask for after a wild: the one they hold most of (not counting wilds). */
export function bestSuit(r: Rules, hand: Card[], avoid: number[] = []) {
  const n = [0, 1, 2, 3].map((s) => count(hand, (c) => suitOf(c) === s && !isWild(r, c)) * 10 + (avoid.includes(s) ? 3 : 0));
  let best = 0;
  for (let s = 1; s < 4; s++) if (n[s] > n[best]) best = s;
  return best;
}

/** The rank a Makao Jack should demand: one of 5–10 the player holds most of, or none. */
export function bestAsk(hand: Card[]) {
  let best = 0;
  let bn = 0;
  for (const k of DEMANDABLE) {
    const n = count(hand, (c) => rankOf(c) === k);
    if (n > bn) {
      bn = n;
      best = k;
    }
  }
  return bn >= 1 ? best : 0;
}

type Pick = { m: Move; why: Why };

/** How good a card is to play now, for the brains (higher is better). */
function scoreCard(h: Hand, p: number, c: Card, level: Level): number {
  const r = rulesOf(h);
  const mine = h.hands[p];
  const after = mine.filter((x) => x !== c);
  const nxt = next(h, p);
  const nxtCards = h.hands[nxt].length;
  let s = 0;
  // keep options: playing into a suit you hold many of
  const suitLeft = count(after, (x) => suitOf(x) === suitOf(c));
  s += suitLeft * 3;
  // get rid of high cards (they count against you)
  s += cardPoints(r, c) / 6;
  if (isWild(r, c)) {
    // a wild is your escape: keep it until late, unless it's all you can do
    s -= level === "hard" ? 40 : 18;
    if (after.length === 0) s += 60;
  }
  // with two cards left, play the other one and keep the wild: it always fits as the last card
  if (after.length === 1 && isWild(r, after[0]) && !isWild(r, c)) s += 40;
  const attack = drawValue(r, c) > 0 || isSkip(r, c) || (isReverse(r, c) && h.dir === 1);
  if (attack) {
    // hit the next player when they're close to going out; otherwise a draw card is worth more kept, to
    // pass a draw on when one comes your way
    s += nxtCards <= 2 ? 30 : nxtCards <= 4 ? 12 : drawValue(r, c) > 0 ? -8 : 2;
    if (level === "hard" && after.length <= 2) s += 10;
  }
  if (isDemand(r, c)) {
    // only demand a rank you hold two of (or that takes you out next)
    const k = bestAsk(after);
    const n = k ? count(after, (x) => rankOf(x) === k) : 0;
    s += n >= 2 || after.length <= 2 ? 8 : -14;
  }
  // hard: lead into a suit the next player is known to lack
  if (level === "hard" && !isWild(r, c) && h.lacks[nxt].includes(suitOf(c))) s += 9;
  return s;
}

/** Hops' (and friends') move for player `p`. Teach me uses the hard brain with the reason. */
export function choose(h: Hand, p: number, level: Level, rand: () => number): Pick {
  const r = rulesOf(h);
  const legal = legalPlays(h, p);
  const mine = h.hands[p];
  const call = (c: Card) => {
    if (mine.length !== 2) return false;
    const miss = level === "easy" ? 0.3 : level === "medium" ? 0.08 : 0;
    return rand() >= miss || !mine.includes(c);
  };
  const play = (c: Card, why: Why): Pick => {
    const after = mine.filter((x) => x !== c);
    const m: Move = { k: "play", c, call: call(c) };
    if (isWild(r, c) && h.draw === 0) m.suit = bestSuit(r, after, level === "hard" ? h.lacks[next(h, p)] : []);
    if (isDemand(r, c)) {
      const k = bestAsk(after);
      m.ask = k && (count(after, (x) => rankOf(x) === k) >= 2 || after.length <= 2) ? k : 0;
    }
    return { m, why: mine.length === 2 ? "lastCard" : why };
  };
  if (h.drawn !== null) {
    if (legal.length) {
      // hard keeps a drawn wild while the hand is still big
      if (level === "hard" && isWild(r, h.drawn) && mine.length > 4) return { m: { k: "keep" }, why: "keepDrawn" };
      return play(h.drawn, "playDrawn");
    }
    return { m: { k: "keep" }, why: "keepDrawn" };
  }
  if (h.draw > 0) {
    if (legal.length && (level !== "easy" || rand() < 0.7)) return play(legal[0], "stack");
    return { m: { k: "take" }, why: "take" };
  }
  if (h.wait > 0) {
    if (legal.length && (level !== "easy" || rand() < 0.7)) return play(legal[0], "stack");
    return { m: { k: "take" }, why: "wait" };
  }
  if (!legal.length) return { m: { k: "draw" }, why: "draw" };
  if (level === "easy") {
    const c = legal[Math.floor(rand() * legal.length)];
    return play(c, "match");
  }
  if (h.ask) {
    const match = legal.filter((c) => rankOf(c) === h.ask!.rank);
    if (match.length) return play(match[0], "demandMatch");
    return play(legal[0], "demandNew");
  }
  let best = legal[0];
  let bs = -Infinity;
  for (const c of legal) {
    const s = scoreCard(h, p, c, level) + (level === "medium" ? rand() * 6 : rand() * 0.5);
    if (s > bs) {
      bs = s;
      best = c;
    }
  }
  const nxtCards = h.hands[next(h, p)].length;
  const why: Why = isWild(r, best)
    ? mine.length <= 2
      ? "wildNow"
      : "saveWild"
    : drawValue(r, best) > 0 || isSkip(r, best) || isReverse(r, best)
      ? nxtCards <= 4
        ? "attack"
        : "match"
      : isDemand(r, best)
        ? "demandNew"
        : suitOf(best) !== h.suit
          ? "switchSuit"
          : cardPoints(r, best) >= 10
            ? "dumpHigh"
            : "match";
  return play(best, why);
}

/** Teach me: the move Hops would make for you, and why. */
export function advise(h: Hand, p: number): Pick {
  return choose(h, p, "hard", () => 0.5);
}
