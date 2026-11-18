// Tangram: seven pieces cut from a square of side 2√2 (units: the square piece has side 1, area 8 in all).
// A puzzle is a silhouette made from one placement of the seven pieces; any placement that
// fills it counts (checked by sampling, so puzzles with several solutions just work).

export type Pt = [number, number];
export type PieceId = "bigA" | "bigB" | "mid" | "smA" | "smB" | "sq" | "par";
export const PIECES: PieceId[] = ["bigA", "bigB", "mid", "smA", "smB", "sq", "par"];
const H = Math.SQRT1_2;
/** Base shapes, counter-clockwise, first vertex at the origin. */
export const SHAPE: Record<PieceId, Pt[]> = {
  bigA: [[0, 0], [2, 0], [0, 2]],
  bigB: [[0, 0], [2, 0], [0, 2]],
  mid: [[0, 0], [2 * H, 0], [0, 2 * H]],
  smA: [[0, 0], [1, 0], [0, 1]],
  smB: [[0, 0], [1, 0], [0, 1]],
  sq: [[0, 0], [1, 0], [1, 1], [0, 1]],
  par: [[0, 0], [1, 0], [2, 1], [1, 1]],
};
/** rot = eighths of a turn, flip mirrors the parallelogram (the others look the same mirrored). */
export type Place = { id: PieceId; rot: number; flip: boolean; x: number; y: number };

export function poly(p: Place): Pt[] {
  const a = (p.rot * Math.PI) / 4, ca = Math.cos(a), sa = Math.sin(a);
  let pts = SHAPE[p.id];
  if (p.flip) pts = pts.map(([x, y]) => [-x, y] as Pt).reverse();
  return pts.map(([x, y]) => [x * ca - y * sa + p.x, x * sa + y * ca + p.y] as Pt);
}

export function area(pts: Pt[]) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    s += x1 * y2 - x2 * y1;
  }
  return s / 2;
}

/** Convex polygons overlap by more than a sliver (separating axis test with a margin). */
export function overlaps(a: Pt[], b: Pt[], eps = 1e-3): boolean {
  for (const P of [a, b]) {
    for (let i = 0; i < P.length; i++) {
      const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
      const nx = y2 - y1, ny = x1 - x2;
      const l = Math.hypot(nx, ny);
      let amin = Infinity, amax = -Infinity, bmin = Infinity, bmax = -Infinity;
      for (const [x, y] of a) { const d = (x * nx + y * ny) / l; amin = Math.min(amin, d); amax = Math.max(amax, d); }
      for (const [x, y] of b) { const d = (x * nx + y * ny) / l; bmin = Math.min(bmin, d); bmax = Math.max(bmax, d); }
      if (amax <= bmin + eps || bmax <= amin + eps) return false;
    }
  }
  return true;
}

export function inside(pts: Pt[], x: number, y: number) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export type Puzzle = { name: string; places: Place[] };

