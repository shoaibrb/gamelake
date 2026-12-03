/**
 * Drawing the air hockey rink on a canvas, in world units (see engine.ts). The rink IS the frame (Shoaib approved the
 * "Air Hockey: revamp" canvas, 3 Dec 2026): the ice fills the whole canvas edge to edge, the playing area is fitted in the
 * middle with its walls drawn as a faint line, and each half has its score painted big and faint into the ice. Two rinks:
 * Neon Arcade (dark, glowing) and Arena Ice (white ice, red and blue lines), worn like the other game looks.
 * The still part is drawn once per size into an offscreen canvas; each frame adds what moves.
 */
import { H, MALLET_R, PUCK_R, TOKEN_R, W, postsOf, type Puck, type State } from "./engine";

export type RinkId = "arcade" | "arena";

const TAU = Math.PI * 2;

type Seat = { c: string };
type Theme = {
  light: boolean;
  ice: [string, string, string];
  holes: string;
  border: string;
  seat: [Seat, Seat];
  digit: { font: string; fill: number; stroke: number };
  ink: string;
  goalFx: string[];
};
/** Traced from the approved canvas "Air Hockey: revamp" (3 Dec 2026): Neon Arcade and Arena Ice. */
export const THEMES: Record<RinkId, Theme> = {
  arcade: {
    light: false,
    ice: ["#12304f", "#0b1a2e", "#050b16"],
    holes: "rgba(127,176,255,0.13)",
    border: "rgba(95,180,255,0.28)",
    seat: [{ c: "#83ee80" }, { c: "#ff5aa8" }],
    digit: { font: "Orbitron", fill: 0.1, stroke: 0.38 },
    ink: "#050b16",
    goalFx: ["#ffffff", "#bfe0ff"],
  },
  arena: {
    light: true,
    ice: ["#f4f9ff", "#dfeaf6", "#b9cde3"],
    holes: "rgba(0,0,0,0)",
    border: "rgba(0,0,0,0)",
    seat: [{ c: "#1f6fe0" }, { c: "#e0332e" }],
    digit: { font: '"Barlow Condensed"', fill: 0.16, stroke: 0.5 },
    ink: "#0e1a2e",
    goalFx: ["#ffffff", "#d7e8ff"],
  },
};
let TH: Theme = THEMES.arcade;
let rinkId: RinkId = "arcade";
/** Which rink to draw (the player's worn look). */
export function setRink(id: string) {
  rinkId = id === "arena" ? "arena" : "arcade";
  TH = THEMES[rinkId];
}
export const seatColour = (seat: 0 | 1) => TH.seat[seat].c;

export type Fx = {
  kind: "drop" | "ring" | "text";
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  text?: string;
};

/** Where the playing area sits on the canvas (backing-store pixels); `px` = canvas pixels per CSS pixel. */
export type View = { k: number; ox: number; oy: number; landscape: boolean; px: number };

/** Fit the table into a canvas of cw × ch: walls on the frame's edges (the frame keeps the table's shape); on its side when
 *  `landscape` (you on the left). */
export function fitView(cw: number, ch: number, landscape: boolean, px = 1): View {
  const ww = landscape ? H : W;
  const wh = landscape ? W : H;
  const k = Math.max(0.01, Math.min(cw / ww, ch / wh));
  return { k, ox: (cw - ww * k) / 2, oy: (ch - wh * k) / 2, landscape, px };
}

export function worldTransform(ctx: CanvasRenderingContext2D, v: View) {
  if (v.landscape) ctx.setTransform(0, v.k, -v.k, 0, v.ox + H * v.k, v.oy);
  else ctx.setTransform(v.k, 0, 0, v.k, v.ox, v.oy);
}

/** A point on the canvas (same units as the view) back to world units. */
export function toWorld(sx: number, sy: number, v: View) {
  return v.landscape ? { x: (sy - v.oy) / v.k, y: H - (sx - v.ox) / v.k } : { x: (sx - v.ox) / v.k, y: (sy - v.oy) / v.k };
}

