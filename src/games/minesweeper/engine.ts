export type Cell = {
  mine: boolean;
  open: boolean;
  flag: boolean;
  adj: number;
};

export type Difficulty = "easy" | "medium" | "hard";

export type Config = { rows: number; cols: number; mines: number };

/**
 * Board sizes. Portrait-friendly on phones: hard is 18 × 12 (taller than wide)
 * so tiles stay thumb-sized instead of the classic 16 × 30.
 */
export const configs: Record<Difficulty, Config> = {
  easy: { rows: 9, cols: 9, mines: 10 },
  medium: { rows: 14, cols: 10, mines: 21 },
  hard: { rows: 18, cols: 12, mines: 36 },
};

export type Status = "ready" | "playing" | "won" | "lost";

export type Board = {
  rows: number;
  cols: number;
  mines: number;
  cells: Cell[];
  status: Status;
};

export function emptyBoard({ rows, cols, mines }: Config): Board {
  return {
    rows,
    cols,
    mines,
    status: "ready",
    cells: Array.from({ length: rows * cols }, () => ({
      mine: false,
      open: false,
      flag: false,
      adj: 0,
    })),
  };
}

export function neighbors(
  b: { rows: number; cols: number },
  i: number,
): number[] {
  const r = Math.floor(i / b.cols);
  const c = i % b.cols;
  const out: number[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < b.rows && nc >= 0 && nc < b.cols)
        out.push(nr * b.cols + nc);
    }
  }
  return out;
}

/* ---------------- Seeded random ---------------- */

