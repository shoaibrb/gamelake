/**
 * Seesaw's pictures: one canvas, the whole level fitted in (WORLD_W × WORLD_H units), drawn from the engine's
 * own numbers. Three worlds (Ice Floes, Spring Meadow, Kitchen Counter) and three pairs (penguins, bunnies,
 * salt & pepper); any pair can play any world. Player 1 wears pink, player 2 blue.
 */
import { hazardOn, platAt, PH, surface, THICK, WORLD_H, WORLD_W, type Body, type Game, type LevelDef, type Plank, type Plat } from "./engine";

export const PINK = { core: "#ff6fa3", glow: "rgba(255,111,163,0.55)", soft: "#ffb3cc" };
export const BLUE = { core: "#4fb0ff", glow: "rgba(79,176,255,0.55)", soft: "#a9d8ff" };
export const PAIRS = ["penguins", "bunnies", "shakers"] as const;
export type Pair = (typeof PAIRS)[number];

export type View = { u: number; ox: number; oy: number; w: number; h: number };

/** The whole level fitted in; on a narrow screen (an upright phone) it zooms in to at least MIN_U px a unit and
 *  follows focusX (the pair's middle), so the friends never shrink to specks. */
const MIN_U = 24;
export function makeView(w: number, h: number, focusX = WORLD_W / 2, span = 0): View {
  let u = Math.min(w / WORLD_W, h / WORLD_H);
  // zoom in only as far as keeps both friends (span apart) and some room round them in view
  if (u < MIN_U) u = Math.max(u, Math.min(MIN_U, h / WORLD_H, w / Math.max(14, span + 5)));
  const full = WORLD_W * u;
  const ox = full <= w ? (w - full) / 2 : Math.max(w - full, Math.min(0, w / 2 - focusX * u));
  return { u, ox, oy: (h - WORLD_H * u) / 2, w, h };
}
const X = (v: View, x: number) => v.ox + x * v.u;
const Y = (v: View, y: number) => v.oy + (WORLD_H - y) * v.u;

/* ---------------------------------------------------------------- backdrops */

function rnd(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** The still part of the backdrop (cached by the caller per size and world). */
export function drawSky(c: CanvasRenderingContext2D, v: View, world: number) {
  const { w, h } = v;
  const r = rnd(7 + world * 31);
  if (world === 0) {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#101a44");
    g.addColorStop(0.55, "#2f4f8f");
    g.addColorStop(1, "#8fb9e3");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      c.globalAlpha = 0.3 + r() * 0.6;
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(r() * w, r() * h * 0.5, 0.6 + r() * 1.3, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    // moon
    const mx = X(v, 19.6);
    const my = Y(v, 11.4);
    const mg = c.createRadialGradient(mx, my, 0, mx, my, v.u * 2.6);
    mg.addColorStop(0, "rgba(255,246,224,0.35)");
    mg.addColorStop(1, "rgba(255,246,224,0)");
    c.fillStyle = mg;
    c.fillRect(mx - v.u * 3, my - v.u * 3, v.u * 6, v.u * 6);
    c.fillStyle = "#fff6e0";
    c.beginPath();
    c.arc(mx, my, v.u * 0.9, 0, Math.PI * 2);
    c.fill();
    // far icebergs
    c.fillStyle = "rgba(207,228,246,0.5)";
    const berg = (x0: number, pts: number[]) => {
      c.beginPath();
      c.moveTo(X(v, x0), Y(v, 0.8));
      for (let i = 0; i < pts.length; i += 2) c.lineTo(X(v, pts[i]), Y(v, pts[i + 1]));
      c.closePath();
      c.fill();
    };
    berg(-1, [1, 4, 2.5, 3.3, 4.5, 5.2, 7, 0.8]);
    berg(15, [17, 3.6, 18.6, 4.6, 20.5, 3.4, 22, 4.8, 25, 0.8]);
  } else if (world === 1) {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#7cc4ff");
    g.addColorStop(0.7, "#cdeeff");
    g.addColorStop(1, "#fff4d8");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // sun
    const sx = X(v, 3.2);
    const sy = Y(v, 11.2);
    const sg = c.createRadialGradient(sx, sy, 0, sx, sy, v.u * 3);
    sg.addColorStop(0, "rgba(255,248,200,0.9)");
    sg.addColorStop(0.3, "rgba(255,236,150,0.5)");
    sg.addColorStop(1, "rgba(255,236,150,0)");
    c.fillStyle = sg;
    c.fillRect(sx - v.u * 3, sy - v.u * 3, v.u * 6, v.u * 6);
    // soft clouds
    c.fillStyle = "rgba(255,255,255,0.7)";
    for (let i = 0; i < 6; i++) {
      const cx = r() * w;
      const cy = Y(v, 8 + r() * 4.5);
      const s = v.u * (0.6 + r() * 0.6);
      for (let k = 0; k < 5; k++) {
        c.beginPath();
        c.arc(cx + (k - 2) * s * 0.9, cy - Math.sin((k / 4) * Math.PI) * s * 0.6, s * (0.7 + 0.3 * Math.sin((k / 4) * Math.PI)), 0, Math.PI * 2);
        c.fill();
      }
    }
    // rolling hills
    const hill = (col: string, base: number, amp: number, ph: number) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) c.lineTo(x, Y(v, base + Math.sin(x / (v.u * 4) + ph) * amp + Math.sin(x / (v.u * 1.7) + ph * 2) * amp * 0.3));
      c.lineTo(w, h);
      c.fill();
    };
    hill("#b9e39a", 5.2, 0.9, 1);
    hill("#9bd47c", 4.0, 0.7, 2.6);
    // flowers dotted on the far hill
    for (let i = 0; i < 40; i++) {
      c.fillStyle = ["#ffd0e2", "#fff3a6", "#ffffff", "#d8c6ff"][i % 4];
      c.beginPath();
      c.arc(r() * w, Y(v, 3.4 + r() * 1.4), 1.2 + r() * 1.2, 0, Math.PI * 2);
      c.fill();
    }
  } else {
    // kitchen: warm wall with tiles, a sunny window, shelves
    c.fillStyle = "#fbe9d2";
    c.fillRect(0, 0, w, h);
    const tile = v.u * 1.2;
    c.strokeStyle = "rgba(200,160,120,0.22)";
    c.lineWidth = 1;
    for (let y = Y(v, 2) - tile; y > -tile; y -= tile) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
    for (let x = v.ox % tile; x < w; x += tile) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, Y(v, 2));
      c.stroke();
    }
    // window
    const wx = X(v, 8.6);
    const wy = Y(v, 12.6);
    const ww = v.u * 6.8;
    const wh = v.u * 4.2;
    const wg = c.createLinearGradient(0, wy, 0, wy + wh);
    wg.addColorStop(0, "#9fd8ff");
    wg.addColorStop(1, "#e4f6ff");
    c.fillStyle = "#e7c9a4";
    c.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
    c.fillStyle = wg;
    c.fillRect(wx, wy, ww, wh);
    c.fillStyle = "#e7c9a4";
    c.fillRect(wx + ww / 2 - 3, wy, 6, wh);
    c.fillRect(wx, wy + wh / 2 - 3, ww, 6);
    c.fillStyle = "rgba(255,255,255,0.35)";
    c.beginPath();
    c.moveTo(wx, wy + wh);
    c.lineTo(wx + ww * 0.3, wy);
    c.lineTo(wx + ww * 0.45, wy);
    c.lineTo(wx + ww * 0.15, wy + wh);
    c.fill();
    // a plant pot and hanging utensils for life
    c.strokeStyle = "rgba(150,110,70,0.5)";
    c.lineWidth = Math.max(2, v.u * 0.08);
    c.beginPath();
    c.moveTo(X(v, 16.5), Y(v, 12.4));
    c.lineTo(X(v, 23), Y(v, 12.4));
    c.stroke();
    for (let i = 0; i < 4; i++) {
      const ux = X(v, 17.3 + i * 1.6);
      c.beginPath();
      c.moveTo(ux, Y(v, 12.4));
      c.lineTo(ux, Y(v, 10.9 + (i % 2) * 0.4));
      c.stroke();
      c.fillStyle = "rgba(150,110,70,0.45)";
      c.beginPath();
      c.ellipse(ux, Y(v, 10.7 + (i % 2) * 0.4), v.u * 0.25, v.u * 0.35, 0, 0, Math.PI * 2);
      c.fill();
    }
    // floor below the counter
    const fg = c.createLinearGradient(0, Y(v, 1.2), 0, h);
    fg.addColorStop(0, "#c98f5e");
    fg.addColorStop(1, "#8a5a36");
    c.fillStyle = fg;
    c.fillRect(0, Y(v, 0.4), w, h - Y(v, 0.4));
    c.strokeStyle = "rgba(60,30,10,0.25)";
    for (let x = -w; x < w * 2; x += v.u * 2) {
      c.beginPath();
      c.moveTo(x, Y(v, 0.4));
      c.lineTo(x - v.u * 2, h);
      c.stroke();
    }
  }
}

