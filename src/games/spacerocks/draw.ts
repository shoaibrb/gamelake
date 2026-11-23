/**
 * Space Rocks drawing: "Vector Arcade" (neon outlines with a glow on deep-space navy).
 * Everything is drawn in world units (the canvas transform scales 1000 units to the canvas width).
 */
import {
  ROCK_R,
  SAUCER_R,
  SHIP_R,
  WORLD,
  type Rock,
  type Saucer,
  type Ship,
  type State,
} from "./engine";
import type { Tip } from "./teach";


/** Short-lived bits drawn over the game: rock chunks, sparks, rings and "+50" labels. */
export type Bit = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  kind: "chunk" | "spark" | "ring" | "text";
  text?: string;
  rot?: number;
};

const TAU = Math.PI * 2;

/** The game's own font for canvas text (Orbitron, loaded by the room frame). */
const fontFamily = () => '"Orbitron", system-ui, sans-serif';

/** The neon palette: magenta, cyan, lime-green and gold on deep-space navy. */
const MAGENTA = "#ff4fd8";
const CYAN = "#38f2ff";
const LIME = "#a6ff4f";
const GOLD = "#ffd36e";

/* ---------------- rock shapes (client only, so Math.sin is fine here) ---------------- */

/** Eight lumpy outlines, as radius factors around the circle. */
const SHAPES: number[][] = Array.from({ length: 8 }, (_, s) => {
  let seed = 977 * (s + 3);
  const r = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 11 }, () => 0.78 + r() * 0.3);
});

/** Spin per tick, by rock id (just for looks). */
const spinOf = (id: number) =>
  (((id * 2654435761) >>> 0) / 4294967296 - 0.5) * 0.03;

/** Neon by rock size: big magenta, medium cyan, small gold (face = glow colour, then a deeper and a lighter tint). */
const ROCK_COL: Record<number, [string, string, string]> = {
  3: [MAGENTA, "#a3228a", "#ffb3f0"],
  2: [CYAN, "#1b8fa0", "#b8fbff"],
  1: [GOLD, "#a8801f", "#fff0c2"],
};

const spriteCache = new Map<string, HTMLCanvasElement>();

function rockPath(ctx: CanvasRenderingContext2D, shape: number, R: number) {
  const pts = SHAPES[shape % SHAPES.length].map((f, i, a) => {
    const t = (i / a.length) * TAU;
    return [Math.cos(t) * R * f, Math.sin(t) * R * f];
  });
  ctx.beginPath();
  const mid = (i: number) => {
    const a = pts[i % pts.length];
    const b = pts[(i + 1) % pts.length];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  };
  const m0 = mid(0);
  ctx.moveTo(m0[0], m0[1]);
  for (let i = 1; i <= pts.length; i++) {
    const p = pts[i % pts.length];
    const m = mid(i);
    ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]);
  }
  ctx.closePath();
}

/** A neon outline rock, pre-drawn once per shape, size and scale: a dim fill, a glowing line, a few facet lines. */
function rockSprite(
  shape: number,
  size: number,
  px: number,
): HTMLCanvasElement {
  const key = `${shape}-${size}-${px.toFixed(3)}`;
  const hit = spriteCache.get(key);
  if (hit) return hit;
  const R = ROCK_R[size];
  const span = R * 2.6;
  const c = document.createElement("canvas");
  c.width = c.height = Math.max(4, Math.ceil(span * px));
  const g = c.getContext("2d")!;
  g.scale(px, px);
  g.translate(span / 2, span / 2);
  const [face, dark] = ROCK_COL[size];
  const line = Math.max(2.2, R * 0.075);
  // a dim tinted body so rocks read as solid against the stars
  rockPath(g, shape, R);
  g.fillStyle = face;
  g.globalAlpha = 0.1;
  g.fill();
  g.globalAlpha = 1;
  // facet lines inside, from the middle to a few points on the rim
  g.save();
  rockPath(g, shape, R);
  g.clip();
  g.strokeStyle = dark;
  g.lineWidth = Math.max(1.2, R * 0.04);
  g.globalAlpha = 0.9;
  const f = SHAPES[shape % SHAPES.length];
  g.beginPath();
  for (let i = 0; i < f.length; i += 3) {
    const t = (i / f.length) * TAU;
    g.moveTo(Math.cos(t + 0.5) * R * 0.2, Math.sin(t + 0.5) * R * 0.2);
    g.lineTo(Math.cos(t) * R * f[i] * 0.95, Math.sin(t) * R * f[i] * 0.95);
  }
  g.stroke();
  g.restore();
  // the glowing outline: a wide soft pass, then the crisp line
  rockPath(g, shape, R);
  g.shadowColor = face;
  g.shadowBlur = Math.max(6, R * 0.35) * px;
  g.strokeStyle = face;
  g.lineWidth = line;
  g.lineJoin = "round";
  g.stroke();
  g.shadowBlur = 0;
  g.strokeStyle = "#ffffff";
  g.globalAlpha = 0.55;
  g.lineWidth = line * 0.35;
  g.stroke();
  spriteCache.set(key, c);
  return c;
}

