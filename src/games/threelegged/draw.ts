/**
 * Three-Legged Dash drawing: the "Sports Day" paper-cut look (Shoaib picked B on the co-op canvas, 21 Nov 2026). Flat
 * paper shapes with white sticker edges on a sunny school field: the school with its Sports Day banner and the stands far
 * back, four grass lanes with chalk lines, red-and-white foam hurdles, pairs in team colours with race bibs.
 *
 * Everything is drawn in CSS px of the canvas; `u` scales a 1280 × 720 design to the canvas.
 */
import { APPROACH, COURSES, LANES, PERFECT_MS, STRIDE, WINDOW_MS, beatAt, isTie, type Pair, type Race } from "./engine";

export const NAVY = "#1f2a44";
export const TEAM = ["#3fa7e8", "#5fb84a", "#9b6ad9", "#ffd23f"];
const TEAM_INK = ["#fff", "#fff", "#fff", NAVY];
const SKINS: [string, string][] = [
  ["#8d5a3b", "#f2c4a0"],
  ["#f6d2b5", "#c98b62"],
  ["#c98b62", "#f6d2b5"],
  ["#f2c4a0", "#8d5a3b"],
];
const HAIRS: [string, string][] = [
  ["#1d1a24", "#c58b3c"],
  ["#5a3a22", "#1d1a24"],
  ["#1d1a24", "#7a4a2a"],
  ["#3b2618", "#1d1a24"],
];
/** Ground line and size of each lane (back to front) as shares of the canvas height / of u. */
const LANE_Y = [0.622, 0.69, 0.767, 0.864];
const LANE_S = [0.6, 0.74, 0.9, 1.18];
const TRACK_TOP = 0.561;
const TRACK_BOT = 0.903;

export type Cam = { x: number; u: number; w: number; h: number; anchor: number };

export function makeCam(w: number, h: number, focus: number, prev: Cam | null, spread = 0): Cam {
  // a little bigger than a plain fit: the lanes are what matters, the sky can give way
  const u = Math.min((w / 1280) * 1.2, (h / 720) * 1.15);
  // the camera trails the pair(s) it follows; two pairs far apart: it looks between them
  const target = focus + spread * 0.5;
  const x = prev ? prev.x + (target - prev.x) * 0.12 : target;
  return { x, u, w, h, anchor: spread > 0 ? 0.42 : 0.3 };
}
export const laneY = (c: Cam, lane: number) => c.h * LANE_Y[lane];
export const laneS = (c: Cam, lane: number) => LANE_S[lane] * c.u;
/** Screen x of world metre x in a lane (lanes further back move less, as if further away). */
export const sx = (c: Cam, lane: number, x: number) => c.w * c.anchor + (x - c.x) * 56 * laneS(c, lane);

/* ---------- paper helpers ---------- */
function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}
/** Fill the current path with a white paper edge round it. */
function paper(g: CanvasRenderingContext2D, fill: string, edge: number) {
  g.lineJoin = "round";
  g.strokeStyle = "#fff";
  g.lineWidth = edge * 2;
  g.stroke();
  g.fillStyle = fill;
  g.fill();
}

