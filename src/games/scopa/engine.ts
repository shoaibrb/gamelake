/**
 * Scopa on the Italian 40-card deck. Card ids 0–39: suit = id / 10 (0 coins, 1 cups, 2 swords, 3 clubs),
 * rank = id % 10 + 1 (1 ace … 7, 8 knave, 9 knight, 10 king); a card is worth its rank when adding up.
 *
 * Rules as built: 4 cards face up on the table, 3 in each hand, new hands of 3 until the deck is gone. On your turn you play
 * one card. If a table card has the same rank you must take it (one of them if there are several); otherwise you may take
 * any set of table cards that adds up to your card; otherwise the card stays on the table. Taking the whole table is a
 * scopa (a sweep, 1 point), except with the last card of the deal. Whoever took last also gets what is left on the table.
 * Each deal scores: most cards, most coins, the 7 of coins (settebello), the best primiera (best card of each suit:
 * 7 = 21, 6 = 18, A = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figures = 10) and every scopa. First to 11 wins; deals go on
 * while there is a tie at 11 or more. Two players, or four in partners (seats 0+2 against 1+3).
 */
export type Card = number;
export type Level = "easy" | "medium" | "hard";

export const suitOf = (c: Card) => Math.floor(c / 10);
export const rankOf = (c: Card) => (c % 10) + 1;
export const SETTEBELLO: Card = 6;
const PRIME = [0, 16, 12, 13, 14, 15, 18, 21, 10, 10, 10];
export const teamOf = (players: number, seat: number) => (players === 4 ? seat % 2 : seat);
export const TARGET = 11;

export type Last = { seat: number; card: Card; take: Card[]; scopa: boolean; before: Card[] };
export type TeamScore = {
  cards: number;
  coins: number;
  seven: boolean;
  /** Primiera total, or null when the team has no card of some suit. */
  prime: number | null;
  scope: number;
  /** Points gained in this deal: cards, coins, settebello, primiera, scope. */
  pts: [number, number, number, number, number];
  total: number;
};
export type DealScore = { teams: [TeamScore, TeamScore] };
export type Result = { winner: number | null; score: [number, number] };
export type Match = {
  seed: number;
  players: number;
  /** Seat that opens the first deal; later deals rotate. */
  first: number;
  deal: number;
  turn: number;
  hands: Card[][];
  table: Card[];
  stock: Card[];
  won: Card[][];
  scope: number[];
  lastTaker: number;
  /** Match points per team. */
  totals: [number, number];
  phase: "play" | "dealover" | "over";
  last: Last | null;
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
    hands: m.hands.map((h) => h.slice()),
    table: m.table.slice(),
    stock: m.stock.slice(),
    won: m.won.map((w) => w.slice()),
    scope: m.scope.slice(),
    totals: [...m.totals] as [number, number],
    last: m.last ? { ...m.last, take: m.last.take.slice(), before: m.last.before.slice() } : null,
    lastDeal: m.lastDeal ? { teams: [{ ...m.lastDeal.teams[0] }, { ...m.lastDeal.teams[1] }] as [TeamScore, TeamScore] } : null,
    result: m.result ? { ...m.result, score: [...m.result.score] as [number, number] } : null,
  };
}

export function sortHand(h: Card[]): Card[] {
  return h.slice().sort((a, b) => rankOf(a) - rankOf(b) || suitOf(a) - suitOf(b));
}

function dealCards(m: Match) {
  const n = m.players;
  let salt = 0;
  for (;;) {
    const r = rng(m.seed + m.deal * 104729 + salt * 7919);
    const deck = Array.from({ length: 40 }, (_, i) => i);
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const table = deck.slice(0, 4);
    // three kings face up is not a fair start: shuffle again
    if (table.filter((c) => rankOf(c) === 10).length >= 3) {
      salt++;
      continue;
    }
    m.table = table;
    m.stock = deck.slice(4);
    m.hands = Array.from({ length: n }, () => []);
    for (let k = 0; k < 3; k++) for (let p = 0; p < n; p++) m.hands[p].push(m.stock.shift()!);
    return;
  }
}

