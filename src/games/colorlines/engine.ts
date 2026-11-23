/**
 * Color Lines (kulki): a 9 × 9 board of glass balls. Move one ball to any empty cell it can reach through empty cells;
 * five or more of a colour in a row, column or diagonal clear and score. A move that clears nothing lets three new
 * balls in (the three shown as "next"). The game ends when the board is full.
 *
 * Pure and deterministic, shared with the Challenge table (tables/src/plugins/colorlines.ts): every random pick comes
 * from the state's own generator, so the same seed and the same moves give the same game everywhere. New balls go to
 * a uniformly random empty cell: the board is never read to pick what helps or hurts the player (fair-play rule).
 */

export const N = 9;
export const CELLS = N * N;
export type Diff = "easy" | "medium" | "hard";
export const DIFFS: Diff[] = ["easy", "medium", "hard"];
/** Colours in play: fewer colours = lines come easier. */
export const COLOURS: Record<Diff, number> = { easy: 5, medium: 6, hard: 7 };
/** Balls on the board at the start. */
export const START_BALLS = 5;
/** New balls after a move that clears nothing. */
export const PER_TURN = 3;
/** The shortest line that clears. */
export const LINE = 5;
/** Challenge: moves each. */
export const RACE_MOVES = 75;
/** The Daily and the Challenge play Normal. */
export const DAILY_DIFF: Diff = "medium";

export type State = {
  /** 0 = empty, 1..k = a colour. Row-major, row 0 at the top. */
  b: number[];
  next: number[];
  /** The generator's state (mulberry32). */
  r: number;
  k: number;
  score: number;
  moves: number;
  /** Balls cleared so far. */
  cleared: number;
  /** Longest line cleared. */
  longest: number;
  over: boolean;
};

export type MoveResult = {
  path: number[];
  /** Cleared by the move itself. */
  cleared: number[];
  /** Where the new balls landed (no clear). */
  spawned: number[];
  /** Cleared by the new balls landing in a line. */
  spawnCleared: number[];
  points: number;
  /** Every ball that cleared, with its colour (for the pop). */
  lost: { i: number; c: number }[];
};

function rnd(st: State): number {
  st.r = (st.r + 0x6d2b79f5) | 0;
  let t = st.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const colour = (st: State) => 1 + Math.floor(rnd(st) * st.k);
const empties = (b: number[]) => {
  const out: number[] = [];
  for (let i = 0; i < CELLS; i++) if (!b[i]) out.push(i);
  return out;
};

/** Points for one clear of n balls: 5 → 10, 6 → 12, 7 → 16, 8 → 22, 9 → 30 (and more for crosses). */
export const pointsFor = (n: number) => (n < LINE ? 0 : 10 + (n - LINE) * (n - LINE + 1));

/** Every ball in a line of LINE+ through any of `at` (one colour per line). */
export function linesAt(b: number[], at: number[]): number[] {
  const hit = new Set<number>();
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];
  for (const i of at) {
    const c = b[i];
    if (!c) continue;
    const r0 = Math.floor(i / N);
    const c0 = i % N;
    for (const [dr, dc] of dirs) {
      const run = [i];
      for (const s of [1, -1]) {
        let r = r0 + dr * s;
        let cc = c0 + dc * s;
        while (r >= 0 && r < N && cc >= 0 && cc < N && b[r * N + cc] === c) {
          run.push(r * N + cc);
          r += dr * s;
          cc += dc * s;
        }
      }
      if (run.length >= LINE) for (const x of run) hit.add(x);
    }
  }
  return [...hit];
}

function spawn(st: State, colours: number[]): { spawned: number[]; cleared: number[] } {
  const spawned: number[] = [];
  for (const c of colours) {
    const e = empties(st.b);
    if (!e.length) break;
    const i = e[Math.floor(rnd(st) * e.length)];
    st.b[i] = c;
    spawned.push(i);
  }
  const cleared = linesAt(st.b, spawned);
  return { spawned, cleared };
}

export function newGame(seed: number, d: Diff): State {
  const st: State = { b: new Array(CELLS).fill(0), next: [], r: seed | 0, k: COLOURS[d], score: 0, moves: 0, cleared: 0, longest: 0, over: false };
  // the opening balls never start in a line of five (at five balls that would need all five in a row: re-roll)
  const first: number[] = [];
  for (let n = 0; n < START_BALLS; n++) first.push(colour(st));
  const s = spawn(st, first);
  for (const i of s.cleared) st.b[i] = 0;
  st.next = Array.from({ length: PER_TURN }, () => colour(st));
  return st;
}

/** The shortest way from a ball to an empty cell through empty cells (4-way), or null. Ends included. */
export function pathTo(b: number[], from: number, to: number): number[] | null {
  if (from === to || !b[from] || b[to]) return null;
  const prev = new Int16Array(CELLS).fill(-1);
  prev[from] = from;
  const q = [from];
  for (let h = 0; h < q.length; h++) {
    const i = q[h];
    const r = Math.floor(i / N);
    const c = i % N;
    const nb = [r > 0 ? i - N : -1, r < N - 1 ? i + N : -1, c > 0 ? i - 1 : -1, c < N - 1 ? i + 1 : -1];
    for (const j of nb) {
      if (j < 0 || prev[j] !== -1 || b[j]) continue;
      prev[j] = i;
      if (j === to) {
        const path = [to];
        let k = to;
        while (k !== from) {
          k = prev[k];
          path.push(k);
        }
        return path.reverse();
      }
      q.push(j);
    }
  }
  return null;
}

