/**
 * Lantern Garden (Shoaib approved the Korean set-2 mockup, 21 Nov 2026): a hedge maze at night seen from above. Deep green
 * hedges with a lit top edge, pale gravel paths, a stone lantern at the start, a glowing moon gate at the exit, fireflies in
 * dead ends, the glowing trail behind the lantern. The still parts are painted once per size into `paintStatic`; every frame
 * only copies that and draws the trail, fireflies, lantern and (Hard) the dark.
 */

import { E, N, S, W, mulberry32, type Maze } from "./engine";

export type Layout = {
  /** Screen columns and rows (the maze turned on wide screens). */
  sc: number;
  sr: number;
  turned: boolean;
  cell: number;
  /** Where the maze's top-left corner sits in the canvas (CSS px). */
  ox: number;
  oy: number;
  w: number;
  h: number;
};

/** The layout that gives the biggest cells: the maze as it is, or turned a quarter. */
export function layout(m: Maze, w: number, h: number): Layout {
  const pad = 0.6;
  const up = Math.floor(Math.min(w / (m.cols + pad), h / (m.rows + pad)));
  const side = Math.floor(Math.min(w / (m.rows + pad), h / (m.cols + pad)));
  const turned = side > up;
  const cell = Math.max(6, turned ? side : up);
  const sc = turned ? m.rows : m.cols;
  const sr = turned ? m.cols : m.rows;
  return { sc, sr, turned, cell, ox: Math.round((w - sc * cell) / 2), oy: Math.round((h - sr * cell) / 2), w, h };
}

/** A maze cell's middle on screen. */
export function centre(L: Layout, m: Maze, i: number): { x: number; y: number } {
  const lx = i % m.cols;
  const ly = (i - lx) / m.cols;
  const sx = L.turned ? ly : lx;
  const sy = L.turned ? lx : ly;
  return { x: L.ox + (sx + 0.5) * L.cell, y: L.oy + (sy + 0.5) * L.cell };
}
/** A float maze position (column, row) on screen. */
export function at(L: Layout, lx: number, ly: number): { x: number; y: number } {
  const sx = L.turned ? ly : lx;
  const sy = L.turned ? lx : ly;
  return { x: L.ox + (sx + 0.5) * L.cell, y: L.oy + (sy + 0.5) * L.cell };
}
/** The cell under a point, or -1 off the maze. */
export function cellAt(L: Layout, m: Maze, x: number, y: number): number {
  const sx = Math.floor((x - L.ox) / L.cell);
  const sy = Math.floor((y - L.oy) / L.cell);
  if (sx < 0 || sy < 0 || sx >= L.sc || sy >= L.sr) return -1;
  const lx = L.turned ? sy : sx;
  const ly = L.turned ? sx : sy;
  return ly * m.cols + lx;
}
/** A screen direction (arrow key) → the maze's own direction. Turned = mirrored across the diagonal. */
export function screenDir(L: Layout, d: "up" | "down" | "left" | "right"): number {
  if (!L.turned) return d === "up" ? N : d === "down" ? S : d === "left" ? W : E;
  return d === "up" ? W : d === "down" ? E : d === "left" ? N : S;
}

const HEDGE = "#1f4a32";
const HEDGE_DARK = "#173d29";
const HEDGE_TOP = "#2f6b47";
const HEDGE_LIT = "#4f9266";
const GRAVEL = "#d9c9a3";
const GRAVEL_DARK = "#c4b289";

