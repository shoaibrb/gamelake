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


const scale = (pts: [number, number][], f: number) => pts.map((p) => [p[0] * f, p[1] * f] as [number, number]);

/** Dune Canyon: a golden-hour desert run between red canyon walls. A long start straight, a flat-out sweeper,
 *  a big sand hairpin loop and a fast chicane. Sand run-off bogs a car down. ~1.8 km. */
export const DUNE: CircuitDef = {
  id: "dune",
  hw: 8,
  start: 0.02,
  patches: [],
  drag: { runoff: 0.85 },
  grip: { runoff: 0.42 },
  pts: scale(
    [
      [0, -175], [0, -40], [20, 40], [80, 90], [160, 100], [230, 70], [270, 10], [330, -25], [400, -10], [440, 45], [425, 110], [370, 150],
      [350, 215], [390, 265], [455, 270], [505, 230], [520, 165], [565, 120], [620, 130], [650, 185], [630, 250], [570, 285],
      [500, 300], [420, 350], [300, 360], [190, 320], [120, 250], [60, 190], [-10, 175], [-80, 150], [-115, 70], [-120, -30], [-105, -125], [-85, -195], [-50, -232], [-14, -222],
    ],
    0.66,
  ),
};

/** Frost Pass: an alpine road at dawn. Switchbacks on the climb, three ice patches with very little grip, snowbank
 *  run-off. ~1.8 km. */
export const FROST: CircuitDef = {
  id: "frost",
  hw: 7.5,
  start: 0.02,
  patches: [
    { s0: 300, s1: 380, o0: -7, o1: 7, kind: "slick" },
    { s0: 900, s1: 990, o0: -7, o1: 7, kind: "slick" },
    { s0: 1380, s1: 1450, o0: -7, o1: 7, kind: "slick" },
  ],
  grip: { slick: 0.36, runoff: 0.42 },
  drag: { slick: 0.01, runoff: 0.6 },
  pts: scale(
    [
      [0, -165], [0, -20], [25, 50], [90, 80], [170, 70], [225, 30], [240, -30], [200, -85], [130, -100], [70, -130], [60, -190],
      [110, -240], [190, -250], [260, -220], [300, -160], [340, -100], [410, -70], [480, -90], [520, -150], [580, -175], [640, -150],
      [660, -85], [630, -30], [570, 0], [540, 60], [560, 125], [520, 175], [440, 185], [370, 150], [310, 165], [260, 215], [190, 240],
      [110, 225], [50, 180], [-30, 140], [-100, 80], [-120, -20], [-112, -120], [-90, -190], [-55, -222], [-15, -210],
    ],
    0.62,
  ),
};

export const CIRCUITS = { midnight: MIDNIGHT, sakura: SAKURA, dune: DUNE, frost: FROST } as const;
export type CircuitId = keyof typeof CIRCUITS;
export const CIRCUIT_IDS = Object.keys(CIRCUITS) as CircuitId[];