/* ---------- sky and the far side of the field (one wide tile, cached by the page) ---------- */
export const TILE_W = 1700;
export function drawBackTile(g: CanvasRenderingContext2D, u: number, h: number) {
  const W = TILE_W * u;
  const e = 3 * u;
  g.fillStyle = "#8fd0f5";
  g.fillRect(0, 0, W, h);
  const ground = h * TRACK_TOP;
  // clouds
  for (const [cx, cy, s] of [
    [210, 0.17, 1],
    [760, 0.12, 0.8],
    [1250, 0.21, 1.1],
    [1560, 0.1, 0.7],
  ]) {
    const x = cx * u;
    const y = h * cy;
    const k = s * u;
    g.beginPath();
    g.moveTo(x - 70 * k, y + 20 * k);
    g.arc(x - 40 * k, y + 2 * k, 30 * k, Math.PI * 0.8, Math.PI * 1.8);
    g.arc(x + 12 * k, y - 10 * k, 40 * k, Math.PI * 1.05, Math.PI * 1.95);
    g.arc(x + 56 * k, y + 6 * k, 26 * k, Math.PI * 1.3, Math.PI * 0.4);
    g.closePath();
    g.fillStyle = "#6fb6de";
    g.save();
    g.translate(0, 5 * u);
    g.fill();
    g.restore();
    paper(g, "#fff", e);
  }
  // trees
  for (const [x, r, c] of [
    [60, 60, "#3f9e4d"],
    [150, 48, "#56b45a"],
    [1180, 52, "#3f9e4d"],
    [1630, 58, "#56b45a"],
  ] as [number, number, string][]) {
    const tx = x * u;
    rr(g, tx - 8 * u, ground - 104 * u, 16 * u, 96 * u, 3 * u);
    paper(g, "#8a5a3b", e);
    g.beginPath();
    g.arc(tx, ground - 120 * u - r * 0.4 * u, r * u, 0, Math.PI * 2);
    paper(g, c, e);
  }
  // the stands with a paper crowd
  const bx = 220 * u;
  const by = ground - 140 * u;
  g.beginPath();
  g.moveTo(bx, ground - 6 * u);
  g.lineTo(bx + 10 * u, by);
  g.lineTo(bx + 400 * u, by);
  g.lineTo(bx + 410 * u, ground - 6 * u);
  g.closePath();
  paper(g, "#5d7fb8", e);
  const shirts = ["#e8453c", "#ffd23f", "#3fa7e8", "#5fb84a", "#9b6ad9", "#ff8fb1"];
  const skins = ["#f2c4a0", "#c98b62", "#8d5a3b", "#f6d2b5"];
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < 12; i++) {
      const x = bx + (32 + i * 31 + row * 8) * u;
      const y = by + (30 + row * 36) * u;
      rr(g, x - 11 * u, y, 22 * u, 22 * u, 8 * u);
      g.fillStyle = shirts[(i + row) % 6];
      g.fill();
      g.beginPath();
      g.arc(x, y - 6 * u, 9 * u, 0, Math.PI * 2);
      g.fillStyle = skins[(i * 3 + row) % 4];
      g.fill();
      if ((i + row) % 4 === 1) {
        g.beginPath();
        g.moveTo(x + 8 * u, y + 4 * u);
        g.lineTo(x + 17 * u, y - 14 * u);
        g.strokeStyle = skins[(i * 3 + row) % 4];
        g.lineWidth = 5 * u;
        g.lineCap = "round";
        g.stroke();
      }
    }
  // the school with its clock and banner
  const sxx = 700 * u;
  const top = ground - 190 * u;
  g.beginPath();
  g.moveTo(sxx + 260 * u, top - 112 * u);
  g.lineTo(sxx + 310 * u, top - 72 * u);
  g.lineTo(sxx + 210 * u, top - 72 * u);
  g.closePath();
  paper(g, "#9b3d2f", e);
  rr(g, sxx + 220 * u, top - 76 * u, 80 * u, 120 * u, 2 * u);
  paper(g, "#e57a5f", e);
  rr(g, sxx, top, 520 * u, ground - top - 4 * u, 2 * u);
  paper(g, "#d8644b", e);
  g.beginPath();
  g.moveTo(sxx - 20 * u, top + 4 * u);
  g.lineTo(sxx + 260 * u, top - 50 * u);
  g.lineTo(sxx + 540 * u, top + 4 * u);
  g.closePath();
  paper(g, "#9b3d2f", e);
  g.beginPath();
  g.arc(sxx + 260 * u, top - 36 * u, 24 * u, 0, Math.PI * 2);
  g.fillStyle = "#fff";
  g.fill();
  g.beginPath();
  g.moveTo(sxx + 260 * u, top - 36 * u);
  g.lineTo(sxx + 260 * u, top - 52 * u);
  g.moveTo(sxx + 260 * u, top - 36 * u);
  g.lineTo(sxx + 272 * u, top - 30 * u);
  g.strokeStyle = NAVY;
  g.lineWidth = 4 * u;
  g.lineCap = "round";
  g.stroke();
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 2; j++) {
      rr(g, sxx + (28 + i * 62) * u, top + (32 + j * 64) * u, 40 * u, 40 * u, 4 * u);
      g.fillStyle = "#cfeefc";
      g.fill();
    }
  rr(g, sxx + 232 * u, ground - 66 * u, 56 * u, 62 * u, 2 * u);
  g.fillStyle = NAVY;
  g.fill();
  // the banner (words are the game's own sign, drawn by the page in its language)
  g.beginPath();
  g.moveTo(sxx + 50 * u, top - 4 * u);
  g.quadraticCurveTo(sxx + 260 * u, top + 36 * u, sxx + 470 * u, top - 4 * u);
  g.lineTo(sxx + 470 * u, top + 36 * u);
  g.quadraticCurveTo(sxx + 260 * u, top + 76 * u, sxx + 50 * u, top + 36 * u);
  g.closePath();
  paper(g, "#ffd23f", e);
  // the grass verge behind the track
  g.fillStyle = "#4aa64a";
  g.fillRect(0, ground - 14 * u, W, 20 * u);
}
/** The banner's words, drawn over the cached tile (each copy of it). */
export function drawBanner(g: CanvasRenderingContext2D, ox: number, u: number, h: number, text: string) {
  const ground = h * TRACK_TOP;
  const top = ground - 190 * u;
  g.save();
  g.font = `800 ${Math.round(28 * u)}px "Baloo 2", system-ui, sans-serif`;
  g.textAlign = "center";
  g.fillStyle = NAVY;
  g.fillText(text, ox + 960 * u, top + 42 * u, 380 * u);
  g.restore();
}

