/**
 * Whack-a-Mole drawing ("County Fair"): a fairground stall at night (striped awning, bulbs,
 * green felt counter), the holes, moles, golden moles, the sleeping baby mole, the mallet and the sparkles. Everything is in a 1000 × 1000 world,
 * scaled to the canvas (`px` canvas pixels per world unit).
 */
import {
  RISE_MS,
  SINK_MS,
  type Kind,
  type Level,
  type State,
} from "./engine";
import type { Tip } from "./teach";

export const WORLD = 1000;
export type Hole = { x: number; y: number; s: number };

/** Where the holes are: 2 rows of 3 on Easy, 3 × 3 otherwise (back rows a little smaller). */
export function layout(level: Level): Hole[] {
  const rows =
    level === "easy"
      ? [
          { y: 520, s: 1.0, xs: [190, 500, 810] },
          { y: 790, s: 1.06, xs: [180, 500, 820] },
        ]
      : [
          { y: 430, s: 0.86, xs: [215, 500, 785] },
          { y: 635, s: 0.93, xs: [200, 500, 800] },
          { y: 850, s: 1.0, xs: [185, 500, 815] },
        ];
  return rows.flatMap((r) => r.xs.map((x) => ({ x, y: r.y, s: r.s })));
}

/** The hole a tap at world (x, y) is aimed at (the mole's body counts, not just the hole), or -1. */
export function holeAt(level: Level, x: number, y: number): number {
  let best = -1;
  let bd = 1.9;
  layout(level).forEach((h, i) => {
    const dx = (x - h.x) / (165 * h.s);
    const dy = (y - (h.y - 70 * h.s)) / (135 * h.s);
    const d = dx * dx + dy * dy;
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  return best;
}

/** Where the mallet lands for a key press: on the mole's head. */
export const strikePoint = (h: Hole) => ({ x: h.x, y: h.y - 120 * h.s });

/* ---------- sparkles ---------- */

export type Bit = {
  kind: "star" | "dust" | "text" | "spark" | "pow" | "ring";
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  rot?: number;
  vr?: number;
  text?: string;
};

const STAR_COLORS = ["#FFE36B", "#FFFFFF", "#FFC93C", "#FF8A7A"];
const GOLD_COLORS = ["#FFE36B", "#FFF6C8", "#FFB800", "#FFFFFF"];

/** Stars flying out of a bonk (more for golden moles). */
export function hitBits(
  x: number,
  y: number,
  kind: Kind,
  reduced: boolean,
): Bit[] {
  const out: Bit[] = [];
  const turtle = kind === "turtle";
  out.push({
    kind: "pow",
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 9,
    size: turtle ? 90 : 120,
    color: turtle ? "#FFB3A0" : "#FFF3B0",
  });
  out.push({
    kind: "ring",
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 16,
    size: 40,
    color: turtle ? "#FF8A57" : "#FFFFFF",
  });
  if (turtle) return out;
  const n = reduced ? 4 : kind === "gold" ? 16 : 9;
  const pal = kind === "gold" ? GOLD_COLORS : STAR_COLORS;
  for (let k = 0; k < n; k++) {
    const a =
      -Math.PI / 2 +
      (k / n - 0.5) * Math.PI * 1.7 +
      (Math.random() - 0.5) * 0.4;
    const v = 9 + Math.random() * 9;
    out.push({
      kind: k % 3 === 2 ? "spark" : "star",
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 4,
      life: 0,
      max: 26 + Math.random() * 14,
      size: 14 + Math.random() * 14,
      color: pal[k % pal.length],
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
    });
  }
  return out;
}

/** A puff of dirt when the mallet hits an empty hole. */
export function dustBits(x: number, y: number, reduced: boolean): Bit[] {
  const out: Bit[] = [];
  const n = reduced ? 3 : 7;
  for (let k = 0; k < n; k++) {
    const a = Math.PI + (k / (n - 1)) * Math.PI;
    out.push({
      kind: "dust",
      x: x + Math.cos(a) * 20,
      y: y + 10,
      vx: Math.cos(a) * (3 + Math.random() * 3),
      vy: Math.sin(a) * 2.5,
      life: 0,
      max: 20 + Math.random() * 10,
      size: 14 + Math.random() * 12,
      color: "#C99A6B",
    });
  }
  return out;
}

export const textBit = (
  x: number,
  y: number,
  text: string,
  color: string,
  size = 54,
  max = 48,
): Bit => ({
  kind: "text",
  x,
  y,
  vx: 0,
  vy: -2.2,
  life: 0,
  max,
  size,
  color,
  text,
});

/** Move the sparkles on by `k` ticks (60 a second). */
export function stepBits(bits: Bit[], k: number): Bit[] {
  const out: Bit[] = [];
  for (const b of bits) {
    b.life += k;
    if (b.life >= b.max) continue;
    b.x += b.vx * k;
    b.y += b.vy * k;
    if (b.kind === "star" || b.kind === "spark") {
      b.vy += 0.7 * k;
      b.vx *= 0.98;
      b.rot = (b.rot ?? 0) + (b.vr ?? 0) * k;
    } else if (b.kind === "dust") {
      b.vx *= 0.9;
      b.vy *= 0.9;
    } else if (b.kind === "text") b.vy *= 0.94;
    out.push(b);
  }
  return out;
}

/* ---------- small shapes ---------- */

function starPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot = 0,
  inner = 0.45,
  points = 5,
) {
  ctx.beginPath();
  for (let k = 0; k < points * 2; k++) {
    const a = rot - Math.PI / 2 + (k * Math.PI) / points;
    const rr = k % 2 ? r * inner : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

function ellipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

const easeOutBack = (x: number) => {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/* ---------- backgrounds (drawn once per size and cached) ---------- */

const bgCache = new Map<string, HTMLCanvasElement>();

function rngFrom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** The stall: night sky over the fair, a striped awning with bulbs, striped posts, the green felt counter. */
/** The stall from world x0 to x1 (the board is 0…WORLD; a wide frame runs the awning, sky and felt past it on both sides). */
function drawFairBg(ctx: CanvasRenderingContext2D, level: Level, x0 = 0, x1 = WORLD) {
  const rand = rngFrom(7);
  // night sky
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#1d1a3a");
  sky.addColorStop(1, "#3a2a5a");
  ctx.fillStyle = sky;
  ctx.fillRect(x0, 0, x1 - x0, 300);
  for (let k = 0; k < 40 * Math.ceil((x1 - x0) / WORLD); k++)
    ellipse(ctx, x0 + rand() * (x1 - x0), rand() * 120, 2 + rand() * 2, 2 + rand() * 2, `rgba(255,248,220,${0.3 + rand() * 0.6})`);
  // a big wheel turning far behind, lit
  ctx.save();
  ctx.translate(800, 170);
  ctx.strokeStyle = "rgba(255,226,122,0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 120, 0, Math.PI * 2);
  ctx.stroke();
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 120, Math.sin(a) * 120);
    ctx.stroke();
    ellipse(ctx, Math.cos(a) * 120, Math.sin(a) * 120, 6, 6, k % 2 ? "#ff8a7a" : "#ffe27a");
  }
  ctx.restore();
  // tent tops
  for (const [x, w, c] of [[120, 180, "#5a2a5a"], [360, 140, "#3a2a6a"], [560, 160, "#5a2a4a"]] as const) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, 300);
    ctx.lineTo(x, 170);
    ctx.lineTo(x + w / 2, 300);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, x, 168, 6, 6, "#ffe27a");
  }
  // the awning: cream with red stripes, scalloped edge, a row of bulbs
  const top = 0;
  const h = 150;
  ctx.fillStyle = "#fff4e0";
  ctx.fillRect(x0, top, x1 - x0, h);
  for (let x = Math.floor(x0 / 100) * 100; x < x1; x += 100) {
    ctx.fillStyle = "#b8282f";
    ctx.fillRect(x, top, 50, h);
  }
  for (let i = Math.floor(x0 / 50) - 1; i <= Math.ceil(x1 / 50); i++) {
    ctx.fillStyle = ((i % 2) + 2) % 2 ? "#fff4e0" : "#b8282f";
    ctx.beginPath();
    ctx.arc(i * 50 + 25, top + h, 25, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(x0, top + h - 8, x1 - x0, 8);
  for (let i = Math.floor(x0 / 50) - 1; i < Math.ceil(x1 / 50); i++) {
    const x = i * 50 + 25;
    ellipse(ctx, x, top + 26, 16, 16, "rgba(255,226,122,0.25)");
    ellipse(ctx, x, top + 26, 8, 8, "#ffe27a");
  }
  // striped posts at the sides
  for (const x of [x0 + 22, x1 - 22]) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 18, h, 36, WORLD - h);
    ctx.clip();
    ctx.fillStyle = "#fff4e0";
    ctx.fillRect(x - 18, h, 36, WORLD - h);
    ctx.fillStyle = "#b8282f";
    for (let y = h - 40; y < WORLD; y += 60) {
      ctx.beginPath();
      ctx.moveTo(x - 18, y);
      ctx.lineTo(x + 18, y - 30);
      ctx.lineTo(x + 18, y);
      ctx.lineTo(x - 18, y + 30);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  // the counter: green felt with a fine weave, darker at the back
  const felt = ctx.createLinearGradient(0, 290, 0, WORLD);
  felt.addColorStop(0, "#245f3a");
  felt.addColorStop(1, "#2f7a4a");
  ctx.fillStyle = felt;
  ctx.fillRect(x0 + 40, 290, x1 - x0 - 80, WORLD - 290);
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  for (let y = 296; y < WORLD; y += 8)
    for (let x = x0 + 44 + ((y / 8) % 2) * 4; x < x1 - 40; x += 8) ctx.fillRect(x, y, 2, 2);
  // brass trim at the back edge of the counter
  ctx.fillStyle = "#c99a3e";
  ctx.fillRect(x0 + 40, 286, x1 - x0 - 80, 8);
  ctx.fillStyle = "#ffe27a";
  ctx.fillRect(x0 + 40, 286, x1 - x0 - 80, 2);
  // a soft light from above, warm in the middle
  const glow = ctx.createRadialGradient(WORLD / 2, 420, 60, WORLD / 2, 520, 620);
  glow.addColorStop(0, "rgba(255,226,140,0.14)");
  glow.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = glow;
  ctx.fillRect(x0 + 40, 290, x1 - x0 - 80, WORLD - 290);
  // tickets and a few stars painted on the felt, kept away from the holes
  const holes = layout(level);
  const clear = (x: number, y: number) =>
    holes.every((hh) => Math.abs(x - hh.x) > 170 * hh.s || Math.abs(y - hh.y + 40) > 130 * hh.s);
  for (let k = 0; k < 24 * Math.ceil((x1 - x0) / WORLD); k++) {
    const x = x0 + 80 + rand() * (x1 - x0 - 160);
    const y = 320 + rand() * 650;
    if (!clear(x, y)) continue;
    ctx.fillStyle = "rgba(255,226,122,0.22)";
    starPath(ctx, x, y, 10 + rand() * 6, rand() * 6);
    ctx.fill();
  }
}

/** The whole canvas (cw × ch pixels): the square board is `size` pixels tall, centred, the stall running out to both sides. */
function background(level: Level, size: number, cw: number, ch: number): HTMLCanvasElement {
  const key = `${level}|${size}|${cw}|${ch}`;
  let c = bgCache.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext("2d")!;
  const ox = (cw - size) / 2;
  ctx.translate(ox, 0);
  ctx.scale(size / WORLD, size / WORLD);
  const extra = (ox / size) * WORLD;
  drawFairBg(ctx, level, -extra, WORLD + extra);
  // the hole openings (behind the moles)
  for (const h of layout(level)) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.scale(h.s, h.s);
    ellipse(ctx, 0, 30, 150, 46, "rgba(0,20,8,0.3)");
    ellipse(ctx, 0, 6, 146, 62, "#b8862e");
    ellipse(ctx, 0, -2, 140, 56, "#f5d89a");
    const g = ctx.createRadialGradient(0, -10, 10, 0, 0, 120);
    g.addColorStop(0, "#160a08");
    g.addColorStop(1, "#3a1a12");
    ellipse(ctx, 0, 0, 116, 42, g as unknown as string);
    ctx.restore();
  }
  if (bgCache.size > 12) bgCache.clear();
  bgCache.set(key, c);
  return c;
}

