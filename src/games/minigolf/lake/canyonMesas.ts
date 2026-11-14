/**
 * Canyon Mesas: 9 puzzle holes on stacked red-rock mesas (Nov 2026, reworked 14 Nov: Shoaib, "geometric shapes, no
 * slopes, motion obstacles like Putt Party"). Every level is a plain rectangle with square corners, so the striped
 * kerbs run straight and enclose it; levels only step DOWN (a gap in a step's kerb is a drop line the ball rolls off),
 * and the play comes from spinners, carts and boulders on rails, potholes (chasms) and bumpers. The holes ring a
 * central summit (hole 9).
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
export type Plan = {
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
  /** Rolling ground: one straight, square-cornered field whose centre line rises and falls ([x, y, height in units]). */
  hills?: { pts: [number, number, number][]; w: number }[];
  drops?: [number, number, number, number][];
  posts?: Pt[];
  rocks?: [number, number, number][];
  sand?: [number, number, number][];
  gravel?: [number, number, number, number][];
  pads?: [number, number, number][];
  jumps?: [number, number, number, number, number][];
  chasms?: { r: [number, number, number, number]; bridge?: [number, number] }[];
  /** Spinners: [x, y, arm length (plan), ticks a turn, 1 anticlockwise / -1 clockwise]. */
  spinners?: [number, number, number, number, number][];
  movers?: { a: Pt; b: Pt; hx: number; hy: number; period: number; skin?: "cart" | "boulder" | "weed" | "mower" | "snowball" | "snowman" }[];
  /** Ice sheets: [x0, y0, x1, y1] (the ball slides across them). */
  ice?: [number, number, number, number][];
  /** Windmills: [x, y, heading of the way through (plan degrees, 90 = up the plan), half width in units, ticks a turn]. */
  mills?: [number, number, number, number, number][];
  arches?: [number, number, number][];
  boxes?: Pt[];
  /** Maze walls: straight wall segments [x0, y0, x1, y1] (solid blocks, 12 plan units thick). */
  walls?: [number, number, number, number][];
  /** Solid blocks: [x, y, half length, half width, heading in plan degrees]. */
  blocks?: [number, number, number, number, number][];
};