/* ---------- the track (static bands, cached) ---------- */
export function drawTrack(g: CanvasRenderingContext2D, w: number, h: number, u: number) {
  const top = h * TRACK_TOP;
  const bot = h * TRACK_BOT;
  g.fillStyle = "#62bb52";
  g.fillRect(0, top, w, bot - top);
  const edges = [top, ...LANE_Y.map((y, i) => h * y + 14 * LANE_S[i] * u)];
  for (let i = 0; i < LANES; i++) {
    if (i % 2) {
      g.fillStyle = "#58b049";
      g.fillRect(0, edges[i], w, edges[i + 1] - edges[i]);
    }
  }
  g.fillStyle = "#fff";
  for (const y of edges.slice(1)) g.fillRect(0, y - 1.5 * u, w, 3 * u);
  g.fillStyle = "#4aa64a";
  g.fillRect(0, bot - 2, w, h - bot + 2);
  g.strokeStyle = "#3b8f3c";
  g.lineWidth = 3 * u;
  for (let i = 0; i * 96 * u < w; i++) {
    const x = (30 + i * 96) * u;
    const y = h - 20 * u;
    if (y < bot + 10 * u) break;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + 6 * u, y - 16 * u, x + 12 * u, y);
    g.stroke();
  }
}

/* ---------- things on the track that move with the camera ---------- */
export function drawMarks(g: CanvasRenderingContext2D, c: Cam, r: Race, words: { start: string; finish: string }) {
  const len = r.course.len;
  const u = c.u;
  // chalk marks every 10 m, start and finish lines
  for (let m = 0; m <= len; m += 10) {
    for (let lane = 0; lane < LANES; lane++) {
      const x = sx(c, lane, m);
      if (x < -40 || x > c.w + 40) continue;
      const y = laneY(c, lane);
      const s = laneS(c, lane);
      if (m === len) {
        // the finish: a chequered strip across the lane
        const hh = 46 * s;
        for (let k = 0; k < 6; k++)
          for (let j = 0; j < 2; j++) {
            g.fillStyle = (k + j) % 2 ? NAVY : "#fff";
            g.fillRect(x + j * 6 * s, y + 14 * s - hh + (k * hh) / 6, 6 * s, hh / 6 + 0.5);
          }
      } else {
        g.fillStyle = m === 0 ? "#fff" : "rgba(255,255,255,0.75)";
        g.fillRect(x - (m === 0 ? 3 : 1.5) * s, y + 14 * s - 44 * s, (m === 0 ? 6 : 3) * s, 44 * s);
      }
    }
    const fx = sx(c, LANES - 1, m);
    if (m > 0 && m < len && fx > -40 && fx < c.w + 40) {
      g.fillStyle = "rgba(255,255,255,0.8)";
      g.font = `800 ${Math.round(18 * u)}px "Baloo 2", system-ui, sans-serif`;
      g.textAlign = "center";
      g.fillText(`${m} m`, fx, c.h * TRACK_BOT + 22 * u);
    }
  }
  // the finish: a flag on a tall pole at the near edge of the track
  const fx = sx(c, LANES - 1, len);
  if (fx > -200 && fx < c.w + 200) {
    const base = c.h * TRACK_BOT - 4 * u;
    const top2 = base - 250 * u;
    rr(g, fx - 5 * u, top2, 10 * u, base - top2, 4 * u);
    paper(g, NAVY, 2.5 * u);
    g.save();
    g.font = `800 ${Math.round(22 * u)}px "Baloo 2", system-ui, sans-serif`;
    const fw = g.measureText(words.finish).width + 30 * u;
    g.beginPath();
    g.moveTo(fx + 5 * u, top2 + 6 * u);
    g.lineTo(fx + 5 * u + fw, top2 + 12 * u);
    g.lineTo(fx + 5 * u + fw - 10 * u, top2 + 30 * u);
    g.lineTo(fx + 5 * u + fw, top2 + 48 * u);
    g.lineTo(fx + 5 * u, top2 + 50 * u);
    g.closePath();
    paper(g, "#e8453c", 3 * u);
    g.fillStyle = "#fff";
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.fillText(words.finish, fx + 14 * u, top2 + 29 * u);
    g.restore();
  }
}

/** A red-and-white foam hurdle (knocked: lying on its side). */
export function hurdle(g: CanvasRenderingContext2D, x: number, gy: number, s: number, knocked: boolean) {
  const w = 64 * s;
  const h = 40 * s;
  g.save();
  g.translate(x, gy + 6 * s);
  if (knocked) {
    g.translate(w * 0.5, 0);
    g.rotate(0.95);
    g.translate(-w * 0.5, 0);
  }
  g.lineJoin = "round";
  const legs = () => {
    g.beginPath();
    g.rect(0, -h, 6 * s, h);
    g.rect(w - 6 * s, -h, 6 * s, h);
    g.rect(-8 * s, -3 * s, 20 * s, 5 * s);
    g.rect(w - 12 * s, -3 * s, 20 * s, 5 * s);
  };
  legs();
  g.strokeStyle = "#fff";
  g.lineWidth = 6 * s;
  g.stroke();
  rr(g, -4 * s, -h, w + 8 * s, 13 * s, 3 * s);
  g.stroke();
  legs();
  g.fillStyle = NAVY;
  g.fill();
  rr(g, -4 * s, -h, w + 8 * s, 13 * s, 3 * s);
  g.fillStyle = "#fff";
  g.fill();
  g.fillStyle = "#e8453c";
  for (let i = 0; i < 4; i++) g.fillRect(-4 * s + (i * (w + 8 * s)) / 4, -h, (w + 8 * s) / 8, 13 * s);
  g.restore();
}

