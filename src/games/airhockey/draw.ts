/**
 * Drawing the air hockey table on a canvas, in world units (see engine.ts). Two looks:
 *  - "lake": a glassy ice-water table in a wooden rim, lily-pad mallets and a pearl puck.
 *  - "classic": a white arcade table with air holes, red and blue lines, red and blue mallets,
 *    a yellow puck.
 * The static table is drawn once per size into an offscreen canvas; each frame adds the moving parts.
 */
import { GOAL_W, H, MALLET_R, PUCK_R, W, type State } from "./engine";
import { drawLogoContain } from "../shared/sponsorDraw";
import type { Tip } from "./teach";

/** Rim around the playing surface, world units. */
export const M = 24;
/** Canvas aspect (height / width) of the portrait table, rim included. */
export const ASPECT = (H + 2 * M) / (W + 2 * M);

export type Look = "lake" | "classic";
export type Fx = {
  kind: "drop" | "ring";
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
};
export type DrawOpts = {
  st: State;
  look: Look;
  landscape: boolean;
  /** Pixels per world unit (backing store). */
  k: number;
  now: number;
  fx: Fx[];
  trail: { x: number; y: number }[];
  /** Hit squash: time left (0–1) and direction, for the puck and each mallet. */
  squash: { puck: { t: number; nx: number; ny: number }; m: [number, number] };
  tip: Tip | null;
  /** Seat 1 is a second person (2 players), not Hops. */
  twoP: boolean;
  reduced: boolean;
  /** Sponsor logo for the centre circle (gamelake.com only). */
  logo?: HTMLImageElement | null;
};

/** Canvas transform from world units to backing-store pixels. */
export function worldTransform(
  ctx: CanvasRenderingContext2D,
  k: number,
  landscape: boolean,
) {
  if (landscape) ctx.setTransform(0, k, -k, 0, (H + M) * k, M * k);
  else ctx.setTransform(k, 0, 0, k, M * k, M * k);
}

/** A point on the canvas (CSS pixels, k in CSS px per unit) back to world units. */
export function toWorld(sx: number, sy: number, k: number, landscape: boolean) {
  return landscape
    ? { x: sy / k - M, y: H + M - sx / k }
    : { x: sx / k - M, y: sy / k - M };
}

/** World point to canvas CSS pixels. */
export function toScreen(x: number, y: number, k: number, landscape: boolean) {
  return landscape
    ? { x: (H + M - y) * k, y: (x + M) * k }
    : { x: (x + M) * k, y: (y + M) * k };
}

