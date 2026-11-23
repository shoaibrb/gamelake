/**
 * Scenes: a background and the slots things stand in. The level builder fills the slots from a seed (which kind, colour,
 * variant, size), so the same room comes back with different things in it. Slots never overlap each other's boxes much, and
 * every slot's kinds fit the room around it. Coordinates: 400 × 280.
 */
import type { Role, SceneDef, Shape } from "./types";
import { MORE_SCENES } from "./scenes2";
import { SCENES3 } from "./scenes3";

const wallOf = (v: number, list: Role[]): Role => list[v % list.length];

const BASE_SCENES: SceneDef[] = [
  {
    id: "kitchen",
    bgVariants: 3,
    bg: (v) => {
      const out: Shape[] = [
        { r: [0, 0, 400, 214, 0], fill: wallOf(v, ["cream", "sky", "white"]), flat: true },
        { r: [0, 214, 400, 66, 0], fill: "tan", flat: true },
      ];
      for (let x = 0; x < 400; x += 28) for (let row = 0; row < 3; row++) if ((x / 28 + row) % 2 === 0) out.push({ r: [x, 214 + row * 22, 28, 22, 0], fill: "wood", flat: true, o: 0.45 });
      out.push({ p: "M0 214 H400", fill: "dark", line: 2.4 });
      out.push({ r: [168, 112, 124, 5, 1.5], fill: "wood" });
      return out;
    },
    slots: [
      { x: 95, y: 86, kinds: ["window"], fixed: true },
      { x: 202, y: 46, kinds: ["clock"], fill: 0.9, room: 0 },
      { x: 260, y: 58, kinds: ["frame"], fill: 0.85, room: 8 },
      { x: 293, y: 34, kinds: ["pan"], fill: 0.7, room: 0 },
      { x: 184, y: 112, kinds: ["jar", "mug", "vase", "fruit"], fill: 0.85, room: 4 },
      { x: 211, y: 112, kinds: ["jar", "mug", "plant"], s: [0.7, 0.75], fill: 0.85, room: 4 },
      { x: 240, y: 112, kinds: ["jar", "bowl", "mug", "vase"], s: [0.85, 0.9], fill: 0.85, room: 4 },
      { x: 270, y: 112, kinds: ["jar", "mug", "plant", "fruit"], s: [0.7, 0.8], fill: 0.85, room: 4 },
      { x: 346, y: 236, kinds: ["fridge"], fixed: true },
      { x: 328, y: 82, kinds: ["magnet"], fill: 0.7, room: 8 },
      { x: 356, y: 100, kinds: ["magnet"], fill: 0.6, room: 8 },
      { x: 330, y: 150, kinds: ["magnet"], fill: 0.6, room: 8 },
      { x: 357, y: 176, kinds: ["magnet"], fill: 0.7, room: 8 },
      { x: 225, y: 258, kinds: ["rug"], fill: 0.75, room: 0 },
      { x: 84, y: 238, kinds: ["chair"], fixed: true },
      { x: 86, y: 204, kinds: ["cat", "cushion", "yarn"], fill: 0.9, room: 4 },
      { x: 225, y: 238, kinds: ["table"], fixed: true },
      { x: 186, y: 192, kinds: ["mug", "fruit", "bowl", "jar"], fill: 0.9, room: 6 },
      { x: 226, y: 192, kinds: ["teapot", "vase", "bowl"], fill: 0.95, room: 4 },
      { x: 266, y: 192, kinds: ["mug", "fruit", "jar", "bowl"], fill: 0.85, room: 6 },
      { x: 28, y: 266, kinds: ["plant", "basket", "bucket"], s: [1.1, 1.25], fill: 0.85, room: 6 },
      { x: 140, y: 266, kinds: ["basket", "bucket", "yarn", "ball"], fill: 0.7, room: 10 },
    ],
  },
  {
    id: "park",
    bgVariants: 2,
    bg: (v) => [
      { r: [0, 0, 400, 280, 0], fill: v ? "pink" : "sky", flat: true },
      ...(v ? [{ r: [0, 120, 400, 160, 0], fill: "orange", flat: true, o: 0.35 } as Shape] : []),
      { p: "M0 170 q90 -48 180 -14 q80 -40 220 -6 V280 H0 z", fill: "leaf", flat: true },
      { p: "M0 206 q110 -28 230 -6 q90 -14 170 -2 V280 H0 z", fill: "green", flat: true },
      { p: "M140 280 q30 -40 90 -66 h34 q-40 26 -50 66 z", fill: "tan", flat: true },
    ],
    slots: [
      { x: 342, y: 44, kinds: ["sun"], fill: 0.85, room: 10 },
      { x: 52, y: 34, kinds: ["cloud"], fill: 0.75, room: 12 },
      { x: 168, y: 40, kinds: ["cloud"], fill: 0.75, room: 12 },
      { x: 262, y: 62, kinds: ["cloud"], fill: 0.6, room: 12 },
      { x: 214, y: 24, kinds: ["gull"], fill: 0.7, room: 12 },
      { x: 120, y: 70, kinds: ["gull"], fill: 0.6, room: 12 },
      { x: 300, y: 104, kinds: ["kite"], fill: 0.7, room: 10 },
      { x: 76, y: 214, kinds: ["tree"], fixed: true },
      { x: 52, y: 128, kinds: ["fruit"], fill: 0.75, room: 0 },
      { x: 82, y: 108, kinds: ["fruit"], fill: 0.75, room: 0 },
      { x: 98, y: 146, kinds: ["fruit"], fill: 0.75, room: 0 },
      { x: 38, y: 156, kinds: ["fruit"], fill: 0.6, room: 0 },
      { x: 330, y: 214, kinds: ["fence"], fixed: true },
      { x: 300, y: 184, kinds: ["bird"], fill: 0.6, room: 8 },
      { x: 200, y: 128, kinds: ["butterfly"], fill: 0.6, room: 12 },
      { x: 372, y: 150, kinds: ["butterfly"], fill: 0.5, room: 10 },
      { x: 166, y: 226, kinds: ["lamppost"], fixed: true },
      { x: 250, y: 236, kinds: ["bench"], fixed: true },
      { x: 226, y: 214, kinds: ["bird", "ball", "basket", "cat"], s: [0.8, 0.9], fill: 0.75, room: 6 },
      { x: 272, y: 214, kinds: ["bird", "bucket", "ball", "basket"], s: [0.8, 0.9], fill: 0.7, room: 6 },
      { x: 28, y: 266, kinds: ["flowers", "mushroom", "ball", "bucket"], fill: 0.85, room: 8 },
      { x: 118, y: 268, kinds: ["flowers", "mushroom", "basket", "ball"], fill: 0.8, room: 8 },
      { x: 318, y: 266, kinds: ["flowers", "ball", "bucket", "cat"], fill: 0.8, room: 8 },
      { x: 378, y: 262, kinds: ["flowers", "mushroom"], fill: 0.8, room: 6 },
    ],
  },
  {
    id: "bedroom",
    bgVariants: 3,
    bg: (v) => [
      { r: [0, 0, 400, 214, 0], fill: wallOf(v, ["pink", "cream", "sky"]), flat: true },
      { r: [0, 214, 400, 66, 0], fill: "wood", flat: true },
      { p: "M0 236 H400 M0 258 H400", fill: "brown", line: 1, flat: true },
      { p: "M0 214 H400", fill: "dark", line: 2.4 },
      { r: [246, 102, 124, 5, 1.5], fill: "wood" },
    ],
    slots: [
      { x: 86, y: 80, kinds: ["porthole"], fixed: true },
      { x: 186, y: 58, kinds: ["frame"], fill: 0.9, room: 8 },
      { x: 332, y: 46, kinds: ["clock"], fill: 0.85, room: 0 },
      { x: 260, y: 102, kinds: ["books", "blocks"], s: [0.8, 0.8], fill: 0.85, room: 3 },
      { x: 292, y: 102, kinds: ["plant", "jar", "vase"], s: [0.7, 0.8], fill: 0.85, room: 3 },
      { x: 322, y: 102, kinds: ["bear", "jar", "mug"], s: [0.8, 0.8], fill: 0.85, room: 3 },
      { x: 352, y: 102, kinds: ["books", "plant", "vase"], s: [0.75, 0.8], fill: 0.85, room: 3 },
      { x: 220, y: 262, kinds: ["rug"], fill: 0.8, room: 0 },
      { x: 40, y: 238, kinds: ["lamp"], s: [1.25, 1.3], fill: 0.9, room: 0 },
      { x: 220, y: 238, kinds: ["bed"], fixed: true },
      { x: 168, y: 192, kinds: ["pillow"], fill: 0.95, room: 4 },
      { x: 236, y: 192, kinds: ["bear", "cat", "cushion"], fill: 0.85, room: 6 },
      { x: 276, y: 192, kinds: ["books", "yarn", "ball"], s: [0.8, 0.9], fill: 0.6, room: 6 },
      { x: 104, y: 268, kinds: ["ball", "yarn", "blocks", "basket"], fill: 0.8, room: 10 },
      { x: 166, y: 272, kinds: ["slippers"], fill: 0.85, room: 8 },
      { x: 322, y: 268, kinds: ["blocks", "ball", "basket", "bucket"], fill: 0.8, room: 8 },
      { x: 374, y: 266, kinds: ["plant", "lamp"], s: [1.1, 1.15], fill: 0.8, room: 4 },
    ],
  },
];

export const SCENES: SceneDef[] = [...BASE_SCENES, ...MORE_SCENES, ...SCENES3];

export const sceneById = (id: string) => SCENES.find((s) => s.id === id) ?? SCENES[0];