export function hashSeed(str: string): number {
  let h = 2166136261;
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

/** Local calendar day, e.g. "2026-10-30". Everyone in the same day shares a daily board. */
export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Daily number shown to players (#1 = launch day). */
export function dailyNumber(key = todayKey()): number {
  const launch = Date.UTC(2026, 9, 30);
  const [y, m, d] = key.split("-").map(Number);
  return Math.floor((Date.UTC(y, m - 1, d) - launch) / 86400000) + 1;
}

/* ---------------- Placement + solver ---------------- */

function placeMines(b: Board, safe: number, rand: () => number): Cell[] {
  const forbidden = new Set([safe, ...neighbors(b, safe)]);
  const cells = b.cells.map((c) => ({ ...c, mine: false, adj: 0 }));
  const pool = cells.map((_, i) => i).filter((i) => !forbidden.has(i));
  for (let k = 0; k < b.mines && pool.length; k++) {
    const pick = Math.floor(rand() * pool.length);
    cells[pool[pick]].mine = true;
    pool.splice(pick, 1);
  }
  cells.forEach((c, i) => {
    c.adj = neighbors(b, i).filter((n) => cells[n].mine).length;
  });
  return cells;
}

/**
 * Deduction engine shared by the no-guess generator and the hint system.
 * Works from what a player can see (opened numbers) and returns cells that
 * are provably safe or provably mines, using:
 *   1. single-number rules (all remaining unknowns are mines / all are safe)
 *   2. subset rules between two overlapping numbers
 */
function deduce(
  b: { rows: number; cols: number },
  cells: Cell[],
  open: boolean[],
  known: Map<number, boolean>,
  simpleOnly = false,
): { safe: Set<number>; mines: Set<number> } {
  const safe = new Set<number>();
  const mines = new Set<number>();
  const numbers = cells
    .map((_, i) => i)
    .filter((i) => open[i] && cells[i].adj > 0);
  const info = numbers.map((i) => {
    const around = neighbors(b, i);
    const unknown = around.filter((n) => !open[n] && !known.has(n));
    const flagged = around.filter((n) => known.get(n) === true).length;
    return { i, unknown, remain: cells[i].adj - flagged };
  });
  for (const x of info) {
    if (x.unknown.length === 0) continue;
    if (x.remain === 0) x.unknown.forEach((n) => safe.add(n));
    else if (x.remain === x.unknown.length)
      x.unknown.forEach((n) => mines.add(n));
  }
  if (safe.size || mines.size || simpleOnly) return { safe, mines };
  // subset rule
  for (const a of info) {
    if (!a.unknown.length) continue;
    const setA = new Set(a.unknown);
    for (const c of info) {
      if (c === a || c.unknown.length <= a.unknown.length) continue;
      if (!a.unknown.every((n) => c.unknown.includes(n))) continue;
      const extra = c.unknown.filter((n) => !setA.has(n));
      const diff = c.remain - a.remain;
      if (diff === 0) extra.forEach((n) => safe.add(n));
      else if (diff === extra.length) extra.forEach((n) => mines.add(n));
    }
    if (safe.size || mines.size) return { safe, mines };
  }
  return { safe, mines };
}

function floodOpen(
  b: { rows: number; cols: number },
  cells: Cell[],
  open: boolean[],
  start: number,
) {
  const stack = [start];
  while (stack.length) {
    const i = stack.pop()!;
    if (open[i]) continue;
    open[i] = true;
    if (cells[i].adj === 0 && !cells[i].mine)
      for (const n of neighbors(b, i)) if (!open[n]) stack.push(n);
  }
}

/** Can this board be finished from `start` with logic alone (no guessing)? */
export function solvable(
  b: Board,
  cells: Cell[],
  start: number,
  simpleOnly = false,
): boolean {
  const open = new Array<boolean>(cells.length).fill(false);
  const known = new Map<number, boolean>();
  floodOpen(b, cells, open, start);
  const total = cells.length - b.mines;
  for (let guard = 0; guard < 4000; guard++) {
    let opened = 0;
    for (let i = 0; i < cells.length; i++) if (open[i]) opened++;
    if (opened === total) return true;
    const { safe, mines } = deduce(b, cells, open, known, simpleOnly);
    if (!safe.size && !mines.size) return false;
    mines.forEach((m) => known.set(m, true));
    safe.forEach((s) => floodOpen(b, cells, open, s));
  }
  return false;
}

export type Seeded = { board: Board; attempts: number; noGuess: boolean };

/**
 * Place mines so the board is solvable without guessing from `safe`.
 * Tries many layouts; falls back to the last random layout if none is found
 * within the attempt budget (rare on easy/medium, uncommon on hard).
 */
export function seedNoGuess(
  b: Board,
  safe: number,
  rand: () => number,
  maxAttempts = 300,
): Seeded {
  // easy and medium boards only need "read one number at a time" logic; hard may need two numbers together
  const simpleOnly = b.mines < 30;
  let cells = placeMines(b, safe, rand);
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (solvable(b, cells, safe, simpleOnly))
      return {
        board: { ...b, cells, status: "playing" },
        attempts: attempt,
        noGuess: true,
      };
    cells = placeMines(b, safe, rand);
  }
  return {
    board: { ...b, cells, status: "playing" },
    attempts: maxAttempts,
    noGuess: false,
  };
}

/** Today's shared board: deterministic and opened from the centre pad. */
export function dailyBoard(
  d: Difficulty,
  key = todayKey(),
): { board: Board; start: number } {
  const cfg = configs[d];
  const b = emptyBoard(cfg);
  const start = Math.floor(cfg.rows / 2) * cfg.cols + Math.floor(cfg.cols / 2);
  const rand = mulberry32(hashSeed(`gamelake-ms-${d}-${key}`));
  const seeded = seedNoGuess(b, start, rand, 600);
  const res = reveal(seeded.board, start);
  return { board: res.board, start };
}

/* ---------------- Play ---------------- */

export type RevealResult = {
  board: Board;
  /** Cells opened by this move, in flood-fill order (for staggered animation). */
  opened: number[];
  /** The mine that ended the game, if any. */
  boom?: number;
};

function flood(b: Board, start: number, cells: Cell[]): number[] {
  const opened: number[] = [];
  const stack = [start];
  while (stack.length) {
    const i = stack.shift()!;
    const cell = cells[i];
    if (cell.open || cell.flag) continue;
    cell.open = true;
    opened.push(i);
    if (cell.adj === 0 && !cell.mine) {
      for (const n of neighbors(b, i))
        if (!cells[n].open && !cells[n].flag) stack.push(n);
    }
  }
  return opened;
}

function finish(
  b: Board,
  cells: Cell[],
  opened: number[],
  boom?: number,
): RevealResult {
  if (boom !== undefined) {
    cells.forEach((c) => {
      if (c.mine) c.open = true;
    });
    return { board: { ...b, cells, status: "lost" }, opened, boom };
  }
  const won = cells.every((c) => c.mine || c.open);
  if (won) cells.forEach((c) => (c.flag = c.mine));
  return { board: { ...b, cells, status: won ? "won" : "playing" }, opened };
}

export function reveal(
  b: Board,
  i: number,
  rand: () => number = Math.random,
): RevealResult {
  if (b.status === "won" || b.status === "lost")
    return { board: b, opened: [] };
  let board = b.status === "ready" ? seedNoGuess(b, i, rand).board : b;
  const cells = board.cells.map((c) => ({ ...c }));
  board = { ...board, cells };
  const target = cells[i];
  if (target.flag) return { board: b, opened: [] };

  // Chord: tapping an open number whose flags are all placed opens the rest.
  if (target.open) {
    if (target.adj === 0) return { board: b, opened: [] };
    const around = neighbors(board, i);
    const flags = around.filter((n) => cells[n].flag).length;
    if (flags !== target.adj) return { board: b, opened: [] };
    const opened: number[] = [];
    let boom: number | undefined;
    for (const n of around) {
      if (cells[n].open || cells[n].flag) continue;
      if (cells[n].mine) {
        boom = n;
        break;
      }
      opened.push(...flood(board, n, cells));
    }
    return finish(board, cells, opened, boom);
  }

  if (target.mine) return finish(board, cells, [i], i);
  return finish(board, cells, flood(board, i, cells));
}

export function toggleFlag(b: Board, i: number): Board {
  if (b.status !== "playing" || b.cells[i].open) return b;
  const cells = b.cells.map((c, k) => (k === i ? { ...c, flag: !c.flag } : c));
  return { ...b, cells };
}

export function flagsPlaced(b: Board) {
  return b.cells.filter((c) => c.flag).length;
}

export function safeLeft(b: Board) {
  return b.cells.filter((c) => !c.mine && !c.open).length;
}

/**
 * A hint: the best pad to tap next. Prefers a pad the player could have
 * deduced (so the hint also teaches), otherwise any safe pad next to the
 * opened area, otherwise any safe pad.
 */
export function hint(b: Board): { cell: number; deduced: boolean } | null {
  if (b.status !== "playing") return null;
  const open = b.cells.map((c) => c.open);
  const known = new Map<number, boolean>();
  // Follow the same chain of logic a careful player could: mark provable mines,
  // then look again, until a provably safe pad appears.
  for (let guard = 0; guard < 200; guard++) {
    const { safe, mines } = deduce(b, b.cells, open, known);
    const notFlagged = [...safe].filter((i) => !b.cells[i].flag);
    if (notFlagged.length)
      return {
        cell: notFlagged[Math.floor(Math.random() * notFlagged.length)],
        deduced: true,
      };
    if (!mines.size) break;
    mines.forEach((m) => known.set(m, true));
  }
  const frontier = b.cells
    .map((c, i) => i)
    .filter(
      (i) =>
        !b.cells[i].open &&
        !b.cells[i].mine &&
        !b.cells[i].flag &&
        neighbors(b, i).some((n) => b.cells[n].open),
    );
  const pool = frontier.length
    ? frontier
    : b.cells
        .map((c, i) => i)
        .filter((i) => !b.cells[i].open && !b.cells[i].mine);
  if (!pool.length) return null;
  return {
    cell: pool[Math.floor(Math.random() * pool.length)],
    deduced: false,
  };
}

/** One "Teach me" step: which numbers to look at, which pads they decide, and why. */
export type Lesson =
  | { kind: "start"; src: number[]; targets: number[] }
  | { kind: "wrongFlag"; src: number[]; targets: number[] }
  | { kind: "safe"; src: number[]; targets: number[]; n: number }
  | { kind: "mines"; src: number[]; targets: number[]; n: number }
  | { kind: "pairSafe"; src: number[]; targets: number[] }
  | { kind: "pairMines"; src: number[]; targets: number[]; k: number }
  | { kind: "peek"; src: number[]; targets: number[] };

/**
 * Teach the next move the way a player would reason it out, one rule at a time:
 * a number whose pufferfish are all flagged frees its other pads; a number with
 * exactly as many closed pads as its value means they are all pufferfish; and,
 * when neither works, comparing two overlapping numbers. Only correct flags count.
 */
export function teach(b: Board): Lesson | null {
  if (b.status === "won" || b.status === "lost") return null;
  const cells = b.cells;
  if (!cells.some((c) => c.open)) {
    const mid = Math.floor(b.rows / 2) * b.cols + Math.floor(b.cols / 2);
    return { kind: "start", src: [], targets: [mid] };
  }
  const wrong = cells
    .map((_, i) => i)
    .filter((i) => cells[i].flag && !cells[i].mine);
  if (wrong.length) return { kind: "wrongFlag", src: [], targets: wrong };

  const info = cells
    .map((_, i) => i)
    .filter((i) => cells[i].open && cells[i].adj > 0)
    .map((i) => {
      const around = neighbors(b, i);
      const unknown = around.filter((n) => !cells[n].open && !cells[n].flag);
      const flagged = around.filter((n) => cells[n].flag).length;
      return { i, unknown, remain: cells[i].adj - flagged };
    })
    .filter((x) => x.unknown.length > 0);
  // biggest win first, so one lesson opens as much as possible
  const bySize = (a: { unknown: number[] }, c: { unknown: number[] }) =>
    c.unknown.length - a.unknown.length;

  const safe = info.filter((x) => x.remain === 0).sort(bySize)[0];
  if (safe)
    return {
      kind: "safe",
      src: [safe.i],
      targets: safe.unknown,
      n: cells[safe.i].adj,
    };
  const mines = info
    .filter((x) => x.remain === x.unknown.length)
    .sort(bySize)[0];
  if (mines)
    return {
      kind: "mines",
      src: [mines.i],
      targets: mines.unknown,
      n: cells[mines.i].adj,
    };

  for (const a of info) {
    const setA = new Set(a.unknown);
    for (const c of info) {
      if (c === a || c.unknown.length <= a.unknown.length) continue;
      if (!a.unknown.every((n) => c.unknown.includes(n))) continue;
      const extra = c.unknown.filter((n) => !setA.has(n));
      const diff = c.remain - a.remain;
      if (diff === 0)
        return { kind: "pairSafe", src: [a.i, c.i], targets: extra };
      if (diff === extra.length)
        return { kind: "pairMines", src: [a.i, c.i], targets: extra, k: diff };
    }
  }
  const h = hint(b);
  return h ? { kind: "peek", src: [], targets: [h.cell] } : null;
}
