/**
 * Sakura City's streets (playtest `?playtest=env`, 23 Nov 2026, Shoaib: "they don't go with the whole Asia look"): Japanese
 * buildings instead of the Western apartment blocks, on the same footprints city.ts lays out.
 *
 * Every building is built here from boxes, gable and pent roofs and flat quads, with UVs in metres so the tiles and
 * planks keep their real size, and everything is merged into ONE mesh per material (about a dozen draw calls for the
 * whole city). Surfaces are Poly Haven CC0 scans (public/drift/japan/, SOURCES.md): kawara roof tiles, dark wood,
 * plaster, facade tiles, a shutter, corrugated tin, concrete. Two canvas textures add the details: the lattice fronts,
 * slatted upper windows, noren curtains, AC units and a vending machine (`detail`), and the shop signs (`signs`).
 *
 * The street front (city.ts's first row) is cut into narrow frontages, 5–9 m each, as Japanese streets are:
 * wooden machiya, izakaya with red lanterns and noren, Showa-era tiled shop houses with shutters and signs. Behind
 * them: narrow mixed-use mid-rises with stacked signs, and apartment blocks with balconies and AC units.
 * The glass office towers on the skyline stay city.ts's.
 */
import * as THREE from "three";
import { canvasTex, rng } from "./kit";
import type { Quality } from "./quality";

/** A footprint from city.ts: centre, facing (front = local −z, toward the track), size, floors. */
export type Lot = { x: number; z: number; yaw: number; w: number; d: number; floors: number; seed: number; front?: boolean; far?: boolean };

type Tex = "roof" | "wood" | "plaster" | "tile" | "wtile" | "shutter" | "tin" | "concrete";
type Mat = Tex | "plain" | "glass" | "detail" | "signs";
/** Metres one repeat of each scan covers (Poly Haven's measured sizes; plaster and concrete stretched to hide tiling). */
const SCALE: Record<Tex, number> = { roof: 1.5, wood: 2, plaster: 2.6, tile: 2, wtile: 1.27, shutter: 2, tin: 2.7, concrete: 2.6 };
const TEXES = Object.keys(SCALE) as Tex[];

type V3 = [number, number, number];
type Buf = { p: number[]; n: number[]; uv: number[]; c: number[] };

/** Wall colours: Tokyo's pale tile, cream and grey, a few soft tints; wood browns; tin awnings. */
const PALE = [0xf4efe6, 0xe9e1d3, 0xdcd6cc, 0xf1e2d8, 0xdfe6e4, 0xe8e2c8, 0xd6d9de];
const TILE_TINTS = [0xc79a72, 0xb58463, 0xd9b48e, 0x9b7f6a, 0xcfc2ae, 0xa9b3b8];
const WOOD = [0xa58a74, 0x8f7462, 0xb39a82];
const PLASTER = [0xfbf6ec, 0xf2e8d6, 0xe9dcc6];
/** Window glass: sky reflections, a frosted pane, curtains drawn. */
const GLASS = [0x8fa9be, 0xa9c2d6, 0x7d97ab, 0xc9d0d4, 0xd8ccb6, 0x9fb7c9];
const AWNING = [0x4f8a8b, 0xc8553d, 0x3d6b9e, 0xe0a33a, 0x6b8f4e, 0x9a4d6b];

/** Detail canvas (512 × 1024), bands from the top: lattice, slatted window, noren, AC face + vending machine + door. */
const DET: Record<"koshi" | "mushi" | "noren" | "misc", [number, number]> = { koshi: [0, 256], mushi: [256, 512], noren: [512, 768], misc: [768, 1024] };
const DW = 512;
const DH = 1024;

/** Sign words (Japanese shop and street words; no brands). */
const WORDS = ["ラーメン", "寿司", "喫茶", "本屋", "居酒屋", "うどん", "薬局", "花屋", "焼肉", "そば", "文具", "和菓子", "パン", "酒", "銭湯", "定食"];
const SIGN_COLS: [string, string][] = [
  ["#c8283c", "#ffffff"],
  ["#f3c623", "#1b1b1b"],
  ["#ffffff", "#c8283c"],
  ["#1f4e8c", "#ffffff"],
  ["#2b2b2b", "#f3c623"],
  ["#f4efe6", "#1b1b1b"],
  ["#2f7d4f", "#ffffff"],
  ["#e86a2c", "#ffffff"],
];

