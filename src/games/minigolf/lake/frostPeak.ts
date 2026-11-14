/**
 * Frost Peak: the fourth course. 18 big fields of groomed snow high on a mountain, with ice patches that the ball
 * slides across, snowdrifts that stop it, crevasses with snow bridges, ski jumps, slalom bumpers, pine trees,
 * snowmen, ice crystals, sleds and runaway snowballs, and snowflake spinners. Same engine and rules as the other
 * courses; pars come from the checker (scripts outside the repo, using brain.ts).
 */
import { layoutCourse, type Local } from "./course";
import type { Hole, Rock } from "./engine";

const pine = (x: number, y: number, r = 0.55): Rock => ({ x, y, r, skin: "pine" });
const snowman = (x: number, y: number): Rock => ({ x, y, r: 0.6, skin: "snowman" });
const crystal = (x: number, y: number, r = 1): Rock => ({ x, y, r, skin: "crystal" });

const LOCAL: Local[] = [
  // 1 First Tracks: a wide groomed run, a frozen strip across it and pines to steer round
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: -2, y: 38 },
    pieces: [{ pts: [[0, -2.5, 0.8], [0, 10, 0.8], [0, 24, 0], [0, 42, 0]], w: 22, box: 4 }],
    ice: [{ x: 0, y: 28, hx: 11, hy: 2.4 }],
    rocks: [pine(-6, 16), pine(5, 19), pine(-1, 21, 0.7), pine(8, 34), snowman(-8, 36)],
    pads: [{ x: 0, y: 4, r: 0.9, deg: 90 }],
    sand: [{ x: 4, y: 40, r: 1.8 }],
    boxes: [{ x: -7, y: 8 }],
  },
  // 2 Slalom: two lines of snowball bumpers to weave through
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 42 },
    pieces: [{ pts: [[0, -2.5], [0, 46]], w: 20, box: 4 }],
    posts: [
      { x: -3, y: 10 },
      { x: 3, y: 16 },
      { x: -3, y: 22 },
      { x: 3, y: 28 },
      { x: -3, y: 34 },
      { x: 6.5, y: 10 },
      { x: -6.5, y: 16 },
      { x: 6.5, y: 22 },
      { x: -6.5, y: 28 },
      { x: 6.5, y: 34 },
    ],
    rocks: [pine(-8.5, 5), pine(8.5, 40), snowman(8.6, 4)],
    pads: [{ x: 0, y: 5, r: 0.9, deg: 90 }],
    boxes: [{ x: 0, y: 25 }],
  },
  // 3 Crevasse: a crack in the glacier right across; the snow bridge, or the ski jump
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 3, y: 40 },
    pieces: [{ pts: [[0, -2.5], [0, 44]], w: 22, box: 4 }],
    chasms: [{ x: 0, y: 21, hx: 12.5, hy: 2.6, bridges: [{ at: -6, w: 2.6 }] }],
    jumps: [{ x: 3.5, y: 15.6, deg: 90, hx: 1.2, hy: 1.1 }],
    pads: [{ x: 2.3, y: 9.6, r: 0.9, deg: 80 }],
    rocks: [pine(9, 8), pine(-9, 32), crystal(7, 30, 1.2)],
    sand: [{ x: -2, y: 36, r: 2 }],
    posts: [{ x: 6, y: 37 }],
  },
  // 4 Frozen Pond: a big sheet of ice in the middle; snowdrifts round the far side catch a ball that slides too far
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 42 },
    pieces: [{ pts: [[0, -2.5], [0, 46]], w: 24, box: 4 }],
    ice: [{ x: 0, y: 23, hx: 8, hy: 9 }],
    sand: [{ x: -6, y: 36, r: 2.4 }, { x: 6, y: 36, r: 2.4 }, { x: 0, y: 45, r: 1.4 }],
    rocks: [pine(-10, 10), pine(10, 12), pine(-10, 24), pine(10, 26), snowman(-9.5, 42)],
    posts: [{ x: 0, y: 34 }],
    boxes: [{ x: 9, y: 4 }],
  },
  // 5 Moguls: the run rolls up and down in bumps all the way to the cup
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 2, y: 43 },
    pieces: [
      {
        pts: [[0, -2.5, 0], [0, 6, 0], [0, 10, 0.45], [0, 14, 0], [0, 18, 0.45], [0, 22, 0], [0, 26, 0.45], [0, 30, 0], [0, 34, 0.45], [0, 38, 0], [0, 47, 0]],
        w: 22,
        box: 4,
      },
    ],
    rocks: [pine(-8, 12), pine(8, 20), pine(-7, 28), pine(7, 36), snowman(-9, 44)],
    posts: [{ x: -2, y: 41 }, { x: 6, y: 42 }],
    boxes: [{ x: -4, y: 3 }],
  },
  // 6 Snowflake: a six-armed spinner turns in front of the cup
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 40 },
    pieces: [{ pts: [[0, -2.5], [0, 44]], w: 20, box: 4 }],
    spinners: [{ x: 0, y: 30, len: 3, period: 480, arms: 6 }],
    posts: [{ x: -6.2, y: 24 }, { x: 6.2, y: 24 }],
    rocks: [crystal(-8, 30, 1.3), crystal(8, 30, 1.3), pine(-8, 8), pine(8, 8)],
    ice: [{ x: 0, y: 17, hx: 6, hy: 2 }],
    pads: [{ x: 0, y: 7, r: 0.9, deg: 90 }],
    boxes: [{ x: 6, y: 37 }],
  },
  // 7 Big Air: a ski jump launches the ball over a crevasse onto the upper run
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: -3, y: 41 },
    pieces: [{ pts: [[0, -2.5], [0, 45]], w: 22, box: 4 }],
    chasms: [{ x: 0, y: 19, hx: 12.5, hy: 2.8, bridges: [{ at: 8, w: 2.4 }] }],
    jumps: [{ x: 0, y: 12.6, deg: 90, hx: 1.3, hy: 1.4 }],
    pads: [{ x: 0, y: 6.5, r: 1, deg: 90 }],
    ice: [{ x: 0, y: 29, hx: 10, hy: 2 }],
    rocks: [pine(-8, 7), snowman(8.5, 3), pine(6, 34), pine(-9, 36)],
    sand: [{ x: 2, y: 38, r: 1.8 }],
  },
  // 8 Avalanche: snowballs roll down the slope at you while you putt up it
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 5, y: 42 },
    pieces: [{ pts: [[0, -2.5, 0], [0, 12, 0], [0, 26, 1.9], [0, 46, 1.9]], w: 20, box: 4 }],
    movers: [
      { a: { x: -4, y: 26 }, b: { x: -4, y: 14 }, hx: 0.8, hy: 0.8, period: 400, skin: "snowball" },
      { a: { x: 3, y: 26 }, b: { x: 3, y: 14 }, hx: 0.8, hy: 0.8, period: 360, phase: 180, skin: "snowball" },
    ],
    pads: [{ x: 0, y: 6, r: 0.9, deg: 90 }],
    rocks: [pine(-8, 20), pine(8, 26), crystal(-6, 40, 1.1)],
    posts: [{ x: 2, y: 38 }],
    boxes: [{ x: -1, y: 36 }],
  },
  // 9 Ice Cave: through the ice arch, or squeeze round the crystals
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 40 },
    pieces: [{ pts: [[0, -2.5], [0, 44]], w: 20, box: 4 }],
    rocks: [crystal(-3.2, 22, 1.1), crystal(3.2, 22, 1.1), crystal(-8, 22, 2), crystal(8, 22, 2), pine(-7, 6), pine(7, 34)],
    arches: [{ x: 0, y: 22, span: 6.4, rise: 1.5 }],
    ice: [{ x: 0, y: 29, hx: 4, hy: 3 }],
    sand: [{ x: -5, y: 36, r: 2 }, { x: 5, y: 36, r: 2 }],
    movers: [{ a: { x: -9, y: 13 }, b: { x: 9, y: 13 }, hx: 1.1, hy: 0.6, period: 400, skin: "sled" }],
    boxes: [{ x: 5, y: 17 }],
  },
  // 10 Twin Lifts: the run splits round a rock spine: sleds on the left, a spinner on the right
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 43 },
    pieces: [
      { pts: [[0, -2], [0, 12]], w: 12 },
      { pts: [[0, 12], [-7, 22], [-7, 36], [0, 44]], w: 8 },
      { pts: [[0, 12], [7, 22], [7, 36], [0, 44]], w: 8 },
    ],
    movers: [{ a: { x: -10.3, y: 28 }, b: { x: -3.7, y: 28 }, hx: 1.1, hy: 0.6, period: 320, skin: "sled" }],
    spinners: [{ x: 7, y: 29, len: 2.2, period: 360, arms: 3 }],
    ice: [{ x: -7, y: 20, hx: 2.4, hy: 2.2, deg: 55 }],
    pads: [{ x: 4.5, y: 17, r: 0.9, deg: 55 }],
    posts: [{ x: 0, y: 8.5 }],
    rocks: [pine(-9.5, 36), snowman(3.6, 3)],
    boxes: [{ x: 9, y: 22 }],
  },
  // 11 Pine Forest: thread the ball through the trees
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 4, y: 40 },
    pieces: [{ pts: [[0, -2.5], [0, 44]], w: 22, box: 4 }],
    rocks: [
      pine(-8, 10),
      pine(-2.5, 9),
      pine(3, 11),
      pine(8, 9),
      pine(-5.5, 17),
      pine(0.5, 16.5),
      pine(6, 18),
      pine(-9, 24),
      pine(-3, 24),
      pine(3.5, 25),
      pine(8.5, 25.5),
      pine(-6, 31),
      pine(0.5, 31.5),
      pine(6.5, 33),
    ],
    sand: [{ x: -4, y: 39, r: 1.8 }],
    boxes: [{ x: -9, y: 38 }],
  },
  // 12 Sled Crossing: sleds race across the run: time the putt
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 40 },
    pieces: [{ pts: [[0, -2.5, 0], [0, 31, 0], [0, 37, -0.8], [0, 44, -0.8]], w: 20, box: 4 }],
    movers: [
      { a: { x: -8.6, y: 14 }, b: { x: 8.6, y: 14 }, hx: 1.2, hy: 0.65, period: 300, skin: "sled" },
      { a: { x: 8.6, y: 21 }, b: { x: -8.6, y: 21 }, hx: 1.2, hy: 0.65, period: 260, phase: 90, skin: "sled" },
      { a: { x: -8.6, y: 28 }, b: { x: 8.6, y: 28 }, hx: 1.2, hy: 0.65, period: 340, phase: 200, skin: "sled" },
    ],
    pads: [{ x: 0, y: 6, r: 0.9, deg: 90 }],
    rocks: [pine(8.5, 5), pine(-8.5, 5)],
    sand: [{ x: 6, y: 38, r: 1.8 }],
  },
  // 13 Ice Bowl: an icy hollow slopes down into the cup; the ball keeps sliding, so the rim bumpers matter
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: -5, y: 29 },
    pieces: [{ pts: [[0, -2.5, 1], [0, 14, 1], [0, 24, 0], [0, 32, 0], [0, 42, 1.1]], w: 22, box: 4 }],
    ice: [{ x: 0, y: 27, hx: 9, hy: 6 }],
    posts: [{ x: -7.3, y: 27.2 }, { x: -2.7, y: 27.4 }, { x: 8, y: 30 }, { x: 0, y: 37 }, { x: 6, y: 36 }, { x: -8, y: 35 }],
    rocks: [crystal(-3, 18.5, 1.5), pine(-9, 6), pine(9, 6)],
    pads: [{ x: 0, y: 6, r: 0.9, deg: 90 }],
    boxes: [{ x: -7, y: 16 }],
  },
  // 14 Switchback: three snow walls zig-zag up the run; boost along the lanes, or jump a wall
  {
    par: 4,
    tee: { x: 6, y: 0 },
    cup: { x: -6, y: 43 },
    pieces: [{ pts: [[0, -2.5], [0, 47]], w: 22, box: 4 }],
    blocks: [
      { x: 3.6, y: 12, hx: 7.6, hy: 0.4 },
      { x: -3.6, y: 24, hx: 7.6, hy: 0.4 },
      { x: 3.6, y: 35, hx: 7.6, hy: 0.4 },
    ],
    jumps: [{ x: 6, y: 19.6, deg: 90, hx: 1, hy: 1 }],
    pads: [{ x: -8, y: 6, r: 0.9, deg: 90 }, { x: 0, y: 18, r: 0.9, deg: 0 }, { x: 0, y: 29.5, r: 0.9, deg: 180 }, { x: 8, y: 40, r: 0.9, deg: 180 }],
    ice: [{ x: 4, y: 29.5, hx: 4, hy: 2 }],
    rocks: [pine(-9.5, 18), snowman(9.5, 29)],
    boxes: [{ x: -8, y: 30 }],
  },
  // 15 Snowdrift Basin: drifts everywhere; pick the line between them
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 3, y: 42 },
    pieces: [{ pts: [[0, -2.5], [0, 46]], w: 24, box: 4 }],
    sand: [
      { x: 6, y: 13, r: 3.4 },
      { x: -6, y: 11, r: 3 },
      { x: -1, y: 21, r: 3 },
      { x: 8, y: 26, r: 3 },
      { x: -7.5, y: 28.5, r: 3.2 },
      { x: 1, y: 33, r: 2.6 },
      { x: -8, y: 39, r: 2.2 },
    ],
    ice: [{ x: 3.5, y: 19, hx: 2, hy: 3 }],
    pads: [{ x: 4, y: 20.5, r: 0.9, deg: 110 }, { x: -4, y: 36, r: 0.9, deg: 30 }],
    rocks: [pine(10, 19), pine(-10, 18)],
    posts: [{ x: 6, y: 39 }],
    boxes: [{ x: -1, y: 27 }],
  },
  // 16 Crevasse Field: two cracks right across, each with one snow bridge; or jump the first
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: -5, y: 42 },
    pieces: [{ pts: [[0, -2.5], [0, 46]], w: 22, box: 4 }],
    chasms: [
      { x: 0, y: 14, hx: 12.5, hy: 2.2, bridges: [{ at: 6, w: 3 }] },
      { x: 0, y: 30, hx: 12.5, hy: 2.2, bridges: [{ at: -6, w: 3 }] },
    ],
    jumps: [{ x: -3, y: 7.6, deg: 90, hx: 1.2, hy: 1 }],
    pads: [{ x: 6, y: 6, r: 0.9, deg: 90 }, { x: -1.4, y: 4.1, r: 0.9, deg: 105 }, { x: 2, y: 22, r: 0.9, deg: 180 }],
    ice: [{ x: 0, y: 22, hx: 10, hy: 1.4 }],
    rocks: [pine(-9, 22), crystal(9, 40)],
    posts: [{ x: 0, y: 37 }],
    boxes: [{ x: 8, y: 22 }],
  },
  // 17 Snowball Alley: up a long slope while big snowballs roll down it
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 5.5, y: 42 },
    pieces: [{ pts: [[0, -2.5, 0], [0, 12, 0], [0, 27, 2], [0, 46, 2]], w: 20, box: 4 }],
    movers: [
      { a: { x: -5.5, y: 27 }, b: { x: -5.5, y: 14 }, hx: 0.9, hy: 0.9, period: 440, skin: "snowball" },
      { a: { x: 0, y: 27 }, b: { x: 0, y: 14 }, hx: 0.9, hy: 0.9, period: 400, phase: 130, skin: "snowball" },
      { a: { x: 5.5, y: 27 }, b: { x: 5.5, y: 14 }, hx: 0.9, hy: 0.9, period: 480, phase: 260, skin: "snowball" },
    ],
    pads: [{ x: 0, y: 6.5, r: 0.9, deg: 90 }],
    posts: [{ x: 3, y: 38.5 }, { x: -2.5, y: 37 }],
    rocks: [pine(-8.5, 6), pine(8.5, 6), crystal(5.5, 38.3, 1.1)],
    boxes: [{ x: -6, y: 37 }],
  },
  // 18 Summit: the finale: crevasse or spinner, a jump, then up the ridge to the top
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 46 },
    pieces: [{ pts: [[0, -2.5, 0], [0, 26, 0], [0, 34, 1.8], [0, 50, 1.8]], w: 24, box: 4 }],
    chasms: [{ x: 7, y: 18, hx: 5.6, hy: 2.5, bridges: [{ at: 1, w: 2.6 }] }],
    spinners: [{ x: -6, y: 18, len: 2.4, period: 420, arms: 6 }],
    jumps: [{ x: 7, y: 11.2, deg: 90, hx: 1.2, hy: 1.1 }],
    movers: [{ a: { x: 4, y: 9 }, b: { x: -9, y: 9 }, hx: 1.1, hy: 0.6, period: 420, skin: "sled" }],
    pads: [{ x: 8, y: 4, r: 0.9, deg: 90 }, { x: -8, y: 25, r: 0.9, deg: 80 }, { x: 3, y: 23.5, r: 1, deg: 90 }],
    ice: [{ x: 0, y: 40, hx: 7, hy: 2.2 }],
    sand: [{ x: -4, y: 44, r: 1.8 }],
    posts: [{ x: -10.5, y: 31 }, { x: 10.5, y: 33 }, { x: 3, y: 43 }],
    rocks: [crystal(-9.5, 45, 1.5), crystal(9.5, 46, 1.5), pine(10, 26), pine(-10, 4), snowman(10, 9.5)],
    boxes: [{ x: 0, y: 5 }],
  },
];

export const FROST_PEAK: Hole[] = layoutCourse(LOCAL, 7, "f");