export function newMatch(seed: number, players: number, first = 0): Match {
  const n = players === 4 ? 4 : 2;
  const m: Match = {
    seed,
    players: n,
    first: first % n,
    deal: 1,
    turn: first % n,
    hands: [],
    table: [],
    stock: [],
    won: Array.from({ length: n }, () => []),
    scope: Array(n).fill(0),
    lastTaker: -1,
    totals: [0, 0],
    phase: "play",
    last: null,
    lastDeal: null,
    result: null,
  };
  dealCards(m);
  return m;
}

/** After a "dealover": the next deal, opened by the next seat. */
export function nextDeal(m: Match): boolean {
  if (m.phase !== "dealover") return false;
  m.deal++;
  m.won = Array.from({ length: m.players }, () => []);
  m.scope = Array(m.players).fill(0);
  m.lastTaker = -1;
  m.last = null;
  m.phase = "play";
  m.turn = (m.first + m.deal - 1) % m.players;
  dealCards(m);
  return true;
}

/** Every way the card can capture: [] means it can only be laid down. */
export function options(table: Card[], card: Card): Card[][] {
  const r = rankOf(card);
  const same = table.filter((c) => rankOf(c) === r);
  if (same.length) return same.map((c) => [c]);
  const out: Card[][] = [];
  const t = table.slice().sort((a, b) => a - b);
  const go = (i: number, left: number, cur: Card[]) => {
    if (left === 0) {
      out.push(cur.slice());
      return;
    }
    for (let k = i; k < t.length; k++) {
      const v = rankOf(t[k]);
      if (v > left) continue;
      cur.push(t[k]);
      go(k + 1, left - v, cur);
      cur.pop();
    }
  };
  go(0, r, []);
  return out;
}

const sameSet = (a: Card[], b: Card[]) => a.length === b.length && a.every((c) => b.includes(c));

export function scoreDeal(m: Match): DealScore {
  const n = m.players;
  const raw = [0, 1].map((t) => {
    const cards: Card[] = [];
    let scope = 0;
    for (let s = 0; s < n; s++)
      if (teamOf(n, s) === t) {
        cards.push(...m.won[s]);
        scope += m.scope[s];
      }
    const best = [0, 0, 0, 0];
    cards.forEach((c) => (best[suitOf(c)] = Math.max(best[suitOf(c)], PRIME[rankOf(c)])));
    return {
      cards: cards.length,
      coins: cards.filter((c) => suitOf(c) === 0).length,
      seven: cards.includes(SETTEBELLO),
      prime: best.every((b) => b > 0) ? best[0] + best[1] + best[2] + best[3] : null,
      scope,
    };
  });
  const teams = raw.map((x, t) => {
    const o = raw[1 - t];
    const prime = x.prime !== null && (o.prime === null || x.prime > o.prime) ? 1 : 0;
    const pts: TeamScore["pts"] = [x.cards > o.cards ? 1 : 0, x.coins > o.coins ? 1 : 0, x.seven ? 1 : 0, prime, x.scope];
    return { ...x, pts, total: pts.reduce((a, b) => a + b, 0) };
  }) as [TeamScore, TeamScore];
  return { teams };
}

