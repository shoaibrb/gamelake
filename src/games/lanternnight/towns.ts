// Lantern Night: the four festival towns. Pure data (shared with the Challenge table and the 3D town): where every lantern
// spot is, in the order the shop opens them, and the features the 3D town draws (water, quays, bridges, piers, terraces,
// house rows). Metres; x along the water, y across it (negative = the near bank, where the camera stands), z up. The
// water's surface is z = 0, a quay's top is z = QUAY.

export type Kind = "paper" | "post" | "bridge" | "river" | "kite" | "great";
export const KINDS: Kind[] = ["paper", "post", "bridge", "river", "kite", "great"];
export type TownId = "river" | "harbour" | "steps" | "maze";
export const TOWNS: TownId[] = ["river", "harbour", "steps", "maze"];

export const QUAY = 1.3;

/** a lantern spot; river lanterns drift: x moves on with time inside their lane */
export type Spot = { k: Kind; x: number; y: number; z: number; lane?: { x0: number; x1: number; v: number } };
export type Rect = { x0: number; x1: number; y0: number; y1: number };
/** a bridge from (x, y0) to (x, y1) (along y), or along x when `ax` is "x" (then x0..x1 at y) */
export type Bridge = { ax: "x" | "y"; at: number; a: number; b: number; w: number; rise: number };
/** a row of houses: fronts at y = `y` facing `face` (−1 faces the near bank), standing on z = `z` */
export type Row = { x0: number; x1: number; y: number; face: 1 | -1; z: number; floors: [number, number] };
export type Terrace = { y0: number; y1: number; z: number };
export type Town = {
  id: TownId;
  spots: Spot[];
  order: Record<Kind, number[]>;
  water: Rect[];
  bridges: Bridge[];
  piers: Rect[];
  terraces: Terrace[];
  rows: Row[];
  /** strings between two points (paper lanterns hang along them) */
  ropes: [number, number, number, number, number, number][];
  /** where the camera looks first (the first lantern) */
  start: [number, number];
  /** how far the town reaches (the camera fits this) */
  bounds: Rect;
};

/** spot i of a river lantern at time t (s): its x drifts along the lane and wraps */
export function spotAt(sp: Spot, t: number): [number, number, number] {
  if (!sp.lane) return [sp.x, sp.y, sp.z];
  const { x0, x1, v } = sp.lane;
  const L = x1 - x0;
  let x = sp.x + v * t - x0;
  x = ((x % L) + L) % L;
  return [x0 + x, sp.y, sp.z];
}

type B = { spots: Spot[]; ropes: Town["ropes"] };
/** the near bank's houses: their backs to the camera, their roofs along the bottom of the view */
const NEAR = (y: number): Row => ({ x0: -44, x1: 44, y, face: -1, z: QUAY, floors: [1, 1] });
const ADD = (b: B, k: Kind, x: number, y: number, z: number, lane?: Spot["lane"]) => b.spots.push({ k, x, y, z, ...(lane ? { lane } : {}) });

/** a quay line of post lanterns every 4.8 m with three paper lanterns on a rope between each pair */
function quayLine(b: B, y: number, x0: number, x1: number, z0: number, sag = 0.25) {
  const posts: number[] = [];
  for (let x = Math.ceil(x0 / 4.8) * 4.8; x <= x1 + 1e-6; x += 4.8) posts.push(Math.round(x * 100) / 100);
  for (const px of posts) ADD(b, "post", px, y, z0 + 3.4);
  for (let i = 0; i + 1 < posts.length; i++) {
    const a = posts[i], c = posts[i + 1];
    b.ropes.push([a, y, z0 + 3.55, c, y, z0 + 3.55]);
    for (let j = 1; j <= 3; j++) {
      const t = j / 4;
      ADD(b, "paper", a + (c - a) * t, y, z0 + 3.55 - 0.35 - sag * Math.sin(Math.PI * t));
    }
  }
}
/** paper lanterns under the eaves of a row of houses: a rope along the fronts, a lantern every 1.2 m */
function eaves(b: B, y: number, x0: number, x1: number, z: number) {
  b.ropes.push([x0, y, z + 0.4, x1, y, z + 0.4]);
  for (let x = x0 + 0.6; x <= x1 - 0.6 + 1e-6; x += 1.2) ADD(b, "paper", Math.round(x * 100) / 100, y, z);
}
/** lanterns on a bridge's rail posts, both sides, following the arch */
function bridgeLights(b: B, br: Bridge) {
  const n = Math.max(4, Math.round(Math.abs(br.b - br.a) / 1.6));
  for (const side of [-1, 1]) {
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const along = br.a + (br.b - br.a) * t;
      const z = QUAY + br.rise * Math.sin(Math.PI * t) + 1.35;
      const off = br.at + side * (br.w / 2 - 0.12);
      if (br.ax === "y") ADD(b, "bridge", off, along, z);
      else ADD(b, "bridge", along, off, z);
    }
  }
}
function riverLanes(b: B, ys: number[], x0: number, x1: number, per: number, v: number) {
  for (let i = 0; i < per; i++) {
    ys.forEach((y, j) => {
      const x = x0 + ((i + j * 0.37) / per) * (x1 - x0);
      ADD(b, "river", Math.round(x * 100) / 100, y, 0.35, { x0, x1, v: j % 2 ? -v : v });
    });
  }
}