function rr(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

let cache: { key: string; cv: HTMLCanvasElement } | null = null;

/** The table without anything moving on it. */
function tableLayer(
  look: Look,
  k: number,
  landscape: boolean,
  pw: number,
  ph: number,
  logo?: HTMLImageElement | null,
) {
  const key = `${look}|${k.toFixed(4)}|${landscape}|${pw}|${ph}|${logo?.src ?? ""}`;
  if (cache?.key === key) return cache.cv;
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  worldTransform(ctx, k, landscape);
  if (look === "classic") classicTable(ctx);
  else lakeTable(ctx);
  if (logo) {
    // the sponsor's logo in the centre circle, upright however the table is turned
    ctx.save();
    ctx.translate(W / 2, H / 2);
    if (landscape) ctx.rotate(-Math.PI / 2);
    drawLogoContain(ctx, logo, 0, 0, 100, 100, look === "classic" ? 0.5 : 0.6);
    ctx.restore();
  }
  cache = { key, cv };
  return cv;
}

function lakeTable(ctx: CanvasRenderingContext2D) {
  // wooden rim
  const rim = ctx.createLinearGradient(-M, 0, W + M, 0);
  rim.addColorStop(0, "#6b3f1f");
  rim.addColorStop(0.5, "#8a5a32");
  rim.addColorStop(1, "#6b3f1f");
  rr(ctx, -M, -M, W + 2 * M, H + 2 * M, 44);
  ctx.fillStyle = rim;
  ctx.fill();
  // wood grain
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "rgba(40,20,6,0.22)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const off = -M + 3 + i * 2.4;
    ctx.beginPath();
    ctx.moveTo(off, -M);
    ctx.lineTo(off, H + M);
    ctx.moveTo(W - off, -M);
    ctx.lineTo(W - off, H + M);
    ctx.stroke();
  }
  ctx.restore();
  // goal mouths: deep water slots in the rim
  for (const y of [-M, H]) {
    const g = ctx.createLinearGradient(0, y, 0, y + M);
    g.addColorStop(y < 0 ? 0 : 1, "#03222c");
    g.addColorStop(y < 0 ? 1 : 0, "#0b4a5c");
    ctx.fillStyle = g;
    rr(ctx, W / 2 - GOAL_W / 2, y - (y < 0 ? 8 : 0), GOAL_W, M + 8, 10);
    ctx.fill();
  }
  // the ice-water surface
  const surf = ctx.createLinearGradient(0, 0, 0, H);
  surf.addColorStop(0, "#d8f6f1");
  surf.addColorStop(0.5, "#b9ebe6");
  surf.addColorStop(1, "#d8f6f1");
  rr(ctx, 0, 0, W, H, 26);
  ctx.fillStyle = surf;
  ctx.fill();
  ctx.save();
  ctx.clip();
  // soft caustics: a few wavy light bands (fixed, so the table never flickers)
  let s = 9;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  for (let i = 0; i < 26; i++) {
    const x = r() * W;
    const y = r() * H;
    const len = 30 + r() * 60;
    ctx.lineWidth = 1.5 + r() * 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * 0.3, y - 10, x + len * 0.6, y + 10, x + len, y);
    ctx.stroke();
  }
  // glassy sheen
  const sheen = ctx.createLinearGradient(0, 0, W, H);
  sheen.addColorStop(0, "rgba(255,255,255,0.28)");
  sheen.addColorStop(0.35, "rgba(255,255,255,0)");
  sheen.addColorStop(0.65, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(255,255,255,0.18)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);
  // markings
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(43,140,150,0.45)";
  ctx.setLineDash([14, 12]);
  ctx.beginPath();
  ctx.moveTo(0, H / 2);
  ctx.lineTo(W, H / 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(43,140,150,0.45)";
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 7, 0, Math.PI * 2);
  ctx.fill();
  // goal creases: Hops' in coral, yours in lime
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(255,138,87,0.55)";
  ctx.beginPath();
  ctx.arc(W / 2, 0, GOAL_W / 2 + 14, 0, Math.PI);
  ctx.stroke();
  ctx.strokeStyle = "rgba(110,190,40,0.6)";
  ctx.beginPath();
  ctx.arc(W / 2, H, GOAL_W / 2 + 14, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  // rail edge
  rr(ctx, 0, 0, W, H, 26);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,248,234,0.75)";
  ctx.stroke();
  // little lily pads with flowers on the rim corners
  for (const [x, y, a] of [
    [-M * 0.45, -M * 0.45, 0.6],
    [W + M * 0.45, H + M * 0.45, 3.7],
  ] as const) {
    pad(ctx, x, y, 17, a, "#5fbf4a", "#3d8f33");
    flower(ctx, x + 3, y - 2, 7, "#ff8fb4", "#ffe36b");
  }
}

