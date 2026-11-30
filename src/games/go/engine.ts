/**
 * Go (囲碁 / 바둑) rules, scoring and Hops' search. Pure TypeScript, no browser APIs (the page, the bot worker and the table use it).
 *
 * Boards of 9, 13 or 19 lines; point index = row × n + col (row 0 at the top). Black moves first, White gets komi 6.5, so there
 * are no ties. A stone with no liberties is taken; a move that leaves your own group with none (and takes nothing) is suicide and
 * not allowed; ko: you may not take back a single stone at once (simple ko, which is what Japanese and Korean rules use in practice).
 * Two passes in a row end the game. Scoring is Japanese (territory): empty points walled in by one colour + prisoners. Dead stones
 * are found by playing the end position out many times (`ownership`, seeded so the table and both pages agree): a group the other
 * colour owns in most play-outs is dead, counts as prisoners and its points as territory. MAX_PLIES ends a game that never stops.
 *
 * Hops: UCT search with RAVE over fast play-outs on a padded board with chain pseudo-liberties (`Fast`). Easy = a quick look with
 * a lot of noise, Normal = 0.5 s, Hard = 1.6 s with more care at the end. Play-outs never fill their own eyes and answer ataris.
 */

export type Size = 9 | 13 | 19;
export const SIZES: Size[] = [9, 13, 19];
export const BLACK = 0;
export const WHITE = 1;
export type Side = 0 | 1;
/** Board cells: 0 empty, 1 black, 2 white. */
export const KOMI = 6.5;
export const PASS = -1;
export type Level = "easy" | "medium" | "hard";
export const maxPlies = (n: number) => n * n * 3;

export type Over = {
  winner: Side;
  why: "score" | "resign" | "time";
  /** Final counts (Japanese: territory + prisoners; White's includes komi). */
  score?: [number, number];
  /** Territory points per side and the dead stones taken off at the end. */
  terr?: [number[], number[]];
  dead?: number[];
};
export type State = {
  n: Size;
  b: number[];
  turn: Side;
  /** Stones each side has taken (prisoners). */
  cap: [number, number];
  /** The point the side to move may not play (ko), or −1. */
  ko: number;
  passes: number;
  ply: number;
  /** Every ply: the point played, or PASS. */
  hist: number[];
  over: Over | null;
};

export const rowOf = (s: { n: number }, i: number) => (i / s.n) | 0;
export const colOf = (s: { n: number }, i: number) => i % s.n;
export const stoneOf = (side: Side) => side + 1;

export function newGame(n: Size = 19): State {
  return { n, b: new Array(n * n).fill(0), turn: BLACK, cap: [0, 0], ko: -1, passes: 0, ply: 0, hist: [], over: null };
}

/** Star points (hoshi) to draw. */
export function stars(n: number): number[] {
  const at = n === 19 ? [3, 9, 15] : n === 13 ? [3, 6, 9] : [2, 4, 6];
  const out: number[] = [];
  for (const r of at) for (const c of at) if (n !== 13 || (r !== 6) === (c !== 6) || (r === 6 && c === 6)) out.push(r * n + c);
  return n === 9 ? out.filter((i) => [20, 24, 40, 56, 60].includes(i)) : out;
}

const nbrs = (n: number, i: number): number[] => {
  const r = (i / n) | 0,
    c = i % n,
    o: number[] = [];
  if (r > 0) o.push(i - n);
  if (r < n - 1) o.push(i + n);
  if (c > 0) o.push(i - 1);
  if (c < n - 1) o.push(i + 1);
  return o;
};

/** A group's stones and its liberties. */
export function groupAt(n: number, b: number[], i: number): { stones: number[]; libs: number[] } {
  const col = b[i];
  const seen = new Set([i]);
  const libs = new Set<number>();
  const stack = [i];
  const stones: number[] = [];
  while (stack.length) {
    const p = stack.pop() as number;
    stones.push(p);
    for (const q of nbrs(n, p)) {
      if (b[q] === 0) libs.add(q);
      else if (b[q] === col && !seen.has(q)) {
        seen.add(q);
        stack.push(q);
      }
    }
  }
  return { stones, libs: [...libs] };
}

