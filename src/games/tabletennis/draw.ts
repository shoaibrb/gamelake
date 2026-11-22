/**
 * The Neon Club look for table tennis (Nov 2026): a dark purple club with sweeping lasers, a crowd waving
 * glow sticks, a glossy floor, and a neon-edged table seen from behind your paddle. Drawn on a canvas in
 * screen units (VW × VH); `proj` turns table centimetres (x across, y up, z along) into the screen.
 */
import { HIT_BACK, NET_H, TL, TW } from "./engine";

/** Screen width in view units: 500–560 on phones, wider on a big screen (the camera stays in the middle). */
export let VW = 560;
// tall phones zoom in a little (down to 500) so the arena fills the screen; the table's near edge (±76 cm) still fits
export const VW_MIN = 500;
export const VW_MAX = 900;
export function setVW(w: number) {
  VW = Math.max(VW_MIN, Math.min(VW_MAX, Math.round(w)));
}
export const VH = 604;
// camera: behind and above your end of the table
const CAM_Z = -240;
const CAM_H = 180;
const F = 560;
const HY = 40;

export const CYAN = "#3EE6FF";
export const PINK = "#FF3EC8";
export const VIOLET = "#B06BFF";
export const LIME = "#C8F53B";

/** Table cm → screen: [x, y, scale]. */
export function proj(x: number, y: number, z: number): [number, number, number] {
  const d = Math.max(20, z - CAM_Z);
  const k = F / d;
  return [VW / 2 + x * k, HY + (CAM_H - y) * k, k];
}

/** Screen point → table point (x, z) at height y (where your paddle is held). */
export function unproj(sx: number, sy: number, y = 24): { x: number; z: number } {
  const d = (F * (CAM_H - y)) / Math.max(1, sy - HY);
  return { x: ((sx - VW / 2) * d) / F, z: d + CAM_Z };
}

function poly(c: CanvasRenderingContext2D, pts: [number, number, number][]) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
}

/** The room: back wall, light bar and the glossy floor (drawn once per size). */
export function makeRoom(pw: number, ph: number, scale: number): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const c = cv.getContext("2d")!;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  const bg = c.createRadialGradient(VW / 2, 150, 40, VW / 2, 210, 520);
  bg.addColorStop(0, "#2A0E5A");
  bg.addColorStop(0.55, "#14062F");
  bg.addColorStop(1, "#06021A");
  c.fillStyle = bg;
  c.fillRect(0, 0, VW, VH);
  // the light bar along the back wall
  const bar = 64;
  c.fillStyle = "rgba(255,62,200,0.35)";
  c.fillRect(0, bar - 5, VW, 14);
  c.fillStyle = PINK;
  c.fillRect(0, bar, VW, 4);
  // floor
  const fl = proj(0, -76, TL + 120)[1];
  const floor = c.createLinearGradient(0, fl, 0, VH);
  floor.addColorStop(0, "#0E0428");
  floor.addColorStop(1, "#07021A");
  c.fillStyle = floor;
  c.fillRect(0, fl, VW, VH - fl);
  c.strokeStyle = "rgba(176,107,255,0.1)";
  c.lineWidth = 0.8;
  for (let i = 0; i < 9; i++) {
    const y = fl + i * i * 6;
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(VW, y);
    c.stroke();
  }
  // the table's glow reflected on the glossy floor
  const r0 = proj(-TW / 2, -76, 0);
  const r1 = proj(TW / 2, -76, 0);
  const refl = c.createLinearGradient(0, r0[1], 0, r0[1] + 70);
  refl.addColorStop(0, "rgba(62,230,255,0.16)");
  refl.addColorStop(1, "rgba(62,230,255,0)");
  c.fillStyle = refl;
  c.fillRect(r0[0] - 10, r0[1], r1[0] - r0[0] + 20, 70);
  return cv;
}

