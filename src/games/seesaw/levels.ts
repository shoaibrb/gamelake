import type { Bob, Hazard, LevelDef, Plat, PlankDef } from "./engine";

/** Helpers: a box with its top at y, a plank on a pivot, a bob. */
const P = (x: number, y: number, w: number, h = 1.2, kind: Plat["kind"] = "ground", bob?: Bob): Plat => ({ x, y, w, h, kind, bob });
const K = (x: number, y: number, L: number, max = 0.32, more: Partial<PlankDef> = {}): PlankDef => ({ x, y, L, max, ...more });
const B = (ax: number, ay: number, p: number, ph = 0): Bob => ({ ax, ay, p, ph });
const Z = (x: number, y: number, w: number, h: number, p?: number, duty?: number, ph?: number): Hazard => ({ x, y, w, h, p, duty, ph });

/* ---------------- World 1: Ice Floes (penguins) ---------------- */
export const WORLD1: LevelDef[] = [
  // 1 Hello, Floes: walk and jump
  {
    id: "ice-1", world: 0, par: 5,
    plats: [P(0.5, 2, 9.5, 2.5), P(14, 2, 9.5, 2.5)],
    planks: [],
    treats: [[5, 3.3], [12, 4.6], [19, 3.3]],
    spawn: [[2.5, 2], [21.5, 2]],
  },
  // 2 First Seesaw: hop on the high end, your partner flies
  {
    id: "ice-2", world: 0, par: 5,
    plats: [P(0.5, 2, 6.6, 2.5), P(10.5, 1.2, 3, 2), P(16.9, 2, 6.6, 2.5)],
    planks: [K(12, 2.4, 4.6, 0.3)],
    treats: [[3.5, 3.3], [7.8, 4.9], [16.2, 4.9]],
    spawn: [[2, 2], [22, 2]],
  },
  // 3 Big Drop: fall from the iceberg for a big throw
  {
    id: "ice-3", world: 0, par: 5,
    plats: [P(0.5, 2, 6.6, 2.5), P(10.5, 1.2, 3, 2), P(17.2, 5.4, 6.3, 5.9)],
    planks: [K(12, 2.4, 4.6, 0.3)],
    treats: [[7.6, 7.6], [3, 3.3], [15.6, 6.4]],
    spawn: [[2, 2], [21, 5.4]],
  },
  // 4 Stomp!: press down in the air to slam
  {
    id: "ice-4", world: 0, par: 8,
    plats: [P(0.5, 2, 5.5, 2.5), P(10.5, 1.2, 3, 2), P(18, 2, 5.5, 2.5)],
    planks: [K(12, 2.4, 5, 0.3)],
    treats: [[7.2, 9.2], [16.8, 9.2], [12, 6.2]],
    spawn: [[2, 2], [22, 2]],
  },
  // 5 Two Seesaws
  {
    id: "ice-5", world: 0, par: 12,
    plats: [P(0.3, 2, 1.6, 2.5), P(4.6, 1.2, 2.4, 2), P(10.6, 2.6, 2.8, 3.1), P(17, 1.2, 2.4, 2), P(22.1, 2, 1.6, 2.5)],
    planks: [K(5.8, 2.4, 3.6, 0.32), K(18.2, 2.4, 3.6, 0.32)],
    treats: [[2.4, 7.2], [12, 7.4], [21.6, 7.2], [12, 3.9]],
    spawn: [[1.1, 2], [22.9, 2]],
  },
  // 6 Bobbing Floes
  {
    id: "ice-6", world: 0, par: 11,
    plats: [P(0.5, 2, 4, 2.5), P(5.6, 2.2, 2.6, 1.4, "ground", B(0, 0.9, 3.2)), P(15.8, 2.2, 2.6, 1.4, "ground", B(0, 0.9, 3.2, 0.5)), P(19.5, 2, 4, 2.5), P(10.6, 1.2, 2.8, 2)],
    planks: [K(12, 2.4, 3.4, 0.3)],
    treats: [[6.9, 5.4], [17.1, 5.4], [12, 6.6], [21.5, 3.3]],
    spawn: [[2, 2], [22, 2]],
  },
  // 7 Snowman: a heavy friend sits on one end
  {
    id: "ice-7", world: 0, par: 8,
    plats: [P(0.5, 2, 5.6, 2.5), P(10.6, 1.2, 2.8, 2), P(18.6, 6.8, 4.9, 7.3)],
    planks: [K(12, 2.4, 5.2, 0.3, { a0: -0.3, crates: [{ s: 4.3, m: 1.2 }] })],
    treats: [[21, 8.2], [7.2, 6.4], [3, 3.3]],
    spawn: [[2, 2], [4.5, 2]],
  },
  // 8 Slippery Plank: an icy seesaw, you slide when it tips
  {
    id: "ice-8", world: 0, par: 5,
    plats: [P(0.5, 2, 5, 2.5), P(10.6, 1.2, 2.8, 2), P(18.5, 2, 5, 2.5), P(9.8, 7.6, 4.4, 0.8, "ice")],
    planks: [K(12, 2.4, 5.4, 0.3, { ice: true })],
    treats: [[12, 8.9], [6.6, 3.4], [17.4, 3.4], [2.5, 3.3]],
    spawn: [[2, 2], [22, 2]],
  },
  // 9 Drifting: the seesaw's floe drifts from side to side
  {
    id: "ice-9", world: 0, par: 14,
    plats: [P(0.5, 2, 4.5, 2.5), P(19, 2, 4.5, 2.5), P(10.6, 1.2, 2.8, 2, "ground", B(3, 0, 6)), P(0.8, 6.6, 4.4, 0.8), P(18.8, 6.6, 4.4, 0.8)],
    planks: [K(12, 2.4, 3.6, 0.3, { bob: B(3, 0, 6) })],
    treats: [[3, 7.9], [21, 7.9], [12, 6.4]],
    spawn: [[2, 2], [22, 2]],
  },
  // 10 Icicles: steer between them
  {
    id: "ice-10", world: 0, par: 13,
    plats: [P(0.5, 2, 6.2, 2.5), P(10.6, 1.2, 2.8, 2), P(17.3, 2, 6.2, 2.5), P(0.5, 13.5, 23, 1.2)],
    planks: [K(12, 2.4, 4.8, 0.3)],
    hz: [Z(6.6, 9.8, 1.0, 2.5), Z(11.5, 10.3, 1.0, 2), Z(16.4, 9.8, 1.0, 2.5)],
    treats: [[5, 8.6], [9.2, 8.8], [14.8, 8.8], [19, 8.6]],
    spawn: [[2, 2], [22, 2]],
  },
  // 11 Relay: thrown up onto the shelf, drop off it to throw your partner
  {
    id: "ice-11", world: 0, par: 14,
    plats: [P(0.3, 2, 1.9, 2.5), P(5, 1.2, 2.4, 2), P(10.2, 2, 3.6, 2.5), P(9.8, 7.2, 4.4, 0.8), P(16.6, 1.2, 2.4, 2), P(21.8, 2, 1.9, 2.5)],
    planks: [K(6.2, 2.4, 3.6, 0.32), K(17.8, 2.4, 3.6, 0.32)],
    treats: [[12, 8.5], [21.2, 9.6], [2.8, 9.6], [12, 3.3]],
    spawn: [[1, 2], [1.8, 2]],
  },
  // 12 Aurora: everything at once
  {
    id: "ice-12", world: 0, par: 16,
    plats: [P(0.3, 2, 2, 2.5), P(5.5, 1.2, 2.4, 2), P(11, 2.2, 2, 1.4, "ground", B(0, 1, 3.6)), P(16.1, 1.2, 2.4, 2), P(21.7, 2, 2, 2.5), P(10.6, 7.8, 2.8, 0.8, "ice")],
    planks: [K(6.7, 2.4, 3.8, 0.32), K(17.3, 2.4, 3.8, 0.32)],
    hz: [Z(0.5, 12, 23, 0.6)],
    treats: [[2.9, 7.6], [12, 9.1], [21.1, 7.6], [12, 5.4], [17.3, 4.9]],
    spawn: [[1.2, 2], [22.7, 2]],
  },
];
/* ---------------- World 2: Spring Meadow (bunnies) ---------------- */
// Logs on rocks: the low end rests on the grass, so you can walk on. Mushrooms bounce, brambles prick.
export const WORLD2: LevelDef[] = [
  // 1 Mushroom Hop
  {
    id: "mead-1", world: 1, par: 12,
    plats: [P(0, 2, 24, 2.5), P(5, 2.8, 1.6, 0.8, "bounce"), P(17.4, 2.8, 1.6, 0.8, "bounce"), P(9.5, 7.4, 5, 0.8)],
    planks: [],
    treats: [[5.8, 7.8], [18.2, 7.8], [12, 8.7]],
    spawn: [[2, 2], [22, 2]],
  },
  // 2 Log Seesaw: the log rests on the grass; step on and throw
  {
    id: "mead-2", world: 1, par: 9,
    plats: [P(0, 2, 24, 2.5)],
    planks: [K(12, 2.91, 4.4, 0.25)],
    treats: [[7.8, 6.4], [16.2, 6.4], [12, 4.6]],
    spawn: [[3, 2], [21, 2]],
  },
  // 3 Bramble Patch: thorns between you
  {
    id: "mead-3", world: 1, par: 12,
    plats: [P(0, 2, 24, 2.5), P(15.4, 5.6, 7.8, 0.8)],
    planks: [K(7.4, 2.86, 4.2, 0.25)],
    hz: [Z(12, 2, 3.2, 0.7)],
    treats: [[13.6, 5.4], [21.4, 6.9], [3.4, 6.6]],
    spawn: [[2, 2], [3.2, 2]],
  },
  // 4 Bounce & Throw: a mushroom under the high end
  {
    id: "mead-4", world: 1, par: 8,
    plats: [P(0, 2, 24, 2.5), P(17.6, 2.8, 2, 0.8, "bounce"), P(1, 8.8, 4, 0.8)],
    planks: [K(10, 2.96, 4.6, 0.25)],
    treats: [[3, 10.1], [18.6, 9.4], [10, 7.8]],
    spawn: [[2, 2], [21, 2]],
  },
  // 5 Two Logs
  {
    id: "mead-5", world: 1, par: 20,
    plats: [P(0, 2, 24, 2.5), P(10.4, 6.4, 3.2, 0.8)],
    planks: [K(5.4, 2.76, 3.8, 0.25), K(18.6, 2.76, 3.8, 0.25)],
    hz: [Z(11, 2, 2, 0.7)],
    treats: [[12, 7.7], [2, 7.2], [21.6, 6.2], [12, 10.4]],
    spawn: [[1, 2], [23, 2]],
  },
  // 6 Dandelion Clouds: they float up and down
  {
    id: "mead-6", world: 1, par: 9,
    plats: [P(0, 2, 24, 2.5), P(3, 5.2, 3, 0.7, "ground", B(0, 1.2, 4)), P(18, 5.2, 3, 0.7, "ground", B(0, 1.2, 4, 0.5)), P(10.4, 8.4, 3.2, 0.7, "ground", B(2.5, 0, 5))],
    planks: [K(12, 2.81, 4, 0.25)],
    treats: [[4.5, 8.6], [19.5, 8.6], [12, 10]],
    spawn: [[2, 2], [22, 2]],
  },
  // 7 Heavy Pumpkin
  {
    id: "mead-7", world: 1, par: 8,
    plats: [P(0, 2, 24, 2.5), P(18.6, 6.4, 5, 0.8)],
    planks: [K(12, 3.06, 5, 0.25, { a0: -0.25, crates: [{ s: 4.2, m: 1.3 }] })],
    treats: [[21, 7.7], [7.4, 6.8], [2, 3.3]],
    spawn: [[2, 2], [3.2, 2]],
  },
  // 8 Thorny Branches: steer between them
  {
    id: "mead-8", world: 1, par: 16,
    plats: [P(0, 2, 24, 2.5), P(5.2, 2.8, 1.6, 0.8, "bounce"), P(17.2, 2.8, 1.6, 0.8, "bounce")],
    planks: [K(12, 2.91, 4.4, 0.25)],
    hz: [Z(4.6, 9.6, 2.8, 0.7), Z(16.6, 9.6, 2.8, 0.7), Z(10.5, 11.2, 3, 0.7)],
    treats: [[3.3, 8.4], [20.7, 8.4], [8.4, 10.6], [15.6, 10.6]],
    spawn: [[2, 2], [22, 2]],
  },
  // 9 Log on a Cloud: the whole seesaw rides up and down
  {
    id: "mead-9", world: 1, par: 6,
    plats: [P(0, 2, 7, 2.5), P(17, 2, 7, 2.5), P(10.6, 3.2, 2.8, 1.4, "ground", B(0, 1.6, 5))],
    planks: [K(12, 3.6, 3.6, 0.3, { bob: B(0, 1.6, 5) })],
    hz: [Z(7, 0, 10, 0.8)],
    treats: [[12, 9.4], [8.6, 7.4], [15.4, 7.4]],
    spawn: [[2, 2], [22, 2]],
  },
  // 10 Mushroom Ring
  {
    id: "mead-10", world: 1, par: 10,
    plats: [P(0, 2, 24, 2.5), P(1.2, 2.8, 1.6, 0.8, "bounce"), P(21.2, 2.8, 1.6, 0.8, "bounce"), P(4.4, 7.6, 2.4, 0.7, "bounce"), P(17.2, 7.6, 2.4, 0.7, "bounce")],
    planks: [K(12, 2.96, 4.6, 0.25)],
    hz: [Z(0, 12.4, 24, 0.6)],
    treats: [[2, 7.4], [22, 7.4], [5.6, 11.4], [18.4, 11.4], [12, 8.6]],
    spawn: [[4, 2], [20, 2]],
  },
  // 11 Burrow Hills: climb up the terraces
  {
    id: "mead-11", world: 1, par: 7,
    plats: [P(0, 2, 10, 2.5), P(10, 4.6, 6, 5.1), P(16, 7.2, 8, 7.7), P(13.2, 5.4, 1.4, 0.8, "bounce")],
    planks: [K(5, 2.81, 4, 0.25)],
    hz: [Z(10, 4.6, 2.8, 0.6)],
    treats: [[11.4, 8.6], [20, 8.5], [22.6, 9], [1.2, 7.6]],
    spawn: [[1, 2], [2, 2]],
  },
  // 12 Blossom Festival
  {
    id: "mead-12", world: 1, par: 20,
    plats: [P(0, 2, 24, 2.5), P(11.2, 2.8, 1.6, 0.8, "bounce"), P(0.4, 8.6, 2.4, 0.7, "ground", B(0, 0.8, 4)), P(21.2, 8.6, 2.4, 0.7, "ground", B(0, 0.8, 4, 0.5))],
    planks: [K(7, 2.71, 3.6, 0.25), K(17, 2.71, 3.6, 0.25)],
    hz: [Z(8, 11.6, 8, 0.6)],
    treats: [[1.6, 10.2], [22.4, 10.2], [12, 8.4], [7, 6.4], [17, 6.4]],
    spawn: [[1, 2], [23, 2]],
  },
];

