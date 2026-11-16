/**
 * Heartstring's picture, "Lantern Rooftops": a twilight sky with a big moon, far rooftops, strings of paper
 * lanterns, brown stone roofs, glowing pink and blue blocks, and two little lantern spirits tied by a glowing
 * string. Everything is drawn from the level and the engine's own numbers, so what you see is what you touch.
 */
import { H, ROPE, tension, W, type Game, type Level } from "./engine";

export const ROSA = { core: "#ff6f99", glow: "#ffd1de", deep: "#c23a66" };
export const BLU = { core: "#4f9bff", glow: "#d7ecff", deep: "#2a5fc0" };
const GATE_COL = ["#ffc86b", "#7fe0c8", "#c79bff"];

export type View = { w: number; h: number; t: number; ox: number; oy: number };

/** Tile size and camera: the whole level when it fits well, otherwise zoomed in and following the pair. */
export function makeView(w: number, h: number, lv: Level, g: Game | null, prev: View | null): View {
  const fit = Math.min(w / lv.w, h / lv.h);
  // small screens zoom in to at least 26 px a tile and follow the pair
  const t = Math.max(8, fit < 26 ? 26 : fit);
  const worldW = lv.w * t;
  const worldH = lv.h * t;
  let ox = (w - worldW) / 2;
  // the roofs sit on the bottom of the frame, the sky takes what is left above
  let oy = h - worldH;
  if (worldW > w + 0.5 && g) {
    const mid = ((g.p[0].x + g.p[1].x) / 2 + W / 2) * t;
    const want = Math.min(0, Math.max(w - worldW, w / 2 - mid));
    ox = prev && prev.t === t ? prev.ox + (want - prev.ox) * 0.12 : want;
  }
  if (worldH > h + 0.5 && g) {
    const mid = ((g.p[0].y + g.p[1].y) / 2 + H / 2) * t;
    const want = Math.min(0, Math.max(h - worldH, h / 2 - mid));
    oy = prev && prev.t === t ? prev.oy + (want - prev.oy) * 0.12 : want;
  }
  return { w, h, t, ox, oy };
}

