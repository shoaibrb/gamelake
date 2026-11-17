/**
 * Duet Rhythm's stage, drawn on one canvas each frame, mirrored down the middle: player 1's highway (pink, the melody)
 * on the left, player 2's (blue, the drums) on the right, the band on a riser between them. Notes are tiles that run
 * down three lanes in perspective onto a row of square pads; gold duet tiles come down both inner lanes at once, tied
 * across the middle by a bar of light. The scores, the song and Harmony sit in the HTML bar above (Duet.tsx).
 */
import { drawCharacter } from "../seesaw/draw";
import { LOOK, type Judge, type Play } from "./engine";
import type { Diff, Note } from "./songs";

export const PINK = { core: "#ff6fa3", glow: "rgba(255,111,163,0.55)", deep: "#c2185b", ink: "#ffd6e5" };
export const BLUE = { core: "#4fb0ff", glow: "rgba(79,176,255,0.55)", deep: "#1565c0", ink: "#d3ebff" };
export const GOLD = "#ffd36b";
export const BANDS = ["turtles", "bunnies", "shakers"] as const;
export type BandId = (typeof BANDS)[number];

export type Lay = {
  w: number;
  h: number;
  /** The two highways (0 left, 1 right, mirror images): centre x, top y, pad-row y, half-width at the top and at the pads. */
  hw: { cx: number; top: number; hit: number; wt: number; wb: number }[];
  /** The band: centre and scale. */
  band: { x: number; y: number; s: number };
  narrow: boolean;
  /** How long a tile is, in seconds of fall: taller tiles and pads on phones, for thumbs. */
  tile: number;
};

/** `top`: the room the HTML bar takes at the top. */
export function layout(w: number, h: number, top = 0): Lay {
  const narrow = w / h < 1.05;
  if (narrow) {
    // upright phone: the band on a short riser at the top, the two highways side by side under it, as wide as they can be
    const m = 4;
    const gap = 6;
    const half = (w - m * 2 - gap) / 4;
    const hTop = top + Math.min(h * 0.24, 190);
    const hit = h - Math.max(84, h * 0.11);
    return {
      w,
      h,
      narrow,
      tile: 0.13,
      band: { x: w / 2, y: hTop - 14, s: Math.min(1, (hTop - top) / 190, w / 360) },
      hw: [0, 1].map((k) => ({ cx: k ? w - m - half : m + half, top: hTop, hit, wt: half * 0.72, wb: half })),
    };
  }
  // wide: a centre column for the band, a highway each side, mirrored
  const col = Math.min(w * 0.26, 340);
  const side = (w - col) / 2;
  const half = Math.min(side * 0.42, 250);
  const hit = h - Math.max(64, h * 0.12);
  const hTop = top + Math.max(18, h * 0.04);
  return {
    w,
    h,
    narrow,
    tile: 0.085,
    band: { x: w / 2, y: hit - Math.max(40, h * 0.1), s: Math.min(1.5, col / 250, (hit - hTop) / 300) },
    hw: [0, 1].map((k) => {
      const cx = k ? w / 2 + col / 2 + side * 0.5 : w / 2 - col / 2 - side * 0.5;
      return { cx, top: hTop, hit, wt: half * 0.5, wb: half };
    }),
  };
}

/** How far down the highway a moment `f` (0 at the top, 1 at the pads) is drawn: a gentle perspective. */
const ease = (f: number) => f * f * 0.35 + f * 0.65;
/** A point on highway k: `u` across it in lanes (0 = left edge, 3 = right edge), `f` along it. */
function at(L: Lay, k: number, u: number, f: number) {
  const g = L.hw[k];
  const e = ease(Math.max(-0.2, f));
  const y = g.top + (g.hit - g.top) * e;
  const half = g.wt + (g.wb - g.wt) * e;
  return { x: g.cx - half + (u / 3) * half * 2, y, s: 0.5 + 0.5 * e };
}
/** The four corners of a lane between two moments. */
function quad(L: Lay, k: number, lane: number, f0: number, f1: number, inset: number) {
  const a = at(L, k, lane + inset, f0);
  const b = at(L, k, lane + 1 - inset, f0);
  const c = at(L, k, lane + 1 - inset, f1);
  const d = at(L, k, lane + inset, f1);
  return [a, b, c, d];
}
function poly(c: CanvasRenderingContext2D, pts: { x: number; y: number }[]) {
  c.beginPath();
  c.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
  c.closePath();
}