export function paintStatic(m: Maze, L: Layout, dpr: number, seed: number): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = Math.round(L.w * dpr);
  cv.height = Math.round(L.h * dpr);
  const g = cv.getContext("2d")!;
  g.scale(dpr, dpr);
  const c = L.cell;
  const wall = c * 0.34;
  const W0 = L.sc * c;
  const H0 = L.sr * c;
  const rand = mulberry32(seed ^ 0x5eed);
  // the hedge block, with a darker rim and leafy speckles
  g.fillStyle = HEDGE;
  round(g, L.ox - wall, L.oy - wall, W0 + wall * 2, H0 + wall * 2, c * 0.3);
  g.fill();
  const leaves = Math.min(5000, Math.round((W0 * H0) / (c * c)) * 6);
  for (let i = 0; i < leaves; i++) {
    g.fillStyle = rand() < 0.5 ? HEDGE_DARK : "#28583b";
    const r = c * (0.04 + rand() * 0.06);
    g.beginPath();
    g.arc(L.ox - wall + rand() * (W0 + wall * 2), L.oy - wall + rand() * (H0 + wall * 2), r, 0, Math.PI * 2);
    g.fill();
  }
  // gravel paths: each cell's floor and the openings to its east and south neighbours (on screen)
  const floor = (sx: number, sy: number, wd: number, ht: number) => g.fillRect(L.ox + sx, L.oy + sy, wd, ht);
  g.fillStyle = GRAVEL;
  for (let i = 0; i < m.open.length; i++) {
    const p = screenCell(L, m, i);
    const x = p.sx * c;
    const y = p.sy * c;
    floor(x + wall / 2, y + wall / 2, c - wall, c - wall);
    if (m.open[i] & p.right) floor(x + c - wall / 2 - 0.5, y + wall / 2, wall + 1, c - wall);
    if (m.open[i] & p.down) floor(x + wall / 2, y + c - wall / 2 - 0.5, c - wall, wall + 1);
  }
  // gravel grain (kept on the paths by drawing it before the hedge tops)
  const grains = Math.min(9000, m.open.length * 10);
  g.fillStyle = GRAVEL_DARK;
  for (let i = 0; i < grains; i++) {
    const cellI = Math.floor(rand() * m.open.length);
    const p = screenCell(L, m, cellI);
    g.fillRect(L.ox + p.sx * c + wall / 2 + rand() * (c - wall), L.oy + p.sy * c + wall / 2 + rand() * (c - wall), c * 0.05, c * 0.05);
  }
  // hedge tops: a line along every closed side, then a lit edge just above it (the moon is up and to the left)
  const walls: [number, number, number, number][] = [];
  for (let i = 0; i < m.open.length; i++) {
    const p = screenCell(L, m, i);
    const x = L.ox + p.sx * c;
    const y = L.oy + p.sy * c;
    if (!(m.open[i] & p.right)) walls.push([x + c, y, x + c, y + c]);
    if (!(m.open[i] & p.down)) walls.push([x, y + c, x + c, y + c]);
    if (p.sx === 0) walls.push([x, y, x, y + c]);
    if (p.sy === 0) walls.push([x, y, x + c, y]);
  }
  g.lineCap = "round";
  g.strokeStyle = HEDGE_TOP;
  g.lineWidth = wall * 0.62;
  g.beginPath();
  for (const [a, b, cc, d] of walls) {
    g.moveTo(a, b);
    g.lineTo(cc, d);
  }
  g.stroke();
  g.strokeStyle = HEDGE_LIT;
  g.lineWidth = Math.max(1, wall * 0.16);
  g.globalAlpha = 0.7;
  g.beginPath();
  for (const [a, b, cc, d] of walls) {
    g.moveTo(a - wall * 0.08, b - wall * 0.12);
    g.lineTo(cc - wall * 0.08, d - wall * 0.12);
  }
  g.stroke();
  g.globalAlpha = 1;
  // the stone lantern at the start
  const s0 = centre(L, m, 0);
  g.fillStyle = "#8a8f86";
  round(g, s0.x - c * 0.2, s0.y - c * 0.2, c * 0.4, c * 0.4, c * 0.06);
  g.fill();
  g.fillStyle = "#5f655c";
  g.fillRect(s0.x - c * 0.08, s0.y - c * 0.08, c * 0.16, c * 0.16);
  return cv;
}

/** A cell's screen column/row and which of its own sides face screen right and down. */
function screenCell(L: Layout, m: Maze, i: number) {
  const lx = i % m.cols;
  const ly = (i - lx) / m.cols;
  return L.turned ? { sx: ly, sy: lx, right: S, down: E } : { sx: lx, sy: ly, right: E, down: S };
}