/** Draw `fn` at (x, y) and again across the edges it overlaps, so things wrap smoothly. */
function around(
  x: number,
  y: number,
  r: number,
  fn: (x: number, y: number) => void,
) {
  const xs = [x];
  const ys = [y];
  if (x < r) xs.push(x + WORLD);
  else if (x > WORLD - r) xs.push(x - WORLD);
  if (y < r) ys.push(y + WORLD);
  else if (y > WORLD - r) ys.push(y - WORLD);
  for (const a of xs) for (const b of ys) fn(a, b);
}

/* ---------------- deep space ---------------- */

let skyCache: { key: string; c: HTMLCanvasElement } | null = null;
type Star = { x: number; y: number; r: number; tw: number };
const STARS: Star[] = (() => {
  let seed = 4242;
  const r = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 150 }, () => ({
    x: r() * WORLD,
    y: r() * WORLD * 0.92,
    r: 0.8 + r() * r() * 3.2,
    tw: r() * TAU,
  }));
})();

/** The sky behind everything, drawn once per canvas size: navy, two soft nebula glows, a faint grid and dim stars. */
function sky(px: number): HTMLCanvasElement {
  const key = px.toFixed(3);
  if (skyCache?.key === key) return skyCache.c;
  const c = document.createElement("canvas");
  c.width = c.height = Math.ceil(WORLD * px);
  const g = c.getContext("2d")!;
  g.scale(px, px);
  const grd = g.createLinearGradient(0, 0, 0, WORLD);
  grd.addColorStop(0, "#05060f");
  grd.addColorStop(1, "#0b1030");
  g.fillStyle = grd;
  g.fillRect(0, 0, WORLD, WORLD);
  // two soft nebula glows
  for (const [x, y, r, col] of [
    [WORLD * 0.18, WORLD * 0.22, 420, "rgba(255, 79, 216, 0.09)"],
    [WORLD * 0.85, WORLD * 0.8, 480, "rgba(56, 242, 255, 0.08)"],
  ] as [number, number, number, string][]) {
    const n = g.createRadialGradient(x, y, 10, x, y, r);
    n.addColorStop(0, col);
    n.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = n;
    g.fillRect(0, 0, WORLD, WORLD);
  }
  // a faint vector grid, like a scope screen
  g.strokeStyle = "rgba(56, 242, 255, 0.045)";
  g.lineWidth = 1.5;
  g.beginPath();
  for (let i = 1; i < 10; i++) {
    g.moveTo((WORLD / 10) * i, 0);
    g.lineTo((WORLD / 10) * i, WORLD);
    g.moveTo(0, (WORLD / 10) * i);
    g.lineTo(WORLD, (WORLD / 10) * i);
  }
  g.stroke();
  // faint stars (the bright ones twinkle on top each frame)
  for (const s of STARS) {
    g.fillStyle = "rgba(220, 238, 255, 0.5)";
    g.beginPath();
    g.arc(s.x, s.y, s.r * 0.6, 0, TAU);
    g.fill();
  }
  skyCache = { key, c };
  return c;
}

/* ---------------- vector pieces ---------------- */

/** A glowing line: strokes the current path soft, then crisp. */
function neon(
  ctx: CanvasRenderingContext2D,
  col: string,
  w: number,
  glow = 18,
) {
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.shadowColor = col;
  ctx.shadowBlur = glow;
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#ffffff";
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = w * 0.35;
  ctx.stroke();
  ctx.restore();
}