/** What playing `i` would do: the board after, the stones taken, or null when it is not allowed. */
function tryPlay(s: State, i: number): { b: number[]; taken: number[] } | null {
  if (i < 0 || i >= s.n * s.n || s.b[i] !== 0 || i === s.ko) return null;
  const me = stoneOf(s.turn);
  const b = s.b.slice();
  b[i] = me;
  const taken: number[] = [];
  for (const q of nbrs(s.n, i)) {
    if (b[q] !== 0 && b[q] !== me) {
      const g = groupAt(s.n, b, q);
      if (!g.libs.length) for (const p of g.stones) (b[p] = 0), taken.push(p);
    }
  }
  if (!taken.length && !groupAt(s.n, b, i).libs.length) return null;
  return { b, taken };
}

export const isLegal = (s: State, i: number) => !s.over && (i === PASS || !!tryPlay(s, i));

export function legalMoves(s: State): number[] {
  if (s.over) return [];
  const out: number[] = [];
  for (let i = 0; i < s.n * s.n; i++) if (s.b[i] === 0 && tryPlay(s, i)) out.push(i);
  return out;
}

/** Plays a point (or PASS). Returns null for an illegal move. `rand` seeds the end-of-game count. */
export function play(s: State, i: number, rand?: () => number): State | null {
  if (s.over) return null;
  if (i === PASS) {
    const n: State = { ...s, turn: (1 - s.turn) as Side, ko: -1, passes: s.passes + 1, ply: s.ply + 1, hist: [...s.hist, PASS] };
    return n.passes >= 2 || n.ply >= maxPlies(s.n) ? finish(n, rand) : n;
  }
  const r = tryPlay(s, i);
  if (!r) return null;
  const cap: [number, number] = [s.cap[0], s.cap[1]];
  cap[s.turn] += r.taken.length;
  let ko = -1;
  if (r.taken.length === 1) {
    const g = groupAt(s.n, r.b, i);
    if (g.stones.length === 1 && g.libs.length === 1) ko = r.taken[0];
  }
  const n: State = { ...s, b: r.b, cap, ko, turn: (1 - s.turn) as Side, passes: 0, ply: s.ply + 1, hist: [...s.hist, i] };
  return n.ply >= maxPlies(s.n) ? finish(n, rand) : n;
}

export function resign(s: State, loser: Side): State {
  return { ...s, over: { winner: (1 - loser) as Side, why: "resign" } };
}
export function timeOut(s: State, loser: Side): State {
  return { ...s, over: { winner: (1 - loser) as Side, why: "time" } };
}

// ---- scoring -------------------------------------------------------------------------------------

export function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const seedOf = (s: State) => s.hist.reduce((h, m) => (Math.imul(h, 31) + m + 7) | 0, s.n * 977 + s.ply);

/** How often each point ends Black's (+1) or White's (−1) over play-outs from here: −1…1. */
export function ownership(s: State, runs: number, rand: () => number): number[] {
  const own = new Array(s.n * s.n).fill(0);
  const f = new Fast(s.n);
  for (let k = 0; k < runs; k++) {
    f.load(s);
    f.playout(rand);
    for (let i = 0; i < s.n * s.n; i++) own[i] += f.areaOwner(i);
  }
  return own.map((v) => v / runs);
}

/** The dead stones at the end, from the play-outs: groups the other colour owns in most of them. */
export function deadStones(s: State, rand: () => number = mulberry(seedOf(s))): number[] {
  const runs = s.n === 9 ? 240 : s.n === 13 ? 160 : 110;
  const own = ownership(s, runs, rand);
  const dead: number[] = [];
  const seen = new Set<number>();
  for (let i = 0; i < s.n * s.n; i++) {
    if (!s.b[i] || seen.has(i)) continue;
    const g = groupAt(s.n, s.b, i);
    g.stones.forEach((p) => seen.add(p));
    const sign = s.b[i] === 1 ? 1 : -1;
    const avg = g.stones.reduce((a, p) => a + own[p], 0) / g.stones.length;
    if (avg * sign < -0.4) dead.push(...g.stones);
  }
  return dead;
}

