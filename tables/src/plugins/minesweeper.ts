import {
  configs,
  emptyBoard,
  mulberry32,
  neighbors,
  reveal,
  seedNoGuess,
  type Board,
} from "../../../src/games/minesweeper/engine";
import type { RacePlugin } from "./types";

type Sec = { rows: number; cols: number; mines: number[] };
/** The squares this seat has opened, and the mine it hit (if it did). */
type Mine = { open: number[]; boom?: number };

const cfg = configs.medium;
/** Where both players start: the middle of the board, opened for them (like the Daily). */
const START = Math.floor(cfg.rows / 2) * cfg.cols + Math.floor(cfg.cols / 2);

/** The seat's board as the engine sees it: the real mines, what it has opened, its flags. */
function boardOf(sec: Sec, open: number[], flags: number[] = []): Board {
  const b = emptyBoard({ rows: sec.rows, cols: sec.cols, mines: sec.mines.length });
  const mines = new Set(sec.mines);
  b.cells.forEach((c, i) => {
    c.mine = mines.has(i);
    c.adj = neighbors(b, i).filter((n) => mines.has(n)).length;
  });
  for (const i of open) b.cells[i].open = true;
  for (const i of flags) if (!b.cells[i].open) b.cells[i].flag = true;
  return { ...b, status: "playing" };
}
const withAdj = (b: Board, cells: number[]) => cells.map((i) => [i, b.cells[i].adj] as [number, number]);
const safeTotal = (sec: Sec) => sec.rows * sec.cols - sec.mines.length;

/**
 * The table is the board: one Medium layout for both players, solvable without guessing from the
 * middle, which starts open for both. Every dig goes through the engine here and only the squares it
 * opens go back to that player; flags stay in the browser. The mines are shown once the round is over.
 */
export const minesweeper: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seeded = seedNoGuess(emptyBoard(cfg), START, mulberry32(Math.floor(rand() * 2 ** 32)), 600);
    const mines = seeded.board.cells.flatMap((c, i) => (c.mine ? [i] : []));
    return { secret: { rows: cfg.rows, cols: cfg.cols, mines }, pub: { rows: cfg.rows, cols: cfg.cols, mines: mines.length } };
  },
  seat(sec) {
    const res = reveal(boardOf(sec, []), START);
    return { open: res.opened };
  },
  act(sec, mine, d) {
    const msg = d as { open?: unknown; flags?: unknown } | null;
    const n = sec.rows * sec.cols;
    const i = msg?.open;
    if (!mine || mine.boom !== undefined || !Number.isInteger(i) || (i as number) < 0 || (i as number) >= n) return null;
    const flags = Array.isArray(msg?.flags) ? msg.flags : [];
    if (flags.length > n || !flags.every((f) => Number.isInteger(f) && f >= 0 && f < n)) return null;
    // a dig on a closed square, or a chord on an open number whose flags are all placed
    const b = boardOf(sec, mine.open, flags as number[]);
    const res = reveal(b, i as number);
    if (res.board === b) return null;
    if (res.boom !== undefined) return { mine: { ...mine, boom: res.boom }, reply: { boom: res.boom }, out: true };
    const open = [...mine.open, ...res.opened];
    const won = res.board.status === "won";
    return {
      mine: { open },
      reply: { cells: withAdj(res.board, res.opened) },
      pct: won ? 100 : Math.min(99, Math.round((open.length / safeTotal(sec)) * 100)),
      ...(won ? { done: true } : {}),
    };
  },
  /** What this seat has opened, with its numbers (enough to rebuild the board after a reconnect). */
  view(sec, mine) {
    const b = boardOf(sec, mine.open);
    return { cells: withAdj(b, mine.open), ...(mine.boom !== undefined ? { boom: mine.boom } : {}) };
  },
  reveal: (sec) => ({ mines: sec.mines }),
};
