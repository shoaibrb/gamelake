/**
 * Hops' caddie brain for the Lake Course: Teach me, the par checker and (later) the bots. It tries many
 * putts with the real physics, keeps the ones that still work when the aim or power is a little off, and
 * picks the one that leaves the fewest strokes.
 */
import { ANG, BALL_R, POW, dirDeg, inChasm, inGravel, inSand, nearest, nearestAt, roll, topAt, type Hole, type Roll, type Shot } from "./engine";

const CELL = 0.25;

export type Field = { x0: number; y0: number; w: number; h: number; d: Float64Array; zc?: Float64Array | null };

/** Walking distance from every spot of the hole to the cup, round rails and ponds; logs (tubes) are shortcuts. */
export function distField(h: Hole): Field {
  const x0 = h.minX - CELL;
  const y0 = h.minY - CELL;
  const w = Math.ceil((h.maxX - h.minX) / CELL) + 3;
  const ht = Math.ceil((h.maxY - h.minY) / CELL) + 3;
  const n = w * ht;
  const ok = new Uint8Array(n);
  const cost = new Float64Array(n).fill(1);
  // levels: the height of each spot (the top surface), so cliffs block the walk and drops only lead down
  const zc = h.lz ? new Float64Array(n) : null;
  for (let r = 0; r < ht; r++)
    for (let c = 0; c < w; c++) {
      const x = x0 + (c + 0.5) * CELL;
      const y = y0 + (r + 0.5) * CELL;
      let lz: number | undefined;
      if (zc) {
        lz = topAt(h, x, y);
        if (lz === -Infinity) continue;
        zc[r * w + c] = lz;
        if (nearestAt(h, x, y, lz).d > -BALL_R && !nearDrop(h, x, y)) continue;
      } else if (nearest(h, x, y).d > -BALL_R) continue;
      if ((h.ponds ?? []).some((p) => (x - p.x) ** 2 + (y - p.y) ** 2 < (p.r + BALL_R) ** 2)) continue;
      if (inChasm(h, x, y, BALL_R, lz)) continue;
      if ((h.rocks ?? []).some((p) => (x - p.x) ** 2 + (y - p.y) ** 2 < (p.r + BALL_R) ** 2)) continue;
      if (
        (h.blocks ?? []).some((bk) => {
          const [ux, uy] = dirDeg(bk.deg ?? 0);
          const lu = (x - bk.x) * ux + (y - bk.y) * uy;
          const ln = -(x - bk.x) * uy + (y - bk.y) * ux;
          return Math.abs(lu) < bk.hx + BALL_R && Math.abs(ln) < bk.hy + BALL_R;
        })
      )
        continue;
      ok[r * w + c] = 1;
      if (inSand(h, x, y, lz)) cost[r * w + c] = 2.5;
      else if (inGravel(h, x, y, lz)) cost[r * w + c] = 1.8;
    }
  const idx = (x: number, y: number) => {
    const c = Math.floor((x - x0) / CELL);
    const r = Math.floor((y - y0) / CELL);
    return c >= 0 && r >= 0 && c < w && r < ht ? r * w + c : -1;
  };
  const d = new Float64Array(n).fill(Infinity);
  const done = new Uint8Array(n);
  // a simple binary heap
  const heap: number[] = [];
  const push = (i: number) => {
    heap.push(i);
    let k = heap.length - 1;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (d[heap[p]] <= d[heap[k]]) break;
      [heap[p], heap[k]] = [heap[k], heap[p]];
      k = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      let k = 0;
      for (;;) {
        const l = k * 2 + 1;
        const r = l + 1;
        let m = k;
        if (l < heap.length && d[heap[l]] < d[heap[m]]) m = l;
        if (r < heap.length && d[heap[r]] < d[heap[m]]) m = r;
        if (m === k) break;
        [heap[m], heap[k]] = [heap[k], heap[m]];
        k = m;
      }
    }
    return top;
  };
  const start = idx(h.cup.x, h.cup.y);
  d[start] = 0;
  push(start);
  // tube exits lead back to their mouths (searching from the cup, so the edge runs exit -> mouth)
  const tubeFrom = new Map<number, number>();
  for (const t of h.tubesC) {
    const a = idx(t.a.x, t.a.y);
    const b = idx(t.b.x, t.b.y);
    if (a >= 0 && b >= 0) tubeFrom.set(b, a);
  }
  // a jump carries the ball about 6 units past its lip: the landing leads back to the foot of the ramp
  for (const j of h.jumps ?? []) {
    const [ux, uy] = dirDeg(j.deg);
    const a = idx(j.x - ux * j.hx, j.y - uy * j.hx);
    const b = idx(j.x + ux * (j.hx + 6), j.y + uy * (j.hx + 6));
    if (a >= 0 && b >= 0 && ok[b]) tubeFrom.set(b, a);
  }
  while (heap.length) {
    const i = pop();
    if (done[i]) continue;
    done[i] = 1;
    const c = i % w;
    const r = Math.floor(i / w);
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const cc = c + dc;
        const rr = r + dr;
        if (cc < 0 || rr < 0 || cc >= w || rr >= ht) continue;
        const j = rr * w + cc;
        if (!ok[j]) continue;
        if (dr && dc && (!ok[r * w + cc] || !ok[rr * w + c])) continue;
        if (zc) {
          // the ball goes from j to i: on the level (or up and down a ramp), or down off a drop
          const dz = zc[j] - zc[i];
          if (Math.abs(dz) > 0.1 && !(dz > 0 && nearDrop(h, x0 + (c + cc + 1) * 0.5 * CELL, y0 + (r + rr + 1) * 0.5 * CELL))) continue;
        }
        const nd = d[i] + (dr && dc ? 1.414 : 1) * CELL * cost[j];
        if (nd < d[j]) {
          d[j] = nd;
          push(j);
        }
      }
    const tm = tubeFrom.get(i);
    if (tm !== undefined && d[i] + 1 < d[tm]) {
      d[tm] = d[i] + 1;
      push(tm);
    }
  }
  return { x0, y0, w, h: ht, d, zc };
}

