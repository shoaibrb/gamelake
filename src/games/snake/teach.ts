/**
 * "Teach me" for Snake: a gentle coach rather than a move picker. Each step Hops looks at the three ways the
 * head can go, keeps the ones that don't box the snake in, and points at the safest way towards the food,
 * naming the idea behind it.
 */
export type P = { x: number; y: number };
export type DirName = "up" | "down" | "left" | "right";

export const DV: Record<DirName, P> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
const NAMES: DirName[] = ["up", "right", "down", "left"];

export type CoachKind =
  | "food" // the way to the food is clear
  | "tail" // go round your tail: the space behind it opens up
  | "corner" // the obvious way leads into a pocket too small for the snake
  | "longWay" // the food is behind the body: take the long way round
  | "wrap" // (no walls) slip through the edge and come out the other side
  | "wall" // (Hard) the walls are solid: turn before you reach one
  | "edges" // a long snake: sweep along the edges, keep the middle open
  | "stuck"; // nothing is safe: take the roomiest way

export type Coach = {
  dir: DirName;
  kind: CoachKind;
  /** The cells of the planned way to the food (first few), for the dotted guide. */
  path: P[];
  /** The food Hops is heading for. */
  target: P | null;
  /** The direction that looked tempting but traps the snake (kind "corner"). */
  avoid?: DirName;
};

type Ctx = { n: number; walls: boolean };

const key = (p: P) => p.y * 64 + p.x;

function stepCell(p: P, d: P, c: Ctx): P | null {
  let x = p.x + d.x;
  let y = p.y + d.y;
  if (c.walls) {
    if (x < 0 || y < 0 || x >= c.n || y >= c.n) return null;
  } else {
    x = (x + c.n) % c.n;
    y = (y + c.n) % c.n;
  }
  return { x, y };
}

/** Cells the snake fills after moving its head to `head` (the tail moves on unless it is growing). */
function moved(snake: P[], head: P, growing: boolean): P[] {
  const body = [head, ...snake];
  if (!growing) body.pop();
  return body;
}

/** Breadth-first search from `from` over free cells; the snake's last cell (its tail) counts as free. */
function bfs(from: P, body: P[], c: Ctx) {
  const blocked = new Set(body.slice(0, -1).map(key));
  const prev = new Map<number, number>([[key(from), -1]]);
  const dist = new Map<number, number>([[key(from), 0]]);
  const q: P[] = [from];
  while (q.length) {
    const p = q.shift()!;
    for (const nm of NAMES) {
      const nx = stepCell(p, DV[nm], c);
      if (!nx) continue;
      const k = key(nx);
      if (dist.has(k) || blocked.has(k)) continue;
      dist.set(k, dist.get(key(p))! + 1);
      prev.set(k, key(p));
      q.push(nx);
    }
  }
  return { dist, prev };
}

function pathTo(prev: Map<number, number>, to: P, from: P): P[] {
  const out: P[] = [];
  let k = key(to);
  while (k !== key(from) && k !== -1 && prev.has(k)) {
    out.unshift({ x: k % 64, y: Math.floor(k / 64) });
    k = prev.get(k)!;
  }
  return out;
}

/** Distance on the board ignoring the body (with wrap-around when there are no walls). */
function plain(a: P, b: P, c: Ctx): number {
  const dx = Math.abs(a.x - b.x);
  const dy = Math.abs(a.y - b.y);
  return c.walls ? dx + dy : Math.min(dx, c.n - dx) + Math.min(dy, c.n - dy);
}

/** The way a beginner would steer: straight at the food. */
function greedy(head: P, food: P, opts: DirName[], c: Ctx): DirName | null {
  let best: DirName | null = null;
  let bd = Infinity;
  for (const d of opts) {
    const nx = stepCell(head, DV[d], c);
    if (!nx) continue;
    const dd = plain(nx, food, c);
    if (dd < bd) {
      bd = dd;
      best = d;
    }
  }
  return best;
}

/**
 * Hops' advice for the next step. `dir` is where the snake is heading (it can't reverse), `grow` how many
 * cells it still has to grow, `food` the food on the board.
 */
