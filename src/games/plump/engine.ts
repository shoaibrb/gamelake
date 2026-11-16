/**
 * Plump (Sweden) / Oh Hell (English) / Boerenbridge (Netherlands): bid exactly how many tricks you will take. One engine with
 * three rule sets; shared by the browser and the online table plug-in (tables/src/plugins/plump.ts).
 *
 * Seats 0–3, play goes to the left (0 → 1 → 2 → 3); everyone plays for themselves. 52 cards, Ace high.
 *  - Each round deals a set number of cards (`seq`), e.g. 10 down to 1 and back up to 10.
 *  - Trump: none in Plump; Oh Hell and Boerenbridge turn up the next card of the pack (no trump when none is left).
 *  - Bids in turn from the dealer's left, the dealer last, who may not make the bids add up to the number of tricks ("hook").
 *  - Follow suit if you can, otherwise play anything (no need to trump). Highest trump, else highest card of the suit led, wins.
 *  - First lead: the highest bidder in Plump (ties: the first of them after the dealer), the dealer's left otherwise.
 *  - Scoring when you take exactly your bid: Plump 10 + tricks (a zero bid 5); Oh Hell 10 + tricks; Boerenbridge 10 + 2 per trick.
 *    Missing: Plump and Oh Hell 0 (a "plump"); Boerenbridge −2 per trick off.
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
export type Level = "easy" | "medium" | "hard";
export type Preset = "plump" | "ohhell" | "boeren";
export type Length = "full" | "short";
export type Rules = { preset: Preset; length: Length };
export type Play = { s: number; c: Card };
export type Ev = { t: "bid"; s: number; n: number } | { t: "play"; s: number; c: Card } | { t: "trick"; w: number };

export const DECK: Card[] = Array.from({ length: 52 }, (_, i) => i);
/** Strength within a suit: 2 lowest … Ace highest. */
export const str = (c: Card) => (rankOf(c) === 1 ? 14 : rankOf(c));
export const sortHand = (h: Card[], trump: number | null = null) => {
  const order = trump === null ? [0, 1, 3, 2] : [trump, ...[0, 1, 3, 2].filter((x) => x !== trump)];
  return h.slice().sort((a, b) => order.indexOf(suitOf(a)) - order.indexOf(suitOf(b)) || str(b) - str(a));
};

/** Cards per round. Full: 10 → 1 → 10 (Boerenbridge 1 → 10 → 1), 19 rounds. Short: 10 → 1 (Boerenbridge 1 → 10). */
export function sequence(r: Rules): number[] {
  const down = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  const up = down.slice().reverse();
  if (r.preset === "boeren") return r.length === "full" ? [...up, ...down.slice(1)] : up;
  return r.length === "full" ? [...down, ...up.slice(1)] : down;
}
export const hasTrump = (r: Rules) => r.preset !== "plump";

export function roundScore(r: Rules, bid: number, took: number): number {
  if (bid === took) return r.preset === "boeren" ? 10 + 2 * took : r.preset === "plump" && bid === 0 ? 5 : 10 + took;
  return r.preset === "boeren" ? -2 * Math.abs(bid - took) : 0;
}

export type RoundResult = { cards: number; trump: number | null; bids: number[]; took: number[]; pts: number[] };

export type Match = {
  rules: Rules;
  score: number[];
  round: number; // 0-based index into sequence
  dealer: number;
  hands: Card[][];
  /** The turned card that set trump (null: no trump this round). */
  turned: Card | null;
  trump: number | null;
  bids: (number | null)[];
  took: number[];
  log: Ev[];
  phase: "bid" | "play" | "between" | "over";
  turn: number;
  trick: Play[];
  history: RoundResult[];
  winner: number | null;
};

export const cardsThisRound = (m: Pick<Match, "rules" | "round">) => sequence(m.rules)[m.round];