/* ---------- runners ---------- */
type Limb = [number, number][];
function line(g: CanvasRenderingContext2D, pts: Limb, col: string, w: number) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.strokeStyle = col;
  g.lineWidth = w;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.stroke();
}
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};
/** A leg from the hip: thigh angle from straight down (+ = forward), knee bend (− = foot back). */
function leg(hx: number, hy: number, s: number, a: number, bend: number): Limb {
  const kx = hx + Math.sin(a) * 30 * s;
  const ky = hy + Math.cos(a) * 30 * s;
  const b = a + bend;
  return [
    [hx, hy],
    [kx, ky],
    [kx + Math.sin(b) * 30 * s, ky + Math.cos(b) * 30 * s],
  ];
}

type Pose = { near: number; far: number; bend: [number, number]; arm: number; bob: number; air: boolean };
function runner(g: CanvasRenderingContext2D, x: number, gy: number, s: number, shirt: string, skin: string, hair: string, pose: Pose, edge: boolean, bib: string | null, face = true) {
  const W = edge ? 6 * s : 0;
  const col = (c: string) => (edge ? "#fff" : c);
  const hx = x;
  const hy = gy - 60 * s - pose.bob;
  const lean = 0.2;
  const shx = hx + Math.sin(lean) * 48 * s;
  const shy = hy - Math.cos(lean) * 48 * s;
  const head: [number, number] = [shx + 6 * s, shy - 25 * s];
  const shorts = NAVY;
  const sk = shade(skin, -0.12);
  // far leg and far arm
  const lf = leg(hx, hy, s, pose.far, pose.bend[1]);
  line(g, lf, col(sk), 11 * s + W);
  line(g, [[shx, shy + 6 * s], [shx - Math.sin(pose.arm) * 18 * s, shy + 20 * s], [shx - Math.sin(pose.arm) * 8 * s + 10 * s, shy + 34 * s]], col(sk), 9 * s + W);
  if (!edge) line(g, [lf[0], [lf[0][0] + (lf[1][0] - lf[0][0]) * 0.5, lf[0][1] + (lf[1][1] - lf[0][1]) * 0.5]], shade(shorts, -0.15), 14 * s);
  // torso and shorts
  line(g, [[hx, hy], [shx, shy]], col(shirt), 28 * s + W);
  if (!edge) {
    g.beginPath();
    g.moveTo(hx - 12 * s, hy - 8 * s);
    g.lineTo(hx + 13 * s, hy - 8 * s);
    g.lineTo(hx + 12 * s, hy + 15 * s);
    g.lineTo(hx - 11 * s, hy + 15 * s);
    g.closePath();
    g.fillStyle = shorts;
    g.fill();
  }
  // near leg
  const ln = leg(hx, hy, s, pose.near, pose.bend[0]);
  line(g, ln, col(skin), 11 * s + W);
  if (!edge) line(g, [ln[0], [ln[0][0] + (ln[1][0] - ln[0][0]) * 0.5, ln[0][1] + (ln[1][1] - ln[0][1]) * 0.5]], shorts, 14 * s);
  // shoes
  for (const [l, c] of [
    [lf, "#e9e4da"],
    [ln, "#f4f1ea"],
  ] as [Limb, string][]) {
    const f = l[2];
    g.beginPath();
    g.ellipse(f[0] + 4 * s, f[1] + 1 * s, 9 * s + W / 2, 5 * s + W / 2, 0, 0, Math.PI * 2);
    g.fillStyle = col(c);
    g.fill();
    if (!edge) {
      g.strokeStyle = NAVY;
      g.lineWidth = 1.6 * s;
      g.stroke();
    }
  }
  // bib
  if (!edge && bib) {
    g.save();
    g.translate(hx + 6 * s, hy - 26 * s);
    g.rotate(0.18);
    rr(g, -9 * s, -8 * s, 18 * s, 16 * s, 2 * s);
    g.fillStyle = "#fff";
    g.fill();
    g.fillStyle = NAVY;
    g.font = `800 ${Math.max(6, 11 * s)}px "Baloo 2", system-ui, sans-serif`;
    g.textAlign = "center";
    g.fillText(bib, 0, 4 * s);
    g.restore();
  }
  // near arm
  line(g, [[shx - 2 * s, shy + 6 * s], [shx + Math.sin(pose.arm) * 20 * s, shy + 22 * s], [shx + Math.sin(pose.arm) * 10 * s + 14 * s, shy + 34 * s]], col(skin), 9 * s + W);
  // head
  g.beginPath();
  g.arc(head[0], head[1], 16 * s + W / 2, 0, Math.PI * 2);
  g.fillStyle = col(skin);
  g.fill();
  if (edge) return;
  g.beginPath();
  g.moveTo(head[0] - 16 * s, head[1] + 2 * s);
  g.quadraticCurveTo(head[0] - 14 * s, head[1] - 20 * s, head[0] + 4 * s, head[1] - 16 * s);
  g.quadraticCurveTo(head[0] + 16 * s, head[1] - 12 * s, head[0] + 15 * s, head[1] - 5 * s);
  g.quadraticCurveTo(head[0] + 2 * s, head[1] - 8 * s, head[0] - 6 * s, head[1] + 6 * s);
  g.closePath();
  g.fillStyle = hair;
  g.fill();
  if (face) {
    g.fillStyle = NAVY;
    g.beginPath();
    g.arc(head[0] + 8 * s, head[1] - 1 * s, 1.9 * s, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(head[0] + 6 * s, head[1] + 7 * s);
    g.quadraticCurveTo(head[0] + 11 * s, head[1] + 11 * s, head[0] + 16 * s, head[1] + 7 * s);
    g.strokeStyle = NAVY;
    g.lineWidth = 1.8 * s;
    g.stroke();
    g.beginPath();
    g.arc(head[0] + 2 * s, head[1] + 5 * s, 3.2 * s, 0, Math.PI * 2);
    g.fillStyle = "rgba(255,138,122,0.45)";
    g.fill();
  }
}

export type PairLook = { lane: number; x: number; air: number; down: number; fx: string; fxAge: number };

/** A tied pair. The near partner is drawn in front; their inner legs move together (tied), the outer ones together. */
/** A name tag waiting to be placed (`placeTags`), so tags of pairs running level never pile up. */
export type Tag = { x: number; y: number; text: string; mine: boolean };

export function drawPair(g: CanvasRenderingContext2D, c: Cam, p: PairLook, bib: string, label: string | null, mine: boolean, now: number, tags?: Tag[]) {
  const lane = p.lane;
  const s = laneS(c, lane);
  let x = sx(c, lane, p.x);
  let gy = laneY(c, lane);
  if (x < -120 * s || x > c.w + 120 * s) return;
  const shirt = TEAM[lane];
  const [skinA, skinB] = SKINS[lane];
  const [hairA, hairB] = HAIRS[lane];
  // shadow
  g.beginPath();
  g.ellipse(x + 8 * s, gy + 2 * s, 44 * s, 7 * s, 0, 0, Math.PI * 2);
  g.fillStyle = "rgba(31,42,68,0.18)";
  g.fill();
  const ph = (p.x / STRIDE) * Math.PI;
  const swing = Math.sin(ph) * 0.55;
  const back = (a: number) => -(0.15 + 0.85 * Math.max(0, -a / 0.55));
  let pose: [Pose, Pose];
  let lift = 0;
  let tilt = 0;
  if (p.air > 0) {
    // tucked jump, a little arc
    const k = 1 - p.air / 640;
    lift = Math.sin(Math.PI * Math.min(1, Math.max(0, k))) * 46 * s;
    const t: Pose = { near: 0.5, far: -0.25, bend: [-1.3, -0.9], arm: 0.9, bob: 0, air: true };
    pose = [t, { ...t, near: -0.25, far: 0.5 }];
  } else if (p.down > 0) {
    // on their backs for a moment, legs in the air, then back up
    const age = p.fxAge;
    tilt = -Math.min(1, age / 240) * 1.35 * Math.min(1, p.down / 260);
    const d: Pose = { near: 0.9, far: 0.6, bend: [-0.4, -0.5], arm: 1.2, bob: 0, air: false };
    pose = [d, { ...d, near: 0.6, far: 0.9 }];
  } else {
    const bob = Math.abs(Math.cos(ph)) * 3 * s;
    // near runner: outer leg = near (−swing), tied leg = far (+swing); far runner: tied = near, outer = far
    pose = [
      { near: -swing, far: swing, bend: [back(-swing), back(swing)], arm: swing * 1.1, bob, air: false },
      { near: swing, far: -swing, bend: [back(swing), back(-swing)], arm: -swing * 1.1, bob, air: false },
    ];
  }
  g.save();
  g.translate(x, gy - lift);
  g.rotate(tilt);
  x = 0;
  gy = 0;
  const far = () => {
    runner(g, x + 14 * s, gy - 7 * s, s, shade(shirt, -0.18), skinB, hairB, pose[1], true, null);
    runner(g, x + 14 * s, gy - 7 * s, s, shade(shirt, -0.18), skinB, hairB, pose[1], false, null);
  };
  far();
  runner(g, x, gy, s, shirt, skinA, hairA, pose[0], true, bib);
  runner(g, x, gy, s, shirt, skinA, hairA, pose[0], false, bib);
  // the ribbon round the tied ankles
  const tl = leg(x, gy - 60 * s - pose[0].bob, s, pose[0].far, pose[0].bend[1]);
  const ax = tl[1][0] + (tl[2][0] - tl[1][0]) * 0.72 + 6 * s;
  const ay = tl[1][1] + (tl[2][1] - tl[1][1]) * 0.72 - 3 * s;
  g.save();
  g.translate(ax, ay);
  g.rotate(Math.atan2(tl[2][1] - tl[1][1], tl[2][0] - tl[1][0]) - Math.PI / 2);
  rr(g, -10 * s, -4 * s, 21 * s, 8 * s, 2 * s);
  paper(g, "#e8453c", 1.5 * s);
  g.restore();
  g.beginPath();
  g.moveTo(ax - 2 * s, ay);
  g.quadraticCurveTo(ax - 16 * s, ay + 4 * s + Math.sin(now / 90) * 2 * s, ax - 24 * s, ay - 2 * s);
  g.moveTo(ax - 2 * s, ay + 2 * s);
  g.quadraticCurveTo(ax - 14 * s, ay + 12 * s, ax - 22 * s, ay + 10 * s + Math.cos(now / 80) * 2 * s);
  g.strokeStyle = "#e8453c";
  g.lineWidth = 4 * s;
  g.lineCap = "round";
  g.stroke();
  // an arm round the partner's shoulders
  line(g, [[x + 10 * s, gy - 104 * s - pose[0].bob], [x + 22 * s, gy - 116 * s - pose[0].bob]], shade(skinA, -0.06), 9 * s);
  if (p.down > 0) {
    // dizzy stars
    for (let k = 0; k < 3; k++) {
      const a = now / 260 + (k * Math.PI * 2) / 3;
      const cx = x + 12 * s + Math.cos(a) * 26 * s;
      const cy = gy - 150 * s + Math.sin(a) * 8 * s;
      star(g, cx, cy, 7 * s, "#ffd23f");
    }
  }
  g.restore();
  if (!label) return;
  const tx = sx(c, lane, p.x) + 8 * s;
  const ty = laneY(c, lane) - 186 * s - lift;
  if (tags) tags.push({ x: tx, y: ty, text: label, mine });
  else pill(g, tx, ty, label, mine ? NAVY : "#fff", mine ? "#fff" : NAVY, c.u);
}

/**
 * Draw the frame's name tags without overlaps (21 Nov 2026: at the start line every tag sat on top of the others). Your own pair's
 * tags go first and never move; another tag that would cover one already placed moves up a step at a time (four at most).
 */
export function placeTags(g: CanvasRenderingContext2D, tags: Tag[], u: number) {
  const k = Math.max(0.8, u);
  const h = 24 * k;
  g.save();
  g.font = `800 ${Math.round(13 * k)}px "Baloo 2", system-ui, sans-serif`;
  const placed: { x0: number; x1: number; y0: number; y1: number }[] = [];
  const hits = (b: { x0: number; x1: number; y0: number; y1: number }) => placed.some((o) => b.x0 < o.x1 + 4 && b.x1 > o.x0 - 4 && b.y0 < o.y1 + 3 && b.y1 > o.y0 - 3);
  const order = [...tags.filter((t) => t.mine), ...tags.filter((t) => !t.mine).reverse()];
  for (const t of order) {
    const w = g.measureText(t.text).width + 22 * k;
    for (const dy of t.mine ? [0] : [0, 1, 2, 3, 4].map((i) => -i * (h + 4))) {
      const b = { x0: t.x - w / 2, x1: t.x + w / 2, y0: t.y + dy, y1: t.y + dy + h };
      if (!t.mine && hits(b)) continue;
      placed.push(b);
      pill(g, t.x, t.y + dy, t.text, t.mine ? NAVY : "#fff", t.mine ? "#fff" : NAVY, u);
      break;
    }
  }
  g.restore();
}

export function star(g: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr2 = i % 2 ? r * 0.45 : r;
    g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2);
  }
  g.closePath();
  paper(g, col, 1.5);
}

