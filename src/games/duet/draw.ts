/**
 * Duet Rhythm's stage, drawn on one canvas each frame: night-club stage with curtains and swaying lights, the band
 * (player 1 on keytar, player 2 on drums) in the middle, and a note highway each side, falling towards the key rings.
 * Gold duet notes come down both highways at once, tied by a ribbon of light.
 */
import { drawCharacter } from "../seesaw/draw";
import { LOOK, type Judge, type Play } from "./engine";
import type { Diff, Note } from "./songs";

export const PINK = { core: "#ff6fa3", glow: "rgba(255,111,163,0.55)", deep: "#c2185b" };
export const BLUE = { core: "#4fb0ff", glow: "rgba(79,176,255,0.55)", deep: "#1565c0" };
export const GOLD = "#ffd36b";
export const BANDS = ["turtles", "bunnies", "shakers"] as const;
export type BandId = (typeof BANDS)[number];

export type Lay = {
  w: number;
  h: number;
  /** The two highways: centre x, top y, hit-line y, half-width at the top and at the line. */
  hw: { cx: number; top: number; hit: number; wt: number; wb: number }[];
  /** The band: centre and scale. */
  band: { x: number; y: number; s: number };
  narrow: boolean;
};

export function layout(w: number, h: number): Lay {
  const narrow = w / h < 1.05;
  if (narrow) {
    // upright phone: the band on top, the two highways side by side below
    const top = h * 0.36;
    const hit = h - 46;
    const half = w / 4;
    return { w, h, narrow, band: { x: w / 2, y: h * 0.26, s: Math.min(1.2, w / 330) }, hw: [0, 1].map((k) => ({ cx: half + k * w * 0.5, top, hit, wt: half * 0.42, wb: half * 0.92 })) };
  }
  const hwW = Math.min(w * 0.17, 230);
  return {
    w,
    h,
    narrow,
    band: { x: w / 2, y: h * 0.52, s: Math.min(1.7, h / 360) },
    hw: [0, 1].map((k) => ({ cx: k ? w - hwW - w * 0.03 : hwW + w * 0.03, top: h * 0.14, hit: h - Math.max(44, h * 0.1), wt: hwW * 0.38, wb: hwW })),
  };
}

/** Where a note is at a moment: its height on the highway (0 at the top, 1 at the line) and its pixel spot. */
function place(L: Lay, k: number, lane: number, f: number) {
  const g = L.hw[k];
  // a gentle perspective: notes speed up as they come near
  const e = f * f * 0.35 + f * 0.65;
  const y = g.top + (g.hit - g.top) * e;
  const half = g.wt + (g.wb - g.wt) * e;
  const x = g.cx - half + ((lane + 0.5) / 3) * half * 2;
  return { x, y, s: 0.45 + 0.55 * e };
}

/* ---------------------------------------------------------------- the stage */

