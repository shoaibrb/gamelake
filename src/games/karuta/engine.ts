/**
 * Hyakunin Isshu karuta (百人一首かるた) against Hops: a one-on-one game in the spirit of competitive karuta (競技かるた), made short
 * for the web. Each side lays out its cards (torifuda, the second half of a poem); the reader reads poems one by one, some of them
 * for cards that are not on the table (空札, "dead cards"). The first to touch the card that matches the poem takes it:
 * - a card on your own side: one card fewer for you;
 * - a card on the other side: one fewer there, and you send them one of yours (送り札), so you are still one fewer;
 * - a wrong card, or any card while a dead card is read: お手つき (fault), the other side sends you one of theirs.
 * Whoever clears their side first wins. Pure: the page keeps the clock and calls these with the times.
 */

import { POEMS } from "./poems";

export type Level = "easy" | "medium" | "hard";
export type Who = 0 | 1; // 0 = you, 1 = Hops
export type Poem = {
  no: number;
  kami: string;
  shimo: string;
  /** Reading split into morae: kana and romaji, " " between the verses. */
  kamiK: string[];
  kamiR: string[];
  shimoK: string[];
  shimoR: string[];
  /** Morae of the reading until the poem is certain (決まり字). */
  kim: number;
  fuda: [string, string, string];
  poet: string;
  poetR: string;
};

export const poems: Poem[] = POEMS.map((r) => ({
  no: r[0],
  kami: r[1],
  shimo: r[2],
  kamiK: r[3].split("|"),
  kamiR: r[4].split("|"),
  shimoK: r[5].split("|"),
  shimoR: r[6].split("|"),
  kim: r[7],
  fuda: r[8].split("/") as [string, string, string],
  poet: r[9],
  poetR: r[10],
}));

/** Cards on each side and dead cards read among them. */
export const SIDE_N: Record<Level, number> = { easy: 8, medium: 12, hard: 15 };
export const deadFor = (level: Level) => Math.round(SIDE_N[level] / 2);

/** Reading pace: one mora every MORA_MS, a pause between the halves, and a rest after a poem. */
export const MORA_MS = 230;
export const HALF_GAP_MS = 700;
export const AFTER_MS = 1600;

export type Take = { poem: number; by: Who; from: Who; at: number; ms: number };
export type Game = {
  sides: [number[], number[]];
  /** Poem indexes in reading order. */
  reads: number[];
  /** Index into `reads` of the poem being read (−1 before the first). */
  at: number;
  /** Who has touched wrongly during this read (they can't take it any more). */
  locked: [boolean, boolean];
  /** The read is over: someone took it, or it was a dead card read to the end. */
  closed: boolean;
  takes: Take[];
  faults: [number, number];
  /** What just happened, for the page's sign: a take, a fault (by who) and the card sent across. */
  last: { kind: "take" | "fault"; who: Who; poem: number; sent: number | null } | null;
  rng: number;
  done: boolean;
  winner: Who | null;
  seq: number;
};

function rand(st: number): [number, number] {
  let t = (st + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, (st + 0x6d2b79f5) | 0];
}

function shuffle<T>(a: T[], st: number): [T[], number] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const [r, n] = rand(st);
    st = n;
    const j = Math.floor(r * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return [b, st];
}

export function deal(seed: number, level: Level): Game {
  const n = SIDE_N[level];
  const [all, st1] = shuffle(
    poems.map((_, i) => i),
    seed | 0,
  );
  const mine = all.slice(0, n);
  const hops = all.slice(n, 2 * n);
  const dead = all.slice(2 * n, 2 * n + deadFor(level));
  const [reads, st] = shuffle([...mine, ...hops, ...dead], st1);
  return { sides: [mine, hops], reads, at: -1, locked: [false, false], closed: true, takes: [], faults: [0, 0], last: null, rng: st, done: false, winner: null, seq: 0 };
}

export const current = (g: Game) => (g.at >= 0 && g.at < g.reads.length ? g.reads[g.at] : -1);
export const sideOf = (g: Game, poem: number): Who | -1 => (g.sides[0].includes(poem) ? 0 : g.sides[1].includes(poem) ? 1 : -1);
export const onTable = (g: Game, poem: number) => sideOf(g, poem) !== -1;

function finish(g: Game): Game {
  const a = g.sides[0].length;
  const b = g.sides[1].length;
  if (a === 0 || b === 0) return { ...g, done: true, winner: a === 0 ? 0 : 1, closed: true };
  return g;
}