export function pill(g: CanvasRenderingContext2D, x: number, y: number, text: string, bg: string, ink: string, u: number) {
  g.save();
  g.font = `800 ${Math.round(13 * Math.max(0.8, u))}px "Baloo 2", system-ui, sans-serif`;
  const w = g.measureText(text).width + 22 * Math.max(0.8, u);
  const h = 24 * Math.max(0.8, u);
  rr(g, x - w / 2, y, w, h, h / 2);
  g.fillStyle = bg;
  g.fill();
  g.strokeStyle = NAVY;
  g.lineWidth = 2.5;
  g.stroke();
  g.fillStyle = ink;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, x, y + h / 2 + 0.5);
  g.restore();
}

/** Puffs of dust behind a pair. */
export function dust(g: CanvasRenderingContext2D, c: Cam, p: PairLook, v: number) {
  if (v < 0.5 || p.air > 0 || p.down > 0) return;
  const s = laneS(c, p.lane);
  const x = sx(c, p.lane, p.x);
  const y = laneY(c, p.lane);
  for (let k = 0; k < 3; k++) {
    const ph = ((p.x / STRIDE + k / 3) % 1 + 1) % 1;
    g.beginPath();
    g.arc(x - 30 * s - ph * 40 * s, y - 4 * s - ph * 10 * s, (10 - ph * 6) * s, 0, Math.PI * 2);
    g.fillStyle = `rgba(255,255,255,${0.55 * (1 - ph)})`;
    g.fill();
  }
}

