/**
 * Heartstring's picture, "Lantern Rooftops": a twilight sky with a big moon, far rooftops, strings of paper
 * lanterns, brown stone roofs, glowing pink and blue blocks, and two little lantern spirits tied by a glowing
 * string. Everything is drawn from the level and the engine's own numbers, so what you see is what you touch.
 */
import { BELT, CLOCK, H, LIT, ROPE, THIN, clockPhase, tension, tileOf, W, type Game, type Level } from "./engine";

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

/** The backdrop for the level's world, drawn once per size into a cached canvas. */
export function drawSky(c: CanvasRenderingContext2D, w: number, h: number, seed: number, world = 0) {
  if (world === 1) return clockSky(c, w, h, seed);
  if (world === 2) return snowSky(c, w, h, seed);
  if (world === 3) return festSky(c, w, h, seed);
  roofSky(c, w, h, seed);
}

/** World 2, Clockwork Tower: inside the tower at dusk light, a great clock face, brass pipes and gears in the shadows. */
function clockSky(c: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#1c120d");
  g.addColorStop(0.5, "#2e1c12");
  g.addColorStop(1, "#4a2c18");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const r = rand(seed + 11);
  const m = Math.min(w, h);
  // warm light through a round window behind the clock face
  const cx = w * 0.72;
  const cy = h * 0.3;
  const R = m * 0.24;
  const halo = c.createRadialGradient(cx, cy, R * 0.5, cx, cy, R * 2.2);
  halo.addColorStop(0, "rgba(255,190,110,0.35)");
  halo.addColorStop(1, "rgba(255,190,110,0)");
  c.fillStyle = halo;
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#f4e2bf";
  c.beginPath();
  c.arc(cx, cy, R, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#8a5a2a";
  c.lineWidth = R * 0.08;
  c.stroke();
  c.fillStyle = "#5a3a1e";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const l = i % 3 === 0 ? 0.16 : 0.09;
    c.save();
    c.translate(cx + Math.sin(a) * R * 0.82, cy - Math.cos(a) * R * 0.82);
    c.rotate(a);
    c.fillRect(-R * 0.018, -R * l * 0.5, R * 0.036, R * l);
    c.restore();
  }
  c.strokeStyle = "#3a2410";
  c.lineCap = "round";
  c.lineWidth = R * 0.05;
  c.beginPath();
  c.moveTo(cx, cy);
  c.lineTo(cx + R * 0.45, cy - R * 0.25);
  c.moveTo(cx, cy);
  c.lineTo(cx - R * 0.1, cy - R * 0.68);
  c.stroke();
  // pipes along the walls
  c.strokeStyle = "rgba(170,110,60,0.35)";
  c.lineWidth = Math.max(4, m * 0.018);
  for (let k = 0; k < 3; k++) {
    const x = w * (0.08 + k * 0.11);
    c.beginPath();
    c.moveTo(x, h);
    c.lineTo(x, h * (0.2 + r() * 0.3));
    c.lineTo(x + w * 0.05, h * (0.15 + r() * 0.1));
    c.stroke();
  }
  // big gears in the shadows (they turn in drawBack)
  // dust in the light
  c.fillStyle = "rgba(255,220,170,0.4)";
  for (let i = 0; i < 40; i++) c.fillRect(cx - R * 2 + r() * R * 4, cy - R + r() * R * 3, 1.5, 1.5);
}

/** World 3, Snowy Pass: a cold dawn over snowy peaks and pines, a ribbon of northern lights. */
function snowSky(c: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0f1a3a");
  g.addColorStop(0.45, "#26386a");
  g.addColorStop(0.8, "#7a7fb0");
  g.addColorStop(1, "#c9b7d8");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const r = rand(seed + 23);
  for (let i = 0; i < 60; i++) {
    c.globalAlpha = 0.25 + r() * 0.5;
    c.fillStyle = "#ffffff";
    c.fillRect(r() * w, r() * h * 0.4, 1.4, 1.4);
  }
  c.globalAlpha = 1;
  // northern lights
  for (let k = 0; k < 3; k++) {
    const y0 = h * (0.12 + k * 0.05);
    const grad = c.createLinearGradient(0, y0 - h * 0.08, 0, y0 + h * 0.12);
    grad.addColorStop(0, "rgba(120,255,200,0)");
    grad.addColorStop(0.5, `rgba(${k === 1 ? "160,140,255" : "120,255,200"},${0.18 - k * 0.04})`);
    grad.addColorStop(1, "rgba(120,255,200,0)");
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(0, y0);
    for (let i = 0; i <= 30; i++) {
      const x = (i / 30) * w;
      c.lineTo(x, y0 + Math.sin(i * 0.5 + k) * h * 0.04);
    }
    c.lineTo(w, y0 + h * 0.16);
    c.lineTo(0, y0 + h * 0.16);
    c.closePath();
    c.fill();
  }
  // two rows of mountains with snow caps
  const rows: [number, string, number][] = [
    [0.5, "#4a5a8a", 0.22],
    [0.66, "#34406e", 0.16],
  ];
  rows.forEach(([base, col, var_], ri) => {
    const peaks: [number, number][] = [];
    let x = -w * 0.1;
    while (x < w * 1.1) {
      peaks.push([x, h * (base - r() * var_)]);
      x += w * (0.12 + r() * 0.12);
    }
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-10, h);
    peaks.forEach(([px, py], i) => {
      const prev = peaks[i - 1];
      if (prev) c.lineTo((prev[0] + px) / 2, Math.max(prev[1], py) + h * 0.08);
      c.lineTo(px, py);
    });
    c.lineTo(w + 10, h);
    c.closePath();
    c.fill();
    c.fillStyle = ri ? "rgba(235,242,255,0.8)" : "rgba(235,242,255,0.65)";
    peaks.forEach(([px, py]) => {
      const s = h * 0.035;
      c.beginPath();
      c.moveTo(px - s * 1.4, py + s * 1.1);
      c.lineTo(px, py);
      c.lineTo(px + s * 1.4, py + s * 1.1);
      c.lineTo(px + s * 0.5, py + s * 0.8);
      c.lineTo(px, py + s * 1.2);
      c.lineTo(px - s * 0.5, py + s * 0.8);
      c.closePath();
      c.fill();
    });
  });
  // pines
  c.fillStyle = "#1e2a4a";
  for (let i = 0; i < 26; i++) {
    const x = r() * w;
    const b = h * (0.82 + r() * 0.12);
    const s = h * (0.04 + r() * 0.04);
    c.beginPath();
    c.moveTo(x, b - s * 2.2);
    c.lineTo(x + s * 0.7, b);
    c.lineTo(x - s * 0.7, b);
    c.closePath();
    c.fill();
  }
}

