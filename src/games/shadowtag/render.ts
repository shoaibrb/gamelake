/**
 * Shadow Tag's picture, look B "Chalk Schoolyard" (Shoaib picked it on the canvas "Shadow Tag: looks and screens", 23 Nov
 * 2026). One 2D canvas: asphalt (a seamless tile, art/asphalt.ts) under the camera, the chalk drawings of the yard in world
 * space (stroked with a grainy pattern, so they read as chalk), the fence, then every shadow (players' and the trees' shade) in
 * one pass on a layer of its own so overlapping shadows never darken twice, sun motes, the players seen from above (a cap and a
 * brim the way they run), tree canopies over them, the tag ring filling on whoever is being held, glow flowing out of a drained
 * player, names and pop-ups, and the light of the hour (warm at sunrise and sunset, blue at night) in screen space.
 */
import { drawSay } from "../shared/ioSay";
import { A as FULL_A, inShade, radiusOf, segDist, shadowLen, shadowW, sunAt, TREES, type Sun } from "./engine";
import { paintAsphalt } from "./art/asphalt";

/** The eight shirt colours (start card picker, players, minimap). */
export const LOOKS = ["#ff5d73", "#3d7bff", "#ffcf33", "#8a6cff", "#22c4a0", "#ff8f3d", "#e85fd0", "#5fc8ff"];
const TILE = 700;

/** A player as the picture needs it (offline from the engine, online from the table's snapshots). */
export type VKid = {
  id: number;
  x: number;
  y: number;
  ang: number;
  alive: boolean;
  out: boolean;
  shield: boolean;
  dash: boolean;
  glow: number;
  look: number;
  label: string;
  you: boolean;
  /** Whose shadow holds all of them (−1 none) and how far along (0–1). */
  under: number;
  held: number;
  /** Seconds since tagged, else 0. */
  down: number;
};

type Spark = { x: number; y: number; vx: number; vy: number; t: number; life: number; c: string; r: number };
type Pop = { x: number; y: number; t: number; s: string; c: string };
/** Glow flying from a spot (or a player) to a player. */
type Flyer = { x0: number; y0: number; from: number; to: number; t: number; dur: number };
type Chalk = { kind: "rect" | "circle" | "line" | "arc" | "star" | "text"; c: string; w: number; p: number[]; s?: string };

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

/** A sun mote: a warm star with a soft glow. */
function moteSprite(px: number) {
  const cv = canvas(px, px);
  const c = cv.getContext("2d")!;
  const h = px / 2;
  const g = c.createRadialGradient(h, h, 0, h, h, h);
  g.addColorStop(0, "rgba(255,250,214,0.95)");
  g.addColorStop(0.3, "rgba(255,226,110,0.6)");
  g.addColorStop(1, "rgba(255,210,80,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, px, px);
  c.fillStyle = "#fff6c8";
  c.beginPath();
  const r1 = px * 0.22;
  const r2 = px * 0.08;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? r2 : r1;
    c[i ? "lineTo" : "moveTo"](h + Math.cos(a) * r, h + Math.sin(a) * r);
  }
  c.closePath();
  c.fill();
  return cv;
}