/** shop order for each kind: nearest the start first (river lanterns lane by lane) */
function orderOf(spots: Spot[], start: [number, number]): Record<Kind, number[]> {
  const out = Object.fromEntries(KINDS.map((k) => [k, [] as number[]])) as Record<Kind, number[]>;
  spots.forEach((s, i) => out[s.k].push(i));
  for (const k of KINDS) {
    if (k === "river") continue;
    out[k].sort((a, b) => {
      const sa = spots[a], sb = spots[b];
      // the near bank first, then outward along x; bridges and piers walk out from their near end
      const da = Math.abs(sa.x - start[0]) + Math.max(0, sa.y - start[1]) * 3;
      const db = Math.abs(sb.x - start[0]) + Math.max(0, sb.y - start[1]) * 3;
      return da - db || a - b;
    });
  }
  return out;
}

function river(): Town {
  const b: B = { spots: [], ropes: [] };
  const W = 6.5;
  quayLine(b, -W - 1.5, -38.4, 38.4, QUAY);
  quayLine(b, W + 1.6, -38.4, 38.4, QUAY);
  eaves(b, W + 6.3, -40, 40, QUAY + 3.5);
  const bridges: Bridge[] = [
    { ax: "y", at: -14, a: -W - 2, b: W + 2, w: 3.2, rise: 1.4 },
    { ax: "y", at: 15, a: -W - 2, b: W + 2, w: 3.2, rise: 1.4 },
  ];
  for (const br of bridges) bridgeLights(b, br);
  riverLanes(b, [-4, -1.4, 1.4, 4], -40, 40, 8, 0.3);
  for (const [x, y] of [[-28, -W - 0.6], [2, -W - 0.6], [26, -W - 0.6], [-22, W + 0.6], [6, W + 0.6], [30, W + 0.6]]) ADD(b, "kite", x, y, 6.2);
  for (const [x, y, z] of [[0, -W - 3.5, 5.2], [0.5, W + 4, 5.6], [-14, 0, QUAY + 4.2], [15, 0, QUAY + 4.2]]) ADD(b, "great", x, y, z);
  const start: [number, number] = [0, -W - 1.5];
  return {
    id: "river", spots: b.spots, order: orderOf(b.spots, start), ropes: b.ropes, start,
    water: [{ x0: -60, x1: 60, y0: -W, y1: W }],
    bridges, piers: [], terraces: [],
    rows: [{ x0: -44, x1: 44, y: W + 7, face: 1, z: QUAY, floors: [2, 4] }, { x0: -48, x1: 48, y: W + 15, face: 1, z: QUAY, floors: [3, 5] }, NEAR(-W - 12)],
    bounds: { x0: -40, x1: 40, y0: -W - 4, y1: W + 8 },
  };
}

