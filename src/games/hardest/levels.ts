/**
 * The levels (playtest set, 25 Nov 2026). Each was proven by the solver bot (tools/hardest/check.ts, kept outside the repo):
 * it reaches the finish with every coin while keeping a wider berth round the orbs than the game asks, so every
 * level is clearable by a human hand. Re-run it after changing a level or the engine.
 *
 * Tiles: # wall, . floor, S start, C checkpoint, F finish. Orb cycles are whole steps (60 a second).
 */
import type { LevelDef, Mover, Pt } from "./engine";

/** An orb going up and down column x between rows y0 and y1 (tile centres), once there and back in `secs`. */
const col = (x: number, y0: number, y1: number, secs: number, p = 0): Mover => ({ k: "line", a: [x, y0], b: [x, y1], t: Math.round(secs * 60), p });
/** An orb going left and right along row y. */
const row = (y: number, x0: number, x1: number, secs: number, p = 0): Mover => ({ k: "line", a: [x0, y], b: [x1, y], t: Math.round(secs * 60), p });
/** A spinning arm: orbs at these radii round c, all in line (and the same again opposite when `both`). */
function arm(c: Pt, radii: number[], secs: number, dir: 1 | -1 = 1, both = true, p = 0): Mover[] {
  const out: Mover[] = [];
  for (const r of radii) {
    out.push({ k: "orbit", c, r, t: Math.round(secs * 60), p, dir });
    if (both) out.push({ k: "orbit", c, r, t: Math.round(secs * 60), p: (p + 0.5) % 1, dir });
  }
  return out;
}
/** n orbs spread evenly round a ring. */
function ring(c: Pt, r: number, n: number, secs: number, dir: 1 | -1 = 1): Mover[] {
  const out: Mover[] = [];
  for (let i = 0; i < n; i++) out.push({ k: "orbit", c, r, t: Math.round(secs * 60), p: i / n, dir });
  return out;
}
/** n orbs spread evenly along a closed path. */
function loop(pts: Pt[], n: number, secs: number): Mover[] {
  const out: Mover[] = [];
  for (let i = 0; i < n; i++) out.push({ k: "loop", pts, t: Math.round(secs * 60), p: i / n });
  return out;
}

const OPEN = (left: string, right: string) => `#${left}${".".repeat(18 - left.length - right.length)}${right}#`;
const EDGE = "#".repeat(20);
/** A plain 20 × 12 room: start on the left, finish on the right. */
const room = (s = 3, f = 3) => [EDGE, ...Array.from({ length: 10 }, () => OPEN("S".repeat(s), "F".repeat(f))), EDGE];