/** A word that pops up over a pair (IN STEP!, Wobble, Trip!). */
export function popWord(g: CanvasRenderingContext2D, c: Cam, lane: number, x: number, text: string, sub: string | null, age: number, col: string) {
  if (age > 700) return;
  const s = laneS(c, lane);
  const k = Math.min(1, age / 90);
  const y = laneY(c, lane) - 214 * s - age * 0.03 * s;
  g.save();
  g.globalAlpha = age > 500 ? 1 - (age - 500) / 200 : 1;
  g.translate(sx(c, lane, x) + 8 * s, y);
  g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k);
  g.font = `800 ${Math.round(34 * s)}px "Baloo 2", system-ui, sans-serif`;
  g.textAlign = "center";
  g.lineJoin = "round";
  g.lineWidth = 8 * s;
  g.strokeStyle = NAVY;
  g.strokeText(text, 0, 0);
  g.fillStyle = col;
  g.fillText(text, 0, 0);
  if (sub) {
    g.font = `800 ${Math.round(22 * s)}px "Baloo 2", system-ui, sans-serif`;
    g.strokeText(sub, 0, 26 * s);
    g.fillStyle = "#fff";
    g.fillText(sub, 0, 26 * s);
  }
  g.restore();
}

/** "Jump together!" bubble over a pair coming up to a hurdle. */
export function jumpBubble(g: CanvasRenderingContext2D, c: Cam, lane: number, x: number, text: string, now: number) {
  const s = laneS(c, lane);
  const px = sx(c, lane, x) + 70 * s;
  const py = laneY(c, lane) - 150 * s + Math.sin(now / 120) * 3 * s;
  g.save();
  g.font = `800 ${Math.round(17 * Math.max(0.8, c.u))}px "Baloo 2", system-ui, sans-serif`;
  const w = g.measureText(text).width + 28 * c.u;
  const h = 40 * Math.max(0.8, c.u);
  rr(g, px, py - h, w, h, 12 * c.u);
  g.moveTo(px + 20 * c.u, py);
  g.lineTo(px + 10 * c.u, py + 14 * c.u);
  g.lineTo(px + 34 * c.u, py);
  g.fillStyle = "#fff";
  g.fill();
  g.strokeStyle = NAVY;
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = NAVY;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText(text, px + 14 * c.u, py - h / 2 + 1);
  g.restore();
}

