/**
 * Circuits: a closed centre line (metres, x/z on the ground), sampled every metre or so into points with
 * their direction, normal, curvature and distance along the lap. Everything that knows where the road is
 * (physics, bots, the 3D scene, the mini-map) reads the same samples.
 *
 * Surfaces across the road, measured from the centre line: asphalt up to `hw`, then the kerb (`KERB` wide),
 * then run-off (slippery, slow) up to the wall at `hw + RUNOFF`. Patches (`slick`) on the road have less grip.
 */
export type Patch = { s0: number; s1: number; o0: number; o1: number; kind: "slick" };
export type CircuitDef = {
  id: string;
  /** Control points of the centre line (closed loop), metres. */
  pts: [number, number][];
  hw: number;
  patches: Patch[];
  /** Where the start line is, as a fraction of the lap. */
  start: number;
  /** Per-surface grip / drag overrides (sand that bogs you down, ice). */
  grip?: Partial<Record<"road" | "kerb" | "slick" | "runoff", number>>;
  drag?: Partial<Record<"road" | "kerb" | "slick" | "runoff", number>>;
};

export const KERB = 1.4;
export const RUNOFF = 6;

export type Sample = { x: number; z: number; tx: number; tz: number; nx: number; nz: number; k: number; s: number };
export type Track = { def: CircuitDef; S: Sample[]; len: number; hw: number; wall: number };

/** Centripetal Catmull-Rom through the closed control points. */
function cr(p: [number, number][], i: number, t: number): [number, number] {
  const n = p.length;
  const P = (k: number) => p[((k % n) + n) % n];
  const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
  const t2 = t * t;
  const t3 = t2 * t;
  const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
}

export function buildTrack(def: CircuitDef, step = 1): Track {
  // dense polyline
  const dense: [number, number][] = [];
  for (let i = 0; i < def.pts.length; i++) for (let k = 0; k < 40; k++) dense.push(cr(def.pts, i, k / 40));
  // resample by distance
  const S: Sample[] = [];
  let acc = 0;
  let carry = 0;
  for (let i = 0; i < dense.length; i++) {
    const a = dense[i];
    const b = dense[(i + 1) % dense.length];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let u = carry;
    while (u < d) {
      const t = u / d;
      S.push({ x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, tx: 0, tz: 0, nx: 0, nz: 0, k: 0, s: acc + u });
      u += step;
    }
    carry = u - d;
    acc += d;
  }
  const n = S.length;
  for (let i = 0; i < n; i++) {
    const a = S[(i - 1 + n) % n];
    const b = S[(i + 1) % n];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const l = Math.hypot(dx, dz) || 1;
    S[i].tx = dx / l;
    S[i].tz = dz / l;
    // normal points to the LEFT of travel
    S[i].nx = -S[i].tz;
    S[i].nz = S[i].tx;
  }
  for (let i = 0; i < n; i++) {
    const a = S[(i - 3 + n) % n];
    const b = S[(i + 3) % n];
    const cross = a.tx * b.tz - a.tz * b.tx;
    const dot = a.tx * b.tx + a.tz * b.tz;
    S[i].k = Math.atan2(cross, dot) / (6 * step);
  }
  // rotate so the start line is sample 0
  const s0 = Math.floor(def.start * n);
  const R = [...S.slice(s0), ...S.slice(0, s0)];
  let s = 0;
  for (let i = 0; i < n; i++) {
    R[i].s = s;
    s += step;
  }
  return { def, S: R, len: n * step, hw: def.hw, wall: def.hw + RUNOFF };
}

/** Where a point is relative to the track: nearest sample index (searching near `hint`), distance along,
 *  and signed offset from the centre line (+ = left of travel). */
export function locate(T: Track, x: number, z: number, hint = -1): { i: number; s: number; off: number } {
  const S = T.S;
  const n = S.length;
  let best = -1;
  let bd = Infinity;
  if (hint >= 0) {
    for (let d = -40; d <= 40; d++) {
      const i = (hint + d + n) % n;
      const q = (S[i].x - x) ** 2 + (S[i].z - z) ** 2;
      if (q < bd) {
        bd = q;
        best = i;
      }
    }
  }
  if (best < 0 || bd > 30 * 30) {
    for (let i = 0; i < n; i++) {
      const q = (S[i].x - x) ** 2 + (S[i].z - z) ** 2;
      if (q < bd) {
        bd = q;
        best = i;
      }
    }
  }
  const p = S[best];
  const dx = x - p.x;
  const dz = z - p.z;
  const along = dx * p.tx + dz * p.tz;
  return { i: best, s: p.s + along, off: dx * p.nx + dz * p.nz };
}

export type Surface = "road" | "kerb" | "runoff" | "slick";
export function surfaceAt(T: Track, s: number, off: number): Surface {
  const a = Math.abs(off);
  if (a > T.hw + KERB) return "runoff";
  if (a > T.hw) return "kerb";
  const ss = ((s % T.len) + T.len) % T.len;
  for (const p of T.def.patches) if (ss >= p.s0 && ss <= p.s1 && off >= p.o0 && off <= p.o1) return p.kind;
  return "road";
}

/** Midnight Circuit: a night street circuit: a long start straight, a tight hairpin, a fast esses section,
 *  a chicane and a long sweeper back onto the straight. About 1.9 km. Puddles on two corners. */
export const MIDNIGHT: CircuitDef = {
  id: "midnight",
  hw: 7,
  start: 0.02,
  pts: [
    [0, -260],
    [0, -40],
    [0, 140],
    [12, 210],
    [60, 236],
    [108, 214],
    [118, 160],
    [96, 110],
    [104, 60],
    [150, 34],
    [196, 52],
    [214, 100],
    [262, 118],
    [306, 86],
    [304, 20],
    [262, -30],
    [258, -88],
    [286, -140],
    [276, -214],
    [222, -258],
    [150, -246],
    [118, -200],
    [72, -196],
    [52, -246],
    [54, -284],
    [42, -310],
    [20, -320],
    [5, -306],
  ],
  patches: [
    { s0: 300, s1: 340, o0: -7, o1: 1, kind: "slick" },
    { s0: 1180, s1: 1230, o0: -2, o1: 7, kind: "slick" },
  ],
};

/** Sakura City: a sunny daytime street circuit (Tokyo vibes): a long start straight, a flowing riverside run,
 *  city-block corners and a fast sweeper back to the line. ~1.8 km, no puddles. */
export const SAKURA: CircuitDef = {
  id: "sakura",
  hw: 7.5,
  start: 0.02,
  pts: [
    [0, -200],
    [0, 40],
    [10, 110],
    [60, 150],
    [150, 150],
    [200, 120],
    [230, 60],
    [280, 40],
    [340, 60],
    [370, 120],
    [420, 150],
    [480, 130],
    [500, 70],
    [480, 0],
    [420, -30],
    [380, -80],
    [400, -150],
    [380, -220],
    [310, -250],
    [220, -230],
    [160, -260],
    [110, -300],
    [50, -300],
    [10, -260],
  ],
  patches: [],
};



// Dune Canyon and Frost Pass were removed on 23 Nov 2026 (Shoaib: two maps, Midnight and Sakura); old picks and
// online links fall back to Midnight (`isCircuit`)
export const CIRCUITS = { midnight: MIDNIGHT, sakura: SAKURA } as const;
export type CircuitId = keyof typeof CIRCUITS;
export const CIRCUIT_IDS = Object.keys(CIRCUITS) as CircuitId[];