/** CSS pixels → world units (line widths and glows are drawn at their screen size, like the canvas). */
let PXW = 1;
const px = (n: number) => n * PXW;

function glow(ctx: CanvasRenderingContext2D, col: string, blurCss: number, v: View) {
  ctx.shadowColor = col;
  ctx.shadowBlur = blurCss * v.px;
}
function noShadow(ctx: CanvasRenderingContext2D) {
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
}
const alpha = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/** Text that reads upright on screen however the table is turned. */
function uprightText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, landscape: boolean, font: string, fill: string, stroke?: string, lw = 6, base: CanvasTextBaseline = "middle", dy = 0) {
  ctx.save();
  ctx.translate(x, y);
  if (landscape) ctx.rotate(-Math.PI / 2);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = base;
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillText(text, 0, dy);
  }
  if (stroke) {
    ctx.lineJoin = "round";
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.strokeText(text, 0, dy);
  }
  ctx.restore();
}

let cache: { key: string; cv: HTMLCanvasElement } | null = null;

/** The rink without anything moving on it: ice to every edge, lines, creases, goal slots. */
function rinkLayer(v: View, pw: number, ph: number) {
  const key = `${rinkId}|${v.k.toFixed(4)}|${v.ox.toFixed(1)}|${v.oy.toFixed(1)}|${v.landscape}|${pw}|${ph}`;
  if (cache?.key === key) return cache.cv;
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  const g = ctx.createRadialGradient(pw / 2, ph / 2, 0, pw / 2, ph / 2, Math.max(pw, ph) * 0.75);
  g.addColorStop(0, TH.ice[0]);
  g.addColorStop(0.55, TH.ice[1]);
  g.addColorStop(1, TH.ice[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, pw, ph);
  if (!TH.light) {
    const step = 22 * v.px;
    ctx.fillStyle = TH.holes;
    for (let y = step / 2; y < ph; y += step)
      for (let x = step / 2; x < pw; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.1 * v.px, 0, TAU);
        ctx.fill();
      }
    ctx.strokeStyle = TH.border;
    ctx.lineWidth = 2 * v.px;
    ctx.strokeRect(3 * v.px, 3 * v.px, pw - 6 * v.px, ph - 6 * v.px);
  } else scuffs(ctx, pw, ph, v.px);
  worldTransform(ctx, v);
  if (rinkId === "arena") arenaLines(ctx, v);
  else neonLines(ctx, v);
  goalSlots(ctx, v, null);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!TH.light) {
    const sh = ctx.createLinearGradient(0, 0, pw, ph);
    sh.addColorStop(0, "rgba(255,255,255,0.07)");
    sh.addColorStop(0.4, "rgba(255,255,255,0)");
    ctx.fillStyle = sh;
    ctx.fillRect(0, 0, pw, ph);
  }
  cache = { key, cv };
  return cv;
}

/** Skate marks on Arena Ice: fixed shallow arcs (the same every time). */
function scuffs(ctx: CanvasRenderingContext2D, pw: number, ph: number, k: number) {
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 2 * k;
  for (let i = 0; i < 14; i++) {
    const x = ((i * 137) % 1280) / 1280 * pw;
    const y = ((i * 89) % 720) / 720 * ph;
    const len = (140 + i * 5) * k;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.45, y + 12 * k, x + len, y - 8 * k);
    ctx.stroke();
  }
}

/** The long axis runs along world y; lines across the rink go from x = 0 to W. */
function across(ctx: CanvasRenderingContext2D, y: number) {
  ctx.beginPath();
  ctx.moveTo(-px(40), y);
  ctx.lineTo(W + px(40), y);
  ctx.stroke();
}

function neonLines(ctx: CanvasRenderingContext2D, v: View) {
  ctx.save();
  glow(ctx, "#bfe0ff", 6, v);
  ctx.strokeStyle = "rgba(191,224,255,0.5)";
  ctx.lineWidth = px(3);
  across(ctx, H / 2);
  noShadow(ctx);
  ctx.strokeStyle = "rgba(191,224,255,0.35)";
  ctx.lineWidth = px(2.5);
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 85, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = "rgba(191,224,255,0.5)";
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, px(7), 0, TAU);
  ctx.fill();
  for (const seat of [0, 1] as const) crease(ctx, v, seat, 0.05, 0.55, 2.5, true);
  ctx.restore();
}