/** Countdown numbers (3 2 1 GO!) in the middle of the field. */
export function countdown(g: CanvasRenderingContext2D, c: Cam, text: string, age: number) {
  g.save();
  const k = 1 + Math.max(0, 1 - age / 140) * 0.4;
  g.globalAlpha = Math.max(0, 1 - Math.max(0, age - 360) / 260);
  g.translate(c.w / 2, c.h * 0.42);
  g.scale(k, k);
  g.font = `800 ${Math.round(96 * c.u)}px "Baloo 2", system-ui, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.lineWidth = 16 * c.u;
  g.strokeStyle = NAVY;
  g.strokeText(text, 0, 0);
  g.fillStyle = "#ffd23f";
  g.fillText(text, 0, 0);
  g.restore();
}

/* ---------- the race strip (every pair on the way to the finish) ---------- */
export function raceStrip(g: CanvasRenderingContext2D, c: Cam, r: { len: number; xs: number[]; mine: number[] }, x0: number, x1: number, y: number) {
  const u = c.u;
  rr(g, x0, y - 4 * u, x1 - x0, 8 * u, 4 * u);
  g.fillStyle = "rgba(31,42,68,0.22)";
  g.fill();
  const lead = Math.max(...r.xs.map((x) => Math.min(x, r.len)));
  rr(g, x0, y - 4 * u, ((x1 - x0) * lead) / r.len, 8 * u, 4 * u);
  g.fillStyle = "#fff";
  g.fill();
  r.xs.forEach((x, lane) => {
    const px = x0 + ((x1 - x0) * Math.min(x, r.len)) / r.len;
    g.beginPath();
    g.arc(px, y, (r.mine.includes(lane) ? 13 : 11) * u, 0, Math.PI * 2);
    g.fillStyle = TEAM[lane];
    g.fill();
    g.lineWidth = 3 * u;
    g.strokeStyle = NAVY;
    g.stroke();
    if (r.mine.includes(lane)) {
      g.beginPath();
      g.arc(px, y, 17 * u, 0, Math.PI * 2);
      g.strokeStyle = "#ffd23f";
      g.lineWidth = 3 * u;
      g.stroke();
    }
  });
  // the flag at the end
  g.fillStyle = NAVY;
  g.fillRect(x1 + 10 * u, y - 16 * u, 3 * u, 26 * u);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      g.fillStyle = (i + j) % 2 ? NAVY : "#fff";
      g.fillRect(x1 + 13 * u + i * 6 * u, y - 16 * u + j * 6 * u, 6 * u, 6 * u);
    }
}

/* ---------- the step track ---------- */
export type TrackRow = { name: string; key: string; color: string; ink: string; taps: { at: number; e: number }[] };
/**
 * One pair's step track: a row per partner, beats sliding to the hit line from the right (TIE red, OUT white), the beats
 * just judged left of it as dots (green on the beat, amber off, grey missed), and each fresh tap as a ring on the line.
 */
export function stepTrack(g: CanvasRenderingContext2D, u: number, box: { x: number; y: number; w: number }, r: Race, p: Pair, rows: TrackRow[], words: { tie: string; out: string; jump: string }, compact: boolean) {
  const rowH = (compact ? 30 : 46) * u;
  const nameW = (compact ? 54 : 128) * u;
  const pad = (compact ? 8 : 14) * u;
  const h = rowH * 2 + pad * 2;
  const { x, y, w } = box;
  rr(g, x, y, w, h, 16 * u);
  g.fillStyle = "rgba(31,42,68,0.18)";
  g.save();
  g.translate(5 * u, 5 * u);
  g.fill();
  g.restore();
  rr(g, x, y, w, h, 16 * u);
  g.fillStyle = "#fff";
  g.fill();
  g.strokeStyle = NAVY;
  g.lineWidth = 3 * u;
  g.stroke();
  const hitX = x + nameW + 30 * u;
  const gap = (compact ? 40 : 56) * u;
  const cell = (compact ? 22 : 30) * u;
  const t = r.t;
  g.save();
  g.beginPath();
  g.rect(x + nameW, y + 2, w - nameW - 6 * u, h - 4);
  g.clip();
  rows.forEach((row, ri) => {
    const cy = y + pad + rowH * ri + rowH / 2;
    g.fillStyle = "rgba(31,42,68,0.15)";
    g.fillRect(x + nameW, cy - 1, w - nameW, 2);
    // beats: past (judged) as dots, the rest as cells
    for (let k = Math.max(0, Math.floor((t - 2000) / r.beatMs) - 6); ; k++) {
      const bt = beatAt(r, k);
      const px = hitX + ((bt - t) / r.beatMs) * gap;
      if (px > x + w + cell) break;
      if (px < x + nameW - cell) continue;
      const mark = p.hist.find((m) => m.k === k);
      if (mark && px < hitX - cell * 0.4) {
        const e = mark.e[ri];
        g.beginPath();
        g.arc(px, cy, cell * 0.3, 0, Math.PI * 2);
        g.fillStyle = mark.res === "jump" ? "#ffd23f" : e === null ? "#b9c0cc" : Math.abs(e) <= PERFECT_MS && mark.res === "step" ? "#5fb84a" : "#f5a623";
        g.fill();
        continue;
      }
      const tie = isTie(k);
      rr(g, px - cell / 2, cy - cell / 2, cell, cell, 7 * u);
      g.fillStyle = tie ? "#e8453c" : "#fff";
      g.fill();
      g.strokeStyle = tie ? "#b8302a" : "rgba(31,42,68,0.35)";
      g.lineWidth = 1.5 * u;
      g.stroke();
      if (!compact) {
        g.fillStyle = tie ? "#fff" : NAVY;
        g.font = `800 ${Math.round(10 * u)}px "Baloo 2", system-ui, sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(tie ? words.tie : words.out, px, cy + 0.5);
      }
    }
    // fresh taps: a ring on the line, green on the beat, amber off it
    for (const tp of row.taps) {
      const age = performance.now() - tp.at;
      if (age > 260) continue;
      g.beginPath();
      g.arc(hitX, cy, cell * (0.55 + age / 400), 0, Math.PI * 2);
      g.strokeStyle = Math.abs(tp.e) <= PERFECT_MS ? "#5fb84a" : Math.abs(tp.e) <= WINDOW_MS ? "#f5a623" : "#e8453c";
      g.globalAlpha = 1 - age / 260;
      g.lineWidth = 4 * u;
      g.stroke();
      g.globalAlpha = 1;
    }
  });
  g.restore();
  // the hit line
  rr(g, hitX - cell * 0.75, y + pad * 0.5, cell * 1.5, h - pad, 12 * u);
  g.strokeStyle = "#ffd23f";
  g.lineWidth = 3.5 * u;
  g.shadowColor = "#ffd23f";
  g.shadowBlur = 12 * u;
  g.stroke();
  g.shadowBlur = 0;
  // names and keys
  rows.forEach((row, ri) => {
    const cy = y + pad + rowH * ri + rowH / 2;
    g.font = `800 ${Math.round((compact ? 11 : 14) * u)}px "Baloo 2", system-ui, sans-serif`;
    g.textAlign = "right";
    g.textBaseline = "middle";
    const kw = row.key ? g.measureText(row.key).width + 12 * u : 0;
    g.fillStyle = NAVY;
    g.fillText(row.name, x + nameW - kw - 4 * u, cy, nameW - kw - 10 * u);
    if (row.key) {
      rr(g, x + nameW - kw, cy - 11 * u, kw, 22 * u, 6 * u);
      g.fillStyle = row.color;
      g.fill();
      g.fillStyle = row.ink;
      g.textAlign = "center";
      g.fillText(row.key, x + nameW - kw / 2, cy + 0.5);
    }
  });
  return h;
}

export const panelHeight = (u: number, compact: boolean) => ((compact ? 30 : 46) * 2 + (compact ? 8 : 14) * 2) * u;

/** Is this pair coming up to a hurdle (for the bubble)? */
export const nearHurdle = (r: Race, p: { x: number; hurdle: number; air: number; down: number }) => {
  const h = r.course.hurdles[p.hurdle];
  return h !== undefined && p.air <= 0 && p.down <= 0 && h - p.x < APPROACH && h - p.x > 0.15;
};

export const courseLen = (i: number) => COURSES[i].len;
export const teamInk = (lane: number) => TEAM_INK[lane];