/** Japanese count: territory (empty regions touching one colour only, dead stones taken off) + prisoners; White adds komi. */
export function count(s: State, dead: number[]): { score: [number, number]; terr: [number[], number[]] } {
  const b = s.b.slice();
  const cap: [number, number] = [s.cap[0], s.cap[1]];
  for (const p of dead) {
    cap[b[p] === 1 ? WHITE : BLACK]++;
    b[p] = 0;
  }
  const terr: [number[], number[]] = [[], []];
  const seen = new Uint8Array(s.n * s.n);
  for (let i = 0; i < s.n * s.n; i++) {
    if (b[i] || seen[i]) continue;
    const region: number[] = [];
    let touch = 0;
    const stack = [i];
    seen[i] = 1;
    while (stack.length) {
      const p = stack.pop() as number;
      region.push(p);
      for (const q of nbrs(s.n, p)) {
        if (b[q]) touch |= b[q];
        else if (!seen[q]) {
          seen[q] = 1;
          stack.push(q);
        }
      }
    }
    if (touch === 1) terr[0].push(...region);
    else if (touch === 2) terr[1].push(...region);
  }
  return { score: [terr[0].length + cap[0], terr[1].length + cap[1] + KOMI], terr };
}

function finish(s: State, rand?: () => number): State {
  const dead = deadStones(s, rand ?? mulberry(seedOf(s)));
  const { score, terr } = count(s, dead);
  return { ...s, over: { winner: score[0] > score[1] ? BLACK : WHITE, why: "score", score, terr, dead } };
}

/** Where the game stands now (for Hops' passing and the end of a short game): Black's lead in points (komi included). */
export function lead(s: State, rand: () => number = mulberry(seedOf(s))): number {
  const { score } = count(s, deadStones(s, rand));
  return score[0] - score[1];
}

// ---- fast board for play-outs -------------------------------------------------------------------

/**
 * A padded board (border cells = 3) with chains as circular lists and pseudo-liberties: per chain the count of (stone, empty
 * neighbour) pairs and the sum and sum of squares of those empty points, so a chain is in atari exactly when
 * count × sumSq = sum² (every pseudo-liberty is the same point), and that point is sum / count.
 */
