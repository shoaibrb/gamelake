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
export const boxOf = (i: number) => Math.floor(rowOf(i) / 3) * 3 + Math.floor(colOf(i) / 3);

/** The 27 units (9 rows, 9 cols, 9 boxes) as cell index lists. */
export const UNITS: number[][] = (() => {
  const u: number[][] = [];
  for (let r = 0; r < 9; r++) u.push(Array.from({ length: 9 }, (_, c) => r * 9 + c));
  for (let c = 0; c < 9; c++) u.push(Array.from({ length: 9 }, (_, r) => r * 9 + c));
  for (let b = 0; b < 9; b++) {
    const r0 = Math.floor(b / 3) * 3;
    const c0 = (b % 3) * 3;
    u.push(Array.from({ length: 9 }, (_, k) => (r0 + Math.floor(k / 3)) * 9 + c0 + (k % 3)));
  }
  return u;
})();

/** Every cell's 20 peers (same row, column or box). */
export const PEERS: number[][] = Array.from({ length: 81 }, (_, i) => {
  const s = new Set<number>();
  for (const u of UNITS) if (u.includes(i)) u.forEach((j) => j !== i && s.add(j));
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
  | { kind: "hidden"; cell: number; digit: number; unit: "row" | "col" | "box" };

const unitKind = (u: number): "row" | "col" | "box" => (u < 9 ? "row" : u < 18 ? "col" : "box");

/** Find the easiest next placement using singles on the plain candidate grid. */
export function findSingle(g: Grid): Step | null {
  for (let i = 0; i < 81; i++) {
    if (g[i]) continue;
    const m = candidates(g, i);
    if (bitCount(m) === 1) return { kind: "naked", cell: i, digit: digitsOf(m)[0] };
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
      if (!present && n === 1) return { kind: "hidden", cell: spot, digit: d, unit: unitKind(u) };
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
        const line = rows.size === 1 ? UNITS[rowOf(spots[0])] : cols.size === 1 ? UNITS[9 + colOf(spots[0])] : null;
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
const TARGET: Record<Difficulty, { clues: number; level: 1 | 2 | 3; accept: (l: number) => boolean }> = {
  easy: { clues: 38, level: 1, accept: (l) => l === 1 },
  medium: { clues: 30, level: 1, accept: (l) => l <= 2 },
  hard: { clues: 26, level: 2, accept: (l) => l === 2 },
};

export type Puzzle = { puzzle: Grid; solution: Grid; level: number; clues: number };

/**
 * Remove clues in symmetric pairs while the solution stays unique, stopping at
 * the difficulty's target. Retries a few times to land on the wanted grade.
 */
export function generate(d: Difficulty, rand: () => number = Math.random): Puzzle {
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
    if (!fallback || Math.abs(level - t.level) < Math.abs(fallback.level - t.level)) fallback = result;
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

/** A hint for the current position, using only correct entries. */
export function hint(g: Grid, solution: Grid): Step & { forced: boolean } {
  const clean = g.map((v, i) => (v === solution[i] ? v : 0));
  const s = findSingle(clean);
  if (s) return { ...s, forced: false };
  const empties = clean.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  const cell = empties[Math.floor(Math.random() * empties.length)];
  return { kind: "naked", cell, digit: solution[cell], forced: true };
}

export { todayKey };
