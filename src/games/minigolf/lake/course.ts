/**
 * Lily Lake: 18 holes on one map. Each hole is drawn here around its own tee (y = forward), then the
 * layout puts them one after another up the lake, each a short walk past the last cup, so the next hole
 * is always in view. Pars come from the checker (scripts outside the repo, using brain.ts): the fewest
 * strokes with putts that still work when the aim is a little off, at most moments for mills and logs.
 */
import { compile, type HoleDef, type Hole, type P } from "./engine";

export type Local = Omit<HoleDef, "id">;

const LOCAL: Local[] = [
  // 1 First Putt: straight, one idea: line and power
  { par: 2, tee: { x: 0, y: 0 }, cup: { x: 0, y: 13.5 }, pieces: [{ pts: [[0, -1], [0, 15]] }] },
  // 2 Lily Bend: a corner to the right
  { par: 2, tee: { x: 0, y: 0 }, cup: { x: 7, y: 10 }, pieces: [{ pts: [[0, -1], [0, 10], [8.4, 10]] }] },
  // 3 Plank Bridge: a narrow bridge between two greens
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 15 },
    pieces: [{ pts: [[0, -1], [0, 4]] }, { pts: [[0, 4], [0, 12]], w: 2.2, kind: "bridge" }, { pts: [[0, 12], [0, 16.5]] }],
    boxes: [{ x: 0, y: 8 }],
  },
  // 4 Bumper Bend: an S with red bumpers
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 25 },
    pieces: [{ pts: [[0, -1], [0, 6], [5, 11], [5, 18], [0, 23], [0, 26.5]] }],
    posts: [{ x: 2.6, y: 9.6 }, { x: 4.6, y: 15 }, { x: 2.2, y: 21.6 }],
  },
  // 5 Little Hill: over a hump, so the power has to be just right
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 16.8 },
    pieces: [{ pts: [[0, -1, 0], [0, 4, 0], [0, 7.5, 0.7], [0, 10.5, 0.7], [0, 14, 0], [0, 18.3, 0]] }],
  },
  // 6 Sand Trap: a dogleg with sand on the corner and by the cup
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 11, y: 16 },
    pieces: [{ pts: [[0, -1], [0, 12], [8, 16], [12.4, 16]], w: 3.4 }],
    sand: [
      { x: -0.4, y: 14.6, r: 1.4 },
      { x: 9.4, y: 17.3, r: 0.8 },
    ],
    boxes: [{ x: 4.2, y: 13.6 }],
  },
  // 7 The Windmill: time it through the gap
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 16.5 },
    pieces: [{ pts: [[0, -1], [0, 18]] }],
    mills: [{ x: 0, y: 9, deg: 90, span: 1.9, period: 300 }],
  },
  // 8 Log Tunnel: the long way round the U, or the hollow log on the left
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 9, y: 1.4 },
    pieces: [{ pts: [[0, -1], [0, 12], [9, 12], [9, 0]] }, { pts: [[0, 6], [-3, 6]], w: 1.6 }],
    tubes: [{ a: { x: -2.2, y: 6 }, adeg: 180, b: { x: 9, y: 7 }, deg: 270 }],
  },
  // 9 Lily Pond: a wide green with water on it
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0.9, y: 15.2 },
    pieces: [{ pts: [[0, 0.5], [0, 15.5]], w: 6 }],
    ponds: [
      { x: -1.2, y: 6.6, r: 1.1 },
      { x: 1.6, y: 9.6, r: 1.0 },
      { x: -0.8, y: 12.6, r: 0.8 },
    ],
    boxes: [{ x: -1.9, y: 10 }],
  },
  // 10 Speed Lane: pads carry you up to a raised green
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 4, y: 26 },
    pieces: [{ pts: [[0, -1, 0], [0, 6, 0], [0, 16, 1.6], [0, 20, 1.6], [4, 24, 1.6], [4, 27.5, 1.6]] }],
    pads: [
      { x: 0, y: 8, r: 0.8, deg: 90 },
      { x: 0, y: 12.5, r: 0.8, deg: 90 },
    ],
  },
  // 11 Zig Zag: three tight turns
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 6, y: 19.4 },
    pieces: [{ pts: [[0, -1], [0, 5], [6, 9], [0, 13], [6, 17], [6, 20.8]], w: 3 }],
    posts: [{ x: 3, y: 7.2 }, { x: 3, y: 14.8 }],
    boxes: [{ x: 1.4, y: 12.4 }],
  },
  // 12 Island Green: a long thin bridge to a round green
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 16 },
    pieces: [{ pts: [[0, -1], [0, 6]] }, { pts: [[0, 6], [0, 13.6]], w: 1.8, kind: "bridge" }, { pts: [[0, 15.4], [0, 16.6]], w: 6 }],
    posts: [{ x: -1.6, y: 17.4 }, { x: 1.6, y: 17.4 }],
  },
  // 13 Twin Mills: two windmills out of step
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 23 },
    pieces: [{ pts: [[0, -1], [0, 24.5]] }],
    mills: [
      { x: 0, y: 8, deg: 90, span: 1.9, period: 300 },
      { x: 0, y: 16, deg: 90, span: 1.9, period: 240, phase: 90 },
    ],
    boxes: [{ x: 0.9, y: 12 }],
  },
  // 14 Slick Dock: wet planks, the ball hardly slows
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 10, y: 21 },
    pieces: [{ pts: [[0, -1], [0, 6]] }, { pts: [[0, 6], [0, 14], [6, 18]], w: 3, kind: "ice" }, { pts: [[6, 18], [10, 18], [10, 22.4]] }],
  },
  // 15 The Valley: a lane into a round lily-flower bowl; every petal slopes down to the cup in the middle
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 13.2 },
    pieces: [
      { pts: [[0, -1, 0.4], [0, 10.2, 0.4]] },
      // six petals from the cup outwards, each rising to the rim
      ...[30, 90, 150, 210, 270, 330].map((deg) => ({
        pts: [
          [0, 13.2, 0],
          [Math.round(Math.cos((deg * Math.PI) / 180) * 3000) / 1000, Math.round((13.2 + Math.sin((deg * Math.PI) / 180) * 3) * 1000) / 1000, 0.4],
        ] as [number, number, number][],
        w: 2.4,
      })),
    ],
    sand: [{ x: 0, y: 15.9, r: 0.6 }],
  },
  // 16 Rolling Logs: logs slide across the lane
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 19 },
    pieces: [{ pts: [[0, -1], [0, 20.5]] }],
    movers: [
      { a: { x: -0.75, y: 7 }, b: { x: 0.75, y: 7 }, hx: 0.85, hy: 0.25, period: 240 },
      { a: { x: 0.75, y: 13 }, b: { x: -0.75, y: 13 }, hx: 0.85, hy: 0.25, period: 300, phase: 70 },
    ],
    boxes: [{ x: -1, y: 10 }],
  },
  // 17 The Long Way: up a hill, round the bend and down again
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 14, y: 28.5 },
    pieces: [{ pts: [[0, -1, 0], [0, 10, 0], [0, 14, 0.8], [0, 18, 0.8], [8, 22, 0.8], [14, 22, 0.8], [14, 25, 0], [14, 30, 0]] }],
    sand: [{ x: 7.4, y: 23.6, r: 0.9 }],
    posts: [{ x: 13.4, y: 27 }],
  },
  // 18 Grand Finale: a windmill, a bend, then a pad up to the last green
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: -6, y: 23.5 },
    pieces: [{ pts: [[0, -1, 0], [0, 10, 0], [-6, 14, 0], [-6, 17, 0], [-6, 21, 1], [-6, 25, 1]] }],
    mills: [{ x: 0, y: 6, deg: 90, span: 1.9, period: 270 }],
    pads: [{ x: -6, y: 16, r: 0.8, deg: 90 }],
    boxes: [{ x: -3, y: 12.6 }],
  },
];