/* ---------- the creatures ---------- */

type Pal = {
  body: string;
  shade: string;
  face: string;
  nose: string;
  paw: string;
};
const PAL: Record<"mole" | "gold", Pal> = {
  mole: {
    body: "#8E5B3B",
    shade: "#6B402A",
    face: "#F3CDA4",
    nose: "#FF7AA8",
    paw: "#F7A9A0",
  },
  gold: {
    body: "#FFC52E",
    shade: "#E39A12",
    face: "#FFF1BA",
    nose: "#FF7AA8",
    paw: "#FFE08A",
  },
};

/** A mole standing in its hole, origin at the hole centre, full height ~180. */
function drawMole(
  ctx: CanvasRenderingContext2D,
  kind: "mole" | "gold",
  dizzy: boolean,
  now: number,
  blink: boolean,
) {
  const c = PAL[kind];
  // body
  ctx.beginPath();
  ctx.moveTo(-66, 40);
  ctx.lineTo(-66, -96);
  ctx.bezierCurveTo(-66, -190, 66, -190, 66, -96);
  ctx.lineTo(66, 40);
  ctx.closePath();
  ctx.fillStyle = c.body;
  ctx.fill();
  // shade on the right side
  ctx.save();
  ctx.clip();
  ellipse(ctx, 70, -40, 34, 160, c.shade);
  ellipse(ctx, -34, -128, 16, 24, "rgba(255,255,255,0.22)");
  ctx.restore();
  // tuft
  ctx.strokeStyle = c.shade;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-8, -164);
  ctx.lineTo(-14, -180);
  ctx.moveTo(2, -166);
  ctx.lineTo(4, -184);
  ctx.moveTo(12, -163);
  ctx.lineTo(20, -176);
  ctx.stroke();
  // face patch
  ellipse(ctx, 0, -72, 44, 38, c.face);
  // cheeks
  ellipse(ctx, -44, -84, 12, 8, "rgba(255,120,150,0.45)");
  ellipse(ctx, 44, -84, 12, 8, "rgba(255,120,150,0.45)");
  // eyes
  if (dizzy) {
    ctx.strokeStyle = "#1b1b1b";
    ctx.lineWidth = 6;
    for (const ex of [-24, 24]) {
      ctx.beginPath();
      ctx.moveTo(ex - 9, -122);
      ctx.lineTo(ex + 9, -104);
      ctx.moveTo(ex + 9, -122);
      ctx.lineTo(ex - 9, -104);
      ctx.stroke();
    }
  } else if (blink) {
    ctx.strokeStyle = "#1b1b1b";
    ctx.lineWidth = 5;
    for (const ex of [-24, 24]) {
      ctx.beginPath();
      ctx.moveTo(ex - 10, -112);
      ctx.quadraticCurveTo(ex, -106, ex + 10, -112);
      ctx.stroke();
    }
  } else for (const ex of [-24, 24]) {
    ellipse(ctx, ex, -113, 11, 13, "#1b1b1b");
    ellipse(ctx, ex + 4, -118, 4, 4.5, "#ffffff");
  }
  // nose and teeth
  ellipse(ctx, 0, -90, 16, 11, c.nose);
  ellipse(ctx, -4, -93, 5, 3, "rgba(255,255,255,0.6)");
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(-11, -76, 10, 14, 3);
  ctx.roundRect(1, -76, 10, 14, 3);
  ctx.fill();
  ctx.strokeStyle = c.shade;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-18, -78);
  ctx.quadraticCurveTo(0, -70, 18, -78);
  ctx.stroke();
  // a little crown on the golden mole
  if (kind === "gold") {
    ctx.fillStyle = "#FFF3B0";
    ctx.strokeStyle = "#C98600";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-30, -158);
    ctx.lineTo(-34, -194);
    ctx.lineTo(-16, -176);
    ctx.lineTo(0, -202);
    ctx.lineTo(16, -176);
    ctx.lineTo(34, -194);
    ctx.lineTo(30, -158);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // twinkles
    const tw = (now / 300) % (Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    starPath(ctx, -78, -140, 14 + Math.sin(tw) * 5, tw, 0.35, 4);
    ctx.fill();
    starPath(ctx, 82, -96, 10 + Math.cos(tw) * 4, -tw, 0.35, 4);
    ctx.fill();
  }
}

