/**
 * Drawing the Midnight Lake table on a canvas, in table units (560 × 1000). Every wall is drawn from
 * the engine's own points and thicknesses (engine.ts), so the picture can't disagree with the physics:
 * a rail is exactly as wide as the edge the ball bounces off. The parts that never move are drawn once
 * into an offscreen canvas per size; lamps, targets, bumpers, flippers and balls are drawn every frame.
 */
import {
  ARCH_PTS,
  BAY_AT,
  BAY_BUMPERS,
  BAY_FLOOR,
  BAY_MOUTH,
  BAY_WALL,
  BUMPERS,
  CX,
  DROP_W,
  DROP_Y,
  DROPS,
  FLIP,
  GATE,
  GUIDE,
  KICK,
  LANE,
  LANE_POSTS,
  LANE_Y,
  LANES,
  LEFT_ISLAND,
  LEFT_ORBIT,
  LOOP_AT,
  MISSION_GOAL,
  MOON_X,
  MOONS,
  PIVOTS,
  POST_BOTTOM,
  POST_TOP,
  R,
  RETURN,
  RIGHT_ISLAND,
  RIGHT_ORBIT,
  RORBIT_AT,
  SCOOPS,
  SLING,
  SPINNER,
  T,
  TH,
  TW,
  WHIRL,
  ballSaveOn,
  canLaunch,
  missionOf,
  whirlOpen,
  type Game,
} from "./engine";
import type { Aim } from "./teach";
import { drawLogoBadge } from "../shared/sponsorDraw";

export type Fx = {
  bump: number[];
  bay: number[];
  sling: number[];
  moon: number[];
  lane: number[];
  drop: number[];
  whirl: number;
  spin: number;
  spinN: number;
  /** Shots made: 0 Reed Bay, 1 the Lighthouse lane, 2 the left orbit. */
  shot: number[];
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
  sling: [0, 0],
  moon: [0, 0, 0, 0],
  lane: [0, 0, 0, 0],
  drop: [0, 0, 0],
  whirl: 0,
  spin: 0,
  spinN: 0,
  shot: [0, 0, 0],
  flip: 0,
  popups: [],
  pull: 0,
  hopAt: 0,
  hopMood: "idle",
  trail: [],
});

export type Imgs = Partial<Record<Fx["hopMood"], HTMLImageElement>>;

const C = {
  ink: "#0b161c",
  lime: "#c8f03c",
  aqua: "#7fe7d6",
  amber: "#ffb46b",
  orange: "#e3862b",
  pink: "#ff7aa8",
  red: "#ff5a5a",
  cream: "#f7f3ea",
};
const TAU = Math.PI * 2;
const mx = (x: number) => 2 * CX - x;
const mirror = (pts: number[][]) => pts.map(([x, y]) => [mx(x), y]);

/* ---------------- shared bits ---------------- */

function path(ctx: CanvasRenderingContext2D, pts: number[][], close = false) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
}

function glow(ctx: CanvasRenderingContext2D, color: string, blur: number) {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
}

