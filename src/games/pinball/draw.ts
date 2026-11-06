/**
 * Drawing the Midnight Lake table on a canvas, in table units (560 × 1000). The parts that never move
 * are drawn once into an offscreen canvas per size; lamps, targets, bumpers, flippers, ramps and balls
 * are drawn every frame on top.
 */
import {
  ARCH,
  ARCH_PTS,
  BAY_BUMPERS,
  BAY_FLOOR,
  BAY_WALL,
  BUBBLE,
  BUMPERS,
  CX,
  DROP_W,
  DROP_Y,
  DROPS,
  FLIP,
  INNER_PTS,
  KICK,
  LANE,
  LANE_POSTS,
  LANE_Y,
  LANES,
  MISSION_GOAL,
  MOON_X,
  MOONS,
  PIVOTS,
  R,
  RAMP_MOUTHS,
  RAMPS,
  RORBIT,
  SEPARATOR,
  SLING,
  SPINNER,
  TH,
  TW,
  WHIRL,
  ballSaveOn,
  canLaunch,
  missionOf,
  rampLift,
  whirlOpen,
  type Game,
} from "./engine";
import type { Aim } from "./teach";
import { drawLogoBadge } from "../shared/sponsorDraw";

export type Fx = {
  bump: number[];
  bay: number[];
  bubble: number;
  sling: number[];
  moon: number[];
  lane: number[];
  drop: number[];
  whirl: number;
  spin: number;
  spinN: number;
  ramp: number[];
  flip: number;
  popups: {
    x: number;
    y: number;
    text: string;
    t0: number;
    big?: boolean;
    color?: string;
  }[];
  /** Plunger pull, 0–1. */
  pull: number;
  /** Kept for the component's cheers (the table itself has no mascot). */
  hopAt: number;
  hopMood: "idle" | "happy" | "win" | "nervous" | "lost";
  trail: { x: number; y: number }[][];
};

export const newFx = (): Fx => ({
  bump: [0, 0, 0],
  bay: [0, 0, 0],
  bubble: 0,
  sling: [0, 0],
  moon: [0, 0, 0, 0],
  lane: [0, 0, 0, 0],
  drop: [0, 0, 0],
  whirl: 0,
  spin: 0,
  spinN: 0,
  ramp: [0, 0],
  flip: 0,
  popups: [],
  pull: 0,
  hopAt: 0,
  hopMood: "idle",
  trail: [],
});

export type Imgs = Partial<Record<Fx["hopMood"], HTMLImageElement>>;

const C = {
  cabinet: "#0b161c",
  cabinetRim: "#17303b",
  cream: "#f5efdc",
  ink: "#0b161c",
  lime: "#c8f03c",
  teal: "#2bb5b0",
  aqua: "#7fe7d6",
  sky: "#9fe0ff",
  orange: "#e3862b",
  amber: "#ffb46b",
  unlit: "#173a4a",
  unlitText: "#7fa3ad",
  metalA: "#f4f7f9",
  metalB: "#a9b6c0",
};
const TAU = Math.PI * 2;
const mx = (x: number) => 2 * CX - x;

/* ---------------- shared bits ---------------- */

function polyline(ctx: CanvasRenderingContext2D, pts: number[][]) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
}

/** A metal guide rail: dark edge, bright face. */
function rail(ctx: CanvasRenderingContext2D, pts: number[][], w = 5) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  polyline(ctx, pts);
  ctx.strokeStyle = "rgba(0,0,0,0.45)";
  ctx.lineWidth = w + 3;
  ctx.stroke();
  const gr = ctx.createLinearGradient(0, 0, TW, TH);
  gr.addColorStop(0, C.metalA);
  gr.addColorStop(0.5, C.metalB);
  gr.addColorStop(1, "#e3e9ee");
  ctx.strokeStyle = gr;
  ctx.lineWidth = w;
  ctx.stroke();
}

function post(ctx: CanvasRenderingContext2D, x: number, y: number, r = 6) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = C.cream;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
}

function glow(ctx: CanvasRenderingContext2D, color: string, blur: number) {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
}