/** The sleeping baby mole: smaller and paler, eyes shut, a blue nightcap and Zzz. Leave it be! */
function drawBaby(
  ctx: CanvasRenderingContext2D,
  startled: boolean,
  now: number,
) {
  const body = "#A07A5C";
  const shade = "#866249";
  ctx.save();
  ctx.translate(0, 20);
  ctx.scale(0.86, 0.86);
  ctx.beginPath();
  ctx.moveTo(-66, 40);
  ctx.lineTo(-66, -96);
  ctx.bezierCurveTo(-66, -190, 66, -190, 66, -96);
  ctx.lineTo(66, 40);
  ctx.closePath();
  ctx.fillStyle = body;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ellipse(ctx, 70, -40, 34, 160, shade);
  ellipse(ctx, -34, -128, 16, 24, "rgba(255,255,255,0.22)");
  ctx.restore();
  ellipse(ctx, 0, -72, 44, 38, "#F7D6BE");
  ellipse(ctx, -44, -84, 13, 9, "rgba(255,120,150,0.55)");
  ellipse(ctx, 44, -84, 13, 9, "rgba(255,120,150,0.55)");
  if (startled) {
    for (const ex of [-24, 24]) {
      ellipse(ctx, ex, -113, 12, 14, "#ffffff");
      ellipse(ctx, ex, -112, 6, 7, "#1b1b1b");
    }
    ellipse(ctx, 0, -66, 9, 11, "#7a2a2a");
  } else {
    ctx.strokeStyle = "#3a2418";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (const ex of [-24, 24]) {
      ctx.beginPath();
      ctx.moveTo(ex - 11, -114);
      ctx.quadraticCurveTo(ex, -106, ex + 11, -114);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-8, -70);
    ctx.quadraticCurveTo(0, -64, 8, -70);
    ctx.stroke();
  }
  ellipse(ctx, 0, -90, 14, 10, "#E96D8A");
  // nightcap
  ctx.fillStyle = "#6AA9E8";
  ctx.beginPath();
  ctx.moveTo(-60, -140);
  ctx.quadraticCurveTo(-10, -222, 76, -186);
  ctx.quadraticCurveTo(46, -168, 56, -136);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(-66, -150, 128, 18, 9);
  ctx.fill();
  ellipse(ctx, 80, -186, 13, 13, "#ffffff");
  ctx.restore();
  if (!startled) {
    const z = (now / 900) % 1;
    ctx.fillStyle = "#EAF6FF";
    ctx.strokeStyle = "#2a3a6a";
    ctx.lineWidth = 5;
    ctx.font = `900 ${Math.round(30 + z * 12)}px system-ui, sans-serif`;
    ctx.globalAlpha = 1 - z;
    ctx.strokeText("z", 74 + z * 30, -150 - z * 50);
    ctx.fillText("z", 74 + z * 30, -150 - z * 50);
    ctx.globalAlpha = 1;
  }
}