/** Moving backdrop bits: aurora and waves (ice), the ditch grass (meadow). */
export function drawBack(c: CanvasRenderingContext2D, v: View, world: number, t: number) {
  if (world === 0) {
    // aurora
    c.save();
    for (let b = 0; b < 2; b++) {
      const g = c.createLinearGradient(0, 0, v.w, 0);
      g.addColorStop(0, "rgba(124,255,208,0)");
      g.addColorStop(0.35, `rgba(124,255,208,${0.18 + 0.08 * Math.sin(t * 0.6 + b)})`);
      g.addColorStop(0.7, `rgba(180,140,255,${0.16 + 0.06 * Math.sin(t * 0.5 + b * 2)})`);
      g.addColorStop(1, "rgba(180,140,255,0)");
      c.fillStyle = g;
      c.beginPath();
      const base = 10.6 - b * 1.4;
      c.moveTo(0, Y(v, base));
      for (let x = 0; x <= v.w; x += 12) c.lineTo(x, Y(v, base + Math.sin(x / (v.u * 3) + t * 0.4 + b) * 0.9));
      for (let x = v.w; x >= 0; x -= 12) c.lineTo(x, Y(v, base - 1.4 + Math.sin(x / (v.u * 3.6) + t * 0.3 + b) * 0.7));
      c.fill();
    }
    c.restore();
    // sea
    const top = Y(v, 0.8);
    const g = c.createLinearGradient(0, top, 0, v.h);
    g.addColorStop(0, "#2a6aa8");
    g.addColorStop(1, "#0f3768");
    c.fillStyle = g;
    c.fillRect(0, top, v.w, v.h - top);
    c.strokeStyle = "rgba(255,255,255,0.28)";
    c.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      const yy = top + 8 + i * (v.u * 0.55);
      for (let x = 0; x <= v.w; x += 6) {
        const yv = yy + Math.sin(x / 22 + t * (1.2 + i * 0.3) + i) * 3;
        if (x === 0) c.moveTo(x, yv);
        else c.lineTo(x, yv);
      }
      c.stroke();
    }
  } else if (world === 1) {
    // a ditch of tall grass at the bottom
    c.fillStyle = "#4f9a4a";
    c.fillRect(0, Y(v, 0.6), v.w, v.h - Y(v, 0.6));
    c.strokeStyle = "#3d8a3c";
    c.lineWidth = 2;
    for (let x = 0; x < v.w; x += 7) {
      const sway = Math.sin(t * 1.4 + x * 0.05) * 3;
      c.beginPath();
      c.moveTo(x, v.h);
      c.quadraticCurveTo(x + sway, Y(v, 0.9), x + sway * 1.6, Y(v, 1.1 + ((x * 13) % 7) / 14));
      c.stroke();
    }
  }
}