function deal(m: Pick<Match, "rules" | "score" | "round" | "dealer" | "history">, rand: () => number): Match {
  const n = cardsThisRound(m);
  const d = shuffle(DECK, rand);
  const hands = [0, 1, 2, 3].map((s) => d.slice(s * n, s * n + n));
  const turned = hasTrump(m.rules) && d.length > 4 * n ? d[4 * n] : null;
  const trump = turned === null ? null : suitOf(turned);
  return {
    ...m,
    hands: hands.map((h) => sortHand(h, trump)),
    turned,
    trump,
    bids: [null, null, null, null],
    took: [0, 0, 0, 0],
    log: [],
    phase: "bid",
    turn: (m.dealer + 1) % 4,
    trick: [],
    winner: null,
  };
}

export function newMatch(rules: Rules, rand: () => number, dealer = 3): Match {
  return deal({ rules, score: [0, 0, 0, 0], round: 0, dealer, history: [] }, rand);
}
export function nextRound(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  return deal({ rules: m.rules, score: m.score, round: m.round + 1, dealer: (m.dealer + 1) % 4, history: m.history }, rand);
}

/* ---------------- bidding ---------------- */

/** The bid the dealer may not make (it would make the bids add up to the tricks), or null. */
export function hookBid(m: Pick<Match, "bids" | "dealer" | "turn" | "rules" | "round">): number | null {
  if (m.turn !== m.dealer) return null;
  const sum = m.bids.reduce<number>((a, b) => a + (b ?? 0), 0);
  const n = cardsThisRound(m);
  const x = n - sum;
  return x >= 0 && x <= n ? x : null;
}
export const canBid = (m: Match, seat: number, n: number) =>
  m.phase === "bid" && m.turn === seat && Number.isInteger(n) && n >= 0 && n <= cardsThisRound(m) && n !== hookBid(m);

export function bid(m: Match, seat: number, n: number): Match | null {
  if (!canBid(m, seat, n)) return null;
  const bids = m.bids.slice();
  bids[seat] = n;
  const log: Ev[] = [...m.log, { t: "bid", s: seat, n }];
  if (seat !== m.dealer) return { ...m, bids, log, turn: (seat + 1) % 4 };
  // everyone has bid: who leads
  let lead = (m.dealer + 1) % 4;
  if (m.rules.preset === "plump") {
    const order = [1, 2, 3, 4].map((d) => (m.dealer + d) % 4);
    lead = order.reduce((a, s) => (bids[s]! > bids[a]! ? s : a), order[0]);
  }
  return { ...m, bids, log, phase: "play", turn: lead };
}

/* ---------------- playing ---------------- */

export function legal(m: Pick<Match, "hands" | "trick">, seat: number): Card[] {
  const hand = m.hands[seat];
  if (!m.trick.length) return hand.slice();
  const led = suitOf(m.trick[0].c);
  const f = hand.filter((c) => suitOf(c) === led);
  return f.length ? f : hand.slice();
}

export function beats(a: Card, b: Card, led: number, trump: number | null) {
  if (suitOf(a) === suitOf(b)) return str(a) > str(b);
  if (trump !== null && suitOf(a) === trump) return true;
  if (trump !== null && suitOf(b) === trump) return false;
  return suitOf(a) === led;
}
export function winningIndex(trick: Play[], trump: number | null) {
  if (!trick.length) return -1;
  const led = suitOf(trick[0].c);
  let w = 0;
  for (let i = 1; i < trick.length; i++) if (beats(trick[i].c, trick[w].c, led, trump)) w = i;
  return w;
}

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || !legal(m, seat).includes(c)) return null;
  const hands = m.hands.map((h, s) => (s === seat ? h.filter((x) => x !== c) : h));
  const trick = [...m.trick, { s: seat, c }];
  const log: Ev[] = [...m.log, { t: "play", s: seat, c }];
  if (trick.length < 4) return { ...m, hands, trick, log, turn: (seat + 1) % 4 };
  const w = trick[winningIndex(trick, m.trump)].s;
  const took = m.took.slice();
  took[w]++;
  log.push({ t: "trick", w });
  const after: Match = { ...m, hands, trick: [], log, took, turn: w };
  return hands[0].length ? after : settle(after);
}