/** Little stars circling a bonked head. */
function dizzyStars(ctx: CanvasRenderingContext2D, y: number, now: number) {
  for (let k = 0; k < 3; k++) {
    const a = now / 160 + (k * Math.PI * 2) / 3;
    ctx.fillStyle = "#FFE36B";
    starPath(ctx, Math.cos(a) * 60, y + Math.sin(a) * 16, 13, a);
    ctx.fill();
  }
}

/** The front lip of a hole, drawn over the bottom of whatever is in it. */
function holeLip(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.ellipse(0, -2, 140, 56, 0, 0, Math.PI);
  ctx.ellipse(0, 0, 116, 42, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = "#f5d89a";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 6, 146, 62, 0, 0, Math.PI);
  ctx.ellipse(0, 4, 138, 54, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = "#b8862e";
  ctx.fill();
  // brass rivets on the rim
  for (const a of [0.35, 0.9, 1.57, 2.24, 2.79])
    ellipse(ctx, Math.cos(a) * 142, 2 + Math.sin(a) * 58, 5, 4, "#7a5a1a");
}

/* ---------- the mallet ---------- */

export type Mallet = { x: number; y: number; at: number } | null;
/** Swing timing (ms): down, hold, back up. */
const SWING = [55, 110, 170] as const;

function drawMallet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  squash: number,
  alpha: number,
) {
  const hx = x + 150;
  const hy = y + 110;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(hx, hy);
  ctx.rotate(angle);
  ctx.translate(-hx, -hy);
  // handle
  ctx.strokeStyle = "#C98A4A";
  ctx.lineCap = "round";
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(x + 10, y + 6);
  ctx.lineTo(hx + 10, hy + 6);
  ctx.stroke();
  ctx.strokeStyle = "#B8282F";
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.moveTo(hx - 34, hy - 22);
  ctx.lineTo(hx + 10, hy + 6);
  ctx.stroke();
  // head: a squashy cylinder seen from the side
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(110, 150) - Math.PI / 2);
  ctx.scale(1 + squash * 0.12, 1 - squash * 0.12);
  const body = "#D8333A";
  const band = "#FFF4E0";
  const end = "#F2E6CC";
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(-74, -46, 148, 92, 22);
  ctx.fill();
  ctx.fillStyle = band;
  ctx.fillRect(-56, -46, 18, 92);
  ctx.fillRect(38, -46, 18, 92);
  ellipse(ctx, -74, 0, 16, 46, end);
  ellipse(ctx, 74, 0, 16, 46, end);
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.beginPath();
  ctx.roundRect(-50, -36, 100, 14, 7);
  ctx.fill();
  ctx.restore();
}

