/**
 * Canyon Mesas: 9 puzzle holes on stacked red-rock mesas (Nov 2026). Every hole has levels joined by ramps and
 * drops, a safe way round and a risky shortcut, and walls and bumpers to bank off. The holes ring a central summit
 * (hole 9 on top), each cup a few steps from the next tee, and the round drops from the rim to the canyon floor and
 * climbs back up to the summit.
 *
 * Holes are drawn on a 600 × 340 plan (x right, y down, as in the approved plans), 0.06 units to a plan unit, then
 * turned and placed on the ring with a base height. Levels are 1.5 units apart. Pars come from the checker (scripts
 * outside the repo, using brain.ts).
 */
import { compile, type Hole, type HoleDef, type Piece, type P } from "./engine";

const K = 0.06;
/** How far (plan units) a ramp stretch reaches into what it joins. */
const OV = 9;
/** Height of each level above the hole's base. */
const LV = [0, 1.5, 3];

type Pt = [number, number];
type Plan = {
  par: number;
  tee: Pt;
  cup: Pt;
  /** Flat levels: [level, x0, y0, x1, y1]. */
  tiers: [number, number, number, number, number][];
  /**
   * Ramps: straight stretches [x, y, level] → [x, y, level], plan width; a turn is a flat stretch meeting the sloped
   * one edge to edge (so the corner has the ramp's height and no notch).
   */
  ramps?: { pts: [number, number, number][]; w: number }[];
  /** A sloped table: centre line [x, y, height in units], plan width. */
  slopes?: { pts: [number, number, number][]; w: number }[];
  drops?: [number, number, number, number][];
  posts?: Pt[];
  rocks?: [number, number, number][];
  sand?: [number, number, number][];
  gravel?: [number, number, number, number][];
  pads?: [number, number, number][];
  jumps?: [number, number, number, number, number][];
  chasms?: { r: [number, number, number, number]; bridge?: [number, number] };
  movers?: { a: Pt; b: Pt; hx: number; hy: number; period: number; skin?: "cart" | "boulder" | "weed" }[];
  arches?: [number, number, number][];
  boxes?: Pt[];
  /** Solid blocks: [x, y, half length, half width, heading in plan degrees]. */
  blocks?: [number, number, number, number, number][];
};