/** The table (legs, top, neon edges), drawn once per size on its own layer. */
export function makeTable(pw: number, ph: number, scale: number): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const c = cv.getContext("2d")!;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  // legs
  for (const [x, z] of [
    [-TW / 2 + 12, 14],
    [TW / 2 - 12, 14],
    [-TW / 2 + 12, TL - 14],
    [TW / 2 - 12, TL - 14],
  ]) {
    const a = proj(x, 0, z);
    const b = proj(x, -76, z);
    c.strokeStyle = "#0A0A18";
    c.lineWidth = 5 * a[2];
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(b[0], b[1]);
    c.stroke();
    c.strokeStyle = "rgba(62,230,255,0.45)";
    c.lineWidth = 1.2 * a[2];
    c.stroke();
  }
  // the table: front edge, top (a soft violet gradient), neon edges, centre line
  const nl = proj(-TW / 2, 0, 0);
  const nr = proj(TW / 2, 0, 0);
  const fr = proj(TW / 2, 0, TL);
  const fL = proj(-TW / 2, 0, TL);
  c.fillStyle = "#07071A";
  c.fillRect(nl[0], nl[1], nr[0] - nl[0], 9);
  const top = c.createLinearGradient(0, fL[1], 0, nl[1]);
  top.addColorStop(0, "#2A0E64");
  top.addColorStop(1, "#1A0B44");
  c.fillStyle = top;
  poly(c, [nl, nr, fr, fL]);
  c.fill();
  // a faint sparkle pattern on the top
  c.fillStyle = "rgba(62,230,255,0.25)";
  for (let i = 0; i < 40; i++) {
    const p = proj(((i * 37.3) % TW) - TW / 2, 0, (i * 71.7) % TL);
    c.fillRect(p[0], p[1], 1.2, 1.2);
  }
  c.save();
  c.shadowColor = CYAN;
  c.shadowBlur = 14;
  c.strokeStyle = CYAN;
  c.lineWidth = 3;
  poly(c, [nl, nr, fr, fL]);
  c.stroke();
  c.restore();
  c.strokeStyle = "rgba(255,255,255,0.8)";
  c.lineWidth = 1;
  poly(c, [nl, nr, fr, fL]);
  c.stroke();
  const m0 = proj(0, 0, 0);
  const m1 = proj(0, 0, TL);
  c.save();
  c.shadowColor = PINK;
  c.shadowBlur = 8;
  c.strokeStyle = PINK;
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(m0[0], m0[1]);
  c.lineTo(m1[0], m1[1]);
  c.stroke();
  c.restore();
  return cv;
}

/** Lasers sweeping from the ceiling (they move with the music's pace). */
export function drawLasers(c: CanvasRenderingContext2D, now: number, reduced: boolean, intensity: number) {
  const t = reduced ? 0 : now / 1000;
  const beams: [string, number, number, number][] = [
    [PINK, 40, 0.5, 0],
    [CYAN, VW - 40, 0.42, 1.3],
    [PINK, VW / 2, 0.6, 2.1],
    [VIOLET, VW * 0.3, 0.37, 3.3],
    [CYAN, VW * 0.7, 0.55, 4.2],
    [LIME, VW * 0.88, 0.47, 5.1],
    [VIOLET, VW * 0.12, 0.52, 0.7],
  ];
  c.save();
  c.globalCompositeOperation = "lighter";
  for (const [col, x, sp, ph] of beams) {
    const a = Math.sin(t * sp + ph) * 0.55;
    const ex = x + Math.sin(a) * 520;
    const ey = Math.cos(a) * 520;
    c.globalAlpha = 0.08 + intensity * 0.06;
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x - 2, 48);
    c.lineTo(x + 2, 48);
    c.lineTo(ex + 34, ey);
    c.lineTo(ex - 34, ey);
    c.closePath();
    c.fill();
    c.globalAlpha = 0.35 + intensity * 0.2;
    c.strokeStyle = col;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x, 48);
    c.lineTo(ex, ey);
    c.stroke();
  }
  c.restore();
}