/* ---------- one frame ---------- */

export type Frame = {
  st: State;
  /** Game time, ms since the round started. */
  gt: number;
  now: number;
  px: number;
  bits: Bit[];
  mallet: Mallet;
  /** Where the mouse is (desktop): the mallet hovers there, raised. */
  hover: { x: number; y: number } | null;
  shake: number;
  tip: Tip | null;
  /** Keyboard letters to show by each hole (desktop), or null. */
  keys: string[] | null;
  reduced: boolean;
};

export function drawFrame(ctx: CanvasRenderingContext2D, f: Frame) {
  const { st, gt, now, px } = f;
  const size = Math.round(WORLD * px);
  const cw = ctx.canvas.width;
  const ch = ctx.canvas.height;
  const ox = Math.round((cw - size) / 2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sx = f.shake && !f.reduced ? (Math.random() - 0.5) * f.shake * px : 0;
  const sy = f.shake && !f.reduced ? (Math.random() - 0.5) * f.shake * px : 0;
  ctx.drawImage(background(st.level, size, cw, ch), sx, sy);
  ctx.setTransform(px, 0, 0, px, ox + sx, sy);

  const holes = layout(st.level);

  // Teach me: rings round the hole to tap and the sleeping baby to leave alone (under the creatures)
  const tip = f.tip;
  const pulse = 0.5 + 0.5 * Math.sin(now / 160);
  if (tip) {
    for (const w of tip.warn) {
      const h = holes[w];
      if (!h) continue;
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.scale(h.s, h.s);
      ctx.strokeStyle = "#FF8A57";
      ctx.lineWidth = 9;
      ctx.setLineDash([18, 12]);
      ctx.beginPath();
      ctx.ellipse(0, -40, 160, 150, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (tip.hole !== null && holes[tip.hole]) {
      const h = holes[tip.hole];
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.scale(h.s, h.s);
      ctx.strokeStyle = tip.kind === "gold" ? "#FFD23F" : "#FFF4E0";
      ctx.lineWidth = 10 + pulse * 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 150 + pulse * 10, 62 + pulse * 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // creatures, row by row from the back
  for (let hi = 0; hi < holes.length; hi++) {
    const h = holes[hi];
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.scale(h.s, h.s);
    for (let i = Math.max(0, st.next - 12); i < st.next; i++) {
      const p = st.pops[i];
      if (p.hole !== hi) continue;
      const hitAt = st.hitAt[i];
      const end = hitAt >= 0 ? hitAt + 330 : p.at + p.dur;
      if (gt < p.at || gt > end) continue;
      let up = easeOutBack(clamp01((gt - p.at) / RISE_MS));
      let squash = 0;
      let dizzy = false;
      if (hitAt >= 0 && gt >= hitAt) {
        const u = gt - hitAt;
        dizzy = true;
        squash = u < 120 ? Math.sin((u / 120) * Math.PI) : 0;
        if (u > 120) up = Math.min(up, 1 - clamp01((u - 120) / 210));
      } else if (gt > p.at + p.dur - SINK_MS)
        up = Math.min(up, clamp01((p.at + p.dur - gt) / SINK_MS));
      if (up <= 0.01) continue;
      ctx.save();
      // only what's above the front edge (or inside the opening) shows
      ctx.beginPath();
      ctx.rect(-200, -320, 400, 320);
      ctx.ellipse(0, 0, 116, 42, 0, 0, Math.PI);
      ctx.clip();
      ctx.translate(0, (1 - up) * 245);
      // creatures a little bigger than their drawing: easier to see and to hit
      ctx.scale(1.12, 1.12);
      if (squash) {
        ctx.translate(0, 30);
        ctx.scale(1 + squash * 0.32, 1 - squash * 0.42);
        ctx.translate(0, -30);
      }
      const blink = !dizzy && Math.floor((now + i * 977) / 120) % 28 === 0;
      if (p.kind === "turtle") drawBaby(ctx, dizzy, now);
      else drawMole(ctx, p.kind, dizzy, now, blink);
      if (dizzy && squash === 0 && p.kind !== "turtle")
        dizzyStars(ctx, -190, now);
      ctx.restore();
    }
    holeLip(ctx);
    if (f.keys && f.keys[hi]) {
      ctx.fillStyle = "rgba(122,26,16,0.6)";
      ctx.beginPath();
      ctx.roundRect(-24, 62, 48, 40, 10);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 28px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(f.keys[hi], 0, 83);
    }
    ctx.restore();
  }

  // Teach me's pointer: a gold arrow bobbing over the hole to tap
  if (tip && tip.hole !== null && holes[tip.hole]) {
    const h = holes[tip.hole];
    const bob = f.reduced ? 0 : Math.sin(now / 140) * 10;
    ctx.save();
    ctx.translate(h.x, h.y - 270 * h.s + bob);
    ctx.scale(1.3 * h.s, 1.3 * h.s);
    ctx.fillStyle = "#FFE27A";
    ctx.strokeStyle = "#7A1A10";
    ctx.lineWidth = 6;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-20, -60);
    ctx.lineTo(20, -60);
    ctx.lineTo(20, -10);
    ctx.lineTo(44, -10);
    ctx.lineTo(0, 36);
    ctx.lineTo(-44, -10);
    ctx.lineTo(-20, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // sparkles
  for (const b of f.bits) {
    const u = b.life / b.max;
    ctx.globalAlpha = b.kind === "text" ? Math.min(1, (1 - u) * 2.5) : 1 - u;
    switch (b.kind) {
      case "star":
        ctx.fillStyle = b.color;
        starPath(ctx, b.x, b.y, b.size, b.rot ?? 0);
        ctx.fill();
        break;
      case "spark":
        ellipse(ctx, b.x, b.y, b.size * 0.4, b.size * 0.4, b.color);
        break;
      case "dust":
        ellipse(
          ctx,
          b.x,
          b.y,
          b.size * (1 + u),
          b.size * (0.7 + u * 0.6),
          b.color,
        );
        break;
      case "pow":
        ctx.fillStyle = b.color;
        starPath(ctx, b.x, b.y, b.size * (0.6 + u * 0.6), 0.3, 0.55, 9);
        ctx.fill();
        break;
      case "ring":
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 8 * (1 - u);
        ctx.beginPath();
        ctx.ellipse(
          b.x,
          b.y,
          b.size + u * 110,
          (b.size + u * 110) * 0.55,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
        break;
      case "text": {
        const pop =
          u < 0.15
            ? 0.6 + (u / 0.15) * 0.5
            : 1.1 - Math.min(0.1, (u - 0.15) * 0.5);
        ctx.font = `900 ${Math.round(b.size * pop)}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 9;
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#7A1A10";
        ctx.strokeText(b.text ?? "", b.x, b.y);
        ctx.fillStyle = b.color;
        ctx.fillText(b.text ?? "", b.x, b.y);
        break;
      }
    }
  }
  ctx.globalAlpha = 1;

  // the mallet: swinging where it last struck, or hovering over the mouse
  const m = f.mallet;
  const u = m ? now - m.at : Infinity;
  if (m && u < SWING[0] + SWING[1] + SWING[2]) {
    let angle = 0;
    let squash = 0;
    let alpha = 1;
    if (u < SWING[0]) angle = -0.9 * (1 - u / SWING[0]);
    else if (u < SWING[0] + SWING[1])
      squash = Math.sin(((u - SWING[0]) / SWING[1]) * Math.PI);
    else {
      const v = (u - SWING[0] - SWING[1]) / SWING[2];
      angle = -0.55 * v;
      if (!f.hover) alpha = 1 - v;
    }
    const at = f.hover && u >= SWING[0] + SWING[1] ? f.hover : m;
    drawMallet(ctx, at.x, at.y, angle, squash, alpha);
  } else if (f.hover) drawMallet(ctx, f.hover.x, f.hover.y, -0.55, 0, 1);
}
