/**
 * Toepen, the Dutch bluffing card game: only the LAST of four tricks counts. Pure rules + bots, shared by the browser and the
 * online table plug-in (tables/src/plugins/toepen.ts).
 *
 * Seats 0–3, play goes to the left (0 → 1 → 2 → 3); everyone plays for themselves. 32 cards (7 to Ace); every suit ranks
 * 10 9 8 7 A K Q J (10 high, Jack low); no trumps.
 *  - Each hand: 4 cards each. Before the first card, a player whose four cards are all A K Q J ("vuile was") may show them and
 *    get four new ones (once a hand).
 *  - Follow suit if you can, otherwise play anything. The highest card of the suit led wins; the winner leads the next trick.
 *  - Whoever wins the 4th trick wins the hand. Everyone else still in takes penalty points equal to the stake (1 at the start).
 *  - On your turn, before playing, you may knock ("toep"): the stake goes up by 1. Every other player still in then either goes
 *    along ("mee") or folds ("pas"); folding costs the stake as it was before the knock. You can't knock twice in a row, nor
 *    knock to a stake you couldn't pay. If everyone else folds, the knocker wins the hand.
 *  - Reach the limit (10 or 15 penalty points) and you're out; the last player left wins. The hand's winner leads the next hand.
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
export type Level = "easy" | "medium" | "hard";
export type Rules = { limit: 10 | 15; laundry: boolean };
export const DEFAULT_RULES: Rules = { limit: 10, laundry: true };
export type Play = { s: number; c: Card };
export type Ev =
  | { t: "laundry"; s: number; old: Card[] }
  | { t: "play"; s: number; c: Card }
  | { t: "trick"; w: number }
  | { t: "knock"; s: number; stake: number }
  | { t: "stay"; s: number }
  | { t: "fold"; s: number; pts: number };

const RANKS32 = [1, 7, 8, 9, 10, 11, 12, 13];
export const DECK: Card[] = [0, 1, 2, 3].flatMap((s) => RANKS32.map((r) => s * 13 + r - 1));
/** Strength within a suit: 10 9 8 7 A K Q J. */
const STR: Record<number, number> = { 10: 7, 9: 6, 8: 5, 7: 4, 1: 3, 13: 2, 12: 1, 11: 0 };
export const str = (c: Card) => STR[rankOf(c)];
export const isPicture = (c: Card) => [1, 11, 12, 13].includes(rankOf(c));
export const sortHand = (h: Card[]) => h.slice().sort((a, b) => [0, 1, 3, 2].indexOf(suitOf(a)) - [0, 1, 3, 2].indexOf(suitOf(b)) || str(b) - str(a));

export type HandResult = { winner: number; stake: number; /** Penalty points each seat took this hand. */ pts: number[]; knocks: number; folded: boolean[] };

export type Match = {
  rules: Rules;
  /** Penalty points per seat. */
  pts: number[];
  handNo: number;
  hands: Card[][];
  stock: Card[];
  log: Ev[];
  /** laundry: before the first card (vuile was); play; respond: answering a knock; between; over. */
  phase: "laundry" | "play" | "respond" | "between" | "over";
  leader: number;
  turn: number;
  trick: Play[];
  trickNo: number;
  stake: number;
  /** Seats still in this hand (not folded, not out of the game). */
  inHand: boolean[];
  lastKnocker: number | null;
  /** While answering a knock: who knocked, who still has to answer, whose turn it was. */
  knock: { by: number; wait: number[]; resume: number } | null;
  /** Seats that already used (or passed on) the vuile was this hand. */
  washed: boolean[];
  last: HandResult | null;
  winner: number | null;
};

export const alive = (m: Pick<Match, "pts" | "rules">, s: number) => m.pts[s] < m.rules.limit;
const nextIn = (m: Match, from: number, inHand: boolean[]) => {
  for (let d = 1; d <= 4; d++) {
    const s = (from + d) % 4;
    if (inHand[s]) return s;
  }
  return from;
};

function deal(m: Omit<Match, "hands" | "stock" | "log" | "phase" | "turn" | "trick" | "trickNo" | "stake" | "inHand" | "lastKnocker" | "knock" | "washed">, rand: () => number): Match {
  const d = shuffle(DECK, rand);
  const inHand = [0, 1, 2, 3].map((s) => alive(m, s));
  const hands: Card[][] = [[], [], [], []];
  for (let s = 0; s < 4; s++) if (inHand[s]) hands[s] = sortHand(d.splice(0, 4));
  const base = { ...m, hands, stock: d, log: [], trick: [], trickNo: 0, stake: 1, inHand, lastKnocker: null, knock: null, washed: [false, false, false, false], phase: "play", turn: m.leader } as Match;
  const leader = inHand[m.leader] ? m.leader : nextIn(base, m.leader, inHand);
  const laundry = m.rules.laundry && hands.some((h, s) => inHand[s] && canWash(h));
  return { ...base, leader, turn: leader, phase: laundry ? "laundry" : "play" };
}

