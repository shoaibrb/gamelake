/**
 * Tressette on the Italian 40-card deck. Card ids 0–39: suit = id / 10 (0 coins, 1 cups, 2 swords, 3 clubs),
 * rank = id % 10 + 1 (1 ace, 2–7, 8 knave, 9 knight, 10 king).
 *
 * Rules as built: 10 cards each, no trump. The leader plays any card; the winner of a trick is the highest card of the suit led.
 * Strength: 3, 2, A, K, Knight, Knave, 7, 6, 5, 4. Two players draw from the deck after every trick (winner first) and may play any
 * card while it lasts; once the deck is gone, and always with four players, you must follow suit when you can.
 * Points are counted in thirds: Ace = 1 point (3 thirds); 3, 2, K, Knight and Knave = a third each; the last trick = 1 point
 * (35 thirds in all). Each team rounds its deal down to whole points (so a deal is worth 11 in all), and the first to the target
 * (21, or 11 for a short game) wins. Two players, or four in partners (seats 0+2 against 1+3).
 */
export type Card = number;
export type Level = "easy" | "medium" | "hard";

export const suitOf = (c: Card) => Math.floor(c / 10);
export const rankOf = (c: Card) => (c % 10) + 1;
const THIRDS = [0, 3, 1, 1, 0, 0, 0, 0, 1, 1, 1];
const POWER = [0, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7];
/** Value of a card in thirds of a point. */
export const thirds = (c: Card) => THIRDS[rankOf(c)];
export const power = (c: Card) => POWER[rankOf(c)];
export const teamOf = (players: number, seat: number) => (players === 4 ? seat % 2 : seat);
export const LAST_TRICK = 3;
export const TARGET = 21;

export type Play = { seat: number; card: Card };
export type DealScore = {
  /** Thirds per team, last trick included. */
  thirds: [number, number];
  /** Whole points per team (thirds rounded down). */
  pts: [number, number];
  /** Team that won the last trick. */
  lastTrick: number;
};
export type Result = { winner: number | null; score: [number, number] };
export type Match = {
  seed: number;
  players: number;
  target: number;
  /** Seat that leads the first deal; later deals rotate. */
  first: number;
  deal: number;
  /** Seat to play; -1 while a full trick waits to be resolved. */
  turn: number;
  trick: Play[];
  hands: Card[][];
  stock: Card[];
  /** Thirds taken per seat in this deal. */
  taken: number[];
  /** Cards taken per seat in this deal. */
  won: Card[][];
  /** Match points per team. */
  totals: [number, number];
  phase: "play" | "resolve" | "dealover" | "over";
  last: { plays: Play[]; winner: number; thirds: number } | null;
  lastDeal: DealScore | null;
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
    totals: [...m.totals] as [number, number],
    last: m.last ? { ...m.last, plays: m.last.plays.map((p) => ({ ...p })) } : null,
    lastDeal: m.lastDeal ? { thirds: [...m.lastDeal.thirds] as [number, number], pts: [...m.lastDeal.pts] as [number, number], lastTrick: m.lastDeal.lastTrick } : null,
    result: m.result ? { ...m.result, score: [...m.result.score] as [number, number] } : null,
  };
}

export function sortHand(h: Card[]): Card[] {
  // by suit, strongest first inside a suit
  return h.slice().sort((a, b) => suitOf(a) * 100 - power(a) - (suitOf(b) * 100 - power(b)));
}

function dealCards(m: Match) {
  const n = m.players;
  const r = rng(m.seed + m.deal * 104729);
  const deck = Array.from({ length: 40 }, (_, i) => i);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  m.hands = Array.from({ length: n }, () => []);
  for (let k = 0; k < 10; k++) for (let p = 0; p < n; p++) m.hands[p].push(deck.shift()!);
  m.stock = deck;
}

export function newMatch(seed: number, players: number, first = 0, target = TARGET): Match {
  const n = players === 4 ? 4 : 2;
  const m: Match = {
    seed,
    players: n,
    target,
    first: first % n,
    deal: 1,
    turn: first % n,
    trick: [],
    hands: [],
    stock: [],
    taken: Array(n).fill(0),
    won: Array.from({ length: n }, () => []),
    totals: [0, 0],
    phase: "play",
    last: null,
    lastDeal: null,
    result: null,
  };
  dealCards(m);
  return m;
}

