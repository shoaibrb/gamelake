/**
 * Gomoku (五目並べ, five in a row) on a 15×15 board, freestyle rules: five or more in a row wins.
 * Cells are numbered row by row (0 … 224). 0 empty, 1 Black (moves first), 2 White.
 * Shared with the tables Worker (tables/src/plugins/gomoku.ts): keep it free of browser code.
 */
export const N = 15;
export const CELLS = N * N;
export type Stone = 0 | 1 | 2;
export type Grid = Stone[];
export type Level = "easy" | "medium" | "hard";

export const empty = (): Grid => new Array(CELLS).fill(0) as Grid;
export const at = (r: number, c: number) => r * N + c;
export const other = (s: Stone): Stone => (s === 1 ? 2 : 1);
/** The star points drawn on the board (hoshi). */
export const STARS = [at(3, 3), at(3, 11), at(7, 7), at(11, 3), at(11, 11)];

const DIRS: [number, number][] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

const onBoard = (r: number, c: number) => r >= 0 && r < N && c >= 0 && c < N;

/** The winning run through cell i (five or more), or null. */
export function lineThrough(g: Grid, i: number): number[] | null {
  const who = g[i];
  if (!who) return null;
  const r0 = Math.floor(i / N);
  const c0 = i % N;
  for (const [dr, dc] of DIRS) {
    const run = [i];
    for (const s of [1, -1]) {
      let r = r0 + dr * s;
      let c = c0 + dc * s;
      while (onBoard(r, c) && g[at(r, c)] === who) {
        if (s === 1) run.push(at(r, c));
        else run.unshift(at(r, c));
        r += dr * s;
        c += dc * s;
      }
    }
    if (run.length >= 5) return run;
  }
  return null;
}

/** Any winning run on the board (used where the last move isn't known). */
export function winLine(g: Grid): number[] | null {
  for (let i = 0; i < CELLS; i++) {
    const l = g[i] ? lineThrough(g, i) : null;
    if (l) return l;
  }
  return null;
}

export const full = (g: Grid) => g.every(Boolean);
export const stones = (g: Grid) => g.reduce<number>((n, v) => n + (v ? 1 : 0), 0);

// ---- shapes ------------------------------------------------------------------------------------

/** The line through i in one direction, 4 cells each side: 1 = who, 2 = blocked (other side or edge), 0 = empty. */
function lineAround(g: Grid, i: number, dr: number, dc: number, who: Stone): number[] {
  const r0 = Math.floor(i / N);
  const c0 = i % N;
  const out: number[] = [];
  for (let k = -4; k <= 4; k++) {
    const r = r0 + dr * k;
    const c = c0 + dc * k;
    if (!onBoard(r, c)) out.push(2);
    else if (k === 0) out.push(1);
    else {
      const v = g[at(r, c)];
      out.push(v === who ? 1 : v ? 2 : 0);
    }
  }
  return out;
}

const isFive = (l: number[]) => {
  let run = 1;
  for (let k = 5; k < 9 && l[k] === 1; k++) run++;
  for (let k = 3; k >= 0 && l[k] === 1; k--) run++;
  return run >= 5;
};

/** One more stone in this line would make five through the centre. */
function isFour(l: number[]) {
  for (let s = 0; s <= 4; s++) {
    let mine = 0;
    let gaps = 0;
    for (let k = s; k < s + 5; k++) {
      if (l[k] === 1) mine++;
      else if (l[k] === 0) gaps++;
    }
    if (mine === 4 && gaps === 1) return true;
  }
  return false;
}

/** Two different empty cells would each make five: it can't be stopped. */
function isOpenFour(l: number[]) {
  let wins = 0;
  for (let k = 0; k < 9; k++) {
    if (l[k] !== 0) continue;
    l[k] = 1;
    if (isFive(l)) wins++;
    l[k] = 0;
  }
  return wins >= 2;
}

/** One more stone makes an open four. */
function isOpenThree(l: number[]) {
  for (let k = 1; k < 8; k++) {
    if (l[k] !== 0) continue;
    l[k] = 1;
    const ok = !isFive(l) && isOpenFour(l);
    l[k] = 0;
    if (ok) return true;
  }
  return false;
}

export type Shape = { five: number; openFour: number; four: number; openThree: number; two: number };