const PLANS: Plan[] = [
  // 1 Trailhead: a wall with a gap between the rim and the mesa below; the safe way is the ramp round the side
  {
    par: 2,
    tee: [70, 170],
    cup: [500, 172],
    tiers: [
      [1, 250, 30, 580, 317],
      [2, 20, 60, 270, 262],
    ],
    ramps: [
      { pts: [[130, 255, 2], [130, 296, 2]], w: 34 },
      { pts: [[147, 279, 2], [290, 279, 1]], w: 34 },
    ],
    drops: [[270, 150, 270, 205]],
    sand: [[430, 100, 30]],
    posts: [[400, 232]],
    boxes: [[330, 120]],
  },
  // 2 Switchback: three levels joined by U-turn ramps, with a chute through each wall
  {
    par: 3,
    tee: [110, 70],
    cup: [480, 272],
    tiers: [
      // each lower level reaches well under the one above (so its edge is never in reach of a ball dropping down)
      [2, 68, 30, 532, 112],
      [1, 68, 94, 532, 212],
      [0, 68, 194, 532, 312],
    ],
    ramps: [
      { pts: [[505, 72, 2], [578, 72, 2]], w: 46 },
      { pts: [[555, 95, 2], [555, 149, 1]], w: 46 },
      { pts: [[578, 172, 1], [505, 172, 1]], w: 46 },
      { pts: [[95, 172, 1], [22, 172, 1]], w: 46 },
      { pts: [[45, 195, 1], [45, 249, 0]], w: 46 },
      { pts: [[22, 272, 0], [95, 272, 0]], w: 46 },
    ],
    drops: [
      [290, 112, 326, 112],
      [410, 212, 446, 212],
    ],
    posts: [[200, 165], [380, 165]],
    gravel: [[150, 245, 240, 290]],
    boxes: [[300, 280]],
  },
  // 3 Twin Arches: round the top under the arches, or straight over the plank bridge across the chasm
  {
    par: 3,
    tee: [70, 172],
    cup: [520, 174],
    tiers: [[1, 20, 30, 580, 312]],
    chasms: { r: [200, 105, 400, 245], bridge: [174, 26] },
    arches: [[255, 72, 70], [355, 72, 70]],
    posts: [[460, 80], [470, 262], [440, 128]],
    sand: [[130, 270, 30]],
    boxes: [[300, 60]],
  },
  // 4 Mine Cart Crossing: up over the deck, or time a straight putt between the carts
  {
    par: 3,
    tee: [60, 240],
    cup: [510, 232],
    tiers: [
      [1, 20, 140, 580, 312],
      [2, 116, 30, 464, 150],
    ],
    ramps: [
      { pts: [[90, 198, 1], [90, 98, 2]], w: 52 },
      { pts: [[64, 75, 2], [140, 75, 2]], w: 46 },
      { pts: [[430, 75, 2], [516, 75, 2]], w: 46 },
      { pts: [[490, 98, 2], [490, 198, 1]], w: 52 },
    ],
    movers: [{ a: [320, 182], b: [320, 296], hx: 0.85, hy: 1.3, period: 300, skin: "cart" }],
    posts: [[200, 282]],
    gravel: [[380, 262, 460, 296]],
    boxes: [[285, 75]],
  },
  // 5 The Bowl: a sunken pit with a ring of bumpers round the cup; the gap in the ring faces away from the tee
  {
    par: 3,
    tee: [80, 170],
    cup: [330, 172],
    tiers: [
      [1, 30, 20, 570, 58],
      [1, 30, 282, 570, 320],
      [1, 30, 20, 218, 320],
      [1, 442, 20, 570, 320],
      [0, 205, 45, 455, 295],
    ],
    drops: [
      [218, 58, 442, 58],
      [218, 282, 442, 282],
      [218, 58, 218, 282],
      [442, 58, 442, 282],
    ],
    // an eight-sided stone ring round the cup, open on the side away from the tee
    blocks: [[375, 127, 25, 6, 135], [330, 108, 25, 6, 0], [285, 127, 25, 6, 45], [266, 172, 25, 6, 90], [285, 217, 25, 6, 135], [330, 236, 25, 6, 0], [375, 217, 25, 6, 45]],
    posts: [[250, 95], [250, 249], [425, 95], [425, 249]],
    sand: [[110, 282, 26]],
    boxes: [[500, 100]],
  },
  // 6 Mesa Hop: hit the pad and the jump to fly the gap, or go down and across the canyon floor and back up
  {
    par: 3,
    tee: [70, 170],
    cup: [510, 172],
    tiers: [
      [0, 230, 30, 370, 315],
      [1, 20, 40, 250, 285],
      [1, 350, 40, 580, 285],
    ],
    ramps: [
      { pts: [[115, 280, 1], [115, 315, 1]], w: 30 },
      { pts: [[130, 300, 1], [270, 300, 0]], w: 30 },
      { pts: [[330, 300, 0], [470, 300, 1]], w: 30 },
      { pts: [[485, 315, 1], [485, 280, 1]], w: 30 },
    ],
    pads: [[160, 172, 0]],
    jumps: [[232, 172, 0, 18, 24]],
    gravel: [[255, 110, 345, 280]],
    sand: [[500, 100, 26]],
    posts: [[470, 215]],
    boxes: [[300, 70]],
  },
  // 7 Rattlesnake Pass: out along the top lane and back along the bottom one, banking off the corner bumper, or
  // through the gap in the wall when the boulder rolls clear
  {
    par: 3,
    tee: [70, 80],
    cup: [90, 245],
    tiers: [
      [1, 30, 40, 570, 120],
      [1, 470, 110, 570, 160],
      [1, 30, 150, 570, 300],
      [1, 282, 112, 318, 158],
      // the ridge between the lanes, with one gap in it
      [2, 30, 120, 282, 150],
      [2, 318, 120, 470, 150],
    ],
    // the boulder rolls through the gap, out into each lane and back
    movers: [{ a: [300, 106], b: [300, 164], hx: 0.62, hy: 0.62, period: 260, skin: "boulder" }],
    posts: [[545, 80], [545, 280], [200, 200]],
    gravel: [[380, 240, 470, 290]],
    rocks: [[150, 80, 0.45], [420, 80, 0.45]],
    boxes: [[400, 200]],
  },
  // 8 Pinball Canyon: up the tilted apron onto the table, where a cluster of bumpers guards the cup
  {
    par: 2,
    tee: [300, 296],
    cup: [300, 55],
    tiers: [[1.6, 90, 20, 510, 215]],
    slopes: [{ pts: [[300, 322, 0], [300, 211, 1.6]], w: 420 }],
    posts: [[270, 150], [330, 150], [300, 112], [245, 196], [355, 196]],
    sand: [[160, 270, 26]],
    boxes: [[150, 120]],
  },
  // 9 Summit: from the middle level up to the cup on top, the long way round the back, or along the narrow ledge ramp
  // with no rail on its outer side (fall off and you're back on the middle level); the canyon floor rings it all
  {
    par: 3,
    tee: [455, 195],
    cup: [300, 170],
    tiers: [
      [0, 20, 20, 580, 321],
      [1, 90, 60, 525, 282],
      [2, 200, 110, 400, 232],
    ],
    ramps: [
      { pts: [[380, 301, 0], [528, 301, 1]], w: 40 },
      { pts: [[545, 317, 1], [545, 150, 1]], w: 40 },
      { pts: [[470, 92, 1], [318, 92, 2]], w: 36 },
      { pts: [[300, 74, 2], [300, 118, 2]], w: 36 },
      { pts: [[480, 244, 1], [318, 244, 2]], w: 24 },
      { pts: [[300, 256, 2], [300, 224, 2]], w: 36 },
    ],
    drops: [[480, 256, 318, 256]],
    posts: [[150, 120], [120, 200]],
    sand: [[150, 220, 26]],
    boxes: [[300, 40]],
  },
];