function classicTable(ctx: CanvasRenderingContext2D) {
  // black rail with a silver edge
  rr(ctx, -M, -M, W + 2 * M, H + 2 * M, 30);
  ctx.fillStyle = "#1d1f24";
  ctx.fill();
  rr(ctx, -M + 3, -M + 3, W + 2 * M - 6, H + 2 * M - 6, 27);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#8c9098";
  ctx.stroke();
  for (const y of [-M, H]) {
    ctx.fillStyle = "#000";
    ctx.fillRect(W / 2 - GOAL_W / 2, y - (y < 0 ? 4 : 0), GOAL_W, M + 4);
  }
  ctx.fillStyle = "#f3f5f7";
  rr(ctx, 0, 0, W, H, 14);
  ctx.fill();
  ctx.save();
  ctx.clip();
  // air holes
  ctx.fillStyle = "#c9ced6";
  for (let y = 12; y < H; y += 20)
    for (let x = 12; x < W; x += 20) {
      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  // red centre line and circle, blue lines and creases
  ctx.strokeStyle = "#d2232a";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, H / 2);
  ctx.lineTo(W, H / 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 70, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#1f4fd1";
  for (const y of [H * 0.25, H * 0.75]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(W / 2, 0, GOAL_W / 2 + 12, 0, Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(W / 2, H, GOAL_W / 2 + 12, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function pad(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  notch: number,
  fill: string,
  dark: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(notch);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, r, 0.28, Math.PI * 2 - 0.28);
  ctx.closePath();
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  g.addColorStop(0, fill);
  g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = "rgba(20,60,20,0.35)";
  ctx.lineWidth = Math.max(1, r * 0.05);
  for (let i = 1; i < 8; i++) {
    const a = 0.28 + (i / 8) * (Math.PI * 2 - 0.56);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86);
    ctx.stroke();
  }
  ctx.restore();
}

function flower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  petal: string,
  heart: string,
) {
  ctx.fillStyle = petal;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(
      x + Math.cos(a) * r * 0.55,
      y + Math.sin(a) * r * 0.55,
      r * 0.55,
      r * 0.32,
      a,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.fillStyle = heart;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.35, 0, Math.PI * 2);
  ctx.fill();
}

/** One frame: table, effects, teach marks, mallets and puck. */
export function drawFrame(ctx: CanvasRenderingContext2D, o: DrawOpts) {
  const cv = ctx.canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(
    tableLayer(o.look, o.k, o.landscape, cv.width, cv.height, o.logo),
    0,
    0,
  );
  worldTransform(ctx, o.k, o.landscape);
  const st = o.st;
  const lake = o.look === "lake";

  // the coach's marks under everything that moves
  if (o.tip) tipMarks(ctx, o, lake);

  // trail
  if (o.trail.length > 1 && !o.reduced) {
    for (let i = 0; i < o.trail.length; i++) {
      const t = o.trail[i];
      const a = (i + 1) / o.trail.length;
      ctx.fillStyle = lake
        ? `rgba(255,255,255,${0.32 * a})`
        : `rgba(255,212,0,${0.25 * a})`;
      ctx.beginPath();
      ctx.arc(t.x, t.y, PUCK_R * (0.45 + 0.5 * a), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // effects
  for (const f of o.fx) {
    const a = 1 - f.life / f.max;
    if (f.kind === "ring") {
      ctx.strokeStyle = f.color;
      ctx.globalAlpha = a * 0.8;
      ctx.lineWidth = 4 * a + 1;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * (1 - a * 0.7), 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = f.color;
      ctx.globalAlpha = Math.min(1, a * 1.5);
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * (0.4 + 0.6 * a), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // mallets
  for (const seat of [0, 1] as const) {
    const m = st.m[seat];
    const sq = o.squash.m[seat];
    const scale = 1 + 0.08 * sq;
    // shadow
    ctx.fillStyle = "rgba(4,40,48,0.22)";
    ctx.beginPath();
    ctx.ellipse(m.x + 5, m.y + 7, MALLET_R, MALLET_R * 0.92, 0, 0, Math.PI * 2);
    ctx.fill();
    const R = MALLET_R * scale;
    if (lake) {
      // the notch faces the player's own goal
      const notch = seat === 0 ? Math.PI / 2 : -Math.PI / 2;
      pad(
        ctx,
        m.x,
        m.y,
        R,
        notch,
        seat === 0 ? "#b6ef5a" : "#7ed06a",
        seat === 0 ? "#4f9e2c" : "#2f7f45",
      );
      ctx.lineWidth = 4;
      ctx.strokeStyle = seat === 0 ? "#c8f53b" : "#ff8a57";
      ctx.beginPath();
      ctx.arc(m.x, m.y, R + 1, 0, Math.PI * 2);
      ctx.stroke();
      if (seat === 1 && !o.twoP) frogKnob(ctx, m.x, m.y, R * 0.42, st.puck);
      else
        flower(
          ctx,
          m.x,
          m.y,
          R * 0.5,
          seat === 0 ? "#ff8fb4" : "#ffc35a",
          seat === 0 ? "#ffe36b" : "#fff3c4",
        );
    } else {
      const base = seat === 0 ? "#d2232a" : "#1f4fd1";
      const dark = seat === 0 ? "#8e1016" : "#122f80";
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.arc(m.x, m.y, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = base;
      ctx.beginPath();
      ctx.arc(m.x, m.y, R * 0.86, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.arc(m.x, m.y, R * 0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = base;
      ctx.beginPath();
      ctx.arc(m.x - R * 0.06, m.y - R * 0.06, R * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.arc(m.x - R * 0.16, m.y - R * 0.18, R * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // puck (hidden while it sits in a goal)
  const p = st.puck;
  if (p.y > -PUCK_R && p.y < H + PUCK_R) {
    ctx.fillStyle = "rgba(4,40,48,0.25)";
    ctx.beginPath();
    ctx.ellipse(p.x + 3, p.y + 5, PUCK_R, PUCK_R * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(p.x, p.y);
    const sq = o.squash.puck;
    if (sq.t > 0) {
      const a = Math.atan2(sq.ny, sq.nx);
      ctx.rotate(a);
      ctx.scale(1 - 0.22 * sq.t, 1 + 0.12 * sq.t);
      ctx.rotate(-a);
    }
    if (lake) {
      const g = ctx.createRadialGradient(
        -PUCK_R * 0.35,
        -PUCK_R * 0.4,
        PUCK_R * 0.1,
        0,
        0,
        PUCK_R,
      );
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.55, "#f4ece0");
      g.addColorStop(1, "#cbbfae");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, PUCK_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,170,200,0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, PUCK_R * 0.7, 0.3, 1.6);
      ctx.stroke();
      ctx.strokeStyle = "rgba(120,100,80,0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, PUCK_R - 0.8, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#c79a00";
      ctx.beginPath();
      ctx.arc(0, 0, PUCK_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd400";
      ctx.beginPath();
      ctx.arc(0, 0, PUCK_R * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function frogKnob(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  look: { x: number; y: number },
) {
  const g = ctx.createRadialGradient(
    x - r * 0.3,
    y - r * 0.3,
    r * 0.1,
    x,
    y,
    r,
  );
  g.addColorStop(0, "#b8f06a");
  g.addColorStop(1, "#4fa83a");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  // two eyes that follow the pearl
  const a = Math.atan2(look.y - y, look.x - x);
  for (const side of [-1, 1]) {
    const ex = x + side * r * 0.55;
    const ey = y - r * 0.15;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0a1f2b";
    ctx.beginPath();
    ctx.arc(
      ex + Math.cos(a) * r * 0.16,
      ey + Math.sin(a) * r * 0.16,
      r * 0.2,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
}

function tipMarks(ctx: CanvasRenderingContext2D, o: DrawOpts, lake: boolean) {
  const tip = o.tip!;
  const pulse = o.reduced ? 0.5 : 0.5 + 0.5 * Math.sin(o.now / 180);
  const col = lake ? "rgba(200,245,59," : "rgba(20,160,60,";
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
    // bounce point and arrow head at the goal
    if (tip.path.length === 3) {
      ctx.fillStyle = `${col}1)`;
      ctx.beginPath();
      ctx.arc(tip.path[1].x, tip.path[1].y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    const a = tip.path[tip.path.length - 2];
    const b = tip.path[tip.path.length - 1];
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.fillStyle = `${col}1)`;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(
      b.x - Math.cos(ang - 0.45) * 26,
      b.y - Math.sin(ang - 0.45) * 26,
    );
    ctx.lineTo(
      b.x - Math.cos(ang + 0.45) * 26,
      b.y - Math.sin(ang + 0.45) * 26,
    );
    ctx.closePath();
    ctx.fill();
  }
  // where to put your lily pad
  ctx.fillStyle = `${col}${0.16 + 0.12 * pulse})`;
  ctx.beginPath();
  ctx.arc(tip.spot.x, tip.spot.y, MALLET_R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `${col}0.95)`;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(tip.spot.x, tip.spot.y, MALLET_R + 4 + 4 * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

/** Advance the effects by k frames (60 fps units). */
export function stepFx(fx: Fx[], k: number): Fx[] {
  for (const f of fx) {
    f.life += k;
    f.x += f.vx * k;
    f.y += f.vy * k;
    f.vx *= 0.9;
    f.vy *= 0.9;
  }
  return fx.filter((f) => f.life < f.max);
}

/** Splash droplets and a ring where the puck was struck. */
export function hitFx(
  x: number,
  y: number,
  power: number,
  look: Look,
  reduced: boolean,
): Fx[] {
  const out: Fx[] = [];
  const n = reduced ? 3 : Math.min(14, 4 + Math.round(power / 140));
  const colors =
    look === "lake"
      ? ["#ffffff", "#bff3ff", "#c8f53b"]
      : ["#ffffff", "#ffd400"];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 2 + Math.random() * (2 + power / 300);
    out.push({
      kind: "drop",
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 18 + Math.random() * 14,
      size: 3 + Math.random() * 4,
      color: colors[i % colors.length],
    });
  }
  out.push({
    kind: "ring",
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 22,
    size: 30 + power / 30,
    color: look === "lake" ? "#ffffff" : "#ffd400",
  });
  return out;
}

/** A big splash in a goal mouth. */
export function goalFx(
  x: number,
  top: boolean,
  look: Look,
  reduced: boolean,
): Fx[] {
  const out: Fx[] = [];
  const y = top ? 0 : H;
  const n = reduced ? 6 : 34;
  const colors =
    look === "lake"
      ? ["#ffffff", "#8fe8ff", "#c8f53b", "#ff8fb4"]
      : ["#ffffff", "#ffd400", "#d2232a"];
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
    out.push({
      kind: "ring",
      x,
      y,
      vx: 0,
      vy: 0,
      life: -i * 6,
      max: 34,
      size: 70 + i * 40,
      color: look === "lake" ? "#ffffff" : "#d2232a",
    });
  return out;
}
