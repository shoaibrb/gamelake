/**
 * Sudoku engine: unique-solution generator, technique-based grading, hints.
 * Grids are number[81], 0 = empty. Candidates are 9-bit masks (bit d-1 = digit d).
 */

import { hashSeed, mulberry32, todayKey } from "../minesweeper/engine";

export type Difficulty = "easy" | "medium" | "hard";
export type Grid = number[];

export const ALL = 0x1ff;
export const rowOf = (i: number) => Math.floor(i / 9);
export const colOf = (i: number) => i % 9;
export const boxOf = (i: number) =>
  Math.floor(rowOf(i) / 3) * 3 + Math.floor(colOf(i) / 3);

/** The 27 units (9 rows, 9 cols, 9 boxes) as cell index lists. */
export const UNITS: number[][] = (() => {
  const u: number[][] = [];
  for (let r = 0; r < 9; r++)
    u.push(Array.from({ length: 9 }, (_, c) => r * 9 + c));
  for (let c = 0; c < 9; c++)
    u.push(Array.from({ length: 9 }, (_, r) => r * 9 + c));
  for (let b = 0; b < 9; b++) {
    const r0 = Math.floor(b / 3) * 3;
    const c0 = (b % 3) * 3;
    u.push(
      Array.from(
        { length: 9 },
        (_, k) => (r0 + Math.floor(k / 3)) * 9 + c0 + (k % 3),
      ),
    );
  }
  return u;
})();

/** Every cell's 20 peers (same row, column or box). */
export const PEERS: number[][] = Array.from({ length: 81 }, (_, i) => {
  const s = new Set<number>();
  for (const u of UNITS)
    if (u.includes(i)) u.forEach((j) => j !== i && s.add(j));
  return [...s];
});

export const bitCount = (m: number) => {
  let n = 0;
  while (m) {
    m &= m - 1;
    n++;
  }
  return n;
};
export const digitsOf = (m: number) => {
  const out: number[] = [];
  for (let d = 1; d <= 9; d++) if (m & (1 << (d - 1))) out.push(d);
  return out;
};

export function candidates(g: Grid, i: number): number {
  if (g[i]) return 0;
  let m = ALL;
  for (const p of PEERS[i]) if (g[p]) m &= ~(1 << (g[p] - 1));
  return m;
}

/* ---------------- Solver (counts up to `limit` solutions) ---------------- */

export function countSolutions(g: Grid, limit = 2): number {
  const grid = g.slice();
  let count = 0;
  const rec = (): boolean => {
    // pick the empty cell with fewest candidates
    let best = -1;
    let bestMask = 0;
    let bestN = 10;
    for (let i = 0; i < 81; i++) {
      if (grid[i]) continue;
      const m = candidates(grid, i);
      const n = bitCount(m);
      if (n === 0) return false;
      if (n < bestN) {
        best = i;
        bestMask = m;
        bestN = n;
        if (n === 1) break;
      }
    }
    if (best < 0) {
      count++;
      return count >= limit;
    }
    for (const d of digitsOf(bestMask)) {
      grid[best] = d;
      if (rec()) return true;
    }
    grid[best] = 0;
    return false;
  };
  rec();
  return count;
}

export function solve(g: Grid): Grid | null {
  const grid = g.slice();
  const rec = (): boolean => {
    let best = -1;
    let bestMask = 0;
    let bestN = 10;
    for (let i = 0; i < 81; i++) {
      if (grid[i]) continue;
      const m = candidates(grid, i);
      const n = bitCount(m);
      if (n === 0) return false;
      if (n < bestN) {
        best = i;
        bestMask = m;
        bestN = n;
      }
    }
    if (best < 0) return true;
    for (const d of digitsOf(bestMask)) {
      grid[best] = d;
      if (rec()) return true;
    }
    grid[best] = 0;
    return false;
  };
  return rec() ? grid : null;
}

/* ---------------- Human-style logical solver for grading & hints ---------------- */

export type Step =
  | { kind: "naked"; cell: number; digit: number }
  | {
      kind: "hidden";
      cell: number;
      digit: number;
      unit: "row" | "col" | "box";
    };

const unitKind = (u: number): "row" | "col" | "box" =>
  u < 9 ? "row" : u < 18 ? "col" : "box";

