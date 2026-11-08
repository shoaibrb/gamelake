/**
 * Briscola on the Italian 40-card deck. Card ids 0–39: suit = id / 10 (0 coins, 1 cups, 2 swords, 3 clubs),
 * rank = id % 10 + 1 (1 ace, 2–7, 8 knave, 9 knight, 10 king).
 *
 * Rules as built: 3 cards each, the card turned up under the deck names the trump suit (the "briscola"); the
 * leader plays any card, the others follow with any card (no duty to follow suit); the highest trump wins, else
 * the highest card of the led suit; the winner takes the cards, draws first and leads. Order of strength:
 * A, 3, K, Knight, Knave, 7, 6, 5, 4, 2. Points: A 11, 3 10, K 4, Knight 3, Knave 2, the rest 0 (120 in all).
 * Two players (91+ wins, 60–60 draws) or four in partners (seats 0+2 against 1+3, 61+ wins). When the deck is
 * gone the last three tricks are played out; whoever draws last gets the turned-up trump card.
 */
export type Card = number;
export type Level = "easy" | "medium" | "hard";

export const suitOf = (c: Card) => Math.floor(c / 10);
export const rankOf = (c: Card) => (c % 10) + 1;
const PTS = [0, 11, 0, 10, 0, 0, 0, 0, 2, 3, 4];
const POWER = [0, 9, 0, 8, 1, 2, 3, 4, 5, 6, 7];
export const pts = (c: Card) => PTS[rankOf(c)];
export const power = (c: Card) => POWER[rankOf(c)];
export const teamOf = (players: number, seat: number) => (players === 4 ? seat % 2 : seat);

export type Play = { seat: number; card: Card };
export type Result = {
  /** Winning team (2 players: the seat; 4 players: 0 = seats 0+2, 1 = seats 1+3), or null for a draw. */
  winner: number | null;
  /** Points per team. */
  score: [number, number];
};
export type Match = {
  seed: number;
  players: number;
  /** Seat to play; -1 while a full trick waits to be resolved. */
  turn: number;
  trick: Play[];
  hands: Card[][];
  /** Draw from the front; the last card is the turned-up trump card. */
  stock: Card[];
  trump: Card;
  trumpSuit: number;
  /** Points taken per seat (a team's total is the sum of its seats). */
  taken: number[];
  /** Cards taken per seat, in order. */
  won: Card[][];
  phase: "play" | "resolve" | "over";
  last: { plays: Play[]; winner: number; points: number } | null;
  result: Result | null;
};

const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export function clone(m: Match): Match {
  return {
    ...m,
    trick: m.trick.map((p) => ({ ...p })),
    hands: m.hands.map((h) => h.slice()),
    stock: m.stock.slice(),
    taken: m.taken.slice(),
    won: m.won.map((w) => w.slice()),
    last: m.last ? { ...m.last, plays: m.last.plays.map((p) => ({ ...p })) } : null,
    result: m.result ? { ...m.result, score: [...m.result.score] as [number, number] } : null,
  };
}

export function sortHand(h: Card[], trumpSuit = -1): Card[] {
  // trumps last, then by suit, strongest first inside a suit
  const key = (c: Card) => (suitOf(c) === trumpSuit ? 4 : suitOf(c)) * 100 - power(c);
  return h.slice().sort((a, b) => key(a) - key(b));
}

