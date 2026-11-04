/**
 * Nonograms: picture logic puzzles. Every puzzle in puzzles.json has been checked by
 * `scripts/nonogram-puzzles.ts` to be solvable by line logic alone (so its picture is unique).
 * The same line solver powers "Teach me".
 */

/** Cell states on the player's grid. */
export const UNKNOWN = 0;
export const FILLED = 1;
export const CROSSED = 2;
export type CellState = 0 | 1 | 2;

export type Difficulty = "easy" | "medium" | "hard";
export type Mode = Difficulty | "daily";

/** One picture: `pix` is w*h palette letters row by row, "." for an empty square. */
export type Puzzle = { id: string; w: number; h: number; pix: string };

export type Clues = { rows: number[][]; cols: number[][] };

/** Palette for the coloured reveal. */
export const PALETTE: Record<string, string> = {
  g: "#6CC644",
  G: "#2E7D32",
  l: "#C8F53B",
  y: "#FFC93C",
  o: "#FF8A3D",
  r: "#E8484A",
  p: "#FF7AA8",
  b: "#3DA5F5",
  B: "#1D4E89",
  c: "#1FD1C1",
  n: "#8A5A2B",
  N: "#5A3A1A",
  k: "#1B2A33",
  w: "#FFFFFF",
  s: "#9AA5AD",
  v: "#8C7BFF",
  t: "#E8C48A",
};

export const isFilled = (p: Puzzle, i: number) => p.pix[i] !== ".";

/** Run lengths of filled cells, e.g. [1,1,0,1,1,1] -> [2,3]. */
export function runs(line: boolean[]): number[] {
  const out: number[] = [];
  let n = 0;
  for (const f of line) {
    if (f) n++;
    else if (n) {
      out.push(n);
      n = 0;
    }
  }
  if (n) out.push(n);
  return out;
}

export function rowCells(w: number, r: number) {
  return Array.from({ length: w }, (_, c) => r * w + c);
}
export function colCells(w: number, h: number, c: number) {
  return Array.from({ length: h }, (_, r) => r * w + c);
}

export function cluesOf(p: Puzzle): Clues {
  const rows: number[][] = [];
  const cols: number[][] = [];
  for (let r = 0; r < p.h; r++)
    rows.push(runs(rowCells(p.w, r).map((i) => isFilled(p, i))));
  for (let c = 0; c < p.w; c++)
    cols.push(runs(colCells(p.w, p.h, c).map((i) => isFilled(p, i))));
  return { rows, cols };
}

/* ------------------------------------------------------------------ */
/* Line solver                                                         */
/* ------------------------------------------------------------------ */

export type LineResult = {
  /** The line with every forced cell set; null when the clue can't fit at all. */
  cells: CellState[];
  /** For each block: the start positions it can take in some valid arrangement. */
  starts: number[][];
};

/**
 * Finds every cell that is the same in all arrangements of `clue` that agree with `line`.
 * Dynamic programming over (cell, block): O(n² · k), tiny for n ≤ 15.
 */
export function solveLine(
  clue: number[],
  line: CellState[],
): LineResult | null {
  const n = line.length;
  const k = clue.length;
  // crossedBefore[i] = number of crossed cells in [0, i); filledAfter[i] = any filled in [i, n)
  const crossedBefore = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++)
    crossedBefore[i + 1] = crossedBefore[i] + (line[i] === CROSSED ? 1 : 0);
  const filledFrom = new Array(n + 1).fill(false);
  for (let i = n - 1; i >= 0; i--)
    filledFrom[i] = filledFrom[i + 1] || line[i] === FILLED;

  const canBlock = (j: number, s: number) => {
    const e = s + clue[j];
    if (e > n) return false;
    if (crossedBefore[e] - crossedBefore[s] > 0) return false;
    if (e < n && line[e] === FILLED) return false;
    return true;
  };

  // memo[i][j]: blocks j.. fit into cells i..n-1
  const memo: (boolean | undefined)[][] = Array.from({ length: n + 2 }, () =>
    new Array(k + 1).fill(undefined),
  );
  const f = (i: number, j: number): boolean => {
    if (i > n) i = n;
    const m = memo[i][j];
    if (m !== undefined) return m;
    let ok: boolean;
    if (j === k) ok = !filledFrom[i];
    else if (i >= n) ok = false;
    else {
      ok =
        (line[i] !== FILLED && f(i + 1, j)) ||
        (canBlock(j, i) && f(i + clue[j] + 1, j + 1));
    }
    memo[i][j] = ok;
    return ok;
  };
  if (!f(0, 0)) return null;

  const canFill = new Array(n).fill(false);
  const canEmpty = new Array(n).fill(false);
  const startSet: Set<number>[] = Array.from({ length: k }, () => new Set());
  const seen = new Set<number>();
  const stack: [number, number][] = [[0, 0]];
  while (stack.length) {
    const [i0, j] = stack.pop()!;
    const i = Math.min(i0, n);
    const key = i * (k + 1) + j;
    if (seen.has(key)) continue;
    seen.add(key);
    if (j === k) {
      for (let x = i; x < n; x++) canEmpty[x] = true;
      continue;
    }
    if (i >= n) continue;
    if (line[i] !== FILLED && f(i + 1, j)) {
      canEmpty[i] = true;
      stack.push([i + 1, j]);
    }
    if (canBlock(j, i) && f(i + clue[j] + 1, j + 1)) {
      const e = i + clue[j];
      startSet[j].add(i);
      for (let x = i; x < e; x++) canFill[x] = true;
      if (e < n) canEmpty[e] = true;
      stack.push([e + 1, j + 1]);
    }
  }
  const cells = line.map((v, i) =>
    canFill[i] && !canEmpty[i] ? FILLED : !canFill[i] ? CROSSED : v,
  ) as CellState[];
  return {
    cells,
    starts: startSet.map((s) => [...s].sort((a, b) => a - b)),
  };
}