function shift(d: Local, ox: number, oy: number, id: string): HoleDef {
  const sp = (p: P) => ({ x: p.x + ox, y: p.y + oy });
  return {
    id,
    par: d.par,
    tee: sp(d.tee),
    cup: sp(d.cup),
    pieces: d.pieces.map((pc) => ({ ...pc, pts: pc.pts.map(([x, y, z]) => [x + ox, y + oy, z] as [number, number, number?]) })),
    posts: d.posts?.map(sp),
    sand: d.sand?.map((c) => ({ ...c, ...sp(c) })),
    ponds: d.ponds?.map((c) => ({ ...c, ...sp(c) })),
    mills: d.mills?.map((m) => ({ ...m, ...sp(m) })),
    movers: d.movers?.map((m) => ({ ...m, a: sp(m.a), b: sp(m.b) })),
    tubes: d.tubes?.map((t) => ({ ...t, a: sp(t.a), b: sp(t.b) })),
    pads: d.pads?.map((p) => ({ ...p, ...sp(p) })),
    boxes: d.boxes?.map(sp),
    blocks: d.blocks?.map((b) => ({ ...b, ...sp(b) })),
    spinners: d.spinners?.map((b) => ({ ...b, ...sp(b) })),
    rocks: d.rocks?.map((b) => ({ ...b, ...sp(b) })),
    chasms: d.chasms?.map((b) => ({ ...b, ...sp(b) })),
    jumps: d.jumps?.map((b) => ({ ...b, ...sp(b) })),
    gravel: d.gravel?.map((b) => ({ ...b, ...sp(b) })),
    ice: d.ice?.map((b) => ({ ...b, ...sp(b) })),
    arches: d.arches?.map((b) => ({ ...b, ...sp(b) })),
  };
}

/**
 * Lay holes drawn around their own tees out one after another: each next tee a short way past the last cup, weaving
 * left and right, with `gap` of open space (water, or night air on Neon City) between one hole and the next.
 */
export function layoutCourse(holes: Local[], gap: number, prefix = ""): Hole[] {
  const out: Hole[] = [];
  let top = 0;
  holes.forEach((d, i) => {
    const local = compile({ ...d, id: "x" });
    // next tee a little to the side of the last cup, weaving left and right; keep the course near the middle
    const prevCup = out.length ? out[out.length - 1].cup : { x: 0, y: 0 };
    let tx = out.length ? prevCup.x + (i % 2 ? -3 : 3) : 0;
    const mid = (local.minX + local.maxX) / 2;
    if (tx + mid > 12) tx = 12 - mid;
    if (tx + mid < -12) tx = -12 - mid;
    const oy = out.length ? top + gap - local.minY : 0;
    const h = compile(shift(d, tx, oy, prefix + String(i + 1)));
    out.push(h);
    top = h.maxY;
  });
  return out;
}

export const LILY_LAKE: Hole[] = layoutCourse(LOCAL, 5.5);
export const COURSE_ID = "lily";
