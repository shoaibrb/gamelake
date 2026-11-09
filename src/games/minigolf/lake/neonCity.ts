/**
 * Neon City: the second course. 18 big open fields floating over a midnight grid, with a city skyline far away.
 * Where Lily Lake is narrow lanes, here every hole is a wide platform with several ways to the cup: bumpers,
 * blocks, speed pads, slow goo (sand in the engine), spinners, windmills and sliding gates. Same engine, same rules.
 * Pars come from the checker (scripts outside the repo, using brain.ts).
 */
import { layoutCourse, type Local } from "./course";
import type { Hole } from "./engine";

const R = (deg: number) => (deg * Math.PI) / 180;
const r3 = (v: number) => Math.round(v * 1000) / 1000;

const LOCAL: Local[] = [
  // 1 Launch Pad: one wide plaza, a triangle of bumpers to go round, a speed pad on the right
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 22 },
    pieces: [{ pts: [[0, -1.5], [0, 24]], w: 9 }],
    blocks: [{ x: 0, y: 9.5, hx: 2.4, hy: 0.3 }],
    posts: [{ x: -1.7, y: 17.6 }, { x: 1.7, y: 17.6 }, { x: 0, y: 19.4 }],
    pads: [{ x: 3, y: 3, r: 0.9, deg: 90 }],
    boxes: [{ x: -3, y: 4.5 }],
  },
  // 2 Pinball Plaza: a field of bumpers between you and the cup
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 18.6 },
    pieces: [{ pts: [[0, -1.5], [0, 20]], w: 12 }],
    posts: [
      { x: -3.5, y: 6 },
      { x: 0, y: 6 },
      { x: 3.5, y: 6 },
      { x: -1.75, y: 9.5 },
      { x: 1.75, y: 9.5 },
      { x: -3.5, y: 13 },
      { x: 0, y: 13 },
      { x: 3.5, y: 13 },
      { x: -2, y: 16.4 },
      { x: 2, y: 16.4 },
    ],
    pads: [{ x: -4.6, y: 2, r: 0.8, deg: 90 }],
    boxes: [{ x: 4.6, y: 16 }],
  },
  // 3 First Spin: a turning bar in the middle; go past it, or round it on the side lanes
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: -2, y: 21.5 },
    pieces: [{ pts: [[0, -1.5], [0, 23]], w: 10 }],
    spinners: [{ x: 0, y: 10, len: 2.8, period: 300, arms: 2 }],
    posts: [{ x: -3.6, y: 15 }, { x: 3.6, y: 15 }, { x: 0, y: 18.6 }],
  },
  // 4 Goo Corner: an L with slow goo on the inside of the turn and a speed pad on the outside
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 11, y: 14 },
    pieces: [{ pts: [[0, -1.5], [0, 14], [12.5, 14]], w: 8 }],
    sand: [{ x: 3.1, y: 10.9, r: 1.7 }, { x: 7.5, y: 11.6, r: 1.1 }],
    pads: [{ x: -2.3, y: 6, r: 0.9, deg: 90 }, { x: 1.5, y: 16.2, r: 0.9, deg: 0 }],
    posts: [{ x: 7.4, y: 15.8 }],
    boxes: [{ x: 5.5, y: 12.4 }],
  },
  // 5 Block Party: three walls with gaps that don't line up
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 20 },
    pieces: [{ pts: [[0, -1.5], [0, 22]], w: 14 }],
    blocks: [
      { x: -3, y: 6, hx: 4, hy: 0.3 },
      { x: 5.8, y: 6, hx: 1.2, hy: 0.3 },
      { x: 3, y: 12, hx: 4, hy: 0.3 },
      { x: -5.8, y: 12, hx: 1.2, hy: 0.3 },
      { x: 0, y: 16.8, hx: 2, hy: 0.3 },
    ],
    posts: [{ x: -4, y: 19 }, { x: 4, y: 19 }],
    pads: [{ x: 2.8, y: 3, r: 0.8, deg: 90 }],
    sand: [{ x: -3.2, y: 15, r: 1.4 }],
    boxes: [{ x: -5, y: 9 }],
  },
  // 6 Up the Ramp: a wide slope up to a high plaza; pads help, goo waits at the bottom
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 2, y: 24 },
    pieces: [{ pts: [[0, -1.5, 0], [0, 7, 0], [0, 15, 1.4], [0, 26, 1.4]], w: 10 }],
    pads: [{ x: -2.7, y: 4.5, r: 0.9, deg: 90 }, { x: 2.7, y: 4.5, r: 0.9, deg: 90 }],
    sand: [{ x: 0, y: 4.6, r: 1.3 }],
    posts: [{ x: -2.5, y: 19 }, { x: 2.5, y: 20.5 }, { x: 0, y: 22.4 }],
  },
  // 7 Twin Spinners: two bars turning opposite ways down a wide field
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 20 },
    pieces: [{ pts: [[0, -1.5], [0, 22]], w: 12 }],
    spinners: [
      { x: -2.8, y: 8, len: 2.6, period: 280, arms: 2 },
      { x: 2.8, y: 14, len: 2.6, period: 280, arms: 2, dir: -1, phase: 70 },
    ],
    sand: [{ x: 4, y: 5, r: 1.3 }],
    boxes: [{ x: -4.6, y: 15 }],
  },
  // 8 Neon Mill: two plazas joined through a windmill, or a slow bypass lane on the left
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 2, y: 19 },
    pieces: [
      { pts: [[0, -1.5], [0, 7]], w: 11 },
      { pts: [[0, 7], [0, 13]], w: 3.2 },
      { pts: [[0, 13], [0, 22]], w: 11 },
      { pts: [[-4, 5.5], [-6.6, 10], [-4, 14.5]], w: 2.4 },
    ],
    mills: [{ x: 0, y: 10, deg: 90, span: 1.9, period: 300 }],
    sand: [{ x: -6.4, y: 10, r: 1 }],
    posts: [{ x: -2.5, y: 18 }, { x: 4.5, y: 16 }],
  },
  // 9 Moon Bowl: a round bowl, everything rolls down to the cup in the middle
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 15.8 },
    pieces: [
      { pts: [[0, -1.5, 0.7], [0, 8.4, 0.7]], w: 6 },
      ...Array.from({ length: 12 }, (_, k) => {
        const a = R(k * 30);
        return {
          pts: [
            [0, 13, 0],
            [r3(Math.cos(a) * 4.6), r3(13 + Math.sin(a) * 4.6), 0.7],
          ] as [number, number, number][],
          w: 3.4,
        };
      }),
    ],
    posts: [{ x: -4, y: 16.5 }, { x: 4, y: 16.5 }, { x: -4.5, y: 11 }, { x: 4.5, y: 11 }, { x: 0, y: 17.6 }],
  },
  // 10 Laser Gates: three gates slide across the lane; time your putt through the gaps
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 22 },
    pieces: [{ pts: [[0, -1.5], [0, 24]], w: 10 }],
    movers: [
      { a: { x: -2.9, y: 6 }, b: { x: 2.9, y: 6 }, hx: 1.4, hy: 0.25, period: 240 },
      { a: { x: 2.9, y: 12 }, b: { x: -2.9, y: 12 }, hx: 1.4, hy: 0.25, period: 200 },
      { a: { x: -2.9, y: 18 }, b: { x: 2.9, y: 18 }, hx: 1.4, hy: 0.25, period: 260, phase: 60 },
    ],
    boxes: [{ x: 3.5, y: 9 }],
  },
  // 11 Split Decision: left is short but through a four-arm spinner; right is long with speed pads
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 24 },
    pieces: [
      { pts: [[0, -1.5], [0, 6]], w: 8 },
      { pts: [[0, 6], [-5.5, 13.5], [-2, 21]], w: 5 },
      { pts: [[0, 6], [6, 12], [7, 19], [2.5, 23.5]], w: 5 },
      { pts: [[-2, 21], [0, 24], [2.5, 23.5]], w: 7 },
    ],
    spinners: [{ x: -4.6, y: 14.2, len: 1.9, period: 260, arms: 4 }],
    pads: [{ x: 6.2, y: 13, r: 0.9, deg: 85 }, { x: 6.8, y: 18, r: 0.9, deg: 110 }],
    boxes: [{ x: 7.6, y: 16 }],
  },
  // 12 Pyramid Field: a wide field packed with bumpers
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 24.5 },
    pieces: [{ pts: [[0, -1.5], [0, 26]], w: 14 }],
    posts: [
      ...[-4.5, -1.5, 1.5, 4.5].flatMap((x) => [{ x, y: 6 }, { x, y: 14 }]),
      ...[-6, -3, 0, 3, 6].flatMap((x) => [{ x, y: 10 }, { x, y: 18 }]),
      { x: -2.2, y: 22 },
      { x: 2.2, y: 22 },
    ],
    pads: [{ x: -5.5, y: 2.5, r: 0.8, deg: 90 }],
  },
  // 13 Glide Lane: a wide S with pads along it and goo on the outside of the bends
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 1, y: 27 },
    pieces: [{ pts: [[0, -1.5], [0, 8], [8, 14], [8, 22], [0, 28.5]], w: 7 }],
    pads: [
      { x: 0, y: 4, r: 0.9, deg: 90 },
      { x: 5, y: 12, r: 0.9, deg: 37 },
      { x: 8, y: 18, r: 0.9, deg: 90 },
    ],
    sand: [{ x: 9.6, y: 12.6, r: 1.4 }, { x: 9.2, y: 24, r: 1.3 }],
    boxes: [{ x: -1.5, y: 9 }],
  },
  // 14 Sky Bridge: two platforms; a thin glass bridge straight across, or the wide way round
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: -2, y: 21 },
    pieces: [
      { pts: [[0, -1.5], [0, 6]], w: 10 },
      { pts: [[0, 6], [0, 15]], w: 1.8, kind: "bridge" },
      { pts: [[0, 15], [0, 23]], w: 10 },
      { pts: [[4, 5], [9, 10], [4, 16]], w: 2.6 },
    ],
    sand: [{ x: 8.8, y: 10, r: 1.1 }],
    posts: [{ x: 2, y: 19 }],
  },
  // 15 Turbine: a big three-arm turbine guards the cup; slip past it or ride the side lanes
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 23.5 },
    pieces: [{ pts: [[0, -1.5], [0, 25]], w: 13 }],
    spinners: [{ x: 0, y: 17.4, len: 3.4, period: 420, arms: 3 }],
    sand: [{ x: 0, y: 6, r: 1.3 }],
    pads: [{ x: -4.8, y: 4, r: 0.9, deg: 90 }, { x: 4.8, y: 4, r: 0.9, deg: 90 }],
  },
  // 16 Night Market: stalls to weave between and a gate sliding in front of the cup
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 23 },
    pieces: [{ pts: [[0, -1.5], [0, 25]], w: 14 }],
    blocks: [
      { x: -4, y: 7, hx: 1.6, hy: 1 },
      { x: 4, y: 7, hx: 1.6, hy: 1 },
      { x: 0, y: 12, hx: 1.6, hy: 1 },
      { x: -4.5, y: 17, hx: 1.6, hy: 1 },
      { x: 4.5, y: 17, hx: 1.6, hy: 1 },
    ],
    movers: [{ a: { x: -3, y: 20.4 }, b: { x: 3, y: 20.4 }, hx: 1.2, hy: 0.25, period: 220 }],
    sand: [{ x: 0, y: 16, r: 1.2 }],
    boxes: [{ x: 0, y: 7 }],
  },
  // 17 Gravity Well: a long slope down into a funnel; bumpers at the mouth
  {
    par: 2,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 18 },
    pieces: [
      { pts: [[0, -1.5, 1.6], [0, 8, 1.6], [0, 16, 0]], w: 12 },
      { pts: [[0, 16, 0], [0, 19.5, 0]], w: 7 },
    ],
    posts: [{ x: -3, y: 11 }, { x: 3, y: 11 }, { x: 0, y: 13.4 }, { x: -2.6, y: 16 }, { x: 2.6, y: 16 }],
  },
  // 18 Grand Neon: a huge last plaza through a windmill, with spinners, bumpers, pads and goo
  {
    par: 3,
    tee: { x: 0, y: 0 },
    cup: { x: 0, y: 28.5 },
    pieces: [
      { pts: [[0, -1.5], [0, 10]], w: 14 },
      { pts: [[0, 10], [0, 14]], w: 3.2 },
      { pts: [[0, 14], [0, 30]], w: 16 },
    ],
    mills: [{ x: 0, y: 12, deg: 90, span: 1.9, period: 300 }],
    spinners: [
      { x: -4, y: 20, len: 2.5, period: 260, arms: 2 },
      { x: 4, y: 24, len: 2.5, period: 260, arms: 2, dir: -1 },
    ],
    posts: [{ x: -3, y: 5 }, { x: 3, y: 5 }, { x: -5.5, y: 27 }, { x: 5.5, y: 27 }, { x: 0, y: 25.4 }],
    pads: [{ x: 5.5, y: 3, r: 0.9, deg: 100 }],
    sand: [{ x: -5, y: 16.5, r: 1.5 }, { x: 5, y: 17.5, r: 1.4 }],
    blocks: [{ x: 0, y: 20, hx: 1.2, hy: 0.3 }],
    boxes: [{ x: -5.5, y: 6 }],
  },
];

export const NEON_CITY: Hole[] = layoutCourse(LOCAL, 7, "n");