function lamp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  on: boolean,
  color: string,
  label?: string,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  if (on) {
    glow(ctx, color, r * 1.8);
    ctx.fillStyle = color;
  } else ctx.fillStyle = C.unlit;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
  if (label) {
    ctx.fillStyle = on ? C.ink : C.unlitText;
    ctx.font = `800 ${Math.round(r * 1.05)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, y + 0.5);
  }
  ctx.restore();
}

/** An arrow insert pointing at a shot (ang 0 = up). */
function arrow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ang: number,
  on: boolean,
  color: string,
  now: number,
  blink = true,
) {
  const lit = on && (!blink || Math.floor(now / 220) % 2 === 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(12, 6);
  ctx.lineTo(4, 4);
  ctx.lineTo(4, 14);
  ctx.lineTo(-4, 14);
  ctx.lineTo(-4, 4);
  ctx.lineTo(-12, 6);
  ctx.closePath();
  if (lit) {
    glow(ctx, color, 14);
    ctx.fillStyle = color;
  } else ctx.fillStyle = on ? "#3c5560" : C.unlit;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
  ctx.restore();
}

/* ---------------- the parts that never move ---------------- */

function playfieldPath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(24, TH + 4);
  for (const [x, y] of ARCH_PTS) ctx.lineTo(x, y);
  ctx.lineTo(536, TH + 4);
  ctx.closePath();
}

/** A tiny deterministic random for the painted stars. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function drawStatic(ctx: CanvasRenderingContext2D) {
  // cabinet
  ctx.fillStyle = C.cabinet;
  ctx.beginPath();
  ctx.roundRect(0, 0, TW, TH, 38);
  ctx.fill();
  ctx.fillStyle = C.cabinetRim;
  ctx.beginPath();
  ctx.roundRect(8, 8, TW - 16, TH - 16, 32);
  ctx.fill();

  ctx.save();
  playfieldPath(ctx);
  ctx.clip();
  // the lake at night
  const sky = ctx.createLinearGradient(0, 0, 0, TH);
  sky.addColorStop(0, "#081631");
  sky.addColorStop(0.42, "#10305a");
  sky.addColorStop(0.78, "#11566a");
  sky.addColorStop(1, "#167a76");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, TW, TH);
  const rand = rng(7);
  for (let k = 0; k < 60; k++) {
    const x = 30 + rand() * 500;
    const y = 50 + rand() * 380;
    ctx.fillStyle = `rgba(245,239,220,${0.25 + rand() * 0.55})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.8 + rand() * 0.9, 0, TAU);
    ctx.fill();
  }
  // the moon
  const mg = ctx.createRadialGradient(392, 176, 4, 392, 176, 52);
  mg.addColorStop(0, "rgba(255,246,216,0.5)");
  mg.addColorStop(1, "rgba(255,246,216,0)");
  ctx.fillStyle = mg;
  ctx.fillRect(330, 110, 124, 130);
  ctx.fillStyle = "rgba(245,239,220,0.92)";
  ctx.beginPath();
  ctx.arc(392, 176, 20, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "rgba(230,220,191,0.8)";
  ctx.beginPath();
  ctx.arc(399, 171, 4, 0, TAU);
  ctx.fill();
  // far shore
  ctx.fillStyle = "rgba(10,36,64,0.75)";
  ctx.beginPath();
  ctx.moveTo(24, 520);
  ctx.bezierCurveTo(90, 470, 150, 500, 210, 470);
  ctx.bezierCurveTo(270, 440, 330, 480, 390, 455);
  ctx.bezierCurveTo(440, 435, 500, 470, 540, 450);
  ctx.lineTo(540, 560);
  ctx.lineTo(24, 560);
  ctx.fill();
  ctx.fillStyle = "rgba(12,47,74,0.7)";
  ctx.beginPath();
  ctx.moveTo(24, 540);
  ctx.bezierCurveTo(120, 520, 200, 545, 300, 525);
  ctx.bezierCurveTo(380, 510, 470, 540, 540, 525);
  ctx.lineTo(540, 580);
  ctx.lineTo(24, 580);
  ctx.fill();
  // moonlight on the water
  [
    [640, 46],
    [670, 34],
    [700, 52],
    [734, 28],
    [764, 40],
    [796, 22],
  ].forEach(([y, w], i) => {
    ctx.fillStyle = `rgba(245,239,220,${0.16 - i * 0.02})`;
    ctx.beginPath();
    ctx.roundRect(330 - w / 2, y, w, 4, 2);
    ctx.fill();
  });
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 2;
  for (const [x, y, rx, ry] of [
    [300, 690, 60, 10],
    [210, 800, 46, 8],
    [300, 880, 54, 8],
  ]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    ctx.stroke();
  }
  // reeds
  ctx.strokeStyle = "#0a3a3c";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (const [x0, h, b] of [
    [30, 120, 8],
    [40, 150, -6],
    [52, 100, 10],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x0, TH);
    ctx.quadraticCurveTo(x0 + b, TH - h * 0.6, x0 + b * 1.6, TH - h);
    ctx.stroke();
  }
  // Reed Bay: a darker pool with a glowing rim
  ctx.fillStyle = "rgba(10,42,74,0.55)";
  polyline(ctx, [
    [24, 300],
    [68, 300],
    ...BAY_WALL.slice(0, -1),
    ...BAY_FLOOR.slice().reverse(),
  ]);
  ctx.closePath();
  ctx.fill();
  // the shooter lane's dark channel
  ctx.fillStyle = "rgba(6,18,26,0.55)";
  ctx.fillRect(LANE.x0, 330, LANE.x1 - LANE.x0, TH - 330);
  // the Whirlpool's basin
  const wg = ctx.createRadialGradient(WHIRL.x, WHIRL.y, 4, WHIRL.x, WHIRL.y, 52);
  wg.addColorStop(0, "#03101f");
  wg.addColorStop(0.35, "#0b3352");
  wg.addColorStop(1, "rgba(43,181,176,0.12)");
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.arc(WHIRL.x, WHIRL.y, 52, 0, TAU);
  ctx.fill();
  ctx.restore();

  // walls and rails
  rail(ctx, ARCH_PTS, 6);
  rail(ctx, [
    [24, ARCH.y],
    [24, TH],
  ], 6);
  rail(ctx, [
    [536, ARCH.y],
    [536, TH],
  ], 6);
  rail(ctx, [
    [LANE.x0, LANE.top],
    [LANE.x0, TH],
  ]);
  rail(ctx, INNER_PTS);
  rail(ctx, [
    [RORBIT.x, RORBIT.top],
    [RORBIT.x, RORBIT.bottom],
  ]);
  // Reed Bay's wall glows
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const pts of [BAY_WALL.slice(0, -4), BAY_FLOOR]) {
    polyline(ctx, pts);
    ctx.strokeStyle = "rgba(86,200,255,0.25)";
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.strokeStyle = C.sky;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.restore();
  rail(ctx, BAY_WALL.slice(-4));
  for (const side of [0, 1]) {
    const pts = side ? SEPARATOR.map(([x, y]) => [mx(x), y]) : SEPARATOR;
    rail(ctx, pts);
    rail(ctx, [
      [side ? mx(92) : 92, 700],
      [side ? mx(92) : 92, 812],
    ]);
    rail(ctx, [
      [side ? mx(92) : 92, 726],
      [side ? mx(SLING.a[0]) : SLING.a[0], SLING.a[1]],
    ], 3);
  }
  // ramp mouths
  for (const m of RAMP_MOUTHS) {
    rail(ctx, [m[0], m[1]]);
    rail(ctx, [m[2], m[3]]);
  }
  // top lane posts
  for (const x of LANE_POSTS) {
    rail(ctx, [
      [x, 116],
      [x, 156],
    ], 6);
    ctx.fillStyle = "rgba(245,239,220,0.45)";
    ctx.beginPath();
    ctx.arc(x + 21, 134, 3.5, 0, TAU);
    ctx.fill();
  }
  // rubber posts and wall ends
  for (const [x, y] of [
    [68, 404],
    [458, 184],
    [RORBIT.x, RORBIT.top],
    [RORBIT.x, RORBIT.bottom],
    [56, 700],
    [mx(56), 700],
    [92, 812],
    [mx(92), 812],
    [mx(92), 700],
  ])
    post(ctx, x, y, 5.5);
  // rubber bumps along the orbit
  for (const [x, y] of [
    [84, 170],
    [110, 138],
    [150, 110],
    [474, 214],
    [484, 262],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, TAU);
    ctx.fillStyle = C.cream;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = C.orange;
    ctx.stroke();
  }
  // slingshot bodies (the kicking rubber is drawn live)
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? mx(x) : x);
    const [a, b, c] = [SLING.a, SLING.b, SLING.c];
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(X(a[0]), a[1]);
    ctx.lineTo(X(b[0]), b[1]);
    ctx.lineTo(X(c[0]), c[1]);
    ctx.closePath();
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.translate(3, 5);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(X(a[0]), a[1]);
    ctx.lineTo(X(b[0]), b[1]);
    ctx.lineTo(X(c[0]), c[1]);
    ctx.closePath();
    ctx.fillStyle = C.orange;
    ctx.fill();
    ctx.lineJoin = "round";
    ctx.lineWidth = 4;
    ctx.strokeStyle = C.cream;
    ctx.stroke();
    for (const [x, y] of [a, b, c]) post(ctx, X(x), y, 5);
  }
  // the lighthouse on its platform at the top of the right ramp
  ctx.save();
  ctx.beginPath();
  ctx.arc(452, 308, 30, 0, TAU);
  ctx.fillStyle = C.cabinet;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = C.metalB;
  ctx.stroke();
  ctx.fillStyle = C.cream;
  ctx.beginPath();
  ctx.moveTo(444, 326);
  ctx.lineTo(448, 290);
  ctx.lineTo(456, 290);
  ctx.lineTo(460, 326);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = C.orange;
  ctx.fillRect(447, 298, 10, 5);
  ctx.fillRect(447, 310, 10, 5);
  ctx.beginPath();
  ctx.moveTo(445, 290);
  ctx.lineTo(452, 280);
  ctx.lineTo(459, 290);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // the plunger's spring housing
  ctx.fillStyle = C.metalB;
  ctx.fillRect(LANE.ball - 12, TH - 30, 24, 8);
  // apron
  ctx.fillStyle = C.cabinet;
  ctx.beginPath();
  ctx.moveTo(24, 966);
  ctx.lineTo(200, 966);
  ctx.lineTo(236, TH);
  ctx.lineTo(24, TH);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(LANE.x0, 966);
  ctx.lineTo(320, 966);
  ctx.lineTo(284, TH);
  ctx.lineTo(LANE.x0, TH);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(245,239,220,0.7)";
  ctx.font = "800 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("G A M E L A K E", 110, 984);
}

