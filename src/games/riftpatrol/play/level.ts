// Map 1 "Downtown": two areas, each with a rift to seal, then the Brute King at the street's end.
// Positions are in the Blender scene's metres (x across the street, y down it, z up); `B()` in game.ts turns them into three's axes.

export type Kind = "imp" | "claw" | "caster" | "brute" | "dragger";
export type Look = "red" | "ash" | "rift" | "ember" | "tide";
export type Spawn = { at: number; kind: Kind; mark: [number, number]; look?: Look };
export type Civ = { who: "woman" | "man"; at: [number, number]; pose: "HandsUp" | "Crouch_Idle_Loop"; turn?: number };
export type Area = {
  name: "fourth" | "market";
  cam: [number, number, number];
  look: [number, number, number];
  rift: { at: [number, number, number]; r: number; color: number };
  civs: Civ[];
  /** someone an imp tries to drag into the rift (spawned with the wave it belongs to) */
  drag?: { wave: number; at: [number, number] };
  waves: Spawn[][];
};

export const MAP1: { areas: Area[]; boss: { via: [number, number][]; cam: [number, number, number]; look: [number, number, number]; rift: Area["rift"]; mark: [number, number] } } = {
  areas: [
    {
      name: "fourth",
      cam: [0.6, 1.5, 1.62],
      look: [0.5, 18, 1.6],
      rift: { at: [0.5, 18.5, 2.0], r: 1.7, color: 0xa63dff },
      civs: [{ who: "woman", at: [2.9, 7.0], pose: "HandsUp", turn: -25 }],
      drag: { wave: 1, at: [-1.4, 10.5] },
      waves: [
        [
          { at: 0.4, kind: "imp", mark: [-1.1, 10.2] },
          { at: 1.6, kind: "imp", mark: [1.6, 9.5] },
          { at: 3.0, kind: "claw", mark: [-0.3, 11.0], look: "ash" },
        ],
        [
          { at: 0.2, kind: "imp", mark: [2.0, 7.5] },
          { at: 1.2, kind: "caster", mark: [1.4, 13.5], look: "rift" },
          { at: 2.4, kind: "claw", mark: [-1.9, 8.0], look: "ash" },
        ],
        [
          { at: 0.3, kind: "brute", mark: [0.0, 10.0], look: "ember" },
          { at: 1.5, kind: "imp", mark: [-1.6, 9.0] },
          { at: 2.6, kind: "caster", mark: [-1.2, 13.5], look: "rift" },
        ],
      ],
    },
    {
      name: "market",
      cam: [0.3, 23.8, 1.62],
      look: [0.2, 37, 1.7],
      rift: { at: [0.2, 36.7, 2.1], r: 1.7, color: 0x2ee6c8 },
      civs: [{ who: "man", at: [2.4, 29.2], pose: "Crouch_Idle_Loop", turn: 30 }],
      drag: { wave: 0, at: [-2.0, 30.5] },
      waves: [
        [
          { at: 0.3, kind: "imp", mark: [-2.2, 30.0], look: "tide" },
          { at: 1.3, kind: "claw", mark: [1.0, 31.5], look: "ash" },
          { at: 2.3, kind: "caster", mark: [1.9, 34.6], look: "rift" },
        ],
        [
          { at: 0.2, kind: "brute", mark: [-0.6, 30.5], look: "ember" },
          { at: 1.0, kind: "imp", mark: [2.3, 28.5], look: "tide" },
          { at: 2.0, kind: "imp", mark: [-2.3, 28.0] },
        ],
        [
          { at: 0.2, kind: "caster", mark: [-2.0, 34.5], look: "rift" },
          { at: 0.9, kind: "caster", mark: [2.0, 34.8], look: "rift" },
          { at: 1.8, kind: "brute", mark: [0.6, 31.0], look: "ember" },
          { at: 2.8, kind: "claw", mark: [-1.2, 28.5], look: "ash" },
        ],
      ],
    },
  ],
  boss: {
    // round the container that stands in the middle of the street (y 37.5–44)
    via: [[-2.7, 35.5], [-2.7, 45.2]],
    cam: [0.4, 45.6, 1.62],
    look: [0.3, 54, 2.0],
    rift: { at: [0.3, 55.6, 2.5], r: 2.0, color: 0xff3a10 },
    mark: [0.3, 52.2],
  },
};