class Builder {
  bufs = {} as Record<Mat, Buf>;
  private x = 0;
  private z = 0;
  private cs = 1;
  private sn = 0;
  private col: V3 = [1, 1, 1];
  constructor() {
    for (const m of [...TEXES, "plain", "glass", "detail", "signs"] as Mat[]) this.bufs[m] = { p: [], n: [], uv: [], c: [] };
  }
  /** Work in this lot's own coordinates from now on (front = −z). */
  at(l: { x: number; z: number; yaw: number }) {
    this.x = l.x;
    this.z = l.z;
    this.cs = Math.cos(l.yaw);
    this.sn = Math.sin(l.yaw);
  }
  color(hex: number) {
    const c = new THREE.Color(hex);
    this.col = [c.r, c.g, c.b];
    return this;
  }
  /** Contact shade on walls: darker near the street (sunlight never reaches the bottom of a narrow street),
   *  the baked stand-in for ambient occlusion. Glass, signs and pictures keep their own light. */
  private shade = true;
  private vert(b: Buf, p: V3, n: V3, u: number, v: number) {
    b.p.push(this.x + p[0] * this.cs + p[2] * this.sn, p[1], this.z - p[0] * this.sn + p[2] * this.cs);
    b.n.push(n[0] * this.cs + n[2] * this.sn, n[1], -n[0] * this.sn + n[2] * this.cs);
    b.uv.push(u, v);
    const k = this.shade && Math.abs(n[1]) < 0.5 ? 0.58 + 0.42 * Math.pow(Math.min(1, Math.max(0, p[1]) / 4), 0.65) : 1;
    b.c.push(this.col[0] * k, this.col[1] * k, this.col[2] * k);
  }
  /** A flat face from corner `o` along U (to the right as seen from outside) and V (up): faces U × V.
   *  `uv` gives the texture rectangle; without it the scan repeats in metres, continuous across faces. */
  face(m: Mat, o: V3, U: V3, V: V3, uv?: [number, number, number, number]) {
    const b = this.bufs[m];
    this.shade = m !== "glass" && m !== "signs" && m !== "detail";
    const n = norm(cross(U, V));
    let u0: number, u1: number, v0: number, v1: number;
    if (uv) [u0, u1, v0, v1] = uv;
    else {
      const s = SCALE[m as Tex] ?? 2;
      const lu = len(U);
      const lv = len(V);
      u0 = dot(o, scale(U, 1 / lu)) / s;
      v0 = dot(o, scale(V, 1 / lv)) / s;
      u1 = u0 + lu / s;
      v1 = v0 + lv / s;
    }
    const a = o;
    const bb = add(o, U);
    const c = add(add(o, U), V);
    const d = add(o, V);
    this.vert(b, a, n, u0, v0);
    this.vert(b, bb, n, u1, v0);
    this.vert(b, c, n, u1, v1);
    this.vert(b, a, n, u0, v0);
    this.vert(b, c, n, u1, v1);
    this.vert(b, d, n, u0, v1);
  }
  /** A triangle (corners counter-clockwise as seen from outside), the scan in metres. */
  tri(m: Mat, a: V3, b2: V3, c: V3, ax: "x" | "z") {
    const b = this.bufs[m];
    this.shade = true;
    const n = norm(cross(sub(b2, a), sub(c, a)));
    const s = SCALE[m as Tex] ?? 2;
    const k = ax === "x" ? 0 : 2;
    for (const p of [a, b2, c]) this.vert(b, p, n, p[k] / s, p[1] / s);
  }
  /** A box from (x0, y0, z0) to (x1, y1, z1); `skip` leaves faces out ("f" front −z, "b" back, "l" −x, "r" +x, "t" top). */
  box(m: Mat, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = "") {
    const w = x1 - x0, h = y1 - y0, d = z1 - z0;
    if (!skip.includes("f")) this.face(m, [x1, y0, z0], [-w, 0, 0], [0, h, 0]);
    if (!skip.includes("b")) this.face(m, [x0, y0, z1], [w, 0, 0], [0, h, 0]);
    if (!skip.includes("l")) this.face(m, [x0, y0, z0], [0, 0, d], [0, h, 0]);
    if (!skip.includes("r")) this.face(m, [x1, y0, z1], [0, 0, -d], [0, h, 0]);
    if (!skip.includes("t")) this.face(m, [x0, y1, z1], [w, 0, 0], [0, 0, -d]);
  }
  /** A front-facing picture from the detail or sign canvas (pixel rectangle on the canvas). */
  pic(m: "detail" | "signs", x0: number, y0: number, z: number, w: number, h: number, px: [number, number, number, number], back = false) {
    const [W, H] = m === "detail" ? [DW, DH] : [1024, 1024];
    const [a, b, c, d] = px;
    const uv: [number, number, number, number] = [a / W, c / W, 1 - d / H, 1 - b / H];
    if (!back) this.face(m, [x0 + w, y0, z], [-w, 0, 0], [0, h, 0], uv);
    else this.face(m, [x0, y0, z], [w, 0, 0], [0, h, 0], uv);
  }
  /** A gable roof over [x0, x1] × [z0, z1], ridge along x, eaves at `ye`, `ov` overhang; the gable ends in `wall`. */
  gable(x0: number, x1: number, z0: number, z1: number, ye: number, rise: number, ov: number, wall: Mat, wallTint: number) {
    const zc = (z0 + z1) / 2;
    const yr = ye + rise;
    const W = x1 - x0 + ov * 2;
    // eaves drop a little below the wall top for the overhang
    const drop = (ov * rise) / ((z1 - z0) / 2);
    this.color(0xffffff);
    this.face("roof", [x1 + ov, ye - drop, z0 - ov], [-W, 0, 0], [0, rise + drop, zc - z0 + ov]);
    this.face("roof", [x0 - ov, ye - drop, z1 + ov], [W, 0, 0], [0, rise + drop, zc - z1 - ov]);
    // the ridge cap and the eave boards
    this.color(0x3a3d42).box("plain", x0 - ov, yr - 0.02, zc - 0.14, x1 + ov, yr + 0.18, zc + 0.14, "");
    this.color(0x2e2622);
    this.box("plain", x0 - ov, ye - drop - 0.16, z0 - ov - 0.02, x1 + ov, ye - drop, z0 - ov + 0.06, "t");
    this.box("plain", x0 - ov, ye - drop - 0.16, z1 + ov - 0.06, x1 + ov, ye - drop, z1 + ov + 0.02, "t");
    this.color(wallTint);
    this.tri(wall, [x0, ye, z0], [x0, ye, z1], [x0, yr, zc], "z");
    this.tri(wall, [x1, ye, z1], [x1, ye, z0], [x1, yr, zc], "z");
  }
  /** A pent roof (hisashi) along the front at height `y`, `out` metres deep. */
  pent(x0: number, x1: number, z0: number, y: number, out: number, drop: number) {
    this.color(0xffffff);
    this.face("roof", [x1 + 0.1, y - drop, z0 - out], [-(x1 - x0 + 0.2), 0, 0], [0, drop, out]);
    this.color(0x2e2622).box("plain", x0 - 0.1, y - drop - 0.14, z0 - out - 0.04, x1 + 0.1, y - drop, z0 - out + 0.04, "t");
  }
  geometry(m: Mat): THREE.BufferGeometry | null {
    const b = this.bufs[m];
    if (!b.p.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
    return g;
  }
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const scale = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => scale(a, 1 / (len(a) || 1));

type R = () => number;
const pick = <T>(r: R, a: T[]) => a[Math.floor(r() * a.length)];

/** Pixel rectangles on the detail canvas. */
const PX = {
  koshi: (u0: number, w: number): [number, number, number, number] => [u0, DET.koshi[0], u0 + w, DET.koshi[1]],
  noren: (k: number): [number, number, number, number] => [k * 128, DET.noren[0], k * 128 + 128, DET.noren[1]],
  ac: [0, DET.misc[0], 128, DET.misc[0] + 96] as [number, number, number, number],
  vend: [128, DET.misc[0], 224, DET.misc[1]] as [number, number, number, number],
  door: [240, DET.misc[0], 352, DET.misc[1]] as [number, number, number, number],
  shop: [368, DET.misc[0], 512, DET.misc[1]] as [number, number, number, number],
};
/** Sign canvas: 16 boards across (512 × 64, two columns, top half) and 16 hanging blades (64 × 512, bottom half). */
const board = (k: number): [number, number, number, number] => [(k % 2) * 512, Math.floor(k / 2) * 64, (k % 2) * 512 + 512, Math.floor(k / 2) * 64 + 64];
const blade = (k: number): [number, number, number, number] => [k * 64, 512, k * 64 + 64, 1024];

/** The latticed and slatted fronts: repeating across, one band each (so `wrapS` repeat works on them). */
function koshiFront(B: Builder, x0: number, x1: number, y0: number, y1: number, z: number, band: "koshi" | "mushi") {
  const w = x1 - x0;
  // one canvas width = 1.8 m of lattice
  const reps = w / 1.8;
  const [t0, t1] = DET[band];
  B.color(0xffffff).face("detail", [x1, y0, z], [-w, 0, 0], [0, y1 - y0, 0], [0, reps, 1 - t1 / DH, 1 - t0 / DH]);
}

/** A wooden machiya townhouse (or an izakaya: red lanterns, noren, a sign over the eaves). */
function machiya(B: Builder, r: R, x0: number, x1: number, z0: number, z1: number, q: Quality, izakaya: boolean) {
  const g = 3.1;
  const up = 2.5;
  const set = 0.25;
  const wood = pick(r, WOOD);
  const plaster = pick(r, PLASTER);
  // ground floor: wood all round, the street side latticed
  B.color(wood).box("wood", x0, 0, z0, x1, g, z1, "ft");
  koshiFront(B, x0, x1, 0, g, z0, "koshi");
  // a sliding door with a noren
  const dw = Math.min(1.8, (x1 - x0) * 0.35);
  const dx = r() < 0.5 ? x0 + 0.5 : x1 - 0.5 - dw;
  B.color(0xffffff).pic("detail", dx, 0, z0 - 0.02, dw, 2.2, PX.door);
  if (izakaya || r() < 0.45) B.color(0xffffff).pic("detail", dx - 0.1, 1.35, z0 - 0.06, dw + 0.2, 0.95, PX.noren(Math.floor(r() * 4)));
  // the hisashi along the front
  B.pent(x0, x1, z0, g + 0.35, 0.95, 0.38);
  // upper floor, set back, plastered, a slatted window across
  B.color(plaster).box("plaster", x0, g, z0 + set, x1, g + up, z1, "ft");
  B.color(plaster).face("plaster", [x1, g, z0 + set], [-(x1 - x0), 0, 0], [0, up, 0]);
  const ww = Math.min(x1 - x0 - 1.2, 3.6);
  koshiFront(B, (x0 + x1) / 2 - ww / 2, (x0 + x1) / 2 + ww / 2, g + 0.6, g + 1.9, z0 + set - 0.03, "mushi");
  // the main roof, ridge along the street
  B.gable(x0, x1, z0 + set, z1, g + up, Math.min(2.4, (z1 - z0) * 0.22), 0.55, "plaster", plaster);
  if (izakaya && q > 0) {
    // red lanterns hung from the eaves, a wooden sign board on the hisashi
    const n = 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      const lx = x0 + ((i + 0.5) * (x1 - x0)) / n;
      B.color(0xd8312a).box("plain", lx - 0.18, 2.05, z0 - 0.78, lx + 0.18, 2.55, z0 - 0.42);
      B.color(0x1d1a18).box("plain", lx - 0.2, 2.55, z0 - 0.8, lx + 0.2, 2.62, z0 - 0.4, "");
    }
  }
  if (izakaya || r() < 0.4) {
    const k = Math.floor(r() * 16);
    const bw = Math.min(x1 - x0 - 0.6, 3.6);
    B.color(0xffffff).pic("signs", (x0 + x1) / 2 - bw / 2, g + 0.4, z0 + set - 0.08, bw, bw / 8, board(k));
  }
}

/** A Showa-era shop house: tiled front, a shutter half up over the shop, a sign band, an awning, windows above. */
function shophouse(B: Builder, r: R, x0: number, x1: number, z0: number, z1: number, floors: number, q: Quality) {
  const H = floors * 3;
  const tileTex: Tex = r() < 0.55 ? "wtile" : "tile";
  const tint = tileTex === "tile" ? pick(r, TILE_TINTS) : pick(r, PALE);
  B.color(tint).box(tileTex, x0, 0, z0, x1, H, z1, "f");
  // front: upper floors tiled, a 0.5 m parapet
  B.color(tint).face(tileTex, [x1, 3, z0], [-(x1 - x0), 0, 0], [0, H - 3 + 0.5, 0]);
  B.color(tint).box(tileTex, x0, H, z0, x1, H + 0.5, z0 + 0.25, "b");
  B.color(tint).box(tileTex, x0, H, z1 - 0.25, x1, H + 0.5, z1, "f");
  // the shop: a lit interior, the shutter rolled half up
  const w = x1 - x0;
  shopFront(B, x0 + 0.2, x1 - 0.2, z0 + 0.3, 2.3);
  B.color(0x8a8f95).box("concrete", x0, 0, z0, x0 + 0.2, 3, z0 + 0.3, "b");
  B.color(0x8a8f95).box("concrete", x1 - 0.2, 0, z0, x1, 3, z0 + 0.3, "b");
  const open = r() < 0.2 ? 0 : 1.6 + r() * 0.7;
  B.color(pick(r, [0xd8dde2, 0x9fb0bf, 0xc9c2b6])).face("shutter", [x1 - 0.2, open, z0 + 0.25], [-(w - 0.4), 0, 0], [0, 3 - open, 0]);
  // the sign band over it
  B.color(0xffffff).pic("signs", x0 + 0.15, 2.45, z0 - 0.06, w - 0.3, Math.min(0.62, (w - 0.3) / 8), board(Math.floor(r() * 16)));
  // a striped tin awning
  if (r() < 0.6) {
    B.color(pick(r, AWNING)).face("tin", [x1 - 0.1, 2.25, z0 - 1.1], [-(w - 0.2), 0, 0], [0, 0.45, 1.1]);
  }
  // windows on the floors above: aluminium frames, glass
  for (let f = 1; f < floors; f++) {
    const y = f * 3 + 0.9;
    const n = w > 6.5 ? 2 : 1;
    const ww = Math.min(2.4, (w - 1.2) / n - 0.4);
    for (let i = 0; i < n; i++) {
      const cx = x0 + ((i + 0.5) * w) / n;
      B.color(0xd9dde0).box("plain", cx - ww / 2 - 0.08, y - 0.08, z0 - 0.06, cx + ww / 2 + 0.08, y + 1.38, z0, "t");
      B.color(pick(r, GLASS)).face("glass", [cx + ww / 2, y, z0 - 0.07], [-ww, 0, 0], [0, 1.3, 0]);
      if (q > 0 && r() < 0.5) {
        // an AC unit on a bracket under the window
        B.color(0xffffff).pic("detail", cx - 0.42, y - 0.75, z0 - 0.34, 0.84, 0.62, PX.ac);
        B.color(0xe8e8e4).box("plain", cx - 0.42, y - 0.75, z0 - 0.32, cx + 0.42, y - 0.13, z0, "f");
      }
    }
  }
  roofTop(B, r, x0, x1, z0, z1, H, q);
}

/** A slab edge at each floor line, round the front and both sides: the line that makes a wall read as floors. */
function floorBands(B: Builder, x0: number, x1: number, z0: number, z1: number, floors: number, fh: number, tint: number, from = 1) {
  const c = new THREE.Color(tint).multiplyScalar(0.86).getHex();
  for (let f = from; f < floors; f++) {
    const y = f * fh;
    B.color(c).box("concrete", x0 - 0.07, y - 0.1, z0 - 0.07, x1 + 0.07, y + 0.14, z1, "b");
  }
  // the parapet's coping
  B.color(c).box("concrete", x0 - 0.1, floors * fh, z0 - 0.1, x1 + 0.1, floors * fh + 0.2, z1 + 0.1, "");
}

/** Windows punched in a side wall (x = `xs`, facing `dir` ±1), one or two a floor, with a frame and a sill. */
function sideWindows(B: Builder, r: R, xs: number, dir: number, z0: number, z1: number, floors: number, fh: number, from: number) {
  const d = z1 - z0;
  const n = d > 9 ? 2 : 1;
  for (let f = from; f < floors; f++) {
    const y = f * fh + 0.85;
    for (let i = 0; i < n; i++) {
      if (r() < 0.15) continue;
      const cz = z0 + ((i + 0.5) * d) / n;
      const ww = 1.3;
      const x = xs + dir * 0.03;
      // frame, then the glass just in front of the wall, a sill under it
      B.color(0xd6d8d8).face("plain", [x, y - 0.07, cz + dir * (ww / 2 + 0.07)], [0, 0, -dir * (ww + 0.14)], [0, 1.39, 0]);
      B.color(pick(r, GLASS)).face("glass", [x + dir * 0.01, y, cz + (dir * ww) / 2], [0, 0, -dir * ww], [0, 1.25, 0]);
      B.color(0xbfc2c2).box("plain", Math.min(xs, xs + dir * 0.16), y - 0.12, cz - ww / 2 - 0.1, Math.max(xs, xs + dir * 0.16), y - 0.02, cz + ww / 2 + 0.1, "");
    }
  }
}

/** A narrow mixed-use mid-rise: tiled, a window band a floor, a stack of hanging signs down one corner. */
function midrise(B: Builder, r: R, l: Lot, q: Quality, near: boolean) {
  const x0 = -l.w / 2, x1 = l.w / 2, z0 = -l.d / 2, z1 = l.d / 2;
  const floors = l.floors;
  const H = floors * 3.1;
  const tileTex: Tex = r() < 0.5 ? "tile" : "wtile";
  const tint = tileTex === "tile" ? pick(r, TILE_TINTS) : pick(r, PALE);
  B.color(tint).box(tileTex, x0, 0, z0, x1, H, z1, "");
  const w = l.w;
  // ground floor: a glass shop front
  shopFront(B, x0 + 0.4, x1 - 0.4, z0 - 0.02, 2.6);
  for (let f = 1; f < floors; f++) {
    const y = f * 3.1 + 0.85;
    B.color(pick(r, GLASS)).face("glass", [x1 - 0.5, y, z0 - 0.03], [-(w - 1), 0, 0], [0, 1.55, 0]);
    if (near && q > 0) {
      // mullions every ~1.6 m
      const n = Math.max(2, Math.round((w - 1) / 1.6));
      for (let i = 0; i <= n; i++) {
        const mx = x0 + 0.5 + (i * (w - 1)) / n;
        B.color(0xcfd3d6).box("plain", mx - 0.05, y, z0 - 0.08, mx + 0.05, y + 1.55, z0 - 0.02, "t");
      }
    }
    // a frame round the window band and a sill under it
    B.color(0xc9cccc).box("plain", x0 + 0.42, y - 0.16, z0 - 0.14, x1 - 0.42, y - 0.03, z0, "");
    B.color(0x55595c).box("plain", x0 + 0.42, y + 1.55, z0 - 0.06, x1 - 0.42, y + 1.62, z0, "");
    // the back and sides get windows too (from the far side of the track)
    B.color(0x7d97ab).face("glass", [x0 + 0.6, y, z1 + 0.03], [w - 1.2, 0, 0], [0, 1.4, 0]);
  }
  floorBands(B, x0, x1, z0, z1, floors, 3.1, tint);
  if (q > 0) {
    sideWindows(B, r, x0, -1, z0 + 0.5, z1 - 0.5, floors, 3.1, 1);
    sideWindows(B, r, x1, 1, z0 + 0.5, z1 - 0.5, floors, 3.1, 1);
  }
  if (near) {
    // the sign stack: one hanging blade per floor down the front corner, readable along the street
    const side = r() < 0.5 ? -1 : 1;
    const sx = side * (l.w / 2 - 0.6);
    const top = Math.min(floors, 7);
    for (let f = 1; f < top; f++) {
      const k = Math.floor(r() * 16);
      const y = f * 3.1 + 0.3;
      const h = 2.5;
      const zf = z0 - 0.15;
      // two faces (one each way along the street) and a coloured edge
      B.color(0xffffff);
      B.face("signs", [sx, y, zf - 0.9], [0, 0, 0.9], [0, h, 0], uvOf(blade(k)));
      B.face("signs", [sx + 0.03, y, zf], [0, 0, -0.9], [0, h, 0], uvOf(blade(k)));
      B.color(0x2b2b2b).box("plain", sx - 0.06, y - 0.06, zf - 0.96, sx + 0.06, y, zf + 0.02, "");
    }
  }
  roofTop(B, r, x0, x1, z0, z1, H, q);
}

/** An apartment block (mansion): balconies along the front with frosted or concrete fronts, AC units, doors. */
function mansion(B: Builder, r: R, l: Lot, q: Quality, near: boolean) {
  const x0 = -l.w / 2, x1 = l.w / 2, z0 = -l.d / 2, z1 = l.d / 2;
  const floors = l.floors;
  const H = floors * 2.9;
  const tex: Tex = r() < 0.5 ? "concrete" : "wtile";
  const tint = pick(r, PALE);
  B.color(tint).box(tex, x0, 0, z0, x1, H + 0.6, z1, "");
  const bay = 3.6;
  const n = Math.max(2, Math.floor(l.w / bay));
  const bw = l.w / n;
  const frosted = r() < 0.5;
  for (let f = 0; f < floors; f++) {
    const y = f * 2.9;
    // sliding doors (glass) behind the balcony
    B.color(0x7f97a8).face("glass", [x1 - 0.3, y + 0.25, z0 - 0.02], [-(l.w - 0.6), 0, 0], [0, 2.05, 0]);
    if (f === 0) continue;
    // the balcony: slab, front panel, partitions
    B.color(tint).box(tex, x0, y - 0.18, z0 - 1.2, x1, y, z0, "b");
    if (frosted) B.color(0xd7dee3).face("glass", [x1, y, z0 - 1.2], [-l.w, 0, 0], [0, 1.1, 0]);
    else B.color(tint).box(tex, x0, y, z0 - 1.2, x1, y + 1.05, z0 - 1.06, "b");
    if (!near || q === 0) continue;
    for (let i = 1; i < n; i++) {
      const px = x0 + i * bw;
      B.color(0xe3e1da).box("plain", px - 0.03, y, z0 - 1.15, px + 0.03, y + 2.2, z0, "");
    }
    for (let i = 0; i < n; i++) {
      if (r() < 0.35) continue;
      const cx = x0 + (i + 0.5) * bw + (r() - 0.5) * 0.8;
      B.color(0xffffff).pic("detail", cx - 0.4, y + 0.02, z0 - 0.96, 0.8, 0.6, PX.ac);
      B.color(0xe8e8e4).box("plain", cx - 0.4, y, z0 - 0.94, cx + 0.4, y + 0.62, z0 - 0.62, "f");
    }
  }
  // side and back windows
  for (let f = 0; f < floors; f++) {
    const y = f * 2.9 + 0.9;
    B.color(0x7f97a8).face("glass", [x0 + 0.8, y, z1 + 0.02], [l.w - 1.6, 0, 0], [0, 1.2, 0]);
  }
  if (q > 0) {
    sideWindows(B, r, x0, -1, z0 + 0.4, z1 - 0.4, floors, 2.9, 0);
    sideWindows(B, r, x1, 1, z0 + 0.4, z1 - 0.4, floors, 2.9, 0);
  }
  const cop = new THREE.Color(tint).multiplyScalar(0.84).getHex();
  B.color(cop).box("concrete", x0 - 0.1, H + 0.6, z0 - 0.1, x1 + 0.1, H + 0.8, z1 + 0.1, "");
  roofTop(B, r, x0, x1, z0, z1, H + 0.6, q);
}

/** A flat roof's furniture: a railing, a water tank on legs, a stair box. */
function roofTop(B: Builder, r: R, x0: number, x1: number, z0: number, z1: number, H: number, q: Quality) {
  if (q === 0) return;
  if (r() < 0.55) {
    const cx = x0 + 1.2 + r() * Math.max(0, x1 - x0 - 2.4);
    const cz = z0 + 1.6 + r() * Math.max(0, z1 - z0 - 3.2);
    B.color(0x6a6d70).box("plain", cx - 0.6, H, cz - 0.6, cx + 0.6, H + 0.6, cz + 0.6, "");
    B.color(0xd8d3c4).box("plain", cx - 0.7, H + 0.6, cz - 0.7, cx + 0.7, H + 1.9, cz + 0.7, "");
  }
  if (r() < 0.5) {
    const cx = (x0 + x1) / 2 + (r() - 0.5) * (x1 - x0 - 3);
    B.color(0xb9b5ab).box("concrete", cx - 1.1, H, z1 - 3, cx + 1.1, H + 2.3, z1 - 0.4, "");
  }
}

/** Shop windows across [x0, x1], one picture per ~3.4 m bay so the goods keep their size. */
function shopFront(B: Builder, x0: number, x1: number, z: number, h: number) {
  const n = Math.max(1, Math.round((x1 - x0) / 3.4));
  const bw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) B.color(0xffffff).pic("detail", x0 + i * bw, 0, z, bw, h, PX.shop);
}

