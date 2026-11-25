/**
 * Arrow Words (mots fléchés / Schwedenrätsel / çengel bulmaca): the clues live inside the grid. Pure and shared with the
 * table (tables/src/plugins/arrowwords.ts), so a grid built from a seed is the same on every screen.
 *
 * The grid is R × C. Row 0 and column 0 are the edge: only clue squares and blank squares. Every word starts right
 * after a clue square that points at it: across words take the square on their left, down words the square above.
 * A clue square holds at most one across clue (→) and one down clue (↓). Squares no word uses are blank.
 * `build` places words from the language's bank (word → clue) by a seeded search that prefers crossings and tries many
 * times, keeping the densest grid; letters always agree at a crossing, and two letters never touch unless one word
 * holds them both, so every run of letters in the grid is a word with its own clue.
 */

export type Diff = "easy" | "medium" | "hard";
export type Dir = "a" | "d";
export type Clue = { dir: Dir; text: string; word: number };
export type Word = { dir: Dir; r: number; c: number; answer: string[]; clue: string; cells: number[]; at: number };
/** One square: a letter (the answer), a clue square (1–2 clues) or blank. */
export type Cell = { k: "l"; ch: string } | { k: "c"; clues: Clue[] } | { k: "b" };
export type Grid = { R: number; C: number; cells: Cell[]; words: Word[]; seed: number };

export const SIZES: Record<Diff, number> = { easy: 9, medium: 11, hard: 13 };
/** How many tries a build makes; the best (most letters, then most crossings) wins. */
const TRIES: Record<Diff, number> = { easy: 30, medium: 22, hard: 16 };
/** Word lengths allowed in a grid of that size (the edge row/column takes one square). */
const MAXLEN: Record<Diff, number> = { easy: 8, medium: 10, hard: 12 };

export function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Splits a "WORD|clue" bank (one per line) into pairs, keeping 2–MAX letter words; Array.from keeps whole letters. */
export function parseBank(text: string): [string[], string][] {
  const out: [string[], string][] = [];
  const seen = new Set<string>();
  for (const line of text.split("\n")) {
    const i = line.indexOf("|");
    if (i < 1) continue;
    const w = line.slice(0, i).trim();
    const c = line.slice(i + 1).trim();
    if (!w || !c || seen.has(w)) continue;
    seen.add(w);
    const L = Array.from(w);
    if (L.length >= 2 && L.length <= 12) out.push([L, c]);
  }
  return out;
}

type Work = {
  R: number;
  C: number;
  ch: (string | null)[];
  /** 0 free, 1 letter, 2 clue */
  kind: Uint8Array;
  /** clue square → across word index / down word index */
  ca: Int16Array;
  cd: Int16Array;
  /** letter square → across / down word index */
  la: Int16Array;
  ld: Int16Array;
  words: { dir: Dir; r: number; c: number; L: string[]; clue: string }[];
  cross: number;
};

function fresh(R: number, C: number): Work {
  const n = R * C;
  const kind = new Uint8Array(n);
  return {
    R,
    C,
    ch: Array(n).fill(null),
    kind,
    ca: new Int16Array(n).fill(-1),
    cd: new Int16Array(n).fill(-1),
    la: new Int16Array(n).fill(-1),
    ld: new Int16Array(n).fill(-1),
    words: [],
    cross: 0,
  };
}