function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** A tiny repeatable random so the backdrop is the same every frame. */
function rand(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** The sky, moon, far roofs and lantern strings: drawn once per size into a cached canvas. */
export function drawSky(c: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#1a1440");
  g.addColorStop(0.45, "#2c1d55");
  g.addColorStop(0.78, "#4a2a5e");
  g.addColorStop(1, "#6b3a5c");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const r = rand(seed);
  // stars
  for (let i = 0; i < 70; i++) {
    const x = r() * w;
    const y = r() * h * 0.55;
    c.globalAlpha = 0.25 + r() * 0.55;
    c.fillStyle = "#fff4e0";
    c.fillRect(x, y, r() < 0.15 ? 2 : 1.2, r() < 0.15 ? 2 : 1.2);
  }
  c.globalAlpha = 1;
  // moon
  const m = Math.min(w, h);
  const mx = w * 0.8;
  const my = h * 0.2;
  const mr = m * 0.085;
  const halo = c.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 4);
  halo.addColorStop(0, "rgba(255,231,191,0.35)");
  halo.addColorStop(1, "rgba(255,231,191,0)");
  c.fillStyle = halo;
  c.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
  c.fillStyle = "#ffe7bf";
  c.beginPath();
  c.arc(mx, my, mr, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "rgba(220,180,140,0.35)";
  c.beginPath();
  c.arc(mx - mr * 0.3, my - mr * 0.2, mr * 0.22, 0, Math.PI * 2);
  c.arc(mx + mr * 0.35, my + mr * 0.3, mr * 0.14, 0, Math.PI * 2);
  c.fill();
  // two rows of far rooftops
  const rows: [number, string, number][] = [
    [0.62, "#3a2350", 0.11],
    [0.74, "#2b1a3e", 0.14],
  ];
  rows.forEach(([base, col, var_]) => {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, h);
    let x = -10;
    while (x < w + 10) {
      const bw = (0.05 + r() * 0.08) * w;
      const top = h * (base - r() * var_);
      c.lineTo(x, top);
      if (r() < 0.45) {
        c.lineTo(x + bw / 2, top - bw * 0.35);
        c.lineTo(x + bw, top);
      } else c.lineTo(x + bw, top);
      // a lit window now and then
      x += bw;
    }
    c.lineTo(w + 10, h);
    c.closePath();
    c.fill();
  });
  c.fillStyle = "rgba(255,200,120,0.55)";
  for (let i = 0; i < 26; i++) {
    const x = r() * w;
    const y = h * (0.66 + r() * 0.3);
    c.fillRect(x, y, 3, 4);
  }
  // lantern strings across the sky
  for (let k = 0; k < 1; k++) {
    const y0 = h * (0.12 + k * 0.17);
    const sag = h * 0.07;
    c.strokeStyle = "rgba(40,20,40,0.6)";
    c.lineWidth = 1.2;
    c.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = u * w;
      const y = y0 + Math.sin(u * Math.PI) * sag + (k ? -u * h * 0.04 : u * h * 0.03);
      if (i) c.lineTo(x, y);
      else c.moveTo(x, y);
    }
    c.stroke();
    const n = Math.max(5, Math.round(w / 130));
    for (let i = 1; i < n; i++) {
      const u = i / n;
      const x = u * w;
      const y = y0 + Math.sin(u * Math.PI) * sag + (k ? -u * h * 0.04 : u * h * 0.03);
      const col = ["#ff8a5c", "#ffb36b", "#ff6f99", "#ffd36b"][(i + k) % 4];
      const lr = Math.max(4, m * 0.012);
      const glow = c.createRadialGradient(x, y + lr, 0, x, y + lr, lr * 4);
      glow.addColorStop(0, "rgba(255,180,110,0.35)");
      glow.addColorStop(1, "rgba(255,180,110,0)");
      c.fillStyle = glow;
      c.fillRect(x - lr * 4, y - lr * 3, lr * 8, lr * 8);
      c.fillStyle = col;
      rr(c, x - lr, y + 2, lr * 2, lr * 2.3, lr * 0.8);
      c.fill();
      c.fillStyle = "rgba(60,20,20,0.5)";
      c.fillRect(x - lr * 0.6, y + 2, lr * 1.2, 1.5);
      c.fillRect(x - lr * 0.6, y + 2 + lr * 2.3 - 1.5, lr * 1.2, 1.5);
    }
  }
}

const solidAt = (lv: Level, x: number, y: number) => x < 0 || x >= lv.w || (y >= 0 && y < lv.h && lv.rows[y][x] === "#");

