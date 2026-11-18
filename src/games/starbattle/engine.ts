// Star Battle (one star per row, column and region; stars never touch, not even at a corner).
// Shared by the page, the daily and the puzzle generator (an offline generator script).

export type Puzzle = { n: number; reg: number[] }; // reg[r * n + c] = region 0..n-1
export type Mark = 0 | 1 | 2; // empty, dot (no star), star

export const idx = (n: number, r: number, c: number) => r * n + c;

/** Every cell that may not hold a star once `i` holds one. */
export function blocks(p: Puzzle, i: number): number[] {
  const { n, reg } = p;
  const r = Math.floor(i / n), c = i % n;
  const out = new Set<number>();
  for (let k = 0; k < n; k++) {
    out.add(idx(n, r, k));
    out.add(idx(n, k, c));
  }
  for (let j = 0; j < n * n; j++) if (reg[j] === reg[i]) out.add(j);
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      const rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < n && cc >= 0 && cc < n) out.add(idx(n, rr, cc));
    }
  out.delete(i);
  return [...out];
}

/** Count solutions (stops at `limit`). */
export function countSolutions(p: Puzzle, limit = 2): number {
  const { n, reg } = p;
  const colUsed = new Array(n).fill(false), regUsed = new Array(n).fill(false);
  const pos: number[] = [];
  let found = 0;
  const go = (r: number) => {
    if (found >= limit) return;
    if (r === n) { found++; return; }
    for (let c = 0; c < n; c++) {
      if (colUsed[c] || regUsed[reg[idx(n, r, c)]]) continue;
      if (r > 0 && Math.abs(pos[r - 1] - c) <= 1) continue;
      colUsed[c] = regUsed[reg[idx(n, r, c)]] = true;
      pos[r] = c;
      go(r + 1);
      colUsed[c] = regUsed[reg[idx(n, r, c)]] = false;
    }
  };
  go(0);
  return found;
}

export function solve(p: Puzzle): number[] | null {
  const { n, reg } = p;
  const colUsed = new Array(n).fill(false), regUsed = new Array(n).fill(false);
  const pos: number[] = [];
  const go = (r: number): boolean => {
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      if (colUsed[c] || regUsed[reg[idx(n, r, c)]]) continue;
      if (r > 0 && Math.abs(pos[r - 1] - c) <= 1) continue;
      colUsed[c] = regUsed[reg[idx(n, r, c)]] = true;
      pos[r] = c;
      if (go(r + 1)) return true;
      colUsed[c] = regUsed[reg[idx(n, r, c)]] = false;
    }
    return false;
  };
  return go(0) ? pos.map((c, r) => idx(n, r, c)) : null;
}

/** Stars that break a rule (two in a line/region, or touching). */
export function clashes(p: Puzzle, marks: Mark[]): Set<number> {
  const bad = new Set<number>();
  const stars = marks.flatMap((m, i) => (m === 2 ? [i] : []));
  for (const a of stars)
    for (const b of blocks(p, a)) if (marks[b] === 2) { bad.add(a); bad.add(b); }
  return bad;
}

export function isSolved(p: Puzzle, marks: Mark[]): boolean {
  const stars = marks.filter((m) => m === 2).length;
  return stars === p.n && clashes(p, marks).size === 0;
}

/** Groups (rows, columns, regions) as cell lists, with a kind for the lesson text. */
export type Group = { kind: "row" | "col" | "reg"; k: number; cells: number[] };
export function groups(p: Puzzle): Group[] {
  const { n, reg } = p;
  const g: Group[] = [];
  for (let k = 0; k < n; k++) {
    g.push({ kind: "row", k, cells: Array.from({ length: n }, (_, c) => idx(n, k, c)) });
    g.push({ kind: "col", k, cells: Array.from({ length: n }, (_, r) => idx(n, r, k)) });
    g.push({ kind: "reg", k, cells: reg.flatMap((v, i) => (v === k ? [i] : [])) });
  }
  return g;
}

export type StepKind =
  | "single" // only one free cell left in a group: star
  | "touch" // a cell next to a star (or in its line/region) can't be a star: dot
  | "squeeze" // every free cell of a group sees this cell: dot
  | "lines"; // k regions fit inside k rows/columns: everything else in them is a dot