/** Can word L go at (r, c) in direction d? Returns the number of crossings (−1 = no). */
function fits(w: Work, L: string[], r: number, c: number, d: Dir): number {
  const { R, C } = w;
  const dr = d === "d" ? 1 : 0;
  const dc = d === "a" ? 1 : 0;
  const n = L.length;
  if (r < 1 || c < 1) return -1;
  const er = r + dr * (n - 1);
  const ec = c + dc * (n - 1);
  if (er >= R || ec >= C) return -1;
  // the clue square before the word
  const pr = r - dr;
  const pc = c - dc;
  const p = pr * C + pc;
  if (w.kind[p] === 1) return -1;
  if (w.kind[p] === 2 && (d === "a" ? w.ca[p] : w.cd[p]) >= 0) return -1;
  // the square after the word must not be a letter
  const ar = er + dr;
  const ac = ec + dc;
  if (ar < R && ac < C && w.kind[ar * C + ac] === 1) return -1;
  let cross = 0;
  for (let k = 0; k < n; k++) {
    const rr = r + dr * k;
    const cc = c + dc * k;
    const i = rr * C + cc;
    if (w.kind[i] === 2) return -1;
    if (w.kind[i] === 1) {
      if (w.ch[i] !== L[k]) return -1;
      if ((d === "a" ? w.la[i] : w.ld[i]) >= 0) return -1;
      cross++;
      continue;
    }
    // a new letter: its side neighbours must not be letters (they would make a run without a clue)
    if (d === "a") {
      if (rr > 0 && w.kind[i - C] === 1) return -1;
      if (rr < R - 1 && w.kind[i + C] === 1) return -1;
    } else {
      if (cc > 0 && w.kind[i - 1] === 1) return -1;
      if (cc < C - 1 && w.kind[i + 1] === 1) return -1;
    }
  }
  if (cross === n) return -1;
  return cross;
}

function place(w: Work, L: string[], clue: string, r: number, c: number, d: Dir, cross: number) {
  const { C } = w;
  const dr = d === "d" ? 1 : 0;
  const dc = d === "a" ? 1 : 0;
  const idx = w.words.length;
  w.words.push({ dir: d, r, c, L, clue });
  const p = (r - dr) * C + (c - dc);
  w.kind[p] = 2;
  if (d === "a") w.ca[p] = idx;
  else w.cd[p] = idx;
  for (let k = 0; k < L.length; k++) {
    const i = (r + dr * k) * C + (c + dc * k);
    w.kind[i] = 1;
    w.ch[i] = L[k];
    if (d === "a") w.la[i] = idx;
    else w.ld[i] = idx;
  }
  w.cross += cross;
}