export function newMatch(rules: Rules, rand: () => number, leader = 0): Match {
  return deal({ rules, pts: [0, 0, 0, 0], handNo: 1, leader, last: null, winner: null }, rand);
}

export function nextHand(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  return deal({ rules: m.rules, pts: m.pts, handNo: m.handNo + 1, leader: m.last!.winner, last: m.last, winner: null }, rand);
}

/* ---------------- vuile was ---------------- */

export const canWash = (h: Card[]) => h.length === 4 && h.every(isPicture);
/** Seats that may still show their vuile was, in order from the leader. */
export const washers = (m: Match) =>
  m.phase !== "laundry" ? [] : [0, 1, 2, 3].map((d) => (m.leader + d) % 4).filter((s) => m.inHand[s] && !m.washed[s] && canWash(m.hands[s]));

/** Show the vuile was (`yes`) or keep the hand. When nobody else may still wash, play starts. */
export function wash(m: Match, seat: number, yes: boolean): Match | null {
  if (m.phase !== "laundry" || !washers(m).includes(seat)) return null;
  const washed = m.washed.slice();
  washed[seat] = true;
  let { hands, stock, log } = m;
  if (yes && stock.length >= 4) {
    hands = hands.map((h, s) => (s === seat ? sortHand(stock.slice(0, 4)) : h));
    stock = stock.slice(4);
    log = [...log, { t: "laundry", s: seat, old: m.hands[seat] }];
  }
  const next: Match = { ...m, hands, stock, log, washed };
  return washers(next).length ? next : { ...next, phase: "play" };
}

/* ---------------- playing ---------------- */

export function legal(m: Pick<Match, "hands" | "trick">, seat: number): Card[] {
  const hand = m.hands[seat];
  if (!m.trick.length) return hand.slice();
  const led = suitOf(m.trick[0].c);
  const f = hand.filter((c) => suitOf(c) === led);
  return f.length ? f : hand.slice();
}

/** The play winning the trick so far among players still in (cards of folded players can't win). */
export function winningPlay(trick: Play[], inHand: boolean[]): Play | null {
  const live = trick.filter((p) => inHand[p.s]);
  if (!live.length) return null;
  const led = suitOf(trick[0].c);
  const suit = live.some((p) => suitOf(p.c) === led) ? led : suitOf(live[0].c);
  return live.filter((p) => suitOf(p.c) === suit).reduce((a, b) => (str(b.c) > str(a.c) ? b : a));
}

export const canKnock = (m: Match, seat: number) =>
  m.phase === "play" && m.turn === seat && m.inHand[seat] && m.lastKnocker !== seat && m.pts[seat] + m.stake + 1 <= m.rules.limit && m.inHand.filter(Boolean).length > 1;

export function knock(m: Match, seat: number): Match | null {
  if (!canKnock(m, seat)) return null;
  const wait = [1, 2, 3].map((d) => (seat + d) % 4).filter((s) => m.inHand[s]);
  return { ...m, stake: m.stake + 1, lastKnocker: seat, phase: "respond", knock: { by: seat, wait, resume: seat }, turn: wait[0], log: [...m.log, { t: "knock", s: seat, stake: m.stake + 1 }] };
}