/* ---------------------------------------------------------------- the stage */

/** Beams from the top, mirrored pairs; `t` sways them (still when t is null). */
function beams(c: CanvasRenderingContext2D, w: number, h: number, t: number | null, beat: number, dbl: boolean) {
  const pulse = t === null ? 0.5 : 0.5 + 0.5 * Math.cos(beat * Math.PI * 2);
  for (const k of [-1, 1]) {
    for (const [fx, ph] of [[0.5 - 0.06, 0], [0.5 - 0.3, 1.2]] as const) {
      const x0 = w / 2 + (fx - 0.5) * w * k;
      const sway = t === null ? 0 : Math.sin(t * 0.6 + ph) * 0.18 * k;
      c.save();
      c.translate(x0, -6);
      c.rotate(sway + 0.12 * k * (ph ? 1 : -0.3));
      const bg = c.createLinearGradient(0, 0, 0, h);
      const a = (dbl ? 0.2 : 0.09) + pulse * 0.04;
      bg.addColorStop(0, dbl ? `rgba(255,211,107,${a})` : `rgba(220,200,255,${a})`);
      bg.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = bg;
      c.beginPath();
      c.moveTo(-5, 0);
      c.lineTo(5, 0);
      c.lineTo(w * 0.07, h);
      c.lineTo(-w * 0.07, h);
      c.closePath();
      c.fill();
      c.restore();
    }
  }
}

/** Everything on stage that doesn't move: sky, washes, the riser, the highways' glass, lanes and rails. Painted once into
 *  an image per size and copied every frame, so a phone fills the screen once a frame instead of a dozen times. */
/** The stages: 0 the Night Club (spotlights), 1 the Sunset Pier (a striped sun over the sea, string lights, palms, a wooden pier). */
export const STAGES = 2;
/** Stars needed to open each stage. */
export const STAGE_AT = [0, 20];