function shuffle<T>(a: T[], rand: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function attempt(pool: [string[], string][], R: number, C: number, maxLen: number, rand: () => number): Work {
  const w = fresh(R, C);
  const words = shuffle(pool.filter(([L]) => L.length <= maxLen), rand);
  const used = new Set<number>();
  // first word: along row 1 from column 1 (the classic opening), as long as fits
  let fi = words.findIndex(([L]) => L.length >= Math.min(C - 2, 6) && L.length <= C - 1);
  if (fi < 0) {
    // Korean words are 2–5 syllables: open with the longest one that fits instead
    let n = 1;
    words.forEach(([L], i) => {
      if (L.length > n && L.length <= C - 1) (n = L.length), (fi = i);
    });
  }
  if (fi < 0) return w;
  place(w, words[fi][0], words[fi][1], 1, 1, "a", 0);
  used.add(fi);
  // letter → every (word, position) holding it, so a crossing is looked up instead of searched for
  const byLetter = new Map<string, [number, number][]>();
  words.forEach(([L], wi) => L.forEach((ch, k) => {
    let a = byLetter.get(ch);
    if (!a) byLetter.set(ch, (a = []));
    a.push([wi, k]);
  }));
  for (let round = 0; round < 400; round++) {
    let best: { wi: number; r: number; c: number; d: Dir; x: number; s: number } | null = null;
    for (let i = 0; i < R * C; i++) {
      if (w.kind[i] !== 1) continue;
      const free: Dir[] = [];
      if (w.la[i] < 0) free.push("a");
      if (w.ld[i] < 0) free.push("d");
      if (!free.length) continue;
      const list = byLetter.get(w.ch[i]!);
      if (!list) continue;
      const ri = (i / C) | 0;
      const ci = i % C;
      for (const [wi, k] of list) {
        const L = words[wi][0];
        if (used.has(wi)) continue;
        for (const d of free) {
          const r = d === "d" ? ri - k : ri;
          const c = d === "a" ? ci - k : ci;
          const x = fits(w, L, r, c, d);
          if (x < 1) continue;
          // prefer more crossings, longer words, words packed near the top-left, and a little noise
          const sc = x * 9 + L.length * 2 - (r + c) * 0.15 + rand() * 6;
          if (!best || sc > best.s) best = { wi, r, c, d, x, s: sc };
        }
      }
    }
    if (!best) break;
    place(w, words[best.wi][0], words[best.wi][1], best.r, best.c, best.d, best.x);
    used.add(best.wi);
  }
  return w;
}

const letters = (w: Work) => {
  let n = 0;
  for (let i = 0; i < w.kind.length; i++) if (w.kind[i] === 1) n++;
  return n;
};

/** Builds the grid for a seed: many tries, the densest wins. */
export function build(pool: [string[], string][], d: Diff, seed: number): Grid {
  const S = SIZES[d];
  const rand = mulberry32(seed);
  let best: Work | null = null;
  let bestScore = -1;
  for (let t = 0; t < TRIES[d]; t++) {
    const w = attempt(pool, S, S, MAXLEN[d], rand);
    const sc = letters(w) * 4 + w.cross * 3 + w.words.length;
    if (sc > bestScore) {
      bestScore = sc;
      best = w;
    }
  }
  return finish(best!, seed);
}

function finish(w: Work, seed: number): Grid {
  const { R, C } = w;
  // reading order of the clues: down the grid, left to right
  const order = w.words
    .map((x, i) => ({ i, at: (x.r - (x.dir === "d" ? 1 : 0)) * C + (x.c - (x.dir === "a" ? 1 : 0)) }))
    .sort((a, b) => a.at - b.at || (w.words[a.i].dir === "a" ? -1 : 1));
  const remap = new Map<number, number>();
  order.forEach((o, k) => remap.set(o.i, k));
  const words: Word[] = order.map((o) => {
    const x = w.words[o.i];
    const dr = x.dir === "d" ? 1 : 0;
    const dc = x.dir === "a" ? 1 : 0;
    return {
      dir: x.dir,
      r: x.r,
      c: x.c,
      answer: x.L,
      clue: x.clue,
      cells: x.L.map((_, k) => (x.r + dr * k) * C + (x.c + dc * k)),
      at: o.at,
    };
  });
  const cells: Cell[] = [];
  for (let i = 0; i < R * C; i++) {
    if (w.kind[i] === 1) cells.push({ k: "l", ch: w.ch[i]! });
    else if (w.kind[i] === 2) {
      const clues: Clue[] = [];
      if (w.ca[i] >= 0) clues.push({ dir: "a", text: w.words[w.ca[i]].clue, word: remap.get(w.ca[i])! });
      if (w.cd[i] >= 0) clues.push({ dir: "d", text: w.words[w.cd[i]].clue, word: remap.get(w.cd[i])! });
      cells.push({ k: "c", clues });
    } else cells.push({ k: "b" });
  }
  return { R, C, cells, words, seed };
}

/** How full a grid is: letters over the squares that could hold one (the edge doesn't count). */
export function density(g: Grid): number {
  let n = 0;
  g.cells.forEach((c) => {
    if (c.k === "l") n++;
  });
  return n / ((g.R - 1) * (g.C - 1));
}

/** The Daily grid and the Challenge are Easy-sized (9 × 9): quick to finish in one sitting. */
export const DAILY_DIFF: Diff = "easy";
export const RACE_DIFF: Diff = "easy";

/** Stars: no letter revealed = 3, one or two = 2, more = 1. */
export const starsFor = (hints: number) => (hints === 0 ? 3 : hints <= 2 ? 2 : 1);

/** True when every letter square of `input` holds the grid's letter. */
export const isSolved = (g: Grid, input: readonly string[]) => g.cells.every((c, i) => c.k !== "l" || input[i] === c.ch);

/** How many letter squares hold the right letter, out of how many. */
export function correctCount(g: Grid, input: readonly string[]): [number, number] {
  let ok = 0;
  let n = 0;
  g.cells.forEach((c, i) => {
    if (c.k !== "l") return;
    n++;
    if (input[i] === c.ch) ok++;
  });
  return [ok, n];
}
