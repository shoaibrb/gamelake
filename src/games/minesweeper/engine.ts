export type Cell = {
  mine: boolean;
  open: boolean;
  flag: boolean;
  adj: number;
};

export type Difficulty = "easy" | "medium" | "hard";

export type Config = { rows: number; cols: number; mines: number };

/**
 * Board sizes. Portrait-friendly on phones: hard is 16 × 12 (taller than wide)
 * so tiles stay thumb-sized instead of the classic 16 × 30.
 */
export const configs: Record<Difficulty, Config> = {
  easy: { rows: 9, cols: 9, mines: 10 },
  medium: { rows: 14, cols: 10, mines: 24 },
  hard: { rows: 18, cols: 12, mines: 42 },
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
    cells: Array.from({ length: rows * cols }, () => ({ mine: false, open: false, flag: false, adj: 0 })),
  };
}

export function neighbors(b: Board, i: number): number[] {
  const r = Math.floor(i / b.cols);
  const c = i % b.cols;
  const out: number[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < b.rows && nc >= 0 && nc < b.cols) out.push(nr * b.cols + nc);
    }
  }
  return out;
}

/** Place mines after the first tap so the first tap and its neighbours are always safe. */
function seed(b: Board, safe: number, rand: () => number): Board {
  const forbidden = new Set([safe, ...neighbors(b, safe)]);
  const cells = b.cells.map((c) => ({ ...c, mine: false }));
  const pool = cells.map((_, i) => i).filter((i) => !forbidden.has(i));
  for (let k = 0; k < b.mines && pool.length; k++) {
    const pick = Math.floor(rand() * pool.length);
    cells[pool[pick]].mine = true;
    pool.splice(pick, 1);
  }
  const next = { ...b, cells };
  cells.forEach((c, i) => {
    c.adj = neighbors(next, i).filter((n) => cells[n].mine).length;
  });
  return { ...next, status: "playing" };
}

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
      for (const n of neighbors(b, i)) if (!cells[n].open && !cells[n].flag) stack.push(n);
    }
  }
  return opened;
}

function finish(b: Board, cells: Cell[], opened: number[], boom?: number): RevealResult {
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

export function reveal(b: Board, i: number, rand: () => number = Math.random): RevealResult {
  if (b.status === "won" || b.status === "lost") return { board: b, opened: [] };
  let board = b.status === "ready" ? seed(b, i, rand) : b;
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

/** How many unopened neighbours of the tapped cell hide a mine (for the mascot's nerves). */
export function danger(b: Board, i: number) {
  return neighbors(b, i).filter((n) => b.cells[n].mine && !b.cells[n].open).length;
}