/** The crowd behind the far end: silhouettes waving glow sticks, cheering when a rally gets long. */
export function drawCrowd(c: CanvasRenderingContext2D, now: number, reduced: boolean, cheer: number) {
  const t = reduced ? 0 : now / 1000;
  const base = 174;
  const cols = [PINK, CYAN, LIME];
  for (let i = 0, n = Math.ceil(VW / 16.5); i < n; i++) {
    const x = 4 + i * 16.5;
    const jump = reduced ? 0 : Math.max(0, Math.sin(t * 7 + i * 1.7)) * cheer * 5;
    const y = base + (i % 3) * 5 - jump;
    c.fillStyle = "#0A0322";
    c.beginPath();
    c.arc(x, y, 6.5, 0, 7);
    c.fill();
    c.beginPath();
    c.roundRect(x - 8.5, y + 5, 17, 30, 7);
    c.fill();
    if (i % 3 !== 1) {
      const col = cols[i % 3];
      const sw = Math.sin(t * (2.2 + (i % 4) * 0.4) + i) * (0.5 + cheer * 0.5);
      const hx = x + 6;
      const hy = y + 4;
      const ex = hx + Math.sin(sw) * 14;
      const ey = hy - Math.cos(sw) * 16;
      c.save();
      c.shadowColor = col;
      c.shadowBlur = 8;
      c.strokeStyle = col;
      c.lineWidth = 2.6;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(hx, hy);
      c.lineTo(ex, ey);
      c.stroke();
      c.restore();
    }
  }
  // a dark band under them (the edge of the stand)
  c.fillStyle = "#0A0322";
  c.fillRect(0, base + 30, VW, proj(0, -76, TL + 120)[1] - base - 30);
}

/** Floating glitter in the air. */
export function drawDust(c: CanvasRenderingContext2D, now: number, reduced: boolean) {
  const t = reduced ? 0 : now / 1000;
  for (let i = 0; i < 26; i++) {
    const x = (i * 83 + Math.sin(t * 0.3 + i) * 12) % VW;
    const y = 100 + ((i * 61 + t * (6 + (i % 5))) % 480);
    c.fillStyle = i % 2 ? "rgba(62,230,255,0.45)" : "rgba(255,62,200,0.45)";
    c.fillRect(x, y, 1.4 + (i % 2), 1.4 + (i % 2));
  }
}

/** The net, glowing pink. */
export function drawNet(c: CanvasRenderingContext2D, flash: number) {
  const a = proj(-TW / 2 - 15, 0, TL / 2);
  const b = proj(TW / 2 + 15, 0, TL / 2);
  const a2 = proj(-TW / 2 - 15, NET_H, TL / 2);
  const b2 = proj(TW / 2 + 15, NET_H, TL / 2);
  c.fillStyle = "rgba(255,62,200,0.12)";
  poly(c, [a, b, b2, a2]);
  c.fill();
  c.strokeStyle = "rgba(255,62,200,0.45)";
  c.lineWidth = 0.6;
  c.beginPath();
  for (let i = 0; i <= 30; i++) {
    const u = -TW / 2 - 15 + (i * (TW + 30)) / 30;
    const p = proj(u, 0, TL / 2);
    const q = proj(u, NET_H, TL / 2);
    c.moveTo(p[0], p[1]);
    c.lineTo(q[0], q[1]);
  }
  c.stroke();
  c.save();
  c.shadowColor = PINK;
  c.shadowBlur = 10 + flash * 20;
  c.strokeStyle = flash > 0 ? "#FFFFFF" : "#FFE0F6";
  c.lineWidth = 2 + flash * 2;
  c.beginPath();
  c.moveTo(a2[0], a2[1]);
  c.lineTo(b2[0], b2[1]);
  c.stroke();
  c.restore();
  c.fillStyle = PINK;
  for (const [p, q] of [
    [a, a2],
    [b, b2],
  ])
    c.fillRect(p[0] - 2.5, q[1] - 2, 5, p[1] - q[1] + 4);
}