/** The stone roofs, spikes and the door: everything that never changes, drawn once per level and size. */
export function drawStatic(c: CanvasRenderingContext2D, lv: Level, t: number) {
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const px = x * t;
      const py = y * t;
      if (ch === "#") {
        const top = !solidAt(lv, x, y - 1);
        c.fillStyle = (x + y) % 2 ? "#5a3a33" : "#55362f";
        c.fillRect(px, py, t + 0.5, t + 0.5);
        // brick lines
        c.fillStyle = "rgba(0,0,0,0.18)";
        c.fillRect(px, py + t * 0.5, t, Math.max(1, t * 0.05));
        c.fillRect(px + ((y % 2) * t) / 2, py, Math.max(1, t * 0.05), t * 0.5);
        c.fillRect(px + (((y + 1) % 2) * t) / 2, py + t * 0.5, Math.max(1, t * 0.05), t * 0.5);
        if (top) {
          // a row of roof tiles on every top edge
          c.fillStyle = "#8a5a48";
          c.fillRect(px, py, t + 0.5, t * 0.3);
          c.fillStyle = "#a8705a";
          for (let k = 0; k < 3; k++) {
            c.beginPath();
            c.arc(px + (k + 0.5) * (t / 3), py + t * 0.3, t / 6, 0, Math.PI);
            c.fill();
          }
          c.fillStyle = "rgba(255,220,180,0.25)";
          c.fillRect(px, py, t + 0.5, Math.max(1, t * 0.06));
        }
        if (!solidAt(lv, x - 1, y)) {
          c.fillStyle = "rgba(0,0,0,0.22)";
          c.fillRect(px, py, Math.max(1, t * 0.08), t);
        }
        if (!solidAt(lv, x + 1, y)) {
          c.fillStyle = "rgba(255,210,170,0.1)";
          c.fillRect(px + t - Math.max(1, t * 0.08), py, Math.max(1, t * 0.08), t);
        }
      } else if (ch === "^") {
        c.fillStyle = "#2a1726";
        c.fillRect(px, py + t * 0.82, t + 0.5, t * 0.18);
        for (let k = 0; k < 3; k++) {
          const sx = px + (k * t) / 3;
          const g = c.createLinearGradient(0, py + t * 0.3, 0, py + t);
          g.addColorStop(0, "#d9c7d2");
          g.addColorStop(1, "#5e4a5c");
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(sx + t * 0.02, py + t * 0.85);
          c.lineTo(sx + t / 6, py + t * 0.32);
          c.lineTo(sx + t / 3 - t * 0.02, py + t * 0.85);
          c.closePath();
          c.fill();
        }
      }
    }
  // the door: an arched doorway two tiles tall with a lantern over it
  const [dx, dy] = lv.door;
  const x0 = dx * t - t * 0.15;
  const y0 = (dy - 1) * t;
  const dw = t * 1.3;
  const dh = t * 2;
  c.fillStyle = "#3a2030";
  c.beginPath();
  c.moveTo(x0 - t * 0.12, y0 + dh);
  c.lineTo(x0 - t * 0.12, y0 + dw * 0.5);
  c.arc(x0 + dw / 2, y0 + dw * 0.5, dw / 2 + t * 0.12, Math.PI, 0);
  c.lineTo(x0 + dw + t * 0.12, y0 + dh);
  c.closePath();
  c.fill();
  const inner = c.createLinearGradient(0, y0, 0, y0 + dh);
  inner.addColorStop(0, "#ffd89a");
  inner.addColorStop(1, "#ff9a5c");
  c.fillStyle = inner;
  c.beginPath();
  c.moveTo(x0, y0 + dh);
  c.lineTo(x0, y0 + dw * 0.5);
  c.arc(x0 + dw / 2, y0 + dw * 0.5, dw / 2, Math.PI, 0);
  c.lineTo(x0 + dw, y0 + dh);
  c.closePath();
  c.fill();
  c.strokeStyle = "rgba(90,40,30,0.6)";
  c.lineWidth = Math.max(1, t * 0.06);
  c.beginPath();
  c.moveTo(x0 + dw / 2, y0 + t * 0.05);
  c.lineTo(x0 + dw / 2, y0 + dh);
  c.stroke();
  // a heart over the door
  heart(c, x0 + dw / 2, y0 - t * 0.35, t * 0.32, "#ff6f99");
}

export function heart(c: CanvasRenderingContext2D, x: number, y: number, s: number, col: string) {
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.3, y + s * 0.1, x - s * 0.7, y - s * 0.9, x, y - s * 0.3);
  c.bezierCurveTo(x + s * 0.7, y - s * 0.9, x + s * 1.3, y + s * 0.1, x, y + s * 0.9);
  c.fill();
}

function star(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  c.closePath();
  c.fill();
}

const BLOCK = { p: ["rgba(255,143,177,0.85)", "#ffd1de", "#c23a66"], b: ["rgba(120,190,255,0.85)", "#d7ecff", "#2a5fc0"] };