/** Answer a knock: go along (`stay`) or fold. */
export function answer(m: Match, seat: number, stay: boolean): Match | null {
  if (m.phase !== "respond" || !m.knock || m.knock.wait[0] !== seat) return null;
  const wait = m.knock.wait.slice(1);
  let { inHand, pts, log } = m;
  if (stay) log = [...log, { t: "stay", s: seat }];
  else {
    const cost = m.stake - 1;
    inHand = inHand.slice();
    inHand[seat] = false;
    pts = pts.slice();
    pts[seat] += cost;
    log = [...log, { t: "fold", s: seat, pts: cost }];
  }
  const next: Match = { ...m, inHand, pts, log, knock: { ...m.knock, wait }, turn: wait[0] ?? m.knock.resume };
  if (wait.length) return next;
  // everyone has answered
  if (inHand.filter(Boolean).length === 1) return settle({ ...next, knock: null }, m.knock.by);
  return { ...next, phase: "play", knock: null, turn: m.knock.resume };
}

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || !m.inHand[seat] || !legal(m, seat).includes(c)) return null;
  const hands = m.hands.map((h, s) => (s === seat ? h.filter((x) => x !== c) : h));
  const trick = [...m.trick, { s: seat, c }];
  const log: Ev[] = [...m.log, { t: "play", s: seat, c }];
  const waiting = [0, 1, 2, 3].filter((s) => m.inHand[s] && !trick.some((p) => p.s === s));
  if (waiting.length) return { ...m, hands, trick, log, turn: nextIn({ ...m, hands }, seat, m.inHand.map((x, s) => x && waiting.includes(s))) };
  const w = winningPlay(trick, m.inHand)!.s;
  log.push({ t: "trick", w });
  const trickNo = m.trickNo + 1;
  const after: Match = { ...m, hands, trick: [], log, trickNo, leader: w, turn: w };
  return trickNo === 4 ? settle(after, w) : after;
}

function settle(m: Match, winner: number): Match {
  const pts = m.pts.slice();
  const took = [0, 0, 0, 0];
  for (let s = 0; s < 4; s++) {
    if (s !== winner && m.inHand[s]) {
      pts[s] += m.stake;
      took[s] = m.stake;
    }
  }
  for (const e of m.log) if (e.t === "fold") took[e.s] += e.pts;
  const res: HandResult = { winner, stake: m.stake, pts: took, knocks: m.stake - 1, folded: [0, 1, 2, 3].map((s) => alive(m, s) && !m.inHand[s]) };
  const left = [0, 1, 2, 3].filter((s) => pts[s] < m.rules.limit);
  const over = left.length <= 1;
  return { ...m, pts, last: res, phase: over ? "over" : "between", winner: over ? (left[0] ?? winner) : null, turn: winner, knock: null };
}

/* ---------------- bots ---------------- */

/** Chance that `seat` wins the hand from here (only cards still unseen are dealt at random), if it plays `first` now. */
export function winChance(m: Match, seat: number, rand: () => number, n: number, first: Card | null): number {
  const mine = new Set(m.hands[seat]);
  const played = new Set<Card>();
  for (const e of m.log) if (e.t === "play") played.add(e.c);
  // cards thrown away in a vuile was are out of the game
  for (const e of m.log) if (e.t === "laundry") for (const c of e.old) played.add(c);
  const unseen = DECK.filter((c) => !mine.has(c) && !played.has(c));
  let wins = 0;
  for (let i = 0; i < n; i++) {
    const pool = shuffle(unseen, rand);
    const hands = m.hands.map((h, s) => (s === seat ? h.slice() : pool.splice(0, h.length)));
    let trick = m.trick.slice();
    let turn = first !== null ? seat : m.phase === "respond" && m.knock ? m.knock.resume : m.turn;
    let trickNo = m.trickNo;
    let card = first;
    for (let guard = 0; guard < 40; guard++) {
      const hand = hands[turn];
      const opts = legal({ hands, trick }, turn);
      const c = card ?? quick(opts, trick, trickNo, m.inHand);
      card = null;
      hand.splice(hand.indexOf(c), 1);
      trick = [...trick, { s: turn, c }];
      const waiting = [0, 1, 2, 3].filter((s) => m.inHand[s] && !trick.some((p) => p.s === s));
      if (waiting.length) {
        let t = turn;
        do t = (t + 1) % 4;
        while (!waiting.includes(t));
        turn = t;
        continue;
      }
      const w = winningPlay(trick, m.inHand)!.s;
      trickNo++;
      if (trickNo === 4) {
        if (w === seat) wins++;
        break;
      }
      trick = [];
      turn = w;
    }
  }
  return wins / n;
}

/** A quick play-out move: keep the strongest card for the last trick; win the 3rd trick to lead the 4th when you can. */
function quick(opts: Card[], trick: Play[], trickNo: number, inHand: boolean[]): Card {
  if (opts.length === 1) return opts[0];
  const lo = (cs: Card[]) => cs.reduce((a, b) => (str(b) < str(a) ? b : a));
  const hi = (cs: Card[]) => cs.reduce((a, b) => (str(b) > str(a) ? b : a));
  if (trickNo === 3) {
    if (!trick.length) return hi(opts);
    const w = winningPlay(trick, inHand);
    const win = opts.filter((c) => w && suitOf(c) === suitOf(w.c) && str(c) > str(w.c));
    return win.length ? lo(win) : lo(opts);
  }
  if (!trick.length) return lo(opts);
  // in trick 3 try to take the lead with a card that isn't your best
  if (trickNo === 2) {
    const w = winningPlay(trick, inHand);
    const best = hi(opts);
    const win = opts.filter((c) => c !== best && w && suitOf(c) === suitOf(w.c) && str(c) > str(w.c));
    if (win.length) return lo(win);
  }
  return lo(opts);
}

