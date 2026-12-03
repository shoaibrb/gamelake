/**
 * Firefly Choir's picture, look D "Moon Garden" (Shoaib picked it on the canvas "Firefly Choir: looks and screens", 23 Nov
 * 2026). One 2D canvas: the garden tile (art/garden.ts) under the camera, the light the choirs leave on the lawn (a small
 * canvas over the whole garden that slowly fades), the hedge round the edge, wild fireflies twinkling and shimmering on each
 * beat, each choir swarming round its lead (followers are drawn here, the engine only counts them; they flash in a wave when
 * the choir sings), song rings, fireflies changing sides, names and pop-ups; then the moon haze, drifting bokeh and the
 * vignette in screen space. Glows are pre-drawn sprites added with "lighter", so a big swarm costs one drawImage a firefly.
 */
import { drawSay } from "../shared/ioSay";
import { BEAT_S, R, W_BASE, W_MAX, WINDOW } from "./engine";
import { paintGardenTile } from "./art/garden";

/** The eight glows (start card picker, choirs, minimap). */
export const GLOWS = ["#ffd98a", "#9fe8ff", "#f5b3e6", "#c7b8ff", "#a6f0c8", "#ffb98a", "#dff59a", "#f2f0ff"];
const TILE = 900;
const LIT = 256;
/** Followers drawn per choir at most (a bigger choir draws them brighter and wider). */
const SHOWN = 64;

/** A lead as the picture needs it (offline from the engine, online from the table's snapshots). */
export type VLead = {
  id: number;
  x: number;
  y: number;
  ang: number;
  alive: boolean;
  out: boolean;
  shield: boolean;
  n: number;
  streak: number;
  glow: number;
  label: string;
  you: boolean;
  /** Seconds since it was scattered, else 0. */
  down: number;
};

type Spark = { x: number; y: number; vx: number; vy: number; t: number; life: number; c: number };
type Pop = { x: number; y: number; t: number; s: string; c: string };
type Ring = { x: number; y: number; r: number; t: number; c: number; perfect: boolean; follow: number };
/** A firefly flying from a spot (or a lead) to a lead. */
type Flyer = { x0: number; y0: number; from: number; to: number; t: number; dur: number; c: number };
type Swarm = { x: Float32Array; y: Float32Array; ph: Float32Array; at: number; sang: number };
type Bokeh = { x: number; y: number; r: number; vx: number; vy: number; a: number };

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

/** A glow sprite: white heart, the colour round it, fading out. */
function glowSprite(col: string, px: number) {
  const cv = canvas(px, px);
  const c = cv.getContext("2d")!;
  const h = px / 2;
  const g = c.createRadialGradient(h, h, 0, h, h, h);
  g.addColorStop(0, "rgba(255,253,240,1)");
  g.addColorStop(0.07, "rgba(255,250,225,0.95)");
  g.addColorStop(0.16, col);
  g.addColorStop(0.42, col + "55");
  g.addColorStop(1, col + "00");
  c.fillStyle = g;
  c.fillRect(0, 0, px, px);
  return cv;
}

export class Renderer {
  c: CanvasRenderingContext2D;
  w = 1;
  h = 1;
  dpr = 1;
  cx = 0;
  cy = 0;
  zoom = 0.9;
  lowQ = false;
  /** Keep the zoom as set (covers and guide shots). */
  fixed = false;
  private tile: HTMLCanvasElement | null = null;
  private tileScale = 0;
  private glows: HTMLCanvasElement[] = [];
  private wild: HTMLCanvasElement | null = null;
  private lit: HTMLCanvasElement;
  private litC: CanvasRenderingContext2D;
  private litFade = 0;
  private overlay: HTMLCanvasElement | null = null;
  private bokehSp: HTMLCanvasElement | null = null;
  private bokeh: Bokeh[] = [];
  private sparks: Spark[] = [];
  private pops: Pop[] = [];
  private rings: Ring[] = [];
  private flyers: Flyer[] = [];
  private swarms = new Map<number, Swarm>();
  private hedge: { a: number; d: number; r: number; k: number }[] = [];
  private shake = 0;
  private T = 0;
  /** Your own lit squares (64 × 64 over the garden), for "meadow lit". */
  private mine = new Uint8Array(64 * 64);
  private mineN = 0;
  private cells = 0;

