/**
 * Bubble Shooter drawing (Soft Midnight, Nov 2026): a deep indigo night with a faint aurora, bubbles in
 * soft glowing colours (each keeps its symbol, so the game works without telling colours apart), the
 * special bubbles, the score pockets, the launcher, and every effect: pop sparks, the fireball's flame,
 * the bomb's shockwave, the rainbow trail, the star's beams, ice shards, chain glints, freed turtles,
 * floating scores and the combo banner. Everything is in bubble units (one radius = 1).
 */
import {
  BOMB,
  BOMB_SHOT,
  centre,
  DEAD_Y,
  FIRE,
  H,
  LAUNCH,
  POCKET_H,
  POCKET_Y,
  POCKETS,
  RAINBOW,
  RAINBOW_SHOT,
  STAR,
  TURTLE,
  W,
  type Pt,
} from "./engine";

/** The six colours: light, mid, dark, symbol ink, and the symbol. */
export const PALETTE = [
  { l: "#FFC2DC", m: "#F2709F", d: "#7A2650", ink: "#FFF0F6", sym: "heart" },
  { l: "#FFEAB0", m: "#F2BE52", d: "#7A5418", ink: "#FFF8E6", sym: "star" },
  { l: "#E9FFB0", m: "#A9D85A", d: "#46621E", ink: "#F8FFE6", sym: "leaf" },
  { l: "#C4F1FF", m: "#5EC8E8", d: "#1E5870", ink: "#ECFBFF", sym: "drop" },
  { l: "#E4D2FF", m: "#A98BF0", d: "#4A3482", ink: "#F5EEFF", sym: "moon" },
  { l: "#FFD4BC", m: "#F29468", d: "#7A3A1E", ink: "#FFF1E8", sym: "flower" },
] as const;
const RAINBOW_STOPS = ["#F2709F", "#F2BE52", "#A9D85A", "#5EC8E8", "#A98BF0"];

/** A colour for effects (sparks, trails) for any cell value. */
export function tint(v: number): string {
  if (v >= 0 && v < 6) return PALETTE[v].l;
  if (v === BOMB || v === BOMB_SHOT) return "#FFE9B0";
  if (v === FIRE) return "#FFD08A";
  if (v === STAR) return "#FFE9B0";
  if (v === TURTLE) return "#9DF2E0";
  return "#FFFFFF";
}

/* ---------------- background ---------------- */

export function makeBackground(pw: number, ph: number, k: number): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, ph);
  g.addColorStop(0, "#1B2550");
  g.addColorStop(0.55, "#121A3A");
  g.addColorStop(1, "#0C1228");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, pw, ph);
  // a faint glow from the top and a slow aurora band
  const a = ctx.createRadialGradient(pw / 2, 0, 0, pw / 2, 0, ph * 0.6);
  a.addColorStop(0, "rgba(94,200,232,0.20)");
  a.addColorStop(1, "rgba(94,200,232,0)");
  ctx.fillStyle = a;
  ctx.fillRect(0, 0, pw, ph);
  ctx.save();
  ctx.filter = `blur(${Math.round(k * 1.6)}px)`;
  ctx.strokeStyle = "rgba(169,139,240,0.10)";
  ctx.lineWidth = k * 2.4;
  ctx.beginPath();
  ctx.moveTo(-k, ph * 0.2);
  ctx.bezierCurveTo(pw * 0.25, ph * 0.12, pw * 0.5, ph * 0.26, pw * 0.7, ph * 0.17);
  ctx.bezierCurveTo(pw * 0.85, ph * 0.12, pw, ph * 0.16, pw + k, ph * 0.19);
  ctx.stroke();
  ctx.restore();
  // dim specks
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.12 + rnd() * 0.25;
    ctx.fillStyle = "#DDE6FF";
    ctx.beginPath();
    ctx.arc(rnd() * pw, rnd() * ph * 0.9, (0.5 + rnd() * 1.2) * (k / 20), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // the floor under the launcher: a soft lighter band
  const fl = ctx.createLinearGradient(0, (POCKET_Y + POCKET_H) * k, 0, ph);
  fl.addColorStop(0, "rgba(30,42,90,0)");
  fl.addColorStop(1, "rgba(30,42,90,0.55)");
  ctx.fillStyle = fl;
  ctx.fillRect(0, (POCKET_Y + POCKET_H) * k, pw, ph);
  // vignette
  const v = ctx.createRadialGradient(pw / 2, ph / 2, ph * 0.3, pw / 2, ph / 2, ph * 0.8);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.32)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, pw, ph);
  return cv;
}