/** mulberry32 */
function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The chalk drawings of the yard (world units): hopscotch, targets, a court, a sun, stars, a snail race track. */
function yardChalk(): Chalk[] {
  const W = "rgba(255,255,255,0.62)";
  const Y = "rgba(255,224,102,0.6)";
  const B = "rgba(120,200,255,0.55)";
  const P = "rgba(255,130,160,0.55)";
  const G = "rgba(160,255,190,0.55)";
  const out: Chalk[] = [];
  // the painted court in the middle
  out.push({ kind: "rect", c: "rgba(255,255,255,0.5)", w: 9, p: [-520, -300, 1040, 600] });
  out.push({ kind: "line", c: "rgba(255,255,255,0.5)", w: 9, p: [0, -300, 0, 300] });
  out.push({ kind: "circle", c: "rgba(255,255,255,0.5)", w: 9, p: [0, 0, 110] });
  // hopscotch
  for (let i = 0; i < 6; i++) {
    const y = -1250 + i * 70;
    if (i === 2 || i === 4) {
      out.push({ kind: "rect", c: W, w: 6, p: [-1300, y, 70, 70] });
      out.push({ kind: "rect", c: W, w: 6, p: [-1230, y, 70, 70] });
    } else out.push({ kind: "rect", c: W, w: 6, p: [-1265, y, 70, 70] });
    out.push({ kind: "text", c: Y, w: 0, p: [-1230 + (i === 2 || i === 4 ? -35 : 0), y + 50], s: String(i + 1) });
  }
  out.push({ kind: "arc", c: W, w: 6, p: [-1230, -1250, 70, Math.PI, Math.PI * 2] });
  // targets
  for (const [x, y] of [[880, -820], [-760, 900]] as const) {
    out.push({ kind: "circle", c: Y, w: 8, p: [x, y, 150] });
    out.push({ kind: "circle", c: B, w: 8, p: [x, y, 95] });
    out.push({ kind: "circle", c: P, w: 26, p: [x, y, 22] });
  }
  // a chalk sun with rays
  out.push({ kind: "circle", c: Y, w: 8, p: [760, 560, 80] });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    out.push({ kind: "line", c: Y, w: 7, p: [760 + Math.cos(a) * 105, 560 + Math.sin(a) * 105, 760 + Math.cos(a) * 150, 560 + Math.sin(a) * 150] });
  }
  // a wavy race track
  out.push({ kind: "line", c: G, w: 8, p: [-1100, 160, -900, 100, -700, 160, -500, 100, -300, 160] });
  out.push({ kind: "line", c: G, w: 8, p: [-1100, 260, -900, 200, -700, 260, -500, 200, -300, 260] });
  // stars here and there
  const r = rng(77);
  for (let i = 0; i < 22; i++) {
    const x = (r() * 2 - 1) * (FULL_A - 160);
    const y = (r() * 2 - 1) * (FULL_A - 160);
    if (Math.abs(x) < 560 && Math.abs(y) < 340) continue;
    out.push({ kind: "star", c: [Y, B, P, G, W][i % 5], w: 6, p: [x, y, 22 + r() * 26] });
  }
  // four-square in a corner
  out.push({ kind: "rect", c: B, w: 7, p: [980, 980, 300, 300] });
  out.push({ kind: "line", c: B, w: 7, p: [1130, 980, 1130, 1280] });
  out.push({ kind: "line", c: B, w: 7, p: [980, 1130, 1280, 1130] });
  return out;
}

export class Renderer {
  c: CanvasRenderingContext2D;
  w = 1;
  h = 1;
  dpr = 1;
  cx = 0;
  cy = 0;
  zoom = 0.8;
  /** Half the side of the arena at this table (a party room without bots plays on a smaller one). */
  A = FULL_A;
  lowQ = false;
  /** Keep the zoom as set (covers and guide shots). */
  fixed = false;
  private tile: HTMLCanvasElement | null = null;
  private tileScale = 0;
  private grain: CanvasPattern | null = null;
  private mote: HTMLCanvasElement;
  private shade: HTMLCanvasElement;
  private shadeC: CanvasRenderingContext2D;
  private sparks: Spark[] = [];
  private pops: Pop[] = [];
  private flyers: Flyer[] = [];
  private chalk = yardChalk();
  private leaves: { x: number; y: number; r: number; a: number; l: number }[][] = [];
  private shake = 0;
  private T = 0;
  private kids: VKid[] = [];
  private drip = 0;