/** Repeats the line solver on every row and column until nothing changes. */
export function lineSolve(
  p: Puzzle,
  clues = cluesOf(p),
  start?: CellState[],
): { grid: CellState[]; solved: boolean; steps: number } {
  const grid: CellState[] = start ? [...start] : new Array(p.w * p.h).fill(0);
  const lines = [
    ...clues.rows.map((cl, r) => ({ cl, idx: rowCells(p.w, r) })),
    ...clues.cols.map((cl, c) => ({ cl, idx: colCells(p.w, p.h, c) })),
  ];
  let changed = true;
  let steps = 0;
  while (changed) {
    changed = false;
    for (const { cl, idx } of lines) {
      const res = solveLine(
        cl,
        idx.map((i) => grid[i]),
      );
      if (!res) return { grid, solved: false, steps };
      idx.forEach((i, k) => {
        if (grid[i] !== res.cells[k]) {
          grid[i] = res.cells[k];
          changed = true;
        }
      });
    }
    if (changed) steps++;
  }
  return { grid, solved: grid.every((v) => v !== UNKNOWN), steps };
}

/* ------------------------------------------------------------------ */
/* Clue progress                                                       */
/* ------------------------------------------------------------------ */

/** Which clue numbers are already satisfied, reading closed blocks in from both ends. */
export function doneClues(clue: number[], line: CellState[]): boolean[] {
  const done = clue.map(() => false);
  const filled = runs(line.map((v) => v === FILLED));
  if (
    filled.length === clue.length &&
    filled.every((v, i) => v === clue[i]) &&
    !line.includes(UNKNOWN)
  )
    return clue.map(() => true);
  if (
    filled.length === clue.length &&
    filled.every((v, i) => v === clue[i]) &&
    (clue.length === 0 || filled.length > 0)
  ) {
    // all blocks drawn: count it as done even if a few squares aren't crossed yet
    return clue.map(() => true);
  }
  const closed = (seq: CellState[]) => {
    const out: number[] = [];
    let n = 0;
    for (const v of seq) {
      if (v === UNKNOWN) return out;
      if (v === FILLED) n++;
      else if (n) {
        out.push(n);
        n = 0;
      }
    }
    if (n) out.push(n);
    return out;
  };
  const left = closed(line);
  for (let i = 0; i < left.length && i < clue.length; i++) {
    if (left[i] !== clue[i]) break;
    done[i] = true;
  }
  const right = closed([...line].reverse());
  for (let i = 0; i < right.length && i < clue.length; i++) {
    if (right[i] !== clue[clue.length - 1 - i]) break;
    done[clue.length - 1 - i] = true;
  }
  return done;
}

/** True when the player's filled squares match every clue (the solution is unique, so that's a win). */
export function isSolved(p: Puzzle, clues: Clues, grid: CellState[]) {
  for (let r = 0; r < p.h; r++) {
    const got = runs(rowCells(p.w, r).map((i) => grid[i] === FILLED));
    if (got.join() !== clues.rows[r].join()) return false;
  }
  for (let c = 0; c < p.w; c++) {
    const got = runs(colCells(p.w, p.h, c).map((i) => grid[i] === FILLED));
    if (got.join() !== clues.cols[c].join()) return false;
  }
  return true;
}