/** Every empty cell a ball can reach. */
export function reach(b: number[], from: number): Set<number> {
  const seen = new Set<number>();
  const q = [from];
  const mark = new Uint8Array(CELLS);
  mark[from] = 1;
  for (let h = 0; h < q.length; h++) {
    const i = q[h];
    const r = Math.floor(i / N);
    const c = i % N;
    for (const j of [r > 0 ? i - N : -1, r < N - 1 ? i + N : -1, c > 0 ? i - 1 : -1, c < N - 1 ? i + 1 : -1]) {
      if (j < 0 || mark[j] || b[j]) continue;
      mark[j] = 1;
      seen.add(j);
      q.push(j);
    }
  }
  return seen;
}

/** Play a move in place. Null when it isn't legal (the state is unchanged then). */
export function move(st: State, from: number, to: number): MoveResult | null {
  if (st.over) return null;
  const path = pathTo(st.b, from, to);
  if (!path) return null;
  st.b[to] = st.b[from];
  st.b[from] = 0;
  st.moves++;
  const cleared = linesAt(st.b, [to]);
  const res: MoveResult = { path, cleared, spawned: [], spawnCleared: [], points: 0, lost: [] };
  if (cleared.length) {
    res.points = pointsFor(cleared.length);
    for (const i of cleared) res.lost.push({ i, c: st.b[i] });
    for (const i of cleared) st.b[i] = 0;
    st.cleared += cleared.length;
    st.longest = Math.max(st.longest, cleared.length);
  } else {
    const s = spawn(st, st.next);
    res.spawned = s.spawned;
    res.spawnCleared = s.cleared;
    if (s.cleared.length) {
      res.points = pointsFor(s.cleared.length);
      for (const i of s.cleared) res.lost.push({ i, c: st.b[i] });
      for (const i of s.cleared) st.b[i] = 0;
      st.cleared += s.cleared.length;
      st.longest = Math.max(st.longest, s.cleared.length);
    }
    st.next = Array.from({ length: PER_TURN }, () => colour(st));
  }
  st.score += res.points;
  if (!empties(st.b).length) st.over = true;
  return res;
}

export const clone = (st: State): State => ({ ...st, b: st.b.slice(), next: st.next.slice() });

/** Moves as text: two base-36 characters a cell, four a move. */
const cell2 = (i: number) => i.toString(36).padStart(2, "0");
export const encodeMove = (from: number, to: number) => cell2(from) + cell2(to);
export function decodeMoves(s: string): [number, number][] | null {
  if (s.length % 4) return null;
  const out: [number, number][] = [];
  for (let i = 0; i < s.length; i += 4) {
    const a = parseInt(s.slice(i, i + 2), 36);
    const b = parseInt(s.slice(i + 2, i + 4), 36);
    if (!(a >= 0 && a < CELLS && b >= 0 && b < CELLS)) return null;
    out.push([a, b]);
  }
  return out;
}
/** A game rebuilt from its seed and moves (the Challenge after a reconnect, and the table's check). */
export function replay(seed: number, d: Diff, moves: string): State | null {
  const st = newGame(seed, d);
  const ms = decodeMoves(moves);
  if (!ms) return null;
  for (const [a, b] of ms) if (!move(st, a, b)) return null;
  return st;
}

/** How good a ball of colour c would be at cell i: the longest same-colour run it would join, with open ends counted. */
function worth(b: number[], i: number, c: number): number {
  const r0 = Math.floor(i / N);
  const c0 = i % N;
  let best = 0;
  let sum = 0;
  for (const [dr, dc] of [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ]) {
    let run = 1;
    let open = 0;
    for (const s of [1, -1]) {
      let r = r0 + dr * s;
      let cc = c0 + dc * s;
      while (r >= 0 && r < N && cc >= 0 && cc < N && b[r * N + cc] === c) {
        run++;
        r += dr * s;
        cc += dc * s;
      }
      // room to grow past the run's end
      let room = 0;
      while (r >= 0 && r < N && cc >= 0 && cc < N && !b[r * N + cc] && room < 4) {
        room++;
        r += dr * s;
        cc += dc * s;
      }
      open += room;
    }
    if (run + open < LINE) continue;
    best = Math.max(best, run);
    sum += run * run;
  }
  return best * 100 + sum;
}

/**
 * Hops' move (Teach me): the move that clears the most, else the one building the longest line with room to finish,
 * minus what it breaks where the ball stood. Only the board is read, never the coming balls' places.
 */
export function bestMove(st: State): { from: number; to: number; clears: number } | null {
  let top: { from: number; to: number; clears: number; v: number } | null = null;
  for (let from = 0; from < CELLS; from++) {
    const c = st.b[from];
    if (!c) continue;
    const ways = reach(st.b, from);
    if (!ways.size) continue;
    st.b[from] = 0;
    const lose = worth(st.b, from, c);
    for (const to of ways) {
      st.b[to] = c;
      const clears = linesAt(st.b, [to]).length;
      const v = clears ? 1e6 + clears * 1e4 : worth(st.b, to, c) - lose * 0.6;
      st.b[to] = 0;
      if (!top || v > top.v || (v === top.v && (from * 81 + to) % 7 < (top.from * 81 + top.to) % 7)) top = { from, to, clears, v };
    }
    st.b[from] = c;
  }
  return top ? { from: top.from, to: top.to, clears: top.clears } : null;
}

/** Stars for a solo game, per difficulty (Hops' greedy play: Easy ~520, Normal ~230, Hard ~180 over a whole game). */
export const STARS: Record<Diff, [number, number, number]> = { easy: [200, 600, 1200], medium: [120, 350, 700], hard: [80, 250, 500] };
export const starsFor = (score: number, d: Diff) => {
  const t = STARS[d];
  return score >= t[2] ? 3 : score >= t[1] ? 2 : score >= t[0] ? 1 : 0;
};
