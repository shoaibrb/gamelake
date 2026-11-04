/**
 * Tic-tac-toe rules and Hops' move. The board is 9 squares, index = row * 3 + col.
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

/** Hops' move. Easy blunders often, medium sometimes, hard never. */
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

// ---- "Teach me" ---------------------------------------------------------------------------------

/** Which idea a "Teach me" lesson is about. */
export type LessonKind =
  | "win"
  | "block"
  | "blockOne"
  | "fork"
  | "blockFork"
  | "forceAway"
  | "centre"
  | "corner"
  | "threat"
  | "safe";

/** One "Teach me" step: the square to play, the marks that explain it, and the idea behind it. */
export type Lesson = { kind: LessonKind; move: number; src: number[] };

/** Lines through empty square `i` that would hold two of `m` (third square empty) once `m` plays there. */
function threatsAt(b: Cell[], i: number, m: Mark): number[][] {
  return LINES.filter(
    (l) => l.includes(i) && l.every((k) => k === i || b[k] === m || !b[k]) && l.filter((k) => b[k] === m).length === 1,
  );
}

/** Empty squares where `m` would make two threats at once (a fork). */
function forkSquares(b: Cell[], m: Mark): number[] {
  return b.map((c, i) => (!c && threatsAt(b, i, m).length >= 2 ? i : -1)).filter((i) => i >= 0);
}

/** Squares that win at once for `m`, with the two marks that make the line. */
function winsFor(b: Cell[], m: Mark): { at: number; marks: number[] }[] {
  const out: { at: number; marks: number[] }[] = [];
  for (const l of LINES) {
    const mine = l.filter((k) => b[k] === m);
    const free = l.filter((k) => !b[k]);
    if (mine.length === 2 && free.length === 1 && !out.some((o) => o.at === free[0])) out.push({ at: free[0], marks: mine });
  }
  return out;
}

const CORNERS = [0, 2, 6, 8];

/**
 * Teach the next move for `me` the way a player would think it through, one rule at a time:
 * win now, block, make a fork, stop their fork, take the centre, take a corner, make a threat.
 * Apart from the winning and blocking lessons, every suggestion is checked with a full search, so
 * following Hops never turns a won or drawn game into a loss.
 */
export function teach(b: Cell[], me: Mark): Lesson | null {
  if (winner(b) || full(b)) return null;
  const them = other(me);
  const free = b.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);

  const win = winsFor(b, me)[0];
  if (win) return { kind: "win", move: win.at, src: win.marks };
  const danger = winsFor(b, them);
  if (danger.length) return { kind: danger.length > 1 ? "blockOne" : "block", move: danger[0].at, src: danger[0].marks };

  // the moves that keep the best result (a full search: the board is tiny)
  let best = -Infinity;
  let good: number[] = [];
  for (const i of free) {
    const c = b.slice();
    c[i] = me;
    const v = minimax(c, me, them, 1);
    if (v > best) {
      best = v;
      good = [i];
    } else if (v === best) good.push(i);
  }
  const lineMarks = (i: number, m: Mark) => [...new Set(threatsAt(b, i, m).flatMap((l) => l.filter((k) => b[k] === m)))];

  const fork = good.find((i) => threatsAt(b, i, me).length >= 2);
  if (fork !== undefined) return { kind: "fork", move: fork, src: lineMarks(fork, me) };

  const theirForks = forkSquares(b, them);
  if (theirForks.length) {
    const take = good.find((i) => theirForks.includes(i));
    if (take !== undefined && theirForks.length === 1) return { kind: "blockFork", move: take, src: lineMarks(take, them) };
    // more than one fork square: make a threat they must answer, somewhere that doesn't help them
    const force = good.find((i) => threatsAt(b, i, me).length >= 1);
    if (force !== undefined) return { kind: "forceAway", move: force, src: lineMarks(force, me) };
    if (take !== undefined) return { kind: "blockFork", move: take, src: lineMarks(take, them) };
  }

  if (good.includes(4)) return { kind: "centre", move: 4, src: [] };
  // a corner, preferably across from one of theirs
  const corners = good.filter((i) => CORNERS.includes(i));
  if (corners.length) {
    const across = corners.find((i) => b[8 - i] === them);
    return { kind: "corner", move: across ?? corners[0], src: [] };
  }
  const threat = good.find((i) => threatsAt(b, i, me).length >= 1);
  if (threat !== undefined) return { kind: "threat", move: threat, src: lineMarks(threat, me) };
  return { kind: "safe", move: good[0], src: [] };
}
