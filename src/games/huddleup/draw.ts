import { BH, BW, doorBox, keyAt, needOf, tileAt, type Body, type Game, type Level } from "./engine";

/**
 * Huddle Up's picture: "Clay Sunset" (Shoaib picked option B of the Huddle Up art canvas, 21 Nov 2026). A warm sunset sky
 * over soft hills, terracotta ground with a grass lip, round clay friends with a glossy highlight, cream panels, a
 * wooden door with a gold keyhole. Everything that never changes is drawn once per level and size (`drawStatic`), the rest
 * each frame (`drawLive`).
 */
export const FRIENDS = [
  { c: "#ff6b6b", d: "#c94848" },
  { c: "#5cc8ff", d: "#2f93cc" },
  { c: "#ffb84d", d: "#d98a24" },
  { c: "#7ddc7a", d: "#4fae4c" },
  { c: "#b48cff", d: "#8463d6" },
  { c: "#ff8fd0", d: "#d0609f" },
  { c: "#4fd1c5", d: "#2b9f95" },
  { c: "#ffd84d", d: "#d4ad1f" },
];
const INK = "#4a2230";
const GATE = ["#e2543a", "#4f8fd9"];

export type View = { w: number; h: number; t: number; ox: number; oy: number };

/**
 * The camera: as close as it can get while everyone still playing is on screen (at most 10 rows tall, never further out
 * than the whole level), the ground at the bottom, sliding and zooming smoothly as the group spreads out and huddles up.
 */
export function makeView(w: number, h: number, lv: Level, g: Game | null, prev: View | null): View {
  const fitAll = Math.min(w / lv.w, h / lv.h);
  const close = h / 10;
  const live = g ? g.p.filter((b) => !b.in) : [];
  let minX = 0;
  let maxX = lv.w;
  let minY = lv.h;
  if (live.length) {
    minX = Math.min(...live.map((b) => b.x));
    maxX = Math.max(...live.map((b) => b.x + BW));
    minY = Math.min(...live.map((b) => b.y));
  }
  const spanX = Math.max(16, maxX - minX + 8);
  let want = Math.max(fitAll, Math.min(close, w / spanX));
  if (want * lv.w < w) want = w / lv.w; // never show past the level's sides
  const t = prev && prev.w === w && prev.h === h ? prev.t + (want - prev.t) * 0.06 : want;
  const worldW = lv.w * t;
  const worldH = lv.h * t;
  const mid = ((minX + maxX) / 2) * t;
  const wantX = worldW <= w ? (w - worldW) / 2 : Math.min(0, Math.max(w - worldW, w / 2 - mid));
  // the ground sits on the frame's bottom; the camera lifts only to keep the highest friend in view
  let wantY = h - worldH;
  if (minY * t + wantY < t * 1.6) wantY = t * 1.6 - minY * t;
  wantY = Math.min(Math.max(wantY, h - worldH), Math.max(0, h - worldH));
  const ox = prev && prev.w === w && prev.h === h ? prev.ox + (wantX - prev.ox) * 0.12 : wantX;
  const oy = prev && prev.w === w && prev.h === h ? prev.oy + (wantY - prev.oy) * 0.12 : wantY;
  return { w, h, t, ox, oy };
}

function rand(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** The sunset sky, the sun and two layers of hills. Cached by the page per size. */
export function drawSky(c: CanvasRenderingContext2D, w: number, h: number) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#ffe2b8");
  g.addColorStop(0.55, "#ffb08a");
  g.addColorStop(1, "#ff8a7a");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const sx = w * 0.82;
  const sy = h * 0.2;
  const sr = Math.max(26, Math.min(w, h) * 0.09);
  const halo = c.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 3);
  halo.addColorStop(0, "rgba(255,246,216,0.55)");
  halo.addColorStop(1, "rgba(255,246,216,0)");
  c.fillStyle = halo;
  c.fillRect(sx - sr * 3, sy - sr * 3, sr * 6, sr * 6);
  const sun = c.createRadialGradient(sx - sr * 0.3, sy - sr * 0.3, sr * 0.1, sx, sy, sr);
  sun.addColorStop(0, "#fff6d8");
  sun.addColorStop(1, "#ffd27a");
  c.fillStyle = sun;
  c.beginPath();
  c.arc(sx, sy, sr, 0, Math.PI * 2);
  c.fill();
  // soft clouds
  const r = rand(5);
  c.fillStyle = "rgba(255,255,255,0.55)";
  for (let i = 0; i < 4; i++) {
    const cx0 = r() * w;
    const cy0 = h * (0.08 + r() * 0.2);
    const s = Math.max(16, w * 0.025) * (0.7 + r() * 0.6);
    c.beginPath();
    c.ellipse(cx0, cy0, s * 2.2, s * 0.8, 0, 0, Math.PI * 2);
    c.ellipse(cx0 + s * 0.9, cy0 - s * 0.5, s * 1.2, s * 0.8, 0, 0, Math.PI * 2);
    c.fill();
  }
  const hills = (base: number, amp: number, col: string, seed: number) => {
    const rr = rand(seed);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, h);
    c.lineTo(0, base);
    const n = 6;
    let px = 0;
    let py = base;
    for (let i = 1; i <= n; i++) {
      const x = (w * i) / n;
      const y = base - amp * (0.4 + rr() * 0.6);
      c.quadraticCurveTo((px + x) / 2, py - amp * 0.6, x, y);
      px = x;
      py = y;
    }
    c.lineTo(w, h);
    c.closePath();
    c.fill();
  };
  hills(h * 0.72, h * 0.12, "rgba(232,144,122,0.65)", 3);
  hills(h * 0.8, h * 0.1, "rgba(217,119,106,0.7)", 8);
}

