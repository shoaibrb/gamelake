/** Connect 4 rules and an alpha-beta bot. Board is rows×cols, row 0 at the top. */
export const ROWS = 6;
export const COLS = 7;
export type Disc = 0 | 1 | 2; // 0 empty, 1 player (lime), 2 Hops / player 2 (orange)
export type Grid = Disc[];

export const empty = (): Grid => new Array(ROWS * COLS).fill(0);
export const at = (r: number, c: number) => r * COLS + c;

export function dropRow(g: Grid, c: number): number {
  for (let r = ROWS - 1; r >= 0; r--) if (!g[at(r, c)]) return r;
  return -1;
}

const DIRS = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

export function winLine(g: Grid): number[] | null {
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const v = g[at(r, c)];
      if (!v) continue;
      for (const [dr, dc] of DIRS) {
        const cells = [0, 1, 2, 3].map((k) => [r + dr * k, c + dc * k]);
        if (cells.every(([rr, cc]) => rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && g[at(rr, cc)] === v)) return cells.map(([rr, cc]) => at(rr, cc));
      }
    }
  return null;
}

export const full = (g: Grid) => g.slice(0, COLS).every(Boolean);

/** Heuristic: count open windows of 4, centre column bonus. */
function evaluate(g: Grid, me: Disc): number {
  const them: Disc = me === 1 ? 2 : 1;
  let score = 0;
  for (let r = 0; r < ROWS; r++) if (g[at(r, 3)] === me) score += 3;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      for (const [dr, dc] of DIRS) {
        const er = r + dr * 3;
        const ec = c + dc * 3;
        if (er < 0 || er >= ROWS || ec < 0 || ec >= COLS) continue;
        let m = 0;
        let t = 0;
        for (let k = 0; k < 4; k++) {
          const v = g[at(r + dr * k, c + dc * k)];
          if (v === me) m++;
          else if (v === them) t++;
        }
        if (m && t) continue;
        if (m === 3) score += 8;
        else if (m === 2) score += 3;
        if (t === 3) score -= 10;
        else if (t === 2) score -= 3;
      }
  return score;
}

const ORDER = [3, 2, 4, 1, 5, 0, 6];