export function newMatch(seed: number, players: number, first = 0): Match {
  const n = players === 4 ? 4 : 2;
  const r = rng(seed);
  const deck = Array.from({ length: 40 }, (_, i) => i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const hands: Card[][] = Array.from({ length: n }, () => []);
  for (let k = 0; k < 3; k++) for (let p = 0; p < n; p++) hands[p].push(deck.shift()!);
  const trump = deck[deck.length - 1];
  return {
    seed,
    players: n,
    turn: first % n,
    trick: [],
    hands,
    stock: deck,
    trump,
    trumpSuit: suitOf(trump),
    taken: Array(n).fill(0),
    won: Array.from({ length: n }, () => []),
    phase: "play",
    last: null,
    result: null,
  };
}

/** Seat that wins a (complete or partial) trick. */
export function winnerOf(trick: Play[], trumpSuit: number): number {
  let best = trick[0];
  for (let i = 1; i < trick.length; i++) {
    const p = trick[i];
    if (suitOf(p.card) === suitOf(best.card)) {
      if (power(p.card) > power(best.card)) best = p;
    } else if (suitOf(p.card) === trumpSuit && suitOf(best.card) !== trumpSuit) best = p;
  }
  return best.seat;
}

export const teamPoints = (m: Match): [number, number] => {
  const s: [number, number] = [0, 0];
  m.taken.forEach((p, i) => (s[teamOf(m.players, i)] += p));
  return s;
};

/** Plays a card from the hand of the seat to move. A full trick waits (phase "resolve") for `resolve`. */
export function playCard(m: Match, card: Card): boolean {
  if (m.phase !== "play" || m.turn < 0) return false;
  const h = m.hands[m.turn];
  const i = h.indexOf(card);
  if (i < 0) return false;
  h.splice(i, 1);
  m.trick.push({ seat: m.turn, card });
  if (m.trick.length === m.players) {
    m.phase = "resolve";
    m.turn = -1;
  } else m.turn = (m.turn + 1) % m.players;
  return true;
}

/** Gives the trick to its winner, deals the new cards (winner first) and sets the next leader or the end. */
export function resolve(m: Match): boolean {
  if (m.phase !== "resolve") return false;
  const w = winnerOf(m.trick, m.trumpSuit);
  const points = m.trick.reduce((a, p) => a + pts(p.card), 0);
  m.taken[w] += points;
  m.trick.forEach((p) => m.won[w].push(p.card));
  m.last = { plays: m.trick.map((p) => ({ ...p })), winner: w, points };
  m.trick = [];
  for (let k = 0; k < m.players && m.stock.length; k++) m.hands[(w + k) % m.players].push(m.stock.shift()!);
  if (m.hands.every((h) => !h.length)) {
    m.phase = "over";
    m.turn = -1;
    const score = teamPoints(m);
    m.result = { winner: score[0] === score[1] ? null : score[0] > score[1] ? 0 : 1, score };
  } else {
    m.phase = "play";
    m.turn = w;
  }
  return true;
}

// ---------------------------------------------------------------------------------------------------
// Hops

/** Cards the seat cannot see: not in its hand, not taken, not on the table, and not the turned-up trump while it is in the deck. */
export function unseen(m: Match, seat: number): Card[] {
  const seen = new Set<Card>(m.hands[seat]);
  m.won.forEach((w) => w.forEach((c) => seen.add(c)));
  m.trick.forEach((p) => seen.add(p.card));
  if (m.stock.includes(m.trump)) seen.add(m.trump);
  const out: Card[] = [];
  for (let c = 0; c < 40; c++) if (!seen.has(c)) out.push(c);
  return out;
}

/** Self-play tuned (about 60% against the first guess): how much a card is worth keeping. */
export const TUNE = { k: 1.5, tb: 8, tp: 1.2, np: 1.2 };
const keep = (c: Card, trumpSuit: number) => (suitOf(c) === trumpSuit ? TUNE.tb + power(c) * TUNE.tp : power(c) * TUNE.np);

/** Chance that a card of the unseen set held by a later player beats `c` (given the cards already in the trick). */
function beatChance(m: Match, seat: number, trick: Play[], c: Card, known: Card[], handsBehind: number): number {
  if (handsBehind <= 0) return 0;
  const t = trick.concat([{ seat, card: c }]);
  const base = winnerOf(t, m.trumpSuit);
  if (base !== seat) return 1;
  let beat = 0;
  for (const u of known) if (winnerOf(t.concat([{ seat: -1, card: u }]), m.trumpSuit) === -1) beat++;
  const f = known.length ? beat / known.length : 0.4;
  return 1 - Math.pow(1 - f, Math.min(handsBehind, 3));
}

/** Estimated value (for the seat's team, in points) of playing `c` now. */
function value(m: Match, seat: number, c: Card, level: Level, known: Card[]): number {
  const n = m.players;
  const me = teamOf(n, seat);
  const tp = m.trick.reduce((a, p) => a + pts(p.card), 0) + pts(c);
  const behind = n - m.trick.length - 1;
  const w = winnerOf(m.trick.concat([{ seat, card: c }]), m.trumpSuit);
  const p = behind === 0 ? 0 : level === "easy" ? 0.5 : beatChance(m, seat, m.trick, c, known, behind);
  let gain: number;
  if (!m.trick.length) gain = (1 - 2 * p) * (pts(c) + 2);
  else if (teamOf(n, w) === me) gain = tp * (1 - 2 * p);
  else gain = -tp * (behind === 0 ? 1 : 0.85);
  return gain - keep(c, m.trumpSuit) * TUNE.k;
}

/** Perfect play for the last tricks of a two-player game once the other hand is known: the best card for `seat`. */
function solve(m: Match, seat: number, other: Card[]): Card {
  const opp = 1 - seat;
  const go = (h: [Card[], Card[]], trick: Play[], turn: number): number => {
    // points for `seat` minus points for the other player from here on
    if (trick.length === 2) {
      const w = winnerOf(trick, m.trumpSuit);
      const p = trick.reduce((a, x) => a + pts(x.card), 0);
      const d = w === seat ? p : -p;
      return !h[0].length && !h[1].length ? d : d + go(h, [], w);
    }
    let bestV = turn === seat ? -1e9 : 1e9;
    for (const c of h[turn]) {
      const nh: [Card[], Card[]] = [h[0].slice(), h[1].slice()];
      nh[turn].splice(nh[turn].indexOf(c), 1);
      const v = go(nh, trick.concat([{ seat: turn, card: c }]), 1 - turn);
      if (turn === seat ? v > bestV : v < bestV) bestV = v;
    }
    return bestV;
  };
  const hands: [Card[], Card[]] = [[], []];
  hands[seat] = m.hands[seat].slice();
  hands[opp] = other.slice();
  let bc = hands[seat][0];
  let bv = -1e9;
  for (const c of hands[seat]) {
    const nh: [Card[], Card[]] = [hands[0].slice(), hands[1].slice()];
    nh[seat].splice(nh[seat].indexOf(c), 1);
    const v = go(nh, m.trick.concat([{ seat, card: c }]), opp);
    if (v > bv) {
      bv = v;
      bc = c;
    }
  }
  return bc;
}

export type Choice = { card: Card; kind: "lead" | "leadPts" | "trump" | "higher" | "partner" | "cheap" | "save" };

/** The card Hops plays (and Teach me shows). */
export function choose(m: Match, seat: number, level: Level): Choice {
  const known = unseen(m, seat);
  let card: Card | null = null;
  if (level === "hard" && m.players === 2 && m.stock.length === 0 && known.length === m.hands[1 - seat].length) card = solve(m, seat, known);
  if (card === null) card = best(m, seat, level, known);
  return { card, kind: kindOf(m, seat, card) };
}

function best(m: Match, seat: number, level: Level, known: Card[]): Card {
  const hand = m.hands[seat];
  if (level === "easy" && Math.random() < 0.5) return hand[Math.floor(Math.random() * hand.length)];
  let bc = hand[0];
  let bv = -1e9;
  for (const c of hand) {
    const v = value(m, seat, c, level, known) + (level === "easy" ? (Math.random() - 0.5) * 4 : 0);
    if (v > bv) {
      bv = v;
      bc = c;
    }
  }
  return bc;
}

function kindOf(m: Match, seat: number, c: Card): Choice["kind"] {
  if (!m.trick.length) return pts(c) === 0 && suitOf(c) !== m.trumpSuit ? "lead" : "leadPts";
  const t = m.trick.concat([{ seat, card: c }]);
  const w = winnerOf(t, m.trumpSuit);
  const mine = teamOf(m.players, w) === teamOf(m.players, seat);
  const before = winnerOf(m.trick, m.trumpSuit);
  const onTable = m.trick.reduce((a, p) => a + pts(p.card), 0);
  if (mine && teamOf(m.players, before) === teamOf(m.players, seat) && before !== seat) return "partner";
  if (mine) return suitOf(c) === m.trumpSuit && suitOf(m.trick[0].card) !== m.trumpSuit ? "trump" : "higher";
  return onTable > 0 ? "save" : "cheap";
}

/** One whole move for Hops: plays his card and, if the trick is full, resolves it. */
export function botMove(m: Match, level: Level): Choice | null {
  if (m.phase !== "play") return null;
  const ch = choose(m, m.turn, level);
  if (!playCard(m, ch.card)) return null;
  return ch;
}

export function teach(m: Match, seat: number): Choice | null {
  if (m.phase !== "play" || m.turn !== seat) return null;
  const mm = clone(m);
  return choose(mm, seat, "medium");
}
