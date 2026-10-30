/** Connect 4 rules and an alpha-beta bot. Board is rows×cols, row 0 at the top. */
export const ROWS = 6;
export const COLS = 7;
export type Disc = 0 | 1 | 2; // 0 empty, 1 player (lime), 2 Hop / player 2 (orange)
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
  // Hop plays like a person: Easy misses threats and plays loosely, Medium sometimes slips, Hard rarely does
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