export function coach(snake: P[], dir: P, grow: number, food: P[], n: number, walls: boolean): Coach | null {
  const c: Ctx = { n, walls };
  const head = snake[0];
  const len = snake.length + grow;
  const growing = grow > 0;
  const opts = NAMES.filter((nm) => !(DV[nm].x === -dir.x && DV[nm].y === -dir.y));
  type Opt = { d: DirName; head: P; body: P[]; room: number; tailOk: boolean; food: number; target: P | null; path: P[] };
  const live: Opt[] = [];
  for (const d of opts) {
    const nh = stepCell(head, DV[d], c);
    if (!nh) continue;
    const bodyNow = growing ? snake : snake.slice(0, -1);
    if (bodyNow.some((p) => p.x === nh.x && p.y === nh.y)) continue;
    const eats = food.some((f) => f.x === nh.x && f.y === nh.y);
    const body = moved(snake, nh, growing || eats);
    const { dist, prev } = bfs(nh, body, c);
    const tail = body[body.length - 1];
    let fd = Infinity;
    let target: P | null = null;
    for (const f of food) {
      const dd = f.x === nh.x && f.y === nh.y ? 0 : (dist.get(key(f)) ?? Infinity);
      if (dd < fd) {
        fd = dd;
        target = f;
      }
    }
    live.push({
      d,
      head: nh,
      body,
      room: dist.size,
      tailOk: dist.has(key(tail)) || body.length < 3,
      food: fd,
      target,
      path: target && fd > 0 ? [nh, ...pathTo(prev, target, nh)] : [nh],
    });
  }
  if (!live.length) return null;
  const safe = (o: Opt) => o.tailOk || o.room >= len + 2;
  const ok = live.filter(safe);
  const pool = ok.length ? ok : live;
  // closest food first; on a tie, keep the way with more room
  pool.sort((a, b) => a.food - b.food || b.room - a.room);
  const pick = ok.length ? pool[0] : [...live].sort((a, b) => b.room - a.room)[0];
  const target = pick.target ?? food[0] ?? null;
  const base = { dir: pick.d, path: pick.path.slice(0, 7), target };
  if (!ok.length) return { ...base, kind: "stuck" };

  const nearest = food.length ? [...food].sort((a, b) => plain(head, a, c) - plain(head, b, c))[0] : null;
  const lure = nearest ? greedy(head, nearest, opts, c) : null;
  const lureOpt = live.find((o) => o.d === lure);
  // the straight-at-it way boxes the snake in
  if (lure && lure !== pick.d && lureOpt && !safe(lureOpt)) return { ...base, kind: "corner", avoid: lure };
  // Hard: about to run into a wall
  if (walls) {
    const ahead = { x: head.x + dir.x, y: head.y + dir.y };
    const nm = NAMES.find((k) => DV[k].x === dir.x && DV[k].y === dir.y);
    if ((ahead.x < 0 || ahead.y < 0 || ahead.x >= n || ahead.y >= n) && nm !== pick.d) return { ...base, kind: "wall" };
  }
  if (target && Number.isFinite(pick.food)) {
    const direct = plain(head, target, c);
    if (pick.food + 1 >= direct + 4) return { ...base, kind: "longWay" };
  }
  // food unreachable for now (sealed off by the body): follow the tail until it opens up
  if (!Number.isFinite(pick.food)) return { ...base, kind: "tail" };
  if (lure && lure !== pick.d && lureOpt && !lureOpt.tailOk) return { ...base, kind: "tail" };
  if (!walls && pick.path.some((p, i) => i > 0 && plain(p, pick.path[i - 1], c) === 1 && Math.abs(p.x - pick.path[i - 1].x) + Math.abs(p.y - pick.path[i - 1].y) > 1))
    return { ...base, kind: "wrap" };
  if (!walls && Math.abs(pick.head.x - head.x) + Math.abs(pick.head.y - head.y) > 1) return { ...base, kind: "wrap" };
  if (len >= 16) {
    const onEdge = (p: P) => p.x === 0 || p.y === 0 || p.x === n - 1 || p.y === n - 1;
    if (onEdge(head) && onEdge(pick.head)) return { ...base, kind: "edges" };
  }
  return { ...base, kind: "food" };
}
