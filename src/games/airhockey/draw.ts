/**
 * Drawing the Midnight Arena air hockey table on a canvas, in world units (see engine.ts): a dark
 * glossy lake table with glowing rails and lines, an LED score on the side rail, a speed meter,
 * glossy mallets and a pearl puck that leaves a light trail on fast shots.
 * The static table is drawn once per size into an offscreen canvas; each frame adds the moving parts.
 */
import {
  H,
  KMH,
  MALLET_R,
  PUCK_R,
  SHIELD_T,
  TOKEN_R,
  W,
  postsOf,
  speedOf,
  type PowerKind,
  type Puck,
  type State,
} from "./engine";
import { drawLogoContain } from "../shared/sponsorDraw";
import { drawHopsKnob } from "../shared/hopsDraw";
import type { Tip } from "./teach";

/** Rail around the playing surface, world units. */
export const M = 30;
/** Canvas aspect (height / width) of the portrait table, rail included. */
export const ASPECT = (H + 2 * M) / (W + 2 * M);

const TAU = Math.PI * 2;
const C = {
  lime: "#c8f03c",
  aqua: "#7fe7d6",
  pink: "#ff7aa8",
  amber: "#ffb46b",
  ink: "#0b161c",
};
/** Each seat's colours: seat 0 (you / player 1, bottom) lime, seat 1 (Hops / player 2, top) pink. */
export const SEAT = [
  { base: "#9ccc1a", dark: "#3d5208", lite: "#efffb0", glow: C.lime },
  { base: "#e8558a", dark: "#7a1a3a", lite: "#ffd3e3", glow: C.pink },
] as const;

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
export type DrawOpts = {
  st: State;
  landscape: boolean;
  /** Pixels per world unit (backing store). */
  k: number;
  now: number;
  fx: Fx[];
  trail: { x: number; y: number }[];
  trail2?: { x: number; y: number }[];
  /** Hit squash: time left (0–1) and direction, for the puck and each mallet. */
  squash: { puck: { t: number; nx: number; ny: number }; m: [number, number] };
  tip: Tip | null;
  /** Seat 1 is a second person (2 players, online), not Hops. */
  twoP: boolean;
  reduced: boolean;
  /** A goal just went in: the scorer's rails light up (0–1 fading). */
  flash?: { seat: 0 | 1; t: number } | null;
  /** Playing back a goal in slow motion (draws the REPLAY tag). */
  replay?: string | null;
  /** Sponsor logo for the centre circle (gamelake.com only). */
  logo?: HTMLImageElement | null;
};

/** Canvas transform from world units to backing-store pixels. */
export function worldTransform(ctx: CanvasRenderingContext2D, k: number, landscape: boolean) {
  if (landscape) ctx.setTransform(0, k, -k, 0, (H + M) * k, M * k);
  else ctx.setTransform(k, 0, 0, k, M * k, M * k);
}

/** A point on the canvas (CSS pixels, k in CSS px per unit) back to world units. */
export function toWorld(sx: number, sy: number, k: number, landscape: boolean) {
  return landscape ? { x: sy / k - M, y: H + M - sx / k } : { x: sx / k - M, y: sy / k - M };
}

