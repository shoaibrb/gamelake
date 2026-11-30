// Map 1 "Downtown": the patrol walks up one street, stop by stop. At every stop the camera turns to where the monsters come
// from (a rift in the road, a tear by a garage door, the dark passage, the sky) and they come at you; when the last one falls
// the camera moves on. The Brute King waits at the street's end.
// Positions are in the Blender scene's metres (x across the street, y down it, z up); `B()` in game.ts turns them into three's axes.

export type Kind = "imp" | "claw" | "caster" | "brute";
export type Look = "red" | "ash" | "rift" | "ember" | "tide";
export type V3 = [number, number, number];
export type Spawn = {
  at: number;
  kind: Kind;
  mark: [number, number];
  look?: Look;
  /** the rift it steps out of; with `drop` it falls from a tear in the sky right above its mark */
  from?: string;
  drop?: boolean;
};
export type RiftDef = { at: V3; r: number; color: number; /** degrees round the vertical: 0 faces down the street, 90 faces +x */ turn?: number };
export type Stop = {
  /** the street name the HUD shows */
  area: "fourth" | "market";
  /** where the camera goes, how long the move takes and the corners on the way (Blender x, y) */
  cam: V3;
  look: V3;
  secs: number;
  via?: [number, number][];
  /** rifts that tear open when the camera gets here, and rifts that close once this stop is clear */
  open?: string[];
  seal?: string[];
  spawns: Spawn[];
};

export const RIFTS: Record<string, RiftDef> = {
  street: { at: [0.5, 18.5, 2.0], r: 1.7, color: 0xa63dff },
  garage: { at: [-5.0, 13.6, 1.25], r: 0.95, color: 0xd04dff, turn: 90 },
  truck: { at: [5.1, 18.2, 1.2], r: 0.9, color: 0x9a5cff, turn: -90 },
  passage: { at: [5.7, 24.0, 1.25], r: 1.0, color: 0x2ee6c8, turn: -90 },
  market: { at: [0.2, 36.7, 2.1], r: 1.7, color: 0x2ee6c8 },
  king: { at: [0.3, 55.6, 2.5], r: 2.0, color: 0xff3a10 },
};

export const MAP1: { start: V3; stops: Stop[]; boss: { via: [number, number][]; cam: V3; look: V3; secs: number; rift: string; mark: [number, number] } } = {
  start: [0.6, -4, 1.62],
  stops: [
    {
      area: "fourth",
      // up the street to the big rift; one drops from the sky onto the police car's side
      cam: [0.6, 2.5, 1.62],
      look: [0.5, 18, 1.6],
      secs: 2.4,
      open: ["street"],
      spawns: [
        { at: 0.5, kind: "imp", mark: [-1.1, 10.2], from: "street" },
        { at: 1.5, kind: "imp", mark: [1.7, 9.4], from: "street" },
        { at: 2.6, kind: "imp", mark: [0.4, 8.4], drop: true },
        { at: 3.4, kind: "claw", mark: [0.8, 11.6], look: "ash", from: "street" },
      ],
    },
    {
      area: "fourth",
      // whip left: a tear by the garage doors
      cam: [1.2, 9.0, 1.62],
      look: [-5.5, 13.4, 1.3],
      secs: 1.0,
      open: ["garage"],
      seal: ["garage"],
      spawns: [
        { at: 0.6, kind: "imp", mark: [-3.0, 11.4], from: "garage" },
        { at: 1.4, kind: "claw", mark: [-1.6, 10.6], look: "ash", from: "garage" },
        { at: 2.4, kind: "caster", mark: [-4.4, 15.0], look: "rift", from: "garage" },
      ],
    },
    {
      area: "fourth",
      // whip right: they come round the green truck
      cam: [0.6, 9.4, 1.62],
      look: [5.2, 16.0, 1.2],
      secs: 0.9,
      open: ["truck"],
      seal: ["truck"],
      spawns: [
        { at: 0.6, kind: "imp", mark: [2.6, 13.0], look: "tide", from: "truck" },
        { at: 1.3, kind: "imp", mark: [1.4, 14.6], from: "truck" },
        { at: 2.2, kind: "claw", mark: [3.0, 12.2], look: "ash", from: "truck" },
        { at: 3.0, kind: "imp", mark: [1.9, 12.0], drop: true },
      ],
    },
    {
      area: "fourth",
      // back to the big rift: its last wave, then it closes
      cam: [0.4, 11.0, 1.62],
      look: [0.5, 18.5, 2.0],
      secs: 1.1,
      seal: ["street"],
      spawns: [
        { at: 0.4, kind: "brute", mark: [0.2, 14.6], look: "ember", from: "street" },
        { at: 1.2, kind: "imp", mark: [-1.8, 15.0], from: "street" },
        { at: 2.0, kind: "caster", mark: [2.2, 16.4], look: "rift", from: "street" },
        { at: 3.0, kind: "claw", mark: [1.3, 14.0], look: "ash", from: "street" },
      ],
    },
    {
      area: "fourth",
      // past where it stood, turn right into the dark passage: close and fast
      cam: [-0.8, 23.2, 1.62],
      look: [8.5, 24.0, 1.4],
      secs: 2.0,
      open: ["passage"],
      seal: ["passage"],
      spawns: [
        { at: 0.5, kind: "claw", mark: [3.4, 23.0], look: "tide", from: "passage" },
        { at: 1.1, kind: "imp", mark: [2.6, 25.2], look: "tide", from: "passage" },
        { at: 1.9, kind: "claw", mark: [4.2, 24.6], look: "ash", from: "passage" },
        { at: 2.8, kind: "imp", mark: [1.6, 22.6], drop: true },
        { at: 3.6, kind: "brute", mark: [4.4, 23.6], look: "tide", from: "passage" },
      ],
    },
    {
      area: "market",
      // up Market Row to the second rift by the container
      cam: [0.3, 25.6, 1.62],
      look: [0.3, 36.8, 1.9],
      secs: 1.4,
      open: ["market"],
      seal: ["market"],
      spawns: [
        { at: 0.6, kind: "imp", mark: [-2.2, 30.2], look: "tide", from: "market" },
        { at: 1.4, kind: "caster", mark: [1.9, 34.4], look: "rift", from: "market" },
        { at: 2.2, kind: "claw", mark: [1.0, 31.4], look: "ash", from: "market" },
        { at: 3.0, kind: "imp", mark: [-0.8, 29.0], drop: true },
        { at: 3.8, kind: "caster", mark: [-2.0, 34.6], look: "rift", from: "market" },
        { at: 4.6, kind: "brute", mark: [0.6, 31.0], look: "ember", from: "market" },
      ],
    },
    {
      area: "market",
      // round the container: an ambush in the narrow way
      cam: [-2.6, 36.6, 1.62],
      look: [-2.4, 48, 1.5],
      secs: 2.0,
      via: [[-2.7, 33.5]],
      spawns: [
        { at: 0.3, kind: "imp", mark: [-2.5, 41.0], drop: true },
        { at: 1.0, kind: "claw", mark: [-3.4, 42.6], look: "ash", drop: true },
        { at: 1.8, kind: "imp", mark: [-1.9, 44.0], drop: true },
        { at: 2.6, kind: "imp", mark: [-2.6, 40.0], look: "tide", drop: true },
      ],
    },
  ],
  boss: {
    via: [[-2.7, 45.2]],
    cam: [0.4, 45.6, 1.62],
    look: [0.3, 54, 2.0],
    secs: 2.6,
    rift: "king",
    mark: [0.3, 52.2],
  },
};
