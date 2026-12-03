/**
 * Kite Fight's picture, look B "Above the Clouds" (Shoaib picked B, 23 Nov 2026). One 2D canvas: the golden air painted in
 * screen space, a seamless tile of cloud banks below the kites (moving a little slower than they do, for height), the dusk
 * storm past the sky's edge, spools, strings (their shadows on the clouds, then the line; the last NECK of each string is the
 * glass-coated part that is deadly to touch and drawn in glittering gold), tails, kites (pre-drawn sprites from art/kite.ts),
 * names, sparks and pop-ups. The minimap goes on its own small canvas.
 */
import { drawSay } from "../shared/ioSay";
import { playSprite, warmSprite, drawKite, drawShadow, drawTail, PAINTS, mix, type Shape } from "./art/kite";
import { paintCloudTile } from "./art/sky";
import { NECK, R, SP_BASE, SP_MAX, TUMBLE_S } from "./engine";

const SHAPES: Shape[] = ["diamond", "fighter", "hexagon"];
/** How long a kite is in the sky (units). */
export const KITE = 56;
const TILE = 1400;
const PARALLAX = 0.82;
const LIFT = 30;

/** A kite as the picture needs it (offline from the engine, online from the table's snapshots). */
export type VKite = {
  id: number;
  team: number;
  x: number;
  y: number;
  ang: number;
  alive: boolean;
  out: boolean;
  boost: boolean;
  shield: boolean;
  len: number;
  shape: number;
  paint: number;
  label: string;
  you: boolean;
  mate: boolean;
  /** Seconds since it was cut (tumbling), else 0. */
  down: number;
  /** Its string, flat x, y, oldest first, the kite's own spot last. */
  str: number[];
};

type Spark = { x: number; y: number; vx: number; vy: number; t: number; life: number; c: string };
type Pop = { x: number; y: number; t: number; s: string; c: string };
type Tail = { pts: { x: number; y: number }[]; ph: number; at: number };

const TAIL: Record<Shape, { n: number; seg: number; w: number; twin?: boolean }> = {
  diamond: { n: 26, seg: 4.4, w: 3.6 },
  fighter: { n: 8, seg: 3.0, w: 6.4 },
  hexagon: { n: 18, seg: 4.0, w: 3.2, twin: true },
};

export class Renderer {
  c: CanvasRenderingContext2D;
  w = 1;
  h = 1;
  dpr = 1;
  /** Camera: world point at the screen's centre, and pixels (CSS) per unit. */
  cx = 0;
  cy = 0;
  zoom = 0.9;
  /** The sky's radius at this table (a party room without bots flies in a smaller sky). */
  sr = R;
  private tile: HTMLCanvasElement | OffscreenCanvas | null = null;
  private tileScale = 0;
  private sparks: Spark[] = [];
  private pops: Pop[] = [];
  private tails = new Map<string, Tail>();
  private spool: HTMLCanvasElement | null = null;
  private spoolGold: HTMLCanvasElement | null = null;
  private shake = 0;
  lowQ = false;
  /** Keep the zoom as set (covers and guide shots). */
  fixed = false;

  constructor(private canvas: HTMLCanvasElement) {
    const c = canvas.getContext("2d", { alpha: false });
    if (!c) throw new Error("no 2d");
    this.c = c;
  }

