/**
 * Daifugō / President (大富豪), four players. Ahrefs 21 Nov 2026: JP 大富豪 32K KD 8 (+ルール 6.0K KD 1, オンライン 2.9K, 無料 1.6K);
 * US president card game 1.1K KD 4; elsewhere under 900.
 * 53 cards: id = rank × 4 + suit for the 52 (rank 0 = 3 … 12 = 2; suit 0 ♠ 1 ♥ 2 ♦ 3 ♣) and JOKER = 52.
 * Rules (the common Japanese set): play a single, a set of the same rank (2–4) or a run of 3+ in one suit; the next player beats it
 * with the same shape and a higher rank, or passes; when everyone else has passed, the field clears and the last player leads.
 * The joker stands for any card and is the highest single; ♠3 beats a lone joker (スペ3). Any play with an 8 clears the field and the
 * same player leads again (8切り). A set of four turns the order upside down until the next one (革命). The first out is 大富豪,
 * then 富豪, 貧民, and the last 大貧民. From the second game the 大貧民 gives their two best cards to the 大富豪 and the 貧民 one to
 * the 富豪, who give back cards of their choice. Deterministic apart from the shuffle.
 */

export const JOKER = 52;
export const rankOf = (id: number) => (id === JOKER ? 13 : Math.floor(id / 4));
export const suitOf = (id: number) => (id === JOKER ? -1 : id % 4);
export const RANKS = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"];
export const SUITS = ["♠", "♥", "♦", "♣"];
const EIGHT = 5;
export const D3 = 2 * 1 + 0; // ♦3 = rank 0, suit 2
const SPADE3 = 0;

export type Seat = 0 | 1 | 2 | 3;
export const SEATS = 4;
/** A play: the cards, its shape and the rank it counts as (a run counts as its lowest card). */
export type Play = { cards: number[]; kind: "set" | "run"; n: number; rank: number; suit?: number };
export type Phase = "give" | "play" | "done";
export type Game = {
  hands: number[][];
  turn: Seat;
  field: Play | null;
  /** Who played the field's top play. */
  by: Seat | null;
  /** Seats that have passed since the last play. */
  passed: boolean[];
  /** Finish order so far. */
  out: Seat[];
  rev: boolean;
  phase: Phase;
  /** Last action, for the screen: who, what (null = pass), and whether it cut (8) or turned (革命). */
  last: { seat: Seat; play: Play | null; cut?: boolean; rev?: boolean; cleared?: boolean } | null;
  /** The card swap still to do at the start of a game: the seats that must give back, and how many each. */
  owe: { from: Seat; to: Seat; n: number }[];
  seq: number;
};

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

/** Sort a hand weakest first (in normal order), the joker last. */
export const sortHand = (h: number[]) => [...h].sort((a, b) => a - b);

/**
 * A new game. `ranks` = last game's finish order (大富豪 first) or null for the first game: then the ♦3 holder starts; otherwise the
 * 大貧民 starts after the swap. The weaker players' best cards are passed at once; what the stronger players give back is `owe`.
 */
export function deal(seed: number, ranks: Seat[] | null): Game {
  const r = rng(seed);
  const d = Array.from({ length: 53 }, (_, i) => i);
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  const hands: number[][] = [[], [], [], []];
  // the first player (or the 大貧民) gets the 14th card
  const first: Seat = ranks ? ranks[3] : 0;
  d.forEach((c, i) => hands[(first + i) % SEATS].push(c));
  for (let s = 0; s < SEATS; s++) hands[s] = sortHand(hands[s]);
  let turn: Seat = first;
  if (!ranks) turn = hands.findIndex((h) => h.includes(D3)) as Seat;
  const g: Game = { hands, turn, field: null, by: null, passed: [false, false, false, false], out: [], rev: false, phase: "play", last: null, owe: [], seq: 0 };
  if (ranks) {
    const [rich, well, poor, poorest] = ranks;
    give(g, poorest, rich, best(g.hands[poorest], 2));
    give(g, poor, well, best(g.hands[poor], 1));
    g.owe = [
      { from: rich, to: poorest, n: 2 },
      { from: well, to: poor, n: 1 },
    ];
    g.phase = "give";
  }
  return g;
}