/** What a stone of `who` on empty cell i would make, counted over the four directions. */
export function shapeAt(g: Grid, i: number, who: Stone): Shape {
  const s: Shape = { five: 0, openFour: 0, four: 0, openThree: 0, two: 0 };
  for (const [dr, dc] of DIRS) {
    const l = lineAround(g, i, dr, dc, who);
    if (isFive(l)) s.five++;
    else if (isOpenFour(l)) s.openFour++;
    else if (isFour(l)) s.four++;
    else if (isOpenThree(l)) s.openThree++;
    else {
      // an open two: two of ours in a window of five with room either side
      for (let st = 0; st <= 4; st++) {
        let mine = 0;
        let blocked = false;
        for (let k = st; k < st + 5; k++) {
          if (l[k] === 1) mine++;
          else if (l[k] === 2) blocked = true;
        }
        if (!blocked && mine === 2) {
          s.two++;
          break;
        }
      }
    }
  }
  return s;
}

/** A shape as a number: a win, an unstoppable four, a double threat, then the smaller pieces. */
function worth(s: Shape): number {
  if (s.five) return 10_000_000;
  if (s.openFour || s.four >= 2) return 1_000_000;
  if (s.four && s.openThree) return 200_000;
  if (s.openThree >= 2) return 80_000;
  return s.four * 6_000 + s.openThree * 5_000 + s.two * 400;
}

/** Empty cells within two steps of a stone (or the centre on an empty board). */
export function candidates(g: Grid): number[] {
  const out: number[] = [];
  let any = false;
  for (let i = 0; i < CELLS; i++) {
    if (g[i]) {
      any = true;
      continue;
    }
    const r0 = Math.floor(i / N);
    const c0 = i % N;
    let near = false;
    for (let dr = -2; dr <= 2 && !near; dr++)
      for (let dc = -2; dc <= 2 && !near; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (onBoard(r, c) && g[at(r, c)]) near = true;
      }
    if (near) out.push(i);
  }
  return any ? out : [at(7, 7)];
}

const centre = (i: number) => 14 - (Math.abs(Math.floor(i / N) - 7) + Math.abs((i % N) - 7));

export type Scored = { i: number; score: number; mine: Shape; theirs: Shape };

/** Every candidate scored for `who`: its own threats plus the threats it takes from the other side. */
export function scoreMoves(g: Grid, who: Stone, defend = 0.92): Scored[] {
  const them = other(who);
  return candidates(g)
    .map((i) => {
      const mine = shapeAt(g, i, who);
      const theirs = shapeAt(g, i, them);
      return { i, mine, theirs, score: worth(mine) + worth(theirs) * defend + centre(i) };
    })
    .sort((a, b) => b.score - a.score);
}

/** Cells where `who` would make five right now. */
export function winningCells(g: Grid, who: Stone): number[] {
  return candidates(g).filter((i) => shapeAt(g, i, who).five > 0);
}

// ---- search (Hard) -----------------------------------------------------------------------------

const W = [0, 1, 12, 150, 2_000, 100_000];

/** The whole board for `me`: every window of five that only one side has stones in. */
function evaluate(g: Grid, me: Stone): number {
  let total = 0;
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      for (const [dr, dc] of DIRS) {
        const er = r + dr * 4;
        const ec = c + dc * 4;
        if (!onBoard(er, ec)) continue;
        let a = 0;
        let b = 0;
        for (let k = 0; k < 5; k++) {
          const v = g[at(r + dr * k, c + dc * k)];
          if (v === me) a++;
          else if (v) b++;
        }
        if (a && b) continue;
        if (a) total += W[a];
        else if (b) total -= W[b] * 1.15;
      }
  return total;
}