/** Where each hole sits on the ring: its cell (column, row), how far it's turned (degrees, clockwise on the map) and its base height. */
const RING: { c: number; r: number; turn: number; base: number }[] = [
  { c: 0, r: 0, turn: 0, base: 1 },
  { c: 1, r: 0, turn: 0, base: 0 },
  { c: 2, r: 0, turn: 0, base: 0 },
  { c: 2, r: 1, turn: 90, base: 0 },
  { c: 2, r: 2, turn: 90, base: 0 },
  { c: 1, r: 2, turn: 180, base: 0 },
  { c: 0, r: 2, turn: 180, base: 0 },
  { c: 0, r: 1, turn: 0, base: 0.5 },
  { c: 1, r: 1, turn: 90, base: 1.5 },
];
/** Distance between ring cells (a plan is 36 × 20.4). */
const CELL = 40;

function place(pl: Plan, i: number): HoleDef {
  const rg = RING[i];
  const a = (-rg.turn * Math.PI) / 180;
  const ca = Math.round(Math.cos(a) * 1e6) / 1e6;
  const sa = Math.round(Math.sin(a) * 1e6) / 1e6;
  const cx = (rg.c - 1) * CELL;
  const cy = (1 - rg.r) * CELL + 80;
  const r6 = (v: number) => Math.round(v * 1e4) / 1e4;
  const at = (px: number, py: number): P => {
    const lx = (px - 300) * K;
    const ly = (170 - py) * K;
    return { x: r6(cx + lx * ca - ly * sa), y: r6(cy + lx * sa + ly * ca) };
  };
  const deg = (d: number) => {
    // a plan heading (degrees, x right, y down = clockwise) to a world heading
    const w = -d - rg.turn;
    return ((w % 360) + 360) % 360;
  };
  const z = (lv: number) => r6(rg.base + (LV[lv] ?? lv));
  const box = (x0: number, y0: number, x1: number, y1: number, hz: number): Piece => {
    const wide = x1 - x0 >= y1 - y0;
    const [p, q] = wide ? [at(x0, (y0 + y1) / 2), at(x1, (y0 + y1) / 2)] : [at((x0 + x1) / 2, y0), at((x0 + x1) / 2, y1)];
    return { pts: [[p.x, p.y, hz], [q.x, q.y, hz]], w: r6((wide ? y1 - y0 : x1 - x0) * K), box: 0.5 };
  };
  const pieces: Piece[] = [
    ...pl.tiers.map(([lv, x0, y0, x1, y1]) => box(x0, y0, x1, y1, Number.isInteger(lv) ? z(lv) : r6(rg.base + lv))),
    ...(pl.ramps ?? []).map((rp, ri) => {
      // each stretch reaches OV past an end into what it meets there at the same height (a level or another ramp),
      // so they overlap with no seam and no step; an end that meets nothing (or a lower level) stays put
      const [[ax, ay, la], [bx, by, lb]] = rp.pts;
      const L = Math.hypot(bx - ax, by - ay) || 1;
      const ux = ((bx - ax) / L) * OV;
      const uy = ((by - ay) / L) * OV;
      const meets = (x: number, y: number, lv: number) =>
        pl.tiers.some(([tl, x0, y0, x1, y1]) => tl === lv && x >= x0 && x <= x1 && y >= y0 && y <= y1) ||
        (pl.ramps ?? []).some((o, oi) => {
          if (oi === ri) return false;
          const [[px, py, pa], [qx, qy, pb]] = o.pts;
          const l = Math.hypot(qx - px, qy - py) || 1;
          const t = ((x - px) * (qx - px) + (y - py) * (qy - py)) / (l * l);
          if (t < 0 || t > 1) return false;
          const d = Math.abs((x - px) * (qy - py) - (y - py) * (qx - px)) / l;
          return d <= o.w / 2 && Math.abs(pa + (pb - pa) * t - lv) < 0.2;
        });
      const pt = (x: number, y: number, lv: number): [number, number, number] => {
        const q = at(x, y);
        return [q.x, q.y, z(lv)];
      };
      const pts: [number, number, number][] = [pt(ax, ay, la), pt(bx, by, lb)];
      if (meets(ax - ux, ay - uy, la)) pts.unshift(pt(ax - ux, ay - uy, la));
      if (meets(bx + ux, by + uy, lb)) pts.push(pt(bx + ux, by + uy, lb));
      return { pts, w: r6(rp.w * K), box: 0.3 };
    }),
    ...(pl.slopes ?? []).map((sl) => {
      const [[ax, ay, ha], [bx, by, hb]] = sl.pts;
      const L = Math.hypot(bx - ax, by - ay) || 1;
      const ux = ((bx - ax) / L) * OV;
      const uy = ((by - ay) / L) * OV;
      const pt = (x: number, y: number, hz: number): [number, number, number] => {
        const q = at(x, y);
        return [q.x, q.y, r6(rg.base + hz)];
      };
      return { pts: [pt(ax, ay, ha), pt(bx, by, hb), pt(bx + ux, by + uy, hb)], w: r6(sl.w * K), box: 0.5 };
    }),
  ];
  const rect = ([x0, y0, x1, y1]: [number, number, number, number]) => {
    const c = at((x0 + x1) / 2, (y0 + y1) / 2);
    const wide = x1 - x0 >= y1 - y0;
    return { x: c.x, y: c.y, hx: r6(((wide ? x1 - x0 : y1 - y0) * K) / 2), hy: r6(((wide ? y1 - y0 : x1 - x0) * K) / 2), deg: deg(wide ? 0 : 90) };
  };
  const swap = rg.turn % 180 !== 0;
  const def: HoleDef = {
    id: "c" + (i + 1),
    par: pl.par,
    levels: true,
    tee: at(...pl.tee),
    cup: at(...pl.cup),
    pieces,
    drops: (pl.drops ?? []).map(([x0, y0, x1, y1]) => ({ a: at(x0, y0), b: at(x1, y1) })),
    posts: (pl.posts ?? []).map(([x, y]) => at(x, y)),
    rocks: [...(pl.rocks ?? []), ...(pl.arches ?? []).flatMap(([x, y, span]): [number, number, number][] => [[x - span / 2, y, 0.55], [x + span / 2, y, 0.55]])].map(([x, y, r]) => ({ ...at(x, y), r })),
    sand: (pl.sand ?? []).map(([x, y, r]) => ({ ...at(x, y), r: r6(r * K) })),
    gravel: (pl.gravel ?? []).map(rect),
    pads: (pl.pads ?? []).map(([x, y, d]) => ({ ...at(x, y), r: 0.9, deg: deg(-d) })),
    jumps: (pl.jumps ?? []).map(([x, y, d, hx, hy]) => ({ ...at(x, y), deg: deg(-d), hx: r6(hx * K), hy: r6(hy * K) })),
    boxes: (pl.boxes ?? []).map(([x, y]) => at(x, y)),
    blocks: (pl.blocks ?? []).map(([x, y, hx, hy, d]) => ({ ...at(x, y), hx: r6(hx * K), hy: r6(hy * K), deg: deg(-d) })),
    movers: (pl.movers ?? []).map((m) => ({ a: at(...m.a), b: at(...m.b), hx: swap ? m.hy : m.hx, hy: swap ? m.hx : m.hy, period: m.period, skin: m.skin })),
    // an arch stands on two rock pillars (solid, the ball bounces off them) and spans the gap between them
    arches: (pl.arches ?? []).map(([x, y, span]) => ({ ...at(x, y), span: r6(span * K), deg: deg(0), rise: 1.25 })),
  };
  if (pl.chasms) {
    const [x0, y0, x1, y1] = pl.chasms.r;
    const c = at((x0 + x1) / 2, (y0 + y1) / 2);
    // the chasm's length runs down the plan (its bridge goes across it, left to right on the plan)
    const br = pl.chasms.bridge;
    def.chasms = [
      {
        x: c.x,
        y: c.y,
        hx: r6(((y1 - y0) * K) / 2),
        hy: r6(((x1 - x0) * K) / 2),
        deg: deg(90),
        bridges: br ? [{ at: r6((br[0] - (y0 + y1) / 2) * K), w: r6(br[1] * K) }] : [],
      },
    ];
  }
  return def;
}

/** The plan headings above are in plan degrees (0 = right, 90 = up the plan). */
export const CANYON_PLANS = PLANS;
export const CANYON_MESAS: Hole[] = PLANS.map((pl, i) => compile(place(pl, i)));