/** A vending machine on the pavement in front of a lot. */
function vending(B: Builder, x: number, z0: number) {
  B.color(0xf1f1ee).box("plain", x - 0.5, 0, z0 - 0.85, x + 0.5, 1.85, z0 - 0.05, "f");
  B.color(0xffffff).pic("detail", x - 0.5, 0, z0 - 0.86, 1, 1.85, PX.vend);
}

const uvOf = (px: [number, number, number, number]): [number, number, number, number] => [px[0] / 1024, px[2] / 1024, 1 - px[3] / 1024, 1 - px[1] / 1024];

/** Build the street. `lots` are city.ts's footprints (towers excluded); `near` is how far a lot may be from the
 *  track to get its small details. */
export function buildJapan(sc: THREE.Scene, lots: Lot[], tex: Record<Tex, [THREE.Texture, THREE.Texture]>, q: Quality, dist: (x: number, z: number) => number) {
  const B = new Builder();
  for (const l of lots) {
    const r = rng(l.seed * 7 + 3);
    B.at(l);
    const near = dist(l.x, l.z) < 90;
    if (l.front) {
      // the street front: narrow frontages shoulder to shoulder, each its own house
      let x = -l.w / 2;
      while (x < l.w / 2 - 3) {
        let fw = 5 + Math.floor(r() * 5);
        if (l.w / 2 - (x + fw) < 4) fw = l.w / 2 - x;
        const dd = Math.min(l.d, 8 + r() * 5);
        const z0 = -l.d / 2;
        const kind = r();
        if (kind < 0.55) machiya(B, r, x, x + fw - 0.15, z0, z0 + dd, q, r() < 0.35);
        else shophouse(B, r, x, x + fw - 0.15, z0 + (r() < 0.3 ? 0.6 : 0), z0 + dd, Math.min(l.floors, 2 + Math.floor(r() * 3)), q);
        if (q > 0 && r() < 0.18) vending(B, x + fw / 2, z0);
        x += fw;
      }
    } else if (l.w < 14 || r() < 0.35) midrise(B, r, { ...l, floors: Math.min(l.floors, 11) }, q, near);
    else mansion(B, r, { ...l, floors: Math.min(l.floors, 9) }, q, near);
  }
  const mats = materials(tex);
  for (const m of Object.keys(mats) as Mat[]) {
    const g = B.geometry(m);
    if (!g) continue;
    const mesh = new THREE.Mesh(g, mats[m]);
    mesh.castShadow = q > 0 && m !== "glass" && m !== "signs" && m !== "detail";
    mesh.receiveShadow = q > 0;
    mesh.userData.city = true;
    sc.add(mesh);
  }
}