function sunset(c: CanvasRenderingContext2D, L: Lay) {
  const { w, h } = L;
  const hz = L.narrow ? Math.max(L.band.y + 24, L.hw[0].top + 10) : h * 0.46;
  const sky = c.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, "#1c0b3f");
  sky.addColorStop(0.45, "#6b1f6e");
  sky.addColorStop(0.8, "#d8436f");
  sky.addColorStop(1, "#ff9f5a");
  c.fillStyle = sky;
  c.fillRect(0, 0, w, hz);
  // the sun, striped as it sinks
  const r = Math.min(w, h) * (L.narrow ? 0.2 : 0.15);
  const sx = w / 2;
  const sg = c.createLinearGradient(0, hz - r, 0, hz);
  sg.addColorStop(0, "#ffe27a");
  sg.addColorStop(1, "#ff5f8f");
  c.save();
  c.beginPath();
  c.rect(0, 0, w, hz);
  c.clip();
  c.fillStyle = sg;
  c.beginPath();
  c.arc(sx, hz, r, Math.PI, 0);
  c.fill();
  c.clip(); // the stripes stay inside the sun
  c.fillStyle = "#e0507a";
  for (let i = 0; i < 6; i++) {
    const y = hz - r * 0.5 + i * r * 0.1;
    c.fillRect(sx - r, y, r * 2, Math.max(1.5, r * 0.025 * (i + 1)));
  }
  c.restore();
  // the sea, and the sun's path on it
  const sea = c.createLinearGradient(0, hz, 0, h);
  sea.addColorStop(0, "#5b2a7a");
  sea.addColorStop(0.3, "#2a1150");
  sea.addColorStop(1, "#0f0624");
  c.fillStyle = sea;
  c.fillRect(0, hz, w, h - hz);
  c.fillStyle = "rgba(255,190,120,0.35)";
  for (let i = 0; i < 9; i++) {
    const y = hz + 6 + i * i * 3.2;
    const half = r * (1 - i * 0.08) * (0.6 + 0.4 * ((i * 7) % 3) / 2);
    c.fillRect(sx - half, y, half * 2, 2);
  }
  // palms at the edges
  const palm = (x: number, base: number, size: number, flip: number) => {
    c.save();
    c.translate(x, base);
    c.scale(flip, 1);
    c.fillStyle = "#1a0a2e";
    c.beginPath();
    c.moveTo(-size * 0.04, 0);
    c.quadraticCurveTo(size * 0.12, -size * 0.5, size * 0.05, -size);
    c.lineTo(size * 0.09, -size);
    c.quadraticCurveTo(size * 0.18, -size * 0.5, size * 0.04, 0);
    c.fill();
    for (const a of [-2.6, -2.1, -1.5, -0.9, -0.4]) {
      c.beginPath();
      c.moveTo(size * 0.07, -size);
      c.quadraticCurveTo(size * 0.07 + Math.cos(a) * size * 0.3, -size + Math.sin(a) * size * 0.25 - size * 0.08, size * 0.07 + Math.cos(a) * size * 0.45, -size + Math.sin(a) * size * 0.1 + size * 0.12);
      c.quadraticCurveTo(size * 0.07 + Math.cos(a) * size * 0.25, -size + Math.sin(a) * size * 0.2, size * 0.07, -size + 4);
      c.fill();
    }
    c.restore();
  };
  const ps = L.narrow ? Math.min(h * 0.16, w * 0.32) : Math.min(h * 0.42, 320);
  palm(w * 0.03, hz + ps * 0.12, ps, 1);
  palm(w * 0.97, hz + ps * 0.12, ps * 0.9, -1);
  // string lights across the top
  c.strokeStyle = "rgba(40,20,60,0.9)";
  c.lineWidth = 1.5;
  c.beginPath();
  const top = L.narrow ? L.hw[0].top - (L.hw[0].top - 0) * 0.86 : h * 0.06;
  for (let i = 0; i <= 40; i++) {
    const x = (i / 40) * w;
    const y = top + Math.sin((i / 40) * Math.PI) * h * 0.05;
    if (i) c.lineTo(x, y);
    else c.moveTo(x, y);
  }
  c.stroke();
  for (let i = 1; i < 16; i++) {
    const x = (i / 16) * w;
    const y = top + Math.sin((i / 16) * Math.PI) * h * 0.05 + 5;
    const gl = c.createRadialGradient(x, y, 0, x, y, 12);
    gl.addColorStop(0, "rgba(255,214,140,0.7)");
    gl.addColorStop(1, "rgba(255,214,140,0)");
    c.fillStyle = gl;
    c.fillRect(x - 12, y - 12, 24, 24);
    c.fillStyle = "#ffe6a8";
    c.beginPath();
    c.arc(x, y, 2.6, 0, Math.PI * 2);
    c.fill();
  }
}

