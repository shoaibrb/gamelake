/**
 * Tic-tac-toe rules and Hop's move. The board is 9 squares, index = row * 3 + col.
 * Shared by the game and the online table server, so keep it free of React and browser APIs.
 */
export type Mark = "X" | "O";
export type Cell = Mark | null;
export type Level = "easy" | "medium" | "hard";

export const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export const empty = (): Cell[] => Array(9).fill(null);
export const other = (m: Mark): Mark => (m === "X" ? "O" : "X");
export const full = (b: Cell[]) => b.every(Boolean);

export function winner(b: Cell[]): { who: Mark; line: number[] } | null {
  for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { who: b[l[0]]!, line: l };
  return null;
}

function minimax(b: Cell[], me: Mark, turn: Mark, depth: number): number {
  const w = winner(b);
  if (w) return w.who === me ? 10 - depth : depth - 10;
  if (full(b)) return 0;
  const scores: number[] = [];
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = turn;
    scores.push(minimax(b, me, other(turn), depth + 1));
    b[i] = null;
  }
  return turn === me ? Math.max(...scores) : Math.min(...scores);
}

/** Hop's move. Easy blunders often, medium sometimes, hard never. */
export function botMove(b: Cell[], me: Mark, mode: Level, rnd: () => number = Math.random): number {
  const free = b.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);
  const blunder = mode === "easy" ? 0.6 : mode === "medium" ? 0.25 : 0;
  if (rnd() < blunder) {
    // even on easy, take an immediate win sometimes
    const win = free.find((i) => {
      const c = b.slice();
      c[i] = me;
      return winner(c)?.who === me;
    });
    if (win !== undefined && rnd() < 0.5) return win;
    return free[Math.floor(rnd() * free.length)];
  }
  let best = -Infinity;
  let moves: number[] = [];
  for (const i of free) {
    const c = b.slice();
    c[i] = me;
    const v = minimax(c, me, other(me), 1);
    if (v > best) {
      best = v;
      moves = [i];
    } else if (v === best) moves.push(i);
  }
  return moves[Math.floor(rnd() * moves.length)];
}