/* ---------------- moving parts ---------------- */

function lantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  flash: number,
  warm: boolean,
) {
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.arc(x + 3, y + 5, r + 3, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r + 3, 0, TAU);
  ctx.fillStyle = "#0a1a2a";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = flash > 0 ? "#ffffff" : C.teal;
  ctx.stroke();
  const s = 1 + 0.12 * flash;
  const rr = (r - 5) * s;
  const gr = ctx.createRadialGradient(x - rr * 0.3, y - rr * 0.35, 1, x, y, rr);
  if (warm) {
    gr.addColorStop(0, "#fffbe6");
    gr.addColorStop(0.45, "#ffd76a");
    gr.addColorStop(1, C.orange);
  } else {
    gr.addColorStop(0, "#f1fff6");
    gr.addColorStop(0.45, C.aqua);
    gr.addColorStop(1, "#1f9f98");
  }
  glow(ctx, warm ? "#ffd76a" : C.aqua, 10 + flash * 16);
  ctx.fillStyle = gr;
  ctx.beginPath();
  ctx.arc(x, y, rr, 0, TAU);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, rr * 0.45, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.beginPath();
  ctx.arc(x - rr * 0.28, y - rr * 0.32, rr * 0.18, 0, TAU);
  ctx.fill();
  ctx.restore();
  if (flash > 0) {
    ctx.strokeStyle = `rgba(255,255,255,${0.8 * flash})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r + 6 + (1 - flash) * 14, 0, TAU);
    ctx.stroke();
  }
}

function flipperShape(ctx: CanvasRenderingContext2D, f: number, ang: number) {
  const pv = PIVOTS[f];
  ctx.save();
  ctx.translate(pv.x, pv.y);
  ctx.rotate(ang);
  const { L, r1, r2 } = FLIP;
  const path = () => {
    ctx.beginPath();
    ctx.arc(0, 0, r1, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.lineTo(L, -r2);
    ctx.arc(L, 0, r2, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
  };
  ctx.save();
  ctx.translate(3, 5);
  path();
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fill();
  ctx.restore();
  path();
  const gr = ctx.createLinearGradient(0, -r1, 0, r1);
  gr.addColorStop(0, "#e2ff7a");
  gr.addColorStop(1, "#a6d21c");
  ctx.fillStyle = gr;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = C.cream;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, TAU);
  ctx.fillStyle = C.ink;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.cream;
  ctx.stroke();
  ctx.restore();
}

function ball(ctx: CanvasRenderingContext2D, x: number, y: number, lift = 0) {
  const r = R * (1 + lift * 0.18);
  const off = 3 + lift * 9;
  ctx.fillStyle = `rgba(0,0,0,${0.3 - lift * 0.1})`;
  ctx.beginPath();
  ctx.ellipse(x + off, y + off * 1.5, r, r * 0.8, 0, 0, TAU);
  ctx.fill();
  const gr = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, 1, x, y, r * 1.05);
  gr.addColorStop(0, "#ffffff");
  gr.addColorStop(0.35, "#d9e3ea");
  gr.addColorStop(0.75, "#7b8b97");
  gr.addColorStop(1, "#3b4852");
  ctx.fillStyle = gr;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

/** A ramp: shadow, body and rails. The Reed Bay ramp is a blue chute, the Lighthouse ramp clear plastic then a wire. */
function drawRamp(ctx: CanvasRenderingContext2D, i: number, flash: number) {
  const rp = RAMPS[i];
  const pts = rp.pts;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (i === 0) {
    ctx.save();
    ctx.translate(7, 10);
    polyline(ctx, pts);
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 34;
    ctx.stroke();
    ctx.restore();
    polyline(ctx, pts);
    ctx.strokeStyle = flash > 0 ? "#ffffff" : C.sky;
    ctx.lineWidth = 34;
    ctx.stroke();
    ctx.strokeStyle = "#2a5d8a";
    ctx.lineWidth = 26;
    ctx.stroke();
    ctx.setLineDash([5, 11]);
    ctx.strokeStyle = "rgba(191,233,255,0.7)";
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    const k = 11; // the plastic part, up to the lighthouse
    const plastic = pts.slice(0, k + 1);
    const wire = pts.slice(k + 1);
    ctx.save();
    ctx.translate(7, 10);
    polyline(ctx, plastic);
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 28;
    ctx.stroke();
    ctx.restore();
    polyline(ctx, plastic);
    ctx.strokeStyle = flash > 0 ? "rgba(255,255,255,0.8)" : "rgba(191,246,238,0.5)";
    ctx.lineWidth = 28;
    ctx.stroke();
    ctx.strokeStyle = "rgba(15,59,85,0.55)";
    ctx.lineWidth = 19;
    ctx.stroke();
    // the wire return: two thin rails
    polyline(ctx, wire);
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 15;
    ctx.stroke();
    ctx.strokeStyle = C.metalB;
    ctx.lineWidth = 13;
    ctx.stroke();
    ctx.strokeStyle = "#0d2a46";
    ctx.lineWidth = 7;
    ctx.stroke();
  }
  ctx.restore();
}

/** Everything that moves or lights up, on top of the static layer. */
export function drawDynamic(
  ctx: CanvasRenderingContext2D,
  g: Game,
  fx: Fx,
  now: number,
  _imgs: Imgs,
  launchHint: boolean,
  /** Sponsor logo for the bumper centres (gamelake.com only). */
  logo?: HTMLImageElement | null,
) {
  const fade = (t: number, ms: number) => Math.max(0, 1 - (now - t) / ms);
  const blink = (ms = 220) => Math.floor(now / ms) % 2 === 0;
  const mission = missionOf(g);
  const final = mission === "final";

  /* shooter lane chevrons: they fill as the plunger is pulled */
  {
    const n = 15;
    const lit = fx.pull > 0 ? Math.round(fx.pull * n) : launchHint ? Math.floor(now / 90) % (n + 4) : 0;
    for (let k = 0; k < n; k++) {
      const y = 880 - k * 37;
      const on = k < lit;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(501, y + 14);
      ctx.lineTo(515, y);
      ctx.lineTo(529, y + 14);
      ctx.lineTo(529, y + 23);
      ctx.lineTo(515, y + 9);
      ctx.lineTo(501, y + 23);
      ctx.closePath();
      if (on) {
        const hue = k / n;
        const col = hue < 0.5 ? C.orange : hue < 0.8 ? "#ffb43d" : "#ffe36a";
        glow(ctx, col, 10);
        ctx.fillStyle = col;
      } else ctx.fillStyle = "#24323a";
      ctx.fill();
      ctx.restore();
    }
  }

  /* inserts */
  const skillOn = (g.saveArm > 0 && canLaunch(g)) || g.tick < g.skillUntil;
  LANES.forEach((x, i) => {
    const flash = fade(fx.lane[i], 400) > 0;
    lamp(ctx, x, 192, 12, g.lanes[i] || flash, C.lime, "LAKE"[i]);
    if (skillOn && i === g.skill && blink()) lamp(ctx, x, 192, 12, true, C.amber, "LAKE"[i]);
  });
  // the mission ring round the Whirlpool
  {
    const goal = MISSION_GOAL[mission];
    const on = Math.round((16 * g.mProg) / goal);
    for (let k = 0; k < 16; k++) {
      const a = -Math.PI / 2 + (k * TAU) / 16;
      const lit = k < on || (final && blink(300) && k === on);
      lamp(ctx, WHIRL.x + 62 * Math.cos(a), WHIRL.y + 62 * Math.sin(a), 5.5, lit, final ? C.amber : C.lime);
    }
  }
  // lock lamps under the Whirlpool
  for (let k = 0; k < 3; k++) {
    const on = g.multiball || k < g.locks;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(WHIRL.x - 36 + k * 26, 590, 20, 8, 4);
    if (on) {
      glow(ctx, C.lime, 10);
      ctx.fillStyle = C.lime;
    } else ctx.fillStyle = C.unlit;
    ctx.fill();
    ctx.restore();
  }
  // multiplier ladder
  [2, 3, 4, 5].forEach((n, k) => lamp(ctx, 211 + k * 34, 762, 14, g.mult >= n, C.cream, `${n}×`));
  // shot arrows
  arrow(ctx, 202, 556, -0.15, final || g.multiball ? true : mission === "bay", C.sky, now, true);
  arrow(ctx, WHIRL.x, 676, 0, whirlOpen(g) || (g.multiball && g.jackpotLit), g.multiball ? C.lime : C.aqua, now, true);
  arrow(ctx, 368, 566, 0.2, mission === "light" || final || (g.multiball && !g.jackpotLit), C.orange, now, true);
  arrow(ctx, 474, 600, 0.05, final || (g.multiball && !g.jackpotLit), C.lime, now, true);
  // M-O-O-N lamps
  MOONS.forEach((y, i) => lamp(ctx, MOON_X - 26, y, 9, g.moon[i] || fade(fx.moon[i], 300) > 0, C.orange, "MOON"[i]));
  // right kickback
  lamp(ctx, mx(KICK.x) + 2, KICK.y - 26, 7, g.kick[1], C.orange);
  // ball save
  {
    const saving = ballSaveOn(g) || (g.saveArm > 0 && !canLaunch(g));
    const armed = g.saveArm > 0 && canLaunch(g);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(CX - 22, 944, 44, 14, 7);
    if ((saving && blink(250)) || armed) {
      glow(ctx, C.lime, 12);
      ctx.fillStyle = C.lime;
    } else ctx.fillStyle = C.unlit;
    ctx.fill();
    ctx.restore();
  }

  /* the spinner in the left orbit */
  {
    const t = Math.max(0, (now - fx.spin) / 1000);
    const spinning = t < 0.15 * Math.max(1, fx.spinN);
    const ph = spinning ? Math.abs(Math.cos(now / 30)) : 1;
    ctx.fillStyle = C.metalB;
    ctx.fillRect(SPINNER.x - 18, SPINNER.y - 9, 3, 18);
    ctx.fillRect(SPINNER.x + 15, SPINNER.y - 9, 3, 18);
    ctx.fillStyle = C.metalA;
    ctx.fillRect(SPINNER.x - 16, SPINNER.y - 3.5 * ph, 32, 7 * ph + 0.5);
  }

  /* targets */
  DROPS.forEach((x, i) => {
    const down = g.drops[i];
    const t = fade(fx.drop[i], 300);
    ctx.save();
    if (down) {
      ctx.fillStyle = "rgba(90,110,120,0.6)";
      ctx.fillRect(x - DROP_W / 2, DROP_Y - 2, DROP_W, 4);
    } else {
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.fillRect(x - DROP_W / 2 + 2, DROP_Y + 2, DROP_W, 10);
      ctx.fillStyle = t > 0 ? "#ffffff" : C.cream;
      ctx.fillRect(x - DROP_W / 2, DROP_Y - 6, DROP_W, 12);
      ctx.fillStyle = C.orange;
      ctx.fillRect(x - DROP_W / 2, DROP_Y - 6, DROP_W, 4);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(x - DROP_W / 2, DROP_Y - 6, DROP_W, 12);
    }
    ctx.restore();
  });
  MOONS.forEach((y, i) => {
    const t = fade(fx.moon[i], 250);
    ctx.fillStyle = t > 0 ? "#ffffff" : g.moon[i] ? C.amber : C.orange;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(MOON_X - 4 - t * 2, y - 13, 9, 26, 3);
    ctx.fill();
    ctx.stroke();
  });

  /* the Whirlpool */
  {
    const open = whirlOpen(g);
    const t = fade(fx.whirl, 600);
    const rot = now / (open ? 260 : 900);
    ctx.save();
    ctx.translate(WHIRL.x, WHIRL.y);
    for (const [r, o] of [
      [44, 0.35],
      [34, 0.45],
      [24, 0.6],
    ]) {
      ctx.save();
      ctx.rotate(rot * (50 / r));
      ctx.setLineDash([18, 10]);
      ctx.strokeStyle = `rgba(127,231,214,${open ? o : o * 0.4})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, TAU);
    ctx.fillStyle = "#020b14";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = open ? C.lime : C.teal;
    if (open) glow(ctx, C.lime, 12);
    ctx.stroke();
    ctx.restore();
    if (t > 0) {
      ctx.strokeStyle = `rgba(200,240,60,${t})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(WHIRL.x, WHIRL.y, 18 + (1 - t) * 30, 0, TAU);
      ctx.stroke();
    }
  }

  /* bumpers */
  BUMPERS.forEach((b, i) => {
    const t = fade(fx.bump[i], 180);
    lantern(ctx, b.x, b.y, b.r, t, i !== 1);
    // the sponsor's logo badge in the middle; the bumper still flashes around it when hit
    if (logo)
      drawLogoBadge(ctx, logo, b.x, b.y, b.r * 0.55, {
        ring: t > 0 ? `rgba(255,255,255,${0.5 + t / 2})` : C.aqua,
      });
  });
  BAY_BUMPERS.forEach((b, i) => {
    const t = fade(fx.bay[i], 180);
    ctx.save();
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r + 2, 0, TAU);
    ctx.fillStyle = "#0a1a2a";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = t > 0 ? "#ffffff" : "#56c8ff";
    ctx.stroke();
    const rr = (b.r - 4) * (1 + 0.15 * t);
    const gr = ctx.createRadialGradient(b.x - 3, b.y - 3, 1, b.x, b.y, rr);
    gr.addColorStop(0, "#fbffe8");
    gr.addColorStop(0.45, i === 1 ? C.aqua : "#d9f86a");
    gr.addColorStop(1, i === 1 ? "#1f9f98" : "#8fb81a");
    glow(ctx, i === 1 ? C.aqua : C.lime, 8 + t * 14);
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(b.x, b.y, rr, 0, TAU);
    ctx.fill();
    ctx.restore();
  });
  {
    const t = fade(fx.bubble, 220);
    const { x, y, r } = BUBBLE;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, TAU);
    ctx.fillStyle = "#0a1a2a";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = t > 0 ? "#ffffff" : C.aqua;
    ctx.stroke();
    const gb = ctx.createRadialGradient(x - 8, y - 9, 2, x, y, r);
    gb.addColorStop(0, "rgba(255,255,255,0.9)");
    gb.addColorStop(0.5, "rgba(127,231,214,0.35)");
    gb.addColorStop(1, "rgba(43,181,176,0.15)");
    ctx.fillStyle = gb;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.restore();
    lantern(ctx, x, y, 17, t, true);
  }

  /* sling rubbers */
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? mx(x) : x);
    const t = fade(fx.sling[side], 160);
    ctx.lineCap = "round";
    ctx.strokeStyle = t > 0 ? "#ffffff" : C.cream;
    ctx.lineWidth = 5 + t * 2;
    ctx.beginPath();
    const [ax, ay] = [X(SLING.a[0]), SLING.a[1]];
    const [cx, cy] = [X(SLING.c[0]), SLING.c[1]];
    const mxp = (ax + cx) / 2 + (side ? -1 : 1) * t * 5;
    const myp = (ay + cy) / 2 - t * 3;
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(mxp, myp, cx, cy);
    ctx.stroke();
  }

  /* plunger */
  {
    const top = LANE.rest + fx.pull * 30;
    const x = LANE.ball;
    ctx.strokeStyle = "#c9d6d9";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let k = 0; k <= 8; k++) {
      const yy = top + 4 + ((TH - 30 - top - 4) * k) / 8;
      ctx.lineTo(x + (k % 2 ? 10 : -10), yy);
    }
    ctx.stroke();
    ctx.fillStyle = C.orange;
    ctx.beginPath();
    ctx.roundRect(x - 15, top, 30, 8, 2);
    ctx.fill();
  }

  /* flippers */
  flipperShape(ctx, 0, g.fb[0]);
  flipperShape(ctx, 1, g.fb[1]);

  /* balls on the playfield, with a short trail when fast */
  const trailOf = (i: number, x: number, y: number) => {
    const tr = (fx.trail[i] ??= []);
    tr.push({ x, y });
    if (tr.length > 6) tr.shift();
    return tr;
  };
  g.balls.forEach((b, i) => {
    if (b.ramp >= 0) return;
    const tr = trailOf(i, b.x, b.y);
    const sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    if (sp > 1300 && !b.held)
      tr.forEach((q, k) => {
        ctx.fillStyle = `rgba(191,246,238,${0.05 * k})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, R * (0.5 + k * 0.08), 0, TAU);
        ctx.fill();
      });
    ball(ctx, b.x, b.y);
  });

  /* ramps above the playfield, and the balls riding them */
  drawRamp(ctx, 0, fade(fx.ramp[0], 300));
  drawRamp(ctx, 1, fade(fx.ramp[1], 300));
  // the lighthouse's beam sweeps when its ramp is made
  {
    const t = fade(fx.ramp[1], 1600);
    const sweep = t > 0 ? Math.sin(now / 120) * 0.6 : 0;
    ctx.save();
    ctx.translate(452, 284);
    ctx.rotate(Math.PI + sweep);
    ctx.fillStyle = `rgba(255,246,216,${0.18 + 0.4 * t})`;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-90, -22);
    ctx.lineTo(-90, 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  g.balls.forEach((b, i) => {
    if (b.ramp < 0) return;
    trailOf(i, b.x, b.y);
    ball(ctx, b.x, b.y, rampLift(RAMPS[b.ramp], b.rs));
  });
  fx.trail.length = g.balls.length;

  /* score popups */
  fx.popups = fx.popups.filter((q) => now - q.t0 < (q.big ? 1400 : 800));
  for (const q of fx.popups) {
    const age = (now - q.t0) / (q.big ? 1400 : 800);
    ctx.save();
    ctx.globalAlpha = 1 - age * age;
    ctx.translate(q.x, q.y - age * (q.big ? 40 : 30));
    const sc = q.big ? 1 + Math.min(1, age * 6) * 0.2 : 1;
    ctx.scale(sc, sc);
    ctx.font = q.big ? "900 34px system-ui, sans-serif" : "800 16px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = q.big ? 6 : 4;
    ctx.strokeStyle = C.ink;
    ctx.strokeText(q.text, 0, 0);
    ctx.fillStyle = q.color ?? "#ffffff";
    ctx.fillText(q.text, 0, 0);
    ctx.restore();
  }
}