/** Start reading the next poem; the game ends when the reads run out (fewer cards left wins). */
export function next(g: Game): Game {
  if (g.done) return g;
  const at = g.at + 1;
  if (at >= g.reads.length) {
    const a = g.sides[0].length;
    const b = g.sides[1].length;
    return { ...g, at, done: true, closed: true, winner: a < b ? 0 : b < a ? 1 : null, seq: g.seq + 1 };
  }
  return { ...g, at, locked: [false, false], closed: false, last: null, seq: g.seq + 1 };
}

/** Move one card from `from`'s side to the other side (the one at a random place). */
function send(g: Game, from: Who): [Game, number | null] {
  const side = g.sides[from];
  if (!side.length) return [g, null];
  const [r, st] = rand(g.rng);
  const card = side[Math.floor(r * side.length)];
  const sides: [number[], number[]] = [g.sides[0].slice(), g.sides[1].slice()];
  sides[from] = sides[from].filter((c) => c !== card);
  sides[1 - from] = [...sides[1 - from], card];
  return [{ ...g, sides, rng: st }, card];
}

export type TakeResult = "took" | "fault" | "ignored";

/** `who` touches `card` at `at` ms after the read started (`ms` = reaction after the 決まり字, for the stats). */
export function touch(g: Game, who: Who, card: number, ms = 0, at = 0): [Game, TakeResult] {
  if (g.done || g.closed || g.locked[who]) return [g, "ignored"];
  const poem = current(g);
  const from = sideOf(g, card);
  if (from === -1) return [g, "ignored"];
  if (card === poem) {
    const sides: [number[], number[]] = [g.sides[0].slice(), g.sides[1].slice()];
    sides[from] = sides[from].filter((c) => c !== card);
    let ng: Game = { ...g, sides, closed: true, takes: [...g.takes, { poem, by: who, from, at, ms }], seq: g.seq + 1 };
    let sent: number | null = null;
    if (from !== who) [ng, sent] = send(ng, who);
    return [finish({ ...ng, last: { kind: "take", who, poem, sent } }), "took"];
  }
  // お手つき: the other side sends you a card, and you sit this read out
  const locked: [boolean, boolean] = [g.locked[0], g.locked[1]];
  locked[who] = true;
  const faults: [number, number] = [g.faults[0], g.faults[1]];
  faults[who]++;
  const [ng, sent] = send({ ...g, locked, faults, seq: g.seq + 1 }, (1 - who) as Who);
  const both = locked[0] && locked[1];
  return [finish({ ...ng, closed: ng.closed || (both && !onTable(ng, poem)), last: { kind: "fault", who, poem, sent } }), "fault"];
}

/** The read ends untaken (a dead card, or nobody took it in time). */
export const close = (g: Game): Game => (g.closed ? g : { ...g, closed: true, seq: g.seq + 1 });

/* ---- timing ---- */

const realMorae = (a: string[]) => a.filter((m) => m !== " ").length;
/** Morae shown at `t` ms into the read: the first half, then (after a short pause) the second. Spaces count, so verses stay apart. */
export function shown(p: Poem, t: number): { kami: number; shimo: number } {
  const k = Math.min(p.kamiK.length, Math.max(0, Math.floor(t / MORA_MS)));
  if (k < p.kamiK.length) return { kami: k, shimo: 0 };
  const t2 = t - p.kamiK.length * MORA_MS - HALF_GAP_MS;
  return { kami: k, shimo: Math.min(p.shimoK.length, Math.max(0, Math.floor(t2 / MORA_MS))) };
}
/** When the poem's 決まり字 has been read (ms into the read). */
export function decidedAt(p: Poem): number {
  let real = 0;
  for (let i = 0; i < p.kamiK.length; i++) {
    if (p.kamiK[i] !== " ") real++;
    if (real >= p.kim) return (i + 1) * MORA_MS;
  }
  return p.kamiK.length * MORA_MS;
}
export const secondHalfAt = (p: Poem) => p.kamiK.length * MORA_MS + HALF_GAP_MS;
export const readLength = (p: Poem) => secondHalfAt(p) + p.shimoK.length * MORA_MS;
export { realMorae };

/** When Hops grabs (ms into the read): Easy waits for the second half, Normal a little less, Hard goes soon after the 決まり字. */
export function hopsAt(p: Poem, level: Level, r: number): number {
  if (level === "easy") return secondHalfAt(p) + 2300 + r * 1800;
  if (level === "medium") return secondHalfAt(p) + 1500 + r * 1500;
  return decidedAt(p) + 900 + r * 1000;
}