function settle(m: Match): Match {
  const bids = m.bids.map((b) => b ?? 0);
  const pts = bids.map((b, s) => roundScore(m.rules, b, m.took[s]));
  const score = m.score.map((x, s) => x + pts[s]);
  const res: RoundResult = { cards: cardsThisRound(m), trump: m.trump, bids, took: m.took, pts };
  const last = m.round + 1 >= sequence(m.rules).length;
  let winner: number | null = null;
  if (last) {
    const top = Math.max(...score);
    // a tie: the one who made the most bids wins it, else the first of them
    const tied = [0, 1, 2, 3].filter((s) => score[s] === top);
    const made = (s: number) => [...m.history, res].filter((h) => h.bids[s] === h.took[s]).length;
    winner = tied.reduce((a, s) => (made(s) > made(a) ? s : a), tied[0]);
  }
  return { ...m, score, history: [...m.history, res], phase: last ? "over" : "between", winner };
}

/* ---------------- bots ---------------- */

/** Expected tricks for a hand (a quick count that the bid bots and Teach me use). */
export function handValue(hand: Card[], trump: number | null, n: number): number {
  let v = 0;
  const bySuit = [0, 1, 2, 3].map((s) => hand.filter((c) => suitOf(c) === s).sort((a, b) => str(b) - str(a)));
  const trumps = trump === null ? [] : bySuit[trump];
  // big hands: side winners get trumped; small hands: only the top cards win
  const side = n >= 7 ? 0.75 : n >= 4 ? 0.85 : 0.95;
  for (let s = 0; s < 4; s++) {
    const cs = bySuit[s];
    if (s === trump) {
      for (const c of cs) {
        const r = str(c);
        v += r === 14 ? 1 : r === 13 ? 0.85 : r === 12 ? (cs.length >= 3 ? 0.7 : 0.4) : r === 11 ? (cs.length >= 4 ? 0.55 : 0.25) : 0;
      }
      if (cs.length >= 4) v += (cs.length - 3) * 0.6;
      continue;
    }
    cs.forEach((c, i) => {
      const r = str(c);
      if (r === 14) v += side;
      else if (r === 13 && cs.length >= 2) v += side * (n >= 5 ? 0.6 : 0.45);
      else if (r === 12 && cs.length >= 3 && i <= 2) v += 0.25;
    });
    // a short side suit lets your trumps win
    if (trump !== null && cs.length <= 1 && trumps.length >= 2) v += 0.3;
  }
  if (trump === null) {
    // no trump: long suits run once the others are out
    for (const cs of bySuit) if (cs.length >= 5 && n >= 7) v += (cs.length - 4) * 0.4;
  }
  return Math.min(n, v);
}

export type BidWhy = { kind: "count"; n: number; aces: number; trumps: number } | { kind: "hook"; n: number; banned: number };

