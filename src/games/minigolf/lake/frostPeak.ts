/**
 * Frost Peak: 9 winter holes (reworked 15 Nov 2026; Shoaib: "snowballs as obstacles and walking snowmen"). Same plans
 * and rules as Canyon Mesas (`place` in canyonMesas.ts): every snowfield is a plain rectangle with square corners and
 * icy blue-and-white kerbs, fields only step DOWN through gaps in a step's kerb, and the walls inside are packed snow.
 * The play comes from snowballs rolling across (round movers), snowmen walking to and fro (round movers that waddle),
 * ice sheets the ball slides across, snowdrifts (sand: they stop it), spinners and bumpers.
 * Pars come from the checker (scripts outside the repo, using brain.ts).
 */
import { compile, type Hole } from "./engine";
import { place, type Plan, type Ring } from "./canyonMesas";

const PLANS: Plan[] = [
  // 1 First Tracks: through the gap in the snow wall, across the ice, past the snowball
  {
    par: 2,
    tee: [70, 170],
    cup: [520, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [180, 30, 180, 130],
      [180, 210, 180, 312],
    ],
    ice: [[250, 110, 350, 230]],
    movers: [{ a: [420, 55], b: [420, 285], hx: 0.6, hy: 0.6, period: 280, skin: "snowball" }],
    sand: [[500, 75, 22]],
    boxes: [[300, 60]],
  },
  // 2 Snowball Alley: four snowballs rolling across, and a slick ice lane through the middle
  {
    par: 3,
    tee: [60, 170],
    cup: [540, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [120, 30, 120, 110],
      [120, 230, 120, 312],
      [510, 30, 510, 110],
      [510, 230, 510, 312],
    ],
    ice: [[200, 150, 430, 190]],
    movers: [
      { a: [190, 55], b: [190, 285], hx: 0.55, hy: 0.55, period: 240, skin: "snowball" },
      { a: [275, 285], b: [275, 55], hx: 0.55, hy: 0.55, period: 270, skin: "snowball" },
      { a: [360, 55], b: [360, 285], hx: 0.55, hy: 0.55, period: 220, skin: "snowball" },
      { a: [445, 285], b: [445, 55], hx: 0.55, hy: 0.55, period: 260, skin: "snowball" },
    ],
    pads: [[75, 255, 0]],
    boxes: [[60, 70]],
  },
  // 3 Ice Rink: through the door, across the rink (a snowman skates over it), to the cup behind the bumpers
  {
    par: 2,
    tee: [300, 290],
    cup: [300, 62],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [20, 250, 240, 250],
      [360, 250, 580, 250],
    ],
    ice: [[90, 100, 510, 235]],
    movers: [{ a: [130, 170], b: [470, 170], hx: 0.55, hy: 0.55, period: 320, skin: "snowman" }],
    posts: [[245, 80], [355, 80], [300, 118]],
    sand: [[80, 290, 20], [520, 290, 20]],
    boxes: [[60, 60]],
  },
  // 4 Snowman Crossing: in and out of three snow walls, with a snowman walking each corridor
  {
    par: 4,
    tee: [70, 80],
    cup: [530, 260],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [160, 30, 160, 215],
      [320, 125, 320, 312],
      [480, 30, 480, 215],
    ],
    movers: [
      { a: [240, 60], b: [240, 285], hx: 0.55, hy: 0.55, period: 340, skin: "snowman" },
      { a: [400, 285], b: [400, 60], hx: 0.55, hy: 0.55, period: 300, skin: "snowman" },
    ],
    sand: [[540, 70, 18]],
    posts: [[90, 260]],
    boxes: [[400, 170]],
  },
  // 5 Igloo Maze: round the snow walls to the igloo ring, whose door faces away from the tee
  {
    par: 4,
    tee: [60, 280],
    cup: [420, 170],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [150, 30, 150, 230],
      [270, 110, 270, 312],
    ],
    blocks: [[465, 125, 25, 6, 135], [420, 106, 25, 6, 0], [375, 125, 25, 6, 45], [356, 170, 25, 6, 90], [375, 215, 25, 6, 135], [420, 234, 25, 6, 0], [465, 215, 25, 6, 45]],
    movers: [{ a: [210, 55], b: [210, 285], hx: 0.55, hy: 0.55, period: 260, skin: "snowball" }],
    sand: [[540, 60, 18], [540, 285, 18]],
    boxes: [[80, 60]],
  },
  // 6 Avalanche Steps: down three steps through gaps in their kerbs, with snowballs rolling on the lower two
  {
    par: 3,
    tee: [70, 170],
    cup: [530, 170],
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
    movers: [
      { a: [290, 55], b: [290, 285], hx: 0.55, hy: 0.55, period: 250, skin: "snowball" },
      { a: [465, 285], b: [465, 55], hx: 0.55, hy: 0.55, period: 230, skin: "snowball" },
    ],
    ice: [[505, 60, 565, 120]],
    posts: [[110, 80], [110, 260]],
    boxes: [[540, 290]],
  },
  // 7 Frozen Pass: out along the top lane, back along the icy middle one past the snowman, out along the bottom one
  {
    par: 4,
    tee: [60, 78],
    cup: [540, 265],
    tiers: [[1, 20, 30, 580, 312]],
    walls: [
      [20, 125, 480, 125],
      [120, 215, 580, 215],
    ],
    ice: [[150, 140, 450, 200]],
    movers: [{ a: [180, 170], b: [420, 170], hx: 0.55, hy: 0.55, period: 300, skin: "snowman" }],
    sand: [[300, 78, 18], [300, 265, 18]],
    pads: [[540, 170, -90]],
    boxes: [[60, 265]],
  },
  // 8 Ski Lift: off the top step through either gap, past the spinners and the snowman to the cup
  {
    par: 3,
    tee: [300, 80],
    cup: [300, 280],
    tiers: [
      [1, 20, 30, 580, 170],
      [0, 20, 152, 580, 312],
    ],
    drops: [
      [90, 170, 190, 170],
      [410, 170, 510, 170],
    ],
    spinners: [
      [140, 245, 36, 300, 1],
      [460, 245, 36, 300, -1],
    ],
    movers: [{ a: [210, 210], b: [390, 210], hx: 0.55, hy: 0.55, period: 280, skin: "snowman" }],
    sand: [[300, 120, 20]],
    posts: [[250, 285], [350, 285]],
    boxes: [[540, 290]],
  },
  // 9 Summit: off the top through a gap, past the walking snowmen, and through the door with the snowball rolling
  // across it
  {
    par: 4,
    tee: [300, 80],
    cup: [300, 285],
    tiers: [
      [1, 20, 30, 580, 150],
      [0, 20, 132, 580, 312],
    ],
    walls: [[60, 240, 240, 240], [360, 240, 540, 240]],
    drops: [
      [60, 150, 140, 150],
      [460, 150, 540, 150],
    ],
    ice: [[360, 40, 520, 120]],
    movers: [
      { a: [270, 240], b: [330, 240], hx: 0.5, hy: 0.5, period: 160, skin: "snowball" },
      { a: [100, 190], b: [260, 190], hx: 0.55, hy: 0.55, period: 280, skin: "snowman" },
      { a: [500, 190], b: [340, 190], hx: 0.55, hy: 0.55, period: 300, skin: "snowman" },
    ],
    sand: [[90, 285, 18], [510, 285, 18]],
    boxes: [[300, 200]],
  },
];

/** Every hole lies the same way on a 3 × 3 grid, a short gap apart (the Summit in the middle, a step up). */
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

export const FROST_PLANS = PLANS;
export const FROST_PEAK: Hole[] = PLANS.map((pl, i) => compile(place(pl, i, RING, "f", [37, 20.5])));