export function drawStage(c: CanvasRenderingContext2D, L: Lay, t: number, beat: number, dbl: boolean) {
  const { w, h } = L;
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#1a0d3a");
  g.addColorStop(0.6, "#2c0f48");
  g.addColorStop(1, "#120a2a");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  // light beams, swaying to the beat
  const beams: [number, string][] = [[0.14, "255,111,163"], [0.38, "255,211,107"], [0.62, "180,140,255"], [0.86, "79,176,255"]];
  beams.forEach(([fx, col], i) => {
    const sway = Math.sin(t * 0.7 + i * 1.7) * 0.25;
    c.save();
    c.translate(w * fx, -10);
    c.rotate(sway);
    const bg = c.createLinearGradient(0, 0, 0, h * 0.8);
    bg.addColorStop(0, `rgba(${col},${dbl ? 0.28 : 0.16})`);
    bg.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = bg;
    c.beginPath();
    c.moveTo(-8, 0);
    c.lineTo(8, 0);
    c.lineTo(w * 0.09, h * 0.8);
    c.lineTo(-w * 0.09, h * 0.8);
    c.closePath();
    c.fill();
    c.restore();
  });
  // curtain swags across the top
  c.fillStyle = "#7a1a3a";
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(w, 0);
  const sw = Math.max(70, w / 9);
  for (let x = w; x >= 0; x -= sw) c.quadraticCurveTo(x - sw / 2, Math.min(40, h * 0.07), x - sw, 0);
  c.closePath();
  c.fill();
  c.fillStyle = "rgba(255,190,210,0.18)";
  c.fillRect(0, 0, w, 4);
  // the stage the band stands on
  const { x, y, s } = L.band;
  const sw2 = 240 * s;
  c.fillStyle = "#3a1c5a";
  c.beginPath();
  c.moveTo(x - sw2, y + 4 * s);
  c.lineTo(x + sw2, y + 4 * s);
  c.lineTo(x + sw2 + 30 * s, y + 34 * s);
  c.lineTo(x - sw2 - 30 * s, y + 34 * s);
  c.closePath();
  c.fill();
  c.fillStyle = "#5a2a7a";
  c.fillRect(x - sw2 - 30 * s, y + 34 * s, (sw2 + 30 * s) * 2, 10 * s);
  for (let i = 0; i < 14; i++) {
    const on = (Math.floor(beat) + i) % 2 === 0;
    c.fillStyle = on ? GOLD : "rgba(255,211,107,0.3)";
    c.beginPath();
    c.arc(x - sw2 - 20 * s + (i * (sw2 * 2 + 40 * s)) / 13, y + 39 * s, 3 * s, 0, Math.PI * 2);
    c.fill();
  }
  // spotlight pool
  const sp = c.createRadialGradient(x, y, 0, x, y, 220 * s);
  sp.addColorStop(0, "rgba(255,242,200,0.22)");
  sp.addColorStop(1, "rgba(255,242,200,0)");
  c.fillStyle = sp;
  c.fillRect(x - 230 * s, y - 230 * s, 460 * s, 280 * s);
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

export function drawHighways(c: CanvasRenderingContext2D, L: Lay, pl: Play, now: number, diff: Diff, held: boolean[][], keys: [string[], string[]], fx: Fx[], wall: number) {
  const look = LOOK[diff];
  for (const k of [0, 1] as const) {
    const g = L.hw[k];
    const col = k ? BLUE : PINK;
    // the lane floor
    const gr = c.createLinearGradient(0, g.top, 0, g.hit);
    gr.addColorStop(0, "rgba(0,0,0,0)");
    gr.addColorStop(1, k ? "rgba(79,176,255,0.24)" : "rgba(255,111,163,0.24)");
    c.fillStyle = gr;
    c.beginPath();
    c.moveTo(g.cx - g.wt, g.top);
    c.lineTo(g.cx + g.wt, g.top);
    c.lineTo(g.cx + g.wb, g.hit + 30);
    c.lineTo(g.cx - g.wb, g.hit + 30);
    c.closePath();
    c.fill();
    c.strokeStyle = col.core;
    c.globalAlpha = 0.55;
    c.lineWidth = 2;
    c.stroke();
    c.globalAlpha = 0.22;
    for (const f of [1 / 3, 2 / 3]) {
      c.beginPath();
      c.moveTo(g.cx - g.wt + 2 * g.wt * f, g.top);
      c.lineTo(g.cx - g.wb + 2 * g.wb * f, g.hit + 30);
      c.stroke();
    }
    // beat lines crossing the highway
    c.globalAlpha = 0.18;
    const spb = pl.spb;
    const b0 = Math.ceil(now / spb);
    for (let b = b0; b * spb < now + look; b++) {
      const f = 1 - (b * spb - now) / look;
      const top = place(L, k, -0.5, f);
      const end = place(L, k, 2.5, f);
      c.lineWidth = b % 4 === 0 ? 2 : 1;
      c.beginPath();
      c.moveTo(top.x, top.y);
      c.lineTo(end.x, end.y);
      c.stroke();
    }
    c.globalAlpha = 1;
    // the line and the key rings
    const lw = g.wb * 2;
    c.fillStyle = col.core;
    c.globalAlpha = 0.6 + 0.4 * Math.max(0, Math.cos((now / spb) * Math.PI * 2));
    c.fillRect(g.cx - g.wb, g.hit - 2, lw, 4);
    c.globalAlpha = 1;
    for (let lane = 0; lane < 3; lane++) {
      const p = place(L, k, lane, 1);
      const r = Math.min(26, g.wb / 3.4);
      c.fillStyle = held[k][lane] ? col.core : "rgba(0,0,0,0.35)";
      c.beginPath();
      c.arc(p.x, p.y, r, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = col.core;
      c.lineWidth = 4;
      c.stroke();
      if (keys[k][lane]) {
        c.fillStyle = "#fff";
        c.font = `800 ${Math.round(r * 0.62)}px Figtree, system-ui, sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(keys[k][lane], p.x, p.y + 1);
      }
    }
  }
  // notes (both highways), duet ribbons first
  const visible: Note[] = [];
  for (let i = 0; i < pl.notes.length; i++) {
    const n = pl.notes[i];
    if (n.t < now - 0.2) continue;
    if (n.t > now + look) break;
    if (pl.done[i] && pl.done[i] !== "miss") continue;
    visible.push(n);
  }
  for (const n of visible) {
    if (!n.duet || n.p !== 0) continue;
    const f = 1 - (n.t - now) / look;
    const a = place(L, 0, 1, f);
    const b = place(L, 1, 1, f);
    c.strokeStyle = GOLD;
    c.globalAlpha = 0.75;
    c.lineWidth = 3 * a.s;
    c.setLineDash([2, 10 * a.s]);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.quadraticCurveTo((a.x + b.x) / 2, a.y - 50 * a.s, b.x, b.y);
    c.stroke();
    c.setLineDash([]);
    c.globalAlpha = 1;
  }
  for (const n of visible) {
    const f = 1 - (n.t - now) / look;
    const p = place(L, n.p, n.lane, f);
    const missed = pl.done[n.id] === "miss";
    const col = n.duet ? GOLD : n.p ? BLUE.core : PINK.core;
    const rx = Math.min(26, L.hw[n.p].wb / 3.6) * p.s;
    c.globalAlpha = missed ? 0.3 : 1;
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(p.x, p.y, rx, rx * 0.55, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.beginPath();
    c.ellipse(p.x, p.y - rx * 0.12, rx * 0.5, rx * 0.2, 0, 0, Math.PI * 2);
    c.fill();
    if (n.duet) {
      c.fillStyle = "#ff5f9a";
      c.font = `${Math.round(rx * 0.9)}px system-ui`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("♥", p.x, p.y + 1);
    }
    c.globalAlpha = 1;
  }
  // hit bursts and words
  for (const f of fx) {
    const age = (wall - f.at) / 1000;
    if (age > 0.6) continue;
    const g = L.hw[f.p];
    const col = f.p ? BLUE : PINK;
    if (f.j !== "miss") {
      const p = place(L, f.p, f.lane, 1);
      c.strokeStyle = f.j === "perfect" ? GOLD : col.core;
      c.globalAlpha = 1 - age / 0.4;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(p.x, p.y, 20 + age * 90, 0, Math.PI * 2);
      c.stroke();
      c.globalAlpha = 1;
    }
    if (age < 0.5) {
      c.globalAlpha = 1 - age / 0.5;
      c.fillStyle = f.j === "miss" ? "#c9c2d8" : f.j === "perfect" ? GOLD : col.core;
      c.font = `900 ${Math.round(Math.min(26, g.wb / 6))}px Figtree, system-ui, sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(WORD[f.j], g.cx, g.hit - 60 - age * 30);
      c.globalAlpha = 1;
    }
  }
}

let WORD: Record<Judge, string> = { perfect: "Perfect!", great: "Great", good: "Good", miss: "Miss" };
export const setWords = (w: Record<Judge, string>) => (WORD = w);

/** The Harmony meter and the combo, under the band. */
export function drawMeter(c: CanvasRenderingContext2D, L: Lay, harmony: number, dblLeft: number, label: string, dblLabel: string, combo: [number, number]) {
  const { x, y, s } = L.band;
  const w = Math.min(320 * s, L.narrow ? L.w * 0.7 : 340);
  const top = y + 58 * s;
  c.fillStyle = "rgba(255,255,255,0.12)";
  c.beginPath();
  c.roundRect(x - w / 2, top, w, 14, 7);
  c.fill();
  const fill = dblLeft > 0 ? 1 : harmony;
  const gr = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  gr.addColorStop(0, PINK.core);
  gr.addColorStop(1, BLUE.core);
  c.fillStyle = gr;
  c.beginPath();
  c.roundRect(x - w / 2, top, Math.max(14, w * fill), 14, 7);
  c.fill();
  c.textAlign = "center";
  c.textBaseline = "top";
  c.font = `800 ${Math.round(12 * Math.min(1.2, s))}px Figtree, system-ui, sans-serif`;
  c.fillStyle = dblLeft > 0 ? GOLD : "#ffd1de";
  c.fillText(dblLeft > 0 ? dblLabel : label, x, top + 20);
  if (!L.narrow) {
    c.font = `900 ${Math.round(18 * Math.min(1.3, s))}px Figtree, system-ui, sans-serif`;
    c.fillStyle = PINK.core;
    if (combo[0] >= 5) c.fillText(`×${combo[0]}`, x - w / 2 + 20, top + 44);
    c.fillStyle = BLUE.core;
    if (combo[1] >= 5) c.fillText(`×${combo[1]}`, x + w / 2 - 20, top + 44);
  }
}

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