  resize(w: number, h: number) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.lowQ ? 1 : 2);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
  }

  /** How much of the sky to show: about 760 units across the short side, a little more as your string grows. */
  wantZoom(len: number) {
    const base = Math.min(this.w, this.h) / (Math.min(this.w, this.h) < 600 ? 540 : 760);
    const far = 1 - Math.min(0.24, len / 9000);
    return Math.max(0.42, Math.min(1.25, base * far * (Math.max(this.w, this.h) > 1100 ? 1.12 : 1)));
  }

  /** Cut, chop or a spool reeled in: sparks at a world point. */
  burst(x: number, y: number, kind: "cut" | "chop" | "eat", color = "#ffd98a") {
    const n = kind === "cut" ? 26 : kind === "chop" ? 12 : 5;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (kind === "eat" ? 30 : 60) + Math.random() * (kind === "cut" ? 220 : 120);
      this.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.45 + Math.random() * 0.4, c: i % 3 ? color : "#fffaf0" });
    }
    if (kind === "cut") this.shake = Math.max(this.shake, 0.5);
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
    const t = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(px, px) : Object.assign(document.createElement("canvas"), { width: px, height: px });
    const c = t.getContext("2d") as CanvasRenderingContext2D;
    paintCloudTile(c, px, px, 20261123, scale);
    this.tile = t;
    this.tileScale = scale;
  }

  private spoolSprite(gold: boolean) {
    const have = gold ? this.spoolGold : this.spool;
    if (have) return have;
    const s = 44;
    const cv = document.createElement("canvas");
    cv.width = cv.height = s;
    const c = cv.getContext("2d")!;
    c.translate(s / 2, s / 2);
    // shadow
    c.fillStyle = "rgba(120,70,80,0.25)";
    c.beginPath();
    c.ellipse(4, 6, 13, 9, 0, 0, Math.PI * 2);
    c.fill();
    // wooden flanges, top and bottom
    const wood = (y: number) => {
      const g = c.createLinearGradient(-12, y - 3, 12, y + 3);
      g.addColorStop(0, "#e9c48c");
      g.addColorStop(1, "#a8723e");
      c.fillStyle = g;
      c.beginPath();
      c.ellipse(0, y, 12, 4.2, 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "rgba(90,50,25,0.55)";
      c.lineWidth = 0.8;
      c.stroke();
    };
    wood(8);
    // the thread wound on the barrel
    const tg = c.createLinearGradient(-9, 0, 9, 0);
    if (gold) {
      tg.addColorStop(0, "#c98a1f");
      tg.addColorStop(0.45, "#ffe08a");
      tg.addColorStop(1, "#b97716");
    } else {
      tg.addColorStop(0, "#d9c9c2");
      tg.addColorStop(0.45, "#fffaf2");
      tg.addColorStop(1, "#c4aea8");
    }
    c.fillStyle = tg;
    c.fillRect(-8.5, -7, 17, 15);
    c.strokeStyle = gold ? "rgba(140,90,10,0.35)" : "rgba(150,120,120,0.35)";
    c.lineWidth = 0.7;
    for (let y = -5; y < 8; y += 2.2) {
      c.beginPath();
      c.moveTo(-8.5, y);
      c.lineTo(8.5, y + 1);
      c.stroke();
    }
    wood(-7);
    // a loose end of thread
    c.strokeStyle = gold ? "#f0c04a" : "#f3e7e0";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(8, 2);
    c.quadraticCurveTo(15, 4, 13, 11);
    c.stroke();
    if (gold) this.spoolGold = cv;
    else this.spool = cv;
    return cv;
  }

  private tailFor(k: VKite, side: number): Tail {
    const key = `${k.id}:${side}`;
    let t = this.tails.get(key);
    const spec = TAIL[SHAPES[k.shape] ?? "diamond"];
    if (!t || t.pts.length !== spec.n) {
      t = { pts: Array.from({ length: spec.n }, () => ({ x: k.x, y: k.y })), ph: Math.random() * 6, at: -1 };
      this.tails.set(key, t);
    }
    return t;
  }

  /** Move a tail's chain after its tie point: follow the leader, with a little lag that the twist rides on. */
  private stepTail(t: Tail, ax: number, ay: number, ang: number, seg: number, dt: number, jump: boolean) {
    const p = t.pts;
    if (jump)
      for (let i = 0; i < p.length; i++) {
        p[i].x = ax - Math.cos(ang) * seg * i;
        p[i].y = ay - Math.sin(ang) * seg * i;
      }
    p[0].x = ax;
    p[0].y = ay;
    t.ph += dt * 7;
    for (let i = 1; i < p.length; i++) {
      // pulled straight back by the wind a touch, so a still tail streams behind
      p[i].x -= Math.cos(ang) * 30 * dt;
      p[i].y -= Math.sin(ang) * 30 * dt;
      const dx = p[i].x - p[i - 1].x;
      const dy = p[i].y - p[i - 1].y;
      const d = Math.hypot(dx, dy) || 1;
      p[i].x = p[i - 1].x + (dx / d) * seg;
      p[i].y = p[i - 1].y + (dy / d) * seg;
    }
  }

  draw(kites: VKite[], sx: Float64Array, sy: Float64Array, o: { T: number; dt: number; follow: VKite | null; play: boolean; len: number; pointer: { x: number; y: number } | null; say?: (id: number) => string | undefined }) {
    const c = this.c;
    const { dt } = o;
    const dpr = this.dpr;
    warmSprite();
    // camera
    const f = o.follow;
    if (f) {
      const k = 1 - Math.exp(-dt * 11);
      this.cx += (f.x - this.cx) * k;
      this.cy += (f.y - this.cy) * k;
      if (Math.hypot(f.x - this.cx, f.y - this.cy) > 900) {
        this.cx = f.x;
        this.cy = f.y;
      }
    }
    const zw = this.wantZoom(o.len);
    if (!this.fixed) this.zoom += (zw - this.zoom) * (1 - Math.exp(-dt * 2));
    const z = this.zoom;
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const sh = this.shake * 7;
    const ox = this.w / 2 - this.cx * z + (sh ? (Math.random() - 0.5) * sh : 0);
    const oy = this.h / 2 - this.cy * z + (sh ? (Math.random() - 0.5) * sh : 0);
    const S = (wx: number) => wx * z + ox;
    const Sy = (wy: number) => wy * z + oy;
    const vx0 = (0 - ox) / z - 120;
    const vx1 = (this.w - ox) / z + 120;
    const vy0 = (0 - oy) / z - 120;
    const vy1 = (this.h - oy) / z + 120;
    const inView = (x: number, y: number, pad = 0) => x > vx0 - pad && x < vx1 + pad && y > vy0 - pad && y < vy1 + pad;

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    // the air: low sun in the upper left
    const air = c.createLinearGradient(0, 0, this.w * 0.35, this.h);
    air.addColorStop(0, "#fad5a2");
    air.addColorStop(0.5, "#f4b48a");
    air.addColorStop(1, "#e3988a");
    c.fillStyle = air;
    c.fillRect(0, 0, this.w, this.h);
    const sun = c.createRadialGradient(this.w * 0.06, this.h * 0.02, 0, this.w * 0.06, this.h * 0.02, Math.max(this.w, this.h) * 0.85);
    sun.addColorStop(0, "rgba(255,246,220,0.8)");
    sun.addColorStop(0.4, "rgba(255,226,170,0.25)");
    sun.addColorStop(1, "rgba(255,214,160,0)");
    c.fillStyle = sun;
    c.fillRect(0, 0, this.w, this.h);

    // the clouds below, a little slower than the kites
    const ts = Math.min(1.5, Math.max(0.5, z * dpr * PARALLAX * (this.lowQ ? 0.7 : 1)));
    // re-bake only when the clouds need more detail than the tile has (a sharper tile drawn smaller looks the same): a re-bake
    // blurs the whole tile again, which froze phones when the quality dropped or the zoom eased out mid-flight
    if (!this.tile || ts > this.tileScale * 1.35) this.bakeTile(Math.round(ts * 4) / 4);
    if (this.tile) {
      const zt = z * PARALLAX;
      const tw = TILE * zt;
      const px = this.w / 2 - this.cx * zt;
      const py = this.h / 2 - this.cy * zt;
      const sx0 = ((px % tw) + tw) % tw - tw;
      const sy0 = ((py % tw) + tw) % tw - tw;
      for (let y = sy0; y < this.h; y += tw) for (let x = sx0; x < this.w; x += tw) c.drawImage(this.tile as CanvasImageSource, x, y, tw + 0.5, tw + 0.5);
    }

    // the storm past the edge of the sky
    const er = c.createRadialGradient(S(0), Sy(0), (this.sr - 260) * z, S(0), Sy(0), (this.sr + 80) * z);
    er.addColorStop(0, "rgba(96,60,104,0)");
    er.addColorStop(0.7, "rgba(96,60,104,0.35)");
    er.addColorStop(1, "rgba(70,40,82,0.72)");
    c.fillStyle = er;
    c.fillRect(0, 0, this.w, this.h);

    // spools: bob a little
    const spS = Math.max(16, 36 * z);
    for (let k = 0; k < SP_MAX; k++) {
      const x = sx[k];
      const y = sy[k];
      if (Number.isNaN(x) || !inView(x, y)) continue;
      const gold = k >= SP_BASE;
      const b = Math.sin(o.T * 2.4 + k) * 2;
      c.drawImage(this.spoolSprite(gold), S(x) - spS / 2, Sy(y + b) - spS / 2, spS, spS);
    }

    // strings: shadows on the clouds first, then the lines
    const lw = Math.max(1, 1.6 * z);
    for (const pass of [0, 1, 2] as const) {
      for (const k of kites) {
        if (k.out || k.str.length < 4) continue;
        const s = k.str;
        const fade = k.alive ? (k.shield ? 0.45 : 1) : Math.max(0, 1 - k.down / TUMBLE_S);
        if (fade <= 0.02) continue;
        // which points lie in the neck (path length from the kite)
        let neckAt = s.length - 2;
        let run = 0;
        for (let i = s.length - 2; i >= 2; i -= 2) {
          run += Math.hypot(s[i] - s[i - 2], s[i + 1] - s[i - 1]);
          if (run > NECK) break;
          neckAt = i - 2;
        }
        const pt = PAINTS[k.paint % PAINTS.length];
        c.lineCap = "round";
        c.lineJoin = "round";
        if (pass === 0) {
          c.globalAlpha = 0.16 * fade;
          c.strokeStyle = "#6a3c52";
          c.lineWidth = lw * 1.6;
          c.beginPath();
          for (let i = 0; i < s.length; i += 2) {
            const X = S(s[i] + LIFT * 0.6);
            const Y = Sy(s[i + 1] + LIFT * 0.8);
            if (i) c.lineTo(X, Y);
            else c.moveTo(X, Y);
          }
          c.stroke();
        } else if (pass === 1) {
          // the cotton line, tinted by its kite, with a pale glow so it reads against the clouds
          c.globalAlpha = 0.42 * fade;
          c.strokeStyle = k.you ? "rgba(255,244,214,1)" : "rgba(255,250,240,1)";
          c.lineWidth = lw * (k.you ? 4.2 : 3.2);
          c.beginPath();
          for (let i = 0; i <= neckAt; i += 2) (i ? c.lineTo : c.moveTo).call(c, S(s[i]), Sy(s[i + 1]));
          c.stroke();
          c.globalAlpha = 0.95 * fade;
          c.strokeStyle = mix(pt.base, "#ffffff", k.paint === 6 ? 0 : 0.35);
          if (k.paint === 6) c.strokeStyle = "#c9b38a";
          c.lineWidth = lw;
          c.beginPath();
          for (let i = 0; i <= neckAt; i += 2) (i ? c.lineTo : c.moveTo).call(c, S(s[i]), Sy(s[i + 1]));
          c.stroke();
        } else {
          // the neck: glass-coated line, glittering gold (the part that loses the kite)
          c.globalAlpha = 0.5 * fade;
          c.strokeStyle = "#ffe7a8";
          c.lineWidth = lw * 5;
          c.beginPath();
          for (let i = neckAt; i < s.length; i += 2) (i > neckAt ? c.lineTo : c.moveTo).call(c, S(s[i]), Sy(s[i + 1]));
          c.stroke();
          c.globalAlpha = fade;
          c.strokeStyle = "#d49a2c";
          c.lineWidth = lw * 1.5;
          c.stroke();
          // glints along it
          c.fillStyle = "#fffbe8";
          for (let i = neckAt; i < s.length - 2; i += 4) {
            const tw = Math.sin(o.T * 9 + i * 1.7);
            if (tw < 0.55) continue;
            c.globalAlpha = (tw - 0.55) * 2 * fade;
            c.beginPath();
            c.arc(S(s[i]), Sy(s[i + 1]), lw * 1.3, 0, Math.PI * 2);
            c.fill();
          }
        }
      }
    }
    c.globalAlpha = 1;

    // kites: shadow, tails, sprite
    const spSize = KITE * z * dpr;
    for (const k of kites) {
      if (k.out) continue;
      if (!inView(k.x, k.y, 200)) continue;
      const shape = SHAPES[k.shape] ?? "diamond";
      const { sp, k: sk } = playSprite(shape, k.paint, spSize);
      const tum = k.alive ? 0 : Math.min(1, k.down / TUMBLE_S);
      const sc = 1 - tum * 0.55;
      const ang = k.ang + Math.PI / 2;
      const X = S(k.x);
      const Y = Sy(k.y);
      c.save();
      c.globalAlpha = 1 - tum * tum;
      // shadow on the clouds (falls closer as a cut kite drops)
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      drawShadow(c, sp, X * dpr, Y * dpr, ang, LIFT * z * dpr * (1 - tum * 0.7), 0.24, sk);
      c.restore();
      // tails
      const spec = TAIL[shape];
      const ties = spec.twin ? [-0.32, 0.32] : [0];
      ties.forEach((dx, side) => {
        const t = this.tailFor(k, side);
        // tie point in the kite's frame: back along its heading, out to the side for twin streamers
        const back = KITE * (spec.twin ? 0.25 : 0.5);
        const tx = k.x - Math.cos(k.ang) * back - Math.sin(k.ang) * dx * KITE;
        const ty = k.y - Math.sin(k.ang) * back + Math.cos(k.ang) * dx * KITE;
        const jump = t.at < 0 || Math.hypot(t.pts[0].x - tx, t.pts[0].y - ty) > 80;
        t.at = 0;
        this.stepTail(t, tx, ty, k.ang, spec.seg * (k.boost ? 1.12 : 1), dt, jump);
        // flutter: a sideways wave that grows down the tail
        const pts = t.pts.map((p, i) => {
          const wv = Math.sin(t.ph - i * 0.7) * i * 0.35 * (k.boost ? 1.4 : 1);
          return { x: S(p.x - Math.sin(k.ang) * wv), y: Sy(p.y + Math.cos(k.ang) * wv) };
        });
        c.save();
        c.setTransform(1, 0, 0, 1, 0, 0);
        drawTail(c, pts.map((p) => ({ x: p.x * dpr, y: p.y * dpr })), spec.w * z * dpr, k.paint, t.ph * 0.6, shape);
        c.restore();
      });
      // the kite itself (spins and shrinks as it falls away)
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.translate(X * dpr, Y * dpr);
      c.scale(sc, sc);
      drawKite(c, sp, 0, 0, ang, k.alive ? 0.5 + 0.5 * Math.sin(o.T * 5 + k.id) : 0, sk);
      c.restore();
      // a shielded kite glows softly
      if (k.alive && k.shield) {
        c.strokeStyle = `rgba(255,250,235,${0.35 + 0.25 * Math.sin(o.T * 8)})`;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(X, Y, KITE * 0.72 * z, 0, Math.PI * 2);
        c.stroke();
      }
    }

    // names
    c.font = `700 ${Math.round(Math.max(11, 13 * Math.min(1.1, z + 0.2)))}px Gabarito, system-ui, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const k of kites) {
      if (!k.alive || !k.label || !inView(k.x, k.y)) continue;
      const X = S(k.x);
      const Y = Sy(k.y) - KITE * 0.78 * z - 10;
      const tw = c.measureText(k.label).width + 16;
      c.fillStyle = k.you ? "rgba(44,26,40,0.86)" : k.mate ? "rgba(255,255,255,0.92)" : "rgba(255,250,244,0.78)";
      c.beginPath();
      c.roundRect(X - tw / 2, Y - 10, tw, 20, 10);
      c.fill();
      if (k.mate) {
        c.strokeStyle = "#ef6f4f";
        c.lineWidth = 1.5;
        c.stroke();
      }
      c.fillStyle = k.you ? "#fff4e0" : "#4a2e3a";
      c.fillText(k.label, X, Y + 0.5);
      const said = o.say?.(k.id);
      if (said) drawSay(c, X, Y - 12, said, { bg: "#fff8ee", ink: "#4a2516", line: "#b83d1a", font: "700 13px Gabarito, system-ui, sans-serif" });
    }

    // sparks and pop-ups
    for (const p of this.sparks) {
      p.t += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.92;
      p.vy *= 0.92;
      const a = 1 - p.t / p.life;
      if (a <= 0) continue;
      c.globalAlpha = a;
      c.fillStyle = p.c;
      c.beginPath();
      c.arc(S(p.x), Sy(p.y), Math.max(1.2, 2.6 * z * a), 0, Math.PI * 2);
      c.fill();
    }
    this.sparks = this.sparks.filter((p) => p.t < p.life);
    c.font = `800 ${Math.round(Math.max(15, 20 * Math.min(1.1, z + 0.2)))}px Gabarito, system-ui, sans-serif`;
    for (const p of this.pops) {
      p.t += dt;
      const a = Math.min(1, 3 - p.t * 2);
      if (a <= 0) continue;
      c.globalAlpha = a;
      const X = S(p.x);
      const Y = Sy(p.y) - p.t * 34;
      c.lineWidth = 4;
      c.strokeStyle = "rgba(255,250,240,0.9)";
      c.strokeText(p.s, X, Y);
      c.fillStyle = p.c;
      c.fillText(p.s, X, Y);
    }
    this.pops = this.pops.filter((p) => p.t < 1.5);
    c.globalAlpha = 1;

    // your steering line: where the pointer asks you to head
    if (o.play && o.pointer && f?.alive) {
      c.strokeStyle = "rgba(255,255,255,0.35)";
      c.setLineDash([4, 6]);
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(S(f.x), Sy(f.y));
      c.lineTo(o.pointer.x, o.pointer.y);
      c.stroke();
      c.setLineDash([]);
    }
    // forget tails of kites that have gone
    if (this.tails.size > 64) for (const key of [...this.tails.keys()]) if (!kites[Number(key.split(":")[0])]?.alive) this.tails.delete(key);
  }

  /** The minimap: the sky's disc, kites as dots (yours bigger, your partner ringed). */
  mini(c: CanvasRenderingContext2D, size: number, kites: VKite[]) {
    c.clearRect(0, 0, size, size);
    const r = size / 2 - 3;
    c.fillStyle = "rgba(255,248,236,0.75)";
    c.beginPath();
    c.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "rgba(160,100,110,0.45)";
    c.lineWidth = 1.5;
    c.stroke();
    // the view
    const SR = this.sr;
    const vw = (this.w / this.zoom / (2 * SR)) * r * 2;
    const vh = (this.h / this.zoom / (2 * SR)) * r * 2;
    c.strokeStyle = "rgba(90,60,80,0.4)";
    c.strokeRect(size / 2 + (this.cx / SR) * r - vw / 2, size / 2 + (this.cy / SR) * r - vh / 2, vw, vh);
    for (const k of kites) {
      if (!k.alive) continue;
      const x = size / 2 + (k.x / SR) * r;
      const y = size / 2 + (k.y / SR) * r;
      c.fillStyle = PAINTS[k.paint % PAINTS.length].base;
      c.beginPath();
      c.arc(x, y, k.you ? 4.5 : 2.6, 0, Math.PI * 2);
      c.fill();
      if (k.you || k.mate) {
        c.strokeStyle = k.you ? "#2c1a28" : "#ef6f4f";
        c.lineWidth = 1.4;
        c.stroke();
      }
    }
  }

  /** Screen point (CSS px in the canvas) → world. */
  toWorld(x: number, y: number) {
    return { x: (x - this.w / 2) / this.zoom + this.cx, y: (y - this.h / 2) / this.zoom + this.cy };
  }

  dispose() {
    this.tile = null;
    this.tails.clear();
  }
}