/** The player's ship: a lime-green vector arrowhead with a notched tail. */
function drawShipVector(
  ctx: CanvasRenderingContext2D,
  sh: Ship,
  now: number,
  recoil: number,
) {
  const ang = (sh.a / 1024) * TAU;
  around(sh.x, sh.y, SHIP_R * 2, (x, y) => {
    ctx.save();
    ctx.translate(x, y);
    // new ship: a thin ring while it can't be hit
    if (sh.inv > 0) {
      ctx.globalAlpha = 0.25 + 0.2 * Math.sin(now / 90);
      ctx.beginPath();
      ctx.arc(0, 0, SHIP_R * 1.9, 0, TAU);
      neon(ctx, CYAN, 3, 12);
      ctx.globalAlpha = sh.inv % 20 < 10 ? 0.6 : 1;
    }
    ctx.rotate(ang);
    ctx.scale(1 - recoil * 0.12, 1 + recoil * 0.08);
    const R = SHIP_R * 1.45;
    if (sh.thrust) {
      const fl = 0.8 + Math.random() * 0.45;
      ctx.beginPath();
      ctx.moveTo(-R * 0.62, -R * 0.3);
      ctx.lineTo(-R * (1.15 + fl), 0);
      ctx.lineTo(-R * 0.62, R * 0.3);
      neon(ctx, GOLD, 3.5, 14);
    }
    // the hull: nose, two wings, a notch at the back
    ctx.beginPath();
    ctx.moveTo(R * 1.3, 0);
    ctx.lineTo(-R * 0.9, -R * 0.78);
    ctx.lineTo(-R * 0.5, 0);
    ctx.lineTo(-R * 0.9, R * 0.78);
    ctx.closePath();
    ctx.fillStyle = "rgba(166, 255, 79, 0.12)";
    ctx.fill();
    neon(ctx, LIME, 4, 16);
    ctx.restore();
  });
}

