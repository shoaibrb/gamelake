/**
 * Whack-a-Mole drawing: the lake shore (or the Classic arcade cabinet), the holes, moles, golden
 * moles, the sleepy turtle, the mallet and the sparkles. Everything is in a 1000 × 1000 world,
 * scaled to the canvas (`px` canvas pixels per world unit).
 */
import {
  RISE_MS,
  SINK_MS,
  ROUND_MS,
  type Kind,
  type Level,
  type State,
} from "./engine";
import type { Tip } from "./teach";

export const WORLD = 1000;
export type Look = "lake" | "classic";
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

const STAR_COLORS = ["#FFE36B", "#FFFFFF", "#FFC93C", "#C8F53B"];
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

function lilyPad(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  notch: number,
) {
  for (const [dy, col] of [
    [r * 0.12, "#2F8F3A"],
    [0, "#6FC653"],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(x, y + dy);
    ctx.ellipse(
      x,
      y + dy,
      r,
      r * 0.42,
      0,
      notch + 0.3,
      notch - 0.3 + Math.PI * 2,
    );
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  }
}

function drawLakeBg(ctx: CanvasRenderingContext2D, level: Level) {
  const rand = rngFrom(7);
  // the lake behind the shore
  const water = ctx.createLinearGradient(0, 0, 0, 280);
  water.addColorStop(0, "#7FE3F5");
  water.addColorStop(1, "#22B4CE");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, WORLD, 300);
  // far shore with round trees
  ctx.fillStyle = "#3FA85A";
  ctx.beginPath();
  ctx.moveTo(0, 70);
  for (let x = 0; x <= WORLD; x += 50)
    ctx.lineTo(x, 52 + Math.sin(x * 0.013) * 14 + Math.sin(x * 0.05) * 6);
  ctx.lineTo(WORLD, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();
  for (let k = 0; k < 9; k++)
    ellipse(
      ctx,
      40 + k * 118 + rand() * 30,
      38 + rand() * 12,
      46 + rand() * 18,
      38,
      k % 2 ? "#2E8B4A" : "#35995A",
    );
  ctx.fillStyle = "#BEEFF7";
  ctx.fillRect(0, 70, WORLD, 5);
  // ripples
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let k = 0; k < 10; k++) {
    const x = 60 + rand() * 880;
    const y = 110 + rand() * 120;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 20, y - 7, x + 40, y);
    ctx.stroke();
  }
  // lily pads and a lotus
  lilyPad(ctx, 150, 170, 62, -0.5);
  lilyPad(ctx, 260, 214, 40, 2.2);
  lilyPad(ctx, 760, 150, 54, 1.0);
  lilyPad(ctx, 880, 210, 44, -2.4);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    ellipse(
      ctx,
      160 + Math.cos(a) * 14,
      160 + Math.sin(a) * 7,
      13,
      8,
      "#FF9EC2",
    );
  }
  ellipse(ctx, 160, 158, 9, 6, "#FFE36B");
  // reeds and cattails at the sides
  for (const [x0, dir] of [
    [30, 1],
    [970, -1],
  ] as const) {
    for (let k = 0; k < 5; k++) {
      const x = x0 + dir * k * 16;
      const top = 120 + rand() * 60;
      ctx.strokeStyle = k % 2 ? "#3E9A3A" : "#5DB54A";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(x, 300);
      ctx.quadraticCurveTo(x + dir * 10, (300 + top) / 2, x + dir * 4, top);
      ctx.stroke();
      if (k % 2 === 0) {
        ctx.fillStyle = "#8A5530";
        ctx.beginPath();
        ctx.roundRect(x + dir * 4 - 9, top - 4, 18, 46, 9);
        ctx.fill();
      }
    }
  }
  // the sandy edge and the meadow
  ctx.fillStyle = "#F4DFA6";
  ctx.beginPath();
  ctx.moveTo(0, 260);
  for (let x = 0; x <= WORLD; x += 40)
    ctx.lineTo(x, 252 + Math.sin(x * 0.02) * 10);
  ctx.lineTo(WORLD, WORLD);
  ctx.lineTo(0, WORLD);
  ctx.closePath();
  ctx.fill();
  const grass = ctx.createLinearGradient(0, 270, 0, WORLD);
  grass.addColorStop(0, "#9BE36A");
  grass.addColorStop(1, "#5EBE47");
  ctx.fillStyle = grass;
  ctx.beginPath();
  ctx.moveTo(0, 290);
  for (let x = 0; x <= WORLD; x += 40)
    ctx.lineTo(x, 282 + Math.sin(x * 0.017 + 1) * 12);
  ctx.lineTo(WORLD, WORLD);
  ctx.lineTo(0, WORLD);
  ctx.closePath();
  ctx.fill();
  // tufts and flowers, kept away from the holes
  const holes = layout(level);
  const clear = (x: number, y: number) =>
    holes.every(
      (h) =>
        Math.abs(x - h.x) > 170 * h.s || Math.abs(y - h.y + 40) > 120 * h.s,
    );
  for (let k = 0; k < 70; k++) {
    const x = rand() * WORLD;
    const y = 300 + rand() * 690;
    if (!clear(x, y)) continue;
    if (k % 4 === 0) {
      const col = ["#FFFFFF", "#FFE36B", "#FF9EC2"][k % 3];
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ellipse(ctx, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 7, 7, col);
      }
      ellipse(ctx, x, y, 5, 5, "#F2A33A");
    } else {
      ctx.strokeStyle = k % 2 ? "#4FAA3E" : "#78CC55";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x - 12, y - 18);
      ctx.lineTo(x - 3, y + 4);
      ctx.lineTo(x + 2, y - 24);
      ctx.lineTo(x + 6, y + 4);
      ctx.lineTo(x + 15, y - 16);
      ctx.stroke();
    }
  }
}

