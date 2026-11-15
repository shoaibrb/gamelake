/**
 * Hedgerow Park: the green garden course (Nov 2026, replacing Lily Lake; Shoaib: "lots of hedge mazes and obstacles").
 * 9 holes on the same plans and rules as Canyon Mesas (`place` in canyonMesas.ts): every lawn is a plain rectangle
 * with square corners, bordered by trimmed box hedges; lawns only step DOWN through gaps in a step's hedge; the walls
 * inside are hedge mazes. The play comes from the mazes plus sprinklers (spinners), lawnmowers on their runs
 * (movers), windmill gates, flower beds (sand: slow going), topiary bumpers (posts) and speed pads.
 * Pars come from the checker (scripts outside the repo, using brain.ts).
 */
import { compile, type Hole } from "./engine";
import { place, type Plan, type Ring } from "./canyonMesas";

const PLANS: Plan[] = [
  // 1 First Lawn: round two hedges, past the sprinkler
  {
    par: 3,
    tee: [70, 170],
    cup: [520, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [200, 30, 200, 200],
      [380, 140, 380, 312],
    ],
    spinners: [[290, 255, 26, 360, 1]],
    sand: [[470, 85, 24]],
    posts: [[470, 255]],
    boxes: [[300, 80]],
  },
  // 2 Windmill Gate: through the windmill in the hedge, or the long way round by the side doors
  {
    par: 2,
    tee: [300, 280],
    cup: [300, 70],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [60, 170, 268, 170],
      [332, 170, 540, 170],
    ],
    mills: [[300, 170, 90, 1.9, 300]],
    spinners: [[100, 100, 30, 280, -1]],
    sand: [[200, 90, 20], [400, 90, 20]],
    posts: [[230, 245], [370, 245], [500, 110]],
    boxes: [[520, 270]],
  },
  // 3 Hedge Maze: three hedges with gaps at alternate ends, stubs that make dead ends, and a narrow gap for the brave
  {
    par: 4,
    tee: [70, 70],
    cup: [530, 270],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [170, 30, 170, 235],
      [300, 105, 300, 192],
      [300, 222, 300, 312],
      [430, 30, 430, 235],
      [170, 170, 225, 170],
      [300, 150, 355, 150],
      [430, 100, 485, 100],
      [20, 150, 80, 150],
    ],
    posts: [[235, 270], [365, 70]],
    sand: [[510, 60, 18]],
    boxes: [[100, 270]],
  },
  // 4 Mower Lane: three lawnmowers cutting up and down across the way; time your putt between them
  {
    par: 3,
    tee: [60, 170],
    cup: [540, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [130, 30, 130, 110],
      [130, 230, 130, 312],
      [470, 30, 470, 110],
      [470, 230, 470, 312],
    ],
    movers: [
      { a: [210, 55], b: [210, 285], hx: 0.55, hy: 0.85, period: 260, skin: "mower" },
      { a: [300, 285], b: [300, 55], hx: 0.55, hy: 0.85, period: 220, skin: "mower" },
      { a: [390, 55], b: [390, 285], hx: 0.55, hy: 0.85, period: 280, skin: "mower" },
    ],
    pads: [[80, 260, 0]],
    sand: [[540, 60, 18]],
    boxes: [[60, 70]],
  },
  // 5 Sprinkler Square: the cup is in a hedged garden room, with a sprinkler inside and two outside
  {
    par: 3,
    tee: [60, 280],
    cup: [350, 120],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [200, 80, 400, 80],
      [200, 80, 200, 260],
      [400, 80, 400, 140],
      [400, 200, 400, 260],
      [200, 260, 270, 260],
      [330, 260, 400, 260],
    ],
    spinners: [
      [290, 200, 34, 260, 1],
      [120, 120, 40, 300, -1],
      [490, 230, 40, 280, 1],
    ],
    sand: [[500, 80, 22]],
    posts: [[490, 140], [300, 295]],
    boxes: [[60, 60]],
  },
  // 6 Rose Terrace: down three terraces through gaps in their hedges, past the roses and the mower at the bottom
  {
    par: 3,
    tee: [70, 170],
    cup: [520, 170],
    tiers: [
      [2, 20, 30, 200, 312],
      [1, 182, 30, 400, 312],
      [0, 382, 30, 580, 312],
    ],
    drops: [
      [200, 55, 200, 115],
      [200, 225, 200, 285],
      [400, 140, 400, 200],
    ],
    walls: [[290, 130, 290, 210]],
    sand: [[290, 80, 22], [290, 262, 22]],
    movers: [{ a: [455, 50], b: [455, 290], hx: 0.55, hy: 0.85, period: 260, skin: "mower" }],
    posts: [[110, 80], [110, 260]],
    boxes: [[540, 290]],
  },
  // 7 Topiary Twist: in and out of three hedges, banking off the topiary bumpers
  {
    par: 4,
    tee: [70, 80],
    cup: [530, 260],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [150, 30, 150, 205],
      [300, 135, 300, 312],
      [450, 30, 450, 205],
    ],
    posts: [[225, 85], [225, 255], [375, 80], [375, 250], [520, 120]],
    pads: [[225, 170, 90]],
    spinners: [[520, 200, 30, 260, -1]],
    sand: [[60, 270, 20]],
    boxes: [[375, 170]],
  },
  // 8 Greenhouse Run: out along the top lawn, off a gap in its hedge (the middle one has a mower sliding across it),
  // and back along the bottom lawn round the hedges
  {
    par: 3,
    tee: [60, 100],
    cup: [60, 250],
    tiers: [
      [1, 20, 30, 580, 170],
      [0, 20, 152, 580, 312],
    ],
    drops: [
      [480, 170, 560, 170],
      [255, 170, 345, 170],
    ],
    movers: [{ a: [250, 140], b: [350, 140], hx: 0.85, hy: 0.55, period: 220, skin: "mower" }],
    walls: [
      [150, 190, 150, 250],
      [300, 232, 300, 312],
      [450, 190, 450, 250],
    ],
    spinners: [[380, 255, 30, 260, 1]],
    sand: [[150, 100, 20]],
    boxes: [[540, 100]],
  },
  // 9 Grand Lawn: off the upper lawn through a gap, past the sprinklers, and through the windmill (or the narrow
  // side doors) to the cup
  {
    par: 4,
    tee: [300, 80],
    cup: [300, 285],
    tiers: [
      [1, 20, 30, 580, 150],
      [0, 20, 132, 580, 312],
    ],
    walls: [
      [150, 30, 150, 110],
      [450, 30, 450, 110],
      [60, 230, 268, 230],
      [332, 230, 540, 230],
    ],
    drops: [
      [60, 150, 140, 150],
      [460, 150, 540, 150],
    ],
    mills: [[300, 230, 90, 1.9, 280]],
    spinners: [
      [150, 190, 32, 280, 1],
      [450, 190, 32, 280, -1],
    ],
    posts: [[300, 180]],
    sand: [[90, 280, 18], [510, 280, 18]],
    boxes: [[300, 50]],
  },
];

/** Every hole lies the same way on a 3 × 3 grid, a short gap apart (the Grand Lawn in the middle, a step up). */
const RING: Ring = [
  { c: 0, r: 0, turn: 0, base: 0 },
  { c: 1, r: 0, turn: 0, base: 0 },
  { c: 2, r: 0, turn: 0, base: 0 },
  { c: 2, r: 1, turn: 0, base: 0 },
  { c: 2, r: 2, turn: 0, base: 0 },
  { c: 1, r: 2, turn: 0, base: 0 },
  { c: 0, r: 2, turn: 0, base: 0 },
  { c: 0, r: 1, turn: 0, base: 0 },
  { c: 1, r: 1, turn: 0, base: 1.5 },
];

export const HEDGEROW_PLANS = PLANS;
export const HEDGEROW_PARK: Hole[] = PLANS.map((pl, i) => compile(place(pl, i, RING, "g", [37, 20.5])));