function nearDrop(h: Hole, x: number, y: number) {
  for (const d of h.drops ?? []) {
    const ex = d.b.x - d.a.x;
    const ey = d.b.y - d.a.y;
    const l2 = ex * ex + ey * ey || 1;
    let t = ((x - d.a.x) * ex + (y - d.a.y) * ey) / l2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    if ((d.a.x + ex * t - x) ** 2 + (d.a.y + ey * t - y) ** 2 < 0.6 * 0.6) return true;
  }
  return false;
}

export function walkAt(f: Field, x: number, y: number, z?: number): number {
  const c = Math.floor((x - f.x0) / CELL);
  const r = Math.floor((y - f.y0) / CELL);
  if (c < 0 || r < 0 || c >= f.w || r >= f.h) return Infinity;
  // levels: a ball resting at the very edge of a step can fall in a cell of the level below; read its own level
  if (f.zc && z !== undefined && Number.isFinite(z) && Math.abs(f.zc[r * f.w + c] - z) > 0.3) {
    let v = Infinity;
    for (let dr = -2; dr <= 2; dr++)
      for (let dc = -2; dc <= 2; dc++) {
        const cc = c + dc;
        const rr = r + dr;
        if (cc >= 0 && rr >= 0 && cc < f.w && rr < f.h && Math.abs(f.zc[rr * f.w + cc] - z) <= 0.3) v = Math.min(v, f.d[rr * f.w + cc] + 0.3);
      }
    if (Number.isFinite(v)) return v;
  }
  let v = f.d[r * f.w + c];
  if (!Number.isFinite(v))
    // the ball rests against a rail: use the best neighbour
    for (let dr = -2; dr <= 2; dr++)
      for (let dc = -2; dc <= 2; dc++) {
        const cc = c + dc;
        const rr = r + dr;
        if (cc >= 0 && rr >= 0 && cc < f.w && rr < f.h && !(f.zc && z !== undefined && Number.isFinite(z) && Math.abs(f.zc[rr * f.w + cc] - z) > 0.3)) v = Math.min(v, f.d[rr * f.w + cc] + 0.3);
      }
  return v;
}