/** A saucer: a vector dome over a flat hull; big ones gold, small ones magenta. */
function drawSaucerVector(ctx: CanvasRenderingContext2D, s: Saucer, now: number) {
  const R = SAUCER_R[s.small ? "small" : "big"];
  const col = s.small ? MAGENTA : GOLD;
  around(s.x, s.y, R * 2, (x, y) => {
    ctx.save();
    ctx.translate(x, y + Math.sin(now / 160 + s.id) * 2);
    ctx.rotate(Math.sin(now / 300) * 0.1);
    ctx.beginPath();
    ctx.ellipse(0, -R * 0.2, R * 0.5, R * 0.5, 0, Math.PI, TAU);
    ctx.stroke();
    neon(ctx, col, 3.5, 12);
    ctx.beginPath();
    ctx.moveTo(-R * 1.15, R * 0.05);
    ctx.lineTo(-R * 0.55, -R * 0.2);
    ctx.lineTo(R * 0.55, -R * 0.2);
    ctx.lineTo(R * 1.15, R * 0.05);
    ctx.lineTo(R * 0.55, R * 0.38);
    ctx.lineTo(-R * 0.55, R * 0.38);
    ctx.closePath();
    ctx.fillStyle = s.small ? "rgba(255, 79, 216, 0.12)" : "rgba(255, 211, 110, 0.12)";
    ctx.fill();
    neon(ctx, col, 4, 14);
    // blinking lights along the hull
    for (let i = 0; i < 5; i++) {
      const on = Math.floor(now / 140 + i) % 2 === 0;
      ctx.fillStyle = on ? "#ffffff" : "rgba(255, 255, 255, 0.3)";
      ctx.beginPath();
      ctx.arc((i - 2) * R * 0.4, R * 0.09, R * 0.06, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  });
}

/* ---------------- the frame ---------------- */

export type Frame = {
  st: State;
  now: number;
  /** Canvas pixels per world unit (CSS px × device pixel ratio / 1000). */
  px: number;
  bits: Bit[];
  shake: number;
  recoil: number;
  reduced: boolean;
  tip: Tip | null;
  /** Big text in the middle ("Wave 3"), with its age in ms. */
  banner: { text: string; at: number } | null;
  /** Where the player is touching to aim (world units), for a small crosshair. */
  aimAt: { x: number; y: number } | null;
};

export function drawFrame(ctx: CanvasRenderingContext2D, f: Frame) {
  const { st, now } = f;
  ctx.setTransform(f.px, 0, 0, f.px, 0, 0);
  ctx.drawImage(sky(f.px), 0, 0, WORLD, WORLD);

  if (f.shake > 0 && !f.reduced)
    ctx.translate(
      (Math.random() - 0.5) * f.shake,
      (Math.random() - 0.5) * f.shake,
    );

  // bright stars twinkle
  for (let i = 0; i < STARS.length; i += 6) {
    const s = STARS[i];
    const a = f.reduced ? 0.8 : 0.45 + 0.45 * Math.sin(now / 700 + s.tw);
    ctx.fillStyle = `rgba(255, 250, 225, ${a})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r * 0.9 + 0.6, 0, TAU);
    ctx.fill();
  }

  // rocks
  for (const r of st.rocks) drawRock(ctx, r, st.tick, f.px);

  // shots: a bright dash with a glowing trail
  for (const s of st.shots) {
    const col = s.foe ? MAGENTA : LIME;
    ctx.save();
    ctx.lineCap = "round";
    ctx.shadowColor = col;
    ctx.shadowBlur = 14;
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.vx * 1.6, s.y - s.vy * 1.6);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.foe ? 7 : 6.5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // saucer
  if (st.saucer) {
    const s = st.saucer;
    drawSaucerVector(ctx, s, now);
  }

  // the ship
  const sh = st.ship;
  if (!sh.dead) {
    drawShipVector(ctx, sh, now, f.recoil);
  }

  // Teach me: ring what to watch and dot the line to where the shot should go
  if (f.tip && !sh.dead) drawTip(ctx, f.tip, sh, now);

  // chunks, sparks, rings and points
  for (const b of f.bits) {
    const t = b.life / b.max;
    ctx.globalAlpha = Math.max(0, 1 - t * t);
    if (b.kind === "ring") {
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 3 * (1 - t) + 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size * (0.3 + t), 0, TAU);
      ctx.stroke();
    } else if (b.kind === "text") {
      ctx.fillStyle = b.color;
      ctx.font = `800 ${b.size}px ${fontFamily()}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(5, 6, 15, 0.75)";
      ctx.strokeText(b.text ?? "", b.x, b.y - t * 30);
      ctx.fillText(b.text ?? "", b.x, b.y - t * 30);
    } else if (b.kind === "chunk") {
      // a broken-off edge: one glowing line that spins away
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate((b.rot ?? 0) + t * 4);
      ctx.strokeStyle = b.color;
      ctx.lineCap = "round";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-b.size * 1.2, 0);
      ctx.lineTo(b.size * 1.2, 0);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size * (1 - t * 0.5), 0, TAU);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.setTransform(f.px, 0, 0, f.px, 0, 0);

  // the aim marker under the player's finger
  if (f.aimAt && !sh.dead) {
    ctx.strokeStyle = "rgba(166, 255, 79, 0.85)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(f.aimAt.x, f.aimAt.y, 22, 0, TAU);
    ctx.moveTo(f.aimAt.x - 34, f.aimAt.y);
    ctx.lineTo(f.aimAt.x - 12, f.aimAt.y);
    ctx.moveTo(f.aimAt.x + 12, f.aimAt.y);
    ctx.lineTo(f.aimAt.x + 34, f.aimAt.y);
    ctx.moveTo(f.aimAt.x, f.aimAt.y - 34);
    ctx.lineTo(f.aimAt.x, f.aimAt.y - 12);
    ctx.moveTo(f.aimAt.x, f.aimAt.y + 12);
    ctx.lineTo(f.aimAt.x, f.aimAt.y + 34);
    ctx.stroke();
  }

  // the wave banner
  if (f.banner) {
    const age = now - f.banner.at;
    if (age < 1800) {
      const a = age < 200 ? age / 200 : age > 1300 ? 1 - (age - 1300) / 500 : 1;
      const pop = f.reduced ? 1 : 1 + 0.15 * Math.max(0, 1 - age / 250);
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.translate(WORLD / 2, WORLD * 0.38);
      ctx.scale(pop, pop);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `800 70px ${fontFamily()}`;
      ctx.shadowColor = CYAN;
      ctx.shadowBlur = 28;
      ctx.fillStyle = "#e8fbff";
      ctx.fillText(f.banner.text, 0, 0);
      ctx.shadowBlur = 0;
      ctx.lineWidth = 2;
      ctx.strokeStyle = CYAN;
      ctx.strokeText(f.banner.text, 0, 0);
      ctx.restore();
    }
  }
}

function drawRock(
  ctx: CanvasRenderingContext2D,
  r: Rock,
  tick: number,
  px: number,
) {
  const R = ROCK_R[r.size];
  const rot = r.id * 0.7 + tick * spinOf(r.id);
  const sp = rockSprite(r.shape, r.size, px);
  const span = R * 2.6;
  around(r.x, r.y, R * 1.3, (x, y) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.drawImage(sp, -span / 2, -span / 2, span, span);
    ctx.restore();
  });
}

