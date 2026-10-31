/**
 * The outline of a jigsaw piece as a canvas path (browser only; the cut itself is plain data in
 * ./engine, which the table server also uses).
 */
import type { Cut, Edge } from "./engine";

type Pt = [number, number];
/** A path as a start point and cubic segments [c1, c2, end]. */
type Seg = [Pt, Pt, Pt];

/**
 * One edge of unit length along u, with the knob bulging toward +v.
 * The neck pinches in, the head swells out: the classic jigsaw tab.
 */
function unitEdge(e: Edge): Seg[] {
  const { c, h, w } = e;
  const n = w * 0.5;
  return [
    [
      [0.25, 0],
      [c - n - 0.06, 0],
      [c - n, 0],
    ],
    [
      [c - n + 0.03, h * 0.3],
      [c - w, h * 0.22],
      [c - w, h * 0.58],
    ],
    [
      [c - w, h * 0.88],
      [c - w * 0.55, h],
      [c, h],
    ],
    [
      [c + w * 0.55, h],
      [c + w, h * 0.88],
      [c + w, h * 0.58],
    ],
    [
      [c + w, h * 0.22],
      [c + n - 0.03, h * 0.3],
      [c + n, 0],
    ],
    [
      [c + n + 0.06, 0],
      [0.75, 0],
      [1, 0],
    ],
  ];
}

/**
 * Builds the outline of piece (col, row) in board pixels with cell size cw × ch,
 * shifted by (ox, oy). Shared edges use the same curve from both sides, so
 * neighbours fit exactly.
 */
export function piecePath(
  cut: Cut,
  col: number,
  row: number,
  cw: number,
  ch: number,
  ox = 0,
  oy = 0,
): Path2D {
  const p = new Path2D();
  const x0 = col * cw + ox;
  const y0 = row * ch + oy;
  const x1 = x0 + cw;
  const y1 = y0 + ch;
  const k = Math.min(cw, ch);
  p.moveTo(x0, y0);
  // map a unit edge from A to B, knob toward the given normal (in pixels)
  const run = (
    a: Pt,
    b: Pt,
    e: Edge | null,
    nx: number,
    ny: number,
    reverse: boolean,
  ) => {
    if (!e) {
      p.lineTo(b[0], b[1]);
      return;
    }
    // the edge is defined from its "left/top" end; walking it backwards flips u
    const segs = unitEdge(e);
    const from = reverse ? b : a;
    const to = reverse ? a : b;
    const map = ([u, v]: Pt): Pt => [
      from[0] + (to[0] - from[0]) * u + nx * v * k * e.dir,
      from[1] + (to[1] - from[1]) * u + ny * v * k * e.dir,
    ];
    if (!reverse) {
      for (const [c1, c2, end] of segs) {
        const A = map(c1);
        const B = map(c2);
        const C = map(end);
        p.bezierCurveTo(A[0], A[1], B[0], B[1], C[0], C[1]);
      }
    } else {
      // walk the same curve end to start: reverse the segment list and swap the control points
      const pts: Pt[] = [[0, 0], ...segs.map((s) => s[2])];
      for (let i = segs.length - 1; i >= 0; i--) {
        const [c1, c2] = segs[i];
        const A = map(c2);
        const B = map(c1);
        const C = map(pts[i]);
        p.bezierCurveTo(A[0], A[1], B[0], B[1], C[0], C[1]);
      }
    }
  };
  // top: the edge between row-1 and row, positive dir bulges down (+y)
  run([x0, y0], [x1, y0], row > 0 ? cut.h[row][col] : null, 0, 1, false);
  // right: the edge between col and col+1, positive dir bulges right (+x)
  run(
    [x1, y0],
    [x1, y1],
    col < cut.cols - 1 ? cut.v[row][col + 1] : null,
    1,
    0,
    false,
  );
  // bottom: walk right to left along the edge below this row
  run(
    [x1, y1],
    [x0, y1],
    row < cut.rows - 1 ? cut.h[row + 1][col] : null,
    0,
    1,
    true,
  );
  // left: walk bottom to top along the edge left of this column
  run([x0, y1], [x0, y0], col > 0 ? cut.v[row][col] : null, 1, 0, true);
  p.closePath();
  return p;
}