/** Strength of a card in normal order (joker on top). */
const power = (id: number) => (id === JOKER ? 14 : rankOf(id));
const best = (h: number[], n: number) => [...h].sort((a, b) => power(b) - power(a)).slice(0, n);
function give(g: Game, from: Seat, to: Seat, cards: number[]) {
  g.hands[from] = g.hands[from].filter((c) => !cards.includes(c));
  g.hands[to] = sortHand([...g.hands[to], ...cards]);
}

/** A stronger player gives back the cards they chose (the right number, from their own hand). */
export function giveBack(g0: Game, from: Seat, cards: number[]): Game {
  const o = g0.owe.find((x) => x.from === from);
  if (!o || cards.length !== o.n || !cards.every((c) => g0.hands[from].includes(c))) return g0;
  const g = clone(g0);
  give(g, from, o.to, cards);
  g.owe = g.owe.filter((x) => x.from !== from);
  if (!g.owe.length) g.phase = "play";
  g.seq++;
  return g;
}

/** The weakest cards to give back (bots, and the default pick). */
export const weakest = (h: number[], n: number) => [...h].sort((a, b) => power(a) - power(b)).slice(0, n);

const clone = (g: Game): Game => ({ ...g, hands: g.hands.map((h) => [...h]), passed: [...g.passed], out: [...g.out], owe: g.owe.map((o) => ({ ...o })) });

/** Every play a hand could make, on an empty field (all shapes). */
export function allPlays(hand: number[]): Play[] {
  const out: Play[] = [];
  const joker = hand.includes(JOKER);
  const byRank: number[][] = Array.from({ length: 13 }, () => []);
  for (const c of hand) if (c !== JOKER) byRank[rankOf(c)].push(c);
  if (joker) out.push({ cards: [JOKER], kind: "set", n: 1, rank: 13 });
  for (let r = 0; r < 13; r++) {
    const cs = byRank[r];
    for (let n = 1; n <= cs.length; n++) out.push({ cards: cs.slice(0, n), kind: "set", n, rank: r });
    // the joker can make a set one bigger (never a set of 5)
    if (joker && cs.length >= 1 && cs.length < 4) for (let n = 1; n <= cs.length; n++) out.push({ cards: [...cs.slice(0, n), JOKER], kind: "set", n: n + 1, rank: r });
  }
  // runs of 3+ in one suit, the joker filling at most one gap
  for (let s = 0; s < 4; s++) {
    const has = (r: number) => hand.includes(r * 4 + s);
    for (let lo = 0; lo < 13; lo++) {
      let used = false;
      const cards: number[] = [];
      for (let r = lo; r < 13; r++) {
        if (has(r)) cards.push(r * 4 + s);
        else if (joker && !used) {
          used = true;
          cards.push(JOKER);
        } else break;
        if (cards.length >= 3 && !(cards[0] === JOKER)) out.push({ cards: [...cards], kind: "run", n: cards.length, rank: lo, suit: s });
      }
    }
  }
  return dedupe(out);
}

