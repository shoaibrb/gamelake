/**
 * Frost Peak: 9 hilly winter holes (reworked 15 Nov 2026; Shoaib: "snowballs as obstacles and walking snowmen", then
 * "more hilly instead of mazes, slopes up and down"). Same plans as Canyon Mesas (`place` in canyonMesas.ts): every
 * snowfield is a plain rectangle with square corners and icy blue-and-white kerbs, and the hills are straight ramps
 * as wide as the flats they join (so a kerb runs on unbroken up and down them). Snowballs roll and snowmen walk across
 * the flats (never along a slope: a mover keeps one height), ice sheets lie on the flats, plus snowdrifts (sand) and
 * bumpers.
 * Pars come from the checker (scripts outside the repo, using brain.ts).
 */
import { compile, type Hole } from "./engine";
import { place, type Plan, type Ring } from "./canyonMesas";

const PLANS: Plan[] = [
  // 1 First Tracks: up over the snowy hump (a snowball rolls across its top) and down to the cup
  {
    par: 2,
    tee: [70, 170],
    cup: [520, 170],
    tiers: [
      [0, 20, 30, 150, 312],
      [1, 240, 30, 340, 312],
      [0, 430, 30, 580, 312],
    ],
    ramps: [
      { pts: [[150, 171, 0], [240, 171, 1]], w: 282 },
      { pts: [[340, 171, 1], [430, 171, 0]], w: 282 },
    ],
    movers: [{ a: [290, 55], b: [290, 285], hx: 0.6, hy: 0.6, period: 280, skin: "snowball" }],
    mills: [[465, 171, 0, 1.3, 240]],
    posts: [[465, 70], [465, 272]],
    sand: [[540, 75, 22]],
    boxes: [[100, 60]],
  },
  // 2 Snowball Alley: over two humps with a snowball rolling across each top, and bumpers in the dip between
  {
    par: 3,
    tee: [60, 170],
    cup: [550, 170],
    tiers: [
      [0, 20, 30, 100, 312],
      [0.9, 160, 30, 230, 312],
      [0, 290, 30, 340, 312],
      [0.9, 400, 30, 460, 312],
      [0, 520, 30, 580, 312],
    ],
    ramps: [
      { pts: [[100, 171, 0], [160, 171, 0.9]], w: 282 },
      { pts: [[230, 171, 0.9], [290, 171, 0]], w: 282 },
      { pts: [[340, 171, 0], [400, 171, 0.9]], w: 282 },
      { pts: [[460, 171, 0.9], [520, 171, 0]], w: 282 },
    ],
    movers: [
      { a: [195, 55], b: [195, 285], hx: 0.55, hy: 0.55, period: 240, skin: "snowball" },
    ],
    spinners: [
      [430, 100, 28, 260, 1],
      [430, 242, 28, 260, -1],
    ],
    posts: [[315, 105], [315, 235]],
    boxes: [[60, 60]],
  },
  // 3 Ice Rink: down onto the frozen rink, past the bumpers and the skating snowman, to the cup on the far side
  {
    par: 3,
    tee: [110, 290],
    cup: [480, 60],
    tiers: [
      [0.9, 20, 250, 580, 312],
      [0, 20, 30, 580, 200],
    ],
    ramps: [{ pts: [[300, 250, 0.9], [300, 200, 0]], w: 560 }],
    ice: [[70, 110, 530, 190]],
    movers: [{ a: [130, 150], b: [470, 150], hx: 0.55, hy: 0.55, period: 320, skin: "snowman" }],
    posts: [[230, 120], [300, 135], [370, 150]],
    spinners: [[420, 80, 30, 300, -1]],
    sand: [[550, 55, 16], [380, 55, 16]],
    boxes: [[60, 290]],
  },
  // 4 Snowman Crossing: up onto the wide ridge where two snowmen walk to and fro, then down past the bumpers
  {
    par: 3,
    tee: [60, 170],
    cup: [540, 170],
    tiers: [
      [0, 20, 30, 130, 312],
      [1, 200, 30, 400, 312],
      [0, 470, 30, 580, 312],
    ],
    ramps: [
      { pts: [[130, 171, 0], [200, 171, 1]], w: 282 },
      { pts: [[400, 171, 1], [470, 171, 0]], w: 282 },
    ],
    movers: [
      { a: [250, 60], b: [250, 285], hx: 0.55, hy: 0.55, period: 340, skin: "snowman" },
      { a: [350, 285], b: [350, 60], hx: 0.55, hy: 0.55, period: 300, skin: "snowman" },
    ],
    spinners: [[505, 171, 28, 280, 1]],
    posts: [[505, 70], [505, 272]],
    sand: [[560, 60, 16]],
    boxes: [[300, 60]],
  },
  // 5 Igloo Hill: up the long slope to the igloo on top, whose door faces you (too soft and it rolls back down)
  {
    par: 4,
    tee: [60, 170],
    cup: [460, 170],
    tiers: [
      [0, 20, 30, 200, 312],
      [0.9, 320, 30, 580, 312],
    ],
    ramps: [{ pts: [[200, 171, 0], [320, 171, 0.9]], w: 282 }],
    blocks: [[415, 125, 25, 6, 45], [460, 106, 25, 6, 0], [505, 125, 25, 6, 135], [524, 170, 25, 6, 90], [505, 215, 25, 6, 45], [460, 234, 25, 6, 0], [415, 215, 25, 6, 135]],
    movers: [{ a: [360, 55], b: [360, 285], hx: 0.55, hy: 0.55, period: 260, skin: "snowball" }],
    posts: [[110, 90], [110, 250], [160, 171]],
    boxes: [[60, 60]],
  },
  // 6 Avalanche Run: down two slopes, past the snowball and the snowman, to a cup guarded by snowdrifts
  {
    par: 3,
    tee: [70, 260],
    cup: [540, 80],
    tiers: [
      [2, 20, 30, 150, 312],
      [1, 230, 30, 330, 312],
      [0, 410, 30, 580, 312],
    ],
    ramps: [
      { pts: [[150, 171, 2], [230, 171, 1]], w: 282 },
      { pts: [[330, 171, 1], [410, 171, 0]], w: 282 },
    ],
    movers: [
      { a: [280, 55], b: [280, 285], hx: 0.55, hy: 0.55, period: 230, skin: "snowball" },
      { a: [460, 285], b: [460, 55], hx: 0.55, hy: 0.55, period: 280, skin: "snowman" },
    ],
    spinners: [[110, 150, 30, 270, 1]],
    sand: [[440, 110, 18], [540, 250, 20]],
    posts: [[500, 120], [520, 160], [560, 160]],
    boxes: [[540, 290]],
  },
  // 7 Moguls: over two snowy bumps (a snowball rolls across each), past the bumpers in the dip, onto the ice by the cup
  {
    par: 3,
    tee: [55, 170],
    cup: [550, 170],
    tiers: [
      [0, 20, 30, 120, 312],
      [0.6, 170, 30, 230, 312],
      [0, 280, 30, 330, 312],
      [0.6, 380, 30, 440, 312],
      [0, 490, 30, 580, 312],
    ],
    ramps: [
      { pts: [[120, 171, 0], [170, 171, 0.6]], w: 282 },
      { pts: [[230, 171, 0.6], [280, 171, 0]], w: 282 },
      { pts: [[330, 171, 0], [380, 171, 0.6]], w: 282 },
      { pts: [[440, 171, 0.6], [490, 171, 0]], w: 282 },
    ],
    posts: [[305, 95], [305, 245], [85, 90]],
    movers: [
      { a: [200, 285], b: [200, 55], hx: 0.55, hy: 0.55, period: 230, skin: "snowball" },
      { a: [410, 55], b: [410, 285], hx: 0.55, hy: 0.55, period: 260, skin: "snowball" },
    ],
    ice: [[495, 110, 530, 230]],
    boxes: [[305, 171]],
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
      [140, 262, 32, 300, 1],
      [460, 262, 32, 300, -1],
    ],
    movers: [
      { a: [210, 210], b: [390, 210], hx: 0.55, hy: 0.55, period: 280, skin: "snowman" },
      { a: [60, 135], b: [540, 135], hx: 0.55, hy: 0.55, period: 320, skin: "snowball" },
    ],
    sand: [[300, 120, 20]],
    posts: [[250, 285], [350, 285]],
    boxes: [[540, 290]],
  },
  // 9 Summit: climb both slopes, past the snowball and through the ice, to the cup on top with a snowman beside it
  {
    par: 4,
    tee: [60, 170],
    cup: [530, 170],
    tiers: [
      [0, 20, 30, 130, 312],
      [1, 220, 30, 330, 312],
      [2, 420, 30, 580, 312],
    ],
    ramps: [
      { pts: [[130, 171, 0], [220, 171, 1]], w: 282 },
      { pts: [[330, 171, 1], [420, 171, 2]], w: 282 },
    ],
    ice: [[235, 40, 315, 110]],
    movers: [
      { a: [275, 285], b: [275, 55], hx: 0.55, hy: 0.55, period: 240, skin: "snowball" },
      { a: [450, 55], b: [450, 285], hx: 0.55, hy: 0.55, period: 300, skin: "snowman" },
    ],
    spinners: [
      [500, 95, 26, 280, 1],
      [500, 247, 26, 280, -1],
    ],
    posts: [[560, 120], [560, 222], [80, 90]],
    boxes: [[275, 290]],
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