function noShadow(ctx: CanvasRenderingContext2D) {
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

/** A chrome rail exactly 2·t wide: a soft shadow, a dark edge, a bright face and a highlight. */
function rail(ctx: CanvasRenderingContext2D, pts: number[][], t: number, close = false) {
  const w = 2 * t;
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 6;
  path(ctx, pts, close);
  ctx.strokeStyle = "#4f6d78";
  ctx.lineWidth = w;
  ctx.stroke();
  noShadow(ctx);
  path(ctx, pts, close);
  ctx.strokeStyle = "#c9dbe2";
  ctx.lineWidth = Math.max(1, w - 2.5);
  ctx.stroke();
  ctx.translate(-0.8, -1.4);
  path(ctx, pts, close);
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

/** A chunky guide exactly 2·t wide: chrome edges round a coloured plastic core. */
function guide(ctx: CanvasRenderingContext2D, pts: number[][], t: number, core: string) {
  const w = 2 * t;
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 8;
  path(ctx, pts);
  ctx.strokeStyle = "#3d5863";
  ctx.lineWidth = w;
  ctx.stroke();
  noShadow(ctx);
  path(ctx, pts);
  ctx.strokeStyle = "#dbe8ee";
  ctx.lineWidth = w - 2;
  ctx.stroke();
  path(ctx, pts);
  ctx.strokeStyle = core;
  ctx.lineWidth = w - 6;
  ctx.stroke();
  ctx.translate(-1, -2);
  path(ctx, pts);
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

/** A silver post marking where a wall ends. */
function post(ctx: CanvasRenderingContext2D, x: number, y: number, r = 6.5) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 4;
  const g = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, r + 1);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(1, "#7f98a2");
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
}

/** A sunken floor under glass (orbit lanes, the shooter lane, the outlanes). */
function floor(ctx: CanvasRenderingContext2D, pts: number[][], top: string, bottom: string) {
  path(ctx, pts, true);
  const g = ctx.createLinearGradient(0, 0, 0, TH);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  path(ctx, pts, true);
  ctx.clip();
  glow(ctx, "rgba(0,0,0,0.9)", 14);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  path(ctx, pts, true);
  ctx.stroke();
  ctx.restore();
}

/** A round light insert, lit or dark, with an optional label. */
function lamp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  on: boolean,
  color: string,
  label?: string,
  ink = "#2b2100",
) {
  ctx.save();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
  g.addColorStop(0, on ? "#ffffff" : "#3a6170");
  g.addColorStop(0.55, on ? color : "#1d4150");
  g.addColorStop(1, on ? color : "#10303b");
  if (on) glow(ctx, color, r * 1.6);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = g;
  ctx.fill();
  noShadow(ctx);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.stroke();
  if (label) {
    ctx.font = `900 ${Math.round(r * 1.15)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = on ? ink : "#6f97a3";
    ctx.fillText(label, x, y + 0.5);
  }
  ctx.beginPath();
  ctx.ellipse(x - r * 0.25, y - r * 0.45, r * 0.5, r * 0.22, -0.4, 0, TAU);
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fill();
  ctx.restore();
}

/** A chevron insert pointing along `ang` (radians, 0 = right). */
function chevron(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ang: number,
  on: boolean,
  color: string,
  s = 1,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.scale(s, s);
  path(
    ctx,
    [
      [-9, -11],
      [4, 0],
      [-9, 11],
      [-2, 11],
      [11, 0],
      [-2, -11],
    ],
    true,
  );
  const g = ctx.createLinearGradient(-9, -10, 9, 10);
  g.addColorStop(0, on ? "#fbffe0" : "#2b5260");
  g.addColorStop(1, on ? color : "#183843");
  if (on) glow(ctx, color, 16);
  ctx.fillStyle = g;
  ctx.fill();
  noShadow(ctx);
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

/** A triangle insert pointing up. */
function tri(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, c1: string, c2: string, on: boolean) {
  ctx.save();
  path(
    ctx,
    [
      [x, y - s],
      [x + s * 1.1, y + s * 0.75],
      [x - s * 1.1, y + s * 0.75],
    ],
    true,
  );
  const g = ctx.createLinearGradient(x, y - s, x, y + s);
  g.addColorStop(0, on ? "#fffbe0" : "#2f5866");
  g.addColorStop(0.5, on ? c1 : "#1e4452");
  g.addColorStop(1, on ? c2 : "#163642");
  if (on) glow(ctx, c1, 18);
  ctx.fillStyle = g;
  ctx.fill();
  noShadow(ctx);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.stroke();
  ctx.restore();
}

/** A tiny deterministic random for the painted water. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** The playfield's outline (cabinet walls and arch). */
function playfieldPath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(24, TH + 4);
  for (const [x, y] of ARCH_PTS) ctx.lineTo(x, y);
  ctx.lineTo(536, TH + 4);
  ctx.closePath();
}

/** Reed Bay's floor area: from the island along its walls to the mouth. */
const BAY_AREA: number[][] = [[90, BAY_WALL[0][1]], ...BAY_WALL, BAY_MOUTH.a, BAY_FLOOR[0]];
/** Outlane floors (left; mirrored for the right). */
const OUTLANE: number[][] = [
  [24, GUIDE[0][1] - 10],
  [GUIDE[0][0], GUIDE[0][1] - 10],
  [GUIDE[0][0], TH + 4],
  [24, TH + 4],
];

/* ---------------- the parts that never move ---------------- */

export function drawStatic(ctx: CanvasRenderingContext2D) {
  const rnd = rng(11);
  // cabinet
  let g = ctx.createLinearGradient(0, 0, TW, 0);
  g.addColorStop(0, "#152a33");
  g.addColorStop(0.5, "#0b161c");
  g.addColorStop(1, "#152a33");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(0, 0, TW, TH, 30);
  ctx.fill();
  ctx.save();
  playfieldPath(ctx);
  ctx.lineWidth = 28;
  ctx.strokeStyle = "#1d3a47";
  ctx.stroke();
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#2c5666";
  ctx.stroke();
  ctx.restore();

  ctx.save();
  playfieldPath(ctx);
  ctx.clip();
  // the lake: deep water, a fan of light from the flippers, soft caustics and ripples
  g = ctx.createLinearGradient(0, 0, 0, TH);
  g.addColorStop(0, "#0b2a4d");
  g.addColorStop(0.4, "#0f4a68");
  g.addColorStop(0.8, "#12627a");
  g.addColorStop(1, "#0d3f4c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, TW, TH);
  ctx.globalCompositeOperation = "lighter";
  const fan = ctx.createRadialGradient(CX, 940, 20, CX, 940, 520);
  fan.addColorStop(0, "rgba(127,231,214,0.30)");
  fan.addColorStop(0.6, "rgba(127,231,214,0.06)");
  fan.addColorStop(1, "rgba(127,231,214,0)");
  ctx.fillStyle = fan;
  path(ctx, [[CX, 940], [60, 520], [464, 520]], true);
  ctx.fill();
  for (let i = 0; i < 80; i++) {
    const x = rnd() * TW;
    const y = 60 + rnd() * 900;
    const r = 20 + rnd() * 60;
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, "rgba(127,231,214,0.06)");
    rg.addColorStop(1, "rgba(127,231,214,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  ctx.strokeStyle = "rgba(159,224,255,0.05)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 28; i++) {
    const y = 120 + i * 31;
    ctx.beginPath();
    for (let x = 20; x <= 540; x += 10) {
      const yy = y + Math.sin(x * 0.035 + i * 1.7) * 5 + Math.sin(x * 0.011 + i) * 7;
      if (x === 20) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
  for (const b of BUMPERS)
    for (let k = 1; k <= 3; k++) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r + k * 13, 0, TAU);
      ctx.strokeStyle = `rgba(127,231,214,${0.1 - k * 0.028})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

  // sunken lane floors
  floor(ctx, LEFT_ORBIT, "#06182f", "#0a2a3a");
  floor(ctx, RIGHT_ORBIT, "#06182f", "#0a2a3a");
  floor(
    ctx,
    [
      [LANE.x0, LANE.top],
      [LANE.x1, GATE.a[1]],
      [LANE.x1, TH + 4],
      [LANE.x0, TH + 4],
    ],
    "#08182a",
    "#0a1f2b",
  );
  floor(ctx, OUTLANE, "#0a2733", "#061820");
  floor(ctx, mirror(OUTLANE), "#0a2733", "#061820");

  // Reed Bay: a green pocket with reeds
  path(ctx, BAY_AREA, true);
  g = ctx.createRadialGradient(160, 450, 10, 160, 450, 170);
  g.addColorStop(0, "#1f7a62");
  g.addColorStop(1, "#0b3a44");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  path(ctx, BAY_AREA, true);
  ctx.clip();
  ctx.strokeStyle = "rgba(6,30,30,0.5)";
  ctx.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const x = 95 + rnd() * 150;
    const h = 50 + rnd() * 70;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, 590);
    ctx.quadraticCurveTo(x + 6, 590 - h * 0.6, x + rnd() * 14 - 7, 590 - h - 40);
    ctx.stroke();
  }
  glow(ctx, "rgba(0,0,0,0.9)", 16);
  ctx.lineWidth = 12;
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  path(ctx, BAY_AREA, true);
  ctx.stroke();
  ctx.restore();
  for (const b of BAY_BUMPERS)
    for (let k = 1; k <= 2; k++) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r + k * 10, 0, TAU);
      ctx.strokeStyle = `rgba(200,240,60,${0.12 - k * 0.04})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

  // reeds at the bottom corners (a faint motif)
  ctx.strokeStyle = "rgba(10,40,45,0.5)";
  ctx.lineCap = "round";
  for (const [bx, dir] of [
    [130, 1],
    [394, -1],
  ])
    for (let i = 0; i < 5; i++) {
      const x = bx + dir * i * 7;
      const h = 40 + rnd() * 40;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, 760);
      ctx.quadraticCurveTo(x + dir * 6, 760 - h * 0.6, x + dir * (3 + rnd() * 8), 760 - h);
      ctx.stroke();
    }

  // glass sheen along the orbits
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(33, 550);
  ctx.lineTo(33, 310);
  ctx.arc(280, 300, 247, Math.PI, Math.PI * 1.27);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(463, 530);
  ctx.lineTo(463, 310);
  ctx.stroke();
  // the drain
  g = ctx.createRadialGradient(CX, TH + 10, 10, CX, TH + 10, 150);
  g.addColorStop(0, "rgba(0,0,0,0.7)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 850, TW, 150);
  ctx.restore();

  /* walls: every one drawn at the engine's own thickness */
  rail(ctx, [[24, TH + 4], ...ARCH_PTS, [536, TH + 4]], T.cabinet);
  rail(ctx, [[LANE.x0, LANE.top], [LANE.x0, TH + 4]], T.cabinet);
  for (const isl of [LEFT_ISLAND, RIGHT_ISLAND]) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 9;
    path(ctx, isl, true);
    const ig = ctx.createLinearGradient(0, 100, 0, 640);
    ig.addColorStop(0, "#1d5f86");
    ig.addColorStop(1, "#0d3550");
    ctx.fillStyle = ig;
    ctx.fill();
    ctx.restore();
    rail(ctx, isl, T.island, true);
  }
  // light strips on the islands
  ctx.save();
  ctx.setLineDash([10, 7]);
  ctx.lineCap = "round";
  glow(ctx, C.lime, 10);
  ctx.strokeStyle = "rgba(230,255,154,0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80, LEFT_ISLAND[0][1] - 14);
  ctx.lineTo(80, 320);
  ctx.stroke();
  glow(ctx, C.amber, 10);
  ctx.strokeStyle = "rgba(255,215,154,0.8)";
  ctx.beginPath();
  ctx.moveTo(444, RIGHT_ISLAND[0][1] - 14);
  ctx.lineTo(444, 320);
  ctx.stroke();
  ctx.restore();
  for (const side of [0, 1]) {
    const m = (pts: number[][]) => (side ? mirror(pts) : pts);
    guide(ctx, m(GUIDE), T.guide, "#1d6a95");
    guide(ctx, m(RETURN), T.ret, "#1d6a95");
    const top = m(GUIDE)[0];
    post(ctx, top[0], top[1], 8);
  }
  guide(ctx, BAY_WALL, T.bay, "#2a8a6a");
  guide(ctx, BAY_FLOOR, T.bay, "#2a8a6a");
  post(ctx, BAY_MOUTH.a[0], BAY_MOUTH.a[1], 8);
  post(ctx, BAY_MOUTH.b[0], BAY_MOUTH.b[1], 8);
  for (const x of LANE_POSTS) {
    rail(ctx, [[x, POST_TOP], [x, POST_BOTTOM]], T.post);
    post(ctx, x, POST_TOP, 5);
    post(ctx, x, POST_BOTTOM, 5);
  }
  post(ctx, LANE.x0, LANE.top, 5);
  // the one-way gate at the top of the shooter lane
  ctx.save();
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 4;
  const gg = ctx.createLinearGradient(GATE.a[0], GATE.a[1], GATE.b[0], GATE.b[1]);
  gg.addColorStop(0, "#8ea3ac");
  gg.addColorStop(1, "#ffffff");
  ctx.strokeStyle = gg;
  ctx.lineWidth = 2 * T.gate + 2;
  ctx.beginPath();
  ctx.moveTo(GATE.a[0], GATE.a[1]);
  ctx.lineTo(GATE.b[0], GATE.b[1]);
  ctx.stroke();
  ctx.restore();
  // slingshot bodies (the rubbers are drawn every frame, they flash)
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? mx(x) : x);
    const p = [SLING.a, SLING.b, SLING.c].map(([x, y]) => [X(x), y]);
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 6;
    path(ctx, p, true);
    const sg = ctx.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1]);
    sg.addColorStop(0, "#5ab3e0");
    sg.addColorStop(1, "#174d74");
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.restore();
  }
  // the plunger lane's spring housing
  ctx.fillStyle = "#0a171d";
  ctx.fillRect(LANE.x0 + T.cabinet, TH - 24, LANE.x1 - LANE.x0 - 2 * T.cabinet, 24);
}

/* ---------------- moving parts ---------------- */

function bumperCap(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  cols: [string, string, string, string],
  flash: number,
  label: string,
  font: number,
) {
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.ellipse(x + 5, y + 11, r * 1.05, r * 0.92, 0, 0, TAU);
  ctx.fill();
  glow(ctx, flash > 0 ? "#fff3c4" : cols[2], 18 + flash * 26);
  ctx.beginPath();
  ctx.arc(x, y + 4, r + 2.5, 0, TAU);
  ctx.fillStyle = cols[3];
  ctx.fill();
  noShadow(ctx);
  const mg = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  mg.addColorStop(0, "#ffffff");
  mg.addColorStop(0.5, "#9fb0b9");
  mg.addColorStop(1, "#e9f1f4");
  ctx.beginPath();
  ctx.arc(x, y + 1.5, r + 1.5, 0, TAU);
  ctx.strokeStyle = mg;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const rr = r * (1 + 0.08 * flash);
  const cg = ctx.createRadialGradient(x - rr * 0.35, y - rr * 0.45, 1, x, y, rr);
  cg.addColorStop(0, cols[0]);
  cg.addColorStop(0.4, flash > 0 ? "#ffffff" : cols[1]);
  cg.addColorStop(0.85, cols[2]);
  cg.addColorStop(1, cols[3]);
  ctx.beginPath();
  ctx.arc(x, y, rr - 1, 0, TAU);
  ctx.fillStyle = cg;
  ctx.fill();
  if (label) {
    ctx.beginPath();
    ctx.arc(x, y, rr * 0.6, 0, TAU);
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = cols[2];
    ctx.stroke();
    ctx.font = `900 ${font}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = cols[3];
    ctx.fillText(label, x, y + 1);
  }
  const sp = ctx.createRadialGradient(x - rr * 0.35, y - rr * 0.5, 0, x - rr * 0.35, y - rr * 0.5, rr * 0.55);
  sp.addColorStop(0, "rgba(255,255,255,0.85)");
  sp.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.ellipse(x - rr * 0.3, y - rr * 0.5, rr * 0.5, rr * 0.26, -0.5, 0, TAU);
  ctx.fillStyle = sp;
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