class Fast {
  n: number;
  w: number;
  c: Uint8Array;
  head: Int32Array;
  next: Int32Array;
  size: Int32Array;
  pl: Int32Array;
  ps: Float64Array;
  pq: Float64Array;
  ko = -1;
  turn: Side = 0;
  passes = 0;
  last = -1;
  cap: [number, number] = [0, 0];
  /** The moves each colour played in the play-out (for RAVE). */
  played: Uint8Array;
  pts: Int32Array;
  constructor(n: number) {
    this.n = n;
    this.w = n + 2;
    const t = this.w * this.w;
    this.c = new Uint8Array(t);
    this.head = new Int32Array(t);
    this.next = new Int32Array(t);
    this.size = new Int32Array(t);
    this.pl = new Int32Array(t);
    this.ps = new Float64Array(t);
    this.pq = new Float64Array(t);
    this.played = new Uint8Array(t);
    this.pts = new Int32Array(n * n);
    for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) this.pts[r * n + col] = (r + 1) * this.w + col + 1;
  }
  /** Board point → padded cell and back. */
  cell(i: number) {
    return this.pts[i];
  }
  load(s: State) {
    this.c.fill(3);
    this.played.fill(0);
    for (let i = 0; i < s.n * s.n; i++) this.c[this.pts[i]] = 0;
    this.ko = s.ko >= 0 ? this.pts[s.ko] : -1;
    this.turn = s.turn;
    this.passes = s.passes;
    this.last = s.hist.length ? s.hist[s.hist.length - 1] : -1;
    if (this.last >= 0) this.last = this.pts[this.last];
    this.cap = [s.cap[0], s.cap[1]];
    for (let i = 0; i < s.n * s.n; i++) if (s.b[i]) this.place(this.pts[i], s.b[i]);
  }
  private addLib(h: number, p: number, d: number) {
    this.pl[h] += d;
    this.ps[h] += d * p;
    this.pq[h] += d * p * p;
  }
  atari(h: number) {
    return this.pl[h] > 0 && this.pl[h] * this.pq[h] === this.ps[h] * this.ps[h];
  }
  /** Puts a stone down and joins chains; no captures (used to load and inside move). */
  private place(p: number, col: number) {
    const c = this.c;
    c[p] = col;
    this.head[p] = p;
    this.next[p] = p;
    this.size[p] = 1;
    this.pl[p] = 0;
    this.ps[p] = 0;
    this.pq[p] = 0;
    const w = this.w;
    const ns = [p - w, p + w, p - 1, p + 1];
    for (const q of ns) {
      if (c[q] === 0) this.addLib(p, q, 1);
      else if (c[q] === 1 || c[q] === 2) this.addLib(this.head[q], p, -1);
    }
    for (const q of ns) if (c[q] === col && this.head[q] !== this.head[p]) this.merge(this.head[q], this.head[p]);
  }
  private merge(a: number, b: number) {
    // join the smaller chain into the bigger one
    if (this.size[a] < this.size[b]) [a, b] = [b, a];
    let p = b;
    do {
      this.head[p] = a;
      p = this.next[p];
    } while (p !== b);
    const na = this.next[a];
    this.next[a] = this.next[b];
    this.next[b] = na;
    this.size[a] += this.size[b];
    this.pl[a] += this.pl[b];
    this.ps[a] += this.ps[b];
    this.pq[a] += this.pq[b];
  }
  private remove(h: number): number {
    const c = this.c,
      w = this.w;
    let p = h,
      k = 0;
    const stones: number[] = [];
    do {
      stones.push(p);
      c[p] = 0;
      p = this.next[p];
      k++;
    } while (p !== h);
    for (const s of stones) {
      for (const q of [s - w, s + w, s - 1, s + 1]) if (c[q] === 1 || c[q] === 2) this.addLib(this.head[q], s, 1);
    }
    return k;
  }
  legal(p: number, col: number): boolean {
    const c = this.c;
    if (c[p] !== 0 || p === this.ko) return false;
    const w = this.w;
    for (const q of [p - w, p + w, p - 1, p + 1]) {
      const v = c[q];
      if (v === 0) return true;
      if (v === 3) continue;
      const at = this.atari(this.head[q]);
      if (v === col ? !at : at) return true;
    }
    return false;
  }
  /** A point all of whose neighbours are `col` (or the edge), and not a false eye. */
  eyeish(p: number, col: number): boolean {
    const c = this.c,
      w = this.w;
    for (const q of [p - w, p + w, p - 1, p + 1]) if (c[q] !== col && c[q] !== 3) return false;
    let bad = 0,
      edge = 0;
    for (const q of [p - w - 1, p - w + 1, p + w - 1, p + w + 1]) {
      if (c[q] === 3) edge = 1;
      else if (c[q] === 3 - col) bad++;
    }
    return bad + edge < 2;
  }
  move(p: number) {
    const col = this.turn + 1;
    if (p < 0) {
      this.passes++;
      this.ko = -1;
    } else {
      const c = this.c,
        w = this.w;
      this.place(p, col);
      let took = 0,
        one = -1;
      for (const q of [p - w, p + w, p - 1, p + 1]) {
        if (c[q] === 3 - col && this.pl[this.head[q]] === 0) {
          one = q;
          took += this.remove(this.head[q]);
        }
      }
      this.cap[this.turn] += took;
      const h = this.head[p];
      this.ko = took === 1 && this.size[h] === 1 && this.atari(h) ? one : -1;
      this.passes = 0;
      if (!this.played[p]) this.played[p] = col;
    }
    this.last = p;
    this.turn = (1 - this.turn) as Side;
  }
  /** Play-out policy: answer an atari next to the last move, else a random legal move that doesn't fill an own eye. */
  pick(rand: () => number): number {
    const col = this.turn + 1,
      c = this.c,
      w = this.w;
    const l = this.last;
    if (l > 0 && rand() < 0.9) {
      for (const q of [l, l - w, l + w, l - 1, l + 1]) {
        const v = c[q];
        if (v !== 1 && v !== 2) continue;
        const h = this.head[q];
        if (!this.atari(h)) continue;
        const lib = this.ps[h] / this.pl[h];
        // take an enemy chain in atari, or run out of atari when it gives more than one liberty
        if (v !== col && this.legal(lib, col)) return lib;
        if (v === col && this.legal(lib, col)) {
          let free = 0;
          for (const r of [lib - w, lib + w, lib - 1, lib + 1]) if (c[r] === 0) free++;
          if (free >= 2) return lib;
        }
      }
    }
    const nn = this.n * this.n;
    const start = (rand() * nn) | 0;
    for (let k = 0; k < nn; k++) {
      const p = this.pts[(start + k) % nn];
      if (c[p] === 0 && this.legal(p, col) && !this.eyeish(p, col)) {
        // a self-atari of more than one stone is almost always a mistake in a play-out
        if (this.selfAtari(p, col)) continue;
        return p;
      }
    }
    return -1;
  }
  private selfAtari(p: number, col: number): boolean {
    const c = this.c,
      w = this.w;
    let libs = 0,
      own = 0;
    const seen: number[] = [];
    for (const q of [p - w, p + w, p - 1, p + 1]) {
      const v = c[q];
      if (v === 0) {
        if (!seen.includes(q)) (seen.push(q), libs++);
      } else if (v === col) {
        own++;
        if (!this.atari(this.head[q])) return false;
      } else if (v === 3 - col && this.atari(this.head[q])) return false;
    }
    return own > 0 && libs <= 1;
  }
  playout(rand: () => number) {
    const cap = this.n * this.n * 2;
    for (let k = 0; k < cap && this.passes < 2; k++) this.move(this.pick(rand));
  }
  /** Who owns a point at the end of a play-out (area): +1 Black, −1 White, 0 neither. */
  areaOwner(i: number): number {
    const p = this.pts[i],
      c = this.c,
      w = this.w;
    const v = c[p];
    if (v === 1) return 1;
    if (v === 2) return -1;
    let b = 0,
      wh = 0;
    for (const q of [p - w, p + w, p - 1, p + 1]) {
      if (c[q] === 1) b++;
      else if (c[q] === 2) wh++;
    }
    return b && !wh ? 1 : wh && !b ? -1 : 0;
  }
  /** Black's lead by area at the end of a play-out, komi included. */
  areaLead(): number {
    let t = 0;
    for (let i = 0; i < this.n * this.n; i++) t += this.areaOwner(i);
    return t - KOMI;
  }
}