/** Find the easiest next placement using singles on the plain candidate grid. */
export function findSingle(g: Grid): Step | null {
  for (let i = 0; i < 81; i++) {
    if (g[i]) continue;
    const m = candidates(g, i);
    if (bitCount(m) === 1)
      return { kind: "naked", cell: i, digit: digitsOf(m)[0] };
  }
  for (let u = 0; u < 27; u++) {
    for (let d = 1; d <= 9; d++) {
      const bit = 1 << (d - 1);
      let spot = -1;
      let n = 0;
      let present = false;
      for (const i of UNITS[u]) {
        if (g[i] === d) {
          present = true;
          break;
        }
        if (!g[i] && candidates(g, i) & bit) {
          spot = i;
          n++;
        }
      }
      if (!present && n === 1)
        return { kind: "hidden", cell: spot, digit: d, unit: unitKind(u) };
    }
  }
  return null;
}

/**
 * Grade a puzzle by what it takes to finish:
 *  1 = naked + hidden singles; 2 = needs candidate eliminations (pointing pairs,
 *  naked pairs) on top; 3 = needs more than that.
 */
export function grade(puzzle: Grid): { level: 1 | 2 | 3; steps: number } {
  const g = puzzle.slice();
  const cand: number[] = g.map((_, i) => candidates(g, i));
  let level: 1 | 2 | 3 = 1;
  let steps = 0;

  const place = (i: number, d: number) => {
    g[i] = d;
    cand[i] = 0;
    for (const p of PEERS[i]) cand[p] &= ~(1 << (d - 1));
  };

  for (;;) {
    if (g.every((v) => v)) return { level, steps };
    let moved = false;
    // naked singles
    for (let i = 0; i < 81 && !moved; i++) {
      if (!g[i] && bitCount(cand[i]) === 1) {
        place(i, digitsOf(cand[i])[0]);
        moved = true;
      }
    }
    // hidden singles
    for (let u = 0; u < 27 && !moved; u++) {
      for (let d = 1; d <= 9 && !moved; d++) {
        const bit = 1 << (d - 1);
        const spots = UNITS[u].filter((i) => !g[i] && cand[i] & bit);
        if (spots.length === 1 && !UNITS[u].some((i) => g[i] === d)) {
          place(spots[0], d);
          moved = true;
        }
      }
    }
    if (moved) {
      steps++;
      continue;
    }
    // eliminations: pointing (box -> line) and naked pairs
    let elim = false;
    for (let b = 18; b < 27; b++) {
      for (let d = 1; d <= 9; d++) {
        const bit = 1 << (d - 1);
        const spots = UNITS[b].filter((i) => !g[i] && cand[i] & bit);
        if (spots.length < 2) continue;
        const rows = new Set(spots.map(rowOf));
        const cols = new Set(spots.map(colOf));
        const line =
          rows.size === 1
            ? UNITS[rowOf(spots[0])]
            : cols.size === 1
              ? UNITS[9 + colOf(spots[0])]
              : null;
        if (!line) continue;
        for (const i of line) {
          if (!spots.includes(i) && cand[i] & bit) {
            cand[i] &= ~bit;
            elim = true;
          }
        }
      }
    }
    for (let u = 0; u < 27; u++) {
      const pairs = UNITS[u].filter((i) => !g[i] && bitCount(cand[i]) === 2);
      for (let a = 0; a < pairs.length; a++) {
        for (let b = a + 1; b < pairs.length; b++) {
          if (cand[pairs[a]] !== cand[pairs[b]]) continue;
          const m = cand[pairs[a]];
          for (const i of UNITS[u]) {
            if (i !== pairs[a] && i !== pairs[b] && !g[i] && cand[i] & m) {
              cand[i] &= ~m;
              elim = true;
            }
          }
        }
      }
    }
    if (elim) {
      level = Math.max(level, 2) as 1 | 2 | 3;
      continue;
    }
    return { level: 3, steps };
  }
}

/* ---------------- Generator ---------------- */