/** World 4, Festival Night: a deep plum night over a festival hill, a pagoda and stall roofs, a warm haze below. */
function festSky(c: CanvasRenderingContext2D, w: number, h: number, seed: number) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0b0a24");
  g.addColorStop(0.4, "#1d1340");
  g.addColorStop(0.72, "#4a1f4e");
  g.addColorStop(0.9, "#8a3a48");
  g.addColorStop(1, "#c4683e");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const r = rand(seed + 41);
  for (let i = 0; i < 90; i++) {
    c.globalAlpha = 0.2 + r() * 0.6;
    c.fillStyle = r() < 0.2 ? "#ffd9a8" : "#ffffff";
    const s = r() < 0.12 ? 2 : 1.1;
    c.fillRect(r() * w, r() * h * 0.5, s, s);
  }
  c.globalAlpha = 1;
  const m = Math.min(w, h);
  // a thin crescent low on the left
  const mx = w * 0.09;
  const my = h * 0.4;
  const mr = m * 0.05;
  c.fillStyle = "#ffe9c4";
  c.beginPath();
  c.arc(mx, my, mr, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#14102f";
  c.beginPath();
  c.arc(mx + mr * 0.42, my - mr * 0.18, mr * 0.92, 0, Math.PI * 2);
  c.fill();
  // far hill with a pagoda and a row of stall roofs
  c.fillStyle = "#2a1638";
  c.beginPath();
  c.moveTo(0, h);
  for (let i = 0; i <= 24; i++) c.lineTo((i / 24) * w, h * (0.62 - Math.sin((i / 24) * Math.PI * 1.3 + 0.4) * 0.06));
  c.lineTo(w, h);
  c.closePath();
  c.fill();
  const px = w * 0.72;
  const base = h * 0.6;
  const pw = m * 0.16;
  c.fillStyle = "#241230";
  for (let k = 0; k < 5; k++) {
    const yy = base - k * pw * 0.42;
    const ww = pw * (1 - k * 0.14);
    c.fillRect(px - ww * 0.32, yy - pw * 0.3, ww * 0.64, pw * 0.3);
    c.beginPath();
    c.moveTo(px - ww * 0.62, yy - pw * 0.26);
    c.quadraticCurveTo(px - ww * 0.3, yy - pw * 0.34, px, yy - pw * 0.48);
    c.quadraticCurveTo(px + ww * 0.3, yy - pw * 0.34, px + ww * 0.62, yy - pw * 0.26);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255,190,110,0.7)";
    c.fillRect(px - ww * 0.08, yy - pw * 0.22, ww * 0.16, pw * 0.14);
    c.fillStyle = "#241230";
  }
  c.fillRect(px - 1, base - pw * 2.5, 2, pw * 0.4);
  // stall roofs along the near ridge, each with a lit front
  let x = -10;
  while (x < w + 10) {
    const sw = (0.07 + r() * 0.06) * w;
    const top = h * (0.74 + r() * 0.05);
    c.fillStyle = "#1c0f28";
    c.fillRect(x, top, sw, h - top);
    c.fillStyle = r() < 0.5 ? "#5a1f2e" : "#3a2048";
    c.beginPath();
    c.moveTo(x - sw * 0.06, top + sw * 0.06);
    c.lineTo(x + sw / 2, top - sw * 0.22);
    c.lineTo(x + sw * 1.06, top + sw * 0.06);
    c.closePath();
    c.fill();
    const glow = c.createLinearGradient(0, top + sw * 0.1, 0, top + sw * 0.5);
    glow.addColorStop(0, "rgba(255,170,90,0.55)");
    glow.addColorStop(1, "rgba(255,170,90,0)");
    c.fillStyle = glow;
    c.fillRect(x + sw * 0.12, top + sw * 0.1, sw * 0.76, sw * 0.4);
    x += sw + r() * w * 0.02;
  }
  // a warm haze where the festival is
  const hz = c.createLinearGradient(0, h * 0.7, 0, h);
  hz.addColorStop(0, "rgba(255,150,80,0)");
  hz.addColorStop(1, "rgba(255,150,80,0.25)");
  c.fillStyle = hz;
  c.fillRect(0, h * 0.7, w, h * 0.3);
  // two strings of round festival lanterns, red and gold, criss-crossing high up
  for (let k = 0; k < 2; k++) {
    const y0 = h * (0.08 + k * 0.1);
    const yEnd = h * (0.22 - k * 0.1);
    const sag = h * 0.08;
    const at = (u: number) => y0 + (yEnd - y0) * u + Math.sin(u * Math.PI) * sag;
    c.strokeStyle = "rgba(20,8,20,0.7)";
    c.lineWidth = 1.2;
    c.beginPath();
    for (let i = 0; i <= 40; i++) (i ? c.lineTo : c.moveTo).call(c, (i / 40) * w, at(i / 40));
    c.stroke();
    const n = Math.max(6, Math.round(w / 110));
    for (let i = 1; i < n; i++) {
      const u = (i + k * 0.5) / n;
      const lx = u * w;
      const ly = at(u);
      const lr = Math.max(5, m * 0.016);
      const col = (i + k) % 3 === 0 ? ["#ffd36b", "#c98a1e"] : ["#ff5a4e", "#a3202a"];
      const gl = c.createRadialGradient(lx, ly + lr * 1.2, 0, lx, ly + lr * 1.2, lr * 4.5);
      gl.addColorStop(0, "rgba(255,140,80,0.35)");
      gl.addColorStop(1, "rgba(255,140,80,0)");
      c.fillStyle = gl;
      c.fillRect(lx - lr * 4.5, ly - lr * 3.3, lr * 9, lr * 9);
      paperLantern(c, lx, ly + lr * 1.3, lr, col[0], col[1], 1);
    }
  }
}