/** Plays a card from the hand of the seat to move; `take` picks the capture when there are several. */
export function playCard(m: Match, card: Card, take?: Card[]): boolean {
  if (m.phase !== "play" || m.turn < 0) return false;
  const h = m.hands[m.turn];
  const i = h.indexOf(card);
  if (i < 0) return false;
  const opts = options(m.table, card);
  let cap: Card[] = [];
  if (opts.length) {
    if (take && take.length) {
      const hit = opts.find((o) => sameSet(o, take));
      if (!hit) return false;
      cap = hit;
    } else if (opts.length === 1) cap = opts[0];
    else return false;
  } else if (take && take.length) return false;
  const seat = m.turn;
  const before = m.table.slice();
  h.splice(i, 1);
  let scopa = false;
  if (cap.length) {
    m.table = m.table.filter((c) => !cap.includes(c));
    m.won[seat].push(card, ...cap);
    m.lastTaker = seat;
    const lastPlay = m.hands.every((x) => !x.length) && m.stock.length === 0;
    if (!m.table.length && !lastPlay) {
      scopa = true;
      m.scope[seat]++;
    }
  } else m.table.push(card);
  m.last = { seat, card, take: cap, scopa, before };
  m.turn = (m.turn + 1) % m.players;
  if (m.hands.every((x) => !x.length)) {
    if (m.stock.length) {
      for (let k = 0; k < 3; k++) for (let p = 0; p < m.players; p++) m.hands[p].push(m.stock.shift()!);
    } else {
      if (m.table.length && m.lastTaker >= 0) m.won[m.lastTaker].push(...m.table);
      m.table = [];
      m.turn = -1;
      const d = scoreDeal(m);
      m.lastDeal = d;
      m.totals = [m.totals[0] + d.teams[0].total, m.totals[1] + d.teams[1].total];
      const [a, b] = m.totals;
      if (Math.max(a, b) >= TARGET && a !== b) {
        m.phase = "over";
        m.result = { winner: a > b ? 0 : 1, score: [a, b] };
      } else m.phase = "dealover";
    }
  }
  return true;
}

// ---------------------------------------------------------------------------------------------------
// Hops

/** Cards the seat cannot see: not in its hand, not on the table, not taken. */
export function unseen(m: Match, seat: number): Card[] {
  const seen = new Set<Card>(m.hands[seat]);
  m.table.forEach((c) => seen.add(c));
  m.won.forEach((w) => w.forEach((c) => seen.add(c)));
  const out: Card[] = [];
  for (let c = 0; c < 40; c++) if (!seen.has(c)) out.push(c);
  return out;
}

/** What one card is worth to whoever ends up with it, in points of the deal. */
export const TUNE = { card: 0.12, coin: 0.3, seven: 0.32, six: 0.14, ace: 0.08, sette: 1.3, scopa: 1.1, risk: 1.0, lay: 0.55 };
export function worth(c: Card): number {
  const r = rankOf(c);
  let v = TUNE.card;
  if (suitOf(c) === 0) v += TUNE.coin;
  if (r === 7) v += TUNE.seven;
  else if (r === 6) v += TUNE.six;
  else if (r === 1) v += TUNE.ace;
  if (c === SETTEBELLO) v += TUNE.sette;
  return v;
}

/** Could a card of this rank clear this table? (only when everything left adds up to it and no single card forces a smaller take) */
function sweepRank(table: Card[]): number {
  if (!table.length) return 0;
  const sum = table.reduce((a, c) => a + rankOf(c), 0);
  if (sum > 10) return 0;
  if (table.length > 1 && table.some((c) => rankOf(c) === sum)) return 0;
  return sum;
}

const lastPlayOf = (m: Match) => m.stock.length === 0 && m.hands.reduce((a, h) => a + h.length, 0) === 1;

/** Estimated gain in points for the seat's team if it plays `card` taking `take`. */
function gain(m: Match, seat: number, card: Card, take: Card[], known: Card[], oppHand: number, level: Level): number {
  let g = 0;
  if (take.length) {
    g += worth(card) + take.reduce((a, c) => a + worth(c), 0);
    const left = m.table.filter((c) => !take.includes(c));
    if (!left.length && !lastPlayOf(m)) g += TUNE.scopa;
    g -= risk(m, left, known, oppHand);
  } else {
    // laid down: the opponent may take it, and may sweep what is left
    const left = m.table.concat([card]);
    g -= worth(card) * TUNE.lay * (level === "easy" ? 0.5 : 1);
    g -= risk(m, left, known, oppHand);
  }
  return g;
}