function negamax(g: Grid, depth: number, alpha: number, beta: number, me: Disc, ply: number): number {
  const w = winLine(g);
  if (w) return g[w[0]] === me ? 100000 - ply : -100000 + ply;
  if (full(g)) return 0;
  if (depth === 0) return evaluate(g, me);
  // `me` is always the side to move; scores are negated as we go back up
  const toMove: Disc = me;
  let best = -Infinity;
  for (const c of ORDER) {
    const r = dropRow(g, c);
    if (r < 0) continue;
    g[at(r, c)] = toMove;
    const v = -negamax(g, depth - 1, -beta, -alpha, me === 1 ? 2 : 1, ply + 1);
    g[at(r, c)] = 0;
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

export function botMove(g: Grid, me: Disc, level: "easy" | "medium" | "hard"): number {
  const moves = ORDER.filter((c) => dropRow(g, c) >= 0);
  const them: Disc = me === 1 ? 2 : 1;
  // always take a win; block an immediate loss except sometimes on easy
  for (const c of moves) {
    const b = g.slice();
    b[at(dropRow(b, c), c)] = me;
    if (winLine(b)) return c;
  }
  // Hops plays like a person: Easy misses threats and plays loosely, Medium sometimes slips, Hard rarely does
  const blockChance = level === "easy" ? 0.45 : level === "medium" ? 0.9 : 1;
  for (const c of moves) {
    const b = g.slice();
    b[at(dropRow(b, c), c)] = them;
    if (winLine(b) && Math.random() < blockChance) return c;
  }
  const slip = level === "easy" ? 0.6 : level === "medium" ? 0.3 : 0.1;
  if (Math.random() < slip) return moves[Math.floor(Math.random() * moves.length)];
  const depth = level === "easy" ? 1 : level === "medium" ? 2 : 4;
  let best = -Infinity;
  let pick: number[] = [];
  for (const c of moves) {
    const b = g.slice();
    b[at(dropRow(b, c), c)] = me;
    const v = -negamax(b, depth - 1, -Infinity, Infinity, them, 0);
    if (v > best) {
      best = v;
      pick = [c];
    } else if (v === best) pick.push(c);
  }
  return pick[Math.floor(Math.random() * pick.length)];
}

// ---- "Teach me" ---------------------------------------------------------------------------------

/** Which idea a "Teach me" lesson is about. */
export type LessonKind = "win" | "block" | "blockOne" | "double" | "notUnder" | "build" | "centre" | "solid" | "tough";

/**
 * One "Teach me" step. `move` is the column to drop in and `cell` the hole the disc lands in; `src` are the
 * discs that explain it, `avoid` a hole to keep away from (the one under the opponent's winning square) and
 * `spots` the key empty squares (their winning square, or the squares this move makes yours).
 */
export type Lesson = { kind: LessonKind; move: number; cell: number; src: number[]; avoid: number | null; spots: number[] };

/** Every four-in-a-row through `cell` that `who` already holds apart from `cell` itself. */
function linesThrough(g: Grid, cell: number, who: Disc): number[][] {
  const r = Math.floor(cell / COLS);
  const c = cell % COLS;
  const out: number[][] = [];
  for (const [dr, dc] of DIRS)
    for (let s = -3; s <= 0; s++) {
      const cells: number[] = [];
      for (let k = 0; k < 4; k++) {
        const rr = r + dr * (s + k);
        const cc = c + dc * (s + k);
        if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS) break;
        cells.push(at(rr, cc));
      }
      if (cells.length === 4 && cells.every((x) => x === cell || g[x] === who)) out.push(cells);
    }
  return out;
}

/** Columns where `who` would win by dropping now. */
function winningCols(g: Grid, who: Disc): number[] {
  return ORDER.filter((c) => {
    const r = dropRow(g, c);
    return r >= 0 && linesThrough(g, at(r, c), who).length > 0;
  });
}

/** Empty squares (playable now or later) that would complete four for `who`. */
function winSquares(g: Grid, who: Disc): number[] {
  const out: number[] = [];
  for (let i = 0; i < g.length; i++) if (!g[i] && linesThrough(g, i, who).length) out.push(i);
  return out;
}

/**
 * Teach the next move for `me` the way a player would reason it out, one rule at a time: win now, block,
 * make two threats at once, don't drop under the opponent's winning square, build a threat they can't
 * simply take away, use the centre. The quieter lessons only suggest moves a short search rates among
 * the best.
 */
export function teach(g: Grid, me: Disc): Lesson | null {
  if (winLine(g) || full(g)) return null;
  const them: Disc = me === 1 ? 2 : 1;
  const moves = ORDER.filter((c) => dropRow(g, c) >= 0);
  const land = (c: number) => at(dropRow(g, c), c);
  const after = (c: number, who: Disc) => {
    const b = g.slice();
    b[land(c)] = who;
    return b;
  };
  const lesson = (kind: LessonKind, move: number, more: Partial<Lesson> = {}): Lesson => ({
    kind,
    move,
    cell: land(move),
    src: [],
    avoid: null,
    spots: [],
    ...more,
  });
  const others = (g2: Grid, cell: number, who: Disc) => (linesThrough(g2, cell, who)[0] ?? []).filter((x) => x !== cell);

  const win = winningCols(g, me)[0];
  if (win !== undefined) return lesson("win", win, { src: others(g, land(win), me) });

  const danger = winningCols(g, them);
  if (danger.length) {
    const c = danger[0];
    return lesson(danger.length > 1 ? "blockOne" : "block", c, {
      src: others(g, land(c), them),
      spots: danger.slice(1).map(land),
    });
  }

  // a drop is unsafe when it lets the opponent win on the square right above it
  const unsafe = moves.filter((c) => winningCols(after(c, me), them).length > 0);
  const safe = moves.filter((c) => !unsafe.includes(c));

  // rate moves with a short search and keep the best few
  const rate = (cols: number[]) => {
    const score = new Map<number, number>();
    for (const c of cols) score.set(c, -negamax(after(c, me), 3, -Infinity, Infinity, them, 0));
    const top = Math.max(...score.values());
    return cols.filter((c) => score.get(c)! >= top - 4);
  };

  if (!safe.length) {
    const c = rate(moves)[0];
    return lesson("tough", c, { spots: [land(c) - COLS] });
  }

  // two winning drops next turn: they can only block one
  for (const c of safe) {
    const b = after(c, me);
    const wins = winningCols(b, me);
    if (wins.length >= 2) {
      const goals = wins.map((w) => at(dropRow(b, w), w));
      return lesson("double", c, {
        src: [...new Set(goals.flatMap((x) => others(b, x, me)))].filter((x) => g[x] === me),
        spots: goals,
      });
    }
  }

  const good = rate(safe);

  // dropping under their winning square is the classic slip: show which hole not to fill
  const trap = unsafe[0];
  if (trap !== undefined) {
    const above = land(trap) - COLS;
    return lesson("notUnder", good.includes(3) ? 3 : good[0], {
      avoid: land(trap),
      spots: [above],
      src: others(g, above, them),
    });
  }

  // a new square that would complete four for you, which they can't fill straight away
  const mineNow = new Set(winSquares(g, me));
  for (const c of good) {
    const b = after(c, me);
    const lasting = winSquares(b, me).find((x) => !mineNow.has(x) && dropRow(b, x % COLS) !== Math.floor(x / COLS));
    if (lasting !== undefined)
      return lesson("build", c, {
        spots: [lasting],
        src: others(b, lasting, me).filter((x) => x !== land(c)),
      });
  }

  if (good.includes(3)) return lesson("centre", 3);
  return lesson("solid", good[0]);
}