export function bbox(polys: Pt[][]) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of polys) for (const [x, y] of p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

/**
 * How well the pieces fill the silhouette: share of sample points inside the silhouette that are
 * covered, and how many sample points pieces put outside it. Solved when filled ≥ 0.985 and spill ≤ 0.015.
 */
export function fit(target: Pt[][], pieces: Pt[][], step = 0.05) {
  const b = bbox(target);
  const pb = pieces.length ? bbox(pieces) : b;
  const x0 = Math.min(b.x0, pb.x0), y0 = Math.min(b.y0, pb.y0), x1 = Math.max(b.x1, pb.x1), y1 = Math.max(b.y1, pb.y1);
  let tin = 0, covered = 0, spill = 0;
  for (let y = y0 + step / 2; y < y1; y += step)
    for (let x = x0 + step / 2; x < x1; x += step) {
      const t = target.some((p) => inside(p, x, y));
      const c = pieces.some((p) => inside(p, x, y));
      if (t) { tin++; if (c) covered++; } else if (c) spill++;
    }
  return { filled: tin ? covered / tin : 0, spill: tin ? spill / tin : 1 };
}
export const isSolved = (f: { filled: number; spill: number }) => f.filled >= 0.985 && f.spill <= 0.015;

/** Snap a dragged piece: the nearest pair of (its vertex, any anchor) within `r` moves it onto the anchor. */
export function snap(p: Place, anchors: Pt[], r: number): Place {
  let best: [number, number, number] | null = null;
  for (const [vx, vy] of poly(p))
    for (const [ax, ay] of anchors) {
      const d = Math.hypot(ax - vx, ay - vy);
      if (d < r && (!best || d < best[0])) best = [d, ax - vx, ay - vy];
    }
  return best ? { ...p, x: p.x + best[1], y: p.y + best[2] } : p;
}

// --- generator (run offline to make puzzles.json) -------------------------------------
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

function sharesEdge(a: Pt[], b: Pt[]) {
  // two edges lying on one line and overlapping for at least 0.3
  for (let i = 0; i < a.length; i++) {
    const p1 = a[i], p2 = a[(i + 1) % a.length];
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L;
    for (let j = 0; j < b.length; j++) {
      const q1 = b[j], q2 = b[(j + 1) % b.length];
      const off1 = (q1[0] - p1[0]) * -uy + (q1[1] - p1[1]) * ux;
      const off2 = (q2[0] - p1[0]) * -uy + (q2[1] - p1[1]) * ux;
      if (Math.abs(off1) > 1e-6 || Math.abs(off2) > 1e-6) continue;
      const t1 = (q1[0] - p1[0]) * ux + (q1[1] - p1[1]) * uy, t2 = (q2[0] - p1[0]) * ux + (q2[1] - p1[1]) * uy;
      const lo = Math.max(0, Math.min(t1, t2)), hi = Math.min(L, Math.max(t1, t2));
      if (hi - lo > 0.3) return true;
    }
  }
  return false;
}

const mirror = (p: Place): Place => {
  // the same piece mirrored in the line x = 0 (a triangle mirrored is the same triangle turned)
  const pts = poly(p).map(([x, y]) => [-x, y] as Pt);
  for (let rot = 0; rot < 8; rot++)
    for (const flip of p.id === "par" ? [false, true] : [false]) {
      const q = poly({ ...p, rot, flip, x: 0, y: 0 });
      // match vertex sets up to translation
      const dx = pts[0][0] - q[0][0], dy = pts[0][1] - q[0][1];
      for (let k = 0; k < q.length; k++) {
        const ddx = pts[0][0] - q[k][0], ddy = pts[0][1] - q[k][1];
        const moved = q.map(([x, y]) => [x + ddx, y + ddy]);
        if (pts.every(([x, y]) => moved.some(([u, v]) => Math.abs(u - x) < 1e-6 && Math.abs(v - y) < 1e-6)))
          return { ...p, rot, flip, x: ddx, y: ddy };
      }
      void dx; void dy;
    }
  return p;
};

/** A mirror-symmetric silhouette (the pairs mirrored round x = 0, the rest centred on it); null if it didn't fit. */
export function generateSym(rnd: () => number): Place[] | null {
  const placed: Place[] = [];
  const free = (pp: Pt[]) => !placed.some((q) => overlaps(poly(q), pp));
  const touches = (pp: Pt[]) => placed.some((q) => sharesEdge(pp, poly(q)) || sharesEdge(poly(q), pp));
  // a centre piece first: the square (turned 0 or 45°) or the middle triangle, sitting on the axis
  const singles: PieceId[] = rnd() < 0.5 ? ["sq", "mid"] : ["mid", "sq"];
  const centred = (id: PieceId, rot: number, y: number): Place => {
    const b = bbox([poly({ id, rot, flip: false, x: 0, y: 0 })]);
    return { id, rot, flip: false, x: -(b.x0 + b.x1) / 2, y: y - b.y0 };
  };
  const symRots: Record<string, number[]> = { sq: [0, 1], mid: [1, 5] };
  placed.push(centred(singles[0], symRots[singles[0]][Math.floor(rnd() * 2)], 0));
  // pairs and the other single, joined anywhere on the right half (x ≥ 0) and mirrored
  const todo: (PieceId | [PieceId, PieceId])[] = [["bigA", "bigB"], ["smA", "smB"], singles[1], "par"];
  todo.sort(() => rnd() - 0.5);
  for (const item of todo) {
    let ok = false;
    for (let t = 0; t < 200 && !ok; t++) {
      const verts = placed.flatMap(poly).filter(([x]) => x >= -1e-6);
      const [ax, ay] = verts[Math.floor(rnd() * verts.length)];
      if (Array.isArray(item)) {
        const rot = Math.floor(rnd() * 8);
        const base = poly({ id: item[0], rot, flip: false, x: 0, y: 0 });
        const [vx, vy] = base[Math.floor(rnd() * base.length)];
        const a: Place = { id: item[0], rot, flip: false, x: ax - vx, y: ay - vy };
        const pa = poly(a);
        if (pa.some(([x]) => x < -1e-6)) continue;
        const m = mirror({ ...a, id: item[1] });
        const pm = poly(m);
        if (!free(pa) || !free(pm) || overlaps(pa, pm) || !touches(pa)) continue;
        placed.push(a, m);
        ok = true;
      } else if (item === "par") {
        // the parallelogram can't be symmetric: put it on the axis where it looks least lopsided
        const rot = Math.floor(rnd() * 8), flip = rnd() < 0.5;
        const base = poly({ id: "par", rot, flip, x: 0, y: 0 });
        const b = bbox([base]);
        const allv = placed.flatMap(poly);
        const [, y] = allv[Math.floor(rnd() * allv.length)];
        const p: Place = { id: "par", rot, flip, x: -(b.x0 + b.x1) / 2, y: y - (rnd() < 0.5 ? b.y0 : b.y1) };
        const pp = poly(p);
        if (!free(pp) || !touches(pp)) continue;
        placed.push(p);
        ok = true;
      } else {
        const rot = symRots[item][Math.floor(rnd() * 2)];
        const allv = placed.flatMap(poly);
        const [, y] = allv[Math.floor(rnd() * allv.length)];
        const b = bbox([poly({ id: item, rot, flip: false, x: 0, y: 0 })]);
        const p = centred(item, rot, rnd() < 0.5 ? y : y - b.h);
        const pp = poly(p);
        if (!free(pp) || !touches(pp)) continue;
        placed.push(p);
        ok = true;
      }
    }
    if (!ok) return null;
  }
  const b = bbox(placed.map(poly));
  return placed.map((p) => ({ ...p, x: +(p.x - b.x0).toFixed(5), y: +(p.y - b.y0).toFixed(5) }));
}

/** A random silhouette: pieces joined edge to edge, never overlapping. `spread` 0 = compact, 1 = loose. */
export function generate(rnd: () => number, spread = 0.5): Place[] {
  const order = PIECES.slice().sort(() => rnd() - 0.5);
  const placed: Place[] = [{ id: order[0], rot: Math.floor(rnd() * 8), flip: rnd() < 0.5, x: 0, y: 0 }];
  for (const id of order.slice(1)) {
    const polys = placed.map(poly);
    const verts = polys.flat();
    let best: { p: Place; score: number } | null = null;
    for (let t = 0; t < 140; t++) {
      const rot = Math.floor(rnd() * 8), flip = id === "par" && rnd() < 0.5;
      const base = poly({ id, rot, flip, x: 0, y: 0 });
      const [ax, ay] = verts[Math.floor(rnd() * verts.length)];
      const [vx, vy] = base[Math.floor(rnd() * base.length)];
      const p: Place = { id, rot, flip, x: ax - vx, y: ay - vy };
      const pp = poly(p);
      if (polys.some((q) => overlaps(q, pp))) continue;
      if (!polys.some((q) => sharesEdge(pp, q) || sharesEdge(q, pp))) continue;
      const b = bbox([...polys, pp]);
      const score = Math.max(b.w, b.h) * (1 - spread) + rnd() * (1 + spread * 3);
      if (!best || score < best.score) best = { p, score };
    }
    if (!best) return generate(rnd, spread);
    placed.push(best.p);
  }
  // put the shape's top-left at the origin
  const b = bbox(placed.map(poly));
  return placed.map((p) => ({ ...p, x: +(p.x - b.x0).toFixed(5), y: +(p.y - b.y0).toFixed(5) }));
}