/** "Teach me": a ring on the shot to go for, the traced path to it, the lime spot on the flipper, and FLIP! when it's time. */
export function drawTeach(
  ctx: CanvasRenderingContext2D,
  aim: Aim,
  now: number,
  flipNow: boolean,
  flipWord: string,
) {
  const lime = C.lime;
  const pulse = 0.5 + 0.5 * Math.sin(now / 160);
  ctx.save();
  aim.path.forEach(([x, y], i) => {
    if (i === 0) return;
    ctx.globalAlpha = 0.85 - (0.5 * i) / aim.path.length;
    ctx.fillStyle = lime;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, TAU);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  ctx.strokeStyle = lime;
  ctx.lineWidth = 3.5;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -now / 40;
  ctx.beginPath();
  ctx.arc(aim.target.x, aim.target.y, 26 + pulse * 5, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
  glow(ctx, lime, flipNow ? 22 : 10);
  ctx.fillStyle = lime;
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(aim.spot.x, aim.spot.y, flipNow ? 12 : 7 + pulse * 2, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  if (flipNow) {
    const x = aim.f ? aim.spot.x + 40 : aim.spot.x - 40;
    ctx.font = "900 26px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 6;
    ctx.strokeStyle = C.ink;
    ctx.strokeText(flipWord, x, aim.spot.y - 44);
    ctx.fillStyle = lime;
    ctx.fillText(flipWord, x, aim.spot.y - 44);
  }
  ctx.restore();
}
