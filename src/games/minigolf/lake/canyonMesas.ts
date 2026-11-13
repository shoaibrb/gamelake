/**
 * Canyon Mesas: the third course. 18 big fields of turf on top of red-rock mesas, high over a canyon floor.
 * Every hole is wide (about 20–24 across, 40–50 long) with several ways to the cup, and mixes the course's
 * features: ramps and slopes up onto higher ground, jumps that fly the ball over chasms and walls, chasms with
 * no rail round them (fall in and it's a stroke back), rope-plank bridges, bumpers, speed pads, gravel and sand
 * that slow it, rock pillars and cacti, tumbleweeds, mine carts and boulders on the move, and wagon-wheel spinners.
 * Same engine, same rules. Pars come from the checker (scripts outside the repo, using brain.ts).
 */
import { layoutCourse, type Local } from "./course";
import type { Hole, Rock } from "./engine";

const cactus = (x: number, y: number): Rock => ({ x, y, r: 0.42, cactus: true });

const LOCAL: Local[] = [
  // 1 Trailhead: a wide fan round a mesa in the middle, a dip down to the cup
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 37 },
    pieces: [{ pts: [[0, -2, 0], [0, 22, 0], [0, 30, -0.8], [0, 41, -0.8]], w: 20, box: 4 }],
    rocks: [{ x: 0, y: 15, r: 2 }, { x: 0.6, y: 18.2, r: 2.3 }, { x: -0.5, y: 21.4, r: 2 }, cactus(-7, 10), cactus(7.4, 21), cactus(-6.5, 32)],
    posts: [{ x: -3.2, y: 28.5 }, { x: 3.2, y: 28.5 }],
    pads: [{ x: 6, y: 6, r: 0.9, deg: 80 }, { x: -6, y: 6, r: 0.9, deg: 100 }],
    boxes: [{ x: 0, y: 9 }],
  },
  // 2 Twin Mesas: two long mesas make three lanes to the cup
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 1, y: 40 },
    pieces: [{ pts: [[0, -2], [0, 44]], w: 22, box: 4 }],
    rocks: [
      { x: -5, y: 14.5, r: 1.8 },
      { x: -5.2, y: 17.8, r: 2 },
      { x: -5, y: 21.2, r: 1.9 },
      { x: -4.8, y: 24.4, r: 1.7 },
      { x: 5.5, y: 21, r: 1.8 },
      { x: 5.7, y: 24.4, r: 2 },
      { x: 5.5, y: 27.8, r: 1.9 },
      { x: 5.3, y: 31, r: 1.6 },
      cactus(9, 10),
      cactus(-9, 34),
    ],
    posts: [{ x: 0.3, y: 18 }, { x: -0.6, y: 30 }],
    sand: [{ x: -2.5, y: 36, r: 2 }],
    pads: [{ x: 9, y: 22, r: 0.9, deg: 92 }],
  },
  // 3 Rope Bridge: a chasm right across; the plank bridge, the safe rim on the right, or jump it
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: -2, y: 39 },
    pieces: [{ pts: [[0, -2], [0, 43]], w: 22, box: 4 }],
    chasms: [{ x: -2, y: 21, hx: 9.6, hy: 3, bridges: [{ at: 0, w: 2.4 }] }],
    jumps: [{ x: 4, y: 15.8, deg: 90, hx: 1.2, hy: 1 }],
    pads: [{ x: 4, y: 11, r: 0.9, deg: 90 }],
    sand: [{ x: 5, y: 35, r: 2 }],
    rocks: [cactus(-8, 9), cactus(8, 39)],
    posts: [{ x: 9.4, y: 15 }],
  },
  // 4 Tumbleweed Flats: a big open climb with tumbleweeds rolling across it
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 6, y: 40 },
    pieces: [{ pts: [[0, -2, 0], [0, 20, 0], [0, 30, 0.9], [0, 44, 0.9]], w: 24, box: 4 }],
    movers: [
      { a: { x: -10, y: 13 }, b: { x: 10, y: 13 }, hx: 0.45, hy: 0.45, period: 420, skin: "weed" },
      { a: { x: 10, y: 22 }, b: { x: -10, y: 22 }, hx: 0.45, hy: 0.45, period: 360, phase: 120, skin: "weed" },
      { a: { x: -10, y: 33 }, b: { x: 10, y: 33 }, hx: 0.45, hy: 0.45, period: 480, phase: 240, skin: "weed" },
    ],
    pads: [{ x: 0, y: 6, r: 0.9, deg: 90 }, { x: -6, y: 17.5, r: 0.9, deg: 70 }, { x: 6, y: 18, r: 0.9, deg: 90 }],
    rocks: [cactus(-9, 40), cactus(10, 7)],
    boxes: [{ x: -7, y: 17 }],
  },
  // 5 Dogleg Gulch: an L with sand on the inside of the corner and gravel on the outside
  {
    par: 3,
    tee: { x: -4, y: 0 },
    cup: { x: 9, y: 41 },
    pieces: [
      { pts: [[-4, -2.5], [-4, 34]], w: 16, box: 4 },
      { pts: [[-4, 29], [9, 29]], w: 10, box: 0 },
      { pts: [[9, 24], [9, 45]], w: 14, box: 4 },
    ],
    sand: [{ x: 0.6, y: 24.5, r: 2.2 }],
    gravel: [{ x: -6, y: 33, hx: 3, hy: 2, deg: 15 }],
    posts: [{ x: -2.5, y: 18 }, { x: 6, y: 38.5 }],
    rocks: [cactus(-9, 14), cactus(13.5, 34)],
    pads: [{ x: -4, y: 8, r: 0.9, deg: 90 }, { x: -1, y: 30.5, r: 0.9, deg: 20 }],
    boxes: [{ x: -8, y: 24 }],
  },
  // 6 Wagon Wheel: a four-spoked wheel turns in front of the cup, bumpers either side
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 40 },
    pieces: [{ pts: [[0, -2], [0, 44]], w: 20, box: 4 }],
    spinners: [{ x: 0, y: 30, len: 2.8, period: 420, arms: 4 }],
    posts: [{ x: -6, y: 22 }, { x: 6, y: 22 }, { x: -6.5, y: 35 }, { x: 6.5, y: 35 }],
    pads: [{ x: 0, y: 10, r: 0.9, deg: 90 }],
    rocks: [cactus(-8, 8), cactus(8, 8), { x: -8.4, y: 29, r: 1.2 }, { x: 8.4, y: 29, r: 1.2 }],
    boxes: [{ x: 0, y: 18 }],
  },
  // 7 Mesa Climb: a long ramp up onto a high mesa top, with the cup up there and a drop on its edge
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 3, y: 40 },
    pieces: [{ pts: [[0, -2, 0], [0, 17, 0], [0, 27, 2.2], [0, 46, 2.2]], w: 22, box: 4 }],
    pads: [{ x: -5, y: 15, r: 1, deg: 90 }, { x: 5, y: 15, r: 1, deg: 90 }],
    sand: [{ x: 0, y: 11, r: 2.2 }],
    chasms: [{ x: -5.5, y: 35, hx: 3.2, hy: 2 }],
    rocks: [cactus(8, 8), cactus(-9, 9), { x: 8.5, y: 33, r: 1.4 }],
    posts: [{ x: 0, y: 31.5 }],
    boxes: [{ x: -7, y: 13 }],
  },
  // 8 Dry River: two gravel riverbeds across the field; boost pads on the banks, or jump the first one
  {
    par: 3,
    tee: { x: -6, y: 0 },
    cup: { x: 6, y: 42 },
    pieces: [{ pts: [[0, -2], [0, 46]], w: 24, box: 4 }],
    gravel: [
      { x: 0, y: 16, hx: 13, hy: 2.2, deg: 15 },
      { x: 0, y: 32, hx: 13, hy: 2.2, deg: -12 },
    ],
    jumps: [{ x: -6, y: 9.5, deg: 90, hx: 1.2, hy: 1.1 }],
    pads: [{ x: -7, y: 23, r: 0.9, deg: 60 }, { x: 7, y: 26, r: 0.9, deg: 120 }, { x: -7, y: 40, r: 0.9, deg: 30 }],
    rocks: [cactus(9, 8), cactus(-9, 44), { x: 2, y: 24, r: 1.3 }],
    posts: [{ x: 4, y: 38 }],
  },
  // 9 Stone Arch: under the arch, or squeeze past the rocks either side
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 40 },
    pieces: [{ pts: [[0, -2], [0, 44]], w: 20, box: 4 }],
    rocks: [
      { x: -3.2, y: 24, r: 1.1 },
      { x: 3.2, y: 24, r: 1.1 },
      { x: -8, y: 24, r: 2 },
      { x: 8, y: 24, r: 2 },
      cactus(-7, 7),
      cactus(7, 33),
    ],
    arches: [{ x: 0, y: 24, span: 6.4, rise: 1.45 }],
    sand: [{ x: -5.5, y: 36, r: 2 }, { x: 5.5, y: 36, r: 2 }],
    movers: [{ a: { x: -9, y: 14 }, b: { x: 9, y: 14 }, hx: 0.45, hy: 0.45, period: 380, skin: "weed" }],
    posts: [{ x: 0, y: 30 }],
    boxes: [{ x: 6, y: 18 }],
  },
  // 10 Canyon Fork: the canyon splits round a rock spine: tumbleweed lane on the left, spinner lane on the right
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 43 },
    pieces: [
      { pts: [[0, -2], [0, 12]], w: 12 },
      { pts: [[0, 12], [-7, 22], [-7, 36], [0, 44]], w: 8 },
      { pts: [[0, 12], [7, 22], [7, 36], [0, 44]], w: 8 },
    ],
    movers: [{ a: { x: -10.5, y: 27 }, b: { x: -3.5, y: 27 }, hx: 0.45, hy: 0.45, period: 300, skin: "weed" }],
    spinners: [{ x: 7, y: 30, len: 2.2, period: 360, arms: 2 }],
    pads: [{ x: -4.5, y: 17, r: 0.9, deg: 125 }, { x: 4.5, y: 17, r: 0.9, deg: 55 }],
    posts: [{ x: 0, y: 8.5 }],
    rocks: [cactus(-9.5, 36), cactus(3.6, 3)],
    boxes: [{ x: 9, y: 22 }],
  },
  // 11 Cactus Garden: thread the ball through a field of cacti
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: -4, y: 40 },
    pieces: [{ pts: [[0, -2], [0, 44]], w: 22, box: 4 }],
    rocks: [
      cactus(-8, 11),
      cactus(-3, 9.5),
      cactus(3, 11.5),
      cactus(8, 9.5),
      cactus(-6, 18),
      cactus(0, 17.5),
      cactus(6, 19),
      cactus(-9, 25),
      cactus(-3, 24.5),
      cactus(3.5, 26),
      cactus(9, 26.5),
      cactus(-6, 32),
      cactus(1, 32.5),
      cactus(7, 34),
    ],
    posts: [{ x: -1, y: 37 }],
    boxes: [{ x: 9, y: 38 }],
  },
  // 12 Mine Cart: carts roll across on their rails: time the putt
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 40 },
    pieces: [{ pts: [[0, -2, 0], [0, 31, 0], [0, 37, -0.5], [0, 44, -0.5]], w: 20, box: 4 }],
    movers: [
      { a: { x: -8.6, y: 15 }, b: { x: 8.6, y: 15 }, hx: 1.2, hy: 0.7, period: 360, skin: "cart" },
      { a: { x: 8.6, y: 27 }, b: { x: -8.6, y: 27 }, hx: 1.2, hy: 0.7, period: 300, phase: 150, skin: "cart" },
    ],
    posts: [{ x: -5, y: 21 }, { x: 5, y: 21 }],
    sand: [{ x: -6.5, y: 37, r: 2 }],
    rocks: [cactus(8.5, 6), cactus(-8.5, 6)],
    pads: [{ x: 0, y: 7, r: 0.9, deg: 90 }],
  },
  // 13 The Bowl: the whole field slopes down into the cup, with bumpers round the rim
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 4.5, y: 28.5 },
    pieces: [{ pts: [[0, -2, 1], [0, 14, 1], [0, 24, 0], [0, 32, 0], [0, 42, 1.1]], w: 22, box: 4 }],
    posts: [{ x: 2.3, y: 26.2 }, { x: 6.7, y: 26.4 }, { x: -8, y: 30 }, { x: 0, y: 37 }, { x: -6, y: 36 }, { x: 8, y: 34 }],
    rocks: [{ x: -2.5, y: 21, r: 1.4 }, cactus(-9, 6), cactus(9, 6)],
    pads: [{ x: 0, y: 6, r: 0.9, deg: 90 }],
    boxes: [{ x: 7, y: 16 }],
  },
  // 14 Switchback: three walls zig-zag up the field; boost along the lanes, or jump a wall
  {
    par: 4,
    tee: { x: -6, y: 0 },
    cup: { x: 6, y: 43 },
    pieces: [{ pts: [[0, -2], [0, 47]], w: 22, box: 4 }],
    blocks: [
      { x: -3.6, y: 12, hx: 7.6, hy: 0.35 },
      { x: 3.6, y: 24, hx: 7.6, hy: 0.35 },
      { x: -3.6, y: 35, hx: 7.6, hy: 0.35 },
    ],
    jumps: [{ x: -6, y: 19.6, deg: 90, hx: 1, hy: 1 }],
    pads: [{ x: 8, y: 6, r: 0.9, deg: 90 }, { x: 0, y: 18, r: 0.9, deg: 180 }, { x: 0, y: 29.5, r: 0.9, deg: 0 }, { x: -8, y: 40, r: 0.9, deg: 0 }],
    rocks: [cactus(9.5, 18), cactus(-9.5, 29)],
    boxes: [{ x: 8, y: 30 }],
  },
  // 15 Sandstorm Basin: sand everywhere; hop between the turf paths
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: -3, y: 42 },
    pieces: [{ pts: [[0, -2], [0, 46]], w: 24, box: 4 }],
    sand: [
      { x: -6, y: 13, r: 3.4 },
      { x: 6, y: 11, r: 3 },
      { x: 1, y: 21, r: 3 },
      { x: -8, y: 26, r: 3 },
      { x: 7.5, y: 28.5, r: 3.2 },
      { x: -1, y: 33, r: 2.6 },
      { x: 8, y: 39, r: 2.2 },
    ],
    pads: [{ x: -4, y: 20, r: 0.9, deg: 70 }, { x: 4, y: 36, r: 0.9, deg: 150 }],
    rocks: [cactus(-10, 19), cactus(10, 18)],
    posts: [{ x: -6, y: 39 }],
    boxes: [{ x: 1, y: 27 }],
  },
  // 16 Two Bridges: two chasms right across, each with one bridge; or jump the first
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 5, y: 42 },
    pieces: [{ pts: [[0, -2], [0, 46]], w: 22, box: 4 }],
    chasms: [
      { x: 0, y: 14, hx: 12.5, hy: 2.2, bridges: [{ at: -6, w: 3 }] },
      { x: 0, y: 30, hx: 12.5, hy: 2.2, bridges: [{ at: 6, w: 3 }] },
    ],
    jumps: [{ x: 3, y: 7.6, deg: 90, hx: 1.2, hy: 1 }],
    pads: [{ x: -6, y: 6, r: 0.9, deg: 90 }, { x: 1.4, y: 4.1, r: 0.9, deg: 75 }, { x: -2, y: 22, r: 0.9, deg: 0 }],
    rocks: [cactus(9, 22), cactus(-9, 40)],
    posts: [{ x: 0, y: 37 }],
    boxes: [{ x: -8, y: 22 }],
  },
  // 17 Boulder Run: up a long slope while boulders roll down it
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: -5.5, y: 42 },
    pieces: [{ pts: [[0, -2, 0], [0, 10, 0], [0, 33, 1.8], [0, 46, 1.8]], w: 20, box: 4 }],
    movers: [
      { a: { x: -5.5, y: 32 }, b: { x: -5.5, y: 12 }, hx: 0.75, hy: 0.75, period: 420, skin: "boulder" },
      { a: { x: 5.5, y: 32 }, b: { x: 5.5, y: 12 }, hx: 0.75, hy: 0.75, period: 460, phase: 230, skin: "boulder" },
    ],
    gravel: [{ x: 0, y: 21, hx: 10.5, hy: 1.4 }],
    pads: [{ x: 0, y: 7.5, r: 0.9, deg: 90 }],
    posts: [{ x: -3, y: 38.5 }, { x: 2.5, y: 37 }],
    rocks: [cactus(-8.5, 6), cactus(8.5, 6), { x: -5.5, y: 38.3, r: 1.1 }],
    boxes: [{ x: 0, y: 31 }],
  },
  // 18 Sunset Mesa: the finale: bridge or spinner, a jump, then up the ramp to the mesa top
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 46 },
    pieces: [{ pts: [[0, -2, 0], [0, 26, 0], [0, 34, 1.8], [0, 50, 1.8]], w: 24, box: 4 }],
    chasms: [{ x: -7, y: 18, hx: 5.6, hy: 2.5, bridges: [{ at: -1, w: 2.4 }] }],
    spinners: [{ x: 6, y: 18, len: 2.4, period: 360, arms: 4 }],
    jumps: [{ x: -7, y: 11.2, deg: 90, hx: 1.2, hy: 1.1 }],
    movers: [{ a: { x: -4, y: 9 }, b: { x: 9, y: 9 }, hx: 0.45, hy: 0.45, period: 420, skin: "weed" }],
    pads: [{ x: -8, y: 4, r: 0.9, deg: 90 }, { x: 8, y: 25, r: 0.9, deg: 100 }, { x: -3, y: 23.5, r: 1, deg: 90 }],
    sand: [{ x: 4, y: 41, r: 2 }],
    posts: [{ x: 10.5, y: 31 }, { x: -10.5, y: 33 }, { x: -3, y: 43 }],
    rocks: [{ x: -9.5, y: 44, r: 1.5 }, { x: 9.5, y: 45, r: 1.5 }, cactus(-10, 26), cactus(10, 4)],
    boxes: [{ x: 0, y: 5 }],
  },
];

export const CANYON_MESAS: Hole[] = layoutCourse(LOCAL, 7, "c");
