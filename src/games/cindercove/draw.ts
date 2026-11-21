import { DRIP, H, inDoor, solid, steamCols, tileAt, W, WICK, type Body, type Game, type Level } from "./engine";

/**
 * Cinder Cove's picture (Shoaib approved the "GameLake co-op games" canvas, 21 Nov 2026): a night sea under a big moon with a
 * lighthouse sweeping its beam, basalt cliffs with a lit top edge, glowing lava and sea pools, purple tar, Wick (a flame head)
 * and Drip (a droplet head). Everything that never changes is drawn once per level and size (`drawStatic`), the rest each frame.
 */
export const WICK_COL = { core: "#ff8a3d", glow: "#ffc24a", deep: "#a9461c", light: "#fff1b0" };
export const DRIP_COL = { core: "#3fd0e0", glow: "#8ef0ff", deep: "#13708a", light: "#e5fdff" };
const GATE_COL = ["#ffcf6b", "#b48cff", "#7ddc7a"];

export type View = { w: number; h: number; t: number; ox: number; oy: number };

/** Fit the level; small screens zoom in to at least 24 px a tile and follow the pair. */
export function makeView(w: number, h: number, lv: Level, g: Game | null, prev: View | null): View {
  const fit = Math.min(w / lv.w, h / lv.h);
  const t = Math.max(8, fit < 24 ? 24 : fit);
  const worldW = lv.w * t;
  const worldH = lv.h * t;
  let ox = (w - worldW) / 2;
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

function rand(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** The night sky, the moon, the far islands and the lighthouse (the beam is drawn live). Cached by the page per size. */
export function drawSky(c: CanvasRenderingContext2D, w: number, h: number) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#111632");
  g.addColorStop(0.6, "#28315e");
  g.addColorStop(1, "#3b3566");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const r = rand(11);
  c.fillStyle = "#ffffff";
  for (let i = 0; i < Math.round((w * h) / 9000); i++) {
    c.globalAlpha = 0.25 + r() * 0.6;
    const s = 0.6 + r() * 1.3;
    c.fillRect(r() * w, r() * h * 0.6, s, s);
  }
  c.globalAlpha = 1;
  // the moon, a soft halo and its bite
  const mx = w * 0.84;
  const my = h * 0.16;
  const mr = Math.max(18, Math.min(w, h) * 0.065);
  const halo = c.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 3.2);
  halo.addColorStop(0, "rgba(246,231,196,0.25)");
  halo.addColorStop(1, "rgba(246,231,196,0)");
  c.fillStyle = halo;
  c.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
  c.fillStyle = "#f6e7c4";
  c.beginPath();
  c.arc(mx, my, mr, 0, Math.PI * 2);
  c.fill();
  // the bite is cut INSIDE the moon only (sky colour, clipped), so no darker disc shows over the sky round it
  c.save();
  c.beginPath();
  c.arc(mx, my, mr, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = g;
  c.beginPath();
  c.arc(mx - mr * 0.42, my - mr * 0.28, mr * 0.92, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = halo; // the glow round the moon carries on over the bite, so it matches the sky beside it
  c.fill();
  c.restore();
  // far islands
  c.fillStyle = "rgba(32,38,69,0.85)";
  c.beginPath();
  c.moveTo(0, h * 0.78);
  const pts = 9;
  for (let i = 0; i <= pts; i++) c.lineTo((w * i) / pts, h * (0.72 + (i % 2 ? 0.05 : -0.01) + r() * 0.03));
  c.lineTo(w, h);
  c.lineTo(0, h);
  c.closePath();
  c.fill();
  // the lighthouse on the far right island
  const lx = w * 0.92;
  const ly = h * 0.73;
  const lh = Math.max(60, h * 0.28);
  const lw = Math.max(10, lh * 0.13);
  c.fillStyle = "#2d2f4c";
  c.beginPath();
  c.moveTo(lx - lw * 0.6, ly);
  c.lineTo(lx - lw * 0.42, ly - lh);
  c.lineTo(lx + lw * 0.42, ly - lh);
  c.lineTo(lx + lw * 0.6, ly);
  c.closePath();
  c.fill();
  c.fillStyle = "#b5483f";
  for (const k of [0.25, 0.6]) c.fillRect(lx - lw * 0.52, ly - lh * k - lh * 0.07, lw * 1.04, lh * 0.07);
  c.fillStyle = "#3a3c5e";
  c.fillRect(lx - lw * 0.7, ly - lh - lw * 0.9, lw * 1.4, lw * 0.95);
  c.fillStyle = "#ffe6a3";
  c.beginPath();
  c.arc(lx, ly - lh - lw * 0.42, lw * 0.3, 0, Math.PI * 2);
  c.fill();
}

/** The lighthouse beam sweeping slowly (live, cheap). */
export function drawBeam(c: CanvasRenderingContext2D, w: number, h: number, now: number) {
  const lh = Math.max(60, h * 0.28);
  const lw = Math.max(10, lh * 0.13);
  const lx = w * 0.92;
  const ly = h * 0.73 - lh - lw * 0.42;
  const a = Math.PI + Math.sin(now / 2600) * 0.5;
  const len = w * 0.7;
  c.save();
  c.globalAlpha = 0.07;
  c.fillStyle = "#ffe6a3";
  c.beginPath();
  c.moveTo(lx, ly);
  c.lineTo(lx + Math.cos(a - 0.07) * len, ly + Math.sin(a - 0.07) * len);
  c.lineTo(lx + Math.cos(a + 0.07) * len, ly + Math.sin(a + 0.07) * len);
  c.closePath();
  c.fill();
  c.restore();
}

const isStone = (lv: Level, x: number, y: number) => x < 0 || x >= lv.w || (y >= 0 && y < lv.h && "#v".includes(lv.rows[y][x]));
const isFloor = (lv: Level, x: number, y: number) => isStone(lv, x, y) || (y >= 0 && y < lv.h && "lwt".includes(lv.rows[y][x]));

/** Basalt, vents and the two doors: drawn once per level and tile size. */
export function drawStatic(c: CanvasRenderingContext2D, lv: Level, t: number) {
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const px = x * t;
      const py = y * t;
      if (ch === "#" || "lwt".includes(ch)) {
        const g = c.createLinearGradient(0, py, 0, py + t);
        g.addColorStop(0, (x * 7 + y * 3) % 5 === 0 ? "#3f3c4e" : "#3a3848");
        g.addColorStop(1, "#24222e");
        c.fillStyle = g;
        c.fillRect(px, py, t + 0.5, t + 0.5);
        // columnar cracks
        c.strokeStyle = "rgba(20,18,28,0.55)";
        c.lineWidth = Math.max(1, t * 0.05);
        c.beginPath();
        const k = (x * 13 + y * 7) % 4;
        c.moveTo(px + t * (0.2 + k * 0.15), py + t * 0.15);
        c.lineTo(px + t * (0.3 + k * 0.12), py + t * 0.85);
        c.stroke();
        if (ch === "#" && !isFloor(lv, x, y - 1)) {
          c.fillStyle = "#57536a";
          c.fillRect(px, py, t + 0.5, Math.max(2, t * 0.14));
          c.fillStyle = "rgba(200,190,230,0.25)";
          c.fillRect(px, py, t + 0.5, Math.max(1, t * 0.04));
        }
        if (!isFloor(lv, x - 1, y)) {
          c.fillStyle = "rgba(0,0,0,0.25)";
          c.fillRect(px, py, Math.max(1, t * 0.07), t);
        }
      } else if (ch === "v") {
        // a vent grate in the rock
        c.fillStyle = "#2e2b3a";
        c.fillRect(px, py, t + 0.5, t + 0.5);
        c.fillStyle = "#6b6780";
        c.fillRect(px + t * 0.04, py, t * 0.92, t * 0.3);
        c.fillStyle = "#1a1822";
        for (let k = 0; k < 4; k++) c.fillRect(px + t * (0.14 + k * 0.2), py + t * 0.06, t * 0.08, t * 0.2);
      }
    }
  for (const k of [WICK, DRIP]) door(c, lv.doors[k], t, k);
}

function door(c: CanvasRenderingContext2D, [dx, dy]: [number, number], t: number, k: number) {
  const col = k === WICK ? WICK_COL : DRIP_COL;
  // one tile wide (the two doors often stand side by side: wider arches overlapped)
  const x0 = dx * t + t * 0.06;
  const y0 = (dy - 1) * t;
  const dw = t * 0.88;
  const dh = t * 2;
  const arch = (pad: number) => {
    c.beginPath();
    c.moveTo(x0 - pad, y0 + dh);
    c.lineTo(x0 - pad, y0 + dw * 0.5);
    c.arc(x0 + dw / 2, y0 + dw * 0.5, dw / 2 + pad, Math.PI, 0);
    c.lineTo(x0 + dw + pad, y0 + dh);
    c.closePath();
  };
  c.fillStyle = k === WICK ? "#3a2a2a" : "#20323a";
  arch(t * 0.05);
  c.fill();
  const inner = c.createLinearGradient(0, y0, 0, y0 + dh);
  inner.addColorStop(0, k === WICK ? "rgba(255,138,61,0.45)" : "rgba(63,208,224,0.4)");
  inner.addColorStop(1, k === WICK ? "rgba(255,138,61,0.12)" : "rgba(63,208,224,0.1)");
  c.fillStyle = inner;
  arch(0);
  c.fill();
  // the friend's sign over the door: a sun for Wick, two waves for Drip
  const sx = x0 + dw / 2;
  const sy = y0 + dw * 0.55;
  c.strokeStyle = col.core;
  c.fillStyle = col.core;
  c.lineWidth = Math.max(1.5, t * 0.1);
  c.lineCap = "round";
  if (k === WICK) {
    c.beginPath();
    c.arc(sx, sy, t * 0.14, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      c.moveTo(sx + Math.cos(a) * t * 0.22, sy + Math.sin(a) * t * 0.22);
      c.lineTo(sx + Math.cos(a) * t * 0.32, sy + Math.sin(a) * t * 0.32);
    }
    c.stroke();
  } else {
    c.strokeStyle = col.glow;
    c.beginPath();
    for (const dy2 of [-0.08, 0.12]) {
      c.moveTo(sx - t * 0.28, sy + dy2 * t);
      c.quadraticCurveTo(sx - t * 0.14, sy + (dy2 - 0.13) * t, sx, sy + dy2 * t);
      c.quadraticCurveTo(sx + t * 0.14, sy + (dy2 + 0.13) * t, sx + t * 0.28, sy + dy2 * t);
    }
    c.stroke();
  }
}

/** A liquid floor tile: glow above it, a gradient body and a moving surface line. */
function liquid(c: CanvasRenderingContext2D, ch: string, px: number, py: number, t: number, now: number, x: number) {
  const LQ: Record<string, [string, string, string, string]> = {
    l: ["#ffd060", "#ff7a2f", "#c43a1a", "rgba(255,154,74,0.32)"],
    w: ["#b8f6ff", "#38c6d9", "#14708f", "rgba(95,227,240,0.28)"],
    t: ["#7a5a9a", "#3b2a50", "#21162c", "rgba(155,122,191,0.12)"],
  };
  const [a, b, d, glow] = LQ[ch];
  const gl = c.createRadialGradient(px + t / 2, py, 0, px + t / 2, py, t * 1.4);
  gl.addColorStop(0, glow);
  gl.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gl;
  c.fillRect(px - t, py - t * 1.2, t * 3, t * 1.6);
  const g = c.createLinearGradient(0, py, 0, py + t * 0.5);
  g.addColorStop(0, a);
  g.addColorStop(0.45, b);
  g.addColorStop(1, d);
  c.fillStyle = g;
  c.fillRect(px, py + t * 0.06, t + 0.5, t * 0.5);
  c.strokeStyle = a;
  c.lineWidth = Math.max(1, t * 0.07);
  c.beginPath();
  const ph = now / 380 + x * 1.7;
  c.moveTo(px, py + t * 0.08 + Math.sin(ph) * t * 0.03);
  c.quadraticCurveTo(px + t * 0.25, py + t * (0.04 + Math.sin(ph + 1) * 0.04), px + t * 0.5, py + t * 0.08);
  c.quadraticCurveTo(px + t * 0.75, py + t * (0.12 + Math.sin(ph + 2) * 0.03), px + t, py + t * 0.08 + Math.sin(ph + 3) * t * 0.03);
  c.stroke();
  if (ch === "t") {
    // tar bubbles
    const k = (now / 900 + x * 0.37) % 1;
    c.fillStyle = "#9b7abf";
    c.globalAlpha = 1 - k;
    c.beginPath();
    c.arc(px + t * (0.3 + ((x * 7) % 5) * 0.1), py + t * 0.06 - k * t * 0.18, t * 0.06 + k * t * 0.04, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
  }
}

function gemSpark(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  c.fillStyle = "#ffb15a";
  c.beginPath();
  c.moveTo(x, y - s);
  c.lineTo(x + s * 0.75, y);
  c.lineTo(x, y + s);
  c.lineTo(x - s * 0.75, y);
  c.closePath();
  c.fill();
  c.fillStyle = "#ffe3b0";
  c.beginPath();
  c.moveTo(x, y - s * 0.55);
  c.lineTo(x + s * 0.32, y);
  c.lineTo(x, y + s * 0.2);
  c.closePath();
  c.fill();
}
function gemPearl(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  const g = c.createRadialGradient(x - s * 0.3, y - s * 0.3, s * 0.1, x, y, s);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.5, "#8ef0ff");
  g.addColorStop(1, "#2fa9c0");
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, s * 0.78, 0, Math.PI * 2);
  c.fill();
}