function negamax(g: Grid, depth: number, alpha: number, beta: number, toMove: Stone, width: number): number {
  const moves = scoreMoves(g, toMove).slice(0, width);
  if (!moves.length) return 0;
  if (moves[0].mine.five) return 1e9 + depth;
  // the side to move gets to make its best shape: count part of it, or quiet leaves miss a coming four
  if (depth === 0) return evaluate(g, toMove) + Math.min(worth(moves[0].mine), 200_000) * 0.25;
  let best = -Infinity;
  for (const m of moves) {
    g[m.i] = toMove;
    const v = -negamax(g, depth - 1, -beta, -alpha, other(toMove), width);
    g[m.i] = 0;
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}

/** Hops' move for `who`. */
export function botMove(g: Grid, who: Stone, level: Level, rnd: () => number = Math.random): number {
  const moves = scoreMoves(g, who);
  if (!moves.length) return -1;
  const top = moves[0];
  if (level === "easy") {
    // takes a win and usually stops a five, but misses open threes and plays loosely
    if (top.mine.five) return top.i;
    const block = moves.find((m) => m.theirs.five);
    if (block && rnd() < 0.85) return block.i;
    const pool = moves.filter((m) => !m.theirs.openThree || rnd() < 0.5).slice(0, 6);
    return (pool.length ? pool : moves)[Math.floor(rnd() * Math.min(pool.length || moves.length, 6))].i;
  }
  if (level === "medium") {
    if (top.mine.five || top.theirs.five || top.score >= 80_000) return top.i;
    const near = moves.filter((m) => m.score >= top.score * 0.9).slice(0, 3);
    return near[Math.floor(rnd() * near.length)].i;
  }
  // hard: forced moves first, then a short search over the best candidates
  if (top.mine.five) return top.i;
  const block = moves.find((m) => m.theirs.five);
  if (block) return block.i;
  const winning = moves.find((m) => m.mine.openFour || m.mine.four >= 2 || (m.mine.four && m.mine.openThree));
  if (winning) return winning.i;
  // the other side threatens an unstoppable shape next move: take that point first (or make a four of our own there)
  const stop = moves.find((m) => m.theirs.openFour || m.theirs.four >= 2 || (m.theirs.four && m.theirs.openThree) || m.theirs.openThree >= 2);
  if (stop) return stop.i;
  const list = moves.slice(0, 10);
  let best = list[0].i;
  let bestV = -Infinity;
  const work = g.slice() as Grid;
  for (const m of list) {
    work[m.i] = who;
    const v = -negamax(work, 3, -Infinity, -bestV, other(who), 8) + m.score * 0.001;
    work[m.i] = 0;
    if (v > bestV) {
      bestV = v;
      best = m.i;
    }
  }
  return best;
}

// ---- Teach me ----------------------------------------------------------------------------------

export type LessonKind = "win" | "block" | "four" | "double" | "blockThree" | "three" | "build" | "first";
/** cell: where to play; src: the stones the idea is about (yours or theirs). */
export type Lesson = { kind: LessonKind; cell: number; src: number[] };

/** The stones of `who` in line with cell i that make the shape there. */
function stonesInLine(g: Grid, i: number, who: Stone): number[] {
  const out: number[] = [];
  const r0 = Math.floor(i / N);
  const c0 = i % N;
  let bestDir: number[] = [];
  for (const [dr, dc] of DIRS) {
    const here: number[] = [];
    for (const s of [1, -1])
      for (let k = 1; k <= 4; k++) {
        const r = r0 + dr * k * s;
        const c = c0 + dc * k * s;
        if (!onBoard(r, c)) break;
        const v = g[at(r, c)];
        if (v === who) here.push(at(r, c));
        else if (v) break;
      }
    if (here.length > bestDir.length) bestDir = here;
  }
  out.push(...bestDir);
  return out;
}

export function teach(g: Grid, who: Stone): Lesson | null {
  if (!stones(g)) return { kind: "first", cell: at(7, 7), src: [] };
  const moves = scoreMoves(g, who);
  if (!moves.length) return null;
  const them = other(who);
  const win = moves.find((m) => m.mine.five);
  if (win) return { kind: "win", cell: win.i, src: stonesInLine(g, win.i, who) };
  const block = moves.find((m) => m.theirs.five);
  if (block) return { kind: "block", cell: block.i, src: stonesInLine(g, block.i, them) };
  const four = moves.find((m) => m.mine.openFour || m.mine.four >= 2);
  if (four) return { kind: "four", cell: four.i, src: stonesInLine(g, four.i, who) };
  const dbl = moves.find((m) => (m.mine.four && m.mine.openThree) || m.mine.openThree >= 2);
  if (dbl) return { kind: "double", cell: dbl.i, src: stonesInLine(g, dbl.i, who) };
  const stop = moves.find((m) => m.theirs.openFour || m.theirs.four >= 2 || (m.theirs.four && m.theirs.openThree) || m.theirs.openThree >= 2);
  if (stop) return { kind: "blockThree", cell: stop.i, src: stonesInLine(g, stop.i, them) };
  // their open three: one more stone makes an open four, so close one end now
  const three = moves.find((m) => m.theirs.openThree && !m.mine.openThree && !m.mine.four);
  const mineThree = moves.find((m) => m.mine.openThree);
  if (three && (!mineThree || mineThree.score < three.score))
    return { kind: "blockThree", cell: three.i, src: stonesInLine(g, three.i, them) };
  if (mineThree) return { kind: "three", cell: mineThree.i, src: stonesInLine(g, mineThree.i, who) };
  return { kind: "build", cell: moves[0].i, src: stonesInLine(g, moves[0].i, who) };
}

/** Does the other side threaten five next move, or an open four? (Hops looks worried.) */
export function danger(g: Grid, from: Stone): boolean {
  return candidates(g).some((i) => {
    const s = shapeAt(g, i, from);
    return s.five > 0 || s.openFour > 0;
  });
}