/** Things that change: blocks, plates, gates, glow bridges, stars, the two lanterns and their string. */
export function drawLive(c: CanvasRenderingContext2D, g: Game, v: View, now: number, active: number) {
  const { t } = v;
  const lv = g.lv;
  c.save();
  c.translate(v.ox, v.oy);
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const px = x * t;
      const py = y * t;
      if (ch === "p" || ch === "b") {
        const [fill, hi, lo] = BLOCK[ch];
        c.fillStyle = fill;
        rr(c, px + 1, py + 1, t - 2, t - 2, t * 0.18);
        c.fill();
        c.strokeStyle = hi;
        c.globalAlpha = 0.55;
        c.lineWidth = Math.max(1, t * 0.06);
        c.stroke();
        c.globalAlpha = 1;
        c.fillStyle = lo;
        c.globalAlpha = 0.35;
        c.fillRect(px + t * 0.2, py + t * 0.62, t * 0.6, t * 0.1);
        c.globalAlpha = 1;
        c.fillStyle = "rgba(255,255,255,0.35)";
        c.fillRect(px + t * 0.2, py + t * 0.18, t * 0.35, t * 0.08);
      } else if ("123".includes(ch)) {
        const i = "123".indexOf(ch);
        const down = g.pressed[i];
        c.fillStyle = "#3a2030";
        rr(c, px + t * 0.08, py + t * 0.8, t * 0.84, t * 0.2, t * 0.06);
        c.fill();
        c.fillStyle = GATE_COL[i];
        c.globalAlpha = down ? 1 : 0.75;
        rr(c, px + t * 0.14, py + (down ? t * 0.84 : t * 0.7), t * 0.72, down ? t * 0.1 : t * 0.16, t * 0.05);
        c.fill();
        c.globalAlpha = 1;
        if (down) {
          const gl = c.createRadialGradient(px + t / 2, py + t * 0.85, 0, px + t / 2, py + t * 0.85, t * 0.9);
          gl.addColorStop(0, hexA(GATE_COL[i], 0.45));
          gl.addColorStop(1, hexA(GATE_COL[i], 0));
          c.fillStyle = gl;
          c.fillRect(px - t * 0.4, py, t * 1.8, t);
        }
      } else if ("!@%".includes(ch)) {
        const i = "!@%".indexOf(ch);
        const open = g.pressed[i];
        const col = GATE_COL[i];
        if (open) {
          c.strokeStyle = hexA(col, 0.35);
          c.setLineDash([t * 0.12, t * 0.12]);
          c.lineWidth = Math.max(1, t * 0.05);
          c.strokeRect(px + t * 0.15, py + 1, t * 0.7, t - 2);
          c.setLineDash([]);
        } else {
          c.fillStyle = "#4a2a38";
          c.fillRect(px + t * 0.1, py, t * 0.8, t);
          c.fillStyle = col;
          for (let k = 0; k < 3; k++) c.fillRect(px + t * (0.18 + k * 0.25), py, t * 0.12, t);
          c.fillStyle = "rgba(0,0,0,0.25)";
          c.fillRect(px + t * 0.1, py + t * 0.45, t * 0.8, t * 0.1);
        }
      } else if ("xyz".includes(ch)) {
        const i = "xyz".indexOf(ch);
        const on = g.pressed[i];
        const col = GATE_COL[i];
        if (on) {
          const gl = c.createLinearGradient(0, py, 0, py + t * 0.5);
          gl.addColorStop(0, "#fff6dc");
          gl.addColorStop(1, col);
          c.fillStyle = gl;
          rr(c, px + 1, py + 1, t - 2, t * 0.42, t * 0.12);
          c.fill();
          c.fillStyle = hexA(col, 0.25);
          c.fillRect(px, py - t * 0.3, t, t * 0.3);
        } else {
          c.strokeStyle = hexA(col, 0.55);
          c.setLineDash([t * 0.1, t * 0.1]);
          c.lineWidth = Math.max(1, t * 0.05);
          rr(c, px + 2, py + 2, t - 4, t * 0.38, t * 0.1);
          c.stroke();
          c.setLineDash([]);
        }
      }
    }
  // stars
  lv.stars.forEach(([sx, sy], i) => {
    if (g.stars[i]) return;
    const bob = Math.sin(now / 380 + i) * t * 0.06;
    const x = (sx + 0.5) * t;
    const y = (sy + 0.5) * t + bob;
    const gl = c.createRadialGradient(x, y, 0, x, y, t * 0.8);
    gl.addColorStop(0, "rgba(255,226,140,0.5)");
    gl.addColorStop(1, "rgba(255,226,140,0)");
    c.fillStyle = gl;
    c.fillRect(x - t, y - t, t * 2, t * 2);
    c.fillStyle = "#ffd76b";
    star(c, x, y, t * 0.34);
    c.fillStyle = "#fff3c4";
    star(c, x - t * 0.04, y - t * 0.05, t * 0.14);
  });
  drawString(c, g, t, now);
  g.p.forEach((b, k) => lantern(c, g, k, t, now, active));
  c.restore();
  if (g.flash > 0) {
    c.fillStyle = `rgba(255,111,153,${(g.flash / 0.5) * 0.25})`;
    c.fillRect(0, 0, v.w, v.h);
  }
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** The string sags when slack and goes straight and bright when taut; a little heart rides in the middle. */
function drawString(c: CanvasRenderingContext2D, g: Game, t: number, now: number) {
  const [a, b] = g.p;
  const ax = (a.x + W / 2) * t;
  const ay = (a.y + H * 0.55) * t;
  const bx = (b.x + W / 2) * t;
  const by = (b.y + H * 0.55) * t;
  const ten = tension(g);
  const d = Math.hypot(bx - ax, by - ay);
  const sag = Math.min(Math.sqrt(Math.max(0, (ROPE * t) ** 2 - d * d)) * 0.3, d * 0.45 + t * 0.2);
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2 + sag;
  const grad = c.createLinearGradient(ax, ay, bx, by);
  grad.addColorStop(0, ROSA.core);
  grad.addColorStop(1, BLU.core);
  c.lineCap = "round";
  c.strokeStyle = grad;
  c.globalAlpha = 0.28 + ten * 0.3;
  c.lineWidth = t * (0.22 + ten * 0.12);
  c.beginPath();
  c.moveTo(ax, ay);
  c.quadraticCurveTo(mx, my, bx, by);
  c.stroke();
  c.globalAlpha = 1;
  c.lineWidth = Math.max(1.5, t * 0.07);
  c.beginPath();
  c.moveTo(ax, ay);
  c.quadraticCurveTo(mx, my, bx, by);
  c.stroke();
  // the point at the middle of the curve
  const hx = 0.25 * ax + 0.5 * mx + 0.25 * bx;
  const hy = 0.25 * ay + 0.5 * my + 0.25 * by;
  const beat = 1 + Math.sin(now / 260) * 0.08 + (g.reel >= 0 ? 0.25 : 0);
  heart(c, hx, hy, t * 0.2 * beat, ten > 0.97 ? "#fff0f4" : "#ff9ab8");
}

