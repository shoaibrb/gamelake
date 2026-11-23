/**
 * Spot the Difference pictures are described once, as shapes with colour ROLES, and drawn by whichever look is equipped
 * (`render.ts`): Funny Pages (ink outlines, flat colours), Watercolour (soft edges, paper) or Clay (no outlines, soft light and
 * shadow). So every level plays the same in every look, with the differences in the same places.
 *
 * Scene coordinates: 400 × 280 (W × H), y down.
 */

export const W = 400;
export const H = 280;

/** Colour roles; each look maps them to its own palette. */
export type Role =
  | "red" | "orange" | "yellow" | "green" | "leaf" | "teal" | "blue" | "sky" | "navy" | "purple" | "pink"
  | "brown" | "wood" | "tan" | "cream" | "white" | "grey" | "dark" | "gold" | "glass" | "night" | "water";

/** One shape. Exactly one of r / e / p. `line`: drawn as a stroke only (no fill), in `fill`'s colour or ink. */
export type Shape = {
  /** Rect: x, y, w, h, corner radius. */
  r?: [number, number, number, number, number?];
  /** Ellipse: cx, cy, rx, ry. */
  e?: [number, number, number, number];
  /** SVG path data. */
  p?: string;
  fill: Role;
  /** Stroke only (thin detail lines: handles, hands, whiskers). */
  line?: number;
  /** No outline in Funny Pages (flat inner panels, highlights). */
  flat?: boolean;
  /** Clay: give it the soft highlight. */
  shine?: boolean;
  /** Fill opacity (glass, shadows). */
  o?: number;
};

/** What a prop can change into between the two pictures. */
export type Op = "presence" | "colour" | "variant" | "count" | "flip" | "size" | "move";

export type PropDef = {
  /** Draws the prop around its own origin at scale 1. */
  draw: (it: Item) => Shape[];
  /** Bounding box at scale 1: x0, y0, x1, y1 (around the origin). */
  box: [number, number, number, number];
  /** Colours it may take (its main colour role `c`). */
  colours?: Role[];
  /** Number of variants (`v` 0 … variants-1). */
  variants?: number;
  /** Count range for `n` (books on a shelf, leaves, apples). */
  count?: [number, number];
  /** The changes this prop can show. `presence` is always allowed for slot items. */
  ops: Op[];
  /** Of those, the ones too small to spot on Easy (a bow's colour, clock hands). */
  subtle?: Op[];
};

/** A prop placed in a picture. */
export type Item = {
  /** Prop kind (key of PROPS). */
  k: string;
  x: number;
  y: number;
  /** Scale. */
  s: number;
  c: Role;
  v: number;
  n: number;
  f: boolean;
};

/** A place in a scene where something may stand. */
export type Slot = {
  x: number;
  y: number;
  /** Kinds that fit here. */
  kinds: string[];
  /** Scale range. */
  s?: [number, number];
  /** Chance it is filled (fixed props: 1). */
  fill?: number;
  /** Fixed (part of the room): always there, never removed. */
  fixed?: boolean;
  /** How far it may move as a difference (px). */
  room?: number;
  /** Colours of the ground behind it (a grey rock on the grey moon would vanish): the thing never takes them. */
  avoid?: Role[];
};

export type SceneDef = {
  id: string;
  /** Background shapes in scene coordinates (walls, sky, floor), drawn under everything. */
  bg: (v: number) => Shape[];
  /** Background variants (wall colour, time of day). */
  bgVariants: number;
  /** Slots in drawing order (back to front). */
  slots: Slot[];
};

/** A built picture: the items in drawing order (null = empty slot). */
export type Layout = { scene: string; bg: number; items: (Item | null)[] };

/** One difference: the slot it is in and where to tap (scene coordinates, padded). */
export type Diff = { slot: number; op: Op; box: [number, number, number, number] };

export type Level = { scene: string; seed: number; a: Layout; b: Layout; diffs: Diff[] };

export type Look = "ink" | "wash" | "clay";