function crease(ctx: CanvasRenderingContext2D, v: View, seat: 0 | 1, fillA: number, strokeA: number, lw: number, neon: boolean) {
  const c = TH.seat[seat].c;
  const y = seat === 0 ? H : 0;
  ctx.save();
  ctx.beginPath();
  ctx.arc(W / 2, y, 120, seat === 0 ? Math.PI : 0, seat === 0 ? TAU : Math.PI);
  ctx.fillStyle = alpha(c, fillA);
  ctx.fill();
  if (neon) glow(ctx, c, 6, v);
  ctx.strokeStyle = alpha(c, strokeA);
  ctx.lineWidth = px(lw);
  ctx.stroke();
  ctx.restore();
}

function arenaLines(ctx: CanvasRenderingContext2D, v: View) {
  ctx.save();
  ctx.strokeStyle = "rgba(31,111,224,0.55)";
  ctx.lineWidth = px(10);
  across(ctx, H * 0.33);
  across(ctx, H * 0.67);
  ctx.strokeStyle = "#c8102e";
  ctx.setLineDash([px(26), px(10)]);
  across(ctx, H / 2);
  ctx.setLineDash([]);
  ctx.strokeStyle = "rgba(31,111,224,0.5)";
  ctx.lineWidth = px(4);
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 85, 0, TAU);
  ctx.stroke();
  for (const seat of [0, 1] as const) crease(ctx, v, seat, 0.12, 0.7, 3, false);
  ctx.restore();
}

/** The goals: glowing slots in the end walls (dark slots on Arena Ice); `lit` = the end a goal just went into. */
function goalSlots(ctx: CanvasRenderingContext2D, v: View, st: State | null, lit: 0 | 1 | null = null) {
  const posts = postsOf(st);
  for (const seat of [0, 1] as const) {
    const a = posts[seat === 0 ? 2 : 0];
    const b = posts[seat === 0 ? 3 : 1];
    const y = seat === 0 ? H : 0;
    const t = px(8);
    ctx.save();
    if (TH.light) ctx.fillStyle = "#222222";
    else {
      glow(ctx, TH.seat[seat].c, 6, v);
      ctx.fillStyle = alpha(TH.seat[seat].c, lit === seat ? 1 : 0.85);
    }
    ctx.beginPath();
    ctx.roundRect(a.x, y - t / 2, b.x - a.x, t, t / 2);
    ctx.fill();
    ctx.restore();
  }
}

/* Mallets and the puck are drawn once into small canvases and stamped each frame: their neon glows
   (shadowBlur) blurred every frame were most of a frame's raster time on Neon Arcade, and slow machines
   dropped so many frames that the mallet seemed not to follow the mouse. */
const sprites = new Map<string, HTMLCanvasElement>();
function stamp(ctx: CanvasRenderingContext2D, v: View, key: string, r: number, x: number, y: number, scale: number, paint: (c: CanvasRenderingContext2D) => void) {
  const half = r + px(34);
  const k = `${rinkId}|${key}|${v.k.toFixed(4)}|${v.px}`;
  let cv = sprites.get(k);
  if (!cv) {
    if (sprites.size > 24) sprites.clear();
    cv = document.createElement("canvas");
    const n = Math.ceil(half * 2 * v.k);
    cv.width = n;
    cv.height = n;
    const c = cv.getContext("2d")!;
    c.setTransform(v.k, 0, 0, v.k, (n / 2), (n / 2));
    paint(c);
    sprites.set(k, cv);
  }
  const s = half * scale;
  ctx.drawImage(cv, x - s, y - s, s * 2, s * 2);
}