function drawClassicBg(ctx: CanvasRenderingContext2D) {
  // the cabinet's playfield deck, with the score panel on top (digits drawn every frame)
  const deck = ctx.createLinearGradient(0, 0, 0, WORLD);
  deck.addColorStop(0, "#E0342A");
  deck.addColorStop(1, "#A9150F");
  ctx.fillStyle = deck;
  ctx.fillRect(0, 0, WORLD, WORLD);
  // bulb-studded yellow trim
  ctx.fillStyle = "#FFD21F";
  ctx.fillRect(0, 196, WORLD, 22);
  ctx.fillRect(0, 0, 22, WORLD);
  ctx.fillRect(WORLD - 22, 0, 22, WORLD);
  ctx.fillRect(0, WORLD - 22, WORLD, 22);
  ctx.fillStyle = "#14090a";
  ctx.beginPath();
  ctx.roundRect(46, 28, WORLD - 92, 150, 18);
  ctx.fill();
  ctx.strokeStyle = "#5a5a5a";
  ctx.lineWidth = 6;
  ctx.stroke();
  // diagonal stripes on the deck
  ctx.save();
  ctx.beginPath();
  ctx.rect(22, 218, WORLD - 44, WORLD - 240);
  ctx.clip();
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 40;
  for (let x = -1000; x < WORLD; x += 110) {
    ctx.beginPath();
    ctx.moveTo(x, WORLD);
    ctx.lineTo(x + 900, 200);
    ctx.stroke();
  }
  ctx.restore();
}