function dedupe(ps: Play[]) {
  const seen = new Set<string>();
  return ps.filter((p) => {
    const k = `${p.kind}${p.n}:${p.rank}:${[...p.cards].sort((a, b) => a - b).join(",")}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Does `p` beat the field's top play? */
export function beats(p: Play, top: Play | null, rev: boolean): boolean {
  if (!top) return true;
  if (p.kind !== top.kind || p.n !== top.n) return false;
  // スペ3: ♠3 alone beats the joker alone
  if (top.n === 1 && top.cards[0] === JOKER) return p.cards[0] === SPADE3;
  if (p.n === 1 && p.cards[0] === JOKER) return true;
  return rev ? p.rank < top.rank : p.rank > top.rank;
}

/** The plays the seat to move may make now. */
export const legalPlays = (g: Game): Play[] => (g.phase !== "play" ? [] : allPlays(g.hands[g.turn]).filter((p) => beats(p, g.field, g.rev)));

/** Make a play from a set of chosen cards (the screen's selection), if it is one. */
export function playFrom(cards: number[], g: Game): Play | null {
  const want = [...cards].sort((a, b) => a - b).join(",");
  return legalPlays(g).find((p) => [...p.cards].sort((a, b) => a - b).join(",") === want) ?? null;
}

const nextSeat = (g: Game, from: Seat): Seat => {
  for (let k = 1; k <= SEATS; k++) {
    const s = ((from + k) % SEATS) as Seat;
    if (!g.out.includes(s)) return s;
  }
  return from;
};

function clearField(g: Game, leader: Seat) {
  g.field = null;
  g.by = null;
  g.passed = [false, false, false, false];
  g.turn = g.out.includes(leader) ? nextSeat(g, leader) : leader;
}

function finishCheck(g: Game) {
  const left = ([0, 1, 2, 3] as Seat[]).filter((s) => !g.out.includes(s));
  if (left.length === 1) {
    g.out.push(left[0]);
    g.phase = "done";
  }
}

/** The seat to move plays `p` (which must be legal). */
export function play(g0: Game, p: Play): Game {
  if (g0.phase !== "play" || !legalPlays(g0).some((q) => q.cards.join() === p.cards.join())) return g0;
  const g = clone(g0);
  const s = g.turn;
  g.hands[s] = g.hands[s].filter((c) => !p.cards.includes(c));
  const cut = p.cards.some((c) => c !== JOKER && rankOf(c) === EIGHT);
  const turned = p.kind === "set" && p.n >= 4;
  if (turned) g.rev = !g.rev;
  g.field = p;
  g.by = s;
  g.passed = [false, false, false, false];
  g.last = { seat: s, play: p, cut, rev: turned };
  g.seq++;
  if (!g.hands[s].length) g.out.push(s);
  finishCheck(g);
  if (g.phase === "done") return g;
  if (cut) {
    clearField(g, s);
    g.last.cleared = true;
    return g;
  }
  g.turn = nextSeat(g, s);
  return g;
}

/** The seat to move passes; once everyone still in has passed since the last play, the field clears. */
export function pass(g0: Game): Game {
  if (g0.phase !== "play" || !g0.field) return g0;
  const g = clone(g0);
  const s = g.turn;
  g.passed[s] = true;
  g.last = { seat: s, play: null };
  g.seq++;
  const nxt = nextSeat(g, s);
  // everyone in, other than the one who played last, has passed (or the player who played last is out)
  const waiting = ([0, 1, 2, 3] as Seat[]).filter((x) => !g.out.includes(x) && x !== g.by && !g.passed[x]);
  if (!waiting.length) {
    clearField(g, g.by!);
    g.last.cleared = true;
    return g;
  }
  g.turn = nxt;
  return g;
}

/* ---------------- Hops and the other bots ---------------- */

export type Level = "easy" | "medium" | "hard";

/** How strong a card is in the current order (the joker always on top). */
const str = (id: number, rev: boolean) => (id === JOKER ? 14 : rev ? 12 - rankOf(id) : rankOf(id));

/** What a play costs: its cards' strength, plus a fine for breaking a bigger set or a run the hand holds. */
function cost(p: Play, hand: number[], rev: boolean) {
  let v = p.cards.reduce((a, c) => a + str(c, rev) ** 1.6, 0) / p.cards.length;
  if (p.cards.includes(JOKER) && p.n > 1) v += 9;
  if (p.kind === "set" && p.rank < 13) {
    const same = hand.filter((c) => c !== JOKER && rankOf(c) === p.rank).length;
    if (same > p.cards.filter((c) => c !== JOKER).length) v += 6;
  }
  for (const c of p.cards) if (c !== JOKER && p.kind === "set" && inRun(hand, c)) v += 4;
  // getting rid of more cards at once is good
  v -= p.n * 2.2;
  return v;
}
const inRun = (hand: number[], c: number) => {
  const s = suitOf(c);
  const r = rankOf(c);
  const h = (x: number) => x >= 0 && x < 13 && hand.includes(x * 4 + s);
  return (h(r - 1) && h(r + 1)) || (h(r + 1) && h(r + 2)) || (h(r - 1) && h(r - 2));
};

/** A bot's move: a play, or null to pass. */
export function botMove(g: Game, level: Level, rand = Math.random): Play | null {
  const hand = g.hands[g.turn];
  const plays = legalPlays(g);
  if (!plays.length) return null;
  // can go out right now
  const all = plays.find((p) => p.cards.length === hand.length);
  if (all && level !== "easy") return all;
  if (level === "easy") {
    if (g.field && rand() < 0.25) return null;
    return rand() < 0.5 ? plays[Math.floor(rand() * plays.length)] : [...plays].sort((a, b) => cost(a, hand, g.rev) - cost(b, hand, g.rev))[0];
  }
  if (level === "hard") return rollout(g, plays, rand);
  const scored = plays.map((p) => {
    const v = cost(p, hand, g.rev);
    return { p, v };
  });
  scored.sort((a, b) => a.v - b.v);
  const top = scored[0];
  // following: hold back the strongest cards while the hand is big
  if (g.field && hand.length > 5) {
    const strong = top.p.cards.some((c) => str(c, g.rev) >= 13);
    if (strong) return null;
  }
  return top.p;
}

/**
 * Hard: the 6 cheapest plays (and passing, when allowed) are each tried against 14 guesses of the hidden hands, played out to the
 * end of the game by Medium on every seat; the choice with the best average finishing place wins.
 */
const SAMPLES = 14;
function rollout(g: Game, plays: Play[], rand: () => number): Play | null {
  const me = g.turn;
  const hand = g.hands[me];
  const opts: (Play | null)[] = [...plays].sort((a, b) => cost(a, hand, g.rev) - cost(b, hand, g.rev)).slice(0, 6);
  if (g.field) opts.push(null);
  if (opts.length === 1) return opts[0];
  const others = ([0, 1, 2, 3] as Seat[]).filter((s) => s !== me && !g.out.includes(s));
  const pool = others.flatMap((s) => g.hands[s]);
  const total = opts.map(() => 0);
  for (let k = 0; k < SAMPLES; k++) {
    const d = [...pool];
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [d[i], d[j]] = [d[j], d[i]];
    }
    const guess = clone(g);
    let at = 0;
    for (const s of others) {
      const n = g.hands[s].length;
      guess.hands[s] = sortHand(d.slice(at, at + n));
      at += n;
    }
    opts.forEach((o, i) => {
      let x = o ? play(guess, o) : pass(guess);
      let n = 0;
      while (x.phase === "play" && !x.out.includes(me) && n++ < 300) {
        const m = botMove(x, "medium", rand);
        x = m ? play(x, m) : pass(x);
      }
      const place = x.out.indexOf(me);
      total[i] += place < 0 ? x.out.length : place;
    });
  }
  let best = 0;
  for (let i = 1; i < opts.length; i++) if (total[i] < total[best]) best = i;
  return opts[best];
}

/** Teach me: Hard's choice (null = pass is best). */
export const teach = (g: Game): Play | null => botMove(g, "hard");

/** Points for a finish place: 大富豪 3, 富豪 2, 貧民 1, 大貧民 0. */
export const placePoints = (place: number) => [3, 2, 1, 0][place] ?? 0;

/** Text of a card for labels: "10♠", "JOKER". */
export const cardText = (id: number) => (id === JOKER ? "JOKER" : `${RANKS[rankOf(id)]}${SUITS[suitOf(id)]}`);
