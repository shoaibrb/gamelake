/**
 * Dino Run drawing: the lake shore (a cute, colourful look) and the Classic look (grey pixels on
 * white, our own pixel dino and obstacles). Plain canvas 2D, no images, nothing allocated per frame
 * beyond a few gradients, so it holds 60 fps on a phone.
 */
import {
  DINO,
  DINO_X,
  GROUND_Y,
  nightOf,
  UNITS_PER_M,
  VIEW_H,
  VIEW_W,
  type Obstacle,
  type State,
} from "./engine";
import type { Tip } from "./teach";

export type Look = "lake" | "classic";

/** A particle, in world units (y is screen y). */
export type Bit = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  kind: "dot" | "puff" | "text" | "spark";
  text?: string;
};

export type Ghost = {
  /** The opponent's distance in world units, and whether their run is over. */
  run: number;
  out: boolean;
  name: string;
  label: string | null;
};

export type Frame = {
  st: State;
  look: Look;
  now: number;
  /** Canvas pixels per world unit. */
  px: number;
  bits: Bit[];
  shake: number;
  /** −1 (stretched, taking off) … 1 (squashed, landing). */
  squash: number;
  reduced: boolean;
  tip: Tip | null;
  tags: { jump: string; hold: string; duck: string };
  ghost: Ghost | null;
  /** Classic look's score line. */
  score: number;
  best: number;
  /** The run is over: the dino shows its dizzy face. */
  crashed: boolean;
};

const INK = "#0a1f2b";
const LIME = "#C8F53B";
const ORANGE = "#FF8A57";

/* ---------------- colour helpers ---------------- */

const rgbCache = new Map<string, [number, number, number]>();
function rgb(hex: string): [number, number, number] {
  let c = rgbCache.get(hex);
  if (!c) {
    const n = parseInt(hex.slice(1), 16);
    c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    rgbCache.set(hex, c);
  }
  return c;
}
/** a → b by t (0…1), as a CSS colour. */
function mix(a: string, b: string, t: number): string {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const x = rgb(a);
  const y = rgb(b);
  return `rgb(${Math.round(x[0] + (y[0] - x[0]) * t)},${Math.round(x[1] + (y[1] - x[1]) * t)},${Math.round(x[2] + (y[2] - x[2]) * t)})`;
}
/** A steady pseudo-random number for an index (for scenery that must not flicker). */
const hash = (i: number) => {
  let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/* ---------------- particles ---------------- */

export function stepBits(bits: Bit[], k: number): Bit[] {
  const out: Bit[] = [];
  for (const b of bits) {
    b.life += k;
    if (b.life >= b.max) continue;
    b.x += b.vx * k;
    b.y += b.vy * k;
    if (b.kind === "dot" || b.kind === "spark") b.vy += 0.12 * k;
    if (b.kind === "text") b.vy *= 0.96;
    out.push(b);
  }
  return out;
}
export function dustBits(x: number, n: number, reduced: boolean): Bit[] {
  const out: Bit[] = [];
  for (let i = 0; i < (reduced ? Math.ceil(n / 2) : n); i++)
    out.push({
      x: x + Math.random() * 20,
      y: GROUND_Y - 2,
      vx: -1.5 - Math.random() * 2,
      vy: -0.4 - Math.random() * 0.8,
      life: 0,
      max: 20 + Math.random() * 14,
      size: 3 + Math.random() * 4,
      color: "#E9CF95",
      kind: "puff",
    });
  return out;
}
export function burstBits(
  x: number,
  y: number,
  colors: string[],
  reduced: boolean,
  n = 14,
): Bit[] {
  const out: Bit[] = [];
  for (let i = 0; i < (reduced ? Math.ceil(n / 2) : n); i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const s = 1.6 + Math.random() * 2.6;
    out.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 1.2,
      life: 0,
      max: 24 + Math.random() * 16,
      size: 2.5 + Math.random() * 2.5,
      color: colors[i % colors.length],
      kind: i % 3 ? "dot" : "spark",
    });
  }
  return out;
}
export const textBit = (
  x: number,
  y: number,
  text: string,
  color: string,
  size = 18,
): Bit => ({
  x,
  y,
  vx: 0,
  vy: -1.1,
  life: 0,
  max: 50,
  size,
  color,
  kind: "text",
  text,
});

/* ================================================================================================
 * The lake look
 * ============================================================================================== */

const DAY = { top: "#7fd6e6", bottom: "#dcf6ea" };
const DUSK = { top: "#f39a7b", bottom: "#ffd9a6" };
const NIGHT = { top: "#0b1d3c", bottom: "#24466f" };
const NAVY = "#14284a";

const STARS = Array.from({ length: 34 }, (_, i) => ({
  x: hash(i * 3 + 1) * VIEW_W,
  y: 12 + hash(i * 3 + 2) * 170,
  r: 0.8 + hash(i * 3 + 3) * 1.4,
}));

