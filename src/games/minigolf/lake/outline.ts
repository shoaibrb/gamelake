/**
 * Mini Golf 3D: outlines of a hole's pieces and chasms as clipper polygons (units × S), shared by the 3D scene and the
 * guide diagrams (no three.js here, so a diagram never pulls it in).
 */
import ClipperLib from "clipper-lib";
import { dirDeg, type Hole, type Piece } from "./engine";

export const S = 1000;
export type Poly = { X: number; Y: number }[];

export function offsetPiece(pts: [number, number, number?][], d: number): Poly[] {
  const co = new ClipperLib.ClipperOffset(2, 0.008 * S);
  co.AddPath(
    pts.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) })),
    ClipperLib.JoinType.jtRound,
    ClipperLib.EndType.etOpenRound,
  );
  const out = new ClipperLib.Paths();
  co.Execute(out, d * S);
  return out;
}
/** A box piece's outline grown to half width `d` (its rounded outer corners grow with it; joins stay square). */
export function boxPiece(pc: Piece, d: number): Poly[] {
  const hw = (pc.w ?? 3.2) / 2;
  const out: Poly[] = [];
  for (let i = 0; i + 1 < pc.pts.length; i++) {
    const [ax, ay] = pc.pts[i];
    const [bx, by] = pc.pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / len;
    const uy = (by - ay) / len;
    const grow = d - hw;
    const ra = i === 0 ? Math.min(pc.box ?? 0, hw) + grow : 0;
    const rb = i + 2 === pc.pts.length ? Math.min(pc.box ?? 0, hw) + grow : 0;
    const poly: Poly = [];
    // corners in the box's frame (u along, n across), counter-clockwise from the start's right-hand corner
    const corners: [number, number, number, number][] = [
      [0, -d, ra, Math.PI],
      [len, -d, rb, -Math.PI / 2],
      [len, d, rb, 0],
      [0, d, ra, Math.PI / 2],
    ];
    corners.forEach(([u0, n0, r, a0], k) => {
      if (r <= 1e-6) {
        poly.push({ X: Math.round((ax + ux * u0 - uy * n0) * S), Y: Math.round((ay + uy * u0 + ux * n0) * S) });
        return;
      }
      const cu = u0 + (k === 0 || k === 3 ? r : -r);
      const cn = n0 + (k < 2 ? r : -r);
      for (let j = 0; j <= 8; j++) {
        const a = a0 + (j / 8) * (Math.PI / 2);
        const pu = cu + Math.cos(a) * r;
        const pn = cn + Math.sin(a) * r;
        poly.push({ X: Math.round((ax + ux * pu - uy * pn) * S), Y: Math.round((ay + uy * pu + ux * pn) * S) });
      }
    });
    out.push(poly);
  }
  return out;
}
/** The open part of every chasm on a hole (the chasm minus its bridges), as outlines. */
export function chasmCuts(h: Hole): Poly[] {
  const out: Poly[] = [];
  for (const ch of h.chasms ?? []) {
    const [ux, uy] = dirDeg(ch.deg ?? 0);
    const at = (u: number, n: number) => ({ X: Math.round((ch.x + ux * u - uy * n) * S), Y: Math.round((ch.y + uy * u + ux * n) * S) });
    const rect = [at(-ch.hx, -ch.hy), at(ch.hx, -ch.hy), at(ch.hx, ch.hy), at(-ch.hx, ch.hy)];
    const strips = (ch.bridges ?? []).map((b) => [at(b.at - b.w / 2, -ch.hy - 1), at(b.at + b.w / 2, -ch.hy - 1), at(b.at + b.w / 2, ch.hy + 1), at(b.at - b.w / 2, ch.hy + 1)]);
    for (const e of clip([rect], strips, ClipperLib.ClipType.ctDifference)) out.push(e.outer);
  }
  return out;
}
export const pieceOutline = (pc: Piece, d: number) => (pc.box !== undefined ? boxPiece(pc, d) : offsetPiece(pc.pts, d));

export function clip(subj: Poly[], cl: Poly[], type: number): { outer: Poly; holes: Poly[] }[] {
  const c = new ClipperLib.Clipper();
  c.AddPaths(subj, ClipperLib.PolyType.ptSubject, true);
  if (cl.length) c.AddPaths(cl, ClipperLib.PolyType.ptClip, true);
  const tree = new ClipperLib.PolyTree();
  c.Execute(type, tree, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return ClipperLib.JS.PolyTreeToExPolygons(tree);
}