const PLANS: Plan[] = [
  // 1 Trailhead: off the top step through the gap in its kerb, past the spinner to the cup
  {
    par: 2,
    tee: [70, 170],
    cup: [490, 170],
    tiers: [
      [1, 20, 30, 300, 312],
      [0, 282, 30, 580, 312],
    ],
    drops: [[300, 115, 300, 225]],
    spinners: [[395, 170, 62, 330, 1]],
    sand: [[500, 75, 28]],
    posts: [[200, 90], [200, 250]],
    boxes: [[150, 270]],
  },
  // 2 Switchback: three steps down, a gap in each kerb at opposite ends; the middle gaps are shorter but guarded
  {
    par: 3,
    tee: [80, 70],
    cup: [480, 262],
    tiers: [
      [2, 20, 30, 580, 112],
      [1, 20, 94, 580, 212],
      [0, 20, 194, 580, 312],
    ],
    drops: [
      [480, 112, 560, 112],
      [280, 112, 330, 112],
      [40, 212, 120, 212],
      [400, 212, 450, 212],
    ],
    movers: [{ a: [370, 186], b: [480, 186], hx: 0.9, hy: 0.45, period: 240, skin: "cart" }],
    spinners: [[305, 150, 40, 300, -1]],
    gravel: [[150, 245, 240, 290]],
    boxes: [[200, 150]],
  },
  // 3 Twin Arches: across the plank bridge over the big pothole, or round it past the small ones
  {
    par: 3,
    tee: [70, 172],
    cup: [520, 174],
    tiers: [[1, 20, 30, 580, 312]],
    chasms: [
      { r: [200, 105, 400, 245], bridge: [174, 26] },
      { r: [120, 40, 160, 80] },
      { r: [440, 262, 480, 302] },
      { r: [440, 40, 480, 80] },
      { r: [120, 262, 160, 302] },
    ],
    arches: [[255, 72, 70], [355, 72, 70]],
    spinners: [[460, 174, 44, 280, 1]],
    sand: [[300, 285, 22]],
    boxes: [[300, 60]],
  },
  // 4 Mine Cart Crossing: drop off the loading dock and time your putt between the two carts
  {
    par: 3,
    tee: [80, 170],
    cup: [520, 172],
    tiers: [
      [1, 20, 30, 190, 312],
      [0, 172, 30, 580, 312],
    ],
    drops: [[190, 120, 190, 222]],
    movers: [
      { a: [300, 52], b: [300, 290], hx: 0.85, hy: 1.3, period: 300, skin: "cart" },
      { a: [420, 290], b: [420, 52], hx: 0.85, hy: 1.3, period: 260, skin: "cart" },
    ],
    posts: [[240, 60], [240, 282]],
    gravel: [[470, 260, 560, 300]],
    boxes: [[360, 170]],
  },
  // 5 The Bowl: a sunken pit with a ring of stone round the cup; the gap in the ring faces away from the tee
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
    blocks: [[375, 127, 25, 6, 135], [330, 108, 25, 6, 0], [285, 127, 25, 6, 45], [266, 172, 25, 6, 90], [285, 217, 25, 6, 135], [330, 236, 25, 6, 0], [375, 217, 25, 6, 45]],
    posts: [[250, 95], [250, 249], [425, 95], [425, 249]],
    sand: [[110, 282, 26]],
    boxes: [[500, 100]],
  },
  // 6 Mesa Hop: fly the canyon off the pad and the jump, or take the narrow bridge past the spinner
  {
    par: 2,
    tee: [70, 150],
    cup: [510, 150],
    tiers: [[1, 20, 30, 580, 300]],
    chasms: [{ r: [250, 30, 350, 300], bridge: [262, 30] }],
    pads: [[160, 150, 0]],
    jumps: [[232, 150, 0, 18, 24]],
    spinners: [[405, 262, 46, 300, -1]],
    sand: [[500, 75, 26]],
    posts: [[470, 215]],
    boxes: [[130, 262]],
  },
  // 7 Rattlesnake Pass: out along the top lane and back along the bottom one, banking off the corner bumper, or
  // through the gap in the ridge when the boulder rolls clear
  {
    par: 4,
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
  // 8 Pinball Canyon: drop off the apron onto the table, where bumpers and two spinners guard the cup
  {
    par: 2,
    tee: [300, 290],
    cup: [300, 55],
    tiers: [
      [1, 90, 232, 510, 322],
      [0, 90, 20, 510, 250],
    ],
    drops: [[230, 232, 370, 232]],
    spinners: [
      [195, 120, 46, 280, 1],
      [405, 120, 46, 280, -1],
    ],
    posts: [[300, 140], [255, 185], [345, 185], [300, 100]],
    sand: [[140, 290, 24]],
    boxes: [[460, 290]],
  },
  // 9 Summit: off the summit through the gap in its kerb, past the spinner and round under the summit to the next gap,
  // then past the boulder to the cup on the canyon floor
  {
    par: 4,
    tee: [250, 170],
    cup: [130, 306],
    tiers: [
      [0, 20, 20, 580, 330],
      [1, 90, 60, 510, 282],
      [2, 200, 110, 400, 232],
    ],
    drops: [
      [200, 118, 200, 224],
      [230, 282, 380, 282],
    ],
    spinners: [[120, 120, 30, 280, 1]],
    // a boulder rolling up and down the floor beside the summit, across the way to the cup
    movers: [{ a: [200, 287], b: [200, 325], hx: 0.55, hy: 0.55, period: 280, skin: "boulder" }],
    posts: [[150, 120], [120, 200]],
    sand: [[300, 255, 18]],
    boxes: [[300, 40]],
  },
];

/** Where each hole sits on the ring: its cell (column, row), how far it's turned (degrees, clockwise on the map) and its base height. */
export type Ring = { c: number; r: number; turn: number; base: number }[];
const RING: Ring = [
  { c: 0, r: 0, turn: 0, base: 1 },
  { c: 1, r: 0, turn: 0, base: 0 },
  { c: 2, r: 0, turn: 0, base: 0 },
  { c: 2, r: 1, turn: 0, base: 0 },
  { c: 2, r: 2, turn: 0, base: 0 },
  { c: 1, r: 2, turn: 180, base: 0 },
  { c: 0, r: 2, turn: 180, base: 0 },
  { c: 0, r: 1, turn: 0, base: 0.5 },
  { c: 1, r: 1, turn: 0, base: 1.5 },
];
/** Distance between ring cells (a plan is 36 × 20.4). */
const CELL = 40;
/** Canyon Mesas packs its holes close together (Shoaib, 14 Nov 2026): every hole lies the same way, a short gap apart. */
const CANYON_CELL: [number, number] = [37.5, 21.5];