function staticLayer(L: Lay, dpr: number, dbl: boolean, still: boolean, stage: number) {
  const { w, h } = L;
  const cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(w * dpr));
  cv.height = Math.max(1, Math.round(h * dpr));
  const c = cv.getContext("2d")!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (stage === 1) sunset(c, L);
  else {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0e0820");
    g.addColorStop(0.55, "#1d0d38");
    g.addColorStop(1, "#0b0619");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }
  // two soft washes, one per side, in the players' colours
  for (const k of [0, 1]) {
    const x = k ? w * 0.82 : w * 0.18;
    const r = c.createRadialGradient(x, h * 0.9, 0, x, h * 0.9, Math.max(w, h) * 0.55);
    r.addColorStop(0, k ? "rgba(79,176,255,0.16)" : "rgba(255,111,163,0.16)");
    r.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = r;
    c.fillRect(0, 0, w, h);
  }
  if (still && stage === 0) beams(c, w, h, null, 0, dbl);
  // the band's riser: a lit platform (its bulbs keep the beat, drawn each frame); on the pier, planks on posts
  const { x, y, s } = L.band;
  const rw = (L.narrow ? 130 : 150) * s;
  const rh = 12 * s;
  if (stage === 1) {
    c.fillStyle = "#3a2216";
    for (const px of [-0.85, -0.3, 0.3, 0.85]) c.fillRect(x + px * rw - 4 * s, y + 6 * s, 8 * s, rh * 4);
  }
  const rg = c.createLinearGradient(0, y, 0, y + rh * 2.4);
  rg.addColorStop(0, stage === 1 ? "#a8724a" : "#4a2475");
  rg.addColorStop(1, stage === 1 ? "#5e3a24" : "#22103e");
  c.fillStyle = rg;
  c.beginPath();
  c.roundRect(x - rw, y + 2 * s, rw * 2, rh * 2.4, 6 * s);
  c.fill();
  c.fillStyle = "rgba(255,255,255,0.12)";
  c.fillRect(x - rw + 6 * s, y + 3 * s, rw * 2 - 12 * s, 2 * s);
  if (stage === 1) {
    c.fillStyle = "rgba(0,0,0,0.18)";
    for (let i = 1; i < 8; i++) c.fillRect(x - rw + (i * rw * 2) / 8, y + 2 * s, 1.2, rh * 2.4);
  }
  const sp = c.createRadialGradient(x, y - 30 * s, 0, x, y - 30 * s, 170 * s);
  sp.addColorStop(0, "rgba(255,240,210,0.18)");
  sp.addColorStop(1, "rgba(255,240,210,0)");
  c.fillStyle = sp;
  c.fillRect(x - 180 * s, y - 210 * s, 360 * s, 240 * s);
  // the highways' glass, lanes, dividers and rails (gold in Duet mode)
  for (const k of [0, 1] as const) {
    const hw = L.hw[k];
    const col = k ? BLUE : PINK;
    const rail = dbl ? GOLD : col.core;
    const outline = [at(L, k, 0, 0), at(L, k, 3, 0), at(L, k, 3, 1.12), at(L, k, 0, 1.12)];
    const gr = c.createLinearGradient(0, hw.top, 0, hw.hit);
    gr.addColorStop(0, "rgba(12,6,28,0)");
    gr.addColorStop(0.25, "rgba(12,6,28,0.72)");
    gr.addColorStop(1, "rgba(12,6,28,0.9)");
    c.fillStyle = gr;
    poly(c, outline);
    c.fill();
    for (let lane = 0; lane < 3; lane++) {
      const q = quad(L, k, lane, 0, 1.12, 0.02);
      const lg = c.createLinearGradient(0, hw.top, 0, hw.hit);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(1, lane === 1 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)");
      c.fillStyle = lg;
      poly(c, q);
      c.fill();
    }
    for (let u = 0; u <= 3; u++) {
      const a = at(L, k, u, 0);
      const e = at(L, k, u, 1.12);
      const edge = u === 0 || u === 3;
      const lg = c.createLinearGradient(0, a.y, 0, e.y);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(1, edge ? rail : "rgba(255,255,255,0.18)");
      c.strokeStyle = lg;
      c.lineWidth = edge ? 3 : 1.2;
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(e.x, e.y);
      c.stroke();
    }
  }
  return cv;
}
const layers = new Map<string, HTMLCanvasElement>();