/** A paddle at table x, held at height y over the hitting line of `side`. */
export function drawPaddle(c: CanvasRenderingContext2D, x: number, side: 0 | 1, reach: number, rim: string, rubber: string, swing: number, tilt: number, zAt?: number) {
  const z = zAt ?? (side === 0 ? -HIT_BACK : TL + HIT_BACK);
  const [px, py, k] = proj(x, 24, z);
  // yours is drawn a little larger than its reach and never smaller than a thumb, so it is always easy to see
  const r = side === 0 ? Math.max(30, reach * k * 1.1) : Math.max(9, reach * k);
  // its shadow on the table or the floor: shows where it is and how far forward
  const onTable = Math.abs(x) <= TW / 2 && z >= 0 && z <= TL;
  const sp = proj(x, onTable ? 0 : -76, z);
  c.fillStyle = side === 0 ? "rgba(62,230,255,0.28)" : "rgba(255,255,255,0.12)";
  c.beginPath();
  c.ellipse(sp[0], sp[1], r * 0.95, r * 0.3, 0, 0, 7);
  c.fill();
  if (side === 0) {
    // a faint line from the paddle down to its shadow
    c.strokeStyle = "rgba(62,230,255,0.35)";
    c.lineWidth = 1.2;
    c.setLineDash([3, 4]);
    c.beginPath();
    c.moveTo(px, py + r * 0.9);
    c.lineTo(sp[0], sp[1]);
    c.stroke();
    c.setLineDash([]);
  }
  c.save();
  c.translate(px, py);
  c.rotate(tilt * 0.35 + (side === 0 ? -0.15 : 0.15));
  c.scale(1 + swing * 0.12, 1 - swing * 0.08);
  if (side === 0) {
    c.globalAlpha = 0.85;
  }
  // glow
  c.shadowColor = rim;
  c.shadowBlur = side === 0 ? 28 : 18;
  c.fillStyle = "#0A0A14";
  c.beginPath();
  c.ellipse(0, 0, r, r * 0.92, 0, 0, 7);
  c.fill();
  c.shadowBlur = 0;
  // handle
  c.fillStyle = "#1A1A2A";
  c.beginPath();
  c.roundRect(-r * 0.22, r * 0.62, r * 0.44, r * 1.15, r * 0.18);
  c.fill();
  c.fillStyle = rim;
  c.fillRect(-r * 0.22, r * 0.62, r * 0.09, r * 1.15);
  // rubber and rim
  c.fillStyle = rubber;
  c.beginPath();
  c.ellipse(0, -r * 0.04, r * 0.93, r * 0.85, 0, 0, 7);
  c.fill();
  c.strokeStyle = rim;
  c.lineWidth = Math.max(2, r * 0.1);
  c.stroke();
  if (side === 0) {
    c.strokeStyle = "rgba(255,255,255,0.85)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.ellipse(0, -r * 0.04, r * 0.8, r * 0.72, 0, 0, 7);
    c.stroke();
  }
  c.fillStyle = "rgba(255,255,255,0.2)";
  c.beginPath();
  c.ellipse(-r * 0.28, -r * 0.36, r * 0.4, r * 0.2, -0.3, 0, 7);
  c.fill();
  c.restore();
}

/** The ball with its glow, a comet trail and its shadow on the table. */
export function drawBall(c: CanvasRenderingContext2D, x: number, y: number, z: number, trail: [number, number][], smash: boolean) {
  const col = smash ? "#FF7A3E" : CYAN;
  // shadow on the table (only over it)
  if (Math.abs(x) <= TW / 2 && z >= 0 && z <= TL) {
    const s = proj(x, 0, z);
    const a = Math.max(0.1, 0.5 - y / 160);
    c.fillStyle = `rgba(62,230,255,${a.toFixed(2)})`;
    c.beginPath();
    c.ellipse(s[0], s[1], 3.6 * s[2] * 2, 1.4 * s[2] * 2, 0, 0, 7);
    c.fill();
  }
  // trail
  c.save();
  c.globalCompositeOperation = "lighter";
  c.lineCap = "round";
  for (let i = 1; i < trail.length; i++) {
    const k = i / trail.length;
    c.strokeStyle = smash ? `rgba(255,122,62,${(k * 0.6).toFixed(3)})` : `rgba(62,230,255,${(k * 0.55).toFixed(3)})`;
    c.lineWidth = 1 + k * (smash ? 7 : 5);
    c.beginPath();
    c.moveTo(trail[i - 1][0], trail[i - 1][1]);
    c.lineTo(trail[i][0], trail[i][1]);
    c.stroke();
  }
  c.restore();
  const [px, py, k] = proj(x, y, z);
  const r = Math.max(2.2, 2 * k * 2.1);
  const g = c.createRadialGradient(px, py, r * 0.3, px, py, r * 4);
  g.addColorStop(0, smash ? "rgba(255,160,90,0.7)" : "rgba(120,240,255,0.6)");
  g.addColorStop(1, "rgba(62,230,255,0)");
  c.fillStyle = g;
  c.beginPath();
  c.arc(px, py, r * 4, 0, 7);
  c.fill();
  c.fillStyle = "#FFFFFF";
  c.beginPath();
  c.arc(px, py, r, 0, 7);
  c.fill();
  void col;
}

