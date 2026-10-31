import { TILES, type Placed, type State } from "./engine";

/**
 * Where each tile of the line of play sits, in tile units (a tile is 2×1).
 * The first tile sits in the middle. The right arm runs right, turns down at the edge with a corner tile and comes
 * back along the next row; the left arm mirrors it upward. Doubles lie crosswise, except as a corner.
 */
export type Box = {
  t: number;
  /** Centre, in units. */
  x: number;
  y: number;
  vert: boolean;
  /** Pips on the top (vertical) or left (horizontal) half, and on the other half. */
  v1: number;
  v2: number;
  arm: "C" | "L" | "R";
};

type Cursor = { x: number; y: number; dir: 1 | -1; dbl: number | null };

function runArm(
  items: Placed[],
  start: Cursor,
  vdir: 1 | -1,
  half: number,
  arm: "L" | "R",
  out: Box[],
) {
  let { x: cur, y, dir, dbl } = start;
  for (const p of items) {
    const double = p.inner === p.outer;
    const len = double ? 1 : 2;
    if (Math.abs(cur + dir * len) > half + 1e-6) {
      // corner: stand this tile upright, hanging off the open end, then come back the other way
      let cx: number;
      let cy: number;
      let ny: number;
      if (dbl !== null) {
        cx = dbl;
        cy = y + vdir * 2;
        ny = y + vdir * 2.5;
      } else {
        cx = cur - dir * 0.5;
        cy = y + vdir * 1.5;
        ny = y + vdir * 2;
      }
      out.push({
        t: p.t,
        x: cx,
        y: cy,
        vert: true,
        v1: vdir === 1 ? p.inner : p.outer,
        v2: vdir === 1 ? p.outer : p.inner,
        arm,
      });
      dir = -dir as 1 | -1;
      cur = cx + dir * 0.5;
      y = ny;
      dbl = null;
      continue;
    }
    if (double) {
      const x = cur + dir * 0.5;
      out.push({ t: p.t, x, y, vert: true, v1: p.inner, v2: p.inner, arm });
      dbl = x;
      cur += dir;
    } else {
      const x = cur + dir;
      out.push({
        t: p.t,
        x,
        y,
        vert: false,
        v1: dir === 1 ? p.inner : p.outer,
        v2: dir === 1 ? p.outer : p.inner,
        arm,
      });
      dbl = null;
      cur += dir * 2;
    }
  }
}

/** Lay out the line with a table `width` units wide. Extra tiles can be appended to an arm (for previews). */
export function layout(
  s: State,
  width: number,
  extra?: { L?: Placed[]; R?: Placed[] },
): Box[] {
  const out: Box[] = [];
  if (s.center === null) return out;
  const half = width / 2;
  const cd = s.cl === s.cr;
  out.push({ t: s.center, x: 0, y: 0, vert: cd, v1: s.cl, v2: s.cr, arm: "C" });
  const w = cd ? 0.5 : 1;
  runArm(
    [...s.R, ...(extra?.R ?? [])],
    { x: w, y: 0, dir: 1, dbl: cd ? 0 : null },
    1,
    half,
    "R",
    out,
  );
  runArm(
    [...s.L, ...(extra?.L ?? [])],
    { x: -w, y: 0, dir: -1, dbl: cd ? 0 : null },
    -1,
    half,
    "L",
    out,
  );
  return out;
}

export const boxW = (b: Box) => (b.vert ? 1 : 2);
export const boxH = (b: Box) => (b.vert ? 2 : 1);

export function bounds(boxes: Box[]) {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const b of boxes) {
    x0 = Math.min(x0, b.x - boxW(b) / 2);
    x1 = Math.max(x1, b.x + boxW(b) / 2);
    y0 = Math.min(y0, b.y - boxH(b) / 2);
    y1 = Math.max(y1, b.y + boxH(b) / 2);
  }
  if (!boxes.length) return { x0: -1, x1: 1, y0: -0.5, y1: 0.5 };
  return { x0, x1, y0, y1 };
}

/** A pretend next tile on each arm, so there's always room for the one about to be played. */
const PROBE = {
  L: [{ t: -1, inner: 9, outer: 8 }],
  R: [{ t: -1, inner: 9, outer: 8 }],
};

export type Fit = { width: number; unit: number; ox: number; oy: number };

/**
 * Pick the table width (in tiles) that lets the tiles be biggest in a box of w×h pixels.
 * `prev` keeps the old width while it's still nearly as good, so the line doesn't jump around.
 */
export function fit(
  s: State,
  w: number,
  h: number,
  maxUnit: number,
  prev?: number,
): Fit {
  let best: Fit | null = null;
  let keep: Fit | null = null;
  const extra = PROBE;
  for (let width = 6; width <= 24; width++) {
    const b = bounds(layout(s, width, extra));
    const bw = Math.max(b.x1 - b.x0, 2);
    const bh = Math.max(b.y1 - b.y0, 2);
    const unit = Math.min(w / bw, h / bh, maxUnit);
    const f = {
      width,
      unit,
      ox: w / 2 - ((b.x0 + b.x1) / 2) * unit,
      oy: h / 2 - ((b.y0 + b.y1) / 2) * unit,
    };
    if (!best || unit >= best.unit - 1e-6) best = f;
    if (width === prev) keep = f;
  }
  if (keep && best && keep.unit >= best.unit * 0.9) return keep;
  return best!;
}

/** Face values for a tile in the hand, high number on top. */
export const faces = (t: number) => TILES[t];