function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawSkyLake(ctx: CanvasRenderingContext2D, f: Frame, night: number) {
  const top =
    night < 0.5
      ? mix(DAY.top, DUSK.top, night * 2)
      : mix(DUSK.top, NIGHT.top, night * 2 - 1);
  const bottom =
    night < 0.5
      ? mix(DAY.bottom, DUSK.bottom, night * 2)
      : mix(DUSK.bottom, NIGHT.bottom, night * 2 - 1);
  const g = ctx.createLinearGradient(0, 0, 0, 230);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(-20, -20, VIEW_W + 40, 260);
  // stars and the moon come out at night
  if (night > 0.05) {
    ctx.fillStyle = "#FFF8E1";
    for (let i = 0; i < STARS.length; i++) {
      const s = STARS[i];
      const tw = f.reduced ? 1 : 0.6 + 0.4 * Math.sin(f.now / 500 + i * 1.7);
      ctx.globalAlpha = night * tw;
      const x = (((s.x - f.st.run * 0.02) % VIEW_W) + VIEW_W) % VIEW_W;
      ctx.fillRect(x, s.y, s.r, s.r);
    }
    ctx.globalAlpha = night;
    ctx.fillStyle = "#FFF3C4";
    ctx.beginPath();
    ctx.arc(452, 64, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(10,31,43,0.12)";
    ctx.beginPath();
    ctx.arc(445, 58, 5, 0, Math.PI * 2);
    ctx.arc(460, 72, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (night < 0.95) {
    // the lime sun, sinking as dusk comes
    ctx.globalAlpha = 1 - night;
    ctx.fillStyle = LIME;
    ctx.beginPath();
    ctx.arc(452, 64 + night * 120, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // clouds
    ctx.fillStyle = mix("#FFF8EA", "#ffd2b0", night * 1.6);
    ctx.globalAlpha = 0.9 * (1 - night);
    const off = f.st.run * 0.06;
    for (let i = -1; i < 4; i++) {
      const k = Math.floor(off / 220) + i;
      const x = k * 220 - off + hash(k) * 80;
      const y = 40 + hash(k + 99) * 70;
      ctx.beginPath();
      ctx.ellipse(x, y, 30, 11, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 18, y - 7, 18, 11, 0, 0, Math.PI * 2);
      ctx.ellipse(x - 14, y - 4, 14, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function hills(
  ctx: CanvasRenderingContext2D,
  off: number,
  period: number,
  base: number,
  height: number,
  color: string,
  seed: number,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-10, base + 40);
  const first = Math.floor(off / period) - 1;
  for (let k = first; k < first + Math.ceil(VIEW_W / period) + 3; k++) {
    const x = k * period - off;
    const h = height * (0.6 + 0.4 * hash(k * 7 + seed));
    ctx.quadraticCurveTo(x + period * 0.5, base - h * 2, x + period, base);
  }
  ctx.lineTo(VIEW_W + 10, base + 40);
  ctx.closePath();
  ctx.fill();
}

function lilyPad(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  flower: boolean,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.38, 0, 0.25, Math.PI * 2 - 0.05);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  if (flower) {
    ctx.fillStyle = "#FF9EC4";
    ctx.beginPath();
    ctx.ellipse(x - 2, y - 3, 4, 3, -0.4, 0, Math.PI * 2);
    ctx.ellipse(x + 3, y - 3, 4, 3, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFE36B";
    ctx.beginPath();
    ctx.arc(x + 0.5, y - 4, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Hops on a lily pad with a little flag, cheering as you pass each 100 m. */
function hopCheer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  m: number,
  now: number,
  near: boolean,
  reduced: boolean,
) {
  lilyPad(ctx, x, y + 6, 22, "#57B947", false);
  const hopUp = near && !reduced ? Math.abs(Math.sin(now / 120)) * 6 : 0;
  const by = y - hopUp;
  // flag
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + 12, by - 4);
  ctx.lineTo(x + 16, by - 34);
  ctx.stroke();
  ctx.fillStyle = "#FFF8EA";
  rr(ctx, x + 16, by - 36, 30, 14, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = "800 10px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${m}`, x + 31, by - 28.5);
  // Hops
  ctx.fillStyle = "#6FC653";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(x, by - 4, 11, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (const ex of [-5, 5]) {
    ctx.fillStyle = "#6FC653";
    ctx.beginPath();
    ctx.arc(x + ex, by - 12, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(x + ex, by - 12, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x + ex + 0.6, by - 12, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, by - 4, 4, 0.2, Math.PI - 0.2);
  ctx.stroke();
  // waving arm
  const wave = near && !reduced ? Math.sin(now / 90) * 0.5 : 0;
  ctx.strokeStyle = "#4E9E3A";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 8, by - 3);
  ctx.lineTo(
    x + 13 + Math.cos(-1.1 + wave) * 2,
    by - 8 + Math.sin(-1.1 + wave) * 6,
  );
  ctx.stroke();
  ctx.lineCap = "butt";
}

function drawShoreLake(ctx: CanvasRenderingContext2D, f: Frame, night: number) {
  const run = f.st.run;
  const dark = (c: string, k = 0.62) => mix(c, NAVY, night * k);
  hills(ctx, run * 0.1, 190, 214, 26, dark("#8fd9c4"), 1);
  hills(ctx, run * 0.2, 140, 218, 18, dark("#4fb89c"), 5);
  // the lake
  const water = ctx.createLinearGradient(0, 210, 0, 262);
  water.addColorStop(0, dark("#3cc6c0"));
  water.addColorStop(1, dark("#1f9fa6"));
  ctx.fillStyle = water;
  ctx.fillRect(-20, 212, VIEW_W + 40, 52);
  // ripples
  ctx.fillStyle = `rgba(255,255,255,${0.35 - night * 0.2})`;
  const rip = run * 0.38;
  for (let k = Math.floor(rip / 70) - 1; k < Math.floor(rip / 70) + 10; k++) {
    const x = k * 70 - rip + hash(k + 5) * 30;
    const y = 220 + hash(k + 50) * 34;
    ctx.fillRect(x, y, 14 + hash(k) * 12, 1.6);
  }
  // lily pads
  const lp = run * 0.45;
  for (let k = Math.floor(lp / 120) - 1; k < Math.floor(lp / 120) + 7; k++) {
    if (hash(k * 3 + 11) < 0.35) continue;
    const x = k * 120 - lp + hash(k + 21) * 60;
    const y = 228 + hash(k + 31) * 26;
    lilyPad(
      ctx,
      x,
      y,
      11 + hash(k + 41) * 7,
      dark("#57B947", 0.55),
      hash(k + 61) < 0.3,
    );
  }
  // Hops cheers from his lily pad at every 100 m, right as you pass it
  const m = run / UNITS_PER_M;
  for (
    let mm = Math.max(100, Math.floor(m / 100) * 100 - 100);
    mm <= m + 300;
    mm += 100
  ) {
    // just ahead of the dino (not on top of it) at the moment you pass the mark
    const x = DINO_X + 150 + (mm * UNITS_PER_M - run) * 0.45;
    if (x < -50 || x > VIEW_W + 50) continue;
    hopCheer(
      ctx,
      x,
      238,
      mm,
      f.now,
      Math.abs(x - DINO_X - 150) < 90,
      f.reduced,
    );
  }
  // the grassy bank
  ctx.fillStyle = dark("#6FC653", 0.55);
  ctx.beginPath();
  ctx.moveTo(-10, 278);
  const bank = run;
  for (let k = Math.floor(bank / 24) - 1; k < Math.floor(bank / 24) + 26; k++) {
    const x = k * 24 - bank;
    ctx.quadraticCurveTo(x + 12, 256 - hash(k) * 6, x + 24, 264);
  }
  ctx.lineTo(VIEW_W + 10, 278);
  ctx.closePath();
  ctx.fill();
  // the sandy path
  ctx.fillStyle = dark("#F4DDA6", 0.5);
  ctx.fillRect(-20, 272, VIEW_W + 40, VIEW_H - 272 + 20);
  ctx.fillStyle = dark("#E3C27F", 0.5);
  ctx.fillRect(-20, 272, VIEW_W + 40, 4);
  // pebbles
  for (let k = Math.floor(run / 46) - 1; k < Math.floor(run / 46) + 14; k++) {
    const x = k * 46 - run + hash(k + 7) * 30;
    const y = 300 + hash(k + 17) * 40;
    ctx.fillStyle = dark(hash(k + 27) < 0.5 ? "#D9BC80" : "#CDAE73", 0.5);
    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      3 + hash(k) * 3,
      2 + hash(k + 3) * 1.5,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
}

/** Grass tufts in front of the path, moving a little faster than it (depth). */
function drawFrontLake(ctx: CanvasRenderingContext2D, f: Frame, night: number) {
  const off = f.st.run * 1.25;
  ctx.fillStyle = mix("#5DB447", NAVY, night * 0.5);
  for (let k = Math.floor(off / 90) - 1; k < Math.floor(off / 90) + 9; k++) {
    if (hash(k + 71) < 0.4) continue;
    const x = k * 90 - off + hash(k + 81) * 40;
    const y = VIEW_H + 2;
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.quadraticCurveTo(x - 9, y - 12, x - 14, y - 20);
    ctx.quadraticCurveTo(x - 4, y - 12, x, y - 24);
    ctx.quadraticCurveTo(x + 4, y - 12, x + 13, y - 18);
    ctx.quadraticCurveTo(x + 8, y - 8, x + 10, y);
    ctx.closePath();
    ctx.fill();
  }
}

/* ---------- obstacles (lake) ---------- */

function reedLake(ctx: CanvasRenderingContext2D, o: Obstacle, night: number) {
  const n = o.v;
  const gy = GROUND_Y;
  const lw = 2;
  for (let i = 0; i < n; i++) {
    const cx =
      o.x + (n === 1 ? o.w / 2 : 7 + (i * (o.w - 14)) / Math.max(1, n - 1));
    const h = o.h - (i % 2) * 5;
    // leaf
    ctx.fillStyle = mix("#4FAE3E", "#2f6a3a", night * 0.5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(cx - 1, gy);
    ctx.quadraticCurveTo(cx - 9, gy - h * 0.4, cx - 11 + i * 2, gy - h * 0.7);
    ctx.quadraticCurveTo(cx - 3, gy - h * 0.4, cx + 2, gy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // stem
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, gy);
    ctx.lineTo(cx, gy - h + 2);
    ctx.stroke();
    ctx.strokeStyle = mix("#6FC653", "#3d7f45", night * 0.5);
    ctx.lineWidth = 2.4;
    ctx.stroke();
    // cattail head
    ctx.fillStyle = "#9A5B2C";
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    rr(ctx, cx - 4.5, gy - h + 4, 9, 17, 4.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.fillRect(cx - 2.5, gy - h + 7, 2, 10);
  }
}

function rockLake(ctx: CanvasRenderingContext2D, o: Obstacle, night: number) {
  const gy = GROUND_Y;
  ctx.fillStyle = mix("#93A8B5", "#6c7f96", night * 0.4);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(o.x, gy);
  ctx.quadraticCurveTo(o.x - 1, gy - o.h * 0.75, o.x + o.w * 0.35, gy - o.h);
  ctx.quadraticCurveTo(
    o.x + o.w * 0.8,
    gy - o.h - 2,
    o.x + o.w,
    gy - o.h * 0.35,
  );
  ctx.quadraticCurveTo(o.x + o.w + 2, gy - 2, o.x + o.w, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.beginPath();
  ctx.ellipse(
    o.x + o.w * 0.38,
    gy - o.h * 0.72,
    o.w * 0.14,
    o.h * 0.12,
    -0.4,
    0,
    Math.PI * 2,
  );
  ctx.fill();
  // a bit of moss
  ctx.fillStyle = "#6FC653";
  ctx.beginPath();
  ctx.ellipse(
    o.x + o.w * 0.66,
    gy - o.h * 0.86,
    o.w * 0.16,
    3.2,
    0.2,
    0,
    Math.PI * 2,
  );
  ctx.fill();
}

function logLake(ctx: CanvasRenderingContext2D, o: Obstacle, night: number) {
  const gy = GROUND_Y;
  const y = gy - o.h;
  ctx.fillStyle = mix("#B3753A", "#7a5a45", night * 0.4);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  rr(ctx, o.x, y, o.w, o.h, o.h / 2);
  ctx.fill();
  ctx.stroke();
  // bark lines
  ctx.strokeStyle = "rgba(10,31,43,0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = o.x + 14; x < o.x + o.w - 18; x += 16) {
    ctx.moveTo(x, y + 6);
    ctx.lineTo(x + 8, y + 6);
    ctx.moveTo(x + 5, y + o.h - 7);
    ctx.lineTo(x + 12, y + o.h - 7);
  }
  ctx.stroke();
  // the cut end with its rings
  ctx.fillStyle = "#F2C27F";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(
    o.x + o.w - o.h * 0.32,
    y + o.h / 2,
    o.h * 0.32,
    o.h / 2 - 1,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#C98E4E";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(
    o.x + o.w - o.h * 0.32,
    y + o.h / 2,
    o.h * 0.17,
    o.h * 0.26,
    0,
    0,
    Math.PI * 2,
  );
  ctx.stroke();
  // a little mushroom on top of every other log
  if (o.v === 1) {
    const mx = o.x + o.w * 0.35;
    ctx.fillStyle = "#FFF3E0";
    ctx.fillRect(mx - 1.6, y - 6, 3.2, 6);
    ctx.fillStyle = "#FF6B6B";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(mx, y - 6, 6, 4.2, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

const FLY_COLORS = ["#7B61FF", "#1FC7C1", "#FF6FA8"];
function flyLake(
  ctx: CanvasRenderingContext2D,
  o: Obstacle,
  now: number,
  reduced: boolean,
) {
  const cy = GROUND_Y - o.y - o.h / 2;
  const x = o.x;
  const flap = reduced
    ? 0.6
    : 0.35 + 0.65 * Math.abs(Math.sin(now / 45 + o.id));
  // wings
  ctx.fillStyle = "rgba(220,245,255,0.75)";
  ctx.strokeStyle = "rgba(10,31,43,0.6)";
  ctx.lineWidth = 1.2;
  for (const [wx, s] of [
    [x + 18, 1],
    [x + 26, 0.85],
  ] as const) {
    ctx.beginPath();
    ctx.ellipse(wx, cy - 7 * flap, 5, 12 * flap * s + 2, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // body
  const c = FLY_COLORS[o.v % 3];
  ctx.fillStyle = c;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  rr(ctx, x + 12, cy - 3, o.w - 12, 7, 3.5);
  ctx.fill();
  ctx.stroke();
  // tail stripes
  ctx.fillStyle = "rgba(10,31,43,0.35)";
  for (let k = 0; k < 3; k++) ctx.fillRect(x + 20 + k * 6, cy - 2.5, 2, 6);
  // head with big eyes (it flies to the left, so the head is on the left)
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(x + 8, cy, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(x + 5.5, cy - 2.5, 3.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + 4.6, cy - 2.4, 1.7, 0, Math.PI * 2);
  ctx.fill();
}

function berryLake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  now: number,
  i: number,
  reduced: boolean,
) {
  const bob = reduced ? 0 : Math.sin(now / 220 + i) * 2;
  const cy = GROUND_Y - y + bob;
  ctx.fillStyle = "#6FC653";
  ctx.beginPath();
  ctx.ellipse(x + 3, cy - 9, 5, 2.4, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  const col = i % 2 ? "#FF4F8B" : "#5B6CFF";
  for (const [dx, dy] of [
    [-3.5, 1.5],
    [3.5, 1.5],
    [0, -4],
  ]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x + dx, cy + dy, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.arc(x - 1.5, cy - 5, 1.3, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------- the dino (lake) ---------- */

type DinoPal = {
  body: string;
  belly: string;
  spike: string;
  ink: string;
  cheek: string;
};
const DINO_PAL: DinoPal = {
  body: "#FF8A57",
  belly: "#FFE3B8",
  spike: "#FFC94D",
  ink: INK,
  cheek: "#FF5E7E",
};
const GHOST_PAL: DinoPal = {
  body: "#CFE3FF",
  belly: "#F4F8FF",
  spike: "#E6F0FF",
  ink: "#3A5A8C",
  cheek: "#B9C9F0",
};

/** The dino with its feet at (x, y). `phase` drives the legs; `pose` picks standing, ducking or jumping. */
function dinoLake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pose: "run" | "duck" | "air" | "crash",
  phase: number,
  squash: number,
  pal: DinoPal,
) {
  ctx.save();
  ctx.translate(x + DINO.w / 2, y);
  ctx.scale(1 + squash * 0.12, 1 - squash * 0.14);
  ctx.translate(-DINO.w / 2, 0);
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  const legA = pose === "run" || pose === "duck" ? Math.sin(phase) : 0;
  const leg = (lx: number, swing: number, len: number) => {
    ctx.fillStyle = pal.body;
    rr(ctx, lx + swing * 3, -len, 8, len, 3);
    ctx.fill();
    ctx.stroke();
  };
  if (pose === "duck") {
    // long and low, head forward
    leg(14, legA, 9 - Math.max(0, legA) * 3);
    leg(28, -legA, 9 - Math.max(0, -legA) * 3);
    ctx.fillStyle = pal.body;
    ctx.beginPath();
    ctx.moveTo(8, -14);
    ctx.quadraticCurveTo(-8, -10, -12, -5);
    ctx.quadraticCurveTo(-2, -6, 10, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(24, -15, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(26, -10, 13, 4.5, 0, 0, Math.PI);
    ctx.fill();
    // spikes along the back
    ctx.fillStyle = pal.spike;
    for (const sx of [14, 22, 30]) {
      ctx.beginPath();
      ctx.moveTo(sx - 4, -23.5);
      ctx.lineTo(sx, -30);
      ctx.lineTo(sx + 4, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = pal.body;
    ctx.beginPath();
    ctx.ellipse(48, -17, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    eye(ctx, 51, -20, pal, false);
    ctx.fillStyle = pal.cheek;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.ellipse(48, -12, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();
    return;
  }
  // legs (tucked in the air)
  const len = pose === "air" ? 8 : 12;
  leg(10, legA, len - Math.max(0, legA) * 3);
  leg(22, -legA, len - Math.max(0, -legA) * 3);
  // tail
  ctx.fillStyle = pal.body;
  ctx.beginPath();
  ctx.moveTo(8, -26);
  ctx.quadraticCurveTo(-6, -22, -10, -12);
  ctx.quadraticCurveTo(-1, -15, 10, -13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // body
  ctx.beginPath();
  ctx.ellipse(19, -22, 15, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = pal.belly;
  ctx.beginPath();
  ctx.ellipse(22, -17, 9, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // spikes
  ctx.fillStyle = pal.spike;
  for (const [sx, sy] of [
    [6, -28],
    [12, -34],
    [20, -36],
  ]) {
    ctx.beginPath();
    ctx.moveTo(sx - 4, sy + 3);
    ctx.lineTo(sx, sy - 4);
    ctx.lineTo(sx + 4, sy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  // arm
  ctx.fillStyle = pal.body;
  rr(ctx, 27, -22, 8, 5, 2.5);
  ctx.fill();
  ctx.stroke();
  // the big round head
  ctx.fillStyle = pal.body;
  ctx.beginPath();
  ctx.ellipse(33, -38, 13.5, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  eye(ctx, 36, -41, pal, pose === "crash");
  ctx.fillStyle = pal.cheek;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.ellipse(35, -33, 3.2, 2.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // smile (an "o" when it's crashed)
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  if (pose === "crash") ctx.arc(42, -32, 2.2, 0, Math.PI * 2);
  else ctx.arc(40, -34, 4, 0.25, Math.PI * 0.8);
  ctx.stroke();
  ctx.restore();
}

function eye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pal: DinoPal,
  dizzy: boolean,
) {
  if (dizzy) {
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 3);
    ctx.lineTo(x + 3, y + 3);
    ctx.moveTo(x + 3, y - 3);
    ctx.lineTo(x - 3, y + 3);
    ctx.stroke();
    ctx.lineWidth = 2.2;
    return;
  }
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(x, y, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = pal.ink;
  ctx.beginPath();
  ctx.arc(x + 1.4, y + 0.4, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(x + 2.2, y - 0.6, 0.9, 0, Math.PI * 2);
  ctx.fill();
}

function poseOf(st: State, crashed: boolean): "run" | "duck" | "air" | "crash" {
  if (crashed) return "crash";
  if (st.ducking) return "duck";
  return st.ground ? "run" : "air";
}

/* ---------- Teach me marker, ghost, bits (shared) ---------- */

function pill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg: string,
  fg: string,
  size = 12,
  mono = false,
) {
  ctx.font = mono
    ? `700 ${size}px ui-monospace, "Courier New", monospace`
    : `800 ${size}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const w = ctx.measureText(text).width + size;
  const h = size + 8;
  const left = Math.max(4, Math.min(VIEW_W - w - 4, x - w / 2));
  ctx.fillStyle = bg;
  rr(ctx, left, y - h / 2, w, h, mono ? 2 : h / 2);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.fillText(text, left + w / 2, y + 0.5);
}

function drawTip(ctx: CanvasRenderingContext2D, f: Frame, classic: boolean) {
  const tip = f.tip;
  if (!tip || !tip.target) return;
  const t = tip.target;
  const pulse = f.reduced ? 0 : Math.sin(f.now / 110) * 1.5;
  const pad = 6 + (tip.now ? pulse : 0);
  const x = t.x - pad;
  const y = GROUND_Y - t.y - t.h - pad;
  const w = t.w + pad * 2;
  const h = t.h + pad * 2;
  const color = tip.act === "none" ? "#1FC7C1" : tip.now ? LIME : ORANGE;
  ctx.save();
  ctx.lineWidth = tip.now ? 3.5 : 2.5;
  ctx.strokeStyle = classic ? (tip.now ? "#2f9e44" : "#e8590c") : color;
  if (!tip.now) ctx.setLineDash([6, 5]);
  rr(ctx, x, y, w, h, 8);
  ctx.stroke();
  ctx.setLineDash([]);
  if (tip.act !== "none") {
    const label =
      tip.act === "duck"
        ? f.tags.duck
        : tip.act === "hold"
          ? f.tags.hold
          : f.tags.jump;
    const arrow = tip.act === "duck" ? "↓ " : "↑ ";
    pill(
      ctx,
      x + w / 2,
      Math.max(16, y - 14),
      arrow + label,
      classic
        ? tip.now
          ? "#2f9e44"
          : "#e8590c"
        : tip.now
          ? LIME
          : "rgba(10,31,43,0.82)",
      classic ? "#fff" : tip.now ? INK : "#FFF8EA",
      tip.now ? 14 : 12,
      classic,
    );
  }
  ctx.restore();
}

/** Where the opponent's ghost is drawn: its feet, or null when it has fallen off the left edge. */
function ghostAt(f: Frame): { x: number; y: number } | null {
  const gh = f.ghost;
  if (!gh) return null;
  // alive: it runs right beside you (a little behind, so you can see it); out: it stays where it
  // fell. Once your own run is over, it runs on ahead of you, off to the right.
  const x = DINO_X + (gh.out || f.st.over ? gh.run - f.st.run : -16);
  if (x < -40 || x > VIEW_W - 10) return null;
  const bob = f.reduced ? 0 : Math.sin(f.now / 260) * 3;
  return { x, y: GROUND_Y - 10 + bob };
}

/** The ghost's body (in the look's own coordinates) or its name tag (world units). */
function drawGhost(
  ctx: CanvasRenderingContext2D,
  f: Frame,
  classic: boolean,
  fg: string,
  part: "body" | "label",
) {
  const gh = f.ghost;
  if (!gh) return;
  const at = ghostAt(f);
  if (part === "body") {
    if (!at) return;
    ctx.save();
    ctx.globalAlpha = 0.45;
    if (classic) classicDino(ctx, f, at.x, at.y, "air", 0, fg, true);
    else
      dinoLake(
        ctx,
        at.x,
        at.y,
        gh.out ? "crash" : "run",
        f.st.run / 9,
        0,
        GHOST_PAL,
      );
    ctx.restore();
    return;
  }
  if (!at) {
    // off the screen: a small tag at that edge (behind you, or still running ahead with its distance)
    const ahead = gh.run > f.st.run;
    const text = gh.label ?? `${Math.floor(gh.run / UNITS_PER_M)} m`;
    pill(
      ctx,
      ahead ? VIEW_W - 46 : 46,
      40,
      ahead ? `${gh.name} · ${text} →` : `← ${gh.name} · ${text}`,
      classic ? fg : "rgba(10,31,43,0.75)",
      classic ? "#fff" : "#FFF8EA",
      11,
      classic,
    );
    return;
  }
  const { x, y } = at;
  pill(
    ctx,
    x + DINO.w / 2,
    y - DINO.h - 14,
    gh.label ? `${gh.name} · ${gh.label}` : gh.name,
    classic ? fg : "rgba(58,90,140,0.85)",
    "#fff",
    11,
    classic,
  );
}

function drawBits(ctx: CanvasRenderingContext2D, bits: Bit[]) {
  for (const b of bits) {
    const a = 1 - b.life / b.max;
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = b.color;
    if (b.kind === "text") {
      ctx.font = `900 ${b.size}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.strokeText(b.text ?? "", b.x, b.y);
      ctx.fillText(b.text ?? "", b.x, b.y);
    } else if (b.kind === "puff") {
      ctx.globalAlpha = a * 0.7;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size * (0.6 + b.life / b.max), 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === "spark") {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.life / 8);
      ctx.fillRect(-b.size, -0.8, b.size * 2, 1.6);
      ctx.fillRect(-0.8, -b.size, 1.6, b.size * 2);
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size * a + 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function drawLake(ctx: CanvasRenderingContext2D, f: Frame) {
  const st = f.st;
  const night = nightOf(st);
  drawSkyLake(ctx, f, night);
  drawShoreLake(ctx, f, night);
  for (let i = 0; i < st.food.length; i++) {
    const b = st.food[i];
    if (!b.got) berryLake(ctx, b.x, b.y, f.now, b.id, f.reduced);
  }
  for (const o of st.obs) {
    if (o.x > VIEW_W + 10) continue;
    ctx.save();
    if (o.hit) {
      ctx.globalAlpha = 0.45;
      ctx.translate(o.x + o.w / 2, GROUND_Y);
      ctx.rotate(0.35);
      ctx.translate(-o.x - o.w / 2, -GROUND_Y);
    }
    if (o.kind === "reed") reedLake(ctx, o, night);
    else if (o.kind === "rock") rockLake(ctx, o, night);
    else if (o.kind === "log") logLake(ctx, o, night);
    else flyLake(ctx, o, f.now, f.reduced);
    ctx.restore();
  }
  drawGhost(ctx, f, false, INK, "body");
  // shadow under the dino, smaller the higher it is
  const sh = Math.max(0.3, 1 - st.h / 140);
  ctx.fillStyle = "rgba(10,31,43,0.18)";
  ctx.beginPath();
  ctx.ellipse(DINO_X + 22, GROUND_Y + 1, 20 * sh, 4 * sh, 0, 0, Math.PI * 2);
  ctx.fill();
  const blink = st.safe > 0 && Math.floor(st.safe / 6) % 2 === 0;
  if (blink) ctx.globalAlpha = 0.4;
  dinoLake(
    ctx,
    DINO_X,
    GROUND_Y - st.h,
    poseOf(st, f.crashed),
    st.run / 9,
    f.squash,
    DINO_PAL,
  );
  ctx.globalAlpha = 1;
  drawFrontLake(ctx, f, night);
  drawBits(ctx, f.bits);
  drawGhost(ctx, f, false, INK, "label");
  drawTip(ctx, f, false);
}

/* ================================================================================================
 * The Classic look: grey pixels on white (and white on near-black at night), our own pixel art
 * ============================================================================================== */

/** Our pixel dino: a chubby little one with a round head and three back spikes. 20 × 22 pixels. */
const DINO_BODY = [
  "............######..",
  "...........########.",
  "..........##.#######",
  "..........##.#######",
  "..........##########",
  "..........##########",
  "..........#####.....",
  "..........########..",
  "...#.#.#.######.....",
  "..########.#####....",
  ".###############.##.",
  "################.#..",
  "################....",
  "###############.....",
  "..#############.....",
  "...###########......",
  "....#########.......",
];
const DINO_LEGS = [
  ["....###...###.......", "....##.....##.......", "....###....###......"],
  ["....###...###.......", "....##.....###......", "....###.............."],
  ["....###...###.......", "....###....##........", "...........###......"],
];
const DINO_CRASH_EYE = 2;
const DINO_DUCK = [
  "..........................",
  "...#.#.#.#.........######.",
  "..##########......########",
  ".#################.#.######",
  "##########################",
  "##########################",
  "#####################.....",
  ".###################.##...",
  "..#################.#.....",
  "...###...###..............",
  "...##.....##..............",
  "...###....###.............",
];
const DUCK_LEGS_B = [
  "...###...###..............",
  "...##.....###.............",
  "...###.....................",
];

const FLY_A = [
  ".....##..........",
  "....####.........",
  "....#####........",
  ".##..####........",
  "#####################",
  ".#################.#.",
  "..##.............",
];
const FLY_B = [
  ".##..............",
  "#####################",
  ".#################.#.",
  "....#####........",
  "....####.........",
  ".....##..........",
  ".................",
];
const CLOUD = [
  "..........######.......",
  "......####......##.....",
  "..####............###..",
  ".#...................#.",
  "#######################",
];
const FONT: Record<string, string[]> = {
  "0": ["###", "#.#", "#.#", "#.#", "###"],
  "1": [".#.", "##.", ".#.", ".#.", "###"],
  "2": ["###", "..#", "###", "#..", "###"],
  "3": ["###", "..#", ".##", "..#", "###"],
  "4": ["#.#", "#.#", "###", "..#", "..#"],
  "5": ["###", "#..", "###", "..#", "###"],
  "6": ["###", "#..", "###", "#.#", "###"],
  "7": ["###", "..#", ".#.", ".#.", ".#."],
  "8": ["###", "#.#", "###", "#.#", "###"],
  "9": ["###", "#.#", "###", "..#", "###"],
  H: ["#.#", "#.#", "###", "#.#", "#.#"],
  I: ["###", ".#.", ".#.", ".#.", "###"],
  " ": ["...", "...", "...", "...", "..."],
};

/** World units per pixel of the classic art. */
const P = 2.5;
/** The classic ink colour of the last frame (it flips at night), for the tags drawn afterwards. */
let classicFg = "#535353";

/** Fill a bitmap (rows of "#") with its bottom-left corner at device (x, y), `s` device px per pixel. */
function blit(
  ctx: CanvasRenderingContext2D,
  rows: string[],
  x: number,
  y: number,
  s: number,
  flipX = false,
) {
  const top = y - rows.length * s;
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    let c = 0;
    while (c < row.length) {
      if (row[c] !== "#") {
        c++;
        continue;
      }
      let e = c;
      while (e < row.length && row[e] === "#") e++;
      const cx = flipX ? row.length - e : c;
      ctx.fillRect(x + cx * s, top + r * s, (e - c) * s, s);
      c = e;
    }
  }
}

function classicDino(
  ctx: CanvasRenderingContext2D,
  f: Frame,
  wx: number,
  wy: number,
  pose: "run" | "duck" | "air" | "crash",
  frame: number,
  fg: string,
  ghost = false,
) {
  const px = f.px;
  const s = Math.max(1, Math.round(P * px));
  const x = Math.round(wx * px);
  const y = Math.round(wy * px);
  ctx.fillStyle = fg;
  if (pose === "duck") {
    blit(
      ctx,
      frame % 2 ? [...DINO_DUCK.slice(0, 9), ...DUCK_LEGS_B] : DINO_DUCK,
      x,
      y,
      s,
    );
    return;
  }
  const legs = pose === "run" ? DINO_LEGS[1 + (frame % 2)] : DINO_LEGS[0];
  blit(ctx, [...DINO_BODY, ...legs], x, y, s);
  if (pose === "crash" && !ghost) {
    // the eye turns into a big round "o"
    const top = y - (DINO_BODY.length + 3) * s;
    ctx.fillRect(x + 11 * s, top + (DINO_CRASH_EYE - 1) * s, 3 * s, 3 * s);
    ctx.clearRect(x + 12 * s, top + DINO_CRASH_EYE * s, s, s);
  }
}

/** A classic reed: a stem with a cattail head, as pixels. */
function classicReed(
  ctx: CanvasRenderingContext2D,
  o: Obstacle,
  px: number,
  s: number,
) {
  const n = o.v;
  for (let i = 0; i < n; i++) {
    const cxW =
      o.x + (n === 1 ? o.w / 2 : 7 + (i * (o.w - 14)) / Math.max(1, n - 1));
    const h = o.h - (i % 2) * 5;
    const rows = Math.round(h / P);
    const bx = Math.round(cxW * px) - Math.floor(1.5 * s);
    const by = Math.round(GROUND_Y * px);
    // stem 1 px wide, head 3 px wide and 6 tall, a leaf on one side
    for (let r = 0; r < rows; r++) {
      const fromTop = r;
      const yy = by - (rows - r) * s;
      if (fromTop >= 1 && fromTop < 7) ctx.fillRect(bx, yy, 3 * s, s);
      else ctx.fillRect(bx + s, yy, s, s);
      if (fromTop === 0) ctx.fillRect(bx + s, yy, s, s);
      const leaf = rows - r;
      if (leaf > 2 && leaf < 8 && (i + leaf) % 1 === 0) {
        const off = Math.floor((leaf - 2) / 2);
        ctx.fillRect(bx - off * s, yy, s, s);
      }
    }
  }
}

function classicRock(
  ctx: CanvasRenderingContext2D,
  o: Obstacle,
  px: number,
  s: number,
) {
  const cols = Math.round(o.w / P);
  const rows = Math.round(o.h / P);
  const x0 = Math.round(o.x * px);
  const y0 = Math.round(GROUND_Y * px);
  for (let r = 0; r < rows; r++) {
    // a rounded dome: narrower towards the top
    const t = (rows - r) / rows;
    const inset = Math.round(
      (cols / 2) * (1 - Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)))) * 0.9,
    );
    const yy = y0 - (rows - r) * s;
    ctx.fillRect(x0 + inset * s, yy, (cols - inset * 2) * s, s);
  }
  // two speckles
  ctx.clearRect(
    x0 + Math.round(cols * 0.35) * s,
    y0 - Math.round(rows * 0.6) * s,
    s,
    s,
  );
  ctx.clearRect(
    x0 + Math.round(cols * 0.65) * s,
    y0 - Math.round(rows * 0.35) * s,
    s,
    s,
  );
}

function classicLog(
  ctx: CanvasRenderingContext2D,
  o: Obstacle,
  px: number,
  s: number,
  bg: string,
) {
  const cols = Math.round(o.w / P);
  const rows = Math.round(o.h / P);
  const x0 = Math.round(o.x * px);
  const y0 = Math.round(GROUND_Y * px);
  for (let r = 0; r < rows; r++) {
    const edge = r === 0 || r === rows - 1 ? 1 : 0;
    ctx.fillRect(x0 + edge * s, y0 - (rows - r) * s, (cols - edge * 2) * s, s);
  }
  // the cut end: a ring, and bark marks
  ctx.fillStyle = bg;
  const ex = x0 + (cols - 4) * s;
  for (let r = 2; r < rows - 2; r++) {
    if (r === 2 || r === rows - 3)
      ctx.fillRect(ex + s, y0 - (rows - r) * s, s, s);
    else {
      ctx.fillRect(ex, y0 - (rows - r) * s, s, s);
      ctx.fillRect(ex + 2 * s, y0 - (rows - r) * s, s, s);
    }
  }
  for (let c = 3; c < cols - 7; c += 5)
    ctx.fillRect(x0 + c * s, y0 - (rows - 2) * s, 2 * s, s);
}

function classicText(
  ctx: CanvasRenderingContext2D,
  text: string,
  rightX: number,
  topY: number,
  s: number,
) {
  let x = rightX - text.length * 4 * s;
  for (const ch of text) {
    const g = FONT[ch];
    if (g) blit(ctx, g, x, topY + 5 * s, s);
    x += 4 * s;
  }
}

function drawClassic(ctx: CanvasRenderingContext2D, f: Frame) {
  const st = f.st;
  const px = f.px;
  const s = Math.max(1, Math.round(P * px));
  const night = nightOf(st);
  // like the old offline games: the colours flip at night (in a few steps, not a smooth fade)
  const t = Math.round(night * 4) / 4;
  const bg = mix("#f7f7f7", "#202124", t);
  const fg = mix("#535353", "#d6d6d6", t);
  const W = Math.round(VIEW_W * px);
  const H = Math.round(VIEW_H * px);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = fg;
  // moon and stars at night
  if (t > 0) {
    ctx.globalAlpha = t;
    const mx = Math.round(440 * px);
    const my = Math.round(40 * px);
    blit(
      ctx,
      ["..###.", ".####.", "####..", "####..", ".####.", "..###."],
      mx,
      my + 6 * s,
      s,
    );
    for (let i = 0; i < 6; i++) {
      const sx = Math.round(
        ((((STARS[i].x - st.run * 0.02) % VIEW_W) + VIEW_W) % VIEW_W) * px,
      );
      ctx.fillRect(sx, Math.round(STARS[i].y * 0.6 * px), s, s);
    }
    ctx.globalAlpha = 1;
  }
  // clouds
  ctx.globalAlpha = 0.6;
  const co = st.run * 0.1;
  for (let k = Math.floor(co / 260) - 1; k < Math.floor(co / 260) + 4; k++) {
    const x = Math.round((k * 260 - co + hash(k) * 120) * px);
    const y = Math.round((50 + hash(k + 9) * 80) * px);
    blit(ctx, CLOUD, x, y, Math.max(1, Math.round(s * 0.8)));
  }
  ctx.globalAlpha = 1;
  // the ground: a line with little bumps and specks that scroll past
  const gy = Math.round(GROUND_Y * px);
  ctx.fillRect(
    0,
    gy - Math.round(s * 0.4),
    W,
    Math.max(1, Math.round(s * 0.5)),
  );
  const go = st.run;
  for (let k = Math.floor(go / 18) - 1; k < Math.floor(go / 18) + 34; k++) {
    const x = Math.round((k * 18 - go) * px);
    const r = hash(k + 3);
    if (r < 0.12) ctx.fillRect(x, gy - Math.round(s * 1.2), s * 2, s);
    if (r > 0.3)
      ctx.fillRect(
        x + Math.round(hash(k) * 10 * px),
        gy + Math.round((4 + hash(k + 1) * 14) * px),
        s * (r > 0.8 ? 2 : 1),
        Math.max(1, Math.round(s * 0.6)),
      );
  }
  // berries: small pixel diamonds
  for (const b of st.food) {
    if (b.got) continue;
    blit(
      ctx,
      [".#.", "###", ".#."],
      Math.round((b.x - 4) * px),
      Math.round((GROUND_Y - b.y + 4) * px),
      s,
    );
  }
  // obstacles
  for (const o of st.obs) {
    if (o.x > VIEW_W + 10) continue;
    ctx.globalAlpha = o.hit ? 0.35 : 1;
    ctx.fillStyle = fg;
    if (o.kind === "reed") classicReed(ctx, o, px, s);
    else if (o.kind === "rock") classicRock(ctx, o, px, s);
    else if (o.kind === "log") classicLog(ctx, o, px, s, bg);
    else {
      const fr = f.reduced ? 0 : Math.floor(f.now / 160 + o.id) % 2;
      blit(
        ctx,
        fr ? FLY_B : FLY_A,
        Math.round(o.x * px),
        Math.round((GROUND_Y - o.y) * px),
        s,
        false,
      );
    }
  }
  ctx.globalAlpha = 1;
  // the ghost and the dino
  classicFg = fg;
  drawGhost(ctx, f, true, fg, "body");
  const blink = st.safe > 0 && Math.floor(st.safe / 6) % 2 === 0;
  if (!blink) {
    const frame = Math.floor(st.run / 34);
    classicDino(
      ctx,
      f,
      DINO_X,
      GROUND_Y - st.h,
      poseOf(st, f.crashed),
      frame,
      fg,
    );
  }
  // score line: HI best, then the score, in our pixel font
  const fs = Math.max(1, Math.round(1.8 * px));
  const pad = (n: number) =>
    String(Math.min(99999, Math.max(0, n))).padStart(5, "0");
  ctx.fillStyle = fg;
  classicText(
    ctx,
    `HI ${pad(f.best)}  ${pad(f.score)}`,
    W - Math.round(14 * px),
    Math.round(14 * px),
    fs,
  );
}

/* ---------------- one frame ---------------- */

export function drawFrame(ctx: CanvasRenderingContext2D, f: Frame) {
  const px = f.px;
  const sx = f.shake && !f.reduced ? (Math.random() - 0.5) * f.shake * 0.5 : 0;
  const sy = f.shake && !f.reduced ? (Math.random() - 0.5) * f.shake * 0.5 : 0;
  if (f.look === "classic") {
    ctx.setTransform(1, 0, 0, 1, Math.round(sx * px), Math.round(sy * px));
    drawClassic(ctx, f);
    // the teach marker and labels are drawn in world units on top
    ctx.setTransform(px, 0, 0, px, sx * px, sy * px);
    drawGhost(ctx, f, true, classicFg, "label");
    drawTip(ctx, f, true);
  } else {
    ctx.setTransform(px, 0, 0, px, sx * px, sy * px);
    drawLake(ctx, f);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