// ---- Hops ---------------------------------------------------------------------------------------

type Node = { m: number; n: number; w: number; an: number; aw: number; kids: Node[] | null; prior: number };
const TIME: Record<Level, number> = { easy: 150, medium: 550, hard: 1600 };
const RAVE_K = 900;

/** Opening and shape knowledge as a prior (virtual wins out of 10 visits). */
function prior(s: State, i: number): number {
  if (i === PASS) return 0.1;
  const n = s.n,
    r = rowOf(s, i),
    c = colOf(s, i);
  const line = Math.min(r, c, n - 1 - r, n - 1 - c);
  let v = 0.5;
  const early = s.ply < n * 1.5;
  if (line === 0) v -= early ? 0.35 : 0.15;
  else if (line === 1 && early) v -= 0.15;
  else if ((line === 2 || line === 3) && early) v += 0.12;
  // near stones is usually where the game is
  let near = false;
  for (let dr = -2; dr <= 2 && !near; dr++)
    for (let dc = -2; dc <= 2; dc++) {
      const rr = r + dr,
        cc = c + dc;
      if (rr >= 0 && cc >= 0 && rr < n && cc < n && s.b[rr * n + cc]) {
        near = true;
        break;
      }
    }
  if (!near && !early) v -= 0.1;
  // takes, and saving a group in atari
  for (const q of nbrs(n, i)) {
    if (!s.b[q]) continue;
    const g = groupAt(n, s.b, q);
    if (g.libs.length === 1) v += 0.3;
  }
  return Math.max(0.02, Math.min(0.98, v));
}