export const LEVELS: LevelDef[] = [
  {
    id: "first-steps",
    name: "First Steps",
    rows: room(),
    orbs: [col(5.5, 1.5, 10.5, 4, 0), col(8.5, 1.5, 10.5, 4, 0.5), col(11.5, 1.5, 10.5, 4, 0), col(14.5, 1.5, 10.5, 4, 0.5)],
    coins: [],
  },
  {
    id: "crossfire-lanes",
    name: "Crossfire Lanes",
    rows: room(),
    orbs: [4.5, 6.5, 8.5, 10.5, 12.5, 14.5].map((x, i) => col(x, 1.5, 10.5, 3.4, i % 2 ? 0.5 : 0)),
    coins: [[7.5, 2.5], [11.5, 9.5]],
  },
  {
    id: "the-hallway",
    name: "The Hallway",
    rows: [
      EDGE,
      "#SS................#",
      "#SS................#",
      "#SS................#",
      "###############CCCC#",
      "###############CCCC#",
      "###############CCCC#",
      "###############CCCC#",
      "#FF................#",
      "#FF................#",
      "#FF................#",
      EDGE,
    ],
    orbs: [
      ...[5.5, 7.5, 9.5, 11.5, 13.5].map((x, i) => col(x, 1.5, 3.5, 2, i * 0.18)),
      ...[4.5, 6.5, 8.5, 10.5, 12.5, 14.5, 16.5].map((x, i) => col(x, 8.5, 10.5, 1.6, i % 2 ? 0.5 : 0)),
    ],
    coins: [[17.5, 1.5], [9.5, 9.5]],
  },
  {
    id: "checkpoint",
    name: "Halfway House",
    rows: [EDGE, ...Array.from({ length: 10 }, () => "#SS......CC......FF#"), EDGE],
    orbs: [
      ...[1.5, 3.5, 5.5, 7.5, 9.5].map((y, i) => row(y, 3.5, 8.5, 2.2, i % 2 ? 0.5 : 0)),
      ...[2.5, 4.5, 6.5, 8.5, 10.5].map((y, i) => row(y, 3.5, 8.5, 2.2, i % 2 ? 0 : 0.5)),
      col(11.5, 1.5, 10.5, 3, 0),
      col(13.5, 1.5, 10.5, 3, 0.33),
      col(15.5, 1.5, 10.5, 3, 0.66),
    ],
    coins: [[6, 10.5], [14.5, 1.5]],
  },
  {
    id: "rush-hour",
    name: "Rush Hour",
    rows: room(2, 2),
    orbs: [
      ...[2.5, 4.5, 6.5, 8.5, 10.5].map((y, i) => row(y, 3.5, 16.5, 4.4, i * 0.2)),
      ...[1.5, 3.5, 5.5, 7.5, 9.5].map((y, i) => row(y, 3.5, 16.5, 4.4, 0.5 + i * 0.2)),
    ],
    coins: [[10, 1.5], [10, 10.5]],
  },
  {
    id: "pinwheel",
    name: "Pinwheel",
    rows: room(),
    orbs: arm([10, 6], [1, 1.8, 2.6, 3.4, 4.2], 6),
    coins: [[10, 6], [10, 1.2]],
  },
  {
    id: "twin-wheels",
    name: "Twin Wheels",
    rows: room(2, 2),
    orbs: [...arm([7, 6], [1, 1.8, 2.6, 3.4], 5, 1), ...arm([13, 6], [1, 1.8, 2.6, 3.4], 5, -1)],
    coins: [[7, 6], [13, 6]],
  },
  {
    id: "ring-road",
    name: "Ring Road",
    rows: room(2, 2),
    orbs: [...ring([10, 6], 1.6, 4, 4, 1), ...ring([10, 6], 3, 6, 6, -1), ...ring([10, 6], 4.4, 8, 8, 1)],
    coins: [[10, 6]],
  },
  {
    id: "square-dance",
    name: "Square Dance",
    rows: [
      EDGE,
      "#SS..............FF#",
      "#SS..............FF#",
      "#SS..............FF#",
      "#SS....######....FF#",
      "#SS....######....FF#",
      "#SS....######....FF#",
      "#SS....######....FF#",
      "#SS..............FF#",
      "#SS..............FF#",
      "#SS..............FF#",
      EDGE,
    ],
    orbs: [
      ...loop([[6.5, 3.5], [13.5, 3.5], [13.5, 8.5], [6.5, 8.5]], 4, 6),
      ...loop([[4.5, 1.5], [4.5, 10.5], [15.5, 10.5], [15.5, 1.5]], 6, 9),
    ],
    coins: [[6.5, 3.5], [13.5, 8.5], [6.5, 8.5], [13.5, 3.5]],
  },
  {
    id: "the-gauntlet",
    name: "The Gauntlet",
    rows: [EDGE, ...Array.from({ length: 10 }, () => "#SS.....CC.......FF#"), EDGE],
    orbs: [
      col(4, 1.5, 10.5, 2.4, 0),
      col(5.5, 1.5, 10.5, 2.4, 0.5),
      col(7, 1.5, 10.5, 2.4, 0),
      ...arm([13, 6], [1, 1.8, 2.6, 3.4, 4.2], 5, -1),
    ],
    coins: [[5.5, 1.5], [13, 6], [13, 10.5]],
  },
];