export type Step = { kind: StepKind; cells: number[]; mark: Mark; group?: Group; why?: number };

/** The next logical step from the marks the player has (null = guess needed or solved). */
export function nextStep(p: Puzzle, marks: Mark[], solution?: number[]): Step | null {
  const { n } = p;
  const m = marks.slice();
  // 0) wrong star: never leads anywhere good. The page handles it (Teach me says to remove it).
  const sol = solution ?? solve(p) ?? [];
  // 1) dots forced by a star already placed
  for (let i = 0; i < n * n; i++) {
    if (m[i] !== 2) continue;
    const free = blocks(p, i).filter((j) => m[j] === 0);
    if (free.length) return { kind: "touch", cells: free, mark: 1, why: i };
  }
  const gs = groups(p);
  // 2) a group with one free cell and no star
  for (const g of gs) {
    if (g.cells.some((c) => m[c] === 2)) continue;
    const free = g.cells.filter((c) => m[c] === 0);
    if (free.length === 1) return { kind: "single", cells: free, mark: 2, group: g };
  }
  // 3) a cell that every free cell of some starless group would block
  for (const g of gs) {
    if (g.cells.some((c) => m[c] === 2)) continue;
    const free = g.cells.filter((c) => m[c] === 0);
    if (!free.length) continue;
    let common: number[] | null = null;
    for (const c of free) {
      const b = new Set(blocks(p, c));
      common = common ? common.filter((x) => b.has(x)) : [...b];
    }
    const hit = (common ?? []).filter((x) => m[x] === 0 && !g.cells.includes(x));
    if (hit.length) return { kind: "squeeze", cells: hit, mark: 1, group: g };
  }
  // 4) k regions whose free cells all sit in the same k rows (or columns)
  for (const axis of ["row", "col"] as const) {
    const lineOf = (c: number) => (axis === "row" ? Math.floor(c / n) : c % n);
    const regs = gs.filter((g) => g.kind === "reg" && !g.cells.some((c) => m[c] === 2));
    const span = regs.map((g) => new Set(g.cells.filter((c) => m[c] === 0).map(lineOf)));
    for (let a = 0; a < regs.length; a++) {
      // grow a set of regions whose line union stays as small as the set
      const pick = [a];
      const lines = new Set(span[a]);
      for (let b = 0; b < regs.length && lines.size > pick.length; b++) {
        if (b === a) continue;
        if ([...span[b]].every((x) => lines.has(x))) pick.push(b);
      }
      if (lines.size !== pick.length || pick.length >= regs.length) continue;
      const own = new Set(pick.flatMap((q) => regs[q].cells));
      const hit: number[] = [];
      for (let i = 0; i < n * n; i++) if (m[i] === 0 && lines.has(lineOf(i)) && !own.has(i)) hit.push(i);
      if (hit.length) return { kind: "lines", cells: hit, mark: 1, group: regs[a] };
    }
  }
  // fallback: the solution's next star (rare on generated puzzles; they're rated by this solver)
  const s = sol.find((i) => m[i] !== 2);
  return s === undefined ? null : { kind: "single", cells: [s], mark: 2 };
}

/** Plays the logical steps alone; returns how many of each kind it took (null = got stuck). */
export function rate(p: Puzzle): Record<StepKind, number> | null {
  const { n } = p;
  const m: Mark[] = new Array(n * n).fill(0);
  const used: Record<StepKind, number> = { single: 0, touch: 0, squeeze: 0, lines: 0 };
  const sol = solve(p);
  if (!sol) return null;
  for (let guard = 0; guard < 400 && !isSolved(p, m); guard++) {
    const st = nextStep(p, m, sol);
    if (!st) return null;
    if (st.mark === 2 && !st.group) return null; // fell back to the answer: not logical
    used[st.kind]++;
    for (const c of st.cells) m[c] = st.mark;
  }
  return isSolved(p, m) ? used : null;
}