const BUMPER_COLS: [string, string, string, string][] = [
  ["#fff1cf", "#ffb46b", "#e3862b", "#8a3a0b"],
  ["#effffb", "#9ff1e4", "#2bb5b0", "#0d5552"],
  ["#fff0f5", "#ffaac8", "#e8558a", "#7a1a3a"],
];
const BAY_COLS: [string, string, string, string] = ["#fbffe6", "#e2ff7a", "#a6d21c", "#4f6a0a"];

function flipperShape(ctx: CanvasRenderingContext2D, f: number, ang: number) {
  const pv = PIVOTS[f];
  const { L, r1, r2 } = FLIP;
  ctx.save();
  ctx.translate(pv.x, pv.y);
  ctx.rotate(ang);
  const shape = () => {
    ctx.beginPath();
    ctx.arc(0, 0, r1, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.lineTo(L, -r2);
    ctx.arc(L, 0, r2, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
  };
  ctx.save();
  ctx.translate(2, 7);
  shape();
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fill();
  ctx.restore();
  shape();
  const g = ctx.createLinearGradient(0, -r1, 0, r1);
  g.addColorStop(0, "#efffb0");
  g.addColorStop(0.45, C.lime);
  g.addColorStop(1, "#7f9e14");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#3d5208";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, -r1 * 0.55);
  ctx.lineTo(L - 2, -r2 * 0.5);
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 2;
  ctx.stroke();
  const pg = ctx.createRadialGradient(-2, -2, 1, 0, 0, 7);
  pg.addColorStop(0, "#ffffff");
  pg.addColorStop(1, "#6e8590");
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, TAU);
  ctx.fillStyle = pg;
  ctx.fill();
  ctx.restore();
}

function ball(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const r = R;
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath();
  ctx.ellipse(x + 4, y + 8, r, r * 0.8, 0, 0, TAU);
  ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, 1, x, y, r * 1.05);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.35, "#d9e3ea");
  g.addColorStop(0.75, "#7b8b97");
  g.addColorStop(1, "#3b4852");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x, y + r * 0.35, r * 0.75, r * 0.22, 0, 0, TAU);
  ctx.fillStyle = "rgba(127,231,214,0.35)";
  ctx.fill();
}