/** After a "dealover": the next deal, led by the next seat. */
export function nextDeal(m: Match): boolean {
  if (m.phase !== "dealover") return false;
  m.deal++;
  m.taken = Array(m.players).fill(0);
  m.won = Array.from({ length: m.players }, () => []);
  m.last = null;
  m.trick = [];
  m.phase = "play";
  m.turn = (m.first + m.deal - 1) % m.players;
  dealCards(m);
  return true;
}

/** Seat that wins a (complete or partial) trick: the highest card of the suit led. */
export function winnerOf(trick: Play[]): number {
  let best = trick[0];
  for (let i = 1; i < trick.length; i++) {
    const p = trick[i];
    if (suitOf(p.card) === suitOf(best.card) && power(p.card) > power(best.card)) best = p;
  }
  return best.seat;
}

/** The cards the seat may play now: you must follow suit once the deck is gone (always with four players). */
export function legal(m: Match, seat: number): Card[] {
  const h = m.hands[seat] ?? [];
  if (!m.trick.length || m.stock.length) return h.slice();
  const s = suitOf(m.trick[0].card);
  const same = h.filter((c) => suitOf(c) === s);
  return same.length ? same : h.slice();
}

export const teamThirds = (m: Match): [number, number] => {
  const s: [number, number] = [0, 0];
  m.taken.forEach((p, i) => (s[teamOf(m.players, i)] += p));
  return s;
};

/** Plays a card from the hand of the seat to move. A full trick waits (phase "resolve") for `resolve`. */
export function playCard(m: Match, card: Card): boolean {
  if (m.phase !== "play" || m.turn < 0) return false;
  if (!legal(m, m.turn).includes(card)) return false;
  const h = m.hands[m.turn];
  h.splice(h.indexOf(card), 1);
  m.trick.push({ seat: m.turn, card });
  if (m.trick.length === m.players) {
    m.phase = "resolve";
    m.turn = -1;
  } else m.turn = (m.turn + 1) % m.players;
  return true;
}

/** Gives the trick to its winner, deals the new cards (winner first) and sets the next leader, or ends the deal. */
export function resolve(m: Match): boolean {
  if (m.phase !== "resolve") return false;
  const w = winnerOf(m.trick);
  const t = m.trick.reduce((a, p) => a + thirds(p.card), 0);
  m.taken[w] += t;
  m.trick.forEach((p) => m.won[w].push(p.card));
  m.last = { plays: m.trick.map((p) => ({ ...p })), winner: w, thirds: t };
  m.trick = [];
  for (let k = 0; k < m.players && m.stock.length; k++) m.hands[(w + k) % m.players].push(m.stock.shift()!);
  if (m.hands.every((h) => !h.length)) {
    m.taken[w] += LAST_TRICK;
    const tt = teamThirds(m);
    const pts: [number, number] = [Math.floor(tt[0] / 3), Math.floor(tt[1] / 3)];
    m.lastDeal = { thirds: tt, pts, lastTrick: teamOf(m.players, w) };
    m.totals = [m.totals[0] + pts[0], m.totals[1] + pts[1]];
    m.turn = -1;
    const [a, b] = m.totals;
    if (Math.max(a, b) >= m.target && a !== b) {
      m.phase = "over";
      m.result = { winner: a > b ? 0 : 1, score: [a, b] };
    } else m.phase = "dealover";
  } else {
    m.phase = "play";
    m.turn = w;
  }
  return true;
}

// ---------------------------------------------------------------------------------------------------
// Hops

/** Cards the seat cannot see: not in its hand, not taken, not on the table. */
export function unseen(m: Match, seat: number): Card[] {
  const seen = new Set<Card>(m.hands[seat]);
  m.won.forEach((w) => w.forEach((c) => seen.add(c)));
  m.trick.forEach((p) => seen.add(p.card));
  const out: Card[] = [];
  for (let c = 0; c < 40; c++) if (!seen.has(c)) out.push(c);
  return out;
}

export const TUNE = { k: 0.9, np: 0.5, tp: 1.4 };
const keep = (c: Card) => power(c) * TUNE.np + thirds(c) * TUNE.tp;