/** A round paper lantern: ribbed body, dark caps, a tassel. glow 0..1 lights it from inside. */
function paperLantern(c: CanvasRenderingContext2D, x: number, y: number, r: number, light: string, deep: string, glow: number) {
  const rx = r * 1.05;
  const ry = r;
  const g = c.createRadialGradient(x - rx * 0.25, y - ry * 0.3, ry * 0.1, x, y, ry * 1.1);
  g.addColorStop(0, glow > 0.5 ? "#fff1c8" : light);
  g.addColorStop(0.5, light);
  g.addColorStop(1, deep);
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "rgba(60,10,10,0.35)";
  c.lineWidth = Math.max(0.8, r * 0.08);
  for (const f of [-0.55, 0, 0.55]) {
    c.beginPath();
    c.ellipse(x + f * rx * 0.25, y, rx * (1 - Math.abs(f) * 0.75), ry * 0.98, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.fillStyle = "#2a1020";
  c.fillRect(x - rx * 0.45, y - ry - r * 0.18, rx * 0.9, r * 0.24);
  c.fillRect(x - rx * 0.45, y + ry - r * 0.06, rx * 0.9, r * 0.24);
  c.strokeStyle = deep;
  c.lineWidth = Math.max(1, r * 0.12);
  c.beginPath();
  c.moveTo(x, y + ry + r * 0.18);
  c.lineTo(x, y + ry + r * 0.7);
  c.stroke();
}

/** Lantern Rooftops: the sky, moon, far roofs and lantern strings. */
function roofSky(c: CanvasRenderingContext2D, w: number, h: number, seed: number) {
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

/** Things that move in the backdrop: turning gears in the tower. Drawn over the cached sky, under the level. */
export function drawBack(c: CanvasRenderingContext2D, world: number, w: number, h: number, now: number) {
  if (world === 3) return festBack(c, w, h, now);
  if (world !== 1) return;
  const m = Math.min(w, h);
  const gears: [number, number, number, number][] = [
    [w * 0.12, h * 0.28, m * 0.2, 1],
    [w * 0.12 + m * 0.33, h * 0.28 + m * 0.12, m * 0.14, -1.43],
    [w * 0.92, h * 0.78, m * 0.18, 0.8],
  ];
  for (const [gx, gy, R, sp] of gears) gear(c, gx, gy, R, (now / 4000) * sp, "rgba(120,80,40,0.28)");
}

/** Festival Night: sky lanterns drifting up and a soft firework now and then, far behind the level. */
function festBack(c: CanvasRenderingContext2D, w: number, h: number, now: number) {
  const m = Math.min(w, h);
  const s = now / 1000;
  for (let i = 0; i < 9; i++) {
    const period = 22 + (i % 4) * 5;
    const u = ((s / period + i * 0.137) % 1 + 1) % 1;
    const x = (((i * 0.31 + 0.07) % 1) * w) + Math.sin(s * 0.5 + i) * m * 0.02 + u * w * 0.05;
    const y = h * (0.95 - u * 0.95);
    const r = m * (0.008 + (i % 3) * 0.003) * (1 - u * 0.4);
    c.globalAlpha = Math.min(1, (1 - u) * 2.2) * 0.85;
    const gl = c.createRadialGradient(x, y, 0, x, y, r * 4);
    gl.addColorStop(0, "rgba(255,170,90,0.45)");
    gl.addColorStop(1, "rgba(255,170,90,0)");
    c.fillStyle = gl;
    c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
    c.fillStyle = "#ffc27a";
    rr(c, x - r, y - r * 1.3, r * 2, r * 2.6, r * 0.5);
    c.fill();
    c.fillStyle = "#fff0c8";
    c.fillRect(x - r * 0.35, y + r * 0.6, r * 0.7, r * 0.5);
  }
  c.globalAlpha = 1;
  // fireworks: one burst every few seconds, it blooms and fades
  const every = 3.4;
  for (let k = 0; k < 2; k++) {
    const n = Math.floor(s / every - k * 0.5);
    const into = s / every - k * 0.5 - n;
    if (into > 0.6) continue;
    const r0 = rand(n * 7 + k * 31 + 3);
    const fx = w * (0.15 + r0() * 0.7);
    const fy = h * (0.12 + r0() * 0.25);
    const R = m * (0.07 + r0() * 0.06) * Math.min(1, into * 4);
    const col = ["255,120,150", "255,210,110", "140,200,255", "190,150,255"][Math.floor(r0() * 4)];
    c.globalAlpha = Math.max(0, 1 - into / 0.6) * 0.8;
    c.fillStyle = `rgb(${col})`;
    const rays = 18;
    for (let q = 0; q < rays; q++) {
      const a = (q / rays) * Math.PI * 2;
      for (const f of [0.55, 0.8, 1]) {
        c.beginPath();
        c.arc(fx + Math.cos(a) * R * f, fy + Math.sin(a) * R * f + into * m * 0.03 * f, Math.max(1, m * 0.0035 * (1.2 - f * 0.5)), 0, Math.PI * 2);
        c.fill();
      }
    }
  }
  c.globalAlpha = 1;
}

function gear(c: CanvasRenderingContext2D, x: number, y: number, R: number, a: number, col: string) {
  const n = Math.max(8, Math.round(R / 6));
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? R * 0.84 : R;
    const a0 = (i / (n * 2)) * Math.PI * 2;
    const a1 = ((i + 1) / (n * 2)) * Math.PI * 2;
    c.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
    c.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
  }
  c.closePath();
  c.moveTo(R * 0.32, 0);
  c.arc(0, 0, R * 0.32, 0, Math.PI * 2, true);
  c.fill("evenodd");
  for (let k = 0; k < 5; k++) {
    const a1 = (k / 5) * Math.PI * 2;
    c.beginPath();
    c.arc(Math.cos(a1) * R * 0.58, Math.sin(a1) * R * 0.58, R * 0.1, 0, Math.PI * 2);
    c.fillStyle = "rgba(0,0,0,0.18)";
    c.fill();
  }
  c.restore();
}

const solidAt = (lv: Level, x: number, y: number) => x < 0 || x >= lv.w || (y >= 0 && y < lv.h && lv.rows[y][x] === "#");

/** The stone roofs, spikes and the door: everything that never changes, drawn once per level and size. */
export function drawStatic(c: CanvasRenderingContext2D, lv: Level, t: number) {
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const px = x * t;
      const py = y * t;
      if (ch === "#" && lv.world === 1) {
        // brass plates with rivets, a polished rim on every top edge
        const top = !solidAt(lv, x, y - 1);
        c.fillStyle = (x + y) % 2 ? "#5e3f24" : "#5a3c22";
        c.fillRect(px, py, t + 0.5, t + 0.5);
        c.strokeStyle = "rgba(0,0,0,0.25)";
        c.lineWidth = Math.max(1, t * 0.04);
        c.strokeRect(px + t * 0.04, py + t * 0.04, t * 0.92, t * 0.92);
        c.fillStyle = "rgba(230,180,110,0.55)";
        for (const [ax, ay] of [[0.16, 0.16], [0.84, 0.16], [0.16, 0.84], [0.84, 0.84]])
          c.fillRect(px + ax * t - t * 0.035, py + ay * t - t * 0.035, t * 0.07, t * 0.07);
        if (top) {
          const gr = c.createLinearGradient(0, py, 0, py + t * 0.26);
          gr.addColorStop(0, "#f2c57a");
          gr.addColorStop(1, "#9a6a34");
          c.fillStyle = gr;
          c.fillRect(px, py, t + 0.5, t * 0.26);
          c.fillStyle = "rgba(255,240,200,0.5)";
          c.fillRect(px, py, t + 0.5, Math.max(1, t * 0.05));
        }
        if (!solidAt(lv, x - 1, y)) {
          c.fillStyle = "rgba(0,0,0,0.25)";
          c.fillRect(px, py, Math.max(1, t * 0.08), t);
        }
      } else if (ch === "#" && lv.world === 2) {
        // blue-grey rock with a cap of snow on every top edge
        const top = !solidAt(lv, x, y - 1);
        c.fillStyle = (x * 7 + y * 3) % 5 === 0 ? "#4d5c80" : (x + y) % 2 ? "#47557a" : "#435176";
        c.fillRect(px, py, t + 0.5, t + 0.5);
        c.strokeStyle = "rgba(20,25,50,0.3)";
        c.lineWidth = Math.max(1, t * 0.04);
        c.beginPath();
        c.moveTo(px + t * 0.2, py + t * (0.3 + ((x * 13) % 5) * 0.08));
        c.lineTo(px + t * 0.55, py + t * 0.55);
        c.lineTo(px + t * 0.8, py + t * 0.45);
        c.stroke();
        if (top) {
          c.fillStyle = "#eef4ff";
          c.fillRect(px, py, t + 0.5, t * 0.22);
          for (let k = 0; k < 3; k++) {
            c.beginPath();
            c.arc(px + (k + 0.5) * (t / 3), py + t * 0.2, t / 6.5, 0, Math.PI);
            c.fill();
          }
          c.fillStyle = "rgba(150,180,230,0.5)";
          c.fillRect(px, py + t * 0.3, t + 0.5, Math.max(1, t * 0.04));
        }
        if (!solidAt(lv, x - 1, y)) {
          c.fillStyle = "rgba(10,15,40,0.25)";
          c.fillRect(px, py, Math.max(1, t * 0.08), t);
        }
      } else if (ch === "#" && lv.world === 3) {
        // dark lacquered festival boards, a red and gold trim on every top edge
        const top = !solidAt(lv, x, y - 1);
        c.fillStyle = (x + y) % 2 ? "#3a1f2e" : "#361c2b";
        c.fillRect(px, py, t + 0.5, t + 0.5);
        c.fillStyle = "rgba(0,0,0,0.22)";
        c.fillRect(px, py + t * 0.33, t + 0.5, Math.max(1, t * 0.04));
        c.fillRect(px, py + t * 0.66, t + 0.5, Math.max(1, t * 0.04));
        c.fillRect(px + ((x * 5 + y * 3) % 3) * t * 0.33 + t * 0.12, py, Math.max(1, t * 0.04), t * 0.33);
        if (top) {
          c.fillStyle = "#b8282e";
          c.fillRect(px, py, t + 0.5, t * 0.24);
          c.fillStyle = "#e7b04a";
          c.fillRect(px, py + t * 0.24, t + 0.5, Math.max(1, t * 0.06));
          c.fillStyle = "rgba(255,220,170,0.35)";
          c.fillRect(px, py, t + 0.5, Math.max(1, t * 0.05));
          // a small gold tassel hangs under every other trim
          if (x % 2 === 0) {
            c.fillStyle = "#e7b04a";
            c.beginPath();
            c.moveTo(px + t * 0.44, py + t * 0.3);
            c.lineTo(px + t * 0.56, py + t * 0.3);
            c.lineTo(px + t * 0.5, py + t * 0.48);
            c.closePath();
            c.fill();
          }
        }
        if (!solidAt(lv, x - 1, y)) {
          c.fillStyle = "rgba(0,0,0,0.28)";
          c.fillRect(px, py, Math.max(1, t * 0.08), t);
        }
        if (!solidAt(lv, x + 1, y)) {
          c.fillStyle = "rgba(255,170,110,0.12)";
          c.fillRect(px + t - Math.max(1, t * 0.08), py, Math.max(1, t * 0.08), t);
        }
      } else if (ch === "i") {
        // ice: clear blue with a white shine
        const gr = c.createLinearGradient(0, py, 0, py + t);
        gr.addColorStop(0, "#d8f1ff");
        gr.addColorStop(0.5, "#9fd6f5");
        gr.addColorStop(1, "#6aaedc");
        c.fillStyle = gr;
        c.fillRect(px, py, t + 0.5, t + 0.5);
        c.fillStyle = "rgba(255,255,255,0.75)";
        c.fillRect(px, py, t + 0.5, Math.max(1, t * 0.1));
        c.beginPath();
        c.moveTo(px + t * 0.15, py + t * 0.75);
        c.lineTo(px + t * 0.45, py + t * 0.25);
        c.lineTo(px + t * 0.55, py + t * 0.25);
        c.lineTo(px + t * 0.25, py + t * 0.75);
        c.closePath();
        c.fillStyle = "rgba(255,255,255,0.35)";
        c.fill();
      } else if (ch === "#") {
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
          g.addColorStop(0, lv.world === 3 ? "#ffe1a8" : lv.world === 2 ? "#f2fbff" : lv.world === 1 ? "#e8edf2" : "#d9c7d2");
          g.addColorStop(1, lv.world === 3 ? "#8a5a2a" : lv.world === 2 ? "#7fb8e6" : lv.world === 1 ? "#5a6470" : "#5e4a5c");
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
  inner.addColorStop(0, lv.world === 2 ? "#fff4d6" : "#ffd89a");
  inner.addColorStop(1, lv.world === 2 ? "#ffc08a" : lv.world === 1 ? "#ffb347" : "#ff9a5c");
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
  // World 2 and 3 tiles that move or change: belts, springs, clock blocks, thin ice
  if (lv.world) {
    const ph = clockPhase(g);
    const into = (g.t % CLOCK) / CLOCK;
    for (let y = 0; y < lv.h; y++)
      for (let x = 0; x < lv.w; x++) {
        const ch = lv.rows[y][x];
        const px = x * t;
        const py = y * t;
        if (ch === "<" || ch === ">") {
          // a rubber belt over two rollers; the chevrons run the way it carries you
          c.fillStyle = "#2a2a30";
          rr(c, px, py + t * 0.08, t + 0.5, t * 0.84, t * 0.2);
          c.fill();
          c.fillStyle = "#4a4a54";
          c.fillRect(px, py + t * 0.08, t + 0.5, t * 0.14);
          const dir = ch === ">" ? 1 : -1;
          const off = (((now / 1000) * BELT * dir) % 1 + 1) % 1;
          c.save();
          c.beginPath();
          c.rect(px, py, t + 0.5, t);
          c.clip();
          c.strokeStyle = "#ffb347";
          c.lineWidth = Math.max(1.5, t * 0.09);
          for (let k = -1; k <= 1; k++) {
            const cx0 = px + (k + off) * t + t * 0.5;
            c.beginPath();
            c.moveTo(cx0 - dir * t * 0.14, py + t * 0.34);
            c.lineTo(cx0 + dir * t * 0.1, py + t * 0.52);
            c.lineTo(cx0 - dir * t * 0.14, py + t * 0.7);
            c.stroke();
          }
          c.restore();
        } else if (ch === "s") {
          // a spring: a coil under a bouncy pad, squashed for a moment after a bounce
          const near = g.p.some((b) => Math.abs(b.x + W / 2 - (x + 0.5)) < 0.9 && b.vy < -12 && b.y + H > y - 2.5);
          const sq = near ? 0.55 : 1;
          const top = py + t * (1 - 0.78 * sq);
          c.strokeStyle = lv.world === 2 ? "#cfe6ff" : "#d8a050";
          c.lineWidth = Math.max(1.5, t * 0.08);
          c.beginPath();
          const coils = 4;
          for (let k = 0; k <= coils * 2; k++) {
            const yy = py + t - ((py + t - top - t * 0.12) * k) / (coils * 2);
            c.lineTo(px + t * (k % 2 ? 0.8 : 0.2), yy);
          }
          c.stroke();
          c.fillStyle = lv.world === 2 ? "#ffffff" : "#ff6f99";
          rr(c, px + t * 0.06, top - t * 0.08, t * 0.88, t * 0.22, t * 0.1);
          c.fill();
          c.fillStyle = "rgba(255,255,255,0.5)";
          c.fillRect(px + t * 0.18, top - t * 0.04, t * 0.4, Math.max(1, t * 0.05));
        } else if (ch === "{" || ch === "}") {
          // clock blocks: solid brass on their beat, a dashed ghost with a countdown dial off it
          const on = (ch === "{" ? 0 : 1) === ph;
          const col = ch === "{" ? "#ffcf6b" : "#7fd6ff";
          if (on) {
            const gr = c.createLinearGradient(0, py, 0, py + t);
            gr.addColorStop(0, ch === "{" ? "#ffe2a0" : "#bfeaff");
            gr.addColorStop(1, ch === "{" ? "#c98a2e" : "#3f8fc8");
            c.fillStyle = gr;
            rr(c, px + 1, py + 1, t - 2, t - 2, t * 0.14);
            c.fill();
            c.strokeStyle = "rgba(60,30,10,0.5)";
            c.lineWidth = Math.max(1, t * 0.05);
            c.stroke();
          } else {
            c.strokeStyle = hexA(col, 0.55);
            c.setLineDash([t * 0.12, t * 0.1]);
            c.lineWidth = Math.max(1, t * 0.05);
            rr(c, px + 2, py + 2, t - 4, t - 4, t * 0.14);
            c.stroke();
            c.setLineDash([]);
          }
          // a little dial: the hand goes round once per beat, the last quarter blinks
          const cxx = px + t / 2;
          const cyy = py + t / 2;
          const rad = t * 0.22;
          c.fillStyle = on ? "rgba(255,255,255,0.75)" : hexA(col, 0.35);
          c.beginPath();
          c.arc(cxx, cyy, rad, 0, Math.PI * 2);
          c.fill();
          const warn = into > 0.75 && Math.floor(now / 120) % 2 === 0;
          c.strokeStyle = warn ? "#ff5f6d" : "#3a2410";
          c.lineWidth = Math.max(1, t * 0.05);
          c.beginPath();
          c.moveTo(cxx, cyy);
          c.lineTo(cxx + Math.sin(into * Math.PI * 2) * rad * 0.85, cyy - Math.cos(into * Math.PI * 2) * rad * 0.85);
          c.stroke();
        } else if (ch === "~") {
          // thin ice: pale and see-through, cracks spread while someone stands on it, then it is gone
          const k = y * lv.w + x;
          const cr = Math.min(1, (g.crack[k] ?? 0) / THIN);
          if (tileOf(g, x, y) !== "~") continue;
          c.fillStyle = `rgba(200,235,255,${0.55 - cr * 0.2})`;
          rr(c, px + 1, py + 1, t - 2, t * 0.5, t * 0.12);
          c.fill();
          c.fillStyle = "rgba(255,255,255,0.8)";
          c.fillRect(px + 2, py + 1, t - 4, Math.max(1, t * 0.06));
          if (cr > 0) {
            c.strokeStyle = `rgba(40,70,120,${0.4 + cr * 0.5})`;
            c.lineWidth = Math.max(1, t * 0.04);
            c.beginPath();
            const n = 1 + Math.floor(cr * 4);
            for (let q = 0; q < n; q++) {
              const sx0 = px + t * (0.2 + ((q * 37) % 60) / 100);
              c.moveTo(sx0, py + t * 0.08);
              c.lineTo(sx0 + t * 0.12 * (q % 2 ? 1 : -1), py + t * 0.28);
              c.lineTo(sx0 + t * 0.05, py + t * 0.48);
            }
            c.stroke();
          }
        }
      }
  }
  // World 4 tiles: balloons, paper lanterns, lantern bridges, hooks
  if (lv.world === 3) {
    const lit = g.lit / LIT;
    for (let y = 0; y < lv.h; y++)
      for (let x = 0; x < lv.w; x++) {
        const ch = lv.rows[y][x];
        const px = x * t;
        const py = y * t;
        if (ch === "o") {
          // a festival balloon tied down by its string; squashed for a moment after a bounce
          const near = g.p.some((b) => Math.abs(b.x + W / 2 - (x + 0.5)) < 0.9 && b.vy < -10 && b.y + H > y - 2);
          const sq = near ? 0.78 : 1;
          const bob = Math.sin(now / 520 + x) * t * 0.03;
          const bx = px + t / 2;
          const by = py + t * (0.52 + (1 - sq) * 0.2) + bob;
          const rx = t * 0.5 * (2 - sq);
          const ry = t * 0.48 * sq;
          const col = x % 2 ? ["#ff8a6b", "#e23b3b", "#8e1a26"] : ["#ffe08a", "#f2a531", "#a25e10"];
          const gr = c.createRadialGradient(bx - rx * 0.35, by - ry * 0.4, ry * 0.05, bx, by, ry * 1.1);
          gr.addColorStop(0, col[0]);
          gr.addColorStop(0.55, col[1]);
          gr.addColorStop(1, col[2]);
          c.fillStyle = gr;
          c.beginPath();
          c.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = "rgba(255,255,255,0.55)";
          c.beginPath();
          c.ellipse(bx - rx * 0.4, by - ry * 0.45, rx * 0.16, ry * 0.1, -0.6, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = col[2];
          c.beginPath();
          c.moveTo(bx - t * 0.07, by + ry + t * 0.06);
          c.lineTo(bx + t * 0.07, by + ry + t * 0.06);
          c.lineTo(bx, by + ry - t * 0.02);
          c.closePath();
          c.fill();
        } else if (ch === "l") {
          // a paper lantern on a short post: dim until touched, then it glows and its ring runs down
          const on = lit > 0;
          c.fillStyle = "#2a1424";
          c.fillRect(px + t * 0.46, py + t * 0.62, t * 0.08, t * 0.38);
          c.fillRect(px + t * 0.3, py + t * 0.94, t * 0.4, t * 0.06);
          const cxx = px + t / 2;
          const cyy = py + t * 0.36;
          if (on) {
            const gl = c.createRadialGradient(cxx, cyy, 0, cxx, cyy, t * 2.2);
            gl.addColorStop(0, `rgba(255,190,100,${0.55 * Math.max(0.4, lit)})`);
            gl.addColorStop(1, "rgba(255,190,100,0)");
            c.fillStyle = gl;
            c.fillRect(cxx - t * 2.2, cyy - t * 2.2, t * 4.4, t * 4.4);
          }
          paperLantern(c, cxx, cyy, t * 0.28, on ? "#ffb24a" : "#8a4a52", on ? "#e0502e" : "#4a2232", on ? 1 : 0);
          if (on) {
            const warn = lit < 0.3 && Math.floor(now / 140) % 2 === 0;
            c.strokeStyle = warn ? "#ff5f6d" : "#fff0c8";
            c.lineWidth = Math.max(1.5, t * 0.07);
            c.beginPath();
            c.arc(cxx, cyy, t * 0.44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lit);
            c.stroke();
          }
        } else if (ch === "=") {
          // a lantern bridge: a plank with little lights, solid and glowing only while the lanterns are lit
          if (lit > 0) {
            const fade = lit < 0.3 && Math.floor(now / 140) % 2 === 0 ? 0.6 : 1;
            c.globalAlpha = fade;
            const gr = c.createLinearGradient(0, py, 0, py + t * 0.45);
            gr.addColorStop(0, "#ffe7b0");
            gr.addColorStop(1, "#e08a3a");
            c.fillStyle = gr;
            rr(c, px + 1, py + 1, t - 2, t * 0.42, t * 0.1);
            c.fill();
            c.fillStyle = "rgba(255,190,100,0.25)";
            c.fillRect(px, py - t * 0.3, t, t * 0.3);
            c.fillStyle = "#fffbe8";
            for (const f of [0.25, 0.75]) {
              c.beginPath();
              c.arc(px + t * f, py + t * 0.22, t * 0.06, 0, Math.PI * 2);
              c.fill();
            }
            c.globalAlpha = 1;
          } else {
            c.strokeStyle = "rgba(255,190,110,0.45)";
            c.setLineDash([t * 0.1, t * 0.1]);
            c.lineWidth = Math.max(1, t * 0.05);
            rr(c, px + 2, py + 2, t - 4, t * 0.38, t * 0.1);
            c.stroke();
            c.setLineDash([]);
            c.fillStyle = "rgba(255,190,110,0.3)";
            for (const f of [0.25, 0.75]) {
              c.beginPath();
              c.arc(px + t * f, py + t * 0.21, t * 0.05, 0, Math.PI * 2);
              c.fill();
            }
          }
        } else if (ch === "h") {
          // a brass hook on a short chain from above; it shines while someone hangs on it
          const used = g.p.some((b) => b.hang && b.hang[0] === x && b.hang[1] === y);
          c.strokeStyle = "#6a4a2a";
          c.lineWidth = Math.max(1, t * 0.05);
          for (let q = 0; q < 2; q++) {
            c.beginPath();
            c.ellipse(px + t / 2, py + t * (0.04 + q * 0.1), t * 0.045, t * 0.065, 0, 0, Math.PI * 2);
            c.stroke();
          }
          const cxx = px + t / 2;
          const cyy = py + t * 0.5;
          if (used) {
            const gl = c.createRadialGradient(cxx, cyy, 0, cxx, cyy, t * 0.9);
            gl.addColorStop(0, "rgba(255,220,140,0.5)");
            gl.addColorStop(1, "rgba(255,220,140,0)");
            c.fillStyle = gl;
            c.fillRect(cxx - t, cyy - t, t * 2, t * 2);
          }
          c.strokeStyle = used ? "#ffe39a" : "#d9a64a";
          c.lineWidth = Math.max(2.5, t * 0.13);
          c.beginPath();
          c.arc(cxx, cyy, t * 0.3, 0, Math.PI * 2);
          c.stroke();
          c.strokeStyle = "rgba(255,245,210,0.7)";
          c.lineWidth = Math.max(1, t * 0.045);
          c.beginPath();
          c.arc(cxx, cyy, t * 0.3, Math.PI * 1.1, Math.PI * 1.6);
          c.stroke();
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
  if (lv.world === 2) {
    // light snow over the whole frame
    c.fillStyle = "rgba(255,255,255,0.75)";
    for (let i = 0; i < 46; i++) {
      const sp = 18 + ((i * 53) % 30);
      const x0 = ((i * 97.3) % 100) / 100;
      const yy = (((now / 1000) * sp + i * 41) % (v.h + 20)) - 10;
      const xx = x0 * v.w + Math.sin(now / 900 + i) * 12;
      const r = 1 + (i % 3) * 0.6;
      c.beginPath();
      c.arc(xx, yy, r, 0, Math.PI * 2);
      c.fill();
    }
  }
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
  const sky = lv.world === 3 ? ["#1d1340", "#8a3a48"] : lv.world === 1 ? ["#2e1c12", "#5a3a20"] : lv.world === 2 ? ["#26386a", "#8a8fc0"] : ["#2c1d55", "#5a3260"];
  g.addColorStop(0, sky[0]);
  g.addColorStop(1, sky[1]);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate((w - lv.w * t) / 2, (h - lv.h * t) / 2);
  const stone = lv.world === 3 ? "#7a2a34" : lv.world === 1 ? "#8a5e34" : lv.world === 2 ? "#5d6d96" : "#7a4c3e";
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const col =
        ch === "#" ? stone : ch === "i" ? "#a8dcf7" : ch === "~" ? "rgba(210,240,255,0.7)" : ch === "<" || ch === ">" ? "#3a3a44" : ch === "s" ? "#ff6f99" : ch === "{" ? "#ffcf6b" : ch === "}" ? "#7fd6ff" : ch === "p" ? "#ff8fb1" : ch === "b" ? "#78beff" : ch === "^" ? "#bfa9bb" : "!@%".includes(ch) ? "#ffc86b" : "xyz".includes(ch) ? "rgba(255,200,107,0.5)" : ch === "*" ? "#ffd76b" : ch === "D" ? "#ffb36b" : ch === "o" ? "#ff6b5a" : ch === "l" ? "#ffb24a" : ch === "=" ? "rgba(255,190,110,0.5)" : ch === "h" ? "#d9a64a" : null;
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