/** Average round score for each possible bid: deal the unseen cards at random and play the round out with everyone aiming at a bid. */
function bidScores(m: Match, seat: number, rand: () => number, samples: number): number[] {
  const n = cardsThisRound(m);
  const mine = new Set(m.hands[seat]);
  const unseen = DECK.filter((c) => !mine.has(c) && c !== m.turned);
  const out = Array.from({ length: n + 1 }, () => 0);
  for (let i = 0; i < samples; i++) {
    const pool = shuffle(unseen, rand);
    const hands = [0, 1, 2, 3].map((s) => (s === seat ? m.hands[seat].slice() : pool.splice(0, n)));
    const guess = hands.map((h, s) => m.bids[s] ?? Math.round(handValue(h, m.trump, n)));
    const lead = m.rules.preset === "plump" ? null : (m.dealer + 1) % 4;
    for (let b = 0; b <= n; b++) {
      const bids = guess.slice();
      bids[seat] = b;
      const hs = hands.map((h) => h.slice());
      const took = [0, 0, 0, 0];
      let turn = lead ?? [1, 2, 3, 4].map((d) => (m.dealer + d) % 4).reduce((a, s) => (bids[s] > bids[a] ? s : a), (m.dealer + 1) % 4);
      let trick: Play[] = [];
      for (let k = 0; k < 4 * n; k++) {
        const c = aimPick(legal({ hands: hs, trick }, turn), trick, m.trump, bids[turn] - took[turn]);
        hs[turn].splice(hs[turn].indexOf(c), 1);
        trick.push({ s: turn, c });
        if (trick.length < 4) turn = (turn + 1) % 4;
        else {
          const w = trick[winningIndex(trick, m.trump)].s;
          took[w]++;
          trick = [];
          turn = w;
        }
      }
      out[b] += roundScore(m.rules, b, took[seat]);
    }
  }
  return out.map((x) => x / samples);
}

export function botBid(m: Match, seat: number, level: Level, rand: () => number): { n: number; why: BidWhy } {
  const n = cardsThisRound(m);
  const hand = m.hands[seat];
  let v = handValue(hand, m.trump, n);
  if (level === "easy") v += (rand() - 0.5) * 1.6;
  let b = Math.max(0, Math.min(n, Math.round(v)));
  if (level !== "easy") {
    const sc = bidScores(m, seat, rand, level === "hard" ? 48 : 18);
    const banned0 = hookBid(m);
    let bb = -1;
    for (let k = 0; k <= n; k++) if (k !== banned0 && (bb < 0 || sc[k] > sc[bb])) bb = k;
    b = bb;
  }
  const banned = hookBid(m);
  const aces = hand.filter((c) => rankOf(c) === 1).length;
  const trumps = m.trump === null ? 0 : hand.filter((c) => suitOf(c) === m.trump).length;
  if (b === banned) {
    const alt = v >= b ? b + 1 : b - 1;
    b = alt >= 0 && alt <= n ? alt : b === 0 ? 1 : b - 1;
    return { n: b, why: { kind: "hook", n: b, banned: banned! } };
  }
  return { n: b, why: { kind: "count", n: b, aces, trumps } };
}

/** A quick play-out move for player `s` aiming at its bid. */
function aimPick(opts: Card[], trick: Play[], trump: number | null, need: number): Card {
  if (opts.length === 1) return opts[0];
  const hi = (cs: Card[]) => cs.reduce((a, b) => (str(b) > str(a) || (suitOf(b) === trump && suitOf(a) !== trump) ? b : a));
  const lo = (cs: Card[]) => cs.reduce((a, b) => ((str(b) < str(a) && !(suitOf(b) === trump && suitOf(a) !== trump)) || (suitOf(a) === trump && suitOf(b) !== trump) ? b : a));
  if (!trick.length) return need > 0 ? hi(opts) : lo(opts);
  const led = suitOf(trick[0].c);
  const best = trick[winningIndex(trick, trump)].c;
  const win = opts.filter((c) => beats(c, best, led, trump));
  const lose = opts.filter((c) => !beats(c, best, led, trump));
  if (need > 0) return win.length ? lo(win) : lo(opts);
  return lose.length ? hi(lose) : lo(opts);
}