/* ---------------------------------------------------------------- level parts */

function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const k = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + k, y);
  c.arcTo(x + w, y, x + w, y + h, k);
  c.arcTo(x + w, y + h, x, y + h, k);
  c.arcTo(x, y + h, x, y, k);
  c.arcTo(x, y, x + w, y, k);
  c.closePath();
}

function drawPlat(c: CanvasRenderingContext2D, v: View, p: Plat, world: number, t: number) {
  const x = X(v, p.x);
  const y = Y(v, p.y);
  const w = p.w * v.u;
  const h = p.h * v.u;
  const u = v.u;
  if (p.kind === "bounce") {
    if (world === 0) {
      // a snow drift with a spring under it
      c.fillStyle = "#cfeaff";
      rr(c, x, y, w, h, h * 0.5);
      c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(x + w / 2, y + h * 0.15, w / 2, h * 0.45, 0, Math.PI, 0);
      c.fill();
    } else if (world === 1) {
      // a red mushroom
      c.fillStyle = "#f6ead6";
      c.fillRect(x + w * 0.38, y + h * 0.2, w * 0.24, h * 0.9 + u * 0.2);
      const squash = 1 + Math.sin(t * 4) * 0.03;
      c.fillStyle = "#e8454f";
      c.beginPath();
      c.ellipse(x + w / 2, y + h * 0.35, (w / 2) * squash, h * 0.75, 0, Math.PI, 0);
      c.fill();
      c.fillStyle = "#fff";
      for (const [dx, dy, r] of [[0.25, 0.05, 0.12], [0.55, -0.2, 0.1], [0.78, 0.12, 0.08], [0.45, 0.2, 0.07]]) {
        c.beginPath();
        c.arc(x + w * dx, y + h * (0.2 + dy), w * r * 0.6, 0, Math.PI * 2);
        c.fill();
      }
    } else {
      // a sponge: yellow with a green scrub
      c.fillStyle = "#ffd84a";
      rr(c, x, y + h * 0.25, w, h * 0.75, 4);
      c.fill();
      c.fillStyle = "#3fb26a";
      rr(c, x, y, w, h * 0.32, 4);
      c.fill();
      c.fillStyle = "rgba(190,140,0,0.4)";
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.arc(x + w * (0.15 + 0.14 * i), y + h * (0.55 + 0.2 * (i % 2)), 1.6, 0, Math.PI * 2);
        c.fill();
      }
    }
    return;
  }
  if (world === 0) {
    const ice = p.kind === "ice";
    const g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, ice ? "#e8f8ff" : "#ffffff");
    g.addColorStop(0.18, ice ? "#b9e6ff" : "#e4f3ff");
    g.addColorStop(1, ice ? "#6fb8e8" : "#8fc4ea");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + w, y);
    c.lineTo(x + w - Math.min(u * 0.4, w * 0.1), y + h);
    c.lineTo(x + Math.min(u * 0.4, w * 0.1), y + h);
    c.closePath();
    c.fill();
    c.fillStyle = "#ffffff";
    rr(c, x - 2, y - 3, w + 4, Math.max(5, u * 0.2), 4);
    c.fill();
    if (ice) {
      c.strokeStyle = "rgba(255,255,255,0.7)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x + w * 0.15, y + h * 0.35);
      c.lineTo(x + w * 0.35, y + h * 0.35);
      c.stroke();
    }
  } else if (world === 1) {
    c.fillStyle = "#9a6a42";
    rr(c, x, y, w, h, 6);
    c.fill();
    c.fillStyle = "rgba(0,0,0,0.08)";
    for (let i = 0; i < w / 18; i++) {
      c.beginPath();
      c.arc(x + 9 + i * 18, y + h * 0.55 + (i % 3) * 6, 2.2, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "#6cc04a";
    rr(c, x - 2, y - 3, w + 4, Math.max(7, u * 0.32), 6);
    c.fill();
    c.fillStyle = "#8fdc5e";
    rr(c, x, y - 3, w, Math.max(3, u * 0.12), 4);
    c.fill();
    // grass tufts
    c.strokeStyle = "#5aae3a";
    c.lineWidth = 1.5;
    for (let gx = x + 4; gx < x + w - 4; gx += 11) {
      c.beginPath();
      c.moveTo(gx, y - 2);
      c.lineTo(gx - 2, y - 7);
      c.moveTo(gx + 2, y - 2);
      c.lineTo(gx + 4, y - 8);
      c.stroke();
    }
  } else {
    // counter: a butcher-block top over a cream cabinet (shelves are just the top)
    const shelf = p.h < 1.2;
    if (!shelf) {
      c.fillStyle = "#f3e3c8";
      c.fillRect(x, y + u * 0.35, w, h - u * 0.35);
      c.strokeStyle = "rgba(160,120,80,0.35)";
      c.lineWidth = 1.5;
      for (let dx = u * 0.6; dx < w - u * 0.6; dx += u * 2.8) {
        rr(c, x + dx, y + u * 0.75, Math.min(u * 2.4, w - dx - u * 0.6), h - u * 1.1, 5);
        c.stroke();
        c.fillStyle = "#c8a77c";
        c.fillRect(x + dx + Math.min(u * 1.2, (w - dx - u * 0.6) / 2) - 6, y + u * 1.05, 12, 3);
      }
    }
    const g = c.createLinearGradient(0, y, 0, y + u * 0.4);
    g.addColorStop(0, "#e2b57e");
    g.addColorStop(1, "#b9834f");
    c.fillStyle = g;
    rr(c, x - 3, y, w + 6, shelf ? h : u * 0.4, 4);
    c.fill();
    c.strokeStyle = "rgba(120,70,30,0.25)";
    c.lineWidth = 1;
    for (let dx = 8; dx < w; dx += 16) {
      c.beginPath();
      c.moveTo(x + dx, y + 2);
      c.lineTo(x + dx, y + (shelf ? h : u * 0.4) - 2);
      c.stroke();
    }
  }
}

function drawPivot(c: CanvasRenderingContext2D, v: View, k: Plank, world: number, lv: LevelDef) {
  const x = X(v, k.px);
  const y = Y(v, k.py);
  const u = v.u;
  // what's under the pivot: down to the first box below
  let floor = 0.8;
  for (const p of lv.plats) if (p.x < k.px && p.x + p.w > k.px && p.y <= k.py + 0.01) floor = Math.max(floor, p.y);
  const fy = Y(v, floor);
  if (world === 0) {
    c.fillStyle = "#e2f2ff";
    c.strokeStyle = "#9fc4e8";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - u * 0.6, fy + 2);
    c.lineTo(x + u * 0.6, fy + 2);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (world === 1) {
    c.fillStyle = "#9aa3ad";
    c.beginPath();
    c.moveTo(x - u * 0.25, y + 2);
    c.quadraticCurveTo(x - u * 1.1, fy - (fy - y) * 0.3, x - u * 1.0, fy + 2);
    c.lineTo(x + u * 1.0, fy + 2);
    c.quadraticCurveTo(x + u * 1.1, fy - (fy - y) * 0.3, x + u * 0.25, y + 2);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.25)";
    c.beginPath();
    c.ellipse(x - u * 0.3, y + (fy - y) * 0.4, u * 0.2, (fy - y) * 0.25, 0.2, 0, Math.PI * 2);
    c.fill();
  } else {
    // a glass jar with a lid
    const jw = u * 1.3;
    const g = c.createLinearGradient(x - jw / 2, 0, x + jw / 2, 0);
    g.addColorStop(0, "rgba(200,230,240,0.85)");
    g.addColorStop(0.5, "rgba(240,250,255,0.6)");
    g.addColorStop(1, "rgba(170,210,225,0.85)");
    c.fillStyle = g;
    rr(c, x - jw / 2, y + u * 0.25, jw, fy - y - u * 0.25, 8);
    c.fill();
    c.fillStyle = "#e88a3c";
    rr(c, x - jw / 2 + u * 0.1, y + (fy - y) * 0.55, jw - u * 0.2, (fy - y) * 0.42, 6);
    c.fill();
    c.fillStyle = "#d4473f";
    rr(c, x - jw / 2 - 2, y, jw + 4, u * 0.3, 4);
    c.fill();
  }
}