function drawTip(
  ctx: CanvasRenderingContext2D,
  tip: Tip,
  sh: Ship,
  now: number,
) {
  const lime = LIME;
  const pulse = 0.5 + 0.5 * Math.sin(now / 160);
  ctx.save();
  if (tip.target) {
    ctx.strokeStyle =
      tip.kind === "threat" ? "#FF6B2C" : lime;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(tip.target.x, tip.target.y, tip.target.r + 6 * pulse, 0, TAU);
    ctx.stroke();
  }
  if (tip.aim) {
    ctx.setLineDash([6, 12]);
    ctx.strokeStyle = lime;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y);
    ctx.lineTo(sh.x + tip.aim.dx, sh.y + tip.aim.dy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = lime;
    ctx.beginPath();
    ctx.arc(sh.x + tip.aim.dx, sh.y + tip.aim.dy, 8 + 3 * pulse, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/** Bits for a rock breaking: chunks in its colours and a puff of sparks. */
export function rockBits(
  x: number,
  y: number,
  size: number,
  reduced: boolean,
): Bit[] {
  const out: Bit[] = [];
  const [face, dark, light] = ROCK_COL[size];
  const n = reduced ? 3 : 4 + size * 3;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU;
    const v = 1 + Math.random() * (3.2 - size * 0.4);
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 30 + Math.random() * 25,
      size: 4 + size * 2.5 * Math.random(),
      color: [face, dark, light][i % 3],
      kind: "chunk",
      rot: Math.random() * TAU,
    });
  }
  for (let i = 0; i < (reduced ? 2 : 6 + size * 2); i++) {
    const a = Math.random() * TAU;
    const v = 2 + Math.random() * 4;
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 18 + Math.random() * 14,
      size: 2.5 + Math.random() * 2,
      color: i % 2 ? "#ffffff" : face,
      kind: "spark",
    });
  }
  out.push({
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 22,
    size: ROCK_R[size] * 1.3,
    color: face,
    kind: "ring",
  });
  return out;
}

/** A bigger, rounder burst (the ship or a saucer). */
export function burstBits(
  x: number,
  y: number,
  colors: string[],
  reduced: boolean,
): Bit[] {
  const out: Bit[] = [];
  for (let i = 0; i < (reduced ? 6 : 26); i++) {
    const a = Math.random() * TAU;
    const v = 1 + Math.random() * 5;
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 30 + Math.random() * 30,
      size: 3 + Math.random() * 4,
      color: colors[i % colors.length],
      kind: "spark",
    });
  }
  out.push({
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 30,
    size: 70,
    color: colors[0],
    kind: "ring",
  });
  return out;
}

/** Move bits along (frame-rate independent: `k` is elapsed frames at 60 fps). */
export function stepBits(bits: Bit[], k: number): Bit[] {
  for (const b of bits) {
    b.life += k;
    b.x += b.vx * k;
    b.y += b.vy * k;
    b.vx *= Math.pow(0.97, k);
    b.vy *= Math.pow(0.97, k);
  }
  return bits.filter((b) => b.life < b.max);
}
