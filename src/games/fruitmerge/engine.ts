// Fruit Merge: drop fruit into a crate; two of the same touch and become the next fruit up.
// Plain circle physics in crate units (width 100), fixed 120 Hz steps, a few solver passes.

export const KINDS = ["cherry", "strawberry", "grape", "lemon", "orange", "apple", "pear", "peach", "pineapple", "melon", "watermelon"] as const;
export type Kind = (typeof KINDS)[number];
/** Radius per kind (crate width 100). */
export const RADIUS = [3.6, 4.8, 6.2, 7.0, 8.8, 10.6, 12.2, 13.8, 16.0, 18.4, 21.5];
/** Points for making each kind (1, 3, 6, 10 …: the triangle numbers). */
export const POINTS = RADIUS.map((_, i) => ((i + 1) * (i + 2)) / 2);
export const W = 100, H = 132;
/** Fruit resting above this line for LOSE_S ends the game. */
export const TOP = 22;
export const LOSE_S = 2;
const G = 260, DT = 1 / 120, PASSES = 6, BOUNCE = 0.12, FRICTION = 0.985, ROLL = 0.995, MU = 0.4;
/** The four smallest can come next. */
export const DROPS = 5;

export type Fruit = { id: number; k: number; x: number; y: number; vx: number; vy: number; a: number; va: number; born: number; over: number };
export type Pop = { k: number; x: number; y: number; t: number };
export type Game = {
  fruits: Fruit[];
  next: number;
  after: number;
  score: number;
  best: number;
  t: number;
  over: boolean;
  merges: number;
  biggest: number;
  pops: Pop[];
  seed: number;
  nid: number;
  /** last time a fruit was dropped (a short wait between drops) */
  dropT: number;
  danger: number;
};