/** Average score this round for `seat` if it plays `first` now (unseen cards dealt at random, everyone aiming at their bid). */
function evalCard(m: Match, seat: number, first: Card, rand: () => number, n: number): number {
  const mine = new Set(m.hands[seat]);
  const seen = new Set<Card>();
  for (const e of m.log) if (e.t === "play") seen.add(e.c);
  if (m.turned !== null) seen.add(m.turned);
  const unseen = DECK.filter((c) => !mine.has(c) && !seen.has(c));
  const voids = [0, 1, 2, 3].map(() => [false, false, false, false]);
  let tr: Play[] = [];
  for (const e of m.log) {
    if (e.t === "play") {
      if (tr.length && suitOf(e.c) !== suitOf(tr[0].c)) voids[e.s][suitOf(tr[0].c)] = true;
      tr.push({ s: e.s, c: e.c });
    } else if (e.t === "trick") tr = [];
  }
  let total = 0;
  for (let i = 0; i < n; i++) {
    // deal respecting known voids
    const hands = m.hands.map((h) => h.slice());
    const pool = shuffle(unseen, rand);
    const others = [0, 1, 2, 3].filter((s) => s !== seat);
    const room = others.map((s) => m.hands[s].length);
    for (const s of others) hands[s] = [];
    for (const c of pool) {
      let k = others.findIndex((s, j) => room[j] > 0 && !voids[s][suitOf(c)]);
      if (k < 0) k = room.findIndex((x) => x > 0);
      if (k < 0) break;
      hands[others[k]].push(c);
      room[k]--;
    }
    const took = m.took.slice();
    let trick = m.trick.slice();
    let turn = seat;
    let card: Card | null = first;
    for (let guard = 0; guard < 300; guard++) {
      const opts = legal({ hands, trick }, turn);
      if (!opts.length) break;
      const c = card ?? aimPick(opts, trick, m.trump, (m.bids[turn] ?? 0) - took[turn]);
      card = null;
      hands[turn].splice(hands[turn].indexOf(c), 1);
      trick = [...trick, { s: turn, c }];
      if (trick.length < 4) {
        turn = (turn + 1) % 4;
        continue;
      }
      const w = trick[winningIndex(trick, m.trump)].s;
      took[w]++;
      trick = [];
      turn = w;
      if (!hands[w].length) break;
    }
    total += roundScore(m.rules, m.bids[seat] ?? 0, took[seat]);
  }
  return total / n;
}

const SAMPLES: Record<Level, number> = { easy: 12, medium: 40, hard: 110 };

export type PlayWhy = "only" | "needWin" | "duck" | "dumpHigh" | "leadHigh" | "leadLow";
export function botPlay(m: Match, seat: number, level: Level, rand: () => number): { c: Card; why: PlayWhy } {
  const opts = legal(m, seat);
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.25) {
    const c = aimPick(opts, m.trick, m.trump, (m.bids[seat] ?? 0) - m.took[seat]);
    return { c, why: whyPlay(m, seat, c) };
  }
  let best = opts[0];
  let bv = -Infinity;
  for (const c of opts) {
    const v = evalCard(m, seat, c, rand, SAMPLES[level]) - str(c) * 0.0001;
    if (v > bv) {
      bv = v;
      best = c;
    }
  }
  return { c: best, why: whyPlay(m, seat, best) };
}

export function whyPlay(m: Match, seat: number, c: Card): PlayWhy {
  if (legal(m, seat).length === 1) return "only";
  const need = (m.bids[seat] ?? 0) - m.took[seat];
  if (!m.trick.length) return need > 0 ? "leadHigh" : "leadLow";
  const led = suitOf(m.trick[0].c);
  const best = m.trick[winningIndex(m.trick, m.trump)].c;
  const wins = beats(c, best, led, m.trump);
  if (wins) return "needWin";
  return need > 0 ? "duck" : str(c) >= 11 ? "dumpHigh" : "duck";
}

export const suggestBid = (m: Match, seat: number) => botBid(m, seat, "hard", () => 0.5);

export function decisionRand(seed: number, m: Pick<Match, "round" | "log">, seat: number) {
  return mulberry32((seed ^ Math.imul(m.round * 977 + m.log.length * 131 + seat * 17 + 1, 2654435761)) >>> 0);
}

export function botStep(m: Match, level: Level, rand: () => number): Match | null {
  if (m.phase === "bid") return bid(m, m.turn, botBid(m, m.turn, level, rand).n);
  if (m.phase === "play") return play(m, m.turn, botPlay(m, m.turn, level, rand).c);
  return null;
}