function harbour(): Town {
  const b: B = { spots: [], ropes: [] };
  // the near quay, then three piers walking out into the bay; boats moored at the far end
  quayLine(b, -7.5, -38.4, 38.4, QUAY);
  const piers: Rect[] = [];
  for (const px of [-19.2, 0, 19.2]) {
    piers.push({ x0: px - 1.6, x1: px + 1.6, y0: -6.2, y1: 15 });
    for (const side of [-1, 1]) {
      // posts every 3.6 m up the pier with paper lanterns between, like a quay turned out to sea
      const x = px + side * 1.35;
      let prev = -4.4;
      ADD(b, "bridge", x, prev, QUAY + 2.2);
      for (let y = -0.8; y <= 14.2; y += 3.6) {
        ADD(b, "bridge", x, y, QUAY + 2.2);
        b.ropes.push([x, prev, QUAY + 2.35, x, y, QUAY + 2.35]);
        for (let j = 1; j <= 2; j++) ADD(b, "paper", x, prev + (y - prev) * (j / 3), QUAY + 1.95);
        prev = y;
      }
    }
  }
  // boats with lantern strings between the piers
  for (const bx of [-9.6, 9.6, -28.8, 28.8]) {
    b.ropes.push([bx - 3, 19, 3.6, bx + 3, 19, 3.6]);
    for (let j = 0; j < 5; j++) ADD(b, "paper", bx - 2.4 + j * 1.2, 19, 3.25);
  }
  riverLanes(b, [-3, 2, 7, 12, 23], -40, 40, 7, 0.26);
  for (const [x, y] of [[-19.2, 15.6], [0, 15.6], [19.2, 15.6], [-9.6, -6.4], [9.6, -6.4], [-30, -6.4]]) ADD(b, "kite", x, y, 6.4);
  for (const [x, y, z] of [[0, -10.5, 5.2], [-19.2, 7, QUAY + 3.6], [19.2, 7, QUAY + 3.6], [0, 19, 4.6]]) ADD(b, "great", x, y, z);
  const start: [number, number] = [0, -7.5];
  return {
    id: "harbour", spots: b.spots, order: orderOf(b.spots, start), ropes: b.ropes, start,
    water: [{ x0: -70, x1: 70, y0: -6, y1: 90 }],
    bridges: [], piers, terraces: [],
    rows: [NEAR(-18)],
    bounds: { x0: -40, x1: 40, y0: -10, y1: 24 },
  };
}

function steps(): Town {
  const b: B = { spots: [], ropes: [] };
  const W = 6.5;
  quayLine(b, -W - 1.5, -38.4, 38.4, QUAY);
  const terraces: Terrace[] = [{ y0: W, y1: W + 9, z: QUAY }, { y0: W + 9, y1: W + 18, z: QUAY + 3.2 }, { y0: W + 18, y1: W + 27, z: QUAY + 6.4 }];
  const rows: Row[] = [];
  terraces.forEach((tr, i) => {
    quayLine(b, tr.y0 + 1.6, -38.4, 38.4, tr.z);
    rows.push({ x0: -44, x1: 44, y: tr.y0 + 6.8, face: 1, z: tr.z, floors: [2, 3] });
    eaves(b, tr.y0 + 6.1, -40, 40, tr.z + 3.5);
    if (i === 0) return;
  });
  // stairs up between the terraces (lanterns on their rails), and one bridge over the river
  for (const sx of [-12, 12]) {
    for (let i = 0; i < 2; i++) {
      const y0 = terraces[i].y0 + 2.5, y1 = terraces[i + 1].y0 + 0.5;
      for (let j = 0; j <= 5; j++) {
        const t = j / 5;
        for (const side of [-1, 1]) ADD(b, "bridge", sx + side * 1.1, y0 + (y1 - y0) * t, terraces[i].z + (terraces[i + 1].z - terraces[i].z) * t + 1.4);
      }
    }
  }
  const bridges: Bridge[] = [{ ax: "y", at: 0, a: -W - 2, b: W + 2, w: 3.2, rise: 1.4 }];
  bridgeLights(b, bridges[0]);
  riverLanes(b, [-4, -1.4, 1.4, 4], -40, 40, 8, 0.3);
  for (const [x, y] of [[-24, -W - 0.6], [24, -W - 0.6], [-18, W + 0.6], [18, W + 0.6], [-30, W + 9.6], [30, W + 18.6]]) ADD(b, "kite", x, y, 6.2);
  for (const [x, y, z] of [[6, -W - 3.5, 5.2], [-12, W + 13, QUAY + 6], [12, W + 22, QUAY + 9], [0, 0, QUAY + 4.2]]) ADD(b, "great", x, y, z);
  const start: [number, number] = [0, -W - 1.5];
  return {
    id: "steps", spots: b.spots, order: orderOf(b.spots, start), ropes: b.ropes, start,
    water: [{ x0: -60, x1: 60, y0: -W, y1: W }],
    bridges, piers: [], terraces, rows: [...rows, NEAR(-W - 12)],
    bounds: { x0: -40, x1: 40, y0: -W - 4, y1: W + 30 },
  };
}