const isGround = (ch: string) => ch === "#" || ch === "1" || ch === "2";

/** Terracotta ground with a grass lip, pebbles, spikes and the plates' stone bases: drawn once per level and size. */
export function drawStatic(c: CanvasRenderingContext2D, lv: Level, t: number) {
  const r = rand(lv.id.length * 97 + 13);
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = tileAt(lv, x, y);
      if (!isGround(ch)) continue;
      const px = x * t;
      const py = y * t;
      const top = !isGround(tileAt(lv, x, y - 1)) && !"!@xy".includes(tileAt(lv, x, y - 1));
      const g = c.createLinearGradient(0, py, 0, py + t);
      g.addColorStop(0, top ? "#e98a5e" : "#d27450");
      g.addColorStop(1, "#b9573a");
      c.fillStyle = g;
      c.fillRect(px, py, t + 0.5, t + 0.5);
      if (r() < 0.35) {
        c.fillStyle = "rgba(122,48,32,0.25)";
        c.beginPath();
        c.ellipse(px + t * (0.25 + r() * 0.5), py + t * (0.45 + r() * 0.35), t * 0.12, t * 0.07, 0, 0, Math.PI * 2);
        c.fill();
      }
      if (top && ch === "#") {
        const gg = c.createLinearGradient(0, py - t * 0.12, 0, py + t * 0.3);
        gg.addColorStop(0, "#b6e07a");
        gg.addColorStop(1, "#7cb84a");
        c.fillStyle = gg;
        const lEnd = !isGround(tileAt(lv, x - 1, y)) || isGround(tileAt(lv, x - 1, y - 1));
        const rEnd = !isGround(tileAt(lv, x + 1, y)) || isGround(tileAt(lv, x + 1, y - 1));
        const rad = t * 0.16;
        c.beginPath();
        c.roundRect(px - (lEnd ? t * 0.04 : 0), py - t * 0.1, t + (lEnd ? t * 0.04 : 0) + (rEnd ? t * 0.04 : 0.5), t * 0.32, [lEnd ? rad : 0, rEnd ? rad : 0, rEnd ? rad : 0, lEnd ? rad : 0]);
        c.fill();
        c.fillStyle = "rgba(255,255,255,0.25)";
        c.fillRect(px, py - t * 0.06, t + 0.5, t * 0.05);
      }
      if (ch === "1" || ch === "2") {
        // the plate's stone base; the plate itself is drawn live (it sinks when pressed)
        c.fillStyle = "#8a4a3a";
        c.beginPath();
        c.roundRect(px + t * 0.04, py - t * 0.06, t * 0.92, t * 0.26, t * 0.08);
        c.fill();
      }
    }
  // spikes: rows of clay cones
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      if (tileAt(lv, x, y) !== "^") continue;
      const px = x * t;
      const py = (y + 1) * t;
      for (let i = 0; i < 3; i++) {
        const sx = px + t * (0.17 + i * 0.33);
        const g = c.createLinearGradient(sx - t * 0.16, 0, sx + t * 0.16, 0);
        g.addColorStop(0, "#fff4e6");
        g.addColorStop(1, "#d9b8a0");
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(sx - t * 0.16, py);
        c.lineTo(sx, py - t * 0.55);
        c.lineTo(sx + t * 0.16, py);
        c.closePath();
        c.fill();
      }
    }
  // the door's frame (the door itself opens live)
  const d = doorBox(lv);
  c.fillStyle = "#8a3f2c";
  arch(c, d.x * t - t * 0.12, d.y * t - t * 0.12, d.w * t + t * 0.24, d.h * t + t * 0.12);
  c.fill();
}