/** The stage under the notes. `sway`: swaying spotlights drawn live (desktop); phones keep them still in the cached layer. */
export function drawStage(c: CanvasRenderingContext2D, L: Lay, t: number, beat: number, dbl: boolean, sway = true, stage = 0) {
  const { w, h } = L;
  const dpr = c.getTransform().a || 1;
  const key = `${Math.round(w)}x${Math.round(h)}x${dpr}x${dbl ? 1 : 0}x${sway ? 1 : 0}x${L.hw[0].top}x${stage}`;
  let layer = layers.get(key);
  if (!layer) {
    if (layers.size > 6) layers.clear();
    layer = staticLayer(L, dpr, dbl, !sway, stage);
    layers.set(key, layer);
  }
  c.drawImage(layer, 0, 0, w, h);
  if (sway && stage === 0) beams(c, w, h, t, beat, dbl);
  // the riser's bulbs keep the beat
  const { x, y, s } = L.band;
  const rw = (L.narrow ? 130 : 150) * s;
  const rh = 12 * s;
  const bulbs = 9;
  for (let i = 0; i < bulbs; i++) {
    const on = (Math.floor(beat) + i) % 2 === 0;
    c.fillStyle = on ? GOLD : "rgba(255,211,107,0.25)";
    c.beginPath();
    c.arc(x - rw + 14 * s + (i * (rw * 2 - 28 * s)) / (bulbs - 1), y + 2 * s + rh * 1.6, 2.6 * s, 0, Math.PI * 2);
    c.fill();
  }
}

/* ---------------------------------------------------------------- the band */