function round(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export type Frame = {
  /** The trail's cells from the start, then the lantern's float position (maze columns/rows). */
  trail: number[];
  lx: number;
  ly: number;
  flies: number[];
  /** Teach me: the cells to light, with when they were lit (ms). */
  hint: number[];
  hintAt: number;
  dark: boolean;
  t: number;
};

export function paintFrame(g: CanvasRenderingContext2D, base: HTMLCanvasElement, m: Maze, L: Layout, dpr: number, f: Frame) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, base.width, base.height);
  g.drawImage(base, 0, 0);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const c = L.cell;
  const me = at(L, f.lx, f.ly);
  // the moon gate: a glowing ring at the exit that breathes
  const ex = centre(L, m, m.exit);
  const breathe = 0.5 + 0.5 * Math.sin(f.t / 700);
  const gateGlow = g.createRadialGradient(ex.x, ex.y, 0, ex.x, ex.y, c * 1.1);
  gateGlow.addColorStop(0, `rgba(255,227,161,${0.35 + breathe * 0.15})`);
  gateGlow.addColorStop(1, "rgba(255,227,161,0)");
  g.fillStyle = gateGlow;
  g.fillRect(ex.x - c * 1.2, ex.y - c * 1.2, c * 2.4, c * 2.4);
  g.strokeStyle = "#ffe3a1";
  g.lineWidth = Math.max(1.5, c * 0.11);
  g.beginPath();
  g.arc(ex.x, ex.y, c * 0.36, 0, Math.PI * 2);
  g.stroke();
  // the trail: two soft strokes for the glow, then the bright core
  if (f.trail.length) {
    g.lineCap = "round";
    g.lineJoin = "round";
    const path = () => {
      g.beginPath();
      const p0 = centre(L, m, f.trail[0]);
      g.moveTo(p0.x, p0.y);
      for (let k = 1; k < f.trail.length; k++) {
        const p = centre(L, m, f.trail[k]);
        g.lineTo(p.x, p.y);
      }
      g.lineTo(me.x, me.y);
    };
    path();
    g.strokeStyle = "rgba(255,211,107,0.22)";
    g.lineWidth = c * 0.56;
    g.stroke();
    g.strokeStyle = "rgba(255,211,107,0.7)";
    g.lineWidth = c * 0.3;
    g.stroke();
    g.strokeStyle = "#fff3c4";
    g.lineWidth = Math.max(1, c * 0.1);
    g.stroke();
  }
  // Teach me: gold dots along the next steps, lit one after another
  if (f.hint.length) {
    const age = f.t - f.hintAt;
    f.hint.forEach((i, k) => {
      const a = Math.max(0, Math.min(1, (age - k * 90) / 200)) * Math.max(0, Math.min(1, (4200 - age) / 600));
      if (a <= 0) return;
      const p = centre(L, m, i);
      g.fillStyle = `rgba(255,214,110,${0.85 * a})`;
      g.beginPath();
      g.arc(p.x, p.y, c * 0.14, 0, Math.PI * 2);
      g.fill();
    });
  }
  // fireflies: a soft halo and a bright body, bobbing a little
  f.flies.forEach((i, k) => {
    const p = centre(L, m, i);
    const pulse = 0.6 + 0.4 * Math.sin(f.t / 380 + k * 1.7);
    const bx = p.x + Math.sin(f.t / 900 + k) * c * 0.08;
    const by = p.y + Math.cos(f.t / 760 + k * 2) * c * 0.08;
    g.fillStyle = `rgba(216,255,122,${0.18 * pulse})`;
    g.beginPath();
    g.arc(bx, by, c * 0.42, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#d8ff7a";
    g.beginPath();
    g.arc(bx, by, c * 0.13, 0, Math.PI * 2);
    g.fill();
  });
  // Hard: a dark night, only the lantern's circle lit (the gate and fireflies still glow faintly through it)
  if (f.dark) {
    const r = c * 3.4;
    const dark = g.createRadialGradient(me.x, me.y, r * 0.55, me.x, me.y, r);
    dark.addColorStop(0, "rgba(5,11,8,0)");
    dark.addColorStop(1, "rgba(5,11,8,0.93)");
    g.fillStyle = dark;
    g.fillRect(0, 0, L.w, L.h);
    g.fillStyle = `rgba(255,227,161,${0.25 + breathe * 0.2})`;
    g.beginPath();
    g.arc(ex.x, ex.y, c * 0.36, 0, Math.PI * 2);
    g.fill();
    f.flies.forEach((i) => {
      const p = centre(L, m, i);
      g.fillStyle = "rgba(216,255,122,0.35)";
      g.beginPath();
      g.arc(p.x, p.y, c * 0.1, 0, Math.PI * 2);
      g.fill();
    });
  }
  // the lantern: warm light round it, then the paper lantern itself
  const lamp = g.createRadialGradient(me.x, me.y, 0, me.x, me.y, c * 2.4);
  lamp.addColorStop(0, "rgba(255,217,138,0.5)");
  lamp.addColorStop(0.5, "rgba(255,184,74,0.16)");
  lamp.addColorStop(1, "rgba(255,184,74,0)");
  g.fillStyle = lamp;
  g.fillRect(me.x - c * 2.4, me.y - c * 2.4, c * 4.8, c * 4.8);
  g.fillStyle = "#fff7d6";
  g.strokeStyle = "#e0a93d";
  g.lineWidth = Math.max(1, c * 0.08);
  g.beginPath();
  g.arc(me.x, me.y, c * 0.28, 0, Math.PI * 2);
  g.fill();
  g.stroke();
}