/** Cells of a line whose blocks are all drawn: the leftover unknown squares (for auto-cross). */
export function autoCross(clue: number[], line: CellState[]): number[] {
  const got = runs(line.map((v) => v === FILLED));
  if (got.join() !== clue.join()) return [];
  return line.flatMap((v, k) => (v === UNKNOWN ? [k] : []));
}

/* ------------------------------------------------------------------ */
/* Teach me                                                            */
/* ------------------------------------------------------------------ */

export type LineRef = { kind: "row" | "col"; i: number };

export type LessonKind =
  | "wrong"
  | "zero"
  | "done"
  | "full"
  | "overlapFresh"
  | "cap"
  | "fixed"
  | "overlap"
  | "reach"
  | "allFill"
  | "allEmpty";

export type Lesson = {
  kind: LessonKind;
  line: LineRef;
  clue: number[];
  /** Grid indices Hops wants changed. */
  targets: number[];
  /** FILLED or CROSSED: what to put on the targets. */
  put: CellState;
  /** Details for the sentence: block length, line length, cells always covered. */
  len?: number;
  n?: number;
  k?: number;
};

const PRIORITY: LessonKind[] = [
  "wrong",
  "zero",
  "done",
  "full",
  "overlapFresh",
  "cap",
  "fixed",
  "overlap",
  "reach",
  "allFill",
  "allEmpty",
];

function lineIdx(p: Puzzle, l: LineRef) {
  return l.kind === "row" ? rowCells(p.w, l.i) : colCells(p.w, p.h, l.i);
}

/** Explains the single best deduction for one line, or null if the line gives nothing new. */
function lessonForLine(
  p: Puzzle,
  clue: number[],
  ref: LineRef,
  grid: CellState[],
): Lesson | null {
  const idx = lineIdx(p, ref);
  const line = idx.map((i) => grid[i]);
  const n = line.length;
  const res = solveLine(clue, line);
  if (!res) return null;
  const newFill: number[] = [];
  const newCross: number[] = [];
  res.cells.forEach((v, k) => {
    if (line[k] !== UNKNOWN || v === UNKNOWN) return;
    if (v === FILLED) newFill.push(k);
    else newCross.push(k);
  });
  if (!newFill.length && !newCross.length) return null;
  const at = (ks: number[]) => ks.map((k) => idx[k]);
  const base = { line: ref, clue };

  if (clue.length === 0)
    return { ...base, kind: "zero", targets: at(newCross), put: CROSSED };
  if (!newFill.length && autoCross(clue, line).length)
    return { ...base, kind: "done", targets: at(newCross), put: CROSSED };
  const fresh = line.every((v) => v === UNKNOWN);
  const total = clue.reduce((a, b) => a + b, 0) + clue.length - 1;
  if (fresh && total === n)
    return {
      ...base,
      kind: "full",
      targets: at([...newFill, ...newCross]),
      put: FILLED,
      n,
    };
  if (fresh && newFill.length) {
    const len = clue.length === 1 ? clue[0] : undefined;
    return {
      ...base,
      kind: "overlapFresh",
      targets: at(newFill),
      put: FILLED,
      len,
      n,
      k: newFill.length,
    };
  }

  // Which blocks could cover each cell, given the starts each block can still take.
  const covers = (k: number) =>
    res.starts
      .map((ss, j) => (ss.some((s) => s <= k && k < s + clue[j]) ? j : -1))
      .filter((j) => j >= 0);

  // "cap": a crossed square next to a filled block that is already as long as it can be
  if (newCross.length) {
    const caps = newCross.filter((k) => {
      for (const d of [-1, 1]) {
        const a = k + d;
        if (a < 0 || a >= n || line[a] !== FILLED) continue;
        let lo = a;
        let hi = a;
        while (lo - 1 >= 0 && line[lo - 1] === FILLED) lo--;
        while (hi + 1 < n && line[hi + 1] === FILLED) hi++;
        const runLen = hi - lo + 1;
        const owners = res.starts
          .map((ss, j) =>
            ss.some((s) => s <= lo && hi < s + clue[j]) ? j : -1,
          )
          .filter((j) => j >= 0);
        if (owners.length && owners.every((j) => clue[j] === runLen))
          return true;
      }
      return false;
    });
    if (caps.length) {
      const k0 = caps[0];
      const nb = k0 > 0 && line[k0 - 1] === FILLED ? k0 - 1 : k0 + 1;
      const j = covers(nb)[0];
      return {
        ...base,
        kind: "cap",
        targets: at(caps),
        put: CROSSED,
        len: j !== undefined ? clue[j] : undefined,
      };
    }
  }

  if (newFill.length) {
    // a block with only one place left
    for (let j = 0; j < clue.length; j++) {
      if (res.starts[j].length !== 1) continue;
      const s = res.starts[j][0];
      const ks = newFill.filter((k) => k >= s && k < s + clue[j]);
      if (ks.length)
        return {
          ...base,
          kind: "fixed",
          targets: at(ks),
          put: FILLED,
          len: clue[j],
        };
    }
    // a block that covers some cells wherever it goes
    for (let j = 0; j < clue.length; j++) {
      const ss = res.starts[j];
      const lo = ss[ss.length - 1];
      const hi = ss[0] + clue[j];
      const ks = newFill.filter(
        (k) => k >= lo && k < hi && covers(k).length === 1,
      );
      if (ks.length)
        return {
          ...base,
          kind: "overlap",
          targets: at(ks),
          put: FILLED,
          len: clue[j],
        };
    }
  }
  if (newCross.length) {
    // squares no block can reach (outside every block's sliding range)
    const reach = newCross.filter((k) =>
      res.starts.every((ss, j) => {
        const lo = ss[0];
        const hi = ss[ss.length - 1] + clue[j];
        return k < lo || k >= hi;
      }),
    );
    if (reach.length)
      return { ...base, kind: "reach", targets: at(reach), put: CROSSED };
  }
  if (newFill.length)
    return { ...base, kind: "allFill", targets: at(newFill), put: FILLED };
  return { ...base, kind: "allEmpty", targets: at(newCross), put: CROSSED };
}