function expand(s: State, f: Fast, node: Node) {
  const kids: Node[] = [];
  const col = s.turn + 1;
  for (let i = 0; i < s.n * s.n; i++) {
    if (s.b[i]) continue;
    const p = f.cell(i);
    if (!f.legal(p, col) || f.eyeish(p, col)) continue;
    kids.push({ m: i, n: 0, w: 0, an: 0, aw: 0, kids: null, prior: prior(s, i) });
  }
  kids.push({ m: PASS, n: 0, w: 0, an: 0, aw: 0, kids: null, prior: s.passes ? 0.5 : 0.05 });
  node.kids = kids;
}

function score(k: Node, parentN: number): number {
  const pv = 10;
  const q = (k.w + k.prior * pv) / (k.n + pv);
  const aq = k.an ? k.aw / k.an : q;
  const beta = Math.sqrt(RAVE_K / (3 * parentN + RAVE_K));
  return (1 - beta) * q + beta * aq + Math.sqrt(Math.log(parentN + 1) / (k.n + 1)) * 0.12;
}

/** Search from `s` for `ms`; returns the root's children (visits and win rates for the side to move). */
export function search(s: State, ms: number, rand: () => number = Math.random, maxRuns = 1e9): Node[] {
  const f = new Fast(s.n);
  const root: Node = { m: -2, n: 0, w: 0, an: 0, aw: 0, kids: null, prior: 0.5 };
  f.load(s);
  expand(s, f, root);
  const t0 = Date.now();
  let runs = 0;
  const path: { node: Node; side: Side }[] = [];
  const states: State[] = [];
  while (runs < maxRuns && (runs < 30 || Date.now() - t0 < ms)) {
    runs++;
    path.length = 0;
    states.length = 0;
    let node = root;
    let st = s;
    f.load(s);
    // walk down: only the first two plies keep real States (the tree stays shallow and cheap)
    let depth = 0;
    while (node.kids && node.kids.length) {
      let best = node.kids[0],
        bv = -1;
      for (const k of node.kids) {
        const v = score(k, node.n);
        if (v > bv) ((bv = v), (best = k));
      }
      path.push({ node: best, side: st.turn });
      f.move(best.m < 0 ? -1 : f.cell(best.m));
      const nx = depth < 6 ? (best.m === PASS ? { ...st, turn: (1 - st.turn) as Side, passes: st.passes + 1, ko: -1, ply: st.ply + 1 } : quick(st, best.m)) : null;
      depth++;
      node = best;
      if (!nx) break;
      st = nx;
      if (st.passes >= 2) break;
      if (node.n >= 8 && !node.kids && depth < 6) {
        expand(st, f, node);
      }
    }
    if (f.passes < 2) f.playout(rand);
    const blackWins = f.areaLead() > 0;
    // back up results and the AMAF counts of every point a side played in the play-out
    for (const { node: k, side } of path) {
      k.n++;
      const won = (side === BLACK) === blackWins;
      if (won) k.w++;
    }
    root.n++;
    const upd = (nd: Node, side: Side) => {
      if (!nd.kids) return;
      const col = side + 1;
      const won = (side === BLACK) === blackWins;
      for (const k of nd.kids) {
        if (k.m < 0) continue;
        if (f.played[f.cell(k.m)] === col) {
          k.an++;
          if (won) k.aw++;
        }
      }
    };
    upd(root, s.turn);
    let side = s.turn;
    for (const { node: k } of path) {
      side = (1 - side) as Side;
      upd(k, side);
    }
  }
  return root.kids ?? [];
}

/** A cheap child State for the shallow tree (ko and captures right, no history). */
function quick(s: State, i: number): State | null {
  const r = tryPlay(s, i);
  if (!r) return null;
  const cap: [number, number] = [s.cap[0], s.cap[1]];
  cap[s.turn] += r.taken.length;
  let ko = -1;
  if (r.taken.length === 1) {
    const g = groupAt(s.n, r.b, i);
    if (g.stones.length === 1 && g.libs.length === 1) ko = r.taken[0];
  }
  return { ...s, b: r.b, cap, ko, turn: (1 - s.turn) as Side, passes: 0, ply: s.ply + 1 };
}