/** Angle from (x, y) towards (tx, ty). */
const toward = (x: number, y: number, tx: number, ty: number) => Math.atan2(ty - y, tx - x);
const UP = -Math.PI / 2;
const DOWN = Math.PI / 2;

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
  /** A chase along a row of lit arrows: arrow k of n is bright on its turn. */
  const chase = (k: number, n: number) => Math.floor(now / 110) % (n + 2) !== k;
  const mission = missionOf(g);
  const final = mission === "final";
  const relight = g.multiball && !g.jackpotLit;

  /* shooter lane chevrons: they fill as the plunger is pulled */
  {
    const n = 14;
    const lit = fx.pull > 0 ? Math.round(fx.pull * n) : launchHint ? Math.floor(now / 90) % (n + 4) : 0;
    for (let k = 0; k < n; k++) {
      const y = 880 - k * 38;
      const on = k < lit;
      const hue = k / n;
      chevron(ctx, (LANE.x0 + LANE.x1) / 2, y, UP, on, hue < 0.5 ? C.orange : hue < 0.8 ? "#ffb43d" : "#ffe36a", 0.72);
    }
  }

  /* shot arrows: lit when the shot is worth going for */
  const leftLit = final || relight || mission === "lanes";
  const rightLit = final || relight || mission === "light";
  const bayLit = final || relight || mission === "bay";
  const whirlLit = whirlOpen(g) || (g.multiball && g.jackpotLit) || final;
  const lf = fade(fx.shot[2], 900) > 0;
  const rf = fade(fx.shot[1], 900) > 0;
  const bf = fade(fx.shot[0], 900) > 0;
  // left orbit: up the lane, round the top
  [540, 420, 380, 340].forEach((y, k) => chevron(ctx, 47, y, UP, lf || (leftLit && chase(k, 7)), C.amber, 0.95));
  [192, 206, 220].forEach((a, k) => {
    const t = (a * Math.PI) / 180;
    chevron(ctx, 280 + 233 * Math.cos(t), 300 + 233 * Math.sin(t), t + DOWN, lf || (leftLit && chase(k + 4, 7)), C.amber, 0.9);
  });
  // right orbit (the Lighthouse lane)
  [510, 450, 390].forEach((y, k) => chevron(ctx, 477, y, UP, rf || (rightLit && chase(k, 6)), C.lime, 0.95));
  [350, 336, 322].forEach((a, k) => {
    const t = (a * Math.PI) / 180;
    chevron(ctx, 271 + 226 * Math.cos(t), 300 + 226 * Math.sin(t), t + UP, rf || (rightLit && chase(k + 3, 6)), C.lime, 0.9);
  });
  // big arrows on the playfield pointing into each shot
  // Each chain starts by the flipper that makes the shot (the opposite one: orbits are crossed shots)
  // and fills towards the lane, so it reads as "from here, up there".
  const fill = (k: number) => Math.floor(now / 140) % 6 >= k;
  const chain = (pts: number[][], aim: number[], lit: boolean, col: string, s: number) =>
    pts.forEach(([x, y], k) => chevron(ctx, x, y, toward(x, y, aim[0], aim[1]), lit && fill(k), col, s));
  chain([[205, 742], [170, 702], [135, 662], [100, 628]], [SCOOPS[0].x, SCOOPS[0].y], leftLit, C.amber, 1.1);
  chain([[mx(205), 742], [mx(170), 702], [mx(135), 662], [mx(100), 628]], [SCOOPS[1].x, SCOOPS[1].y], rightLit, C.lime, 1.1);
  chain([[239, 672], [220, 628]], [BAY_AT.x, BAY_AT.y], bayLit, C.lime, 1.05);
  chevron(ctx, 352, 452, toward(352, 452, WHIRL.x, WHIRL.y), whirlLit && blink(), C.pink, 1.1);
  // the arrow column: one lit per drop target down, the top one blinks when the Whirlpool locks
  const downN = g.drops.filter(Boolean).length;
  [712, 674, 636, 598].forEach((y, k) =>
    tri(ctx, CX, y, 13, k < 2 ? C.aqua : C.lime, k < 2 ? "#1f9f98" : "#7fbf12", k < downN || (k === 3 && whirlOpen(g) && blink(300))),
  );
  // drop target lamps, multipliers, inlanes, kickbacks
  DROPS.forEach((x, i) => lamp(ctx, x, DROP_Y + 26, 6, g.drops[i], C.aqua));
  [2, 3, 4, 5].forEach((n, k) => lamp(ctx, 205 + k * 38, 772, 12, g.mult >= n, C.lime, `${n}×`));
  const comboOn = g.tick < g.comboUntil;
  lamp(ctx, 89, 790, 8, comboOn, C.aqua);
  lamp(ctx, mx(89), 790, 8, comboOn, C.aqua);
  lamp(ctx, KICK.x, KICK.y, 10, g.kick[0], C.red, "↑", "#ffffff");
  lamp(ctx, mx(KICK.x), KICK.y, 10, g.kick[1], C.red, "↑", "#ffffff");
  // L-A-K-E (the skill-shot lane blinks amber)
  const skillOn = (g.saveArm > 0 && canLaunch(g)) || g.tick < g.skillUntil;
  LANES.forEach((x, i) => {
    const flash = fade(fx.lane[i], 400) > 0;
    const sk = skillOn && i === g.skill && blink();
    lamp(ctx, x, LANE_Y, 13, g.lanes[i] || flash || sk, sk ? "#ffe36a" : C.amber, "LAKE"[i]);
  });
  // M-O-O-N lamps beside the targets
  MOONS.forEach((y, i) => lamp(ctx, 413, y, 7, g.moon[i] || fade(fx.moon[i], 300) > 0, C.orange, "MOON"[i]));
  // lock lamps beside the Whirlpool
  for (let k = 0; k < 3; k++) lamp(ctx, 340, WHIRL.y - 22 + k * 22, 5, g.multiball || k < g.locks, C.pink);
  // shoot again (ball save), with the mission ring round it
  {
    const saving = ballSaveOn(g) || (g.saveArm > 0 && !canLaunch(g));
    const armed = g.saveArm > 0 && canLaunch(g);
    lamp(ctx, CX, 862, 15, (saving && blink(250)) || armed, C.red, "↺", "#ffffff");
    const goal = MISSION_GOAL[mission];
    const on = Math.round((12 * g.mProg) / goal);
    for (let k = 0; k < 12; k++) {
      const a = -Math.PI / 2 + (k * TAU) / 12;
      const lit = k < on || (final && blink(300) && k === on);
      lamp(ctx, CX + 30 * Math.cos(a), 862 + 30 * Math.sin(a), 3.6, lit, final ? C.amber : C.lime);
    }
  }

  /* the spinner in the left orbit */
  {
    const t = Math.max(0, (now - fx.spin) / 1000);
    const spinning = t < 0.15 * Math.max(1, fx.spinN);
    const ph = spinning ? Math.abs(Math.cos(now / 30)) : 1;
    ctx.fillStyle = "#9fb1b9";
    ctx.fillRect(SPINNER.x - 18, SPINNER.y - 9, 3, 18);
    ctx.fillRect(SPINNER.x + 15, SPINNER.y - 9, 3, 18);
    const sg = ctx.createLinearGradient(0, SPINNER.y - 4, 0, SPINNER.y + 4);
    sg.addColorStop(0, "#ffffff");
    sg.addColorStop(1, "#8ea3ac");
    ctx.fillStyle = sg;
    ctx.fillRect(SPINNER.x - 16, SPINNER.y - 3.5 * ph, 32, 7 * ph + 0.5);
  }

  /* drop targets: raised blocks, flat when knocked down */
  DROPS.forEach((x, i) => {
    const x0 = x - DROP_W / 2;
    const y = DROP_Y;
    const t = fade(fx.drop[i], 300);
    ctx.save();
    if (g.drops[i]) {
      ctx.fillStyle = "rgba(60,30,10,0.7)";
      ctx.fillRect(x0, y - 2, DROP_W, 5);
    } else {
      ctx.shadowColor = "rgba(0,0,0,0.6)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = "#7a3a10";
      ctx.fillRect(x0, y - 4, DROP_W, 10);
      noShadow(ctx);
      let tg = ctx.createLinearGradient(0, y - 13, 0, y);
      tg.addColorStop(0, t > 0 ? "#ffffff" : "#fff4dc");
      tg.addColorStop(1, "#ffb46b");
      ctx.fillStyle = tg;
      path(ctx, [[x0 + 3, y - 13], [x0 + DROP_W - 3, y - 13], [x0 + DROP_W, y - 4], [x0, y - 4]], true);
      ctx.fill();
      tg = ctx.createLinearGradient(0, y - 4, 0, y + 6);
      tg.addColorStop(0, "#f29a45");
      tg.addColorStop(1, "#a5500f");
      ctx.fillStyle = tg;
      ctx.fillRect(x0, y - 4, DROP_W, 10);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fillRect(x0 + 4, y - 10, DROP_W * 0.4, 2);
    }
    ctx.restore();
  });
  /* M-O-O-N stand-ups on the island's face */
  MOONS.forEach((y, i) => {
    const t = fade(fx.moon[i], 250);
    ctx.save();
    if (g.moon[i] || t > 0) glow(ctx, C.amber, 12);
    const mg = ctx.createLinearGradient(MOON_X - 4, 0, MOON_X + 4, 0);
    mg.addColorStop(0, t > 0 ? "#ffffff" : g.moon[i] ? "#fff3c4" : "#ffb46b");
    mg.addColorStop(1, g.moon[i] ? C.orange : "#a5500f");
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.roundRect(MOON_X - T.target - 2 - t * 2, y - 11, 2 * T.target + 4, 22, 2);
    ctx.fill();
    ctx.restore();
  });

  /* the scoops at the foot of each orbit: a catch plate and a hole with an up arrow */
  SCOOPS.forEach(({ x, y, zone }, i) => {
    const busy = g.balls.some((b) => b.scoop > 0 && b.scoopAt === i);
    const col = i ? C.lime : C.amber;
    const lit = (i ? rightLit : leftLit) || busy;
    ctx.save();
    const x0 = Math.max(zone.x0, 24 + T.cabinet) + 3;
    const x1 = Math.min(zone.x1, LANE.x0 - T.cabinet) - 3;
    ctx.beginPath();
    ctx.roundRect(x0, zone.y0 - 4, x1 - x0, zone.y1 - zone.y0 + 8, 10);
    ctx.fillStyle = i ? "rgba(200,240,60,0.10)" : "rgba(255,180,107,0.10)";
    ctx.fill();
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = lit ? col : "rgba(255,255,255,0.25)";
    ctx.stroke();
    ctx.restore();
    const sg = ctx.createRadialGradient(x, y, 2, x, y, 19);
    sg.addColorStop(0, "#000000");
    sg.addColorStop(0.7, "#0a2233");
    sg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(x, y, 19, 0, TAU);
    ctx.fill();
    ctx.save();
    glow(ctx, col, lit ? 22 : 8);
    ctx.strokeStyle = lit && (busy || blink()) ? (i ? "#efffb0" : "#ffe0b0") : i ? "#8fae3a" : "#c98a4e";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, TAU);
    ctx.stroke();
    ctx.restore();
    const mg = ctx.createLinearGradient(x - 16, y - 16, x + 16, y + 16);
    mg.addColorStop(0, "#ffffff");
    mg.addColorStop(0.5, "#8fa2ab");
    mg.addColorStop(1, "#e8f0f3");
    ctx.strokeStyle = mg;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, TAU);
    ctx.stroke();
    chevron(ctx, x, y - 1, UP, true, lit ? col : "#5a6a4a", 0.75);
  });

  /* the Whirlpool */
  {
    const open = whirlOpen(g);
    const t = fade(fx.whirl, 600);
    const { x, y, r } = WHIRL;
    const rot = now / (open ? 220 : 700);
    const wg = ctx.createRadialGradient(x, y, 2, x, y, r + 30);
    wg.addColorStop(0, "#000000");
    wg.addColorStop(0.5, "#06233a");
    wg.addColorStop(1, "rgba(255,122,168,0)");
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.arc(x, y, r + 30, 0, TAU);
    ctx.fill();
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      const a = rot * (1 + k * 0.15) + k * 1.2;
      ctx.arc(x, y, r * (0.35 + k * 0.2) + 4, a, a + 3.4);
      ctx.strokeStyle = `rgba(255,180,210,${(open ? 0.9 : 0.55) - k * 0.13})`;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
    ctx.save();
    glow(ctx, C.pink, open ? 26 : 12);
    ctx.beginPath();
    ctx.arc(x, y, r + 8, 0, TAU);
    ctx.strokeStyle = open ? "#ffd3e3" : "#d78aa6";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
    const mg = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    mg.addColorStop(0, "#ffffff");
    mg.addColorStop(0.5, "#8fa2ab");
    mg.addColorStop(1, "#e8f0f3");
    ctx.beginPath();
    ctx.arc(x, y, r + 12, 0, TAU);
    ctx.strokeStyle = mg;
    ctx.lineWidth = 3;
    ctx.stroke();
    if (t > 0) {
      ctx.strokeStyle = `rgba(255,211,227,${t})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 20 + (1 - t) * 30, 0, TAU);
      ctx.stroke();
    }
  }

  /* bumpers */
  BUMPERS.forEach((b, i) => {
    const t = fade(fx.bump[i], 180);
    bumperCap(ctx, b.x, b.y, b.r, BUMPER_COLS[i], t, logo ? "" : `${b.pts}`, 15);
    // the sponsor's logo badge in the middle; the bumper still flashes around it when hit
    if (logo)
      drawLogoBadge(ctx, logo, b.x, b.y, b.r * 0.6, {
        ring: t > 0 ? `rgba(255,255,255,${0.5 + t / 2})` : BUMPER_COLS[i][2],
      });
  });
  BAY_BUMPERS.forEach((b, i) => bumperCap(ctx, b.x, b.y, b.r, BAY_COLS, fade(fx.bay[i], 180), `${b.pts}`, 11));

  /* sling rubbers: thick, and they kick out when hit */
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? mx(x) : x);
    const t = fade(fx.sling[side], 160);
    const [a, b, c] = [SLING.a, SLING.b, SLING.c].map(([x, y]) => [X(x), y]);
    const mid = [(a[0] + c[0]) / 2 + (side ? -1 : 1) * t * 5, (a[1] + c[1]) / 2 - t * 3];
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.quadraticCurveTo(mid[0], mid[1], a[0], a[1]);
    ctx.strokeStyle = "#c9c2b2";
    ctx.lineWidth = 2 * T.sling;
    ctx.stroke();
    ctx.strokeStyle = t > 0 ? "#ffffff" : "#fbf8f1";
    ctx.lineWidth = 2 * T.sling - 4;
    ctx.stroke();
    ctx.restore();
    lamp(ctx, (a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + 2, 4.5, t > 0 || blink(900), C.lime);
    for (const q of [a, b, c]) post(ctx, q[0], q[1], 4.5);
  }

  /* plunger */
  {
    const top = LANE.rest + fx.pull * 30;
    const x = LANE.ball;
    ctx.strokeStyle = "#9fb1b9";
    ctx.lineWidth = 2;
    for (let y = top + 8; y < TH - 6; y += 4) {
      ctx.beginPath();
      ctx.ellipse(x, y, 9, 2.2, 0, 0, TAU);
      ctx.stroke();
    }
    const kg = ctx.createLinearGradient(x - 11, 0, x + 11, 0);
    kg.addColorStop(0, "#7f9e14");
    kg.addColorStop(0.5, "#efffb0");
    kg.addColorStop(1, "#7f9e14");
    ctx.fillStyle = kg;
    ctx.beginPath();
    ctx.roundRect(x - 12, top, 24, 8, 2);
    ctx.fill();
  }

  /* flippers */
  flipperShape(ctx, 0, g.fb[0]);
  flipperShape(ctx, 1, g.fb[1]);

  /* balls, with a short trail when fast */
  g.balls.forEach((b, i) => {
    const tr = (fx.trail[i] ??= []);
    tr.push({ x: b.x, y: b.y });
    if (tr.length > 6) tr.shift();
    const sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    if (sp > 1100 && !b.held && !b.scoop)
      tr.forEach((q, k) => {
        ctx.fillStyle = `rgba(200,240,255,${0.045 * k})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, R * (0.5 + k * 0.08), 0, TAU);
        ctx.fill();
      });
    ball(ctx, b.x, b.y);
  });
  fx.trail.length = g.balls.length;

  /* glass over the table: a soft reflection and a vignette */
  ctx.save();
  playfieldPath(ctx);
  ctx.clip();
  const gl = ctx.createLinearGradient(0, 0, TW, TH * 0.6);
  gl.addColorStop(0, "rgba(255,255,255,0.10)");
  gl.addColorStop(0.3, "rgba(255,255,255,0)");
  gl.addColorStop(0.62, "rgba(255,255,255,0)");
  gl.addColorStop(0.7, "rgba(255,255,255,0.045)");
  gl.addColorStop(0.78, "rgba(255,255,255,0)");
  ctx.fillStyle = gl;
  ctx.fillRect(0, 0, TW, TH);
  const vg = ctx.createRadialGradient(TW / 2, TH / 2, TH * 0.3, TW / 2, TH / 2, TH * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.38)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, TW, TH);
  ctx.restore();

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

/** Where a shot's popup goes (Reed Bay, the Lighthouse lane, the left orbit). */
export const SHOT_AT = [BAY_AT, RORBIT_AT, LOOP_AT];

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
  noShadow(ctx);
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