/**
 * "Teach me": first any square that doesn't belong (on Hard nothing is checked),
 * then the easiest line deduction on the board, preferring the simplest technique.
 */
export function teach(
  p: Puzzle,
  clues: Clues,
  grid: CellState[],
): Lesson | null {
  // 1. a mistake: a filled square that should be empty, or a cross on a picture square
  for (let i = 0; i < grid.length; i++) {
    const want = isFilled(p, i);
    if ((grid[i] === FILLED && !want) || (grid[i] === CROSSED && want)) {
      const r = Math.floor(i / p.w);
      return {
        kind: "wrong",
        line: { kind: "row", i: r },
        clue: clues.rows[r],
        targets: [i],
        put: UNKNOWN,
      };
    }
  }
  let best: Lesson | null = null;
  const rank = (l: Lesson) => PRIORITY.indexOf(l.kind);
  const consider = (l: Lesson | null) => {
    if (!l) return;
    if (
      !best ||
      rank(l) < rank(best) ||
      (rank(l) === rank(best) && l.targets.length > best.targets.length)
    )
      best = l;
  };
  clues.rows.forEach((cl, i) =>
    consider(lessonForLine(p, cl, { kind: "row", i }, grid)),
  );
  clues.cols.forEach((cl, i) =>
    consider(lessonForLine(p, cl, { kind: "col", i }, grid)),
  );
  return best;
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

export const LIVES: Record<Mode, number | null> = {
  easy: null,
  medium: 3,
  daily: 3,
  hard: null,
};
/** Easy, Medium and the Daily check every move; Hard checks nothing until the picture is right. */
export const CHECKED: Record<Mode, boolean> = {
  easy: true,
  medium: true,
  daily: true,
  hard: false,
};
const MULT: Record<Mode, number> = { easy: 1, medium: 2, daily: 2, hard: 4 };
export const PAR: Record<Mode, number> = {
  easy: 90,
  medium: 300,
  daily: 300,
  hard: 900,
};

export function scoreFor(
  mode: Mode,
  p: Puzzle,
  sec: number,
  mistakes: number,
  teaches: number,
) {
  // a 15×15 Hard picture is worth up to ~3,600; quick solves earn up to double the base
  const base = p.w * p.h * 2 * MULT[mode];
  const quick = Math.min(
    1,
    Math.max(0, (PAR[mode] * 2 - sec) / (PAR[mode] * 2)),
  );
  const raw =
    base * (1 + quick) - mistakes * base * 0.1 - teaches * base * 0.04;
  return Math.max(Math.round(base * 0.2), Math.round(raw));
}

export function starsFor(
  mode: Mode,
  sec: number,
  mistakes: number,
  teaches: number,
) {
  let s = 3;
  if (mistakes > 0) s--;
  if (teaches > 2 || mistakes > 2) s--;
  if (sec > PAR[mode] * 2) s--;
  return Math.max(1, s);
}