/** A round lantern spirit: soft glow, a paper body with ribs, little eyes that look where it goes. */
function lantern(c: CanvasRenderingContext2D, g: Game, k: number, t: number, now: number, active: number) {
  const b = g.p[k];
  const col = k ? BLU : ROSA;
  const cx = (b.x + W / 2) * t;
  const cy = (b.y + H / 2) * t - (H / 2) * t * 0.16;
  const squash = b.ground ? 1 : Math.max(0.88, Math.min(1.12, 1 - b.vy * 0.008));
  // drawn a little larger than the body it moves with, standing on the same feet
  const rx = (W / 2) * t * 1.22 * (2 - squash);
  const ry = (H / 2) * t * 1.16 * squash;
  const dim = active >= 0 && active !== k;
  const glow = c.createRadialGradient(cx, cy, 0, cx, cy, t * 1.5);
  glow.addColorStop(0, hexA(col.glow, dim ? 0.18 : 0.45));
  glow.addColorStop(1, hexA(col.glow, 0));
  c.fillStyle = glow;
  c.fillRect(cx - t * 1.5, cy - t * 1.5, t * 3, t * 3);
  // body
  const body = c.createRadialGradient(cx - rx * 0.3, cy - ry * 0.4, ry * 0.1, cx, cy, ry * 1.1);
  body.addColorStop(0, col.glow);
  body.addColorStop(0.55, col.core);
  body.addColorStop(1, col.deep);
  c.fillStyle = body;
  c.globalAlpha = dim ? 0.75 : 1;
  c.beginPath();
  c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
  // paper ribs
  c.strokeStyle = "rgba(255,255,255,0.25)";
  c.lineWidth = Math.max(1, t * 0.04);
  for (const f of [-0.5, 0, 0.5]) {
    c.beginPath();
    c.ellipse(cx + f * rx * 0.2, cy, Math.abs(rx * (1 - Math.abs(f) * 0.9)) * 0.98 + 0.01, ry * 0.98, 0, 0, Math.PI * 2);
    c.stroke();
  }
  // cap and tassel
  c.fillStyle = "#3a2030";
  rr(c, cx - rx * 0.45, cy - ry - t * 0.08, rx * 0.9, t * 0.12, t * 0.04);
  c.fill();
  rr(c, cx - rx * 0.4, cy + ry - t * 0.04, rx * 0.8, t * 0.1, t * 0.04);
  c.fill();
  // eyes: look the way it faces, blink now and then
  const blink = Math.sin(now / 900 + k * 2.1) > 0.985;
  const ex = b.face * rx * 0.18;
  c.fillStyle = "#2a1020";
  for (const s of [-1, 1]) {
    const x = cx + ex + s * rx * 0.3;
    const y = cy - ry * 0.05;
    if (blink) c.fillRect(x - t * 0.06, y, t * 0.12, Math.max(1, t * 0.03));
    else {
      c.beginPath();
      c.ellipse(x, y, t * 0.055, t * 0.08, 0, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.fillStyle = "rgba(255,255,255,0.8)";
  if (!blink)
    for (const s of [-1, 1]) {
      c.beginPath();
      c.arc(cx + ex + s * rx * 0.3 + t * 0.02, cy - ry * 0.05 - t * 0.03, t * 0.022, 0, Math.PI * 2);
      c.fill();
    }
  // blush
  c.fillStyle = hexA("#ffffff", 0.22);
  c.beginPath();
  c.ellipse(cx + ex - rx * 0.5, cy + ry * 0.25, t * 0.07, t * 0.04, 0, 0, Math.PI * 2);
  c.ellipse(cx + ex + rx * 0.5, cy + ry * 0.25, t * 0.07, t * 0.04, 0, 0, Math.PI * 2);
  c.fill();
  c.globalAlpha = 1;
  // a small marker over the one you steer in solo
  if (active === k) {
    c.fillStyle = col.glow;
    c.beginPath();
    const y = cy - ry - t * 0.32 + Math.sin(now / 200) * t * 0.04;
    c.moveTo(cx - t * 0.12, y - t * 0.1);
    c.lineTo(cx + t * 0.12, y - t * 0.1);
    c.lineTo(cx, y + t * 0.04);
    c.closePath();
    c.fill();
  }
}

/** A small picture of a level for the level cards. */
export function drawThumb(c: CanvasRenderingContext2D, lv: Level, w: number, h: number) {
  const t = Math.min(w / lv.w, h / lv.h);
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#2c1d55");
  g.addColorStop(1, "#5a3260");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate((w - lv.w * t) / 2, (h - lv.h * t) / 2);
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const col =
        ch === "#" ? "#7a4c3e" : ch === "p" ? "#ff8fb1" : ch === "b" ? "#78beff" : ch === "^" ? "#bfa9bb" : "!@%".includes(ch) ? "#ffc86b" : "xyz".includes(ch) ? "rgba(255,200,107,0.5)" : ch === "*" ? "#ffd76b" : ch === "D" ? "#ffb36b" : null;
      if (!col) continue;
      c.fillStyle = col;
      if (ch === "*") {
        star(c, (x + 0.5) * t, (y + 0.5) * t, t * 0.5);
      } else c.fillRect(x * t, y * t, t + 0.3, ch === "^" ? t * 0.5 : t + 0.3);
      if (ch === "^") c.fillRect(x * t, y * t + t * 0.5, t + 0.3, t * 0.5);
    }
  const [[rx, ry], [bx, by]] = lv.start;
  c.fillStyle = ROSA.core;
  c.beginPath();
  c.arc((rx + 0.5) * t, (ry + 0.5) * t, t * 0.45, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = BLU.core;
  c.beginPath();
  c.arc((bx + 0.5) * t, (by + 0.5) * t, t * 0.45, 0, Math.PI * 2);
  c.fill();
  c.restore();
}