function shuffle<T>(a: T[], rand: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fullGrid(rand: () => number): Grid {
  const g: Grid = new Array(81).fill(0);
  const rec = (i: number): boolean => {
    if (i === 81) return true;
    const m = candidates(g, i);
    for (const d of shuffle(digitsOf(m), rand)) {
      g[i] = d;
      if (rec(i + 1)) return true;
    }
    g[i] = 0;
    return false;
  };
  rec(0);
  return g;
}

/** Target clue counts and the grade each difficulty must hit. */
const TARGET: Record<
  Difficulty,
  { clues: number; level: 1 | 2 | 3; accept: (l: number) => boolean }
> = {
  easy: { clues: 38, level: 1, accept: (l) => l === 1 },
  medium: { clues: 30, level: 1, accept: (l) => l <= 2 },
  hard: { clues: 26, level: 2, accept: (l) => l === 2 },
};

export type Puzzle = {
  puzzle: Grid;
  solution: Grid;
  level: number;
  clues: number;
};

/**
 * Remove clues in symmetric pairs while the solution stays unique, stopping at
 * the difficulty's target. Retries a few times to land on the wanted grade.
 */
export function generate(
  d: Difficulty,
  rand: () => number = Math.random,
): Puzzle {
  const t = TARGET[d];
  let fallback: Puzzle | null = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    const solution = fullGrid(rand);
    const puzzle = solution.slice();
    let clues = 81;
    const order = shuffle(
      Array.from({ length: 41 }, (_, i) => i),
      rand,
    );
    for (const i of order) {
      if (clues <= t.clues) break;
      const j = 80 - i;
      const a = puzzle[i];
      const b = puzzle[j];
      puzzle[i] = 0;
      puzzle[j] = 0;
      const removed = i === j ? 1 : 2;
      if (countSolutions(puzzle, 2) !== 1) {
        puzzle[i] = a;
        puzzle[j] = b;
        continue;
      }
      // keep easy/medium within reach of the target technique as we go
      if (t.level === 1 && d === "easy" && grade(puzzle).level > 1) {
        puzzle[i] = a;
        puzzle[j] = b;
        continue;
      }
      clues -= removed;
    }
    const level = grade(puzzle).level;
    const result = { puzzle, solution, level, clues };
    if (t.accept(level)) return result;
    if (
      !fallback ||
      Math.abs(level - t.level) < Math.abs(fallback.level - t.level)
    )
      fallback = result;
  }
  return fallback!;
}

/** Daily puzzle: same for everyone on the same local date. */
export function dailyPuzzle(key = todayKey()): Puzzle {
  return generate("medium", mulberry32(hashSeed(`gamelake-sudoku-${key}`)));
}

/* ---------------- Play helpers ---------------- */

/** Units completed by placing at cell i (for celebration). */
export function completedUnits(g: Grid, i: number): number[][] {
  const out: number[][] = [];
  const us = [rowOf(i), 9 + colOf(i), 18 + boxOf(i)];
  for (const u of us) if (UNITS[u].every((j) => g[j])) out.push(UNITS[u]);
  return out;
}

/* ---------------- Teach me ---------------- */

export type UnitKind = "row" | "col" | "box";
/** A row, column or box, numbered 1–9 from the top / left (boxes left-to-right, top-to-bottom). */
export type UnitRef = { kind: UnitKind; n: number };

const unitRef = (u: number): UnitRef => ({ kind: unitKind(u), n: (u % 9) + 1 });
const unitsOf = (i: number) => [rowOf(i), 9 + colOf(i), 18 + boxOf(i)];

/**
 * One "Teach me" step. `cell` is the square to fill (lime glow), `src` the
 * squares whose numbers explain it (white ring) and `area` the row / column /
 * box being looked at (soft tint).
 */
export type Lesson =
  | {
      kind: "wrong";
      cell: number;
      digit: number;
      src: number[];
      area: number[];
    }
  | {
      kind: "last";
      cell: number;
      digit: number;
      unit: UnitRef;
      src: number[];
      area: number[];
    }
  | {
      kind: "naked";
      cell: number;
      digit: number;
      parts: { unit: UnitRef; digits: number[] }[];
      src: number[];
      area: number[];
    }
  | {
      kind: "hidden";
      cell: number;
      digit: number;
      unit: UnitRef;
      src: number[];
      area: number[];
    }
  | {
      /** `elim` in `from` must sit in the `pair` squares, which all lie in `to`, so the rest of `to` can't be `elim` */
      kind: "pointing";
      cell: number;
      digit: number;
      elim: number;
      from: UnitRef;
      to: UnitRef;
      pair: number[];
      /** the unit where that leaves `digit` one home, or null when it leaves `cell` one number */
      unit: UnitRef | null;
      src: number[];
      area: number[];
    }
  | {
      /** the two `pair` squares in `in` can only be `digits`, so no other square there can be */
      kind: "pair";
      cell: number;
      digit: number;
      digits: [number, number];
      in: UnitRef;
      pair: number[];
      unit: UnitRef | null;
      src: number[];
      area: number[];
    }
  | {
      kind: "reveal";
      cell: number;
      digit: number;
      src: number[];
      area: number[];
    };

const BOXES_FIRST = [
  ...Array.from({ length: 9 }, (_, k) => 18 + k),
  ...Array.from({ length: 18 }, (_, k) => k),
];