function arch(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  c.beginPath();
  c.moveTo(x, y + h);
  c.lineTo(x, y + w / 2);
  c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  c.lineTo(x + w, y + h);
  c.closePath();
}

/** One clay friend; (x, y) is the middle of its feet in pixels, `s` the tile size. */
export function friend(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  col: { c: string; d: string },
  o: { face?: 1 | -1; squash?: number; mood?: "happy" | "push" | "wow" | "ouch"; blink?: boolean; alpha?: number; air?: boolean } = {},
) {
  const face = o.face ?? 1;
  const sq = o.squash ?? 1;
  const w = BW * s * 1.04 * (2 - sq) ** 0.5;
  const h = BH * s * 1.02 * sq;
  c.save();
  if (o.alpha !== undefined) c.globalAlpha = o.alpha;
  if (!o.air) {
    c.fillStyle = "rgba(90,40,40,0.22)";
    c.beginPath();
    c.ellipse(x, y + s * 0.02, w * 0.55, s * 0.08, 0, 0, Math.PI * 2);
    c.fill();
  }
  const g = c.createRadialGradient(x - w * 0.2, y - h * 0.75, w * 0.05, x, y - h * 0.45, w * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0.65)");
  g.addColorStop(0.3, col.c);
  g.addColorStop(1, col.d);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x - w / 2, y);
  c.bezierCurveTo(x - w / 2 - w * 0.06, y - h * 0.7, x - w * 0.3, y - h, x, y - h);
  c.bezierCurveTo(x + w * 0.3, y - h, x + w / 2 + w * 0.06, y - h * 0.7, x + w / 2, y);
  c.closePath();
  c.fill();
  // gloss
  c.fillStyle = "rgba(255,255,255,0.7)";
  c.beginPath();
  c.ellipse(x - w * 0.2 * face, y - h * 0.78, w * 0.11, w * 0.07, -0.5 * face, 0, Math.PI * 2);
  c.fill();
  // face
  const ex = x + w * 0.08 * face;
  const ey = y - h * 0.55;
  const eo = w * 0.15;
  c.fillStyle = INK;
  const mood = o.mood ?? "happy";
  if (mood === "ouch") {
    c.strokeStyle = INK;
    c.lineWidth = Math.max(1.2, s * 0.05);
    c.lineCap = "round";
    for (const dx of [-eo, eo]) {
      c.beginPath();
      c.moveTo(ex + dx - s * 0.05, ey - s * 0.05);
      c.lineTo(ex + dx + s * 0.05, ey + s * 0.05);
      c.moveTo(ex + dx + s * 0.05, ey - s * 0.05);
      c.lineTo(ex + dx - s * 0.05, ey + s * 0.05);
      c.stroke();
    }
  } else {
    for (const dx of [-eo, eo]) {
      c.beginPath();
      if (o.blink) c.ellipse(ex + dx, ey, s * 0.055, s * 0.015, 0, 0, Math.PI * 2);
      else c.ellipse(ex + dx, ey, s * 0.05, s * 0.07, 0, 0, Math.PI * 2);
      c.fill();
    }
    if (!o.blink) {
      c.fillStyle = "#fff";
      for (const dx of [-eo, eo]) {
        c.beginPath();
        c.arc(ex + dx - s * 0.015, ey - s * 0.025, s * 0.018, 0, Math.PI * 2);
        c.fill();
      }
    }
  }
  // cheeks
  c.fillStyle = "rgba(255,143,176,0.55)";
  for (const dx of [-eo * 1.9, eo * 1.9]) {
    c.beginPath();
    c.ellipse(ex + dx, ey + s * 0.1, s * 0.06, s * 0.035, 0, 0, Math.PI * 2);
    c.fill();
  }
  // mouth
  c.strokeStyle = INK;
  c.fillStyle = INK;
  c.lineWidth = Math.max(1.2, s * 0.045);
  c.lineCap = "round";
  c.beginPath();
  if (mood === "push") {
    c.moveTo(ex - s * 0.06, ey + s * 0.14);
    c.lineTo(ex + s * 0.06, ey + s * 0.14);
    c.stroke();
  } else if (mood === "wow" || mood === "ouch") {
    c.ellipse(ex, ey + s * 0.15, s * 0.04, s * 0.055, 0, 0, Math.PI * 2);
    c.fill();
  } else {
    c.arc(ex, ey + s * 0.08, s * 0.07, 0.15 * Math.PI, 0.85 * Math.PI);
    c.stroke();
  }
  c.restore();
}