/** Everything that moves or changes: liquids, plates, gates, bridges, steam, gems, the beams of the doors, the two friends. */
export function drawLive(c: CanvasRenderingContext2D, g: Game, v: View, now: number, active: number) {
  const { t } = v;
  const lv = g.lv;
  c.save();
  c.translate(v.ox, v.oy);
  // the open doors light up while their friend stands in them
  for (const k of [WICK, DRIP]) {
    if (!inDoor(g, k)) continue;
    const [dx, dy] = lv.doors[k];
    const gl = c.createRadialGradient((dx + 0.5) * t, dy * t, 0, (dx + 0.5) * t, dy * t, t * 1.8);
    gl.addColorStop(0, k === WICK ? "rgba(255,177,90,0.5)" : "rgba(142,240,255,0.45)");
    gl.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = gl;
    c.fillRect((dx - 1.5) * t, (dy - 2) * t, t * 4, t * 3.5);
  }
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const px = x * t;
      const py = y * t;
      if ("lwt".includes(ch)) liquid(c, ch, px, py, t, now, x);
      else if ("123".includes(ch)) {
        const i = Number(ch) - 1;
        const down = g.pressed[i];
        c.fillStyle = "#4b4760";
        c.fillRect(px + t * 0.1, py + t * 0.82, t * 0.8, t * 0.18);
        c.fillStyle = GATE_COL[i];
        c.fillRect(px + t * 0.16, py + t * (down ? 0.78 : 0.66), t * 0.68, t * (down ? 0.06 : 0.16));
      } else if ("!@%".includes(ch)) {
        const i = "!@%".indexOf(ch);
        if (solid(g, ch)) {
          c.fillStyle = "#4b4760";
          c.fillRect(px + t * 0.18, py, t * 0.64, t + 0.5);
          c.fillStyle = GATE_COL[i];
          c.fillRect(px + t * 0.3, py + t * 0.25, t * 0.4, t * 0.14);
          c.fillRect(px + t * 0.3, py + t * 0.62, t * 0.4, t * 0.14);
        } else {
          c.strokeStyle = GATE_COL[i];
          c.globalAlpha = 0.35;
          c.lineWidth = 1;
          c.strokeRect(px + t * 0.2, py + t * 0.02, t * 0.6, t * 0.96);
          c.globalAlpha = 1;
        }
      } else if ("xyz".includes(ch)) {
        const i = "xyz".indexOf(ch);
        if (solid(g, ch)) {
          c.fillStyle = GATE_COL[i];
          c.globalAlpha = 0.85;
          c.fillRect(px, py, t + 0.5, t * 0.34);
          c.globalAlpha = 0.25;
          c.fillRect(px, py + t * 0.34, t + 0.5, t * 0.4);
          c.globalAlpha = 1;
        } else {
          c.strokeStyle = GATE_COL[i];
          c.globalAlpha = 0.3;
          c.setLineDash([t * 0.12, t * 0.12]);
          c.lineWidth = 1;
          c.strokeRect(px + 1, py + 1, t - 2, t * 0.32);
          c.setLineDash([]);
          c.globalAlpha = 1;
        }
      }
    }
  // steam over hot vents: soft puffs rising and widening, drawn as radial blurs
  for (const col of steamCols(g)) {
    const h = (col.y - col.top + 0.6) * t;
    const x = (col.x + 0.5) * t;
    for (let k = 0; k < 12; k++) {
      const f = (now / 1300 + k / 12) % 1;
      const py = col.y * t - f * h;
      const r = t * (0.3 + f * 0.42);
      const px = x + Math.sin(f * 7 + k * 1.7) * t * 0.22;
      const a = 0.72 * Math.sin(Math.PI * Math.min(1, f * 1.4)) + 0.08;
      const gr = c.createRadialGradient(px, py, 0, px, py, r);
      gr.addColorStop(0, `rgba(240,246,250,${a})`);
      gr.addColorStop(1, "rgba(240,246,250,0)");
      c.fillStyle = gr;
      c.fillRect(px - r, py - r, r * 2, r * 2);
    }
  }
  // gems bob gently
  lv.gems.forEach((gem, i) => {
    if (g.got[i]) return;
    const x = (gem.x + 0.5) * t;
    const y = (gem.y + 0.5) * t + Math.sin(now / 420 + i) * t * 0.06;
    const glow = c.createRadialGradient(x, y, 0, x, y, t * 0.7);
    glow.addColorStop(0, gem.k === WICK ? "rgba(255,177,90,0.45)" : "rgba(142,240,255,0.45)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = glow;
    c.fillRect(x - t, y - t, t * 2, t * 2);
    if (gem.k === WICK) gemSpark(c, x, y, t * 0.32);
    else gemPearl(c, x, y, t * 0.32);
  });
  for (const k of [WICK, DRIP]) friend(c, g.p[k], k, t, now, active === k, g.flash > 0 && g.fell === k);
  c.restore();
  if (g.flash > 0) {
    c.fillStyle = g.fell === WICK ? `rgba(63,208,224,${g.flash * 0.35})` : `rgba(255,122,47,${g.flash * 0.35})`;
    c.fillRect(0, 0, v.w, v.h);
  }
}