/**
 * If `d` has exactly one possible square in unit `u` (ignoring squares in
 * `banned`), that square plus the squares holding `d` that block the others.
 */
function hiddenIn(
  g: Grid,
  u: number,
  d: number,
  banned?: Set<number>,
): { cell: number; src: number[] } | null {
  if (UNITS[u].some((i) => g[i] === d)) return null;
  const bit = 1 << (d - 1);
  const open = UNITS[u].filter((i) => !g[i] && candidates(g, i) & bit);
  const spots = banned ? open.filter((i) => !banned.has(i)) : open;
  if (spots.length !== 1) return null;
  // with a banned set, only count it if the ban is what made the difference
  if (banned && open.length === 1) return null;
  const cell = spots[0];
  const others = UNITS[u].filter((i) => !g[i] && i !== cell && !banned?.has(i));
  const src: number[] = [];
  for (const e of others) {
    if (src.some((x) => PEERS[e].includes(x))) continue;
    // the holder of d that blocks the most remaining gaps
    let pick = -1;
    let reach = -1;
    for (const p of PEERS[e]) {
      if (g[p] !== d) continue;
      const r = others.filter((o) => PEERS[o].includes(p)).length;
      if (r > reach) {
        pick = p;
        reach = r;
      }
    }
    src.push(pick);
  }
  return { cell, src };
}

/**
 * The simplest human move in this position: fix a wrong number, then a row /
 * column / box with one gap, then a square where only one number fits
 * (explained with as few units as possible), then a number that has only one
 * home in a unit. If none of those exist, show one answer honestly.
 */