function materials(tex: Record<Tex, [THREE.Texture, THREE.Texture]>): Record<Mat, THREE.Material> {
  const out = {} as Record<Mat, THREE.Material>;
  for (const t of TEXES) {
    const [map, nrm] = tex[t];
    out[t] = new THREE.MeshStandardMaterial({
      map,
      normalMap: nrm,
      normalScale: new THREE.Vector2(0.8, 0.8),
      vertexColors: true,
      roughness: t === "tin" || t === "shutter" ? 0.6 : t === "wtile" || t === "tile" ? 0.55 : 0.88,
      metalness: t === "tin" || t === "shutter" ? 0.25 : 0,
      side: t === "roof" ? THREE.DoubleSide : THREE.FrontSide,
    });
  }
  out.plain = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 });
  out.glass = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, metalness: 0.55, envMapIntensity: 1.2 });
  const det = detailTex();
  out.detail = new THREE.MeshStandardMaterial({ map: det, vertexColors: true, roughness: 0.7, alphaTest: 0.5 });
  const sg = signTex();
  out.signs = new THREE.MeshStandardMaterial({ map: sg, roughness: 0.55, emissive: 0xffffff, emissiveMap: sg, emissiveIntensity: 0.08 });
  return out;
}

/** Load the scans (colour + normal per surface). */
export async function loadJapanTex(): Promise<Record<Tex, [THREE.Texture, THREE.Texture]>> {
  const ld = new THREE.TextureLoader();
  const pairs = await Promise.all(TEXES.map((t) => Promise.all([ld.loadAsync(`/drift/japan/${t}_c.webp`), ld.loadAsync(`/drift/japan/${t}_n.webp`)])));
  const out = {} as Record<Tex, [THREE.Texture, THREE.Texture]>;
  TEXES.forEach((t, k) => {
    const [c, n] = pairs[k];
    c.colorSpace = THREE.SRGBColorSpace;
    for (const x of [c, n]) {
      x.wrapS = x.wrapT = THREE.RepeatWrapping;
      x.anisotropy = 4;
    }
    out[t] = [c, n];
  });
  return out;
}