/** Strokes Hops expects from a resting spot: 1 for a short putt, more the further the walk to the cup. */
export function strokesFrom(h: Hole, f: Field, x: number, y: number): number {
  const walk = walkAt(f, x, y, h.lz ? topAt(h, x, y) : undefined);
  if (!Number.isFinite(walk)) return 6;
  // (past 45 a long way still counts a little more than a short one, so a maze's far end isn't all the same)
  return 1 + Math.min(5, walk / 9) + Math.max(0, walk - 45) / 40 + (inSand(h, x, y) ? 0.4 : 0) + (walk > 1.2 ? 0.35 : 0);
}

export type Candidate = Shot & { value: number; cupRate: number; waterRate: number; roll: Roll };

export type SearchOpts = { angles: number; powers: number; jitter: number; tries: number };
export const TEACH: SearchOpts = { angles: 144, powers: 14, jitter: 7, tries: 3 };

/** Expected strokes still to play after this shot (lower is better), from rolls with the aim and power nudged. */
function value(h: Hole, f: Field, x: number, y: number, a: number, p: number, t: number, o: SearchOpts) {
  let sum = 0;
  let cup = 0;
  let water = 0;
  const pj = Math.round(o.jitter * 3.6);
  const offs = o.tries === 1 ? [[0, 0, 0]] : [[0, 0, 0], [-o.jitter, -pj, 37], [o.jitter, pj, 83], [0, pj * 2, 120], [0, -pj * 2, 160], [-o.jitter * 2, 0, 200], [o.jitter * 2, 0, 240]].slice(0, o.tries);
  for (const [da, dp, dt] of offs) {
    const s: Shot = { a: (a + da + ANG) % ANG, p: Math.max(1, Math.min(POW, p + dp)), t: t + dt };
    const r = roll(h, x, y, s, false, true);
    if (r.result === "cup") cup++;
    else if (r.result === "water") {
      water++;
      sum += 1 + strokesFrom(h, f, x, y);
    } else
      // a putt that goes nowhere leaves the same awkward spot (a ball pinned against a kerb beside a gap would
      // otherwise tap forever rather than risk the gap)
      sum += strokesFrom(h, f, r.x, r.y) + ((r.x - x) ** 2 + (r.y - y) ** 2 < 0.16 ? 0.6 : 0);
  }
  return { v: sum / offs.length, cup: cup / offs.length, water: water / offs.length };
}

/** The best putt from (x, y) struck at tick t. */
export function bestShot(h: Hole, f: Field, x: number, y: number, t: number, o: SearchOpts = TEACH): Candidate {
  let best: { a: number; p: number; v: number; cup: number; water: number } | null = null;
  const consider = (a: number, p: number) => {
    const r = value(h, f, x, y, a, p, t, o);
    if (!best || r.v < best.v || (r.v === best.v && p < best.p)) best = { a, p, v: r.v, cup: r.cup, water: r.water };
  };
  for (let i = 0; i < o.angles; i++) {
    const a = Math.round((i * ANG) / o.angles);
    for (let j = 1; j <= o.powers; j++) consider(a, Math.round((j * POW) / o.powers));
  }
  // refine round the best
  const b0 = best!;
  const sa = Math.round(ANG / o.angles / 2);
  const sp = Math.round(POW / o.powers / 2);
  for (let da = -sa; da <= sa; da += Math.max(1, Math.round(sa / 3)))
    for (let dp = -sp; dp <= sp; dp += Math.max(1, Math.round(sp / 3))) consider((b0.a + da + ANG) % ANG, Math.max(1, Math.min(POW, b0.p + dp)));
  const bb = best! as { a: number; p: number; v: number; cup: number; water: number };
  const shot: Shot = { a: bb.a, p: bb.p, t };
  return { ...shot, value: bb.v, cupRate: bb.cup, waterRate: bb.water, roll: roll(h, x, y, shot, true, true) };
}