  constructor(private cv: HTMLCanvasElement) {
    const c = cv.getContext("2d", { alpha: false });
    if (!c) throw new Error("no 2d");
    this.c = c;
    this.mote = moteSprite(48);
    this.shade = canvas(4, 4);
    this.shadeC = this.shade.getContext("2d")!;
    // each tree's canopy: clumps of leaves round its middle
    const r = rng(1123);
    for (const [, , tr] of TREES) {
      const clumps: { x: number; y: number; r: number; a: number; l: number }[] = [];
      for (let i = 0; i < 14; i++) {
        const a = r() * Math.PI * 2;
        const d = Math.sqrt(r()) * tr * 0.62;
        clumps.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: tr * (0.3 + r() * 0.22), a: r() * 6.28, l: r() });
      }
      clumps.sort((p, q) => p.y - q.y);
      this.leaves.push(clumps);
    }
    // asphalt-coloured grain, stroked over chalk lines so some of the ground shows through
    const gc = canvas(64, 64);
    const g = gc.getContext("2d")!;
    const im = g.createImageData(64, 64);
    for (let i = 0; i < 64 * 64; i++) {
      const v = r();
      im.data[i * 4] = 84;
      im.data[i * 4 + 1] = 90;
      im.data[i * 4 + 2] = 100;
      im.data[i * 4 + 3] = v < 0.18 ? 0 : v < 0.4 ? 120 : 255;
    }
    g.putImageData(im, 0, 0);
    this.grain = c.createPattern(gc, "repeat");
  }

  resize(w: number, h: number) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.lowQ ? 1 : 2);
    this.cv.width = Math.round(this.w * this.dpr);
    this.cv.height = Math.round(this.h * this.dpr);
    this.shade.width = this.cv.width;
    this.shade.height = this.cv.height;
  }

  /** How much yard to show: about 720 units across the short side (470 on a phone), more as you grow (and your shadow with you). */
  wantZoom(glow: number) {
    const short = Math.min(this.w, this.h);
    const base = short / (short < 600 ? 470 : 720);
    const far = 1 - Math.min(0.32, Math.sqrt(glow) / 60);
    return Math.max(0.3, Math.min(1.2, base * far * (Math.max(this.w, this.h) > 1100 ? 1.1 : 1)));
  }

  /** Glow streaming from one player to another (a tag). */
  stream(from: number, to: number, n: number) {
    for (let i = 0; i < Math.min(18, Math.max(4, n / 4)); i++) this.flyers.push({ x0: 0, y0: 0, from, to, t: -i * 0.03, dur: 0.5 + Math.random() * 0.3 });
  }
  burst(x: number, y: number, col: string, n = 26) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 60 + Math.random() * 220;
      this.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.5 + Math.random() * 0.6, c: col, r: 3 + Math.random() * 4 });
    }
    this.shake = Math.max(this.shake, 0.35);
  }
  /** Dust kicked up by a dash. */
  puff(x: number, y: number, ang: number) {
    for (let i = 0; i < 8; i++) {
      const a = ang + Math.PI + (Math.random() - 0.5) * 1.4;
      const v = 40 + Math.random() * 90;
      this.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.35 + Math.random() * 0.3, c: "#d9dde6", r: 5 + Math.random() * 5 });
    }
  }
  pop(x: number, y: number, s: string, c: string) {
    this.pops.push({ x, y, t: 0, s, c });
    if (this.pops.length > 12) this.pops.shift();
  }
  bump(k: number) {
    this.shake = Math.max(this.shake, k);
  }

  private bakeTile(scale: number) {
    const px = Math.round(TILE * scale);
    const t = canvas(px, px);
    paintAsphalt(t.getContext("2d")!, px, px, 20261123, scale);
    this.tile = t;
    this.tileScale = scale;
  }

  /** World to screen. */
  sx(x: number) {
    return (x - this.cx) * this.zoom + this.w / 2;
  }
  sy(y: number) {
    return (y - this.cy) * this.zoom + this.h / 2;
  }

  draw(kids: VKid[], mx: Float64Array, my: Float64Array, o: { T: number; dt: number; t: number; follow: VKid | null; play: boolean; glow: number; say?: (id: number) => string | undefined }) {
    const c = this.c;
    const { dt } = o;
    this.T = o.T;
    this.kids = kids;
    const dpr = this.dpr;
    const sun = sunAt(o.t);
    // camera
    const f = o.follow;
    if (f) {
      const kk = 1 - Math.exp(-dt * 6);
      this.cx += (f.x - this.cx) * kk;
      this.cy += (f.y - this.cy) * kk;
    }
    if (!this.fixed) this.zoom += (this.wantZoom(o.glow) - this.zoom) * (1 - Math.exp(-dt * 1.6));
    const z = this.zoom;
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const shk = this.shake * 10;
    const ox = shk ? (Math.random() - 0.5) * shk : 0;
    const oy = shk ? (Math.random() - 0.5) * shk : 0;
    const vw = this.w / z / 2 + 200;
    const vh = this.h / z / 2 + 200;
    const seen = (x: number, y: number, m: number) => Math.abs(x - this.cx) < vw + m && Math.abs(y - this.cy) < vh + m;

    // --- the ground: asphalt tile, then the grass and fence beyond the yard
    const want = Math.min(1.3, z * dpr) * (this.lowQ ? 0.7 : 1);
    if (!this.tile || want > this.tileScale * 1.35 || want < this.tileScale * 0.45) this.bakeTile(Math.max(0.25, Math.min(1.3, want)));
    const tile = this.tile!;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = "#4e545e";
    c.fillRect(0, 0, this.w, this.h);
    c.setTransform(dpr * z, 0, 0, dpr * z, (this.w / 2 - this.cx * z + ox) * dpr, (this.h / 2 - this.cy * z + oy) * dpr);
    {
      const x0 = Math.floor((this.cx - vw) / TILE) * TILE;
      const y0 = Math.floor((this.cy - vh) / TILE) * TILE;
      for (let ty = y0; ty < this.cy + vh; ty += TILE) for (let tx = x0; tx < this.cx + vw; tx += TILE) c.drawImage(tile, tx, ty, TILE + 0.5, TILE + 0.5);
    }
    // chalk
    c.lineCap = "round";
    c.lineJoin = "round";
    for (const ch of this.chalk) this.drawChalk(ch, seen);
    // outside the fence: a grass verge
    c.fillStyle = "#5f8f4a";
    const far = 3000;
    c.fillRect(-this.A - far, -this.A - far, far * 2 + this.A * 2, far);
    c.fillRect(-this.A - far, this.A, far * 2 + this.A * 2, far);
    c.fillRect(-this.A - far, -this.A, far, this.A * 2);
    c.fillRect(this.A, -this.A, far, this.A * 2);
    // a kerb, then the chain-link fence with posts
    c.strokeStyle = "#b9bcc4";
    c.lineWidth = 16;
    c.strokeRect(-this.A - 8, -this.A - 8, this.A * 2 + 16, this.A * 2 + 16);
    c.strokeStyle = "rgba(220,226,236,0.55)";
    c.lineWidth = 3;
    c.setLineDash([10, 8]);
    c.strokeRect(-this.A - 26, -this.A - 26, this.A * 2 + 52, this.A * 2 + 52);
    c.setLineDash([]);
    c.fillStyle = "#e4e7ee";
    for (let p = -this.A; p <= this.A; p += 150)
      for (const [px, py] of [[p, -this.A - 26], [p, this.A + 26], [-this.A - 26, p], [this.A + 26, p]] as const)
        if (seen(px, py, 20)) {
          c.beginPath();
          c.arc(px, py, 9, 0, Math.PI * 2);
          c.fill();
        }

    // --- shadows: trees' shade and every player's, on a layer of their own
    const sc = this.shadeC;
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.clearRect(0, 0, this.shade.width, this.shade.height);
    sc.setTransform(dpr * z, 0, 0, dpr * z, (this.w / 2 - this.cx * z + ox) * dpr, (this.h / 2 - this.cy * z + oy) * dpr);
    sc.fillStyle = "#000";
    if (!sun.night) {
      for (const [tx, ty, tr] of TREES) {
        const off = tr * Math.min(1.2, sun.k * 0.3);
        const cx = tx + sun.dx * off;
        const cy = ty + sun.dy * off;
        if (!seen(cx, cy, tr * 2)) continue;
        sc.beginPath();
        sc.arc(cx, cy, tr * 1.08, 0, Math.PI * 2);
        sc.fill();
      }
      for (const k of kids) {
        if (!k.alive && k.down > 0.4) continue;
        const r = radiusOf(k.glow);
        const L = shadowLen(r, sun.k);
        if (!seen(k.x, k.y, L + r)) continue;
        capsule(sc, k.x, k.y, sun.dx, sun.dy, L, shadowW(r));
        sc.fill();
      }
    }
    // the light of the hour sets how dark shadows look: deepest at noon, softer at the ends of the day
    const shAlpha = sun.night ? 0 : 0.42 + 0.16 * Math.sin(sun.p * Math.PI);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = shAlpha;
    c.globalCompositeOperation = "multiply";
    c.drawImage(this.shade, 0, 0);
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.setTransform(dpr * z, 0, 0, dpr * z, (this.w / 2 - this.cx * z + ox) * dpr, (this.h / 2 - this.cy * z + oy) * dpr);
    // your own shadow gets a dashed chalk outline, so you always know which one is yours
    const meK = kids.find((k) => k.you && k.alive);
    if (meK && !sun.night) {
      const r = radiusOf(meK.glow);
      capsule(c, meK.x, meK.y, sun.dx, sun.dy, shadowLen(r, sun.k), shadowW(r));
      c.strokeStyle = "rgba(255,255,255,0.8)";
      c.lineWidth = 3 / z;
      c.setLineDash([10 / z, 8 / z]);
      c.lineDashOffset = -this.T * 30;
      c.stroke();
      c.setLineDash([]);
    }

    // --- motes
    const tw = this.T * 3;
    for (let k = 0; k < mx.length; k++) {
      const x = mx[k];
      if (Number.isNaN(x)) continue;
      const y = my[k];
      if (!seen(x, y, 40)) continue;
      const s = 44 + Math.sin(tw + k * 1.7) * 6;
      c.drawImage(this.mote, x - s / 2, y - s / 2, s, s);
    }

    // --- glow flowing out of drained players (to the one whose shadow lies on them), sparks of a tag
    this.drip += dt;
    if (!sun.night && this.drip > 0.09) {
      this.drip = 0;
      for (const v of kids) {
        if (!v.alive || v.shield || v.glow <= 0 || !seen(v.x, v.y, 60)) continue;
        if (inShade(v.x, v.y, sun)) continue;
        for (const cK of kids) {
          if (cK === v || !cK.alive) continue;
          const r = radiusOf(cK.glow);
          if (segDist(v.x, v.y, cK.x, cK.y, sun.dx, sun.dy, shadowLen(r, sun.k)) > shadowW(r)) continue;
          this.flyers.push({ x0: v.x + (Math.random() - 0.5) * 20, y0: v.y + (Math.random() - 0.5) * 20, from: -1, to: cK.id, t: 0, dur: 0.45 });
          break;
        }
      }
    }

    // --- players
    for (const k of kids) {
      if (k.out) continue;
      if (!seen(k.x, k.y, 80)) continue;
      this.drawKid(k, z);
    }

    // --- tree canopies over everyone
    TREES.forEach(([tx, ty, tr], i) => {
      if (!seen(tx, ty, tr * 1.4)) return;
      this.drawTree(tx, ty, tr, this.leaves[i], sun);
    });
    // your own player shows through a canopy as a chalk ring
    if (meK) {
      const r = radiusOf(meK.glow);
      for (const [tx, ty, tr] of TREES)
        if (Math.hypot(meK.x - tx, meK.y - ty) < tr + r) {
          c.strokeStyle = "rgba(255,255,255,0.85)";
          c.lineWidth = 3 / z;
          c.setLineDash([6 / z, 6 / z]);
          c.beginPath();
          c.arc(meK.x, meK.y, r + 4, 0, Math.PI * 2);
          c.stroke();
          c.setLineDash([]);
          break;
        }
    }

    // --- tag rings
    for (const k of kids) {
      if (!k.alive || k.held <= 0 || !seen(k.x, k.y, 60)) continue;
      const r = radiusOf(k.glow) + 9;
      c.strokeStyle = "rgba(20,20,32,0.45)";
      c.lineWidth = 7 / z;
      c.beginPath();
      c.arc(k.x, k.y, r, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = k.you ? "#ff4d5e" : "#ffe066";
      c.lineWidth = 5 / z;
      c.beginPath();
      c.arc(k.x, k.y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, k.held));
      c.stroke();
    }

    // --- glow flyers
    c.globalCompositeOperation = "lighter";
    this.flyers = this.flyers.filter((q) => {
      q.t += dt;
      if (q.t < 0) return true;
      const to = kids[q.to];
      if (!to || q.t >= q.dur) return false;
      const fx = q.from >= 0 ? kids[q.from]?.x ?? to.x : q.x0;
      const fy = q.from >= 0 ? kids[q.from]?.y ?? to.y : q.y0;
      const u = q.t / q.dur;
      const e = u * u * (3 - 2 * u);
      const x = fx + (to.x - fx) * e;
      const y = fy + (to.y - fy) * e - Math.sin(u * Math.PI) * 40;
      const s = 22 * (1 - u * 0.5);
      c.drawImage(this.mote, x - s / 2, y - s / 2, s, s);
      return true;
    });
    c.globalCompositeOperation = "source-over";
    this.sparks = this.sparks.filter((p) => {
      p.t += dt;
      if (p.t >= p.life) return false;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 1 - dt * 2.5;
      p.vy *= 1 - dt * 2.5;
      c.globalAlpha = 1 - p.t / p.life;
      c.fillStyle = p.c;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
      return true;
    });
    c.globalAlpha = 1;

    // --- names and pop-ups (screen space)
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 12px Figtree, system-ui, sans-serif";
    for (const k of kids) {
      if (!k.alive || !k.label || !seen(k.x, k.y, 0)) continue;
      const x = this.sx(k.x) + ox;
      const y = this.sy(k.y) + oy - radiusOf(k.glow) * z - 16;
      const tw2 = c.measureText(k.label).width + 14;
      c.fillStyle = k.you ? "#ffe066" : "rgba(14,16,28,0.72)";
      roundRect(c, x - tw2 / 2, y - 10, tw2, 20, 10);
      c.fill();
      c.fillStyle = k.you ? "#141420" : "#ffffff";
      c.fillText(k.label, x, y + 0.5);
      const said = o.say?.(k.id);
      if (said) drawSay(c, x, y - 12, said, { bg: "#1f2a24", ink: "#f4f1e6", line: "#f3d34a", font: "500 14px Rubik, system-ui, sans-serif", radius: 10 });
    }
    c.font = "800 22px Rubik, system-ui, sans-serif";
    this.pops = this.pops.filter((p) => {
      p.t += dt;
      if (p.t > 1.3) return false;
      const x = this.sx(p.x) + ox;
      const y = this.sy(p.y) + oy - p.t * 36;
      c.globalAlpha = Math.min(1, (1.3 - p.t) * 2.2);
      c.lineWidth = 5;
      c.strokeStyle = "rgba(14,16,28,0.75)";
      c.strokeText(p.s, x, y);
      c.fillStyle = p.c;
      c.fillText(p.s, x, y);
      return true;
    });
    c.globalAlpha = 1;

    // --- the light of the hour
    this.light(sun);
  }

  private drawChalk(ch: Chalk, seen: (x: number, y: number, m: number) => boolean) {
    const c = this.c;
    const p = ch.p;
    const m = ch.kind === "rect" ? Math.max(p[2], p[3]) : ch.kind === "circle" || ch.kind === "arc" || ch.kind === "star" ? p[2] : 800;
    if (!seen(p[0], p[1], m + 40)) return;
    c.strokeStyle = ch.c;
    c.lineWidth = ch.w;
    c.beginPath();
    if (ch.kind === "rect") c.rect(p[0], p[1], p[2], p[3]);
    else if (ch.kind === "circle") c.arc(p[0], p[1], p[2], 0, Math.PI * 2);
    else if (ch.kind === "arc") c.arc(p[0], p[1], p[2], p[3], p[4]);
    else if (ch.kind === "line") {
      c.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    } else if (ch.kind === "star") {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 ? p[2] * 0.42 : p[2];
        c[i ? "lineTo" : "moveTo"](p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r);
      }
      c.closePath();
    } else if (ch.kind === "text") {
      c.font = "800 46px Rubik, system-ui, sans-serif";
      c.textAlign = "center";
      c.fillStyle = ch.c;
      c.fillText(ch.s ?? "", p[0], p[1]);
      return;
    }
    c.stroke();
    // a grainy pass over the stroke: the ground shows through in specks, like chalk on rough asphalt
    if (this.grain && !this.lowQ) {
      c.globalAlpha = 0.45;
      c.strokeStyle = this.grain;
      c.stroke();
      c.globalAlpha = 1;
    }
  }

  private drawKid(k: VKid, z: number) {
    const c = this.c;
    const r = radiusOf(k.glow);
    const col = LOOKS[k.look % LOOKS.length];
    let a = 1;
    let sc = 1;
    if (!k.alive) {
      const u = Math.min(1, k.down / 1.2);
      a = 1 - u;
      sc = 1 + u * 0.5;
      if (a <= 0) return;
    }
    c.globalAlpha = a * (k.shield ? 0.65 + Math.sin(this.T * 14) * 0.2 : 1);
    const R = r * sc;
    // a little contact shadow right under them
    c.fillStyle = "rgba(10,12,22,0.25)";
    c.beginPath();
    c.ellipse(k.x + 2, k.y + 4, R * 0.75, R, k.ang, 0, Math.PI * 2);
    c.fill();
    // a soft warm halo: the glow they've gathered
    if (k.alive && k.glow > 8) {
      const hr = R * (1.35 + Math.min(0.5, k.glow / 600));
      const hg = c.createRadialGradient(k.x, k.y, R * 0.8, k.x, k.y, hr);
      hg.addColorStop(0, "rgba(255,226,120,0.35)");
      hg.addColorStop(1, "rgba(255,226,120,0)");
      c.fillStyle = hg;
      c.beginPath();
      c.arc(k.x, k.y, hr, 0, Math.PI * 2);
      c.fill();
    }
    // seen from above: shoulders (the shirt) across the way they run, hands at the ends, a head with a cap and its brim
    c.save();
    c.translate(k.x, k.y);
    c.rotate(k.ang);
    // hands swing as they run
    const sw = k.alive ? Math.sin(this.T * 12 + k.id) * R * 0.22 : 0;
    c.fillStyle = "#f2c9a0";
    for (const sd of [-1, 1]) {
      c.beginPath();
      c.arc(sw * sd, sd * R * 0.92, R * 0.2, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(0, 0, R * 0.7, R * 0.98, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(0,0,0,0.14)";
    c.beginPath();
    c.ellipse(-R * 0.08, 0, R * 0.54, R * 0.88, 0, Math.PI * 0.5, Math.PI * 1.5);
    c.fill();
    // the cap: crown in a darker shade, a white button, the brim out front
    c.fillStyle = shade(col, 0.7);
    c.beginPath();
    c.ellipse(R * 0.52, 0, R * 0.3, R * 0.36, 0, -Math.PI / 2, Math.PI / 2);
    c.fill();
    c.fillStyle = "#3a2a22";
    c.beginPath();
    c.arc(0, 0, R * 0.47, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = shade(col, 0.82);
    c.beginPath();
    c.arc(R * 0.05, 0, R * 0.44, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.beginPath();
    c.arc(R * 0.05, 0, R * 0.08, 0, Math.PI * 2);
    c.fill();
    c.restore();
    // a chalk ring round you, so you always find yourself
    if (k.you) {
      c.strokeStyle = "#ffffff";
      c.lineWidth = 3 / Math.max(0.5, z);
      c.beginPath();
      c.arc(k.x, k.y, R * 1.12, 0, Math.PI * 2);
      c.stroke();
    }
    // speed lines while dashing
    if (k.dash && k.alive) {
      c.strokeStyle = "rgba(255,255,255,0.7)";
      c.lineWidth = 3;
      for (const s of [-0.5, 0, 0.5]) {
        const bx = k.x - Math.cos(k.ang) * (R + 8) + Math.cos(k.ang + Math.PI / 2) * R * s;
        const by = k.y - Math.sin(k.ang) * (R + 8) + Math.sin(k.ang + Math.PI / 2) * R * s;
        c.beginPath();
        c.moveTo(bx, by);
        c.lineTo(bx - Math.cos(k.ang) * 26, by - Math.sin(k.ang) * 26);
        c.stroke();
      }
    }
    c.globalAlpha = 1;
  }

  private drawTree(tx: number, ty: number, tr: number, clumps: { x: number; y: number; r: number; a: number; l: number }[], sun: Sun) {
    const c = this.c;
    // lit on the side the sun is (opposite the shadows)
    const lx = -sun.dx;
    const ly = -sun.dy;
    c.globalAlpha = 0.93;
    c.fillStyle = "#285f33";
    c.beginPath();
    c.arc(tx, ty, tr * 0.98, 0, Math.PI * 2);
    c.fill();
    for (const q of clumps) {
      const x = tx + q.x + Math.sin(this.T * 0.8 + q.a) * 1.5;
      const y = ty + q.y + Math.cos(this.T * 0.7 + q.a) * 1.5;
      const g = c.createRadialGradient(x + lx * q.r * 0.35, y + ly * q.r * 0.35, q.r * 0.1, x, y, q.r);
      g.addColorStop(0, sun.night ? "#4a7a5a" : q.l > 0.5 ? "#8fc970" : "#7dbb63");
      g.addColorStop(0.65, "#3d8a45");
      g.addColorStop(1, "#285f33");
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, q.r, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  /** Warm light at sunrise and sunset, the blue of the night. */
  private light(sun: Sun) {
    const c = this.c;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (sun.night) {
      const into = Math.min(1, (6 - sun.nightLeft) / 0.8, sun.nightLeft / 0.8);
      c.fillStyle = `rgba(16,22,58,${0.55 * Math.max(0, into)})`;
      c.fillRect(0, 0, this.w, this.h);
      return;
    }
    const edge = Math.min(sun.p, 1 - sun.p);
    if (edge < 0.22) {
      const k = (0.22 - edge) / 0.22;
      const g = c.createLinearGradient(sun.p < 0.5 ? this.w : 0, 0, sun.p < 0.5 ? 0 : this.w, 0);
      const col = sun.p < 0.5 ? "255,190,110" : "255,120,70";
      g.addColorStop(0, `rgba(${col},${0.2 * k})`);
      g.addColorStop(1, `rgba(${col},${0.05 * k})`);
      c.globalCompositeOperation = "soft-light";
      c.fillStyle = g;
      c.fillRect(0, 0, this.w, this.h);
      c.globalCompositeOperation = "source-over";
    }
  }

  mini(c: CanvasRenderingContext2D, size: number, kids: VKid[], t: number) {
    const s = size / (this.A * 2 + 120);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, size, size);
    c.fillStyle = "rgba(20,22,34,0.75)";
    roundRect(c, 0, 0, size, size, 10);
    c.fill();
    c.strokeStyle = "rgba(255,255,255,0.4)";
    c.lineWidth = 1.5;
    c.strokeRect(size / 2 - this.A * s, size / 2 - this.A * s, this.A * 2 * s, this.A * 2 * s);
    const sun = sunAt(t);
    c.fillStyle = sun.night ? "rgba(255,255,255,0.12)" : "rgba(120,200,110,0.55)";
    for (const [tx, ty, tr] of TREES) {
      if (Math.abs(tx) > this.A || Math.abs(ty) > this.A) continue;
      c.beginPath();
      c.arc(size / 2 + tx * s, size / 2 + ty * s, Math.max(2, tr * s), 0, Math.PI * 2);
      c.fill();
    }
    for (const k of kids) {
      if (!k.alive) continue;
      c.fillStyle = k.you ? "#ffffff" : LOOKS[k.look % LOOKS.length];
      c.beginPath();
      c.arc(size / 2 + k.x * s, size / 2 + k.y * s, k.you ? 4 : Math.max(2, Math.min(5, radiusOf(k.glow) * s * 2.2)), 0, Math.PI * 2);
      c.fill();
      if (k.you) {
        c.strokeStyle = "#141420";
        c.lineWidth = 1.5;
        c.stroke();
      }
    }
  }

  dispose() {
    this.tile = null;
    this.flyers = [];
    this.sparks = [];
  }
}

/** A shadow: a round end at the body, a straight run away from the sun, a round tip. */
export function capsule(c: CanvasRenderingContext2D, x: number, y: number, dx: number, dy: number, L: number, w: number) {
  const a = Math.atan2(dy, dx);
  c.beginPath();
  c.arc(x, y, w, a + Math.PI / 2, a - Math.PI / 2);
  c.arc(x + dx * L, y + dy * L, w, a - Math.PI / 2, a + Math.PI / 2);
  c.closePath();
}

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** A colour darker (k < 1) or lighter. */
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
