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


/** The rows with the rectangle x0..x1, y0..y1 (tiles, inclusive) set to `ch`. */
function fill(rows: string[], ch: string, x0: number, y0: number, x1: number, y1: number): string[] {
  return rows.map((r, y) => (y < y0 || y > y1 ? r : r.slice(0, x0) + ch.repeat(x1 - x0 + 1) + r.slice(x1 + 1)));
}
/** Several fills one after another: [ch, x0, y0, x1, y1]. */
const carve = (rows: string[], ...ops: [string, number, number, number, number][]) => ops.reduce((r, [c, a, b, x, y]) => fill(r, c, a, b, x, y), rows);
/** An orb going straight from a to b and back. */
const go = (a: Pt, b: Pt, secs: number, p = 0): Mover => ({ k: "line", a, b, t: Math.round(secs * 60), p });
/** The spokes of a wheel: n arms, each with orbs at these radii. */
function wheel(c: Pt, radii: number[], n: number, secs: number, dir: 1 | -1 = 1, p = 0): Mover[] {
  const out: Mover[] = [];
  for (let k = 0; k < n; k++) for (const r of radii) out.push({ k: "orbit", c, r, t: Math.round(secs * 60), p: (p + k / n) % 1, dir });
  return out;
}
/** A spiral: an arm whose outer orbs trail behind by `lag` of a turn per orb. */
function spiral(c: Pt, radii: number[], secs: number, lag: number, dir: 1 | -1 = 1): Mover[] {
  const out: Mover[] = [];
  radii.forEach((r, i) => {
    for (const h of [0, 0.5]) out.push({ k: "orbit", c, r, t: Math.round(secs * 60), p: (((h - i * lag) % 1) + 1) % 1, dir });
  });
  return out;
}