function keyShape(c: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  const g = c.createLinearGradient(-s * 0.3, -s * 0.3, s * 0.3, s * 0.3);
  g.addColorStop(0, "#ffe9a0");
  g.addColorStop(1, "#e8a92a");
  c.strokeStyle = g;
  c.fillStyle = g;
  c.lineWidth = s * 0.12;
  c.beginPath();
  c.arc(-s * 0.16, 0, s * 0.15, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.roundRect(-s * 0.02, -s * 0.05, s * 0.42, s * 0.1, s * 0.04);
  c.fill();
  c.fillRect(s * 0.26, s * 0.03, s * 0.06, s * 0.1);
  c.fillRect(s * 0.34, s * 0.03, s * 0.05, s * 0.07);
  c.fillStyle = "rgba(255,255,255,0.8)";
  c.beginPath();
  c.arc(-s * 0.22, -s * 0.07, s * 0.035, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

/** Everything that moves or changes: plates, gates, bridges, the door, crates, the key, the friends and their name tags. */
export function drawLive(c: CanvasRenderingContext2D, g: Game, v: View, now: number, o: { me?: number; names?: (string | null)[]; ouch?: number[] } = {}) {
  const t = v.t;
  const lv = g.lv;
  c.save();
  c.translate(v.ox, v.oy);
  for (let y = 0; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = lv.rows[y][x];
      const px = x * t;
      const py = y * t;
      if (ch === "1" || ch === "2") {
        const i = ch === "1" ? 0 : 1;
        const down = g.pressed[i];
        c.fillStyle = GATE[i];
        c.beginPath();
        c.roundRect(px + t * 0.12, py - t * (down ? 0.04 : 0.14), t * 0.76, t * (down ? 0.1 : 0.18), t * 0.06);
        c.fill();
        c.fillStyle = "rgba(255,255,255,0.4)";
        c.fillRect(px + t * 0.2, py - t * (down ? 0.03 : 0.12), t * 0.6, t * 0.03);
      } else if (ch === "!" || ch === "@") {
        const i = ch === "!" ? 0 : 1;
        if (g.pressed[i]) {
          // open: the bars slide up into the frame, leaving stubs
          c.fillStyle = GATE[i];
          c.globalAlpha = 0.35;
          c.fillRect(px + t * 0.1, py, t * 0.8, t * 0.08);
          c.globalAlpha = 1;
        } else {
          c.fillStyle = "#6a3326";
          c.fillRect(px + t * 0.06, py, t * 0.88, t + 0.5);
          c.fillStyle = GATE[i];
          for (let k = 0; k < 3; k++) {
            c.beginPath();
            c.roundRect(px + t * (0.14 + k * 0.27), py + t * 0.04, t * 0.17, t * 0.92, t * 0.06);
            c.fill();
          }
        }
      } else if (ch === "x" || ch === "y") {
        const i = ch === "x" ? 0 : 1;
        const on = g.pressed[i];
        c.globalAlpha = on ? 1 : 0.3;
        c.fillStyle = on ? "#f2c27a" : GATE[i];
        c.beginPath();
        c.roundRect(px + t * 0.02, py + t * 0.02, t * 0.96, t * (on ? 0.3 : 0.14), t * 0.08);
        c.fill();
        if (on) {
          c.fillStyle = GATE[i];
          c.fillRect(px + t * 0.02, py + t * 0.26, t * 0.96, t * 0.06);
        } else {
          c.setLineDash([t * 0.12, t * 0.1]);
          c.strokeStyle = GATE[i];
          c.lineWidth = Math.max(1, t * 0.04);
          c.strokeRect(px + t * 0.04, py + t * 0.04, t * 0.92, t * 0.1);
          c.setLineDash([]);
        }
        c.globalAlpha = 1;
      }
    }
  // the door
  const d = doorBox(lv);
  const dx = d.x * t;
  const dy = d.y * t;
  if (g.open) {
    const inner = c.createLinearGradient(0, dy, 0, dy + d.h * t);
    inner.addColorStop(0, "#5a2a3a");
    inner.addColorStop(1, "#3a1a24");
    c.fillStyle = inner;
    arch(c, dx, dy, d.w * t, d.h * t);
    c.fill();
    const glow = c.createRadialGradient(dx + d.w * t * 0.5, dy + d.h * t * 0.65, 0, dx + d.w * t * 0.5, dy + d.h * t * 0.6, d.w * t * 0.8);
    glow.addColorStop(0, "rgba(255,210,122,0.75)");
    glow.addColorStop(1, "rgba(255,210,122,0)");
    c.fillStyle = glow;
    arch(c, dx, dy, d.w * t, d.h * t);
    c.fill();
    // the door swung open against the frame
    c.fillStyle = "#c06a42";
    c.beginPath();
    c.moveTo(dx, dy + d.w * t * 0.5);
    c.lineTo(dx - t * 0.35, dy + d.w * t * 0.5 + t * 0.15);
    c.lineTo(dx - t * 0.35, dy + d.h * t);
    c.lineTo(dx, dy + d.h * t);
    c.closePath();
    c.fill();
  } else {
    const wood = c.createLinearGradient(dx, 0, dx + d.w * t, 0);
    wood.addColorStop(0, "#d98a5a");
    wood.addColorStop(1, "#b9673f");
    c.fillStyle = wood;
    arch(c, dx, dy, d.w * t, d.h * t);
    c.fill();
    c.strokeStyle = "rgba(122,58,36,0.5)";
    c.lineWidth = Math.max(1, t * 0.04);
    for (let k = 1; k < 4; k++) {
      c.beginPath();
      c.moveTo(dx + (d.w * t * k) / 4, dy + t * 0.2);
      c.lineTo(dx + (d.w * t * k) / 4, dy + d.h * t);
      c.stroke();
    }
    // the gold lock
    const lx = dx + d.w * t * 0.5;
    const ly = dy + d.h * t * 0.58;
    c.fillStyle = "#ffcc4a";
    c.beginPath();
    c.arc(lx, ly, t * 0.22, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#5a2a3a";
    c.beginPath();
    c.arc(lx, ly - t * 0.04, t * 0.07, 0, Math.PI * 2);
    c.fill();
    c.fillRect(lx - t * 0.03, ly - t * 0.02, t * 0.06, t * 0.12);
  }
  // crates
  g.crates.forEach((cr) => {
    const px = cr.x * t;
    const py = cr.y * t;
    const w = cr.w * t;
    const h = cr.h * t;
    c.fillStyle = "rgba(122,58,42,0.25)";
    c.beginPath();
    c.roundRect(px + t * 0.06, py + t * 0.1, w, h, t * 0.22);
    c.fill();
    const wood = c.createLinearGradient(0, py, 0, py + h);
    wood.addColorStop(0, "#f7d08f");
    wood.addColorStop(1, "#e0a85e");
    c.fillStyle = wood;
    c.beginPath();
    c.roundRect(px, py, w, h, t * 0.22);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.35)";
    c.beginPath();
    c.roundRect(px + t * 0.12, py + t * 0.1, w - t * 0.24, t * 0.14, t * 0.07);
    c.fill();
    c.strokeStyle = "rgba(160,96,48,0.55)";
    c.lineWidth = Math.max(1.5, t * 0.07);
    c.beginPath();
    c.moveTo(px + t * 0.2, py + t * 0.2);
    c.lineTo(px + w - t * 0.2, py + h - t * 0.2);
    c.moveTo(px + w - t * 0.2, py + t * 0.2);
    c.lineTo(px + t * 0.2, py + h - t * 0.2);
    c.stroke();
    const need = needOf(g, cr.need);
    if (need > 1) {
      // how many are pushing / how many it needs
      const r = Math.min(w, h) * 0.3;
      const bx = px + w / 2;
      const by = py + h / 2;
      c.fillStyle = cr.moving ? "#5aa83a" : INK;
      c.beginPath();
      c.roundRect(bx - r * 1.25, by - r * 0.75, r * 2.5, r * 1.5, r * 0.75);
      c.fill();
      c.fillStyle = "#fff4e6";
      c.font = `700 ${Math.round(r * 0.95)}px Fredoka, system-ui, sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(`${Math.min(cr.pushers, need)}/${need}`, bx, by + r * 0.05);
    }
  });
  // the key: waiting (bobbing, with a glow) or carried over someone's head
  const kp = keyAt(g);
  if (kp) {
    const bob = g.holder === -1 ? Math.sin(now / 300) * t * 0.08 : 0;
    if (g.holder === -1) {
      const gl = c.createRadialGradient(kp[0] * t, kp[1] * t, 0, kp[0] * t, kp[1] * t, t * 0.9);
      gl.addColorStop(0, "rgba(255,236,150,0.55)");
      gl.addColorStop(1, "rgba(255,236,150,0)");
      c.fillStyle = gl;
      c.fillRect(kp[0] * t - t, kp[1] * t - t, t * 2, t * 2);
    }
    keyShape(c, kp[0] * t, kp[1] * t + bob, t * 0.9, -0.3);
  }
  // the friends (bottom ones first, so whoever stands on someone is drawn over them)
  const order = g.p.map((_, k) => k).filter((k) => !g.p[k].in).sort((a, b) => g.p[b].y - g.p[a].y);
  for (const k of order) {
    const b = g.p[k];
    const col = FRIENDS[k % FRIENDS.length];
    const sq = b.ground ? (b.push ? 0.94 : 1) : b.vy < 0 ? 1.08 : 0.97;
    const blink = Math.floor(now / 120 + k * 7) % 31 === 0;
    const hurt = (o.ouch?.[k] ?? 0) > now;
    friend(c, (b.x + BW / 2) * t, (b.y + BH) * t, t, col, { face: b.face, squash: sq, mood: hurt ? "ouch" : b.push ? "push" : !b.ground && b.vy < -4 ? "wow" : "happy", blink, air: !b.ground });
  }
  // name tags over everyone (yours in gold)
  c.font = `700 ${Math.round(Math.max(10, t * 0.36))}px Fredoka, system-ui, sans-serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  for (const k of order) {
    const b = g.p[k];
    const name = o.names?.[k];
    if (!name) continue;
    const x = (b.x + BW / 2) * t;
    const y = (b.y - (g.holder === k ? 0.95 : 0.35)) * t;
    const tw = c.measureText(name).width + t * 0.4;
    c.fillStyle = k === o.me ? "#4a2230" : "rgba(255,244,230,0.92)";
    c.beginPath();
    c.roundRect(x - tw / 2, y - t * 0.24, tw, t * 0.48, t * 0.24);
    c.fill();
    c.fillStyle = k === o.me ? "#ffd27a" : INK;
    c.fillText(name, x, y + t * 0.02);
  }
  c.restore();
}

/** A small picture of a level for the level list. */
export function drawThumb(c: CanvasRenderingContext2D, lv: Level, w: number, h: number) {
  // only the part of the level that has something in it (levels keep a lot of sky)
  let top = lv.h;
  for (let y = 0; y < lv.h && top === lv.h; y++) if ([...lv.rows[y]].some((ch) => ch !== ".")) top = y;
  top = Math.max(0, top - 2);
  const rows = lv.h - top;
  const t = Math.min(w / lv.w, h / rows);
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#ffd9b0");
  g.addColorStop(1, "#ff9a84");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate((w - lv.w * t) / 2, h - rows * t - top * t);
  for (let y = top; y < lv.h; y++)
    for (let x = 0; x < lv.w; x++) {
      const ch = tileAt(lv, x, y);
      const col = ch === "#" ? (isGround(tileAt(lv, x, y - 1)) ? "#c96a48" : "#7cb84a") : ch === "1" || ch === "!" || ch === "x" ? GATE[0] : ch === "2" || ch === "@" || ch === "y" ? GATE[1] : ch === "^" ? "#fff4e6" : ch === "K" ? "#ffcc4a" : null;
      if (!col) continue;
      c.fillStyle = col;
      c.globalAlpha = ch === "x" || ch === "y" ? 0.5 : 1;
      c.fillRect(x * t, y * t, t + 0.3, t + 0.3);
      c.globalAlpha = 1;
    }
  const d = doorBox(lv);
  c.fillStyle = "#b9673f";
  c.fillRect(d.x * t, d.y * t, d.w * t, d.h * t);
  for (const cr of lv.crates) {
    c.fillStyle = "#f2c27a";
    c.fillRect(cr.x * t, cr.y * t, cr.w * t, cr.h * t);
  }
  const [sx, sy] = lv.spawn;
  FRIENDS.slice(0, 4).forEach((f, i) => {
    c.fillStyle = f.c;
    c.beginPath();
    c.arc((sx + 0.5 + i * 0.95) * t, (sy + 0.6) * t, t * 0.42, 0, Math.PI * 2);
    c.fill();
  });
  c.restore();
}

export type { Body };