/** Wick (a flame head) or Drip (a droplet head): a round body with two feet that step while walking. */
export function friend(c: CanvasRenderingContext2D, b: Body, k: number, t: number, now: number, active: boolean, hurt: boolean) {
  const col = k === WICK ? WICK_COL : DRIP_COL;
  const x = (b.x + W / 2) * t;
  const feetY = (b.y + H) * t;
  const s = t / 34; // the art is drawn for 34 px tiles
  c.save();
  c.translate(x, feetY);
  c.scale(b.face * s, s);
  // shadow
  c.fillStyle = "rgba(0,0,0,0.3)";
  c.beginPath();
  c.ellipse(0, 0, 13, 3, 0, 0, Math.PI * 2);
  c.fill();
  // glow around the active friend (Solo / your own friend online)
  if (active) {
    const gl = c.createRadialGradient(0, -24, 4, 0, -24, 34);
    gl.addColorStop(0, k === WICK ? "rgba(255,177,90,0.35)" : "rgba(142,240,255,0.35)");
    gl.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = gl;
    c.fillRect(-36, -60, 72, 64);
  }
  const walk = b.ground && Math.abs(b.vx) > 0.5 ? Math.sin(now / 70) : 0;
  c.fillStyle = col.deep;
  c.beginPath();
  c.roundRect(-11 + walk * 2, -6, 8, 6, 3);
  c.roundRect(3 - walk * 2, -6, 8, 6, 3);
  c.fill();
  // body (squash on landing / stretch in the air)
  const sy = b.ground ? 1 : b.vy < 0 ? 1.06 : 0.97;
  c.save();
  c.scale(1 / sy, sy);
  c.fillStyle = hurt ? "#ffffff" : col.core;
  c.beginPath();
  c.roundRect(-14, -36, 28, 32, 12);
  c.fill();
  // head: a flame or a droplet
  const fl = Math.sin(now / 120) * 2;
  if (k === WICK) {
    c.fillStyle = col.glow;
    c.beginPath();
    c.moveTo(-12, -34);
    c.bezierCurveTo(-17, -50, -5, -52, -3 + fl * 0.4, -64);
    c.bezierCurveTo(4, -55, 6, -60, 7 + fl, -70);
    c.bezierCurveTo(16, -56, 18, -46, 12, -34);
    c.closePath();
    c.fill();
    c.fillStyle = col.light;
    c.beginPath();
    c.moveTo(-6, -36);
    c.bezierCurveTo(-6, -44, 0, -46, 2 + fl * 0.3, -54);
    c.bezierCurveTo(7, -47, 8, -42, 6, -36);
    c.closePath();
    c.fill();
  } else {
    c.fillStyle = col.glow;
    c.beginPath();
    c.moveTo(0, -70);
    c.bezierCurveTo(9, -56, 16, -48, 14, -38);
    c.bezierCurveTo(12, -31, -12, -31, -14, -38);
    c.bezierCurveTo(-16, -48, -9, -56, 0, -70);
    c.fill();
    c.strokeStyle = col.light;
    c.lineWidth = 2.5;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-4, -52);
    c.quadraticCurveTo(-2, -58, 2, -61);
    c.stroke();
  }
  // face
  const blink = (now + k * 900) % 3800 < 120;
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.ellipse(-4, -24, 4.2, blink ? 0.8 : 4.4, 0, 0, Math.PI * 2);
  c.ellipse(7, -24, 4.2, blink ? 0.8 : 4.4, 0, 0, Math.PI * 2);
  c.fill();
  if (!blink) {
    c.fillStyle = "#1c1420";
    c.beginPath();
    c.arc(-3, -23.5, 2.1, 0, Math.PI * 2);
    c.arc(8, -23.5, 2.1, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = col.deep;
  c.lineWidth = 2;
  c.lineCap = "round";
  c.beginPath();
  if (hurt) c.arc(2, -12, 3, Math.PI * 1.1, Math.PI * 1.9);
  else c.arc(2, -16, 4, Math.PI * 0.15, Math.PI * 0.85);
  c.stroke();
  c.restore();
  c.restore();
}

/** A small map of a level for the level cards. */
export function drawThumb(c: CanvasRenderingContext2D, lv: Level, w: number, h: number) {
  const t = Math.min(w / lv.w, h / lv.h);
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#151b3a");
  g.addColorStop(1, "#33305c");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate((w - lv.w * t) / 2, (h - lv.h * t) / 2);
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = tileAt(lv, x, y);
      const col =
        ch === "#" ? "#4a4660" : ch === "l" ? "#ff7a2f" : ch === "w" ? "#38c6d9" : ch === "t" ? "#7a5a9a" : ch === "v" ? "#8a86a0" : "!@%".includes(ch) ? GATE_COL["!@%".indexOf(ch)] : "xyz".includes(ch) ? GATE_COL["xyz".indexOf(ch)] : "123".includes(ch) ? GATE_COL["123".indexOf(ch)] : ch === "o" ? "#ffb15a" : ch === "e" ? "#8ef0ff" : ch === "E" ? "#ff8a3d" : ch === "Q" ? "#3fd0e0" : null;
      if (!col) continue;
      c.fillStyle = col;
      c.globalAlpha = "xyz".includes(ch) ? 0.45 : 1;
      if (ch === "o" || ch === "e") {
        c.beginPath();
        c.arc((x + 0.5) * t, (y + 0.5) * t, t * 0.4, 0, Math.PI * 2);
        c.fill();
      } else if ("123".includes(ch)) c.fillRect(x * t, (y + 0.7) * t, t, t * 0.3);
      else if (ch === "E" || ch === "Q") c.fillRect(x * t, (y - 1) * t, t, t * 2);
      else c.fillRect(x * t, y * t, t + 0.3, t + 0.3);
      c.globalAlpha = 1;
    }
  for (const k of [WICK, DRIP]) {
    const [sx, sy] = lv.start[k];
    c.fillStyle = k === WICK ? WICK_COL.core : DRIP_COL.core;
    c.beginPath();
    c.arc((sx + 0.5) * t, (sy + 0.5) * t, t * 0.5, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}