const SAMPLES: Record<Level, number> = { easy: 30, medium: 80, hard: 220 };

export type PlayWhy = "only" | "keepBest" | "takeLead" | "winLast" | "cantWin" | "lowest";
export function botPlay(m: Match, seat: number, level: Level, rand: () => number): { c: Card; why: PlayWhy } {
  const opts = legal(m, seat);
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.3) return { c: opts[Math.floor(rand() * opts.length)], why: "lowest" };
  let best = opts[0];
  let bv = -1;
  for (const c of opts) {
    const v = winChance(m, seat, rand, SAMPLES[level], c) - str(c) * 0.0001;
    if (v > bv) {
      bv = v;
      best = c;
    }
  }
  return { c: best, why: whyPlay(m, seat, best) };
}

export function whyPlay(m: Match, seat: number, c: Card): PlayWhy {
  const opts = legal(m, seat);
  if (opts.length === 1) return "only";
  const w = winningPlay(m.trick, m.inHand);
  const wins = !m.trick.length || (w !== null && suitOf(c) === suitOf(w.c) && str(c) > str(w.c));
  if (m.trickNo === 3) return wins ? "winLast" : "cantWin";
  if (m.trickNo === 2 && wins) return "takeLead";
  const strongest = opts.reduce((a, b) => (str(b) > str(a) ? b : a));
  return c !== strongest ? "keepBest" : "lowest";
}

/** Knock now? Hard knocks on good chances and bluffs now and then; everyone knocks harder late in the hand. */
export function botKnock(m: Match, seat: number, level: Level, rand: () => number): boolean {
  if (!canKnock(m, seat)) return false;
  const p = winChance(m, seat, rand, SAMPLES[level], null);
  const players = m.inHand.filter(Boolean).length;
  const fair = 1 / players;
  const bluff = level === "easy" ? 0.04 : level === "medium" ? 0.07 : 0.1;
  const line = level === "easy" ? 0.7 : 0.55;
  return p > Math.max(line, fair * 1.6) || rand() < bluff;
}

/** Stay after a knock? Stay when the chance to win beats the price of the bigger stake; knockers are often strong. */
export function botAnswer(m: Match, seat: number, level: Level, rand: () => number): boolean {
  const p = winChance(m, seat, rand, SAMPLES[level], null) * (level === "easy" ? 1 : 0.85);
  const s = m.stake;
  // staying costs s if you lose (and 0 if you win); folding costs s - 1 for sure
  const stayCost = (1 - p) * s;
  const foldCost = s - 1;
  // close to the limit, a bigger stake hurts more
  const danger = m.pts[seat] + s >= m.rules.limit ? 0.5 : 0;
  if (level === "easy") return stayCost < foldCost + 0.4 || rand() < 0.3;
  return stayCost + danger < foldCost + (rand() < 0.15 ? 0.6 : 0);
}

/** Vuile was: always swap a hand of only pictures. */
export const botWash = () => true;

export function decisionRand(seed: number, m: Pick<Match, "handNo" | "log">, seat: number) {
  return mulberry32((seed ^ Math.imul(m.handNo * 977 + m.log.length * 131 + seat * 17 + 1, 2654435761)) >>> 0);
}

/** Whose decision it is now (laundry, play or respond). */
export function actor(m: Match): number | null {
  if (m.phase === "laundry") return washers(m)[0] ?? null;
  if (m.phase === "play") return m.turn;
  if (m.phase === "respond") return m.knock?.wait[0] ?? null;
  return null;
}

/** One bot step for whoever is to act; for tests and the table plug-in. */
export function botStep(m: Match, level: Level, rand: () => number): Match | null {
  const s = actor(m);
  if (s === null) return null;
  if (m.phase === "laundry") return wash(m, s, botWash());
  if (m.phase === "respond") return answer(m, s, botAnswer(m, s, level, rand));
  if (botKnock(m, s, level, rand)) return knock(m, s);
  return play(m, s, botPlay(m, s, level, rand).c);
}