/** A mallet: a neon ring on Neon Arcade, a plastic striker on Arena Ice. */
function mallet(ctx: CanvasRenderingContext2D, v: View, x: number, y: number, R: number, seat: 0 | 1) {
  stamp(ctx, v, `m${seat}`, MALLET_R, x, y, R / MALLET_R, (c) => malletAt(c, v, 0, 0, MALLET_R, seat));
}
function malletAt(ctx: CanvasRenderingContext2D, v: View, x: number, y: number, R: number, seat: 0 | 1) {
  const c = TH.seat[seat].c;
  ctx.save();
  glow(ctx, "rgba(0,0,0,0.6)", 6, v);
  ctx.fillStyle = TH.light ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.ellipse(x + px(TH.light ? 5 : 4), y + px(TH.light ? 9 : 8), R, R * 0.8, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
  if (TH.light) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, R, 0, TAU);
    ctx.fill();
    ctx.fillStyle = mix(c, 0.7);
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.lineWidth = px(3);
    ctx.beginPath();
    ctx.arc(x, y, R * 0.5, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath();
    ctx.arc(x - R * 0.3, y - R * 0.35, R * 0.18, 0, TAU);
    ctx.fill();
    return;
  }
  ctx.save();
  glow(ctx, c, 6, v);
  ctx.fillStyle = alpha(c, 0.18);
  ctx.strokeStyle = c;
  ctx.lineWidth = px(5);
  ctx.beginPath();
  ctx.arc(x, y, R, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#0b1426";
  ctx.strokeStyle = c;
  ctx.lineWidth = px(4);
  ctx.beginPath();
  ctx.arc(x, y, R * 0.52, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.arc(x - R * 0.15, y - R * 0.18, R * 0.16, 0, TAU);
  ctx.fill();
}
/** The colour mixed with black (share = how much colour stays). */
function mix(hex: string, share: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (k: number) => Math.round(((n >> k) & 255) * share);
  return `rgb(${f(16)},${f(8)},${f(0)})`;
}

function puck(ctx: CanvasRenderingContext2D, v: View, p: Puck, sq: { t: number; nx: number; ny: number }) {
  ctx.save();
  ctx.translate(p.x, p.y);
  if (sq.t > 0) {
    const a = Math.atan2(sq.ny, sq.nx);
    ctx.rotate(a);
    ctx.scale(1 - 0.22 * sq.t, 1 + 0.12 * sq.t);
    ctx.rotate(-a);
  }
  stamp(ctx, v, "p", PUCK_R, 0, 0, 1, (c) => puckAt(c, v));
  ctx.restore();
}
function puckAt(ctx: CanvasRenderingContext2D, v: View) {
  ctx.save();
  if (TH.light) {
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(0, 0, PUCK_R, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = "#444444";
  } else {
    glow(ctx, "#ffffff", 6, v);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, PUCK_R, 0, TAU);
    ctx.fill();
    noShadow(ctx);
    ctx.strokeStyle = "#cfe0f5";
  }
  ctx.lineWidth = px(2.5);
  ctx.beginPath();
  ctx.arc(0, 0, PUCK_R * 0.61, 0, TAU);
  ctx.stroke();
  ctx.restore();
}


export type DrawOpts = {
  st: State;
  view: View;
  now: number;
  fx: Fx[];
  trail: { x: number; y: number }[];
  trail2?: { x: number; y: number }[];
  squash: { puck: { t: number; nx: number; ny: number }; m: [number, number] };
  /** A goal just went into this end (its seat), fading 1 → 0. */
  flash?: { seat: 0 | 1; t: number } | null;
  /** The score painted into the ice: [your half, their half]. */
  score: [number, number];
  /** Rally heat 0–1: every hit in a rally warms the rink until a goal. */
  heat: number;
};

/** One frame: the rink, the score in the ice, the goal glow, effects, mallets and puck. */
/* The rink with the score painted big and faint in each half, drawn once per score: two glyphs a few hundred
   pixels tall, filled and stroked every frame, were most of a frame's raster time on phones and big screens. */
let scoreCache: { key: string; cv: HTMLCanvasElement } | null = null;
function scoreLayer(v: View, pw: number, ph: number, score: [number, number]) {
  const base = rinkLayer(v, pw, ph);
  const ready = typeof document !== "undefined" && document.fonts?.check?.(`900 40px ${TH.digit.font}`) ? 1 : 0;
  const key = `${cache?.key}|${score[0]}|${score[1]}|${ready}`;
  if (scoreCache?.key === key) return scoreCache.cv;
  const cv = scoreCache?.cv.width === pw && scoreCache.cv.height === ph ? scoreCache.cv : document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  ctx.drawImage(base, 0, 0);
  worldTransform(ctx, v);
  PXW = v.px / v.k;
  const land = v.landscape;
  /* the score, big and faint in each half */
  const size = W * (land ? 0.38 : 0.42);
  for (const seat of [0, 1] as const) {
    const c = TH.seat[seat].c;
    const y = seat === 0 ? H * (land ? 0.73 : 0.744) : H * (land ? 0.27 : 0.256);
    uprightText(ctx, String(score[seat]), W / 2, y, land, `900 ${size}px ${TH.digit.font}, system-ui, sans-serif`, alpha(c, TH.digit.fill), alpha(c, TH.digit.stroke), px(2), "alphabetic", size * 0.342);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  scoreCache = { key, cv };
  return cv;
}

export function drawFrame(ctx: CanvasRenderingContext2D, o: DrawOpts) {
  const cv = ctx.canvas;
  const v = o.view;
  PXW = v.px / v.k;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(scoreLayer(v, cv.width, cv.height, o.score), 0, 0);
  worldTransform(ctx, v);
  const st = o.st;
  const land = v.landscape;

  /* rally heat: the centre line warms with every hit */
  if (o.heat > 0.05) {
    ctx.save();
    if (TH.light) {
      ctx.globalAlpha = 0.15 + 0.35 * o.heat;
      ctx.strokeStyle = "#c8102e";
      ctx.lineWidth = px(14);
    } else {
      // the glow is a wide faint stroke under the line (a blurred shadow across the whole rink cost a lot every frame)
      ctx.globalAlpha = (0.25 + 0.5 * o.heat) * 0.22;
      ctx.strokeStyle = "#ffe27a";
      ctx.lineWidth = px(10 + 22 * o.heat);
      across(ctx, H / 2);
      ctx.globalAlpha = 0.25 + 0.5 * o.heat;
      ctx.strokeStyle = o.heat > 0.6 ? "#ffe27a" : "#bfe0ff";
      ctx.lineWidth = px(3 + 2 * o.heat);
    }
    across(ctx, H / 2);
    ctx.restore();
  }

  /* the end a goal just went into glows in its own colour */
  if (o.flash && o.flash.t > 0) {
    const end = o.flash.seat;
    const col = TH.seat[end].c;
    const y = end === 0 ? H : 0;
    ctx.save();
    ctx.globalAlpha = Math.min(1, o.flash.t * 1.4);
    ctx.translate(W / 2, y);
    ctx.scale(210 / 142, 1);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 142);
    g.addColorStop(0, alpha(col, 0.22));
    g.addColorStop(0.6, alpha(col, 0.12));
    g.addColorStop(1, alpha(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 142, 0, TAU);
    ctx.fill();
    ctx.restore();
    goalSlots(ctx, v, st, end);
  }

  /* power-up tokens (only in the engine's party mode, not used here any more) */
  for (const t of st.tokens) {
    ctx.fillStyle = "#9fb8ff";
    ctx.beginPath();
    ctx.arc(t.x, t.y, TOKEN_R, 0, TAU);
    ctx.fill();
  }

  /* the puck's trail: a soft line behind it */
  const trail = (tr: { x: number; y: number }[] | undefined) => {
    if (!tr || tr.length < 2) return;
    ctx.save();
    const hot = !TH.light && o.heat > 0.6;
    ctx.strokeStyle = TH.light ? "rgba(17,17,17,0.25)" : hot ? "rgba(255,226,122,0.4)" : "rgba(255,255,255,0.35)";
    ctx.lineWidth = px(18) * (1 + 0.4 * o.heat);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(tr[0].x, tr[0].y);
    for (let i = 1; i < tr.length; i++) ctx.lineTo(tr[i].x, tr[i].y);
    if (!TH.light) {
      // a soft halo round the trail: a wider, fainter stroke (no blurred shadow)
      const w = ctx.lineWidth;
      const st0 = ctx.strokeStyle;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = w + px(10);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = w;
      ctx.strokeStyle = st0;
    }
    ctx.stroke();
    ctx.restore();
  };
  trail(o.trail);
  trail(o.trail2);

  /* effects */
  for (const f of o.fx) {
    if (f.life < 0) continue;
    const a = 1 - f.life / f.max;
    if (f.kind === "ring") {
      ctx.strokeStyle = f.color;
      ctx.globalAlpha = a * 0.85;
      ctx.lineWidth = 4 * a + 1;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * (1 - a * 0.7), 0, TAU);
      ctx.stroke();
    } else if (f.kind === "drop") {
      ctx.fillStyle = f.color;
      ctx.globalAlpha = Math.min(1, a * 1.5);
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * (0.4 + 0.6 * a), 0, TAU);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  for (const seat of [0, 1] as const) {
    const m = st.m[seat];
    mallet(ctx, v, m.x, m.y, MALLET_R * (1 + 0.08 * o.squash.m[seat]), seat);
  }
  const p = st.puck;
  if (p.y > -PUCK_R && p.y < H + PUCK_R) puck(ctx, v, p, o.squash.puck);
  if (st.extra) puck(ctx, v, st.extra, { t: 0, nx: 0, ny: 0 });
}

/** Advance the effects by k frames (60 fps units). */
export function stepFx(fx: Fx[], k: number): Fx[] {
  for (const f of fx) {
    f.life += k;
    if (f.life < 0) continue;
    f.x += f.vx * k;
    f.y += f.vy * k;
    const d = f.kind === "text" ? 0.94 : 0.9;
    f.vx *= d;
    f.vy *= d;
  }
  return fx.filter((f) => f.life < f.max);
}

/** Sparks and a ring where the puck was struck; a hard hit also shows its speed. */
export function hitFx(x: number, y: number, power: number, reduced: boolean, big = false, seat: 0 | 1 = 0): Fx[] {
  const out: Fx[] = [];
  const n = reduced ? 3 : Math.min(16, 4 + Math.round(power / 130));
  const colors = big ? ["#ffffff", "#ffb46b", "#ffe36a"] : [TH.light ? "#ffffff" : "#ffffff", TH.goalFx[1], TH.seat[seat].c];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU;
    const v = 2 + Math.random() * (2 + power / 300);
    out.push({ kind: "drop", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 16 + Math.random() * 14, size: 2.5 + Math.random() * 3.5, color: colors[i % colors.length] });
  }
  out.push({ kind: "ring", x, y, vx: 0, vy: 0, life: 0, max: 22, size: 30 + power / 30, color: big ? "#ffb46b" : TH.light ? TH.seat[seat].c : "#ffffff" });
  return out;
}

/** The goal moment in the scorer's colour: a neon burst, or an ice spray on Arena Ice. */
export function goalFx(x: number, top: boolean, reduced: boolean, seat: 0 | 1): Fx[] {
  const out: Fx[] = [];
  const y = top ? 0 : H;
  const n = reduced ? 6 : TH.light ? 46 : 38;
  const colors = [...TH.goalFx, TH.seat[seat].c];
  for (let i = 0; i < n; i++) {
    const a = (top ? Math.PI / 2 : -Math.PI / 2) + (Math.random() - 0.5) * 2.4;
    const v = 3 + Math.random() * 7;
    out.push({
      kind: "drop",
      x: x + (Math.random() - 0.5) * 60,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 30 + Math.random() * 24,
      size: (TH.light ? 2 : 4) + Math.random() * 6,
      color: colors[i % colors.length],
    });
  }
  for (let i = 0; i < 3; i++) out.push({ kind: "ring", x, y, vx: 0, vy: 0, life: -i * 6, max: 34, size: 70 + i * 40, color: TH.seat[seat].c });
  return out;
}