// --- dailies and puzzles ---------------------------------------------------------------------
export function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Random puzzle with a unique solution (used by the generator script, not at runtime). */
export function generate(n: number, rnd: () => number): Puzzle {
  for (;;) {
    // a random non-touching placement
    const cols: number[] = [];
    const place = (r: number): boolean => {
      if (r === n) return true;
      const order = Array.from({ length: n }, (_, i) => i).sort(() => rnd() - 0.5);
      for (const c of order) {
        if (cols.includes(c) || (r > 0 && Math.abs(cols[r - 1] - c) <= 1)) continue;
        cols[r] = c;
        if (place(r + 1)) return true;
      }
      cols.length = r;
      return false;
    };
    if (!place(0)) continue;
    // grow regions from the stars
    const reg = new Array(n * n).fill(-1);
    cols.forEach((c, r) => (reg[idx(n, r, c)] = r));
    let left = n * n - n;
    while (left > 0) {
      const cand: [number, number][] = [];
      for (let i = 0; i < n * n; i++) {
        if (reg[i] !== -1) continue;
        const r = Math.floor(i / n), c = i % n;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < n && cc >= 0 && cc < n && reg[idx(n, rr, cc)] !== -1) cand.push([i, reg[idx(n, rr, cc)]]);
        }
      }
      const [i, g] = cand[Math.floor(rnd() * cand.length)];
      reg[i] = g;
      left--;
    }
    const p = { n, reg };
    // break other solutions by moving one of their stars' cells into a neighbouring region
    // that already holds one of their stars (keeps every region in one piece)
    for (let fix = 0; fix < n * 4; fix++) {
      const alt = otherSolution(p, cols);
      if (!alt) return p;
      const cells = alt.filter((i) => cols[Math.floor(i / n)] !== i % n).sort(() => rnd() - 0.5);
      const altReg = new Set(alt.map((i) => reg[i]));
      let moved = false;
      for (const s of cells) {
        const r = Math.floor(s / n), c = s % n;
        const near = [[1, 0], [-1, 0], [0, 1], [0, -1]]
          .map(([dr, dc]) => [r + dr, c + dc])
          .filter(([rr, cc]) => rr >= 0 && rr < n && cc >= 0 && cc < n)
          .map(([rr, cc]) => reg[idx(n, rr, cc)])
          .filter((g) => g !== reg[s] && altReg.has(g));
        if (!near.length) continue;
        const was = reg[s];
        reg[s] = near[Math.floor(rnd() * near.length)];
        if (connected(n, reg, was)) { moved = true; break; }
        reg[s] = was;
      }
      if (!moved) break;
    }
    if (countSolutions(p, 2) === 1) return p;
  }
}

function connected(n: number, reg: number[], g: number): boolean {
  const cells = reg.flatMap((v, i) => (v === g ? [i] : []));
  if (!cells.length) return false;
  const seen = new Set([cells[0]]);
  const stack = [cells[0]];
  while (stack.length) {
    const i = stack.pop()!;
    const r = Math.floor(i / n), c = i % n;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
      const j = idx(n, rr, cc);
      if (reg[j] === g && !seen.has(j)) { seen.add(j); stack.push(j); }
    }
  }
  return seen.size === cells.length;
}

/** A solution other than the planted one (`cols[r]` = its star's column), or null. */
function otherSolution(p: Puzzle, cols: number[]): number[] | null {
  const { n, reg } = p;
  const colUsed = new Array(n).fill(false), regUsed = new Array(n).fill(false);
  const pos: number[] = [];
  let res: number[] | null = null;
  const go = (r: number): boolean => {
    if (r === n) {
      if (pos.every((c, k) => c === cols[k])) return false;
      res = pos.map((c, k) => idx(n, k, c));
      return true;
    }
    for (let c = 0; c < n; c++) {
      if (colUsed[c] || regUsed[reg[idx(n, r, c)]]) continue;
      if (r > 0 && Math.abs(pos[r - 1] - c) <= 1) continue;
      colUsed[c] = regUsed[reg[idx(n, r, c)]] = true;
      pos[r] = c;
      if (go(r + 1)) return true;
      colUsed[c] = regUsed[reg[idx(n, r, c)]] = false;
    }
    return false;
  };
  go(0);
  return res;
}