/** World point to canvas CSS pixels. */
export function toScreen(x: number, y: number, k: number, landscape: boolean) {
  return landscape ? { x: (H + M - y) * k, y: (x + M) * k } : { x: (x + M) * k, y: (y + M) * k };
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function glow(ctx: CanvasRenderingContext2D, col: string, blur: number) {
  ctx.shadowColor = col;
  ctx.shadowBlur = blur;
}
function noShadow(ctx: CanvasRenderingContext2D) {
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

/** Text that reads upright on screen however the table is turned. */
function uprightText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  landscape: boolean,
  font: string,
  fill: string,
  stroke?: string,
) {
  ctx.save();
  ctx.translate(x, y);
  if (landscape) ctx.rotate(-Math.PI / 2);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (stroke) {
    ctx.lineJoin = "round";
    ctx.lineWidth = 6;
    ctx.strokeStyle = stroke;
    ctx.strokeText(text, 0, 0);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

let cache: { key: string; cv: HTMLCanvasElement } | null = null;

/** The table without anything moving on it. */
function tableLayer(k: number, landscape: boolean, pw: number, ph: number, logo?: HTMLImageElement | null) {
  const key = `${k.toFixed(4)}|${landscape}|${pw}|${ph}|${logo?.src ?? ""}`;
  if (cache?.key === key) return cache.cv;
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  worldTransform(ctx, k, landscape);
  arena(ctx);
  if (logo) {
    // the sponsor's logo in the centre circle, upright however the table is turned
    ctx.save();
    ctx.translate(W / 2, H / 2);
    if (landscape) ctx.rotate(-Math.PI / 2);
    drawLogoContain(ctx, logo, 0, 0, 100, 100, 0.6);
    ctx.restore();
  }
  cache = { key, cv };
  return cv;
}

function arena(ctx: CanvasRenderingContext2D) {
  // cabinet and rail
  let g = ctx.createLinearGradient(-M, 0, W + M, 0);
  g.addColorStop(0, "#152a33");
  g.addColorStop(0.5, "#0e1d25");
  g.addColorStop(1, "#152a33");
  ctx.fillStyle = g;
  rr(ctx, -M, -M, W + 2 * M, H + 2 * M, 34);
  ctx.fill();
  ctx.save();
  glow(ctx, "rgba(31,209,193,0.55)", 22);
  ctx.strokeStyle = "#2c5666";
  ctx.lineWidth = 9;
  rr(ctx, -M / 2 + 1, -M / 2 + 1, W + M - 2, H + M - 2, 26);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1.5;
  rr(ctx, -M / 2 - 2, -M / 2 - 2, W + M + 4, H + M + 4, 28);
  ctx.stroke();

  // playing surface: deep lake water under glass, with air holes
  ctx.save();
  rr(ctx, 0, 0, W, H, 18);
  ctx.clip();
  g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#0b2a4d");
  g.addColorStop(0.5, "#0f4a68");
  g.addColorStop(1, "#0b2a4d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(159,224,255,0.12)";
  for (let y = 14; y < H; y += 20)
    for (let x = 14 + ((y / 20) % 2) * 10; x < W; x += 20) {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, TAU);
      ctx.fill();
    }
  ctx.strokeStyle = "rgba(127,231,214,0.06)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const yy = 30 + i * 50 + Math.sin(x * 0.03 + i) * 5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // glowing lines
  ctx.save();
  glow(ctx, C.lime, 12);
  ctx.strokeStyle = "rgba(200,240,60,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, H / 2);
  ctx.lineTo(W, H / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 62, 0, TAU);
  ctx.stroke();
  glow(ctx, C.pink, 12);
  ctx.strokeStyle = "rgba(255,122,168,0.8)";
  ctx.beginPath();
  ctx.arc(W / 2, 0, 110, 0, Math.PI);
  ctx.stroke();
  glow(ctx, C.aqua, 12);
  ctx.strokeStyle = "rgba(127,231,214,0.85)";
  ctx.beginPath();
  ctx.arc(W / 2, H, 110, Math.PI, TAU);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "rgba(200,240,60,0.9)";
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 4, 0, TAU);
  ctx.fill();
  // glass reflection
  g = ctx.createLinearGradient(0, 0, W, H * 0.7);
  g.addColorStop(0, "rgba(255,255,255,0.09)");
  g.addColorStop(0.35, "rgba(255,255,255,0)");
  g.addColorStop(0.7, "rgba(255,255,255,0)");
  g.addColorStop(0.78, "rgba(255,255,255,0.04)");
  g.addColorStop(0.86, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

/** A glossy mallet with a knob. */
function mallet(ctx: CanvasRenderingContext2D, x: number, y: number, R: number, seat: 0 | 1, lit: number) {
  const c = SEAT[seat];
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath();
  ctx.ellipse(x + 5, y + 8, R, R * 0.92, 0, 0, TAU);
  ctx.fill();
  ctx.save();
  glow(ctx, c.glow, 14 + lit * 22);
  let g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, 2, x, y, R);
  g.addColorStop(0, c.lite);
  g.addColorStop(0.6, c.base);
  g.addColorStop(1, c.dark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, R, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, R * 0.76, 0, TAU);
  ctx.stroke();
  const kr = R * 0.48;
  g = ctx.createRadialGradient(x - kr * 0.35, y - kr * 0.5, 1, x, y, kr);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.5, c.lite);
  g.addColorStop(1, c.dark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y - 2, kr, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath();
  ctx.ellipse(x - kr * 0.4, y - kr * 0.7, kr * 0.5, kr * 0.24, -0.5, 0, TAU);
  ctx.fill();
}

/** The pearl puck; a power shot glows hot. */
function puck(ctx: CanvasRenderingContext2D, p: Puck, sq: { t: number; nx: number; ny: number }, second: boolean) {
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(p.x + 3, p.y + 5, PUCK_R, PUCK_R * 0.9, 0, 0, TAU);
  ctx.fill();
  ctx.save();
  ctx.translate(p.x, p.y);
  if (sq.t > 0) {
    const a = Math.atan2(sq.ny, sq.nx);
    ctx.rotate(a);
    ctx.scale(1 - 0.22 * sq.t, 1 + 0.12 * sq.t);
    ctx.rotate(-a);
  }
  const hot = p.power > 0 ? Math.min(1, p.power / 40) : 0;
  glow(ctx, hot > 0 ? C.amber : second ? C.aqua : "#ffffff", 16 + hot * 26);
  const g = ctx.createRadialGradient(-PUCK_R * 0.35, -PUCK_R * 0.4, PUCK_R * 0.1, 0, 0, PUCK_R);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.55, second ? "#c9fff6" : hot > 0 ? "#fff1d6" : "#e6eef2");
  g.addColorStop(1, second ? "#3fb5a6" : hot > 0 ? "#e3862b" : "#7f939d");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, PUCK_R, 0, TAU);
  ctx.fill();
  noShadow(ctx);
  // spin: a little arc that turns with the puck
  if (p.spin) {
    ctx.strokeStyle = "rgba(11,22,28,0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    const a = performance.now() / (180 / Math.min(3, Math.abs(p.spin))) * Math.sign(p.spin);
    ctx.arc(0, 0, PUCK_R * 0.6, a, a + 2);
    ctx.stroke();
  } else {
    ctx.strokeStyle = "rgba(11,22,28,0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, PUCK_R * 0.6, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

const POWER_ICON: Record<PowerKind, string> = { multi: "●●", wide: "⇔", shield: "⛨" };
const POWER_COL: Record<PowerKind, string> = { multi: C.aqua, wide: C.amber, shield: "#9fb8ff" };

/** One frame: table, goals, effects, teach marks, mallets and puck(s), the rail's score and speed meter. */
export function drawFrame(ctx: CanvasRenderingContext2D, o: DrawOpts) {
  const cv = ctx.canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(tableLayer(o.k, o.landscape, cv.width, cv.height, o.logo), 0, 0);
  worldTransform(ctx, o.k, o.landscape);
  const st = o.st;
  const now = o.now;
  const pulse = o.reduced ? 0.5 : 0.5 + 0.5 * Math.sin(now / 160);

  /* rails light up for the scorer */
  if (o.flash && o.flash.t > 0) {
    const col = SEAT[o.flash.seat].glow;
    ctx.save();
    ctx.globalAlpha = o.flash.t;
    glow(ctx, col, 40);
    ctx.strokeStyle = col;
    ctx.lineWidth = 7;
    rr(ctx, -M / 2 + 1, -M / 2 + 1, W + M - 2, H + M - 2, 26);
    ctx.stroke();
    ctx.restore();
  }

  /* goals: glowing slots in the end rails (they widen in party mode) */
  const posts = postsOf(st);
  for (const seat of [0, 1] as const) {
    const a = posts[seat === 0 ? 2 : 0];
    const b = posts[seat === 0 ? 3 : 1];
    const y = seat === 0 ? H + M / 2 - 2 : -M / 2 + 2;
    const col = seat === 0 ? C.aqua : C.pink;
    const wide = st.wide[seat] > 0;
    ctx.save();
    glow(ctx, wide ? C.amber : col, 18 + (wide ? 10 * pulse : 0));
    ctx.fillStyle = "#020a10";
    rr(ctx, a.x, y - 10, b.x - a.x, 20, 10);
    ctx.fill();
    ctx.strokeStyle = wide ? C.amber : col;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.restore();
    // shield across the mouth
    if (st.shield[seat] > 0) {
      const ly = seat === 0 ? H - 6 : 6;
      const fade = Math.min(1, st.shield[seat] / (SHIELD_T * 0.2));
      ctx.save();
      ctx.globalAlpha = 0.5 + 0.5 * fade * (st.shield[seat] < 240 ? pulse : 1);
      glow(ctx, "#9fb8ff", 22);
      ctx.strokeStyle = "#cfdcff";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(a.x + 6, ly);
      ctx.lineTo(b.x - 6, ly);
      ctx.stroke();
      ctx.restore();
    }
  }

  /* party tokens */
  for (const t of st.tokens) {
    const col = POWER_COL[t.kind];
    const blink = t.life < 180 && Math.floor(now / 140) % 2 === 0;
    if (blink) continue;
    ctx.save();
    glow(ctx, col, 18);
    ctx.fillStyle = "rgba(2,10,16,0.75)";
    ctx.beginPath();
    ctx.arc(t.x, t.y, TOKEN_R, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = -now / 40;
    ctx.stroke();
    ctx.restore();
    uprightText(ctx, POWER_ICON[t.kind], t.x, t.y + 1, o.landscape, "900 20px system-ui, sans-serif", col);
  }

  // the coach's marks under everything that moves
  if (o.tip) tipMarks(ctx, o);

  /* trails: a light streak behind fast pucks */
  const trail = (tr: { x: number; y: number }[] | undefined, col: string) => {
    if (!tr || tr.length < 2 || o.reduced) return;
    for (let i = 0; i < tr.length; i++) {
      const q = tr[i];
      const a = (i + 1) / tr.length;
      ctx.fillStyle = col.replace("A", (0.3 * a).toFixed(3));
      ctx.beginPath();
      ctx.arc(q.x, q.y, PUCK_R * (0.4 + 0.55 * a), 0, TAU);
      ctx.fill();
    }
  };
  trail(o.trail, st.puck.power > 0 ? "rgba(255,180,107,A)" : "rgba(255,255,255,A)");
  trail(o.trail2, "rgba(127,231,214,A)");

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
    } else if (f.kind === "text") {
      ctx.globalAlpha = Math.min(1, a * 2);
      uprightText(ctx, f.text ?? "", f.x, f.y, o.landscape, `900 ${f.size}px system-ui, sans-serif`, f.color, C.ink);
    } else {
      ctx.fillStyle = f.color;
      ctx.globalAlpha = Math.min(1, a * 1.5);
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * (0.4 + 0.6 * a), 0, TAU);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  /* mallets */
  for (const seat of [0, 1] as const) {
    const m = st.m[seat];
    const sq = o.squash.m[seat];
    const R = MALLET_R * (1 + 0.08 * sq);
    mallet(ctx, m.x, m.y, R, seat, sq);
    if (seat === 1 && !o.twoP) drawHopsKnob(ctx, m.x, m.y, R * 0.4, st.puck);
  }

  /* puck(s): hidden while sitting in a goal */
  const p = st.puck;
  if (p.y > -PUCK_R && p.y < H + PUCK_R) puck(ctx, p, o.squash.puck, false);
  if (st.extra) puck(ctx, st.extra, { t: 0, nx: 0, ny: 0 }, true);

  /* LED score on the left rail: each seat's number on its own half */
  const led = (seat: 0 | 1) => {
    const y = seat === 0 ? H / 2 + 70 : H / 2 - 70;
    ctx.save();
    glow(ctx, SEAT[seat].glow, 14);
    uprightText(ctx, String(st.score[seat]), -M / 2, y, o.landscape, "900 28px ui-monospace, Menlo, monospace", SEAT[seat].glow);
    ctx.restore();
  };
  led(0);
  led(1);

  /* speed meter on the right rail */
  {
    const sp = Math.max(speedOf(p), st.extra ? speedOf(st.extra) : 0);
    const n = 10;
    const lit = Math.round((Math.min(sp, st.cap) / st.cap) * n);
    for (let k = 0; k < n; k++) {
      const on = k < lit;
      const col = k < 4 ? C.aqua : k < 7 ? C.lime : C.amber;
      ctx.save();
      if (on) glow(ctx, col, 8);
      ctx.fillStyle = on ? col : "#1d3a47";
      rr(ctx, W + M / 2 - 5, H / 2 + 110 - k * 24, 10, 17, 3);
      ctx.fill();
      ctx.restore();
    }
  }

  /* REPLAY tag */
  if (o.replay) {
    ctx.save();
    ctx.globalAlpha = 0.6 + 0.4 * pulse;
    uprightText(ctx, o.replay, W / 2, H / 2 - (o.landscape ? 0 : 0), o.landscape, "900 34px system-ui, sans-serif", C.amber, C.ink);
    ctx.restore();
  }
}

function tipMarks(ctx: CanvasRenderingContext2D, o: DrawOpts) {
  const tip = o.tip!;
  const pulse = o.reduced ? 0.5 : 0.5 + 0.5 * Math.sin(o.now / 180);
  const col = "rgba(200,245,59,";
  if (tip.path) {
    ctx.strokeStyle = `${col}0.9)`;
    ctx.lineWidth = 5;
    ctx.setLineDash([4, 14]);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(tip.path[0].x, tip.path[0].y);
    for (const q of tip.path.slice(1)) ctx.lineTo(q.x, q.y);
    ctx.stroke();
    ctx.setLineDash([]);
    if (tip.path.length === 3) {
      ctx.fillStyle = `${col}1)`;
      ctx.beginPath();
      ctx.arc(tip.path[1].x, tip.path[1].y, 8, 0, TAU);
      ctx.fill();
    }
    const a = tip.path[tip.path.length - 2];
    const b = tip.path[tip.path.length - 1];
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.fillStyle = `${col}1)`;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - Math.cos(ang - 0.45) * 26, b.y - Math.sin(ang - 0.45) * 26);
    ctx.lineTo(b.x - Math.cos(ang + 0.45) * 26, b.y - Math.sin(ang + 0.45) * 26);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = `${col}${0.16 + 0.12 * pulse})`;
  ctx.beginPath();
  ctx.arc(tip.spot.x, tip.spot.y, MALLET_R, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = `${col}0.95)`;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(tip.spot.x, tip.spot.y, MALLET_R + 4 + 4 * pulse, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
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
  const colors = big ? ["#ffffff", C.amber, "#ffe36a"] : ["#ffffff", "#bff3ff", SEAT[seat].glow];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU;
    const v = 2 + Math.random() * (2 + power / 300);
    out.push({
      kind: "drop",
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 16 + Math.random() * 14,
      size: 2.5 + Math.random() * 3.5,
      color: colors[i % colors.length],
    });
  }
  out.push({ kind: "ring", x, y, vx: 0, vy: 0, life: 0, max: 22, size: 30 + power / 30, color: big ? C.amber : "#ffffff" });
  if (big)
    out.push({
      kind: "text",
      x,
      y: y + (seat === 0 ? -40 : 40),
      vx: 0,
      vy: seat === 0 ? -0.6 : 0.6,
      life: 0,
      max: 55,
      size: 24,
      color: C.amber,
      text: `${Math.round(power * KMH)} km/h`,
    });
  return out;
}

/** A big splash in a goal mouth, in the scorer's colour. */
export function goalFx(x: number, top: boolean, reduced: boolean, seat: 0 | 1): Fx[] {
  const out: Fx[] = [];
  const y = top ? 0 : H;
  const n = reduced ? 6 : 38;
  const colors = ["#ffffff", "#8fe8ff", SEAT[seat].glow, C.amber];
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
      size: 4 + Math.random() * 6,
      color: colors[i % colors.length],
    });
  }
  for (let i = 0; i < 3; i++)
    out.push({ kind: "ring", x, y, vx: 0, vy: 0, life: -i * 6, max: 34, size: 70 + i * 40, color: SEAT[seat].glow });
  return out;
}

/** A power-up picked up: a burst in its colour and its name. */
export function powerFx(x: number, y: number, kind: PowerKind, label: string, reduced: boolean): Fx[] {
  const col = POWER_COL[kind];
  const out: Fx[] = [];
  for (let i = 0; i < (reduced ? 4 : 18); i++) {
    const a = (i / 18) * TAU;
    out.push({ kind: "drop", x, y, vx: Math.cos(a) * 4, vy: Math.sin(a) * 4, life: 0, max: 26, size: 4, color: col });
  }
  out.push({ kind: "ring", x, y, vx: 0, vy: 0, life: 0, max: 28, size: 70, color: col });
  out.push({ kind: "text", x, y: y - 36, vx: 0, vy: -0.5, life: 0, max: 70, size: 26, color: col, text: label });
  return out;
}