/** A plan turned and placed on its ring cell (`prefix` + number is the hole's id). */
export function place(pl: Plan, i: number, ring: Ring = RING, prefix = "c", cell: [number, number] = [CELL, CELL]): HoleDef {
  const rg = ring[i];
  const a = (-rg.turn * Math.PI) / 180;
  const ca = Math.round(Math.cos(a) * 1e6) / 1e6;
  const sa = Math.round(Math.sin(a) * 1e6) / 1e6;
  const cx = (rg.c - 1) * cell[0];
  const cy = (1 - rg.r) * cell[1] + 80;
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
    return { pts: [[p.x, p.y, hz], [q.x, q.y, hz]], w: r6((wide ? y1 - y0 : x1 - x0) * K), box: 0.02 };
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
    ...(pl.hills ?? []).map((hl) => ({
      pts: hl.pts.map(([x, y, hz]): [number, number, number] => {
        const q = at(x, y);
        return [q.x, q.y, r6(rg.base + hz)];
      }),
      w: r6(hl.w * K),
      box: 0.02,
    })),
  ];
  const rect = ([x0, y0, x1, y1]: [number, number, number, number]) => {
    const c = at((x0 + x1) / 2, (y0 + y1) / 2);
    const wide = x1 - x0 >= y1 - y0;
    return { x: c.x, y: c.y, hx: r6(((wide ? x1 - x0 : y1 - y0) * K) / 2), hy: r6(((wide ? y1 - y0 : x1 - x0) * K) / 2), deg: deg(wide ? 0 : 90) };
  };
  const swap = rg.turn % 180 !== 0;
  const def: HoleDef = {
    id: prefix + (i + 1),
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
    ice: (pl.ice ?? []).map(rect),
    pads: (pl.pads ?? []).map(([x, y, d]) => ({ ...at(x, y), r: 0.9, deg: deg(-d) })),
    jumps: (pl.jumps ?? []).map(([x, y, d, hx, hy]) => ({ ...at(x, y), deg: deg(-d), hx: r6(hx * K), hy: r6(hy * K) })),
    boxes: (pl.boxes ?? []).map(([x, y]) => at(x, y)),
    mills: (pl.mills ?? []).map(([x, y, d, span, period]) => ({ ...at(x, y), deg: deg(-d), span, period })),
    spinners: (pl.spinners ?? []).map(([x, y, len, period, dir]) => ({ ...at(x, y), len: r6(len * K), period, arms: 2, dir })),
    blocks: [
      ...(pl.blocks ?? []),
      // a wall is a block along its segment, reaching half its thickness past each end (so corners close)
      ...(pl.walls ?? []).map(([x0, y0, x1, y1]): [number, number, number, number, number] => {
        const L = Math.hypot(x1 - x0, y1 - y0);
        return [(x0 + x1) / 2, (y0 + y1) / 2, L / 2 + 6, 6, (-Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI];
      }),
    ].map(([x, y, hx, hy, d]) => ({ ...at(x, y), hx: r6(hx * K), hy: r6(hy * K), deg: deg(-d) })),
    movers: (pl.movers ?? []).map((m) => ({ a: at(...m.a), b: at(...m.b), hx: swap ? m.hy : m.hx, hy: swap ? m.hx : m.hy, period: m.period, skin: m.skin })),
    // an arch stands on two rock pillars (solid, the ball bounces off them) and spans the gap between them
    arches: (pl.arches ?? []).map(([x, y, span]) => ({ ...at(x, y), span: r6(span * K), deg: deg(0), rise: 1.25 })),
  };
  if (pl.chasms) {
    // each pothole's length runs down the plan (a bridge goes across it, left to right on the plan)
    def.chasms = pl.chasms.map(({ r: [x0, y0, x1, y1], bridge: br }) => {
      const c = at((x0 + x1) / 2, (y0 + y1) / 2);
      return {
        x: c.x,
        y: c.y,
        hx: r6(((y1 - y0) * K) / 2),
        hy: r6(((x1 - x0) * K) / 2),
        deg: deg(90),
        bridges: br ? [{ at: r6((br[0] - (y0 + y1) / 2) * K), w: r6(br[1] * K) }] : [],
      };
    });
  }
  return def;
}

/** The plan headings above are in plan degrees (0 = right, 90 = up the plan). */
export const CANYON_PLANS = PLANS;
export const CANYON_MESAS: Hole[] = PLANS.map((pl, i) => compile(place(pl, i, RING, "c", CANYON_CELL)));