function drawPlank(c: CanvasRenderingContext2D, v: View, k: Plank, world: number) {
  const x = X(v, k.px);
  const y = Y(v, k.py);
  const L = k.d.L * v.u;
  const th = Math.max(6, THICK * 2 * v.u);
  c.save();
  c.translate(x, y);
  c.rotate(-k.a);
  if (k.hit > 0) c.translate(0, Math.sin(k.hit * 60) * 1.5);
  if (world === 1) {
    // a log
    c.fillStyle = "#8b5a33";
    rr(c, -L, -th * 1.1, L * 2, th * 1.25, th * 0.6);
    c.fill();
    c.fillStyle = "#a8743f";
    rr(c, -L, -th * 1.1, L * 2, th * 0.5, th * 0.3);
    c.fill();
    c.strokeStyle = "rgba(60,30,10,0.35)";
    c.lineWidth = 1.2;
    for (let i = -L + 14; i < L - 10; i += 22) {
      c.beginPath();
      c.moveTo(i, -th * 0.4);
      c.lineTo(i + 12, -th * 0.4);
      c.stroke();
    }
    for (const sx of [-1, 1]) {
      c.fillStyle = "#e0b47d";
      c.beginPath();
      c.ellipse(sx * L, -th * 0.48, th * 0.3, th * 0.6, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "#a8743f";
      c.beginPath();
      c.ellipse(sx * L, -th * 0.48, th * 0.15, th * 0.3, 0, 0, Math.PI * 2);
      c.stroke();
    }
  } else if (world === 2) {
    // a long wooden spoon
    c.fillStyle = "#d9a467";
    rr(c, -L, -th, L * 2 - th * 1.4, th, th / 2);
    c.fill();
    c.beginPath();
    c.ellipse(L - th * 1.2, -th * 0.5, th * 1.6, th * 0.85, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#e9bd85";
    rr(c, -L, -th, L * 2 - th * 1.4, th * 0.35, th / 4);
    c.fill();
    c.fillStyle = "rgba(140,90,40,0.35)";
    c.beginPath();
    c.ellipse(L - th * 1.2, -th * 0.45, th * 1.1, th * 0.45, 0, 0, Math.PI * 2);
    c.fill();
  } else {
    // a wooden plank with a frosted top
    c.fillStyle = "#c98b4f";
    rr(c, -L, -th, L * 2, th, 4);
    c.fill();
    c.fillStyle = "#e8b47a";
    c.fillRect(-L + 2, -th, L * 2 - 4, th * 0.3);
    c.fillStyle = k.d.ice ? "#c7ecff" : "rgba(255,255,255,0.9)";
    rr(c, -L, -th - (k.d.ice ? 4 : 2), L * 2, k.d.ice ? 6 : 3, 2);
    c.fill();
    c.fillStyle = "#a46c3a";
    for (let i = -L + 10; i < L - 4; i += Math.max(18, v.u * 1.1)) c.fillRect(i, -th + 3, 2, th - 4);
  }
  c.restore();
}

function drawCrate(c: CanvasRenderingContext2D, v: View, k: Plank, s: number, m: number, world: number) {
  const [px, py] = surface(k, s);
  const x = X(v, px);
  const y = Y(v, py);
  const u = v.u * (0.75 + m * 0.2);
  c.save();
  c.translate(x, y);
  c.rotate(-k.a);
  if (world === 0) {
    // snowman
    c.fillStyle = "#fff";
    c.strokeStyle = "#b9d6ee";
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(0, -u * 0.45, u * 0.48, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(0, -u * 1.15, u * 0.33, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#1d2433";
    c.beginPath();
    c.arc(-u * 0.11, -u * 1.2, 2, 0, Math.PI * 2);
    c.arc(u * 0.11, -u * 1.2, 2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#ff9a3c";
    c.beginPath();
    c.moveTo(0, -u * 1.12);
    c.lineTo(u * 0.3, -u * 1.07);
    c.lineTo(0, -u * 1.03);
    c.fill();
    c.fillStyle = "#d4473f";
    c.fillRect(-u * 0.3, -u * 0.9, u * 0.6, u * 0.1);
  } else if (world === 1) {
    // pumpkin
    c.fillStyle = "#f08a24";
    for (const dx of [-0.32, 0.32, 0]) {
      c.beginPath();
      c.ellipse(dx * u, -u * 0.48, u * 0.42, u * 0.48, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = "rgba(160,70,0,0.45)";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-u * 0.2, -u * 0.9);
    c.quadraticCurveTo(-u * 0.3, -u * 0.48, -u * 0.2, -u * 0.05);
    c.moveTo(u * 0.2, -u * 0.9);
    c.quadraticCurveTo(u * 0.3, -u * 0.48, u * 0.2, -u * 0.05);
    c.stroke();
    c.fillStyle = "#5a8a2a";
    c.fillRect(-u * 0.06, -u * 1.12, u * 0.12, u * 0.25);
  } else {
    // a honey jar
    c.fillStyle = "rgba(255,190,60,0.92)";
    rr(c, -u * 0.45, -u * 1.1, u * 0.9, u * 1.1, 8);
    c.fill();
    c.fillStyle = "#8a5a2a";
    rr(c, -u * 0.5, -u * 1.25, u, u * 0.22, 4);
    c.fill();
    c.fillStyle = "#fff4d8";
    rr(c, -u * 0.3, -u * 0.75, u * 0.6, u * 0.36, 4);
    c.fill();
  }
  c.restore();
}

function drawHazard(c: CanvasRenderingContext2D, v: View, z: { x: number; y: number; w: number; h: number; p?: number }, world: number, t: number, on: boolean) {
  const x = X(v, z.x);
  const y = Y(v, z.y + z.h);
  const w = z.w * v.u;
  const h = z.h * v.u;
  const high = z.y > 5;
  if (world === 2 && z.p) {
    // a hob: dark ring that glows when hot
    c.fillStyle = "#2b2b30";
    rr(c, x, y + h * 0.4, w, h * 0.6, 6);
    c.fill();
    for (let r = 0; r < 2; r++) {
      c.strokeStyle = on ? `rgba(255,${80 + r * 40},40,${0.85 + 0.15 * Math.sin(t * 9)})` : "#55555c";
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(x + w / 2, y + h * 0.62, w * (0.42 - r * 0.15), h * (0.22 - r * 0.08), 0, 0, Math.PI * 2);
      c.stroke();
    }
    if (on) {
      const g = c.createRadialGradient(x + w / 2, y + h * 0.6, 0, x + w / 2, y + h * 0.6, w * 0.6);
      g.addColorStop(0, "rgba(255,120,40,0.45)");
      g.addColorStop(1, "rgba(255,120,40,0)");
      c.fillStyle = g;
      c.fillRect(x - w * 0.2, y - h, w * 1.4, h * 2);
    }
    return;
  }
  if (world === 1) {
    // brambles: a dark thorny tangle
    c.strokeStyle = "#5a3a4a";
    c.lineWidth = Math.max(2, v.u * 0.1);
    c.beginPath();
    for (let i = 0; i <= 12; i++) {
      const px = x + (w * i) / 12;
      const py = y + h * (0.5 + 0.35 * Math.sin(i * 1.7));
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
    c.fillStyle = "#7a3a5a";
    for (let i = 0; i < w / 9; i++) {
      const px = x + 4 + i * 9;
      const py = y + h * (0.5 + 0.35 * Math.sin(i * 1.3));
      c.beginPath();
      c.moveTo(px, py - h * 0.5);
      c.lineTo(px - 3, py);
      c.lineTo(px + 3, py);
      c.fill();
    }
    c.fillStyle = "#c2335a";
    for (let i = 0; i < w / 26; i++) {
      c.beginPath();
      c.arc(x + 10 + i * 26, y + h * 0.4, 2.6, 0, Math.PI * 2);
      c.fill();
    }
    return;
  }
  // icicles (high) / ice spikes (low); in the kitchen a hot grill bar
  if (world === 2) {
    c.fillStyle = "#3a3a42";
    rr(c, x, y, w, h, 4);
    c.fill();
    c.strokeStyle = "rgba(255,110,40,0.8)";
    c.lineWidth = 2;
    for (let i = 6; i < w - 4; i += 10) {
      c.beginPath();
      c.moveTo(x + i, y + 3);
      c.lineTo(x + i, y + h - 3);
      c.stroke();
    }
    return;
  }
  c.fillStyle = "#dff4ff";
  c.strokeStyle = "#8cc4ec";
  c.lineWidth = 1.2;
  const n = Math.max(2, Math.round(z.w / 0.45));
  for (let i = 0; i < n; i++) {
    const bx = x + (w * i) / n;
    const bw = w / n;
    c.beginPath();
    if (high) {
      c.moveTo(bx, y);
      c.lineTo(bx + bw, y);
      c.lineTo(bx + bw / 2, y + h * (0.75 + 0.25 * ((i * 7) % 3) / 2));
    } else {
      c.moveTo(bx, y + h);
      c.lineTo(bx + bw, y + h);
      c.lineTo(bx + bw / 2, y);
    }
    c.closePath();
    c.fill();
    c.stroke();
  }
  if (high) {
    c.fillStyle = "#ffffff";
    rr(c, x - 3, y - 4, w + 6, 6, 3);
    c.fill();
  }
}

/* ---------------------------------------------------------------- treats */

export function drawTreat(c: CanvasRenderingContext2D, x: number, y: number, s: number, world: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, 20);
  glow.addColorStop(0, "rgba(255,230,150,0.55)");
  glow.addColorStop(1, "rgba(255,230,150,0)");
  c.fillStyle = glow;
  c.beginPath();
  c.arc(0, 0, 20, 0, Math.PI * 2);
  c.fill();
  if (world === 0) {
    // a golden fish
    c.fillStyle = "#ffcf5a";
    c.strokeStyle = "#d99a2a";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(-12, 0);
    c.quadraticCurveTo(-3, -9, 6, 0);
    c.quadraticCurveTo(-3, 9, -12, 0);
    c.moveTo(4, 0);
    c.lineTo(12, -7);
    c.lineTo(12, 7);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = "#3a2a10";
    c.beginPath();
    c.arc(-6, -1.5, 1.6, 0, Math.PI * 2);
    c.fill();
  } else if (world === 1) {
    // a carrot
    c.rotate(0.5);
    c.fillStyle = "#ff8a2a";
    c.beginPath();
    c.moveTo(0, 12);
    c.quadraticCurveTo(-7, -2, -5, -7);
    c.lineTo(5, -7);
    c.quadraticCurveTo(7, -2, 0, 12);
    c.fill();
    c.strokeStyle = "rgba(170,70,0,0.5)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-4, -1);
    c.lineTo(0, 0);
    c.moveTo(3, 4);
    c.lineTo(-1, 5);
    c.stroke();
    c.fillStyle = "#4fb53a";
    for (const a of [-0.5, 0, 0.5]) {
      c.save();
      c.translate(0, -7);
      c.rotate(a);
      c.beginPath();
      c.ellipse(0, -5, 2.2, 6, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  } else {
    // a cookie
    c.fillStyle = "#d89a52";
    c.strokeStyle = "#a96a2c";
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(0, 0, 10, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.fillStyle = "#4a2a14";
    for (const [dx, dy] of [[-4, -3], [3, -5], [5, 2], [-2, 4], [0, 0]]) {
      c.beginPath();
      c.arc(dx, dy, 1.6, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}

/* ---------------------------------------------------------------- the pairs */

type Pose = { x: number; y: number; face: number; air: boolean; vy: number; t: number; squash: number };

/** Draws one character standing with its feet at (x, y) in pixels; u = pixels per unit. */
export function drawCharacter(c: CanvasRenderingContext2D, pair: Pair, who: number, p: Pose, u: number, active: boolean) {
  const col = who === 0 ? PINK : BLUE;
  const s = u / 40; // art is drawn for 40 px per unit
  c.save();
  c.translate(p.x, p.y);
  if (active) {
    c.fillStyle = col.glow;
    c.beginPath();
    c.ellipse(0, 0, 22 * s, 6 * s, 0, 0, Math.PI * 2);
    c.fill();
  }
  const stretch = p.air ? Math.max(-0.12, Math.min(0.15, p.vy * 0.008)) : -p.squash * 0.2;
  c.scale(s * p.face * (1 - stretch * 0.6), s * (1 + stretch));
  const blink = (p.t * 0.7) % 4 > 3.85;
  const eye = (ex: number, ey: number) => {
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(ex, ey, 4.2, blink ? 0.6 : 5, 0, 0, Math.PI * 2);
    c.fill();
    if (!blink) {
      c.fillStyle = "#1d2433";
      c.beginPath();
      c.arc(ex + 1.5, ey + 0.5, 2.4, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(ex + 2.2, ey - 0.6, 0.8, 0, Math.PI * 2);
      c.fill();
    }
  };
  const cheeks = (y: number, a: number, b: number) => {
    c.fillStyle = "rgba(255,150,180,0.55)";
    c.beginPath();
    c.arc(a, y, 3, 0, Math.PI * 2);
    c.arc(b, y, 3, 0, Math.PI * 2);
    c.fill();
  };
  const wing = p.air ? -0.9 + Math.sin(p.t * 22) * 0.4 : Math.sin(p.t * 3) * 0.15;
  if (pair === "penguins") {
    c.fillStyle = "#ff9a3c";
    c.beginPath();
    c.ellipse(-8, -2, 7, 3.2, 0, 0, Math.PI * 2);
    c.ellipse(9, -2, 7, 3.2, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#1d2433";
    c.beginPath();
    c.ellipse(0, -22, 18, 21, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#fbfdff";
    c.beginPath();
    c.ellipse(3, -19, 12, 16, 0, 0, Math.PI * 2);
    c.fill();
    c.save();
    c.translate(-15, -26);
    c.rotate(wing);
    c.fillStyle = "#1d2433";
    c.beginPath();
    c.ellipse(-2, 9, 4.5, 11, 0.25, 0, Math.PI * 2);
    c.fill();
    c.restore();
    eye(2, -30);
    eye(11, -30);
    c.fillStyle = "#ff9a3c";
    c.beginPath();
    c.moveTo(6, -25);
    c.lineTo(15, -23);
    c.lineTo(6, -21);
    c.fill();
    cheeks(-22, -1, 15);
    // scarf
    c.fillStyle = col.core;
    rr(c, -16, -18, 32, 6, 3);
    c.fill();
    c.beginPath();
    c.moveTo(-12, -14);
    c.lineTo(-17 - (p.air ? 3 : 0), -3 - (p.air ? 4 : 0));
    c.lineTo(-11, -4);
    c.lineTo(-8, -13);
    c.fill();
  } else if (pair === "bunnies") {
    const fur = who === 0 ? "#fff7f2" : "#e9edf5";
    const earTilt = p.air ? -0.35 : Math.sin(p.t * 2.2) * 0.06;
    for (const [ex, a] of [[-6, -0.15], [6, 0.18]] as const) {
      c.save();
      c.translate(ex, -38);
      c.rotate(a + earTilt);
      c.fillStyle = fur;
      c.beginPath();
      c.ellipse(0, -11, 5.5, 13, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ffc3d4";
      c.beginPath();
      c.ellipse(0, -10, 2.6, 9, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
    c.fillStyle = fur;
    c.beginPath();
    c.ellipse(0, -16, 15, 16, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(1, -32, 13, 11.5, 0, 0, Math.PI * 2);
    c.fill();
    // tail
    c.beginPath();
    c.arc(-15, -12, 5, 0, Math.PI * 2);
    c.fill();
    // feet
    c.beginPath();
    c.ellipse(-6, -2, 7, 3.5, 0, 0, Math.PI * 2);
    c.ellipse(8, -2, 7, 3.5, 0, 0, Math.PI * 2);
    c.fill();
    eye(0, -33);
    eye(9, -33);
    c.fillStyle = "#ff8fae";
    c.beginPath();
    c.moveTo(10, -27);
    c.lineTo(14, -27);
    c.lineTo(12, -24.5);
    c.fill();
    cheeks(-26, 2, 15);
    // bow
    c.fillStyle = col.core;
    c.beginPath();
    c.moveTo(-4, -44);
    c.lineTo(-11, -49);
    c.lineTo(-11, -40);
    c.closePath();
    c.moveTo(-4, -44);
    c.lineTo(3, -49);
    c.lineTo(3, -40);
    c.closePath();
    c.fill();
    c.beginPath();
    c.arc(-4, -44, 2.6, 0, Math.PI * 2);
    c.fill();
  } else {
    // salt (white glass, pink cap) and pepper (dark, blue cap)
    const salt = who === 0;
    const g = c.createLinearGradient(-14, 0, 14, 0);
    g.addColorStop(0, salt ? "#e9eef3" : "#3a3a44");
    g.addColorStop(0.45, salt ? "#ffffff" : "#5a5a66");
    g.addColorStop(1, salt ? "#cfd8e0" : "#2a2a32");
    c.fillStyle = "#ffd2a8";
    c.beginPath();
    c.ellipse(-7, -1.5, 5.5, 3, 0, 0, Math.PI * 2);
    c.ellipse(8, -1.5, 5.5, 3, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-12, -3);
    c.lineTo(12, -3);
    c.quadraticCurveTo(15, -20, 11, -34);
    c.lineTo(-11, -34);
    c.quadraticCurveTo(-15, -20, -12, -3);
    c.fill();
    // filling seen through the glass
    c.fillStyle = salt ? "rgba(240,244,250,0.9)" : "rgba(40,40,46,0.9)";
    rr(c, -10, -16, 20, 12, 4);
    c.fill();
    c.fillStyle = salt ? "rgba(200,210,220,0.6)" : "rgba(120,120,130,0.6)";
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      c.arc(-7 + i * 2.3, -10 + (i % 3) * 2, 0.9, 0, Math.PI * 2);
      c.fill();
    }
    // metal cap in the player's colour
    c.fillStyle = col.core;
    c.beginPath();
    c.moveTo(-11, -34);
    c.lineTo(11, -34);
    c.quadraticCurveTo(12, -46, 0, -48);
    c.quadraticCurveTo(-12, -46, -11, -34);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.45)";
    c.beginPath();
    c.ellipse(-4, -42, 3, 1.6, -0.4, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(0,0,0,0.35)";
    for (const hx of [-3, 0, 3]) {
      c.beginPath();
      c.arc(hx, -44.5 + Math.abs(hx) * 0.3, 0.9, 0, Math.PI * 2);
      c.fill();
    }
    eye(-1, -26);
    eye(8, -26);
    c.strokeStyle = salt ? "#3a3a44" : "#ffffff";
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(4, -20, 3, 0.2, Math.PI - 0.2);
    c.stroke();
    cheeks(-20, -4, 12);
    // little arms
    c.strokeStyle = salt ? "#cfd8e0" : "#2a2a32";
    c.lineWidth = 2.6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-12, -18);
    c.lineTo(-17, -18 + (p.air ? -8 : 6) + Math.sin(p.t * 4) * 1.5);
    c.stroke();
  }
  c.restore();
}

/* ---------------------------------------------------------------- the frame */

export type Fx = { k: "splash" | "spark" | "puff" | "star"; x: number; y: number; t: number; seed: number; col?: string };

export function drawLevel(c: CanvasRenderingContext2D, g: Game, v: View, pair: Pair, active: number, now: number, fx: Fx[], squash: [number, number]) {
  const world = g.lv.world;
  const t = g.t;
  // hazards behind
  for (const z of g.lv.hz ?? []) drawHazard(c, v, z, world, now / 1000, hazardOn(z, t));
  for (const k of g.planks) drawPivot(c, v, k, world, g.lv);
  for (const p0 of g.lv.plats) drawPlat(c, v, platAt(p0, t), world, now / 1000);
  for (const k of g.planks) {
    drawPlank(c, v, k, world);
    for (const cr of k.d.crates ?? []) drawCrate(c, v, k, cr.s, cr.m, world);
  }
  // treats bob gently
  g.lv.treats.forEach(([tx, ty], i) => {
    if (g.got[i]) return;
    const bob = Math.sin(now / 400 + i * 1.3) * v.u * 0.08;
    drawTreat(c, X(v, tx), Y(v, ty) + bob, (v.u / 40) * 1.35, world);
  });
  // the pair
  g.p.forEach((b: Body, i) => {
    if (b.out > 0) return;
    const pose: Pose = { x: X(v, b.x), y: Y(v, b.y), face: b.face, air: !b.on, vy: b.vy, t: now / 1000 + i * 0.7, squash: squash[i] };
    if (b.on?.k === "plank") {
      const k = g.planks[b.on.i];
      c.save();
      c.translate(pose.x, pose.y);
      c.rotate(-k.a * 0.5);
      drawCharacter(c, pair, i, { ...pose, x: 0, y: 0 }, v.u * PH * 1.12, active === i);
      c.restore();
    } else drawCharacter(c, pair, i, pose, v.u * PH * 1.12, active === i);
  });
  // effects
  for (const f of fx) {
    const age = (now - f.t) / 1000;
    const r = rnd(f.seed);
    const x = X(v, f.x);
    const y = Y(v, f.y);
    if (f.k === "splash") {
      c.fillStyle = world === 2 ? "rgba(255,255,255,0.8)" : world === 1 ? "rgba(140,200,110,0.8)" : "rgba(200,235,255,0.9)";
      for (let i = 0; i < 12; i++) {
        const a = Math.PI * (0.15 + 0.7 * r());
        const sp = v.u * (3 + r() * 4);
        const px = x + Math.cos(a) * sp * age * (r() < 0.5 ? -1 : 1);
        const py = y - Math.sin(a) * sp * age + 30 * v.u * 0.5 * age * age;
        c.globalAlpha = Math.max(0, 1 - age / 0.8);
        c.beginPath();
        c.arc(px, py, 2 + r() * 2.5, 0, Math.PI * 2);
        c.fill();
      }
    } else if (f.k === "spark" || f.k === "star") {
      for (let i = 0; i < 10; i++) {
        const a = r() * Math.PI * 2;
        const d = v.u * (0.4 + age * (2 + r() * 2));
        c.globalAlpha = Math.max(0, 1 - age / 0.6);
        c.fillStyle = f.col ?? (i % 2 ? "#ffe27a" : "#fff");
        c.beginPath();
        c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 2.2 * (1 - age), 0, Math.PI * 2);
        c.fill();
      }
    } else {
      c.globalAlpha = Math.max(0, 0.6 - age);
      c.fillStyle = world === 0 ? "#ffffff" : world === 1 ? "#e9f7d8" : "#fff4e0";
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.arc(x + (r() - 0.5) * v.u * (0.6 + age * 3), y - r() * v.u * 0.3, v.u * (0.15 + age * 0.4), 0, Math.PI * 2);
        c.fill();
      }
    }
    c.globalAlpha = 1;
  }
}

/** A small picture of a level for the level list. */
export function drawThumb(c: CanvasRenderingContext2D, lv: LevelDef, w: number, h: number) {
  const v = makeView(w, h);
  drawSky(c, v, lv.world);
  if (lv.world === 0) {
    c.fillStyle = "#1f5a96";
    c.fillRect(0, Y(v, 0.8), w, h);
  } else if (lv.world === 1) {
    c.fillStyle = "#4f9a4a";
    c.fillRect(0, Y(v, 0.6), w, h);
  }
  const fake = { lv, t: 0, planks: lv.planks.map((d) => ({ d, px: d.x, py: d.y, a: d.a0 ?? 0, w: 0, pa: 0, hit: 0, flip: null })) } as unknown as Game;
  for (const z of lv.hz ?? []) drawHazard(c, v, z, lv.world, 0, true);
  for (const k of fake.planks) drawPivot(c, v, k, lv.world, lv);
  for (const p of lv.plats) drawPlat(c, v, p, lv.world, 0);
  for (const k of fake.planks) drawPlank(c, v, k, lv.world);
  for (const [tx, ty] of lv.treats) drawTreat(c, X(v, tx), Y(v, ty), Math.max(0.35, v.u / 40), lv.world);
}

export { X as toX, Y as toY };
export const ground = (lv: LevelDef) => lv;