function background(look: Look, level: Level, size: number): HTMLCanvasElement {
  const key = `${look}|${level}|${size}`;
  let c = bgCache.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.scale(size / WORLD, size / WORLD);
  if (look === "lake") drawLakeBg(ctx, level);
  else drawClassicBg(ctx);
  // the hole openings (behind the moles)
  for (const h of layout(level)) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.scale(h.s, h.s);
    if (look === "lake") {
      ellipse(ctx, 0, 30, 150, 46, "rgba(40,90,30,0.25)");
      ellipse(ctx, 0, 6, 146, 62, "#A2683C");
      ellipse(ctx, 0, -2, 140, 56, "#B97B48");
      const g = ctx.createRadialGradient(0, -10, 10, 0, 0, 120);
      g.addColorStop(0, "#1E1009");
      g.addColorStop(1, "#4A2C17");
      ellipse(ctx, 0, 0, 116, 42, g as unknown as string);
    } else {
      ellipse(ctx, 0, 8, 146, 60, "#7d7d84");
      ellipse(ctx, 0, 0, 142, 56, "#d9dbe0");
      ellipse(ctx, 0, 0, 120, 44, "#0a0a0a");
    }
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
const PAL: Record<"mole" | "gold" | "classic" | "classicGold", Pal> = {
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
  classic: {
    body: "#6E4122",
    shade: "#4E2C16",
    face: "#C8925F",
    nose: "#1a1a1a",
    paw: "#C8925F",
  },
  classicGold: {
    body: "#E8B10E",
    shade: "#B88400",
    face: "#FFE07A",
    nose: "#1a1a1a",
    paw: "#FFE07A",
  },
};

/** A mole standing in its hole, origin at the hole centre, full height ~180. */
function drawMole(
  ctx: CanvasRenderingContext2D,
  kind: "mole" | "gold",
  look: Look,
  dizzy: boolean,
  now: number,
  blink: boolean,
) {
  const c =
    PAL[
      look === "classic" ? (kind === "gold" ? "classicGold" : "classic") : kind
    ];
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
  if (look === "lake")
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
  if (look === "lake") {
    ellipse(ctx, -44, -84, 12, 8, "rgba(255,120,150,0.45)");
    ellipse(ctx, 44, -84, 12, 8, "rgba(255,120,150,0.45)");
  }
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
  } else if (look === "classic") {
    for (const ex of [-24, 24]) {
      ellipse(ctx, ex, -114, 16, 19, "#ffffff");
      ellipse(ctx, ex + 3, -110, 8, 10, "#111");
    }
  } else {
    for (const ex of [-24, 24]) {
      ellipse(ctx, ex, -113, 11, 13, "#1b1b1b");
      ellipse(ctx, ex + 4, -118, 4, 4.5, "#ffffff");
    }
  }
  // nose and teeth
  ellipse(ctx, 0, -90, 16, 11, c.nose);
  if (look === "lake") ellipse(ctx, -4, -93, 5, 3, "rgba(255,255,255,0.6)");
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
    ctx.fillStyle = look === "classic" ? "#ffffff" : "#FFF3B0";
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

/** The sleepy turtle: a green shell, a nightcap and a happy dozing face. */
function drawTurtle(
  ctx: CanvasRenderingContext2D,
  look: Look,
  startled: boolean,
  now: number,
) {
  const shell = look === "classic" ? "#2E9E3E" : "#4FB35C";
  const dark = look === "classic" ? "#1D6E2A" : "#2F8040";
  // shell dome
  ctx.beginPath();
  ctx.moveTo(-96, 30);
  ctx.lineTo(-96, -40);
  ctx.bezierCurveTo(-96, -150, 96, -150, 96, -40);
  ctx.lineTo(96, 30);
  ctx.closePath();
  ctx.fillStyle = shell;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = dark;
  ctx.lineWidth = 6;
  // plates
  const hex = (x: number, y: number, r: number) => {
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.85);
    }
    ctx.closePath();
    ctx.stroke();
  };
  hex(0, -84, 30);
  hex(-56, -56, 26);
  hex(56, -56, 26);
  hex(-62, 6, 26);
  hex(62, 6, 26);
  ellipse(ctx, 60, -30, 30, 120, "rgba(0,0,0,0.12)");
  ctx.restore();
  // rim
  ctx.fillStyle = "#E8D27A";
  ctx.beginPath();
  ctx.roundRect(-100, -14, 200, 22, 11);
  ctx.fill();
  // head in front
  ellipse(ctx, 0, -12, 46, 40, look === "classic" ? "#7CCB52" : "#A6E07A");
  if (startled) {
    for (const ex of [-17, 17]) {
      ellipse(ctx, ex, -20, 11, 13, "#ffffff");
      ellipse(ctx, ex, -19, 5, 6, "#1b1b1b");
    }
    ellipse(ctx, 0, 8, 8, 10, "#7a2a2a");
  } else {
    ctx.strokeStyle = "#1b1b1b";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (const ex of [-17, 17]) {
      ctx.beginPath();
      ctx.moveTo(ex - 10, -20);
      ctx.quadraticCurveTo(ex, -12, ex + 10, -20);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-9, 6);
    ctx.quadraticCurveTo(0, 12, 9, 6);
    ctx.stroke();
    ellipse(ctx, -30, -2, 9, 6, "rgba(255,120,150,0.45)");
    ellipse(ctx, 30, -2, 9, 6, "rgba(255,120,150,0.45)");
  }
  // nightcap
  ctx.fillStyle = "#5B8CFF";
  ctx.beginPath();
  ctx.moveTo(-40, -38);
  ctx.quadraticCurveTo(-6, -96, 52, -78);
  ctx.quadraticCurveTo(34, -60, 40, -36);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(-44, -46, 88, 14, 7);
  ctx.fill();
  ellipse(ctx, 54, -78, 11, 11, "#ffffff");
  // Zzz
  if (!startled) {
    const z = (now / 900) % 1;
    ctx.fillStyle = look === "classic" ? "#ffffff" : "#EAF6FF";
    ctx.strokeStyle = "#2a4a6a";
    ctx.lineWidth = 5;
    ctx.font = `900 ${Math.round(30 + z * 12)}px system-ui, sans-serif`;
    ctx.globalAlpha = 1 - z;
    ctx.strokeText("z", 70 + z * 30, -100 - z * 50);
    ctx.fillText("z", 70 + z * 30, -100 - z * 50);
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
function holeLip(ctx: CanvasRenderingContext2D, look: Look) {
  ctx.beginPath();
  if (look === "lake") {
    ctx.ellipse(0, -2, 140, 56, 0, 0, Math.PI);
    ctx.ellipse(0, 0, 116, 42, 0, Math.PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = "#B97B48";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 6, 146, 62, 0, 0, Math.PI);
    ctx.ellipse(0, 4, 138, 54, 0, Math.PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = "#A2683C";
    ctx.fill();
    // pebbles
    ellipse(ctx, -84, 38, 9, 6, "#8A5530");
    ellipse(ctx, 70, 44, 7, 5, "#8A5530");
    ellipse(ctx, 18, 52, 6, 4, "#CF9560");
  } else {
    ctx.ellipse(0, 0, 142, 56, 0, 0, Math.PI);
    ctx.ellipse(0, 0, 120, 44, 0, Math.PI, 0, true);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, 0, 56);
    g.addColorStop(0, "#f5f6f8");
    g.addColorStop(1, "#9a9ca3");
    ctx.fillStyle = g;
    ctx.fill();
  }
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
  look: Look,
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
  ctx.strokeStyle = look === "classic" ? "#C8102E" : "#E9A866";
  ctx.lineCap = "round";
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(x + 10, y + 6);
  ctx.lineTo(hx + 10, hy + 6);
  ctx.stroke();
  ctx.strokeStyle = look === "classic" ? "#1b1b1b" : "#3E9A3A";
  ctx.lineWidth = 28;
  ctx.beginPath();
  ctx.moveTo(hx - 34, hy - 22);
  ctx.lineTo(hx + 10, hy + 6);
  ctx.stroke();
  // head: a squashy cylinder seen from the side
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(110, 150) - Math.PI / 2);
  ctx.scale(1 + squash * 0.12, 1 - squash * 0.12);
  const body = look === "classic" ? "#2a2a2a" : "#FF5A5F";
  const band = look === "classic" ? "#555" : "#FFD23F";
  const end = look === "classic" ? "#3c3c3c" : "#FF8A8D";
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

/* ---------- 7-segment digits for the Classic panel ---------- */

const SEG: Record<string, [number, number][]> = {
  a: [
    [1.6, 1],
    [10.4, 1],
    [8.6, 2.9],
    [3.4, 2.9],
  ],
  b: [
    [11, 1.6],
    [11, 10.4],
    [9.1, 9.4],
    [9.1, 3.4],
  ],
  c: [
    [11, 11.6],
    [11, 20.4],
    [9.1, 18.6],
    [9.1, 12.6],
  ],
  d: [
    [3.4, 19.1],
    [8.6, 19.1],
    [10.4, 21],
    [1.6, 21],
  ],
  e: [
    [1, 11.6],
    [2.9, 12.6],
    [2.9, 18.6],
    [1, 20.4],
  ],
  f: [
    [1, 1.6],
    [2.9, 3.4],
    [2.9, 9.4],
    [1, 10.4],
  ],
  g: [
    [1.9, 11],
    [3.4, 10.05],
    [8.6, 10.05],
    [10.1, 11],
    [8.6, 11.95],
    [3.4, 11.95],
  ],
};
const LIT: Record<string, string> = {
  "0": "abcdef",
  "1": "bc",
  "2": "abged",
  "3": "abgcd",
  "4": "fgbc",
  "5": "afgcd",
  "6": "afgedc",
  "7": "abc",
  "8": "abcdefg",
  "9": "abcdfg",
};
function led(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  h: number,
  on: string,
  off: string,
) {
  const k = h / 22;
  [...text].forEach((ch, i) => {
    for (const [name, pts] of Object.entries(SEG)) {
      ctx.beginPath();
      pts.forEach(([px, py]) => ctx.lineTo(x + (i * 13 + px) * k, y + py * k));
      ctx.closePath();
      ctx.fillStyle = LIT[ch]?.includes(name) ? on : off;
      ctx.fill();
    }
  });
}

/* ---------- one frame ---------- */

export type Frame = {
  st: State;
  /** Game time, ms since the round started. */
  gt: number;
  look: Look;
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
  const { st, gt, look, now, px } = f;
  const size = Math.round(WORLD * px);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sx = f.shake && !f.reduced ? (Math.random() - 0.5) * f.shake * px : 0;
  const sy = f.shake && !f.reduced ? (Math.random() - 0.5) * f.shake * px : 0;
  ctx.drawImage(background(look, st.level, size), sx, sy);
  ctx.setTransform(px, 0, 0, px, sx, sy);

  const holes = layout(st.level);
  if (look === "classic") {
    const score = String(Math.min(99999, st.score)).padStart(5, "0");
    const secs = String(
      Math.max(0, Math.ceil((ROUND_MS - gt) / 1000)),
    ).padStart(2, "0");
    led(ctx, score, 96, 58, 92, "#ff1a0d", "#2a0503");
    led(
      ctx,
      secs,
      740,
      58,
      92,
      secs <= "10" && Math.floor(now / 250) % 2 ? "#ffd21f" : "#ff1a0d",
      "#2a0503",
    );
    // star and clock marks beside the digits
    ctx.fillStyle = "#FFD21F";
    starPath(ctx, 70, 104, 18);
    ctx.fill();
    ctx.strokeStyle = "#FFD21F";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(700, 104, 20, 0, Math.PI * 2);
    ctx.moveTo(700, 104);
    ctx.lineTo(700, 92);
    ctx.moveTo(700, 104);
    ctx.lineTo(710, 110);
    ctx.stroke();
  }

  // Teach me: rings round the hole to tap and the turtle to leave alone (under the creatures)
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
      ctx.strokeStyle = tip.kind === "gold" ? "#FFD23F" : "#C8F53B";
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
      if (p.kind === "turtle") drawTurtle(ctx, look, dizzy, now);
      else drawMole(ctx, p.kind, look, dizzy, now, blink);
      if (dizzy && squash === 0 && p.kind !== "turtle")
        dizzyStars(ctx, -190, now);
      ctx.restore();
    }
    holeLip(ctx, look);
    if (f.keys && f.keys[hi]) {
      ctx.fillStyle =
        look === "classic" ? "rgba(0,0,0,0.55)" : "rgba(10,31,43,0.45)";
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

  // Hops' pointer: a little frog face bobbing over the hole to tap
  if (tip && tip.hole !== null && holes[tip.hole]) {
    const h = holes[tip.hole];
    const bob = f.reduced ? 0 : Math.sin(now / 140) * 8;
    const x = h.x + 135 * h.s;
    const y = h.y - 250 * h.s + bob;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1.4 * h.s, 1.4 * h.s);
    ellipse(ctx, 0, -6, 54, 50, "rgba(10,31,43,0.35)");
    ellipse(ctx, 0, 0, 40, 32, "#6FC653");
    ellipse(ctx, -18, -24, 14, 14, "#6FC653");
    ellipse(ctx, 18, -24, 14, 14, "#6FC653");
    ellipse(ctx, -18, -24, 8, 8, "#ffffff");
    ellipse(ctx, 18, -24, 8, 8, "#ffffff");
    ellipse(ctx, -16, -23, 4, 4, "#14303A");
    ellipse(ctx, 16, -23, 4, 4, "#14303A");
    ctx.strokeStyle = "#14303A";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 2, 14, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // arrow down-left to the hole
    ctx.fillStyle = tip.kind === "gold" ? "#FFD23F" : "#C8F53B";
    ctx.strokeStyle = "#14303A";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-36, 30);
    ctx.lineTo(-74, 76);
    ctx.lineTo(-52, 74);
    ctx.lineTo(-46, 96);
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
        ctx.strokeStyle = look === "classic" ? "#000" : "#14303A";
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
    drawMallet(ctx, at.x, at.y, angle, squash, look, alpha);
  } else if (f.hover) drawMallet(ctx, f.hover.x, f.hover.y, -0.55, 0, look, 1);
}