/* ---------------- World 3: Kitchen Counter (salt & pepper) ---------------- */
// Wooden spoons on jars, sponges bounce, hobs glow hot on a timer. Off the counter's edge = back to the start.
export const WORLD3: LevelDef[] = [
  // 1 Countertop
  {
    id: "kit-1", world: 2, par: 5,
    plats: [P(0.6, 2, 7, 2.5), P(9.6, 3.4, 4.8, 3.9), P(16.4, 2, 7, 2.5)],
    planks: [],
    treats: [[8.6, 5.4], [12, 4.8], [20, 3.3]],
    spawn: [[2, 2], [22, 2]],
  },
  // 2 Spoon Seesaw
  {
    id: "kit-2", world: 2, par: 5,
    plats: [P(0.6, 2, 22.8, 2.5)],
    planks: [K(12, 2.96, 4.6, 0.25)],
    treats: [[7.6, 6.6], [16.4, 6.6], [3, 3.3]],
    spawn: [[2, 2], [22, 2]],
  },
  // 3 Hot Hob: it switches on and off
  {
    id: "kit-3", world: 2, par: 6,
    plats: [P(0.6, 2, 22.8, 2.5)],
    planks: [K(6, 2.81, 4, 0.25)],
    hz: [Z(13, 2, 4, 0.5, 3, 0.5)],
    treats: [[15, 3.4], [21, 3.3], [2.4, 7]],
    spawn: [[2, 2], [9.6, 2]],
  },
  // 4 Sponge Bounce
  {
    id: "kit-4", world: 2, par: 8,
    plats: [P(0.6, 2, 22.8, 2.5), P(19.4, 2.7, 2.2, 0.7, "bounce"), P(13.6, 8.8, 4.2, 0.8)],
    planks: [K(8, 2.96, 4.6, 0.25)],
    treats: [[3.6, 7.4], [15.7, 10.1], [20.5, 7.2]],
    spawn: [[2, 2], [22, 2]],
  },
  // 5 Two Spoons over the sink
  {
    id: "kit-5", world: 2, par: 15,
    plats: [P(0.6, 2, 8.6, 2.5), P(11.2, 2.6, 1.6, 0.8), P(14.8, 2, 8.6, 2.5)],
    planks: [K(5, 2.76, 3.8, 0.25), K(19, 2.76, 3.8, 0.25)],
    treats: [[12, 6.6], [1.4, 7.4], [22.6, 7.4], [12, 9.6]],
    spawn: [[1.4, 2], [22.6, 2]],
  },
  // 6 Toaster Pop: the toast goes up and down
  {
    id: "kit-6", world: 2, par: 7,
    plats: [P(0.6, 2, 22.8, 2.5), P(5, 4.2, 2, 2.2, "ground", B(0, 2, 2.6)), P(17, 4.2, 2, 2.2, "ground", B(0, 2, 2.6, 0.5))],
    planks: [K(12, 2.81, 4, 0.25)],
    treats: [[6, 9], [18, 9], [12, 6.2]],
    spawn: [[2, 2], [22, 2]],
  },
  // 7 Heavy Jar
  {
    id: "kit-7", world: 2, par: 7,
    plats: [P(0.6, 2, 22.8, 2.5), P(0.6, 6.6, 2.8, 0.8)],
    planks: [K(9, 3.06, 5, 0.25, { a0: 0.25, crates: [{ s: -4.1, m: 1.3 }] })],
    hz: [Z(16, 2, 4, 0.5, 2.4, 0.55)],
    treats: [[2, 8], [14.4, 7.4], [18, 3.4]],
    spawn: [[1.5, 2], [2.6, 2]],
  },
  // 8 Hob Row: they take turns
  {
    id: "kit-8", world: 2, par: 6,
    plats: [P(0.6, 2, 22.8, 2.5)],
    planks: [K(4.6, 2.71, 3.6, 0.25)],
    hz: [Z(9, 2, 3, 0.5, 2.4, 0.5, 0), Z(13, 2, 3, 0.5, 2.4, 0.5, 0.5), Z(17, 2, 3, 0.5, 2.4, 0.5, 0)],
    treats: [[10.5, 3.4], [14.5, 3.4], [18.5, 3.4], [1.6, 7.2]],
    spawn: [[2, 2], [22, 2]],
  },
  // 9 Sliding Tray: the seesaw slides along the counter
  {
    id: "kit-9", world: 2, par: 12,
    plats: [P(0.6, 2, 22.8, 2.5), P(10.6, 2.6, 2.8, 0.6, "ground", B(5, 0, 7))],
    planks: [K(12, 2.6 + 1.0, 4, 0.3, { bob: B(5, 0, 7) })],
    hz: [Z(0.6, 11.6, 22.8, 0.6)],
    treats: [[3, 8], [21, 8], [12, 9]],
    spawn: [[1.6, 2], [22.4, 2]],
  },
  // 10 Shelf Climb
  {
    id: "kit-10", world: 2, par: 11,
    plats: [P(0.6, 2, 22.8, 2.5), P(15, 5.6, 8.4, 0.8), P(0.6, 8.6, 2.8, 0.8), P(20.2, 6.3, 2, 0.7, "bounce")],
    planks: [K(8.4, 2.91, 4.4, 0.25)],
    hz: [Z(15, 5.6, 2.4, 0.4, 2.6, 0.5)],
    treats: [[18.6, 7], [2, 10], [21.2, 11.6], [13.2, 4]],
    spawn: [[2, 2], [3.2, 2]],
  },
  // 11 Spice Rack Relay
  {
    id: "kit-11", world: 2, par: 14,
    plats: [P(0.6, 2, 22.8, 2.5), P(9.8, 7.2, 4.4, 0.8)],
    planks: [K(5.4, 2.71, 3.6, 0.25), K(18.6, 2.71, 3.6, 0.25)],
    hz: [Z(10.4, 2, 3.2, 0.5, 3, 0.6)],
    treats: [[12, 8.5], [22, 9], [2, 9], [12, 3.4]],
    spawn: [[1.2, 2], [2.4, 2]],
  },
  // 12 Dinner Rush
  {
    id: "kit-12", world: 2, par: 14,
    plats: [P(0.6, 2, 22.8, 2.5), P(11, 2.7, 2, 0.7, "bounce"), P(10.8, 8.6, 2.4, 0.8), P(0.4, 6.8, 2.2, 0.7, "ground", B(0, 1.5, 4.4)), P(21.4, 6.8, 2.2, 0.7, "ground", B(0, 1.5, 4.4, 0.5))],
    planks: [K(6.6, 2.71, 3.6, 0.25), K(17.4, 2.71, 3.6, 0.25)],
    hz: [Z(12.3, 8.6, 0.6, 0.4, 2.4, 0.5)],
    treats: [[11.4, 9.9], [1.5, 10.2], [22.5, 10.2], [12, 6.4], [6.6, 6.6]],
    spawn: [[1.2, 2], [22.8, 2]],
  },
];
export const ALL_LEVELS: LevelDef[] = [...WORLD1, ...WORLD2, ...WORLD3];