function rand(g: Game) {
  g.seed = (g.seed + 0x6d2b79f5) >>> 0;
  let t = g.seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
// small ones more often
const pick = (g: Game) => Math.min(DROPS - 1, Math.floor(rand(g) ** 1.4 * DROPS));

export function newGame(seed = (Math.random() * 2 ** 32) >>> 0, best = 0): Game {
  const g: Game = { fruits: [], next: 0, after: 0, score: 0, best, t: 0, over: false, merges: 0, biggest: 0, pops: [], seed, nid: 1, dropT: -1, danger: 0 };
  g.next = pick(g);
  g.after = pick(g);
  return g;
}

export const DROP_GAP = 0.45;
export const canDrop = (g: Game) => !g.over && g.t - g.dropT >= DROP_GAP;
/** Where a fruit may be dropped (its centre stays inside the crate). */
export const clampX = (k: number, x: number) => Math.max(RADIUS[k], Math.min(W - RADIUS[k], x));

export function drop(g: Game, x: number): boolean {
  if (!canDrop(g)) return false;
  const k = g.next;
  g.fruits.push({ id: g.nid++, k, x: clampX(k, x), y: TOP - RADIUS[k] - 4, vx: 0, vy: 30, a: 0, va: 0, born: g.t, over: 0 });
  g.next = g.after;
  g.after = pick(g);
  g.dropT = g.t;
  return true;
}

export type Events = { merged: { k: number; x: number; y: number }[]; thud: number };

export function step(g: Game, secs: number): Events {
  const ev: Events = { merged: [], thud: 0 };
  let left = Math.min(secs, 0.1);
  while (left > 1e-9 && !g.over) {
    const dt = Math.min(DT, left);
    left -= dt;
    tick(g, dt, ev);
  }
  return ev;
}

function tick(g: Game, dt: number, ev: Events) {
  g.t += dt;
  const fs = g.fruits;
  for (const f of fs) {
    f.vy += G * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.a += f.va * dt;
    f.va *= ROLL;
  }
  const dead = new Set<number>();
  const born: Fruit[] = [];
  for (let pass = 0; pass < PASSES; pass++) {
    for (let i = 0; i < fs.length; i++) {
      const a = fs[i];
      if (dead.has(a.id)) continue;
      // walls and floor
      const r = RADIUS[a.k];
      if (a.x < r) { a.x = r; if (a.vx < 0) a.vx *= -BOUNCE; }
      if (a.x > W - r) { a.x = W - r; if (a.vx > 0) a.vx *= -BOUNCE; }
      if (a.y > H - r) {
        a.y = H - r;
        if (a.vy > 40 && pass === 0) ev.thud = Math.max(ev.thud, a.vy);
        if (a.vy > 0) a.vy *= -BOUNCE;
        a.vx *= FRICTION;
        a.va = a.vx / r;
      }
      for (let j = i + 1; j < fs.length; j++) {
        const b = fs[j];
        if (dead.has(b.id)) continue;
        const dx = b.x - a.x, dy = b.y - a.y, rr = RADIUS[a.k] + RADIUS[b.k];
        const d2 = dx * dx + dy * dy;
        if (d2 >= rr * rr || d2 === 0) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
        if (a.k === b.k && !dead.has(a.id) && !dead.has(b.id)) {
          // merge into the next fruit up, between the two
          dead.add(a.id);
          dead.add(b.id);
          const k = a.k + 1;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          g.score += POINTS[Math.min(k, KINDS.length - 1)];
          g.merges++;
          g.pops.push({ k: a.k, x: mx, y: my, t: g.t });
          if (k < KINDS.length) {
            born.push({ id: g.nid++, k, x: clampX(k, mx), y: my, vx: (a.vx + b.vx) / 2, vy: Math.min(0, (a.vy + b.vy) / 2) - 25, a: 0, va: 0, born: g.t, over: 0 });
            g.biggest = Math.max(g.biggest, k);
          }
          ev.merged.push({ k, x: mx, y: my });
          continue;
        }
        // push apart by mass (area), then a small bounce
        const ma = RADIUS[a.k] ** 2, mb = RADIUS[b.k] ** 2, pen = rr - d;
        a.x -= nx * pen * (mb / (ma + mb));
        a.y -= ny * pen * (mb / (ma + mb));
        b.x += nx * pen * (ma / (ma + mb));
        b.y += ny * pen * (ma / (ma + mb));
        const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (rv < 0) {
          const jn = (-(1 + BOUNCE) * rv) / (1 / ma + 1 / mb);
          a.vx -= (jn / ma) * nx; a.vy -= (jn / ma) * ny;
          b.vx += (jn / mb) * nx; b.vy += (jn / mb) * ny;
          // Friction at the contact point (fruits are discs, I = m r² / 2), capped by MU × the push.
          // It only ever takes slip away, so spin comes from real rolling and dies out once the
          // pile settles. (The old rule added spin on every contact and never removed it, so
          // resting fruit spun up to ~90 turns a second.)
          const ra = RADIUS[a.k], rb = RADIUS[b.k], tx = -ny, ty = nx;
          const vt = (b.vx - a.vx) * tx + (b.vy - a.vy) * ty - b.va * rb - a.va * ra;
          const lim = MU * jn;
          const jt = Math.max(-lim, Math.min(lim, -vt / (3 * (1 / ma + 1 / mb))));
          a.vx -= (jt / ma) * tx; a.vy -= (jt / ma) * ty;
          b.vx += (jt / mb) * tx; b.vy += (jt / mb) * ty;
          a.va -= (2 * jt) / (ma * ra);
          b.va -= (2 * jt) / (mb * rb);
        }
      }
    }
  }
  if (dead.size) g.fruits = fs.filter((f) => !dead.has(f.id)).concat(born);
  for (const f of g.fruits) { f.vx *= 0.999; }
  g.pops = g.pops.filter((p) => g.t - p.t < 0.6);
  // a fruit settled above the line for LOSE_S (not one still falling in)
  let worst = 0;
  for (const f of g.fruits) {
    const above = f.y - RADIUS[f.k] < TOP && g.t - f.born > 1 && Math.abs(f.vy) < 25;
    f.over = above ? f.over + dt : 0;
    worst = Math.max(worst, f.over);
  }
  g.danger = Math.min(1, worst / LOSE_S);
  if (worst >= LOSE_S) {
    g.over = true;
    g.best = Math.max(g.best, g.score);
  }
}

/** Teach me: the drop spot that merges soonest (a same fruit you can reach), else the lowest gap. */
export function teach(g: Game): { x: number; why: "merge" | "low" | "side" } {
  const k = g.next, r = RADIUS[k];
  let best: { x: number; score: number; why: "merge" | "low" | "side" } | null = null;
  for (let x = r; x <= W - r; x += 1) {
    // first fruit hit when dropping straight down at x
    let hit: Fruit | null = null, hy = H - r;
    for (const f of g.fruits) {
      const dx = Math.abs(f.x - x), rr = RADIUS[f.k] + r;
      if (dx >= rr) continue;
      const y = f.y - Math.sqrt(rr * rr - dx * dx);
      if (y < hy) { hy = y; hit = f; }
    }
    let score = hy; // lower is better (bigger y)
    let why: "merge" | "low" | "side" = "low";
    if (hit && hit.k === k) { score += 200 - Math.abs(hit.x - x); why = "merge"; }
    if (hit && hit.k < k) score -= 15; // burying a smaller fruit
    if (hy - r < TOP + 6) score -= 300;
    if (x < r + 2 || x > W - r - 2) { score += 4; if (why === "low") why = "side"; }
    if (!best || score > best.score) best = { x, score, why };
  }
  return best ?? { x: W / 2, why: "low" };
}
