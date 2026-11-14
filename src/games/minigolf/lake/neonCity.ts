/**
 * Neon City (Midnight): 9 maze holes floating over a midnight grid, with a city skyline far away (reworked 14 Nov 2026,
 * Shoaib: "keep it geometric and straight, add mazes"). Same plans and rules as Canyon Mesas (`place` in
 * canyonMesas.ts): every level is a plain rectangle with square corners and straight kerbs, levels only step down
 * through gaps in a step's kerb, and the walls inside are maze walls. The play comes from the maze plus spinners,
 * sliding laser bars, speed pads, slow goo (sand in the engine) and bumpers. Pars come from the checker (scripts
 * outside the repo, using brain.ts).
 */
import { compile, type Hole } from "./engine";
import { place, type Plan, type Ring } from "./canyonMesas";

const PLANS: Plan[] = [
  // 1 Launch Pad: round the two walls, through the speed pad, past the spinner
  {
    par: 3,
    tee: [70, 170],
    cup: [520, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [200, 30, 200, 205],
      [380, 135, 380, 312],
    ],
    spinners: [[465, 250, 40, 300, 1]],
    movers: [{ a: [520, 40], b: [520, 115], hx: 1.0, hy: 0.3, period: 230 }],
    pads: [[110, 260, 0]],
    sand: [[290, 170, 24]],
    posts: [[290, 265], [460, 120]],
    boxes: [[300, 85]],
  },
  // 2 Grid Maze: three walls with doors that don't line up; over the top past the spinner or under it past the laser bar
  {
    par: 4,
    tee: [60, 170],
    cup: [540, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [150, 30, 150, 135],
      [150, 205, 150, 312],
      [300, 95, 300, 245],
      [450, 30, 450, 135],
      [450, 205, 450, 312],
    ],
    spinners: [[375, 62, 28, 280, 1]],
    movers: [{ a: [375, 255], b: [375, 292], hx: 1.1, hy: 0.3, period: 200 }],
    posts: [[225, 170], [375, 170], [520, 70]],
    sand: [[225, 270, 18]],
    pads: [[75, 250, 0]],
    boxes: [[520, 280]],
  },
  // 3 Step Down: a little maze on the top step, a gap in its kerb, and a spinner guarding the cup below
  {
    par: 4,
    tee: [60, 270],
    cup: [530, 170],
    tiers: [
      [1, 20, 30, 330, 312],
      [0, 312, 30, 580, 312],
    ],
    walls: [
      [120, 30, 120, 220],
      [230, 120, 230, 312],
    ],
    drops: [[330, 135, 330, 205]],
    spinners: [[445, 170, 48, 300, -1]],
    movers: [{ a: [500, 270], b: [500, 300], hx: 1.2, hy: 0.3, period: 180 }],
    posts: [[400, 70], [400, 270], [175, 170]],
    sand: [[530, 80, 18]],
    boxes: [[175, 75]],
  },
  // 4 Laser Lanes: out along the top lane and back along the bottom one, timing the laser bar in each; bank off the
  // bumper at the turn
  {
    par: 4,
    tee: [60, 100],
    cup: [60, 245],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [[20, 170, 500, 170]],
    movers: [
      { a: [300, 50], b: [300, 150], hx: 1.2, hy: 0.3, period: 210 },
      { a: [250, 292], b: [250, 190], hx: 1.2, hy: 0.3, period: 240 },
    ],
    pads: [[420, 245, 180]],
    posts: [[540, 120], [150, 225], [430, 80]],
    sand: [[200, 60, 16], [480, 285, 14]],
    boxes: [[150, 100]],
  },
  // 5 Spin Cycle: the cup sits in a walled room; the side door has a spinner just inside, the top door is narrow
  {
    par: 3,
    tee: [60, 170],
    cup: [330, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [200, 90, 345, 90],
      [385, 90, 420, 90],
      [200, 250, 420, 250],
      [200, 90, 200, 145],
      [200, 195, 200, 250],
      [420, 90, 420, 250],
    ],
    spinners: [
      [250, 170, 32, 260, 1],
      [500, 170, 42, 300, -1],
    ],
    movers: [{ a: [120, 50], b: [120, 290], hx: 0.9, hy: 0.3, period: 260 }],
    posts: [[365, 60], [300, 280]],
    sand: [[500, 280, 20], [390, 225, 14]],
    boxes: [[500, 60]],
  },
  // 6 Pinball Drop: two gaps in the top step's kerb onto a lower floor full of bumpers
  {
    par: 3,
    tee: [300, 80],
    cup: [300, 278],
    tiers: [
      [1, 20, 30, 580, 140],
      [0, 20, 122, 580, 312],
    ],
    drops: [
      [90, 140, 195, 140],
      [405, 140, 510, 140],
    ],
    posts: [[200, 200], [300, 205], [400, 200], [250, 245], [350, 245]],
    spinners: [[110, 250, 40, 280, 1], [490, 250, 40, 280, -1]],
    movers: [
      { a: [100, 112], b: [185, 112], hx: 0.55, hy: 0.3, period: 200 },
      { a: [500, 112], b: [415, 112], hx: 0.55, hy: 0.3, period: 230 },
    ],
    pads: [[60, 85, -90], [540, 85, -90]],
    boxes: [[560, 290]],
  },
  // 7 Goo Maze: the long way round the walls, or the short cut through the goo in the door
  {
    par: 3,
    tee: [70, 80],
    cup: [520, 250],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [180, 30, 180, 120],
      [180, 165, 180, 240],
      [360, 100, 360, 312],
    ],
    sand: [[180, 142, 24], [450, 205, 16]],
    pads: [[270, 280, 0]],
    spinners: [[460, 120, 40, 300, -1]],
    movers: [{ a: [270, 120], b: [270, 230], hx: 1.1, hy: 0.3, period: 220 }],
    posts: [[90, 200], [540, 300]],
    boxes: [[270, 70]],
  },
  // 8 Turnstile: straight down through two doors, each with a turnstile spinning in it, or round the ends
  {
    par: 3,
    tee: [300, 60],
    cup: [300, 280],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [60, 120, 270, 120],
      [330, 120, 540, 120],
      [20, 220, 270, 220],
      [330, 220, 580, 220],
    ],
    spinners: [
      [300, 120, 26, 260, 1],
      [300, 220, 26, 240, -1],
    ],
    posts: [[150, 170], [450, 170], [200, 270], [400, 270]],
    movers: [
      { a: [38, 140], b: [38, 200], hx: 0.6, hy: 0.3, period: 200 },
      { a: [562, 200], b: [562, 140], hx: 0.6, hy: 0.3, period: 220 },
    ],
    sand: [[300, 170, 18]],
    boxes: [[500, 60]],
  },
  // 9 Skyline: down three steps: a maze on the top, a spinner on the middle, a laser bar on the bottom
  {
    par: 4,
    tee: [60, 60],
    cup: [520, 70],
    tiers: [
      [2, 20, 30, 220, 312],
      [1, 202, 30, 420, 312],
      [0, 402, 30, 580, 312],
    ],
    walls: [[120, 30, 120, 225]],
    posts: [[170, 110], [70, 270]],
    sand: [[310, 270, 16], [330, 70, 16]],
    drops: [
      [220, 235, 220, 300],
      [420, 230, 420, 300],
    ],
    spinners: [[310, 170, 44, 300, 1]],
    movers: [{ a: [490, 130], b: [490, 210], hx: 1.4, hy: 0.3, period: 220 }],
    boxes: [[60, 270]],
  },
];

/** Every hole flat on its own cell of a 3 × 3 grid, none turned (the laser bars slide along their own length). */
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

export const NEON_PLANS = PLANS;
/** Close together: a plan is about 34 × 17 units, so the cells leave a short gap between neighbours. */
export const NEON_CITY: Hole[] = PLANS.map((pl, i) => compile(place(pl, i, RING, "n", [37, 20.5])));