/** Empty points in regions that touch both colours (after taking the dead stones off): the borders still to settle. */
export function openPoints(s: State, dead: number[]): number[] {
  const b = s.b.slice();
  for (const p of dead) b[p] = 0;
  const seen = new Uint8Array(s.n * s.n);
  const out: number[] = [];
  for (let i = 0; i < s.n * s.n; i++) {
    if (b[i] || seen[i]) continue;
    const region: number[] = [];
    let touch = 0;
    const stack = [i];
    seen[i] = 1;
    while (stack.length) {
      const p = stack.pop() as number;
      region.push(p);
      for (const q of nbrs(s.n, p)) {
        if (b[q]) touch |= b[q];
        else if (!seen[q]) {
          seen[q] = 1;
          stack.push(q);
        }
      }
    }
    if (touch !== 1 && touch !== 2) out.push(...region);
  }
  return out;
}

/**
 * Hops' move (a point or PASS). He passes when the other side has just passed and he is ahead on the count, or when the
 * borders are settled (no empty point touches both colours once the dead stones are off) and nothing can be taken.
 */
export function bestMove(s: State, level: Level, rand: () => number = Math.random, ms = TIME[level], maxRuns = 1e9): number {
  if (s.over) return PASS;
  const me = s.turn;
  const dead = s.ply > s.n * 2 ? deadStones(s, rand) : [];
  if (s.passes > 0) {
    const { score } = count(s, dead);
    if ((me === BLACK ? 1 : -1) * (score[0] - score[1]) > 0) return PASS;
  }
  const open = s.ply > s.n * 2 ? openPoints(s, dead) : [1];
  // settled: only play on if a stone in atari can still be taken (an enemy group the count calls dead stays dead)
  if (!open.length) {
    const takes = legalMoves(s).filter((i) => (tryPlay(s, i)?.taken.length ?? 0) > 0 && !(tryPlay(s, i)?.taken ?? []).every((p) => dead.includes(p)));
    if (!takes.length) return PASS;
  }
  const scale = s.n === 9 ? 1 : s.n === 13 ? 1.25 : 1.5;
  const kids = search(s, ms * (level === "easy" ? 1 : scale), rand, maxRuns);
  const real = kids.filter((k) => k.m !== PASS && k.n > 0);
  if (!real.length) return PASS;
  real.sort((a, b) => b.n - a.n);
  if (level === "easy") {
    // a lot of noise: any of the top handful
    const top = real.slice(0, Math.min(6, real.length));
    return top[(rand() * top.length) | 0].m;
  }
  if (level === "medium" && real.length > 2 && rand() < 0.18) return real[1].m;
  return real[0].m;
}

/** Why Teach me's move is good, in a few words. */
export function why(s: State, m: number): { k: "pass" | "take" | "save" | "atari" | "corner" | "side" | "big" | "shape"; n: number } {
  if (m === PASS) return { k: "pass", n: 0 };
  const r = tryPlay(s, m);
  if (r && r.taken.length) return { k: "take", n: r.taken.length };
  const me = stoneOf(s.turn);
  for (const q of nbrs(s.n, m)) {
    if (s.b[q] === me && groupAt(s.n, s.b, q).libs.length === 1) return { k: "save", n: groupAt(s.n, s.b, q).stones.length };
  }
  if (r) {
    for (const q of nbrs(s.n, m)) {
      if (r.b[q] && r.b[q] !== me && groupAt(s.n, r.b, q).libs.length === 1) return { k: "atari", n: groupAt(s.n, r.b, q).stones.length };
    }
  }
  const n = s.n,
    row = rowOf(s, m),
    col = colOf(s, m);
  const line = Math.min(row, col, n - 1 - row, n - 1 - col);
  const corner = (row < n / 3 || row >= (2 * n) / 3) && (col < n / 3 || col >= (2 * n) / 3);
  if (s.ply < n && corner && (line === 2 || line === 3)) return { k: "corner", n: 0 };
  if (s.ply < n * 2 && (line === 2 || line === 3)) return { k: "side", n: 0 };
  return { k: s.ply < n * n * 0.4 ? "big" : "shape", n: 0 };
}