  constructor(private cv: HTMLCanvasElement) {
    const c = cv.getContext("2d", { alpha: false });
    if (!c) throw new Error("no 2d");
    this.c = c;
    this.lit = canvas(LIT, LIT);
    this.litC = this.lit.getContext("2d")!;
    GLOWS.forEach((g) => this.glows.push(glowSprite(g, 64)));
    this.buildHedge();
    for (let i = 0; i < 64 * 64; i++) {
      const x = ((i % 64) + 0.5) / 64 * 2 - 1;
      const y = (Math.floor(i / 64) + 0.5) / 64 * 2 - 1;
      if (x * x + y * y < 1) this.cells++;
    }
  }

  resize(w: number, h: number) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.lowQ ? 1 : 2);
    this.cv.width = Math.round(this.w * this.dpr);
    this.cv.height = Math.round(this.h * this.dpr);
    this.overlay = null;
    this.bokeh = Array.from({ length: Math.min(9, Math.round((this.w * this.h) / 120000) + 4) }, () => ({
      x: Math.random() * this.w, y: Math.random() * this.h, r: 14 + Math.random() * 30, vx: (Math.random() - 0.5) * 6, vy: -2 - Math.random() * 5, a: 0.05 + Math.random() * 0.08,
    }));
  }

  /** How much garden to show: about 820 units across the short side, a little more as your choir grows. */
  wantZoom(n: number) {
    const short = Math.min(this.w, this.h);
    const base = short / (short < 600 ? 620 : 820);
    const far = 1 - Math.min(0.28, Math.sqrt(n) / 70);
    return Math.max(0.38, Math.min(1.25, base * far * (Math.max(this.w, this.h) > 1100 ? 1.1 : 1)));
  }

  /** The meadow your choir has lit, 0–1. */
  litShare() {
    return this.mineN / this.cells;
  }
  resetMine() {
    this.mine.fill(0);
    this.mineN = 0;
  }

  /** The garden's radius at this table (a party room without bots plays in a smaller garden). */
  sr = R;
  setRadius(sr: number) {
    if (Math.abs(sr - this.sr) < 0.5) return;
    this.sr = sr;
    this.buildHedge();
    this.mine.fill(0);
    this.mineN = 0;
  }
  /** The hedge: soft clumps round the garden's edge, a few rows deep. */
  private buildHedge() {
    this.hedge.length = 0;
    const R0 = this.sr;
    let seed = 7;
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let row = 0; row < 3; row++)
      for (let a = 0; a < Math.PI * 2; a += 34 / (R0 + row * 50)) this.hedge.push({ a: a + r() * 0.01, d: R0 + 10 + row * 55 + r() * 20, r: 34 + r() * 26, k: row });
  }
  /** A song: the ring, the lawn lit in its colour, and the choir's flash. `mine`: it was yours (counts for "meadow lit"). */
  sing(id: number, x: number, y: number, r: number, glow: number, perfect: boolean, mine: boolean) {
    this.rings.push({ x, y, r, t: 0, c: glow, perfect, follow: id });
    if (this.rings.length > 40) this.rings.shift();
    const sw = this.swarms.get(id);
    if (sw) sw.sang = this.T;
    // light on the lawn
    const k = LIT / (2 * R);
    const lx = (x + R) * k;
    const ly = (y + R) * k;
    const lr = Math.max(2, r * k * 0.9);
    const g = this.litC.createRadialGradient(lx, ly, 0, lx, ly, lr);
    const col = GLOWS[glow % GLOWS.length];
    g.addColorStop(0, col + "1c");
    g.addColorStop(1, col + "00");
    this.litC.globalCompositeOperation = "lighter";
    this.litC.fillStyle = g;
    this.litC.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
    this.litC.globalCompositeOperation = "source-over";
    if (mine) {
      const SR = this.sr;
      const cr = (r / (2 * SR)) * 64;
      const cx = ((x + SR) / (2 * SR)) * 64;
      const cy = ((y + SR) / (2 * SR)) * 64;
      for (let gy = Math.floor(cy - cr); gy <= cy + cr; gy++)
        for (let gx = Math.floor(cx - cr); gx <= cx + cr; gx++) {
          if (gx < 0 || gy < 0 || gx >= 64 || gy >= 64) continue;
          if ((gx + 0.5 - cx) ** 2 + (gy + 0.5 - cy) ** 2 > cr * cr) continue;
          const i = gy * 64 + gx;
          if (!this.mine[i]) {
            this.mine[i] = 1;
            this.mineN++;
          }
        }
    }
  }
  /** Fireflies flying from a spot to a lead (wild ones coming in). */
  flyIn(x: number, y: number, to: number, glow: number) {
    this.flyers.push({ x0: x, y0: y, from: -1, to, t: 0, dur: 0.45 + Math.random() * 0.25, c: glow });
  }
  /** Fireflies changing choirs. */
  steal(from: number, to: number, n: number, glow: number) {
    for (let i = 0; i < Math.min(14, n); i++) this.flyers.push({ x0: 0, y0: 0, from, to, t: -i * 0.04, dur: 0.6 + Math.random() * 0.3, c: glow });
  }
  burst(x: number, y: number, glow: number, n = 26) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 40 + Math.random() * 180;
      this.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.6 + Math.random() * 0.7, c: glow });
    }
    this.shake = Math.max(this.shake, 0.35);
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
    paintGardenTile(t.getContext("2d")!, px, px, 20261123, scale);
    this.tile = t;
    this.tileScale = scale;
  }

  private wildSprite() {
    if (!this.wild) this.wild = glowSprite("#fff1c4", 48);
    return this.wild;
  }

  /** Moon haze and vignette, painted once per size. */
  private overlayFor() {
    if (this.overlay) return this.overlay;
    const o = canvas(this.w, this.h);
    const c = o.getContext("2d")!;
    const big = Math.max(this.w, this.h);
    const moon = c.createRadialGradient(this.w * 0.88, this.h * 0.06, 0, this.w * 0.88, this.h * 0.06, big * 0.6);
    moon.addColorStop(0, "rgba(207,216,255,0.16)");
    moon.addColorStop(0.35, "rgba(143,156,224,0.06)");
    moon.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = moon;
    c.fillRect(0, 0, this.w, this.h);
    const vig = c.createRadialGradient(this.w / 2, this.h / 2, big * 0.3, this.w / 2, this.h / 2, big * 0.75);
    vig.addColorStop(0, "rgba(2,3,12,0)");
    vig.addColorStop(1, "rgba(2,3,12,0.55)");
    c.fillStyle = vig;
    c.fillRect(0, 0, this.w, this.h);
    this.overlay = o;
    return o;
  }

  private swarmOf(k: VLead): Swarm {
    let s = this.swarms.get(k.id);
    if (!s) {
      s = { x: new Float32Array(SHOWN), y: new Float32Array(SHOWN), ph: new Float32Array(SHOWN), at: -1, sang: -9 };
      for (let i = 0; i < SHOWN; i++) s.ph[i] = Math.random() * 6.28;
      this.swarms.set(k.id, s);
    }
    return s;
  }

  draw(leads: VLead[], wx: Float64Array, wy: Float64Array, o: { T: number; dt: number; follow: VLead | null; play: boolean; n: number; beat: number; say?: (id: number) => string | undefined }) {
    const c = this.c;
    const { dt } = o;
    this.T = o.T;
    const dpr = this.dpr;
    // the light on the lawn fades slowly (half in about 25 s)
    this.litFade += dt;
    if (this.litFade > 0.5) {
      this.litFade = 0;
      this.litC.globalCompositeOperation = "destination-out";
      this.litC.fillStyle = "rgba(0,0,0,0.014)";
      this.litC.fillRect(0, 0, LIT, LIT);
      this.litC.globalCompositeOperation = "source-over";
    }
    const f = o.follow;
    if (f) {
      const k = 1 - Math.exp(-dt * 9);
      this.cx += (f.x - this.cx) * k;
      this.cy += (f.y - this.cy) * k;
      if (Math.hypot(f.x - this.cx, f.y - this.cy) > 900) {
        this.cx = f.x;
        this.cy = f.y;
      }
    }
    const zw = this.wantZoom(o.n);
    if (!this.fixed) this.zoom += (zw - this.zoom) * (1 - Math.exp(-dt * 1.6));
    const z = this.zoom;
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const sh = this.shake * 6;
    const ox = this.w / 2 - this.cx * z + (sh ? (Math.random() - 0.5) * sh : 0);
    const oy = this.h / 2 - this.cy * z + (sh ? (Math.random() - 0.5) * sh : 0);
    const S = (v: number) => v * z + ox;
    const Sy = (v: number) => v * z + oy;
    const vx0 = -ox / z - 80;
    const vx1 = (this.w - ox) / z + 80;
    const vy0 = -oy / z - 80;
    const vy1 = (this.h - oy) / z + 80;
    const inView = (x: number, y: number, pad = 0) => x > vx0 - pad && x < vx1 + pad && y > vy0 - pad && y < vy1 + pad;

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.fillStyle = "#070a1c";
    c.fillRect(0, 0, this.w, this.h);
    // the garden tile (re-baked only when it needs more detail than it has: a re-bake is the slow part)
    const ts = Math.min(1.5, Math.max(0.5, z * dpr * (this.lowQ ? 0.7 : 1)));
    if (!this.tileScale || ts > this.tileScale * 1.35) this.bakeTile(Math.round(ts * 4) / 4);
    if (this.tile) {
      const tw = TILE * z;
      const sx0 = (((ox % tw) + tw) % tw) - tw;
      const sy0 = (((oy % tw) + tw) % tw) - tw;
      for (let y = sy0; y < this.h; y += tw) for (let x = sx0; x < this.w; x += tw) c.drawImage(this.tile, x, y, tw + 0.5, tw + 0.5);
    }
    // the light choirs have left on the lawn
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.7;
    c.imageSmoothingEnabled = true;
    c.drawImage(this.lit, S(-R), Sy(-R), 2 * R * z, 2 * R * z);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    // past the hedge: dark
    const er = c.createRadialGradient(S(0), Sy(0), (this.sr - 160) * z, S(0), Sy(0), (this.sr + 40) * z);
    er.addColorStop(0, "rgba(3,4,14,0)");
    er.addColorStop(1, "rgba(3,4,14,0.92)");
    c.fillStyle = er;
    c.fillRect(0, 0, this.w, this.h);
    // the hedge round the garden: clumps with a moonlit top edge
    for (const hc of this.hedge) {
      const x = Math.cos(hc.a) * hc.d;
      const y = Math.sin(hc.a) * hc.d;
      if (!inView(x, y, hc.r)) continue;
      const X = S(x);
      const Y = Sy(y);
      const rr = hc.r * z;
      c.fillStyle = hc.k === 0 ? "#0d1530" : hc.k === 1 ? "#0a1026" : "#070b1d";
      c.beginPath();
      c.arc(X, Y, rr, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "rgba(150,170,230,0.10)";
      c.beginPath();
      c.arc(X + rr * 0.25, Y - rr * 0.3, rr * 0.55, 0, Math.PI * 2);
      c.fill();
    }

    // glows from here on add light
    c.globalCompositeOperation = "lighter";
    // wild fireflies: drift a little, twinkle on their own, shimmer together on each beat
    const beatK = Math.exp(-Math.max(0, o.beat) * 7);
    const wsp = this.wildSprite();
    const wsz = Math.max(12, 34 * z);
    for (let k = 0; k < W_MAX; k++) {
      const x0 = wx[k];
      if (Number.isNaN(x0)) continue;
      const ph = k * 1.731;
      const x = x0 + Math.sin(o.T * 0.6 + ph) * 7;
      const y = wy[k] + Math.cos(o.T * 0.5 + ph * 1.3) * 7;
      if (!inView(x, y)) continue;
      const tw = Math.max(0, Math.sin(o.T * (1.2 + (k % 5) * 0.15) + ph));
      const a = 0.42 + 0.5 * tw ** 6 + 0.3 * beatK + (k >= W_BASE ? 0.15 : 0);
      c.globalAlpha = Math.min(1, a);
      const s2 = wsz * (0.85 + 0.25 * tw);
      c.drawImage(wsp, S(x) - s2 / 2, Sy(y) - s2 / 2, s2, s2);
    }
    c.globalAlpha = 1;

    // choirs: followers swarm round their lead and flash in a wave when it sings
    const fsz = Math.max(8, 22 * z);
    for (const k of leads) {
      if (k.out) {
        this.swarms.delete(k.id);
        continue;
      }
      const sw = this.swarmOf(k);
      const shown = k.alive ? Math.min(SHOWN, k.n) : Math.min(SHOWN, 10);
      const fade = k.alive ? 1 : Math.max(0, 1 - k.down / 1.6);
      const spread = 1 + Math.min(1.6, k.n / 260);
      const jump = sw.at < 0 || Math.hypot(sw.x[0] - k.x, sw.y[0] - k.y) > 600;
      sw.at = o.T;
      const since = o.T - sw.sang;
      const sp = this.glows[k.glow % this.glows.length];
      const near = inView(k.x, k.y, 260);
      for (let i = 0; i < shown; i++) {
        const ring = 18 + 9 * Math.sqrt(i) * spread;
        const a = i * 2.39996 + o.T * (0.35 + (i % 3) * 0.12) * (i % 2 ? 1 : -1);
        // a little behind the lead as it flies, like a trail
        const tx = k.x + Math.cos(a) * ring - Math.cos(k.ang) * ring * 0.35;
        const ty = k.y + Math.sin(a) * ring - Math.sin(k.ang) * ring * 0.35;
        if (jump) {
          sw.x[i] = tx;
          sw.y[i] = ty;
        } else {
          const e = 1 - Math.exp(-dt * (2.2 + (i % 5) * 0.7));
          sw.x[i] += (tx - sw.x[i]) * e;
          sw.y[i] += (ty - sw.y[i]) * e;
          if (!k.alive) {
            sw.x[i] += Math.cos(sw.ph[i]) * 60 * dt;
            sw.y[i] += Math.sin(sw.ph[i]) * 60 * dt;
          }
        }
        if (!near) continue;
        const wave = Math.exp(-Math.max(0, since - i * 0.006) * 3.4) * (since >= i * 0.006 ? 1 : 0);
        const tw = 0.5 + 0.5 * Math.sin(o.T * 2.1 + sw.ph[i]);
        const alpha = (0.32 + 0.14 * tw + 0.5 * wave) * fade * (shown > 30 ? 0.8 : 1);
        c.globalAlpha = Math.min(1, alpha);
        const s2 = fsz * (0.8 + 0.35 * wave) * (k.n > SHOWN ? 1 + Math.min(0.6, (k.n - SHOWN) / 400) : 1);
        c.drawImage(sp, S(sw.x[i]) - s2 / 2, Sy(sw.y[i]) - s2 / 2, s2, s2);
      }
      if (!near) continue;
      // the lead: a bigger, steady glow (it flickers when shielded)
      const flash = Math.exp(-Math.max(0, since) * 3);
      const ls = Math.max(22, 62 * z) * (1 + 0.4 * flash) * (k.you ? 1.12 : 1);
      c.globalAlpha = fade * (k.shield ? 0.55 + 0.35 * Math.sin(o.T * 14) : 1);
      c.drawImage(sp, S(k.x) - ls / 2, Sy(k.y) - ls / 2, ls, ls);
      c.drawImage(sp, S(k.x) - ls / 4, Sy(k.y) - ls / 4, ls / 2, ls / 2);
    }
    c.globalAlpha = 1;
    for (const id of [...this.swarms.keys()]) if (!leads[id] || leads[id].out) this.swarms.delete(id);

    // fireflies on their way into a choir
    for (const fl of this.flyers) {
      fl.t += dt;
      if (fl.t < 0) continue;
      const to = leads[fl.to];
      const from = fl.from >= 0 ? leads[fl.from] : null;
      if (!to) continue;
      const u = Math.min(1, fl.t / fl.dur);
      const e = u * u * (3 - 2 * u);
      const x0 = from ? from.x : fl.x0;
      const y0 = from ? from.y : fl.y0;
      const mx = (x0 + to.x) / 2 + (y0 - to.y) * 0.25;
      const my = (y0 + to.y) / 2 - (x0 - to.x) * 0.25;
      const x = (1 - e) * (1 - e) * x0 + 2 * (1 - e) * e * mx + e * e * to.x;
      const y = (1 - e) * (1 - e) * y0 + 2 * (1 - e) * e * my + e * e * to.y;
      if (!inView(x, y)) continue;
      c.globalAlpha = 0.9 * (1 - u * 0.4);
      const s2 = fsz * 1.1;
      c.drawImage(this.glows[fl.c % this.glows.length], S(x) - s2 / 2, Sy(y) - s2 / 2, s2, s2);
    }
    this.flyers = this.flyers.filter((fl) => fl.t < fl.dur);
    c.globalAlpha = 1;

    // song rings
    c.lineCap = "round";
    for (const r of this.rings) {
      r.t += dt;
      const u = r.t / 0.55;
      if (u >= 1) continue;
      const lead = leads[r.follow];
      const x = lead?.alive ? lead.x : r.x;
      const y = lead?.alive ? lead.y : r.y;
      if (!inView(x, y, r.r)) continue;
      const rr = r.r * (0.25 + 0.75 * (1 - (1 - u) ** 3));
      c.strokeStyle = GLOWS[r.c % GLOWS.length];
      c.globalAlpha = (1 - u) * 0.75;
      c.lineWidth = Math.max(1.5, (r.perfect ? 4 : 2.5) * z * (1 - u * 0.5));
      c.beginPath();
      c.arc(S(x), Sy(y), rr * z, 0, Math.PI * 2);
      c.stroke();
      if (r.perfect) {
        c.globalAlpha = (1 - u) * 0.35;
        c.beginPath();
        c.arc(S(x), Sy(y), rr * z * 0.82, 0, Math.PI * 2);
        c.stroke();
      }
    }
    this.rings = this.rings.filter((r) => r.t < 0.55);
    c.globalAlpha = 1;

    // sparks
    for (const p of this.sparks) {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      const a = 1 - p.t / p.life;
      if (a <= 0) continue;
      c.globalAlpha = a;
      const s2 = fsz * (0.6 + a * 0.5);
      c.drawImage(this.glows[p.c % this.glows.length], S(p.x) - s2 / 2, Sy(p.y) - s2 / 2, s2, s2);
    }
    this.sparks = this.sparks.filter((p) => p.t < p.life);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";

    // your beat ring: closes on your choir at each beat, so you can see when to blink
    const me = leads.find((k) => k.you && k.alive);
    if (o.play && me) {
      // `o.beat` = seconds since the last beat. The ring closes onto the target circle as the beat comes and stays on it while
      // a blink still counts (WINDOW either side); the target lights up then, so "blink when it glows" is all you need to know.
      const since = Math.min(BEAT_S, Math.max(0, o.beat));
      const toNext = BEAT_S - since;
      const live = since <= WINDOW || toNext <= WINDOW;
      const glow = live ? 1 - Math.min(since, toNext) / WINDOW : 0;
      const u = since <= WINDOW || toNext <= WINDOW ? 1 : 1 - Math.min(1, (toNext - WINDOW) / (BEAT_S - 2 * WINDOW));
      const X = S(me.x);
      const Y = Sy(me.y);
      const col = GLOWS[me.glow % GLOWS.length];
      c.strokeStyle = col;
      c.globalAlpha = 0.2 + 0.55 * u * u;
      c.lineWidth = 2 + 1.5 * u;
      c.setLineDash([3, 7]);
      c.beginPath();
      c.arc(X, Y, (34 + 80 * (1 - u)) * z, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
      if (live) {
        c.fillStyle = col;
        c.globalAlpha = 0.1 + 0.16 * glow;
        c.beginPath();
        c.arc(X, Y, 34 * z, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = live ? 0.55 + 0.4 * glow : 0.28;
      c.lineWidth = live ? 3 + 1.5 * glow : 1.5;
      c.beginPath();
      c.arc(X, Y, 34 * z, 0, Math.PI * 2);
      c.stroke();
      c.globalAlpha = 1;
    }

    // names
    c.font = `600 ${Math.round(Math.max(11, 13 * Math.min(1.1, z + 0.2)))}px Figtree, system-ui, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const k of leads) {
      if (!k.alive || !k.label || !inView(k.x, k.y)) continue;
      const X = S(k.x);
      const Y = Sy(k.y) - (40 + 9 * Math.sqrt(Math.min(k.n, SHOWN)) * (1 + Math.min(1.6, k.n / 260))) * z * 0.62 - 12;
      const label = `${k.label} · ${k.n}`;
      const tw = c.measureText(label).width + 16;
      c.fillStyle = k.you ? "rgba(255,217,138,0.18)" : "rgba(14,18,44,0.55)";
      c.strokeStyle = k.you ? "rgba(255,217,138,0.55)" : "rgba(220,228,255,0.16)";
      c.lineWidth = 1;
      c.beginPath();
      c.roundRect(X - tw / 2, Y - 10, tw, 20, 10);
      c.fill();
      c.stroke();
      c.fillStyle = k.you ? "#fff1d0" : "#e6e9ff";
      c.fillText(label, X, Y + 0.5);
      const said = o.say?.(k.id);
      if (said) drawSay(c, X, Y - 12, said, { bg: "rgba(17,26,49,0.94)", ink: "#f3ead2", line: "#f2c46b", font: "600 13px Figtree, system-ui, sans-serif", radius: 14 });
    }

    // pop-ups
    c.font = `700 ${Math.round(Math.max(15, 19 * Math.min(1.1, z + 0.2)))}px Figtree, system-ui, sans-serif`;
    for (const p of this.pops) {
      p.t += dt;
      const a = Math.min(1, 3 - p.t * 2);
      if (a <= 0) continue;
      c.globalAlpha = a;
      const X = S(p.x);
      const Y = Sy(p.y) - p.t * 30;
      c.lineWidth = 4;
      c.strokeStyle = "rgba(8,10,30,0.7)";
      c.strokeText(p.s, X, Y);
      c.fillStyle = p.c;
      c.fillText(p.s, X, Y);
    }
    this.pops = this.pops.filter((p) => p.t < 1.5);
    c.globalAlpha = 1;

    // screen space: drifting bokeh, then the moon haze and vignette
    if (!this.bokehSp) this.bokehSp = glowSprite("#cfd8ff", 96);
    c.globalCompositeOperation = "lighter";
    for (const b of this.bokeh) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y < -b.r * 2) {
        b.y = this.h + b.r;
        b.x = Math.random() * this.w;
      }
      if (b.x < -b.r * 2) b.x = this.w + b.r;
      if (b.x > this.w + b.r * 2) b.x = -b.r;
      c.globalAlpha = b.a;
      c.drawImage(this.bokehSp, b.x - b.r * 2, b.y - b.r * 2, b.r * 4, b.r * 4);
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    c.drawImage(this.overlayFor(), 0, 0, this.w, this.h);
  }

  /** The minimap: the garden's disc, choirs as dots sized by their choir (yours ringed). */
  mini(c: CanvasRenderingContext2D, size: number, leads: VLead[]) {
    c.clearRect(0, 0, size, size);
    const r = size / 2 - 3;
    c.fillStyle = "rgba(14,18,46,0.72)";
    c.beginPath();
    c.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    c.fill();
    c.save();
    c.beginPath();
    c.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    c.clip();
    c.globalAlpha = 0.9;
    c.globalCompositeOperation = "lighter";
    c.drawImage(this.lit, size / 2 - r, size / 2 - r, r * 2, r * 2);
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.restore();
    c.strokeStyle = "rgba(220,228,255,0.25)";
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    c.stroke();
    const SR = this.sr;
    const vw = (this.w / this.zoom / (2 * SR)) * r * 2;
    const vh = (this.h / this.zoom / (2 * SR)) * r * 2;
    c.strokeStyle = "rgba(220,228,255,0.3)";
    c.strokeRect(size / 2 + (this.cx / SR) * r - vw / 2, size / 2 + (this.cy / SR) * r - vh / 2, vw, vh);
    for (const k of leads) {
      if (!k.alive) continue;
      const x = size / 2 + (k.x / SR) * r;
      const y = size / 2 + (k.y / SR) * r;
      c.fillStyle = GLOWS[k.glow % GLOWS.length];
      c.beginPath();
      c.arc(x, y, Math.min(6, 2 + Math.sqrt(k.n) / 4) + (k.you ? 1 : 0), 0, Math.PI * 2);
      c.fill();
      if (k.you) {
        c.strokeStyle = "#fffbe8";
        c.lineWidth = 1.5;
        c.stroke();
      }
    }
  }

  dispose() {
    this.tile = null;
    this.swarms.clear();
  }
}