/** The ceiling: a soft glowing bar (and the space above it as it comes down). */
export function drawCeiling(ctx: CanvasRenderingContext2D, top: number) {
  if (top > 0.01) {
    ctx.fillStyle = "rgba(30,42,90,0.7)";
    ctx.fillRect(0, 0, W, top);
  }
  ctx.save();
  ctx.shadowColor = "rgba(94,200,232,0.8)";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#5EC8E8";
  ctx.fillRect(0.2, top - 0.08, W - 0.4, 0.22);
  ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(0.6, top - 0.06, W - 1.2, 0.06);
}

/** The line the bubbles must not cross: dim, warmer and pulsing when they're close. */
export function drawDanger(ctx: CanvasRenderingContext2D, danger: boolean, now: number) {
  ctx.save();
  ctx.setLineDash([0.5, 0.45]);
  ctx.lineWidth = 0.12;
  ctx.strokeStyle = danger ? `rgba(242,148,104,${0.6 + 0.35 * Math.sin(now / 160)})` : "rgba(221,230,255,0.22)";
  ctx.beginPath();
  ctx.moveTo(0.3, DEAD_Y + 0.15);
  ctx.lineTo(W - 0.3, DEAD_Y + 0.15);
  ctx.stroke();
  ctx.restore();
}

/** The five score pockets; glow[i] (0–1) lights one up when a bubble lands in it. */
export function drawPockets(ctx: CanvasRenderingContext2D, glow: number[], labels: string[]) {
  const n = POCKETS.length;
  const w = W / n;
  const tones = ["#2C5A78", "#7A5A1E", "#7A2650", "#7A5A1E", "#2C5A78"];
  for (let i = 0; i < n; i++) {
    const x = i * w + 0.12;
    const gl = glow[i] ?? 0;
    ctx.save();
    if (gl > 0.01) {
      ctx.shadowColor = PALETTE[[3, 1, 0, 1, 3][i]].l;
      ctx.shadowBlur = 18 * gl;
    }
    ctx.globalAlpha = 0.55 + 0.4 * gl;
    ctx.fillStyle = tones[i];
    roundRect(ctx, x, POCKET_Y, w - 0.24, POCKET_H, 0.32);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 0.75 + 0.25 * gl;
    ctx.fillStyle = "#EEF2FF";
    ctx.font = `800 0.62px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(labels[i], x + (w - 0.24) / 2, POCKET_Y + POCKET_H / 2 + 0.03);
    ctx.globalAlpha = 1;
  }
}

/** The launcher: a quiet glowing ring and a small pointer. */
export function drawLauncher(ctx: CanvasRenderingContext2D, angle: number, now: number, glowCol: string) {
  ctx.save();
  ctx.translate(LAUNCH.x, LAUNCH.y + 0.85);
  ctx.fillStyle = "#1E2A5A";
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.1, 0.75, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = glowCol;
  ctx.shadowBlur = 16;
  ctx.strokeStyle = glowCol;
  ctx.globalAlpha = 0.75;
  ctx.lineWidth = 0.1;
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.1, 0.75, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(LAUNCH.x, LAUNCH.y);
  ctx.rotate(angle);
  const bob = Math.sin(now / 300) * 0.05;
  ctx.fillStyle = "rgba(238,242,255,0.85)";
  ctx.beginPath();
  ctx.moveTo(0, -1.8 - bob);
  ctx.lineTo(0.32, -1.3 - bob);
  ctx.lineTo(-0.32, -1.3 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/* ---------------- sprites ---------------- */

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A bubble (any value) pre-rendered once per size: R = one unit in device px. */
export function makeSprite(v: number, R: number): HTMLCanvasElement {
  const pad = Math.ceil(R * 0.5);
  const size = Math.ceil(R * 2 + pad * 2);
  const cv = document.createElement("canvas");
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext("2d")!;
  ctx.translate(size / 2, size / 2);
  const r = R * 0.95;
  const body = (l: string, m: string, d: string, glow = 0.22) => {
    ctx.save();
    ctx.shadowColor = m;
    ctx.shadowBlur = R * 0.45;
    ctx.globalAlpha = glow * 3;
    ctx.fillStyle = m;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    const grd = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.05, 0, 0, r * 1.05);
    grd.addColorStop(0, l);
    grd.addColorStop(0.62, m);
    grd.addColorStop(1, d);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = l;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = Math.max(1, r * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
  const shine = () => {
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = Math.max(1, r * 0.12);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.66, Math.PI * 1.08, Math.PI * 1.42);
    ctx.stroke();
  };
  if (v >= 0 && v < 6) {
    const c = PALETTE[v];
    body(c.l, c.m, c.d);
    ctx.fillStyle = c.ink;
    ctx.globalAlpha = 0.92;
    drawSymbol(ctx, c.sym, r * 0.44);
    ctx.globalAlpha = 1;
    shine();
  } else if (v === BOMB || v === BOMB_SHOT) {
    body("#5A6283", "#2E3452", "#151A2E", 0.12);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.arc(-r * 0.3, -r * 0.3, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
    // fuse and spark
    ctx.strokeStyle = "#D8B27A";
    ctx.lineWidth = r * 0.14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(r * 0.35, -r * 0.7);
    ctx.quadraticCurveTo(r * 0.6, -r * 1.05, r * 0.85, -r * 0.85);
    ctx.stroke();
    ctx.fillStyle = "#FFE9B0";
    ctx.shadowColor = "#F2BE52";
    ctx.shadowBlur = r * 0.6;
    drawStarAt(ctx, r * 0.88, -r * 0.88, r * 0.32);
    ctx.shadowBlur = 0;
    // a soft burst mark
    ctx.fillStyle = "#F29468";
    drawStarAt(ctx, 0, r * 0.08, r * 0.38, 8);
  } else if (v === RAINBOW || v === RAINBOW_SHOT) {
    const g = ctx.createLinearGradient(-r, -r, r, r);
    RAINBOW_STOPS.forEach((c, i) => g.addColorStop(i / (RAINBOW_STOPS.length - 1), c));
    ctx.save();
    ctx.shadowColor = "#FFFFFF";
    ctx.shadowBlur = R * 0.4;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F2BE52";
    drawStarAt(ctx, 0, 0, r * 0.34);
    shine();
  } else if (v === STAR) {
    body("#FFF1C2", "#F2BE52", "#8A5A12", 0.3);
    ctx.fillStyle = "#FFF8E6";
    drawStarAt(ctx, 0, r * 0.04, r * 0.62);
    shine();
  } else if (v === TURTLE) {
    // a clear bubble with a baby turtle inside
    ctx.fillStyle = "rgba(200,240,255,0.18)";
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(230,248,255,0.85)";
    ctx.lineWidth = r * 0.08;
    ctx.stroke();
    drawTurtle(ctx, 0, r * 0.08, r * 0.62);
    shine();
  } else if (v === FIRE) {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.1);
    g.addColorStop(0, "#FFFFFF");
    g.addColorStop(0.35, "#FFE9B0");
    g.addColorStop(0.7, "#F29468");
    g.addColorStop(1, "rgba(242,112,80,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
    ctx.fill();
  }
  return cv;
}

/** The ice shell and the chain, drawn over a bubble (x, y in units). */
export function drawIce(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.fillStyle = "rgba(220,244,255,0.42)";
  ctx.beginPath();
  ctx.arc(x, y, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 0.09;
  ctx.stroke();
  ctx.lineWidth = 0.07;
  ctx.beginPath();
  ctx.moveTo(x - 0.6, y - 0.15);
  ctx.lineTo(x - 0.25, y + 0.15);
  ctx.lineTo(x + 0.05, y - 0.3);
  ctx.lineTo(x + 0.45, y + 0.1);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath();
  ctx.ellipse(x - 0.35, y - 0.5, 0.28, 0.13, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
export function drawChain(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.strokeStyle = "#AEB8D8";
  ctx.lineWidth = 0.16;
  ctx.setLineDash([0.28, 0.14]);
  ctx.beginPath();
  ctx.moveTo(x - 1, y - 0.3);
  ctx.lineTo(x + 1, y + 0.3);
  ctx.moveTo(x - 1, y + 0.3);
  ctx.lineTo(x + 1, y - 0.3);
  ctx.stroke();
  ctx.setLineDash([]);
  // the padlock
  ctx.fillStyle = "#D4DAEE";
  ctx.strokeStyle = "#D4DAEE";
  ctx.lineWidth = 0.1;
  ctx.beginPath();
  ctx.arc(x, y - 0.12, 0.2, Math.PI, 0);
  ctx.stroke();
  roundRect(ctx, x - 0.28, y - 0.1, 0.56, 0.44, 0.08);
  ctx.fill();
  ctx.restore();
}

function drawStarAt(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const rr = i % 2 ? s * 0.45 : s;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

/** A small turtle: teal shell, lime head (for the trapped turtles). */
export function drawTurtle(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.fillStyle = "#C8F53B";
  ctx.beginPath();
  ctx.arc(x, y - s * 0.62, s * 0.42, 0, Math.PI * 2);
  ctx.fill();
  [-1, 1].forEach((d) => {
    ctx.beginPath();
    ctx.ellipse(x + d * s * 0.72, y + s * 0.3, s * 0.24, s * 0.16, d * 0.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#1FB8AE";
  ctx.beginPath();
  ctx.ellipse(x, y + s * 0.1, s * 0.72, s * 0.56, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.beginPath();
  ctx.ellipse(x - s * 0.22, y - s * 0.08, s * 0.24, s * 0.12, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#14303A";
  ctx.beginPath();
  ctx.arc(x - s * 0.15, y - s * 0.68, s * 0.07, 0, Math.PI * 2);
  ctx.arc(x + s * 0.15, y - s * 0.68, s * 0.07, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSymbol(ctx: CanvasRenderingContext2D, sym: string, s: number) {
  ctx.beginPath();
  if (sym === "heart") {
    ctx.moveTo(0, s * 0.85);
    ctx.bezierCurveTo(-s * 1.3, -s * 0.05, -s * 0.65, -s * 1.05, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.65, -s * 1.05, s * 1.3, -s * 0.05, 0, s * 0.85);
  } else if (sym === "star") {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? s * 0.45 : s;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
  } else if (sym === "leaf") {
    ctx.moveTo(-s * 0.8, s * 0.8);
    ctx.quadraticCurveTo(-s * 0.9, -s * 0.9, s * 0.85, -s * 0.85);
    ctx.quadraticCurveTo(s * 0.9, s * 0.9, -s * 0.8, s * 0.8);
  } else if (sym === "drop") {
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.35, -s * 0.45, s * 0.75, 0, s * 0.75, s * 0.3);
    ctx.arc(0, s * 0.3, s * 0.75, 0, Math.PI);
    ctx.bezierCurveTo(-s * 0.75, 0, -s * 0.35, -s * 0.45, 0, -s);
  } else if (sym === "moon") {
    ctx.arc(0, 0, s * 0.9, Math.PI * 0.3, Math.PI * 1.7);
    ctx.arc(s * 0.45, 0, s * 0.72, Math.PI * 1.45, Math.PI * 0.55, true);
    ctx.closePath();
  } else {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      ctx.moveTo(Math.cos(a) * s * 0.55 + s * 0.38, Math.sin(a) * s * 0.55);
      ctx.arc(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55, s * 0.38, 0, Math.PI * 2);
    }
  }
  ctx.fill();
  if (sym === "flower") {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }
}

/* ---------------- effects ---------------- */

export type Fx =
  | { k: "spark"; x: number; y: number; vx: number; vy: number; col: string; t0: number; life: number; r: number }
  | { k: "ring"; x: number; y: number; col: string; t0: number; life: number; r0: number; r1: number; w: number }
  | { k: "text"; x: number; y: number; text: string; col: string; t0: number; life: number; size: number }
  | { k: "beam"; x0: number; y0: number; x1: number; y1: number; col: string; t0: number; life: number }
  | { k: "shard"; x: number; y: number; vx: number; vy: number; rot: number; t0: number; life: number; col: string }
  | { k: "flame"; x: number; y: number; t0: number; life: number; r: number }
  | { k: "turtle"; x: number; y: number; t0: number; life: number }
  | { k: "glow"; x: number; y: number; col: string; t0: number; life: number; r: number };

/** Sparks in a ring (a pop). */
export function popFx(x: number, y: number, col: string, now: number, reduced: boolean, delay = 0): Fx[] {
  const out: Fx[] = [{ k: "ring", x, y, col, t0: now + delay, life: 300, r0: 0.6, r1: 1.7, w: 0.12 }];
  const n = reduced ? 3 : 7;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const sp = 4 + Math.random() * 3;
    out.push({ k: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, col, t0: now + delay, life: 360, r: 0.16 });
  }
  return out;
}
/** The bomb's soft shockwave. */
export function blastFx(x: number, y: number, now: number, reduced: boolean): Fx[] {
  const out: Fx[] = [
    { k: "glow", x, y, col: "#F2BE52", t0: now, life: 420, r: 4.5 },
    { k: "ring", x, y, col: "#FFE9B0", t0: now, life: 480, r0: 0.8, r1: 5, w: 0.22 },
    { k: "ring", x, y, col: "#F29468", t0: now + 70, life: 480, r0: 0.6, r1: 3.6, w: 0.32 },
  ];
  if (!reduced)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      out.push({ k: "spark", x, y, vx: Math.cos(a) * 11, vy: Math.sin(a) * 11, col: "#FFE9B0", t0: now, life: 380, r: 0.2 });
    }
  return out;
}
/** Ice shattering. */
export function iceFx(x: number, y: number, now: number, reduced: boolean): Fx[] {
  const out: Fx[] = [];
  const n = reduced ? 3 : 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push({ k: "shard", x, y, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5 - 2, rot: Math.random() * 6, t0: now, life: 520, col: "#E6F6FF" });
  }
  return out;
}
/** A chain snapping: two grey links and a glint. */
export function chainFx(x: number, y: number, now: number): Fx[] {
  return [
    { k: "shard", x, y, vx: -4, vy: -3, rot: 0, t0: now, life: 520, col: "#AEB8D8" },
    { k: "shard", x, y, vx: 4, vy: -3, rot: 1, t0: now, life: 520, col: "#AEB8D8" },
    { k: "glow", x, y, col: "#FFFFFF", t0: now, life: 260, r: 1.4 },
  ];
}

export function stepAndDrawFx(ctx: CanvasRenderingContext2D, fx: Fx[], now: number, dt: number): Fx[] {
  const keep: Fx[] = [];
  for (const f of fx) {
    const e = (now - f.t0) / f.life;
    if (e >= 1) continue;
    keep.push(f);
    if (e < 0) continue;
    ctx.save();
    switch (f.k) {
      case "spark": {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vx *= 0.9;
        f.vy = f.vy * 0.9 + 10 * dt;
        ctx.globalAlpha = 1 - e;
        ctx.fillStyle = f.col;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * (1 - e * 0.5), 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "ring": {
        ctx.globalAlpha = 0.8 * (1 - e);
        ctx.strokeStyle = f.col;
        ctx.lineWidth = f.w * (1 - e * 0.6);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r0 + (f.r1 - f.r0) * Math.sqrt(e), 0, Math.PI * 2);
        ctx.stroke();
        break;
      }
      case "glow": {
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, f.col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 0.55 * (1 - e);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "text": {
        ctx.globalAlpha = e < 0.15 ? e / 0.15 : 1 - Math.max(0, (e - 0.55) / 0.45);
        ctx.font = `900 ${f.size}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = f.size * 0.18;
        ctx.strokeStyle = "rgba(12,18,40,0.7)";
        const y = f.y - e * 1.6;
        ctx.strokeText(f.text, f.x, y);
        ctx.fillStyle = f.col;
        ctx.fillText(f.text, f.x, y);
        break;
      }
      case "beam": {
        ctx.globalAlpha = 0.85 * (1 - e);
        ctx.strokeStyle = f.col;
        ctx.lineWidth = 0.12;
        ctx.shadowColor = f.col;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(f.x0, f.y0);
        const k = Math.min(1, e * 3);
        ctx.lineTo(f.x0 + (f.x1 - f.x0) * k, f.y0 + (f.y1 - f.y0) * k);
        ctx.stroke();
        break;
      }
      case "shard": {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vy += 16 * dt;
        f.rot += dt * 6;
        ctx.globalAlpha = 1 - e;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.fillStyle = f.col;
        ctx.beginPath();
        ctx.moveTo(0, -0.28);
        ctx.lineTo(0.18, 0.18);
        ctx.lineTo(-0.16, 0.12);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case "flame": {
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, "rgba(255,240,200,0.95)");
        g.addColorStop(0.5, "rgba(242,190,82,0.6)");
        g.addColorStop(1, "rgba(242,148,104,0)");
        ctx.globalAlpha = 1 - e;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y - e * 0.8, f.r * (1 + e * 0.4), 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "turtle": {
        // the freed turtle swims up out of the board
        const y = f.y - e * 6;
        ctx.globalAlpha = e < 0.8 ? 1 : (1 - e) / 0.2;
        drawTurtle(ctx, f.x + Math.sin(e * 10) * 0.3, y, 0.85);
        break;
      }
    }
    ctx.restore();
  }
  return keep;
}

/** A point along a path of points (d = distance from the start). */
export function along(path: Pt[], lens: number[], d: number): Pt {
  let i = 0;
  while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
  const a = path[i];
  const b = path[i + 1] ?? a;
  const k = lens[i] ? Math.min(1, d / lens[i]) : 1;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

export { centre, H, W };