/** Screen-space effects. */
export type Fx =
  | { k: "spark"; x: number; y: number; vx: number; vy: number; life: number; max: number; color: string }
  | { k: "ring"; x: number; z: number; life: number; max: number; color: string }
  | { k: "text"; x: number; y: number; life: number; max: number; text: string; color: string; size: number }
  | { k: "flash"; x: number; y: number; life: number; max: number; r: number; color: string };

export function sparkBurst(fx: Fx[], x: number, y: number, color: string, n: number) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 60 + Math.random() * 120;
    fx.push({ k: "spark", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7, life: 0, max: 0.25 + Math.random() * 0.25, color });
  }
}

export function stepFx(c: CanvasRenderingContext2D, fx: Fx[], dt: number): Fx[] {
  const keep: Fx[] = [];
  for (const f of fx) {
    f.life += dt;
    if (f.life >= f.max) continue;
    keep.push(f);
    const t = f.life / f.max;
    c.save();
    if (f.k === "spark") {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      c.globalAlpha = 1 - t;
      c.strokeStyle = f.color;
      c.lineWidth = 2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(f.x, f.y);
      c.lineTo(f.x - f.vx * 0.03, f.y - f.vy * 0.03);
      c.stroke();
    } else if (f.k === "ring") {
      const p = proj(f.x, 0, f.z);
      c.globalAlpha = (1 - t) * 0.9;
      c.strokeStyle = f.color;
      c.lineWidth = 1.6;
      c.beginPath();
      c.ellipse(p[0], p[1], (4 + t * 16) * p[2] * 1.4, (1.6 + t * 6) * p[2] * 1.4, 0, 0, 7);
      c.stroke();
    } else if (f.k === "flash") {
      const g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
      g.addColorStop(0, `rgba(255,255,255,${(0.8 * (1 - t)).toFixed(3)})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(f.x, f.y, f.r, 0, 7);
      c.fill();
    } else {
      c.globalAlpha = Math.min(1, (1 - t) * 2);
      c.textAlign = "center";
      c.textBaseline = "middle";
      const sc = 1 + Math.max(0, 0.2 - f.life) * 2;
      c.translate(f.x, f.y - t * 14);
      c.scale(sc, sc);
      c.font = `900 ${f.size}px var(--font-display, system-ui)`;
      c.lineWidth = 4;
      c.strokeStyle = "rgba(10,4,30,0.85)";
      c.strokeText(f.text, 0, 0);
      c.fillStyle = f.color;
      c.fillText(f.text, 0, 0);
    }
    c.restore();
  }
  return keep;
}

/** "Teach me": a glowing ring where your paddle should be, and where the ball will bounce. */
export function drawCoach(c: CanvasRenderingContext2D, x: number, z: number, landX: number, landZ: number, reach: number, now: number) {
  const pulse = 0.6 + 0.4 * Math.sin(now / 160);
  const [px, py, k] = proj(x, 24, z);
  c.save();
  c.strokeStyle = LIME;
  c.globalAlpha = pulse;
  c.setLineDash([4, 4]);
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(px, py, reach * k, reach * k * 0.92, 0, 0, 7);
  c.stroke();
  c.setLineDash([]);
  const l = proj(landX, 0, landZ);
  c.beginPath();
  c.ellipse(l[0], l[1], 8 * l[2] * 1.4, 3 * l[2] * 1.4, 0, 0, 7);
  c.stroke();
  c.restore();
}