/** Chance that a player still to come beats `c` (given the cards already in the trick). */
function beatChance(m: Match, seat: number, c: Card, known: Card[], behind: number): number {
  if (behind <= 0) return 0;
  const t = m.trick.concat([{ seat, card: c }]);
  if (winnerOf(t) !== seat) return 1;
  let beat = 0;
  for (const u of known) if (suitOf(u) === suitOf(c) && power(u) > power(c)) beat++;
  const f = known.length ? beat / known.length : 0.3;
  // a later player may also be forced to follow suit, which makes a beating card more likely to appear
  return 1 - Math.pow(1 - f, Math.min(behind, 3));
}

/** Is `c` a card nobody can beat in its suit any more (given what the seat can see)? */
export function isMaster(m: Match, seat: number, c: Card, known: Card[]): boolean {
  return !known.some((u) => suitOf(u) === suitOf(c) && power(u) > power(c));
}

function value(m: Match, seat: number, c: Card, level: Level, known: Card[]): number {
  const n = m.players;
  const me = teamOf(n, seat);
  const tt = m.trick.reduce((a, p) => a + thirds(p.card), 0) + thirds(c);
  const behind = n - m.trick.length - 1;
  const w = winnerOf(m.trick.concat([{ seat, card: c }]));
  const p = behind === 0 ? 0 : level === "easy" ? 0.5 : beatChance(m, seat, c, known, behind);
  let gain: number;
  if (!m.trick.length) {
    // leading: a sure winner collects the trick; a weak card is a cheap way to find out what they have
    const win = isMaster(m, seat, c, known) ? 1 : 1 - p;
    gain = (win * 2 - 1) * (thirds(c) + 1.2);
    if (m.stock.length) gain += win * 0.8; // winning with cards in the deck means drawing first
  } else if (teamOf(n, w) === me) gain = tt * (1 - 2 * p) + (m.stock.length ? 0.4 : 0);
  else gain = -tt * (behind === 0 ? 1 : 0.85);
  // spare cards of a suit nobody can beat later are worth keeping for the end
  return gain - keep(c) * TUNE.k;
}

/** Perfect play for the last tricks of a two-player game once the other hand is known: the best card for `seat`. */
function solve(m: Match, seat: number, other: Card[]): Card {
  const opp = 1 - seat;
  const hands: [Card[], Card[]] = [[], []];
  hands[seat] = m.hands[seat].slice();
  hands[opp] = other.slice();
  const go = (h: [Card[], Card[]], trick: Play[], turn: number, alpha: number, beta: number): number => {
    // thirds for `seat` minus thirds for the other player from here on
    if (trick.length === 2) {
      const w = winnerOf(trick);
      const p = trick.reduce((a, x) => a + thirds(x.card), 0);
      const done = !h[0].length && !h[1].length;
      const d = (w === seat ? 1 : -1) * (p + (done ? LAST_TRICK : 0));
      return done ? d : d + go(h, [], w, alpha - d, beta - d);
    }
    let cards = h[turn];
    if (trick.length) {
      const s = suitOf(trick[0].card);
      const same = cards.filter((c) => suitOf(c) === s);
      if (same.length) cards = same;
    }
    let bestV = turn === seat ? -1e9 : 1e9;
    for (const c of cards) {
      const nh: [Card[], Card[]] = [h[0].slice(), h[1].slice()];
      nh[turn].splice(nh[turn].indexOf(c), 1);
      const v = go(nh, trick.concat([{ seat: turn, card: c }]), 1 - turn, alpha, beta);
      if (turn === seat) {
        if (v > bestV) bestV = v;
        if (bestV > alpha) alpha = bestV;
      } else {
        if (v < bestV) bestV = v;
        if (bestV < beta) beta = bestV;
      }
      if (alpha >= beta) break;
    }
    return bestV;
  };
  const cards = legal(m, seat);
  let bc = cards[0];
  let bv = -1e9;
  for (const c of cards) {
    const nh: [Card[], Card[]] = [hands[0].slice(), hands[1].slice()];
    nh[seat].splice(nh[seat].indexOf(c), 1);
    const v = go(nh, m.trick.concat([{ seat, card: c }]), opp, -1e9, 1e9);
    if (v > bv) {
      bv = v;
      bc = c;
    }
  }
  return bc;
}