export function teach(g: Grid, solution: Grid): Lesson | null {
  // 1. a wrong number on the board
  for (let i = 0; i < 81; i++) {
    if (g[i] && g[i] !== solution[i]) {
      const clash = PEERS[i].filter((p) => g[p] === g[i]);
      return { kind: "wrong", cell: i, digit: g[i], src: clash, area: [] };
    }
  }
  if (g.every((v) => v)) return null;

  // 2a. a unit missing just one number
  for (const u of [
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    ...Array.from({ length: 18 }, (_, k) => k),
  ]) {
    const gaps = UNITS[u].filter((i) => !g[i]);
    if (gaps.length !== 1) continue;
    const cell = gaps[0];
    return {
      kind: "last",
      cell,
      digit: solution[cell],
      unit: unitRef(u),
      src: [],
      area: UNITS[u].filter((i) => i !== cell),
    };
  }

  // 2b. a square where only one number fits, explained with the fewest units
  let best: Extract<Lesson, { kind: "naked" }> | null = null;
  for (let i = 0; i < 81; i++) {
    if (g[i]) continue;
    const m = candidates(g, i);
    if (bitCount(m) !== 1) continue;
    const digit = digitsOf(m)[0];
    // greedily cite the unit that rules out the most numbers not yet covered
    let need = ALL & ~m;
    const parts: { unit: UnitRef; digits: number[] }[] = [];
    const src: number[] = [];
    const area: number[] = [];
    const left = unitsOf(i);
    while (need) {
      let pick = -1;
      let pickMask = 0;
      for (const u of left) {
        let mm = 0;
        for (const j of UNITS[u]) if (g[j]) mm |= 1 << (g[j] - 1);
        mm &= need;
        if (bitCount(mm) > bitCount(pickMask)) {
          pick = u;
          pickMask = mm;
        }
      }
      left.splice(left.indexOf(pick), 1);
      need &= ~pickMask;
      parts.push({ unit: unitRef(pick), digits: digitsOf(pickMask) });
      for (const j of UNITS[pick]) {
        if (j !== i && !area.includes(j)) area.push(j);
        if (g[j] && pickMask & (1 << (g[j] - 1))) src.push(j);
      }
    }
    if (!best || parts.length < best.parts.length) {
      best = { kind: "naked", cell: i, digit, parts, src, area };
      if (parts.length === 1) break;
    }
  }
  if (best) return best;

  // 3. a number with only one possible square in a unit (boxes first, fewest blockers)
  let hidden: Extract<Lesson, { kind: "hidden" }> | null = null;
  for (const u of BOXES_FIRST) {
    for (let d = 1; d <= 9; d++) {
      const h = hiddenIn(g, u, d);
      if (!h) continue;
      const lesson: Extract<Lesson, { kind: "hidden" }> = {
        kind: "hidden",
        cell: h.cell,
        digit: d,
        unit: unitRef(u),
        src: h.src,
        area: UNITS[u].filter((i) => i !== h.cell),
      };
      if (!hidden || h.src.length < hidden.src.length) hidden = lesson;
    }
    if (hidden && u === 26) break; // a box lesson beats a row/column one
  }
  if (hidden) return hidden;

  /*
   * 3b. One step of pencil-mark logic that clears some numbers (`dm`) from some
   * squares (`banned`) and so leaves a single: a square with one number left,
   * or a number with one spot left in a unit.
   */
  const afterElim = (dm: number, banned: Set<number>, skip: number[]) => {
    let out: {
      cell: number;
      digit: number;
      unit: number | null;
      src: number[];
    } | null = null;
    for (const d of digitsOf(dm)) {
      for (const u of BOXES_FIRST) {
        if (skip.includes(u)) continue;
        const h = hiddenIn(g, u, d, banned);
        if (h && (!out || h.src.length < out.src.length))
          out = { cell: h.cell, digit: d, unit: u, src: h.src };
      }
    }
    if (out) return out;
    for (const c of banned) {
      const m = candidates(g, c) & ~dm;
      if (bitCount(m) === 1)
        return { cell: c, digit: digitsOf(m)[0], unit: null, src: [] };
    }
    return null;
  };
  const elimLesson = (
    r: NonNullable<ReturnType<typeof afterElim>>,
    pair: number[],
    from: number,
  ) => ({
    cell: r.cell,
    digit: r.digit,
    unit: r.unit === null ? null : unitRef(r.unit),
    pair,
    src: r.src,
    area: (r.unit === null ? UNITS[from] : UNITS[r.unit]).filter(
      (i) => i !== r.cell && !pair.includes(i),
    ),
  });

  // pointing: when a box's d has to sit in one row / column (or a line's d has
  // to sit in one box), d is cleared from the rest of that line (or box)
  let pointing: Extract<Lesson, { kind: "pointing" }> | null = null;
  for (const b of BOXES_FIRST) {
    for (let d = 1; d <= 9; d++) {
      if (UNITS[b].some((i) => g[i] === d)) continue;
      const bit = 1 << (d - 1);
      const pair = UNITS[b].filter((i) => !g[i] && candidates(g, i) & bit);
      if (pair.length < 2) continue;
      const same = (f: (i: number) => number) =>
        new Set(pair.map(f)).size === 1;
      const line =
        b >= 18
          ? same(rowOf)
            ? rowOf(pair[0])
            : same(colOf)
              ? 9 + colOf(pair[0])
              : -1
          : same(boxOf)
            ? 18 + boxOf(pair[0])
            : -1;
      if (line < 0) continue;
      const banned = new Set(
        UNITS[line].filter(
          (i) => !g[i] && !pair.includes(i) && candidates(g, i) & bit,
        ),
      );
      if (!banned.size) continue;
      const r = afterElim(bit, banned, [b, line]);
      if (r && (!pointing || r.src.length < pointing.src.length))
        pointing = {
          kind: "pointing",
          elim: d,
          from: unitRef(b),
          to: unitRef(line),
          ...elimLesson(r, pair, line),
        };
    }
  }
  if (pointing) return pointing;

  // naked pair: two squares in a unit that can only be the same two numbers
  // take both, so no other square in that unit can be either of them
  let twin: Extract<Lesson, { kind: "pair" }> | null = null;
  for (const u of BOXES_FIRST) {
    const two = UNITS[u].filter(
      (i) => !g[i] && bitCount(candidates(g, i)) === 2,
    );
    for (let a = 0; a < two.length; a++) {
      for (let c = a + 1; c < two.length; c++) {
        const m = candidates(g, two[a]);
        if (candidates(g, two[c]) !== m) continue;
        const pair = [two[a], two[c]];
        const banned = new Set(
          UNITS[u].filter(
            (i) => !g[i] && !pair.includes(i) && candidates(g, i) & m,
          ),
        );
        if (!banned.size) continue;
        const r = afterElim(m, banned, [u]);
        if (r && (!twin || r.src.length < twin.src.length))
          twin = {
            kind: "pair",
            digits: digitsOf(m) as [number, number],
            in: unitRef(u),
            ...elimLesson(r, pair, u),
          };
      }
    }
  }
  if (twin) return twin;

  // 4. nothing simple: the square with the fewest options, answer shown
  let cell = -1;
  let fewest = 10;
  for (let i = 0; i < 81; i++) {
    if (g[i]) continue;
    const n = bitCount(candidates(g, i));
    if (n < fewest) {
      fewest = n;
      cell = i;
    }
  }
  return { kind: "reveal", cell, digit: solution[cell], src: [], area: [] };
}

export { todayKey };