function turtle(c: CanvasRenderingContext2D, shell: string, t: number, air: number) {
  // drawn for feet at (0,0), ~56 px tall
  const skin = "#9ed98a";
  const skin2 = "#7cc56c";
  c.fillStyle = "rgba(0,20,50,0.25)";
  c.beginPath();
  c.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2);
  c.fill();
  c.save();
  c.translate(0, -air);
  // shell behind
  c.fillStyle = shell;
  c.beginPath();
  c.ellipse(0, -24, 25, 24, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "rgba(0,0,0,0.18)";
  c.lineWidth = 2.5;
  c.stroke();
  for (let k = 0; k <= 8; k++) {
    c.beginPath();
    c.arc(-22 + (44 * k) / 8, -4 - 1.5 * (k % 2), 4, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = "rgba(255,255,255,0.45)";
  c.lineWidth = 2.4;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-17, -38);
  c.lineTo(-8, -44);
  c.lineTo(8, -44);
  c.lineTo(17, -38);
  c.stroke();
  // feet
  c.fillStyle = skin2;
  c.beginPath();
  c.ellipse(-9, -1, 7, 4.5, 0, 0, Math.PI * 2);
  c.ellipse(9, -1, 7, 4.5, 0, 0, Math.PI * 2);
  c.fill();
  // belly plate
  c.fillStyle = "#fff1c4";
  c.beginPath();
  c.ellipse(0, -18, 14, 16, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#e6c98a";
  c.lineWidth = 1.6;
  c.beginPath();
  for (const yy of [-24, -16, -8]) {
    c.moveTo(-12, yy);
    c.lineTo(12, yy);
  }
  c.moveTo(0, -33);
  c.lineTo(0, -3);
  c.stroke();
  // head
  c.save();
  c.translate(2, -44 + Math.sin(t * 6) * 0.8);
  c.fillStyle = skin;
  c.beginPath();
  c.ellipse(0, 0, 15, 13.5, 0, 0, Math.PI * 2);
  c.fill();
  const blink = t % 4 > 3.85;
  for (const ex of [-5, 6]) {
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(ex, -2, 4.4, blink ? 0.6 : 5.4, 0, 0, Math.PI * 2);
    c.fill();
    if (!blink) {
      c.fillStyle = "#1d2433";
      c.beginPath();
      c.arc(ex + 1, -1, 2.7, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(ex + 1.8, -2.3, 0.9, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.strokeStyle = "#2a5a2a";
  c.lineWidth = 1.6;
  c.beginPath();
  c.arc(1.5, 3.5, 3.5, 0.3, Math.PI - 0.3);
  c.stroke();
  c.fillStyle = "rgba(255,150,180,0.6)";
  c.beginPath();
  c.arc(-10, 4, 2.6, 0, Math.PI * 2);
  c.arc(11, 4, 2.6, 0, Math.PI * 2);
  c.fill();
  c.restore();
  c.restore();
}

function keytar(c: CanvasRenderingContext2D, glow: number) {
  c.save();
  c.translate(0, -22);
  c.rotate(-0.32);
  c.fillStyle = "#ff8fb8";
  c.beginPath();
  c.roundRect(-30, -8, 62, 16, 6);
  c.fill();
  c.fillStyle = "#fff";
  for (let k = 0; k < 7; k++) c.fillRect(-26 + k * 7.5, -5, 6, 10);
  c.fillStyle = "#ff6fa3";
  c.beginPath();
  c.roundRect(30, -4, 18, 8, 3);
  c.fill();
  if (glow > 0) {
    c.fillStyle = `rgba(255,240,180,${glow})`;
    c.beginPath();
    c.arc(-4, -10, 14 * glow, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

function drums(c: CanvasRenderingContext2D, hit: number) {
  c.save();
  c.translate(-2, -2);
  c.fillStyle = "#e8f0ff";
  c.beginPath();
  c.ellipse(0, -14, 22, 8, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = BLUE.core;
  c.fillRect(-22, -14, 44, 16);
  c.fillStyle = BLUE.deep;
  c.beginPath();
  c.ellipse(0, 2, 22, 6, 0, 0, Math.PI * 2);
  c.fill();
  // cymbal
  c.fillStyle = GOLD;
  c.beginPath();
  c.ellipse(32, -34 + hit * 2, 13, 3.5, -0.15 + hit * 0.2, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#c9a03a";
  c.fillRect(31, -34, 2, 34);
  // sticks
  c.strokeStyle = "#f2d8a8";
  c.lineWidth = 3;
  c.lineCap = "round";
  const a = -0.9 + hit * 0.9;
  for (const sx of [-10, 12]) {
    c.save();
    c.translate(sx, -30);
    c.rotate(sx < 0 ? a : -a);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(sx < 0 ? 18 : -18, 12);
    c.stroke();
    c.restore();
  }
  c.restore();
}

export function drawBand(c: CanvasRenderingContext2D, L: Lay, band: BandId, t: number, beat: number, act: [number, number]) {
  const { x, y, s } = L.band;
  const bounce = Math.abs(Math.sin(beat * Math.PI)) * 4;
  // player 1 on keytar (left), player 2 on drums (right)
  const pos = [x - 70 * s, x + 70 * s];
  for (const k of [0, 1] as const) {
    c.save();
    c.translate(pos[k], y);
    c.scale(s * 1.35, s * 1.35);
    if (k === 1) {
      c.save();
      c.translate(0, 0);
      drums(c, act[1]);
      c.restore();
      c.translate(0, -16);
    }
    if (band === "turtles") {
      c.save();
      if (k === 1) c.scale(-1, 1);
      turtle(c, k ? BLUE.core : PINK.core, t + k * 0.7, bounce * (k ? 0.6 : 1));
      c.restore();
    } else {
      drawCharacter(c, band === "bunnies" ? "bunnies" : "shakers", k, { x: 0, y: -bounce, face: k ? -1 : 1, air: false, vy: 0, t: t + k, squash: 0 }, 46, false);
    }
    if (k === 0) keytar(c, act[0]);
    c.restore();
  }
}


/* ---------------------------------------------------------------- highways and notes */

export type Fx = { p: 0 | 1; j: Judge; at: number; lane: number };

function tile(c: CanvasRenderingContext2D, L: Lay, k: number, lane: number, f: number, look: number, col: string, deep: string, alpha: number, heart: boolean) {
  const df = L.tile / look;
  const q = quad(L, k, lane, f - df, f, 0.09);
  const s = q[3].x - q[0].x; // unused width hint
  void s;
  c.globalAlpha = alpha;
  // the tile's front edge (gives it a thickness)
  const th = Math.max(2, 5 * at(L, k, lane, f).s);
  const front = [q[3], q[2], { x: q[2].x, y: q[2].y + th }, { x: q[3].x, y: q[3].y + th }];
  c.fillStyle = deep;
  poly(c, front);
  c.fill();
  // the face
  const gr = c.createLinearGradient(0, q[0].y, 0, q[3].y);
  gr.addColorStop(0, col);
  gr.addColorStop(1, deep);
  c.fillStyle = gr;
  c.lineJoin = "round";
  c.lineWidth = 3;
  c.strokeStyle = col;
  poly(c, q);
  c.fill();
  c.stroke();
  // a glint along the far edge
  c.fillStyle = "rgba(255,255,255,0.55)";
  const g0 = at(L, k, lane + 0.2, f - df * 0.82);
  const g1 = at(L, k, lane + 0.8, f - df * 0.82);
  c.fillRect(g0.x, g0.y - 1, g1.x - g0.x, Math.max(1.5, 2 * g0.s));
  if (heart) {
    const m = at(L, k, lane + 0.5, f - df / 2);
    c.fillStyle = "#fff";
    c.font = `900 ${Math.round(16 * m.s)}px system-ui, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("♥", m.x, m.y + 1);
  }
  c.globalAlpha = 1;
}

export function drawHighways(c: CanvasRenderingContext2D, L: Lay, pl: Play, now: number, diff: Diff, held: boolean[][], keys: [string[], string[]], fx: Fx[], wall: number) {
  const look = LOOK[diff];
  const spb = pl.spb;
  const dbl = now < pl.dbl;
  const pulse = 0.5 + 0.5 * Math.cos((now / spb) * Math.PI * 2);
  for (const k of [0, 1] as const) {
    const g = L.hw[k];
    const col = k ? BLUE : PINK;
    const rail = dbl ? GOLD : col.core;
    // a held lane glows (the glass, lanes and rails are in the stage's cached layer)
    for (let lane = 0; lane < 3; lane++) {
      if (!held[k][lane]) continue;
      const q = quad(L, k, lane, 0.45, 1.12, 0.02);
      const lg = c.createLinearGradient(0, q[0].y, 0, g.hit);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(1, k ? "rgba(79,176,255,0.28)" : "rgba(255,111,163,0.28)");
      c.fillStyle = lg;
      poly(c, q);
      c.fill();
    }
    // beat lines across, a brighter one on each bar's first beat
    const b0 = Math.ceil(now / spb);
    for (let b = b0; b * spb < now + look; b++) {
      const f = 1 - (b * spb - now) / look;
      const a = at(L, k, 0, f);
      const e = at(L, k, 3, f);
      c.strokeStyle = "#fff";
      c.globalAlpha = 0.05 + 0.1 * f;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(e.x, e.y);
      c.stroke();
    }
    c.globalAlpha = 1;
    // the hit bar and the pads: square tiles, outlined, lit while pressed
    const bl = at(L, k, 0, 1);
    const br = at(L, k, 3, 1);
    c.fillStyle = rail;
    c.globalAlpha = 0.45 + 0.4 * pulse;
    c.fillRect(bl.x, bl.y - 1.5, br.x - bl.x, 3);
    c.globalAlpha = 1;
    const df = L.tile / look;
    for (let lane = 0; lane < 3; lane++) {
      const q = quad(L, k, lane, 1 - df * 0.5, 1 + df * 1.5, 0.09);
      const on = held[k][lane];
      c.lineJoin = "round";
      c.fillStyle = on ? col.core : "rgba(8,4,20,0.7)";
      poly(c, q);
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = on ? "#fff" : col.core;
      c.stroke();
      // inner frame
      const qi = quad(L, k, lane, 1 - df * 0.2, 1 + df * 1.2, 0.2);
      c.lineWidth = 1.5;
      c.strokeStyle = on ? "rgba(255,255,255,0.7)" : `${col.core}66`;
      poly(c, qi);
      c.stroke();
      if (keys[k][lane]) {
        const m = at(L, k, lane + 0.5, 1 + df * 0.5);
        c.fillStyle = on ? "#1a0b2e" : col.ink;
        c.font = `800 ${Math.round(Math.max(11, Math.min(18, g.wb / 7)))}px Figtree, system-ui, sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(keys[k][lane], m.x, m.y + 1);
      }
    }
  }
  // the notes
  const visible: Note[] = [];
  for (let i = 0; i < pl.notes.length; i++) {
    const n = pl.notes[i];
    if (n.t < now - 0.25) continue;
    if (n.t > now + look) break;
    if (pl.done[i] && pl.done[i] !== "miss") continue;
    visible.push(n);
  }
  // duet ties across the middle, under the tiles
  for (const n of visible) {
    if (!n.duet || n.p !== 0) continue;
    const f = 1 - (n.t - now) / look;
    const a = at(L, 0, 2.9, f - L.tile / look / 2);
    const b = at(L, 1, 0.1, f - L.tile / look / 2);
    const gl = c.createLinearGradient(a.x, 0, b.x, 0);
    gl.addColorStop(0, "rgba(255,211,107,0.9)");
    gl.addColorStop(0.5, "rgba(255,240,200,0.5)");
    gl.addColorStop(1, "rgba(255,211,107,0.9)");
    c.fillStyle = gl;
    const hh = Math.max(2, 4 * a.s);
    c.fillRect(a.x, a.y - hh / 2, b.x - a.x, hh);
  }
  for (const n of visible) {
    const f = 1 - (n.t - now) / look;
    const missed = pl.done[n.id] === "miss";
    const col = n.duet ? GOLD : n.p ? BLUE.core : PINK.core;
    const deep = n.duet ? "#b9801f" : n.p ? BLUE.deep : PINK.deep;
    tile(c, L, n.p, n.lane, f, look, col, deep, missed ? 0.28 : 1, n.duet);
  }
  // hits: a column of light up the lane and a square ring off the pad; the word over the highway
  for (const e of fx) {
    const age = (wall - e.at) / 1000;
    if (age > 0.6) continue;
    const g = L.hw[e.p];
    const col = e.p ? BLUE : PINK;
    const df = L.tile / look;
    if (e.j !== "miss") {
      const a = 1 - age / 0.25;
      if (a > 0) {
        const q = quad(L, e.p, e.lane, 0.55, 1 + df * 0.5, 0.09);
        const bg = c.createLinearGradient(0, q[0].y, 0, q[3].y);
        bg.addColorStop(0, "rgba(255,255,255,0)");
        bg.addColorStop(1, e.j === "perfect" ? "rgba(255,226,150,0.55)" : e.p ? "rgba(79,176,255,0.45)" : "rgba(255,111,163,0.45)");
        c.globalAlpha = a;
        c.fillStyle = bg;
        poly(c, q);
        c.fill();
        const grow = 0.09 - age * 0.35;
        const q2 = quad(L, e.p, e.lane, 1 - df * (0.5 + age * 2.5), 1 + df * (1.5 + age * 2.5), grow);
        c.strokeStyle = e.j === "perfect" ? GOLD : col.core;
        c.lineWidth = 3;
        poly(c, q2);
        c.stroke();
        c.globalAlpha = 1;
      }
    }
    if (age < 0.5) {
      c.globalAlpha = 1 - age / 0.5;
      c.fillStyle = e.j === "miss" ? "#bdb4d1" : e.j === "perfect" ? GOLD : col.core;
      c.font = `900 ${Math.round(Math.max(16, Math.min(30, g.wb / 5.5)))}px Figtree, system-ui, sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(WORD[e.j], g.cx, g.hit - (g.hit - g.top) * 0.28 - age * 26);
      c.globalAlpha = 1;
    }
  }
}

let WORD: Record<Judge, string> = { perfect: "Perfect!", great: "Great", good: "Good", miss: "Miss" };
export const setWords = (w: Record<Judge, string>) => (WORD = w);

/** A small picture of a band for the picker. */
export function drawBandThumb(c: CanvasRenderingContext2D, band: BandId, w: number, h: number) {
  c.clearRect(0, 0, w, h);
  for (const k of [0, 1] as const) {
    c.save();
    c.translate(w * (k ? 0.68 : 0.32), h - 4);
    const sc = h / 64;
    c.scale(sc, sc);
    if (band === "turtles") {
      if (k) c.scale(-1, 1);
      turtle(c, k ? BLUE.core : PINK.core, 0.4 + k, 0);
    } else drawCharacter(c, band === "bunnies" ? "bunnies" : "shakers", k, { x: 0, y: 0, face: k ? -1 : 1, air: false, vy: 0, t: 0.3 + k, squash: 0 }, 40, false);
    c.restore();
  }
}