/** The detail canvas: lattice, slatted window, four noren, an AC unit, a vending machine, a sliding door, a shop. */
function detailTex(): THREE.CanvasTexture {
  const t = canvasTex(DW, DH, (g) => {
    // koshi: dark wood slats over a warm dark gap, a rail top and bottom (repeats across)
    let [y0, y1] = DET.koshi;
    g.fillStyle = "#2a1d16";
    g.fillRect(0, y0, DW, y1 - y0);
    for (let x = 0; x < DW; x += 16) {
      const grd = g.createLinearGradient(x, 0, x + 10, 0);
      grd.addColorStop(0, "#6b4a35");
      grd.addColorStop(1, "#4d3425");
      g.fillStyle = grd;
      g.fillRect(x + 2, y0, 10, y1 - y0);
    }
    g.fillStyle = "#3e2a1f";
    g.fillRect(0, y0, DW, 14);
    g.fillRect(0, y1 - 18, DW, 18);
    g.fillRect(0, y0 + 108, DW, 8);
    // mushiko: plaster with tall vertical slits
    [y0, y1] = DET.mushi;
    g.fillStyle = "#efe7d8";
    g.fillRect(0, y0, DW, y1 - y0);
    g.fillStyle = "#2d211a";
    for (let x = 6; x < DW; x += 22) g.fillRect(x, y0 + 30, 11, y1 - y0 - 60);
    g.fillStyle = "#d9cdb8";
    g.fillRect(0, y0 + 24, DW, 6);
    g.fillRect(0, y1 - 30, DW, 6);
    // noren: four cloths, split in panels, a white mark on each
    [y0, y1] = DET.noren;
    const noren: [string, string][] = [
      ["#22305a", "麺"],
      ["#8c1d22", "酒"],
      ["#2a2a2a", "鮨"],
      ["#3b5a3a", "茶"],
    ];
    noren.forEach(([c, ch], k) => {
      const x = k * 128;
      g.clearRect(x, y0, 128, y1 - y0);
      g.fillStyle = c;
      for (let p = 0; p < 3; p++) g.fillRect(x + 4 + p * 41, y0 + 8, 38, y1 - y0 - 16);
      g.fillStyle = "#f4efe6";
      g.font = "bold 64px sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(ch, x + 64, y0 + 128);
      g.fillStyle = "#1a1a1a";
      g.fillRect(x, y0, 128, 8);
    });
    // misc: an AC unit face
    [y0, y1] = DET.misc;
    g.fillStyle = "#ecebe6";
    g.fillRect(0, y0, 128, 96);
    g.fillStyle = "#4a4d50";
    g.beginPath();
    g.arc(52, y0 + 48, 34, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#8a8d90";
    g.lineWidth = 3;
    for (let k = 10; k < 34; k += 7) {
      g.beginPath();
      g.arc(52, y0 + 48, k, 0, Math.PI * 2);
      g.stroke();
    }
    g.fillStyle = "#c9c8c2";
    g.fillRect(96, y0 + 14, 22, 68);
    // a vending machine front: rows of coloured bottles behind glass, a lit panel, the slot
    g.fillStyle = "#f6f6f3";
    g.fillRect(128, y0, 96, 256);
    g.fillStyle = "#cfe3ee";
    g.fillRect(134, y0 + 10, 84, 130);
    const bottle = ["#e23b3b", "#2f7dd6", "#f2b632", "#38a35a", "#f07f2d", "#7a4fc2", "#ffffff"];
    for (let row = 0; row < 4; row++)
      for (let k = 0; k < 6; k++) {
        g.fillStyle = bottle[(row * 3 + k) % bottle.length];
        g.fillRect(137 + k * 13.5, y0 + 18 + row * 31, 9, 22);
      }
    g.fillStyle = "#3a3a3a";
    g.fillRect(140, y0 + 196, 72, 26);
    g.fillStyle = "#9aa3a8";
    g.fillRect(196, y0 + 150, 16, 34);
    // a sliding wooden door with paper panes
    g.fillStyle = "#4a3426";
    g.fillRect(240, y0, 112, 256);
    g.fillStyle = "#f2ead9";
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) g.fillRect(248 + c * 34, y0 + 10 + r * 60, 28, 52);
    // a shop front: aluminium frame, a warm interior with shelves of small goods, a glass door, posters, a sheen
    const sx = 368, sw = 144;
    const grd = g.createLinearGradient(0, y0, 0, y1);
    grd.addColorStop(0, "#f2d9a6");
    grd.addColorStop(1, "#7a5a3c");
    g.fillStyle = grd;
    g.fillRect(sx, y0, sw, 256);
    const goods = ["#d8573c", "#3f7fbf", "#e9b544", "#5c9a5b", "#b5527d", "#f4efe6", "#5a4a8a"];
    for (let s2 = 0; s2 < 5; s2++) {
      g.fillStyle = "#5e4632";
      g.fillRect(sx, y0 + 70 + s2 * 34, sw, 3);
      for (let k = 0; k < 24; k++) {
        g.fillStyle = goods[(s2 * 7 + k * 3) % goods.length];
        g.fillRect(sx + 2 + k * 6, y0 + 58 + s2 * 34, 4, 11 - ((k * 5) % 4));
      }
    }
    // ceiling lights
    g.fillStyle = "#fff6dc";
    for (let k = 0; k < 4; k++) g.fillRect(sx + 10 + k * 36, y0 + 14, 22, 4);
    // posters on the glass
    g.fillStyle = "#e23b3b";
    g.fillRect(sx + 96, y0 + 96, 18, 26);
    g.fillStyle = "#f3c623";
    g.fillRect(sx + 118, y0 + 100, 16, 22);
    // the frame: mullions, a transom, the door
    g.fillStyle = "#c9ced2";
    for (const mx of [0, 46, 92, 140]) g.fillRect(sx + mx, y0, 4, 256);
    g.fillRect(sx, y0, sw, 8);
    g.fillRect(sx, y0 + 44, sw, 4);
    g.fillRect(sx, y1 - 10, sw, 10);
    g.fillStyle = "rgba(40,30,20,0.55)";
    g.fillRect(sx + 50, y0 + 48, 40, 198);
    // a sky sheen across the glass
    const sh = g.createLinearGradient(sx, y0, sx + sw, y1);
    sh.addColorStop(0, "rgba(220,235,250,0.35)");
    sh.addColorStop(0.45, "rgba(220,235,250,0.05)");
    sh.addColorStop(0.6, "rgba(220,235,250,0.22)");
    sh.addColorStop(1, "rgba(220,235,250,0.02)");
    g.fillStyle = sh;
    g.fillRect(sx, y0, sw, 256);
  });
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** The sign canvas: shop boards across (top half) and hanging blades (bottom half), Japanese words. */
function signTex(): THREE.CanvasTexture {
  const t = canvasTex(1024, 1024, (g) => {
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (let k = 0; k < 16; k++) {
      const [bg, fg] = SIGN_COLS[k % SIGN_COLS.length];
      const [x0, y0] = board(k);
      g.fillStyle = bg;
      g.fillRect(x0, y0, 512, 64);
      g.fillStyle = fg;
      g.fillRect(x0 + 6, y0 + 5, 500, 3);
      g.fillRect(x0 + 6, y0 + 56, 500, 3);
      g.font = "bold 42px sans-serif";
      g.fillText(WORDS[k], x0 + 256, y0 + 33);
    }
    for (let k = 0; k < 16; k++) {
      const [bg, fg] = SIGN_COLS[(k + 3) % SIGN_COLS.length];
      const [x0, y0] = blade(k);
      g.fillStyle = bg;
      g.fillRect(x0, y0, 64, 512);
      g.fillStyle = fg;
      g.font = "bold 44px sans-serif";
      const w = WORDS[(k + 5) % WORDS.length];
      const chars = [...w];
      const step = Math.min(96, 440 / chars.length);
      chars.forEach((ch, i) => g.fillText(ch, x0 + 32, y0 + 40 + step * i + step / 2 - 20));
    }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