export type Choice = { card: Card; kind: "master" | "lead" | "win" | "partner" | "feed" | "cheap" | "save" | "forced" };

/** The medium card for the seat: the heuristic alone (also the policy inside Hard's look-aheads). */
function heur(m: Match, seat: number, level: Level, known: Card[]): Card {
  const cards = legal(m, seat);
  if (level === "easy" && Math.random() < 0.5) return cards[Math.floor(Math.random() * cards.length)];
  let bc = cards[0];
  let bv = -1e9;
  for (const c of cards) {
    const v = value(m, seat, c, level, known) + (level === "easy" ? (Math.random() - 0.5) * 3 : 0);
    if (v > bv) {
      bv = v;
      bc = c;
    }
  }
  return bc;
}

/** Plays the rest of the deal with the heuristic for everyone; thirds (team of `seat` minus the other) from here on. */
function rollout(m: Match, seat: number): number {
  const me = teamOf(m.players, seat);
  const before = teamThirds(m);
  let guard = 200;
  while (m.phase !== "dealover" && m.phase !== "over" && guard--) {
    if (m.phase === "resolve") {
      resolve(m);
      continue;
    }
    const known = unseen(m, m.turn);
    playCard(m, heur(m, m.turn, "medium", known));
  }
  const t = m.lastDeal ? m.lastDeal.thirds : teamThirds(m);
  return t[me] - before[me] - (t[1 - me] - before[1 - me]);
}

const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Hard: deal the hidden cards at random a number of times, play each deal out, and pick the card that does best on average. */
function sampled(m: Match, seat: number, known: Card[], runs: number): Card {
  const cards = legal(m, seat);
  if (cards.length === 1) return cards[0];
  const score = new Map<Card, number>(cards.map((c) => [c, 0]));
  for (let r = 0; r < runs; r++) {
    const hidden = shuffle(known.slice());
    const base = clone(m);
    // the other hands get random cards from the unseen set, the rest becomes the deck
    let at = 0;
    for (let p = 0; p < m.players; p++) {
      if (p === seat) continue;
      base.hands[p] = hidden.slice(at, at + m.hands[p].length);
      at += m.hands[p].length;
    }
    base.stock = hidden.slice(at);
    // a player who has already shown they cannot follow a suit is not modelled: good enough for a guess
    for (const c of cards) {
      const mm = clone(base);
      if (!playCard(mm, c)) continue;
      score.set(c, score.get(c)! + rollout(mm, seat));
    }
  }
  let bc = cards[0];
  let bv = -1e9;
  for (const c of cards) {
    const v = score.get(c)!;
    if (v > bv) {
      bv = v;
      bc = c;
    }
  }
  return bc;
}

/** The card Hops plays (and Teach me shows). */
export function choose(m: Match, seat: number, level: Level): Choice {
  const known = unseen(m, seat);
  let card: Card | null = null;
  if (legal(m, seat).length === 1) card = legal(m, seat)[0];
  else if (level === "hard" && m.players === 2 && !m.stock.length && m.hands[seat].length <= 6 && known.length === m.hands[1 - seat].length) card = solve(m, seat, known);
  else if (level === "hard") card = sampled(m, seat, known, m.hands[seat].length > 6 ? 10 : 18);
  if (card === null) card = heur(m, seat, level, known);
  return { card, kind: kindOf(m, seat, card, known) };
}

function kindOf(m: Match, seat: number, c: Card, known: Card[]): Choice["kind"] {
  if (legal(m, seat).length === 1 && m.hands[seat].length > 1) return "forced";
  if (!m.trick.length) return isMaster(m, seat, c, known) ? "master" : "lead";
  const t = m.trick.concat([{ seat, card: c }]);
  const w = winnerOf(t);
  const mine = teamOf(m.players, w) === teamOf(m.players, seat);
  const before = winnerOf(m.trick);
  const onTable = m.trick.reduce((a, p) => a + thirds(p.card), 0);
  if (mine && w !== seat) return thirds(c) > 0 ? "feed" : "partner";
  if (mine && teamOf(m.players, before) === teamOf(m.players, seat)) return "feed";
  if (mine) return "win";
  return onTable > 0 ? "save" : "cheap";
}

/** One whole move for Hops: plays his card. */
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