function maze(): Town {
  const b: B = { spots: [], ropes: [] };
  // two canals along x with an island of houses between, joined by a cross canal in the middle; small bridges everywhere
  const A = { y0: -4, y1: 4 }, C = { y0: 14, y1: 20 };
  quayLine(b, A.y0 - 1.5, -38.4, 38.4, QUAY);
  quayLine(b, A.y1 + 1.4, -38.4, 38.4, QUAY);
  quayLine(b, C.y0 - 1.4, -38.4, 38.4, QUAY);
  quayLine(b, C.y1 + 1.5, -38.4, 38.4, QUAY);
  eaves(b, C.y1 + 6.1, -40, 40, QUAY + 3.5);
  const bridges: Bridge[] = [];
  for (const x of [-26, -8, 10, 28]) bridges.push({ ax: "y", at: x, a: A.y0 - 2, b: A.y1 + 2, w: 2.6, rise: 1.1 });
  for (const x of [-20, 20]) bridges.push({ ax: "y", at: x, a: C.y0 - 2, b: C.y1 + 2, w: 2.6, rise: 1.0 });
  bridges.push({ ax: "x", at: 9, a: -4.5, b: 4.5, w: 2.6, rise: 1.0 });
  for (const br of bridges) bridgeLights(b, br);
  riverLanes(b, [-2, 2, 16, 18], -40, 40, 7, 0.28);
  for (const [x, y] of [[-32, A.y0 - 0.6], [0, A.y0 - 0.6], [32, A.y0 - 0.6], [-30, C.y0 - 0.6], [30, C.y1 + 0.6], [0, C.y1 + 0.6]]) ADD(b, "kite", x, y, 6.2);
  for (const [x, y, z] of [[0, A.y0 - 4, 5.2], [-16, 9, 5.4], [16, 9, 5.4], [0, C.y1 + 4, 5.6]]) ADD(b, "great", x, y, z);
  // the quays on the island stop at the cross canal
  const cross = { x0: -2.5, x1: 2.5, y0: A.y1, y1: C.y0 };
  const inCross = (x: number, y: number) => x > cross.x0 - 0.4 && x < cross.x1 + 0.4 && y > cross.y0 && y < cross.y1;
  b.spots = b.spots.filter((s) => s.k === "bridge" || s.k === "river" || !inCross(s.x, s.y));
  b.ropes = b.ropes.filter((r) => !inCross((r[0] + r[3]) / 2, (r[1] + r[4]) / 2) && !(Math.min(r[0], r[3]) < cross.x0 && Math.max(r[0], r[3]) > cross.x1 && r[1] > cross.y0 && r[1] < cross.y1));
  const start: [number, number] = [0, A.y0 - 1.5];
  return {
    id: "maze", spots: b.spots, order: orderOf(b.spots, start), ropes: b.ropes, start,
    water: [{ x0: -60, x1: 60, y0: A.y0, y1: A.y1 }, { x0: -60, x1: 60, y0: C.y0, y1: C.y1 }, { x0: -2.5, x1: 2.5, y0: A.y1, y1: C.y0 }],
    bridges, piers: [], terraces: [],
    rows: [
      { x0: -44, x1: -4, y: 7.6, face: 1, z: QUAY, floors: [2, 3] },
      { x0: 4, x1: 44, y: 7.6, face: 1, z: QUAY, floors: [2, 3] },
      { x0: -44, x1: 44, y: C.y1 + 6.8, face: 1, z: QUAY, floors: [2, 4] },
      NEAR(A.y0 - 12),
    ],
    bounds: { x0: -40, x1: 40, y0: A.y0 - 4, y1: C.y1 + 8 },
  };
}

const CACHE = new Map<TownId, Town>();
export function town(id: TownId): Town {
  let t = CACHE.get(id);
  if (!t) {
    t = id === "harbour" ? harbour() : id === "steps" ? steps() : id === "maze" ? maze() : river();
    CACHE.set(id, t);
  }
  return t;
}