/** World names come from the strings; each world is 10 levels in a row of LEVELS. */
export const PER_WORLD = 10;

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
      ...arm([13.5, 6], [1, 1.8, 2.6, 3.2], 5, -1),
    ],
    coins: [[5.5, 1.5], [13.5, 6], [13.5, 10.5]],
  },
  // ── World 2 · Clockwork: everything turns ──
  {
    id: "windmill",
    name: "Windmill",
    rows: room(2, 2),
    orbs: arm([10, 6], [1, 1.8, 2.6, 3.4, 4.2, 5], 7),
    coins: [[10, 2.6], [10, 9.4]],
  },
  {
    id: "gears",
    name: "Gears",
    rows: room(2, 2),
    orbs: [...arm([6, 6], [0.9, 1.6, 2.3], 3.4, 1), ...arm([10, 6], [0.9, 1.6, 2.3], 3.4, -1, true, 0.25), ...arm([14, 6], [0.9, 1.6, 2.3], 3.4, 1)],
    coins: [[7.8, 2], [12.2, 10]],
  },
  {
    id: "satellites",
    name: "Satellites",
    rows: carve(room(2, 2), ["#", 5, 3, 6, 4], ["#", 5, 7, 6, 8], ["#", 13, 3, 14, 4], ["#", 13, 7, 14, 8]),
    orbs: [
      ...ring([6, 4], 1.7, 2, 3, 1),
      ...ring([6, 8], 1.7, 2, 3, -1),
      ...ring([14, 4], 1.7, 2, 3, -1),
      ...ring([14, 8], 1.7, 2, 3, 1),
      col(10, 1.5, 10.5, 3),
    ],
    coins: [[10, 6], [6, 1.5], [14, 10.5]],
  },
  {
    id: "clock-face",
    name: "Clock Face",
    rows: room(2, 2),
    orbs: [...ring([10, 6], 4.6, 12, 24), ...arm([10, 6], [1, 1.8, 2.6], 8, 1, false), ...arm([10, 6], [1, 1.8, 2.6, 3.4], 4, 1, false)],
    coins: [[10, 6], [10, 3.6]],
  },
  {
    id: "spiral",
    name: "Spiral",
    rows: room(2, 2),
    orbs: spiral([10, 6], [1, 1.8, 2.6, 3.4, 4.2, 5], 6, 0.05),
    coins: [[10, 6], [14.2, 6]],
  },
  {
    id: "carousel",
    name: "Carousel",
    rows: room(2, 2),
    orbs: [...ring([10, 6], 1.4, 3, 4, 1), ...ring([10, 6], 2.6, 5, 6, -1), ...ring([10, 6], 3.8, 7, 8, 1), ...ring([10, 6], 5, 9, 12, -1)],
    coins: [[10, 6]],
  },
  {
    id: "the-wave",
    name: "The Wave",
    rows: room(2, 2),
    orbs: [6, 8, 10, 12, 14].map((x, i) => ({ k: "orbit", c: [x, 6], r: 2.6, t: 240, p: i * 0.12, dir: 1 }) as Mover),
    coins: [[7, 1.8], [13, 10.2]],
  },
  {
    id: "four-fans",
    name: "Four Fans",
    rows: room(2, 2),
    orbs: [
      ...arm([6, 3.5], [0.8, 1.6, 2.4], 4, 1),
      ...arm([14, 3.5], [0.8, 1.6, 2.4], 4, -1),
      ...arm([6, 8.5], [0.8, 1.6, 2.4], 4, -1),
      ...arm([14, 8.5], [0.8, 1.6, 2.4], 4, 1),
    ],
    coins: [[6, 3.5], [14, 8.5]],
  },
  {
    id: "orrery",
    name: "Orrery",
    rows: room(2, 2),
    orbs: [...ring([10, 6], 1.5, 2, 3, 1), ...ring([10, 6], 3, 3, 4, -1), ...ring([10, 6], 4.5, 4, 6, 1)],
    coins: [[10, 6], [10, 10.5]],
  },
  {
    id: "big-wheel",
    name: "Big Wheel",
    rows: room(2, 2),
    orbs: wheel([10, 6], [1.2, 2, 2.8, 3.6, 4.4], 4, 10),
    coins: [[10, 6], [10, 1.3], [10, 10.7]],
  },

  // ── World 3 · Labyrinth: walls, corridors and guards ──
  {
    id: "serpentine",
    name: "Serpentine",
    rows: carve(room(3, 3), ["#", 5, 1, 5, 7], ["#", 10, 4, 10, 10], ["#", 14, 1, 14, 7]),
    orbs: [
      col(5.5, 8.5, 10.5, 1.4),
      row(2.5, 6.5, 9.5, 1.8),
      row(5.5, 6.5, 9.5, 1.8, 0.5),
      row(8.5, 6.5, 9.5, 1.8),
      col(10.5, 1.5, 3.5, 1.4, 0.5),
      row(4.5, 11.5, 13.5, 1.4),
      row(7.5, 11.5, 13.5, 1.4, 0.5),
      col(14.5, 8.5, 10.5, 1.4),
    ],
    coins: [[8, 1.5], [12.5, 10.5]],
  },
  {
    id: "checkered",
    name: "Checkered",
    rows: carve(room(2, 2), ["#", 5, 3, 6, 4], ["#", 9, 3, 10, 4], ["#", 13, 3, 14, 4], ["#", 5, 7, 6, 8], ["#", 9, 7, 10, 8], ["#", 13, 7, 14, 8]),
    orbs: [row(1.5, 3.5, 16.5, 4), row(10.5, 3.5, 16.5, 4, 0.5), row(6, 3.5, 16.5, 3), col(8, 1.5, 10.5, 3), col(12, 1.5, 10.5, 3, 0.5)],
    coins: [[5.5, 1.5], [14, 10.5]],
  },
  {
    id: "chambers",
    name: "Chambers",
    rows: carve(room(2, 2), ["#", 7, 1, 7, 4], ["#", 7, 7, 7, 10], ["C", 8, 1, 8, 10], ["#", 13, 1, 13, 4], ["#", 13, 7, 13, 10]),
    orbs: [
      ...arm([5, 6], [0.9, 1.7], 3, 1),
      row(2.5, 9.5, 12.5, 1.5),
      row(4.5, 9.5, 12.5, 1.5, 0.5),
      row(7.5, 9.5, 12.5, 1.5),
      row(9.5, 9.5, 12.5, 1.5, 0.5),
      col(14.5, 1.5, 10.5, 2),
      col(15.5, 1.5, 10.5, 2, 0.5),
    ],
    coins: [[3.5, 1.5], [11, 1.5], [15, 10.5]],
  },
  {
    id: "the-ring",
    name: "The Ring",
    rows: carve(room(2, 2), ["#", 7, 4, 12, 7]),
    orbs: [
      ...loop([[5.5, 2.5], [14.5, 2.5], [14.5, 9.5], [5.5, 9.5]], 5, 6),
      ...loop([[3.5, 1.5], [3.5, 10.5], [16.5, 10.5], [16.5, 1.5]], 7, 12),
    ],
    coins: [[10, 2.5], [10, 9.5]],
  },
  {
    id: "bottleneck",
    name: "Bottleneck",
    rows: carve(room(2, 2), ["#", 10, 1, 10, 4], ["#", 10, 7, 10, 10]),
    orbs: [col(10.5, 3.5, 8.5, 1.2), ...arm([6, 6], [1, 1.9, 2.7], 4, 1), ...arm([14, 6], [1, 1.9, 2.7], 4, -1)],
    coins: [[5.5, 1.5], [15, 10.5]],
  },
  {
    id: "switchback",
    name: "Switchback",
    rows: carve(room(2, 0), ["#", 1, 4, 16, 4], ["#", 3, 8, 18, 8], [".", 1, 4, 2, 10], ["#", 1, 4, 16, 4], ["#", 3, 8, 18, 8], ["F", 17, 9, 18, 10], [".", 1, 5, 2, 10]),
    orbs: [
      ...[6.5, 10.5, 14.5].map((x, i) => col(x, 1.5, 3.5, 1.5, i * 0.33)),
      ...[5.5, 9.5, 13.5].map((x, i) => col(x, 5.5, 7.5, 1.5, 0.5 + i * 0.33)),
      ...[6.5, 10.5, 14.5].map((x, i) => col(x, 9.5, 10.5, 1.1, i * 0.33)),
    ],
    coins: [[17.5, 1.5], [1.5, 6.5], [10.5, 9.5]],
  },
  {
    id: "prison-bars",
    name: "Prison Bars",
    rows: carve(room(2, 3), ["#", 5, 1, 5, 10], [".", 5, 2, 5, 3], ["#", 8, 1, 8, 10], [".", 8, 8, 8, 9], ["#", 11, 1, 11, 10], [".", 11, 2, 11, 3], ["#", 14, 1, 14, 10], [".", 14, 8, 14, 9]),
    orbs: [col(4, 1.5, 10.5, 2.4), col(7, 1.5, 10.5, 2.4, 0.5), col(10, 1.5, 10.5, 2.4), col(13, 1.5, 10.5, 2.4, 0.5), col(15.5, 1.5, 10.5, 2.4)],
    coins: [[7, 10.5], [13, 1.5]],
  },
  {
    id: "the-vault",
    name: "The Vault",
    rows: carve(room(2, 2), ["#", 8, 3, 12, 8], [".", 9, 4, 11, 7], [".", 10, 3, 10, 3]),
    orbs: [row(5, 9.5, 11.5, 1.2), row(7, 9.5, 11.5, 1.2, 0.5), ...loop([[6.5, 1.5], [13.5, 1.5], [13.5, 10.5], [6.5, 10.5]], 4, 6)],
    coins: [[10, 6.5], [10, 10.5]],
  },
  {
    id: "crossroads",
    name: "Crossroads",
    rows: carve(room(2, 2), ["#", 3, 1, 8, 3], ["#", 3, 8, 8, 10], ["#", 11, 1, 16, 3], ["#", 11, 8, 16, 10]),
    orbs: [col(9.5, 1.5, 10.5, 2.4), col(10.5, 1.5, 10.5, 2.4, 0.5), row(4.5, 3.5, 16.5, 3.2), row(6.5, 3.5, 16.5, 3.2, 0.5)],
    coins: [[9.5, 1.5], [10.5, 10.5]],
  },
  {
    id: "labyrinth",
    name: "Labyrinth",
    rows: [
      EDGE,
      "#SS..#.............#",
      "#SS..#.............#",
      "#SS....#.....#...#.#",
      "########.#######.#.#",
      "#CC......#.....#.#.#",
      "#CC..###.#.###.#...#",
      "#CC....#...#...###.#",
      "#####.######.#####.#",
      "#FF..........#.....#",
      "#FF..........#.....#",
      EDGE,
    ],
    orbs: [
      row(1.5, 6.5, 12.5, 2),
      row(3.5, 8.5, 13.5, 2, 0.5),
      col(15.5, 1.5, 4.5, 1.5),
      col(18.5, 1.5, 9.5, 3),
      row(5.5, 10.5, 15.5, 2),
      row(7.5, 8.5, 11.5, 1.5, 0.5),
      row(9.5, 3.5, 12.5, 2),
      row(10.5, 3.5, 12.5, 2, 0.5),
    ],
    coins: [[18.5, 10.5], [6.5, 1.5]],
  },

  // ── World 4 · Storm: faster, busier, everything at once ──
  {
    id: "downpour",
    name: "Downpour",
    rows: room(2, 2),
    orbs: [3.5, 4.75, 6, 7.25, 8.5, 9.75, 11, 12.25, 13.5, 14.75, 16].map((x, i) => col(x, 1.5, 10.5, 2.2, (i * 0.09) % 1)),
    coins: [[6, 10.5], [13.5, 1.5]],
  },
  {
    id: "crosswind",
    name: "Crosswind",
    rows: room(2, 2),
    orbs: [
      ...[2.5, 5, 7.5, 10].map((y, i) => row(y, 3.5, 16.5, 3, i * 0.25)),
      ...[5.5, 9, 12.5].map((x, i) => col(x, 1.5, 10.5, 2.4, 0.5 + i * 0.3)),
    ],
    coins: [[10, 6], [15, 2]],
  },
  {
    id: "hurricane",
    name: "Hurricane",
    rows: room(2, 2),
    orbs: [...arm([10, 6], [1, 1.8, 2.6, 3.4], 4.5, 1), ...ring([10, 6], 4.6, 10, 9, -1)],
    coins: [[10, 6], [10, 2]],
  },
  {
    id: "hailstones",
    name: "Hailstones",
    rows: room(2, 2),
    orbs: [
      go([3.5, 1.5], [16.5, 10.5], 4),
      go([3.5, 10.5], [16.5, 1.5], 4, 0.5),
      go([6.5, 1.5], [13.5, 10.5], 3, 0.25),
      go([6.5, 10.5], [13.5, 1.5], 3, 0.75),
      col(10, 1.5, 10.5, 2),
    ],
    coins: [[10, 2], [10, 10]],
  },
  {
    id: "lightning",
    name: "Lightning",
    rows: room(2, 2),
    orbs: loop([[3.5, 1.5], [6.5, 10.5], [9.5, 1.5], [12.5, 10.5], [16.5, 1.5], [12.5, 10.5], [9.5, 1.5], [6.5, 10.5]], 6, 9),
    coins: [[8, 6], [14.5, 6]],
  },
  {
    id: "eye-of-the-storm",
    name: "Eye of the Storm",
    rows: room(2, 2),
    orbs: [...ring([10, 6], 1.4, 2, 2.4, 1), ...ring([10, 6], 2.8, 4, 4, -1), ...ring([10, 6], 4.2, 6, 6, 1), ...ring([10, 6], 5.5, 8, 8, -1)],
    coins: [[10, 6]],
  },
  {
    id: "tornado-alley",
    name: "Tornado Alley",
    rows: carve(room(3, 3), ["#", 7, 1, 7, 7], ["#", 12, 4, 12, 10]),
    orbs: [...arm([5.6, 5], [0.6, 1.2], 2.5, 1), ...arm([9.5, 6], [0.9, 1.7], 3, -1), ...arm([14.3, 6.5], [0.8, 1.4], 2.5, 1), col(7.5, 8.5, 10.5, 1), col(12.5, 1.5, 3.5, 1, 0.5)],
    coins: [[9.5, 6], [14.5, 10.5]],
  },
  {
    id: "squall-line",
    name: "Squall Line",
    rows: room(2, 2),
    orbs: [
      ...[1.5, 3.5, 5.5, 7.5, 9.5].map((y, i) => row(y, 3.5, 16.5, 3, i * 0.2)),
      ...[2.5, 4.5, 6.5, 8.5, 10.5].map((y, i) => row(y, 3.5, 16.5, 3, 0.5 + i * 0.2)),
    ],
    coins: [[7, 1.5], [13, 10.5]],
  },
  {
    id: "thunderhead",
    name: "Thunderhead",
    rows: room(2, 2),
    orbs: [...arm([6.5, 6], [1, 1.8, 2.6], 4, 1), ...arm([13.5, 6], [1, 1.8, 2.6], 4, 1, true, 0.25), col(10, 1.5, 10.5, 1.6), col(3.5, 1.5, 10.5, 2.4, 0.5)],
    coins: [[6.5, 6], [13.5, 6], [10, 10.5]],
  },
  {
    id: "the-final-storm",
    name: "The Final Storm",
    rows: [EDGE, ...Array.from({ length: 10 }, () => "#SS....CC....CC..FF#"), EDGE],
    orbs: [
      col(3.5, 1.5, 10.5, 1.8),
      col(5, 1.5, 10.5, 1.8, 0.5),
      col(6.5, 1.5, 10.5, 1.8),
      ...arm([11, 6], [0.9, 1.7], 3, -1),
      row(2.5, 9.5, 12.5, 1.2),
      row(9.5, 9.5, 12.5, 1.2, 0.5),
      col(15.5, 1.5, 10.5, 1.5),
      col(16.5, 1.5, 10.5, 1.5, 0.5),
    ],
    coins: [[5, 1.5], [11, 6], [16, 10.5]],
  },
];