function risk(m: Match, left: Card[], known: Card[], oppHand: number): number {
  const need = sweepRank(left);
  if (!need || oppHand <= 0 || !known.length) return 0;
  const k = known.filter((c) => rankOf(c) === need).length;
  const p = 1 - Math.pow(1 - k / known.length, oppHand);
  return p * TUNE.risk;
}

export type Move = { card: Card; take: Card[] };
export type Choice = Move & {
  kind: "scopa" | "settebello" | "coins" | "sevens" | "take" | "lay" | "layLow";
};

function legalMoves(m: Match, seat: number): Move[] {
  const out: Move[] = [];
  for (const card of new Set(m.hands[seat])) {
    const o = options(m.table, card);
    if (!o.length) out.push({ card, take: [] });
    else o.forEach((take) => out.push({ card, take }));
  }
  return out;
}

const oppSeat = (m: Match, seat: number) => (seat + 1) % m.players;

export function choose(m: Match, seat: number, level: Level): Choice {
  const moves = legalMoves(m, seat);
  const known = unseen(m, seat);
  const oppHand = m.hands[oppSeat(m, seat)].length;
  let best = moves[0];
  if (level === "easy" && Math.random() < 0.5) best = moves[Math.floor(Math.random() * moves.length)];
  else {
    let bv = -1e9;
    for (const mv of moves) {
      let v = gain(m, seat, mv.card, mv.take, known, oppHand, level) + (level === "easy" ? (Math.random() - 0.5) * 1.2 : 0);
      if (level === "hard") v -= replyValue(m, seat, mv, known, oppHand);
      if (v > bv) {
        bv = v;
        best = mv;
      }
    }
  }
  return { ...best, kind: kindOf(m, best) };
}

/** Hard: how much the next player could take after this move, averaged over a few guessed hands. */
function replyValue(m: Match, seat: number, mv: Move, known: Card[], oppHand: number): number {
  if (!known.length || oppHand <= 0) return 0;
  const left = mv.take.length ? m.table.filter((c) => !mv.take.includes(c)) : m.table.concat([mv.card]);
  let tot = 0;
  const K = 8;
  for (let k = 0; k < K; k++) {
    const pool = known.slice();
    let top = 0;
    for (let j = 0; j < Math.min(oppHand, 3) && pool.length; j++) {
      const c = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      const o = options(left, c);
      let v = 0;
      for (const t of o) {
        let x = worth(c) + t.reduce((a, y) => a + worth(y), 0);
        if (t.length === left.length) x += TUNE.scopa;
        v = Math.max(v, x);
      }
      top = Math.max(top, v);
    }
    tot += top;
  }
  return (tot / K) * 0.55;
}

function kindOf(m: Match, mv: Move): Choice["kind"] {
  if (!mv.take.length) return worth(mv.card) <= 0.2 ? "layLow" : "lay";
  const left = m.table.length - mv.take.length;
  if (!left && !lastPlayOf(m)) return "scopa";
  const all = mv.take.concat([mv.card]);
  if (all.includes(SETTEBELLO)) return "settebello";
  if (all.filter((c) => suitOf(c) === 0).length >= 2) return "coins";
  if (all.filter((c) => rankOf(c) === 7).length >= 1 && mv.take.length) return "sevens";
  return "take";
}

/** One whole move for Hops. */
export function botMove(m: Match, level: Level): Choice | null {
  if (m.phase !== "play") return null;
  const ch = choose(m, m.turn, level);
  if (!playCard(m, ch.card, ch.take)) return null;
  return ch;
}

export function teach(m: Match, seat: number): Choice | null {
  if (m.phase !== "play" || m.turn !== seat) return null;
  return choose(clone(m), seat, "medium");
}
