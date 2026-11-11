/**
 * Draw Together's painter (browser only). Renders the painting log onto canvases with stamped brush tips:
 * soft and hard round tips, a grainy pencil and crayon tip, oil bristles, a flat calligraphy nib, glow and
 * sparkles. Wet brushes (watercolour, oil, the blender) drag the paint that is already on the canvas, so
 * colours mix like real paint. Everything is seeded from the stroke itself, so both screens paint the same.
 *
 * Canvases: `base` is the finished painting (every op the table has put in order), `work` is base plus
 * your strokes still on their way to the table plus the stroke you're drawing, `temp` holds one stroke
 * before it is laid down. `cov` remembers whose paint is on top where (half size), so an eraser can leave
 * a partner's paint alone when they asked for that.
 */
import { CHECK_EVERY, CHECKS_KEPT, decodePts, mirrorCopies, type Head, type Op, type PaperId, type StrokeOp } from "./engine";

type Pt = { x: number; y: number; p: number };
type C2 = CanvasRenderingContext2D;

const mk = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c;
};
/**
 * Every canvas the painter works in is kept in main memory (willReadFrequently). Mixing them with canvases on the
 * graphics card made each brush dab wait for the card to copy pixels back, hundreds of times per stroke, which froze
 * the whole browser on fast PCs. Only the canvases on screen (in DrawTogether) are on the graphics card.
 */
const ctx2 = (c: HTMLCanvasElement) => c.getContext("2d", { willReadFrequently: true })!;

/** A small seeded random generator, so sparkles and bristles land the same on every screen. */
export function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hexRgb = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const rgbHex = (r: number, g: number, b: number) => "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const lighten = (c: string, k: number) => {
  const [r, g, b] = hexRgb(c);
  return rgbHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k);
};

/* ---------------- paper tooth ---------------- */

let toothTile: HTMLCanvasElement | null = null;
/** 256×256 paper texture: alpha is high in the valleys of the paper, where dry media skip. */
export function tooth(): HTMLCanvasElement {
  if (toothTile) return toothTile;
  const S = 256;
  const c = mk(S, S);
  const g = ctx2(c);
  const r = seeded("paper-tooth");
  const img = g.createImageData(S, S);
  // two octaves of value noise, tiling
  const grid = (n: number) => Array.from({ length: n * n }, () => r());
  const g1 = grid(64), g2 = grid(16);
  const at = (gr: number[], n: number, x: number, y: number) => {
    const fx = (x / S) * n, fy = (y / S) * n;
    const x0 = Math.floor(fx), y0 = Math.floor(fy);
    const tx = fx - x0, ty = fy - y0;
    const v = (i: number, j: number) => gr[((j + n) % n) * n + ((i + n) % n)];
    const a = v(x0, y0) + (v(x0 + 1, y0) - v(x0, y0)) * tx;
    const b = v(x0, y0 + 1) + (v(x0 + 1, y0 + 1) - v(x0, y0 + 1)) * tx;
    return a + (b - a) * ty;
  };
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const n = at(g1, 64, x, y) * 0.65 + at(g2, 16, x, y) * 0.35;
      const v = Math.max(0, Math.min(1, (n - 0.42) * 2.6));
      const k = (y * S + x) * 4;
      img.data[k] = img.data[k + 1] = img.data[k + 2] = 255;
      img.data[k + 3] = Math.round(v * 255);
    }
  g.putImageData(img, 0, 0);
  toothTile = c;
  return c;
}

/* ---------------- tips ---------------- */

type TipKind = "round" | "grain" | "bristle" | "nib";
const tipCache = new Map<string, HTMLCanvasElement>();
/** Tip size buckets: steps of about 19%, so a tip is never scaled up much. */
const bucket = (d: number) => Math.min(320, Math.max(4, Math.round(Math.pow(1.19, Math.ceil(Math.log(Math.max(4, d)) / Math.log(1.19))))));

function tip(kind: TipKind, hard: number, d: number): HTMLCanvasElement {
  const D = bucket(d);
  const hq = Math.round(hard * 10) / 10;
  const key = `${kind}:${hq}:${D}`;
  const hit = tipCache.get(key);
  if (hit) return hit;
  const c = mk(D, D);
  const g = ctx2(c);
  const r = D / 2;
  if (kind === "nib") {
    g.translate(r, r);
    g.rotate(-Math.PI / 4);
    g.beginPath();
    g.ellipse(0, 0, r * 0.98, r * 0.22, 0, 0, Math.PI * 2);
    g.fillStyle = "#fff";
    g.fill();
  } else {
    const grad = g.createRadialGradient(r, r, 0, r, r, r);
    const inner = Math.min(0.97, Math.max(0, hq));
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(inner, "rgba(255,255,255,1)");
    grad.addColorStop(Math.min(1, inner + 0.02 + (1 - inner) * 0.98), "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, D, D);
    if (kind === "grain") {
      const rnd = seeded(key);
      g.globalCompositeOperation = "destination-out";
      for (let i = 0; i < D * D * 0.18; i++) {
        g.globalAlpha = 0.3 + rnd() * 0.7;
        g.fillRect(Math.floor(rnd() * D), Math.floor(rnd() * D), 1, 1);
      }
    }
    if (kind === "bristle") {
      // streaks across the tip (the bristles), turned along the stroke when stamped
      const rnd = seeded(key);
      g.globalCompositeOperation = "destination-out";
      for (let y = 0; y < D; y += Math.max(1, D / 26)) {
        g.globalAlpha = rnd() * 0.75;
        g.fillRect(0, y, D, Math.max(1, (D / 26) * (0.3 + rnd() * 0.6)));
      }
    }
  }
  tipCache.set(key, c);
  if (tipCache.size > 300) tipCache.delete(tipCache.keys().next().value!);
  return c;
}

/** Tips in a colour, shared by every stroke (a stroke used to make its own, a few new canvases per stroke). */
const tintCache = new Map<string, HTMLCanvasElement>();
function tinted(_cache: unknown, kind: TipKind, hard: number, d: number, color: string) {
  const base = tip(kind, hard, d);
  const key = `${base.width}:${kind}:${Math.round(hard * 10)}:${color}`;
  let c = tintCache.get(key);
  if (c) {
    // most recently used last, so the oldest goes first when the cache is full
    tintCache.delete(key);
    tintCache.set(key, c);
    return c;
  }
  c = mk(base.width, base.height);
  const g = ctx2(c);
  g.drawImage(base, 0, 0);
  g.globalCompositeOperation = "source-in";
  g.fillStyle = color;
  g.fillRect(0, 0, c.width, c.height);
  tintCache.set(key, c);
  if (tintCache.size > 240) tintCache.delete(tintCache.keys().next().value!);
  return c;
}

/* ---------------- brushes ---------------- */

type Def = {
  tip: TipKind;
  /** Hardness from the softness setting (0 = soft, 1 = hard edge). */
  hard: (h: number) => number;
  /** Distance between stamps, as a share of the tip's diameter. */
  spacing: number;
  /** Size multiplier from pressure. */
  size: (p: number) => number;
  /** Stamp opacity into the stroke. */
  alpha: (hd: Head, p: number) => number;
  /** "temp": the stroke builds up on its own layer, then is laid down; "direct": stamps go straight onto the painting. */
  mode: "temp" | "direct";
  /** How a temp stroke is laid down. */
  op?: GlobalCompositeOperation;
  /** Wet: share of the paint under the tip that is dragged along (0–1, times the wetness setting). */
  pickup?: number;
  /** Least paper grain this brush always shows. */
  minGrain?: number;
  /** Turn the tip along the stroke. */
  turn?: boolean;
};

const DEFS: Partial<Record<Head["b"], Def>> = {
  pencil: { tip: "grain", hard: () => 0.85, spacing: 0.18, size: (p) => 0.55 + 0.45 * p, alpha: (_hd, p) => 0.45 + 0.4 * p, mode: "temp", minGrain: 35 },
  ink: { tip: "round", hard: (h) => 0.95 - h / 220, spacing: 0.07, size: (p) => 0.2 + 0.8 * p, alpha: () => 1, mode: "temp" },
  marker: { tip: "round", hard: (h) => 0.9 - h / 300, spacing: 0.08, size: () => 1, alpha: () => 1, mode: "temp", op: "source-over" },
  water: { tip: "round", hard: (h) => 0.55 - h / 220, spacing: 0.1, size: (p) => 0.7 + 0.3 * p, alpha: (hd) => 0.1 + (hd.o / 100) * 0.18, mode: "temp", pickup: 0.2 },
  oil: { tip: "bristle", hard: () => 0.8, spacing: 0.09, size: (p) => 0.75 + 0.25 * p, alpha: (hd) => (hd.o / 100) * (0.6 - (hd.wet / 100) * 0.3), mode: "direct", pickup: 0.85, turn: true },
  crayon: { tip: "grain", hard: () => 0.9, spacing: 0.14, size: (p) => 0.8 + 0.2 * p, alpha: () => 0.9, mode: "temp", minGrain: 55 },
  air: { tip: "round", hard: () => 0, spacing: 0.07, size: (p) => 0.6 + 0.4 * p, alpha: (_hd, p) => 0.035 + 0.04 * p, mode: "temp" },
  soft: { tip: "round", hard: (h) => 0.7 - h / 150, spacing: 0.08, size: (p) => 0.5 + 0.5 * p, alpha: (_hd, p) => 0.3 + 0.3 * p, mode: "temp" },
  calli: { tip: "nib", hard: () => 1, spacing: 0.05, size: (p) => 0.6 + 0.4 * p, alpha: () => 1, mode: "temp" },
  blend: { tip: "round", hard: () => 0.2, spacing: 0.08, size: () => 1, alpha: () => 0, mode: "direct", pickup: 1 },
  eraser: { tip: "round", hard: (h) => 0.95 - h / 110, spacing: 0.08, size: (p) => 0.6 + 0.4 * p, alpha: () => 1, mode: "temp" },
};

/** What a stroke does to the canvas around it (for redraws): its bounding box. */
type Box = { x0: number; y0: number; x1: number; y1: number };

/**
 * Paints one stroke, a few points at a time: the same code paints your live stroke, the stroke you get
 * from the table and the strokes replayed after an undo.
 */
export class StrokePainter {
  private def: Def | null;
  private last: Pt | null = null;
  private carry = 0;
  private dist = 0;
  private tints = new Map<string, HTMLCanvasElement>();
  private rnd: () => number;
  private dabC: HTMLCanvasElement;
  private dabG: C2;
  readonly box: Box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  private footPath: Path2D | null = null;

  constructor(
    private P: Painting,
    readonly hd: Head,
    private seed: string,
    private target: C2,
    /** Total length of the stroke when known (finished strokes), for the tapered end. */
    private total: number | null,
    /** The stroke's own layer (replays and your live stroke each have one). */
    readonly layer: C2,
  ) {
    this.def = DEFS[hd.b] ?? null;
    this.rnd = seeded(seed);
    this.dabC = P.dab;
    this.dabG = P.dabG;
  }

  get usesTemp() {
    return this.hd.b === "neon" || this.hd.b === "eraser" || this.def?.mode === "temp";
  }

  private grow(x: number, y: number, r: number) {
    const b = this.box;
    b.x0 = Math.min(b.x0, x - r);
    b.y0 = Math.min(b.y0, y - r);
    b.x1 = Math.max(b.x1, x + r);
    b.y1 = Math.max(b.y1, y + r);
  }

  private taper(at: number) {
    if (!this.hd.tp) return 1;
    const L = Math.max(24, this.hd.w * 2.5);
    let k = Math.min(1, 0.15 + at / L);
    if (this.total !== null) k = Math.min(k, 0.15 + (this.total - at) / L);
    return Math.max(0.1, Math.min(1, k));
  }

  /** Feed more points. */
  add(pts: Pt[]) {
    if (!pts.length) return;
    const hd = this.hd;
    if (hd.b === "neon") return this.neon(pts);
    if (hd.b === "sparkle") return this.sparkle(pts);
    const def = this.def;
    if (!def) return;
    this.footPath ??= new Path2D();
    for (const q of pts) {
      if (!this.last) {
        this.last = q;
        this.stamp(q.x, q.y, q.p, 0, q.x, q.y);
        continue;
      }
      const a = this.last;
      const dx = q.x - a.x, dy = q.y - a.y;
      const seg = Math.hypot(dx, dy);
      if (seg < 0.01) continue;
      const ang = Math.atan2(dy, dx);
      let t = 0;
      let px = a.x, py = a.y;
      for (;;) {
        const pAt = a.p + (q.p - a.p) * t;
        const step = Math.max(0.5, (hd.w * def.size(pAt) * this.taper(this.dist + t * seg)) * def.spacing);
        const need = step - this.carry;
        if (t * seg + need > seg) {
          this.carry += seg - t * seg;
          break;
        }
        t += need / seg;
        this.carry = 0;
        const x = a.x + dx * t, y = a.y + dy * t;
        this.stamp(x, y, a.p + (q.p - a.p) * t, ang, px, py);
        px = x;
        py = y;
      }
      this.dist += seg;
      this.last = q;
    }
    this.flushFoot();
  }

  private stamp(x: number, y: number, p: number, ang: number, lx: number, ly: number) {
    const def = this.def!;
    const hd = this.hd;
    const d = Math.max(1, hd.w * def.size(p) * this.taper(this.dist));
    const r = d / 2;
    this.grow(x, y, r + 2);
    if (hd.b !== "eraser") {
      this.footPath!.moveTo(x / 2 + r / 2, y / 2);
      this.footPath!.arc(x / 2, y / 2, r / 2, 0, Math.PI * 2);
    }
    const tgt = this.target;
    // wet: drag the paint under the tip from the last stamp to here
    if (def.pickup && (hd.wet > 0 || hd.b === "blend") && (lx !== x || ly !== y)) {
      const k = hd.b === "blend" ? def.pickup * (hd.o / 100) * 0.9 : def.pickup * (hd.wet / 100);
      if (k > 0.01) {
        const D = Math.ceil(d) + 2;
        const sm = this.P.smudge(D);
        const sg = this.P.smudgeG;
        sg.globalCompositeOperation = "copy";
        sg.globalAlpha = 1;
        sg.drawImage(tgt.canvas, lx - D / 2, ly - D / 2, D, D, 0, 0, D, D);
        sg.globalCompositeOperation = "destination-in";
        sg.drawImage(tip("round", 0.25, D), 0, 0, D, D);
        tgt.globalAlpha = k;
        tgt.globalCompositeOperation = "source-over";
        tgt.drawImage(sm, 0, 0, D, D, x - D / 2, y - D / 2, D, D);
        tgt.globalAlpha = 1;
      }
    }
    if (hd.b === "blend") return;
    const a = def.alpha(hd, p);
    if (a <= 0) return;
    const color = hd.b === "eraser" ? "#000000" : hd.c;
    const t = tinted(this.tints, def.tip, def.hard(hd.h), d, color);
    const into = def.mode === "temp" ? this.layer : tgt;
    const grain = Math.max(def.minGrain ?? 0, hd.g) / 100;
    let src: CanvasImageSource = t;
    let sw = t.width;
    if (grain > 0.02 && hd.b !== "eraser") {
      // the paper's tooth, fixed to the canvas, so overlapping stamps fill the grain in slowly like real pencil
      const D = Math.ceil(d) + 2;
      if (this.dabC.width < D || this.dabC.height < D) {
        this.dabC.width = Math.max(this.dabC.width, D);
        this.dabC.height = Math.max(this.dabC.height, D);
      }
      const g = this.dabG;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = "copy";
      g.globalAlpha = 1;
      g.drawImage(t, 0, 0, t.width, t.height, 0, 0, D, D);
      g.globalCompositeOperation = "destination-out";
      g.globalAlpha = Math.min(1, grain * 1.05);
      const pat = this.P.toothPattern(g);
      pat.setTransform(new DOMMatrix([1, 0, 0, 1, -(x - D / 2), -(y - D / 2)]));
      g.fillStyle = pat;
      g.fillRect(0, 0, D, D);
      src = this.dabC;
      sw = D;
      into.globalAlpha = a;
      into.globalCompositeOperation = "source-over";
      into.drawImage(src, 0, 0, sw, sw, x - D / 2, y - D / 2, D, D);
      into.globalAlpha = 1;
      return;
    }
    into.globalAlpha = a;
    into.globalCompositeOperation = "source-over";
    if (def.turn) {
      into.save();
      into.translate(x, y);
      into.rotate(ang);
      into.drawImage(src, -r, -r, d, d);
      into.restore();
    } else into.drawImage(src, x - r, y - r, d, d);
    into.globalAlpha = 1;
  }

  private flushFoot() {
    if (!this.footPath) return;
    const f = this.P.footG;
    f.fillStyle = "#000";
    f.fill(this.footPath);
    this.footPath = new Path2D();
  }

  private neon(pts: Pt[]) {
    const g = this.layer;
    const hd = this.hd;
    const f = this.P.footG;
    g.lineCap = "round";
    g.lineJoin = "round";
    for (const q of pts) {
      const a = this.last ?? q;
      this.grow(q.x, q.y, hd.w * 1.4);
      f.beginPath();
      f.arc(q.x / 2, q.y / 2, (hd.w * 0.6) / 2, 0, Math.PI * 2);
      f.fill();
      const lw = Math.max(1, hd.w * 0.42 * (0.6 + 0.4 * q.p) * this.taper(this.dist));
      g.globalAlpha = 1;
      g.globalCompositeOperation = "destination-over";
      g.shadowColor = hd.c;
      g.shadowBlur = hd.w * 0.9;
      g.strokeStyle = hd.c;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(q.x + 0.01, q.y);
      g.stroke();
      g.shadowBlur = 0;
      g.globalCompositeOperation = "source-over";
      g.strokeStyle = lighten(hd.c, 0.75);
      g.lineWidth = lw * 0.38;
      g.stroke();
      this.dist += Math.hypot(q.x - a.x, q.y - a.y);
      this.last = q;
    }
  }

  private sparkle(pts: Pt[]) {
    const hd = this.hd;
    const g = this.target;
    const f = this.P.footG;
    for (const q of pts) {
      const a = this.last ?? q;
      const seg = Math.hypot(q.x - a.x, q.y - a.y);
      this.carry += seg;
      const step = Math.max(3, hd.w * 0.55);
      while (this.carry >= step || !this.last) {
        this.carry = this.last ? this.carry - step : 0;
        const t = seg > 0 ? 1 - this.carry / seg : 1;
        const cx = a.x + (q.x - a.x) * Math.max(0, Math.min(1, t)), cy = a.y + (q.y - a.y) * Math.max(0, Math.min(1, t));
        for (let k = 0; k < 3; k++) {
          const ang = this.rnd() * Math.PI * 2, rr = this.rnd() * hd.w * 0.6;
          const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
          const s = hd.w * (0.08 + this.rnd() * 0.22);
          this.grow(x, y, s * 2);
          g.globalAlpha = (hd.o / 100) * (0.55 + this.rnd() * 0.45);
          g.globalCompositeOperation = "source-over";
          g.fillStyle = lighten(hd.c, this.rnd() * 0.65);
          g.beginPath();
          if (this.rnd() < 0.45) {
            // a four-point star
            g.moveTo(x, y - s * 1.6);
            g.quadraticCurveTo(x, y, x + s * 1.6, y);
            g.quadraticCurveTo(x, y, x, y + s * 1.6);
            g.quadraticCurveTo(x, y, x - s * 1.6, y);
            g.quadraticCurveTo(x, y, x, y - s * 1.6);
          } else g.arc(x, y, s * 0.6, 0, Math.PI * 2);
          g.fill();
          f.beginPath();
          f.arc(x / 2, y / 2, s, 0, Math.PI * 2);
          f.fill();
        }
        g.globalAlpha = 1;
        if (!this.last) break;
      }
      this.last = q;
    }
  }

  /** Strength and blend of laying the stroke layer down. */
  layAlpha() {
    const hd = this.hd;
    if (hd.b === "eraser") return 1;
    // watercolour: a see-through glaze that builds up as you go over it (not multiplied, so purple shows over orange)
    if (hd.b === "water") return 0.4 + (hd.o / 100) * 0.6;
    if (hd.b === "marker") return (hd.o / 100) * 0.92;
    return hd.o / 100;
  }
  layOp(): GlobalCompositeOperation {
    if (this.hd.b === "eraser") return "destination-out";
    return this.def?.op ?? "source-over";
  }
}

/** What paints a stroke: one StrokePainter, or one per copy when the stroke is mirrored. */
export type Painter = {
  readonly hd: Head;
  readonly layer: C2;
  readonly box: Box;
  readonly usesTemp: boolean;
  add(pts: Pt[]): void;
  layAlpha(): number;
  layOp(): GlobalCompositeOperation;
};

/** A stroke and its mirrored copies, painted together into the same layer. */
export class GroupPainter implements Painter {
  private parts: { sp: StrokePainter; f: (x: number, y: number) => [number, number] }[];
  constructor(private P: Painting, readonly hd: Head, seed: string, target: C2, total: number | null, readonly layer: C2) {
    this.parts = mirrorCopies(hd.m, P.W, P.H).map((f, k) => ({ sp: new StrokePainter(P, hd, k ? `${seed}:${k}` : seed, target, total, layer), f }));
  }
  get box(): Box {
    const b: Box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const { sp } of this.parts) {
      b.x0 = Math.min(b.x0, sp.box.x0);
      b.y0 = Math.min(b.y0, sp.box.y0);
      b.x1 = Math.max(b.x1, sp.box.x1);
      b.y1 = Math.max(b.y1, sp.box.y1);
    }
    return b;
  }
  get usesTemp() {
    return this.parts[0].sp.usesTemp;
  }
  add(pts: Pt[]) {
    if (pts.length) this.P.dirty = true;
    for (const { sp, f } of this.parts)
      sp.add(
        pts.map((q) => {
          const [x, y] = f(q.x, q.y);
          return { x, y, p: q.p };
        }),
      );
  }
  layAlpha() {
    return this.parts[0].sp.layAlpha();
  }
  layOp() {
    return this.parts[0].sp.layOp();
  }
}

/* ---------------- flood fill ---------------- */

function fillMask(img: ImageData, sx: number, sy: number, tol: number): { mask: Uint8Array; box: Box } | null {
  const { width: W, height: H, data } = img;
  const x0 = Math.floor(sx), y0 = Math.floor(sy);
  if (x0 < 0 || y0 < 0 || x0 >= W || y0 >= H) return null;
  const k0 = (y0 * W + x0) * 4;
  const r0 = data[k0], g0 = data[k0 + 1], b0 = data[k0 + 2], a0 = data[k0 + 3];
  const T = (tol / 100) * 160;
  const like = (k: number) => {
    const da = data[k + 3] - a0;
    // transparent pixels match each other whatever their (invisible) colour
    if (a0 < 8 && data[k + 3] < 8) return true;
    const dr = data[k] - r0, dg = data[k + 1] - g0, db = data[k + 2] - b0;
    return Math.sqrt(dr * dr + dg * dg + db * db + da * da) <= T;
  };
  const mask = new Uint8Array(W * H);
  const stack = [x0, y0];
  const box: Box = { x0: x0, y0: y0, x1: x0, y1: y0 };
  while (stack.length) {
    const y = stack.pop()!, x = stack.pop()!;
    let l = x;
    while (l >= 0 && !mask[y * W + l] && like((y * W + l) * 4)) l--;
    l++;
    let r = x;
    while (r < W && !mask[y * W + r] && like((y * W + r) * 4)) r++;
    r--;
    if (r < l) continue;
    for (let i = l; i <= r; i++) mask[y * W + i] = 1;
    box.x0 = Math.min(box.x0, l);
    box.x1 = Math.max(box.x1, r);
    box.y0 = Math.min(box.y0, y);
    box.y1 = Math.max(box.y1, y);
    for (const ny of [y - 1, y + 1]) {
      if (ny < 0 || ny >= H) continue;
      let i = l;
      while (i <= r) {
        while (i <= r && (mask[ny * W + i] || !like((ny * W + i) * 4))) i++;
        if (i > r) break;
        stack.push(i, ny);
        while (i <= r && !mask[ny * W + i] && like((ny * W + i) * 4)) i++;
      }
    }
  }
  return { mask, box };
}

/* ---------------- the painting ---------------- */

type Check = { at: number; base: HTMLCanvasElement; cov: HTMLCanvasElement[] };
export type PaintStats = { rendered: number; total: number };

export class Painting {
  readonly W: number;
  readonly H: number;
  readonly base: HTMLCanvasElement;
  readonly baseG: C2;
  readonly work: HTMLCanvasElement;
  readonly workG: C2;
  readonly temp: HTMLCanvasElement;
  readonly tempG: C2;
  /** Your stroke in progress builds up here. */
  readonly ltemp: HTMLCanvasElement;
  readonly ltempG: C2;
  readonly foot: HTMLCanvasElement;
  readonly footG: C2;
  readonly cov: HTMLCanvasElement[];
  readonly covG: C2[];
  readonly scratch: HTMLCanvasElement;
  readonly scratchG: C2;
  readonly preview: HTMLCanvasElement;
  readonly previewG: C2;
  readonly dab: HTMLCanvasElement;
  readonly dabG: C2;
  private smudgeC: HTMLCanvasElement;
  smudgeG: C2;
  private toothPat = new WeakMap<C2, CanvasPattern>();

  /** The log: ops[i] has absolute index start + i. */
  private ops: Op[] = [];
  private start = 0;
  /** Absolute index rendered into base so far. */
  private done = 0;
  private strokeIdx = new Map<string, number>();
  readonly del = new Set<string>();
  private checks: Check[] = [];
  private sinceCheck = 0;
  /** Your strokes sent to the table and not yet back in the log, in order. */
  pending: StrokeOp[] = [];
  /** Base or pending changed: work must be rebuilt before it's shown. */
  private workStale = true;
  /** Partner strokes being drawn: id → their points so far. */
  private previews = new Map<string, { hd: Head; pts: Pt[]; s: number; at: number }>();
  private previewStale = false;
  /** Something changed on screen. */
  dirty = true;
  /** Something besides your stroke in progress changed: the whole picture is redrawn, not just the stroke's area. */
  fullDirty = true;
  /** Where the partner's pen is (canvas px), with their brush, for the little name tag. */
  partnerPen: { x: number; y: number; hd: Head; at: number } | null = null;

  constructor(w: number, h: number) {
    this.W = w;
    this.H = h;
    this.base = mk(w, h);
    this.baseG = ctx2(this.base);
    this.work = mk(w, h);
    this.workG = ctx2(this.work);
    this.temp = mk(w, h);
    this.tempG = ctx2(this.temp);
    this.ltemp = mk(w, h);
    this.ltempG = ctx2(this.ltemp);
    this.foot = mk(w / 2, h / 2);
    this.footG = ctx2(this.foot);
    this.cov = [mk(w / 2, h / 2), mk(w / 2, h / 2)];
    this.covG = this.cov.map((c) => ctx2(c));
    this.scratch = mk(w, h);
    this.scratchG = ctx2(this.scratch);
    this.preview = mk(w, h);
    this.previewG = ctx2(this.preview);
    this.dab = mk(64, 64);
    this.dabG = ctx2(this.dab);
    this.smudgeC = mk(64, 64);
    this.smudgeG = ctx2(this.smudgeC);
  }

  toothPattern(g: C2) {
    let p = this.toothPat.get(g);
    if (!p) {
      p = g.createPattern(tooth(), "repeat")!;
      this.toothPat.set(g, p);
    }
    return p;
  }
  smudge(D: number) {
    if (this.smudgeC.width < D || this.smudgeC.height < D) {
      this.smudgeC.width = Math.max(this.smudgeC.width, D);
      this.smudgeC.height = Math.max(this.smudgeC.height, D);
    }
    return this.smudgeC;
  }

  /** Total ops known (absolute). */
  get total() {
    return this.start + this.ops.length;
  }
  get rendered() {
    return this.done;
  }
  get busy() {
    return this.done < this.total;
  }
  stroke(id: string): StrokeOp | null {
    const i = this.strokeIdx.get(id);
    if (i === undefined) return null;
    const op = this.ops[i - this.start];
    return op && op.k === "s" ? op : null;
  }
  /** Your strokes in the log (newest last), for undo; `deleted` ones are the ones you can redo. */
  strokesOf(seat: number) {
    const out: { id: string; idx: number; deleted: boolean }[] = [];
    for (const [id, idx] of this.strokeIdx) {
      const op = this.ops[idx - this.start];
      if (op?.k === "s" && op.s === seat) out.push({ id, idx, deleted: this.del.has(id) });
    }
    return out.sort((a, b) => a.idx - b.idx);
  }
  /** The oldest stroke index undo can redraw from quickly. */
  get undoFloor() {
    return this.checks.length >= CHECKS_KEPT ? this.checks[0].at : this.start;
  }
  /** Every stroke still showing, in order (to carry the painting to a new table). */
  liveStrokes(): StrokeOp[] {
    return this.ops.filter((o): o is StrokeOp => o.k === "s" && !this.del.has(o.id));
  }

  /** Add the next op of the log (absolute index `idx`). Returns false if it doesn't follow on. */
  push(idx: number, op: Op): boolean {
    if (idx !== this.total) return false;
    if (op.k === "x") {
      this.ops = [];
      this.start = idx + 1;
      this.done = this.start;
      this.strokeIdx.clear();
      this.del.clear();
      this.checks = [];
      this.sinceCheck = 0;
      this.baseG.clearRect(0, 0, this.W, this.H);
      this.covG.forEach((g) => g.clearRect(0, 0, this.W / 2, this.H / 2));
      this.workStale = true;
      this.dirty = this.fullDirty = true;
      return true;
    }
    this.ops.push(op);
    if (op.k === "s") {
      this.strokeIdx.set(op.id, idx);
      if (this.previews.delete(op.id)) this.previewStale = true;
      const pi = this.pending.findIndex((q) => q.id === op.id);
      if (pi >= 0) this.pending.splice(pi, 1);
      this.workStale = true;
    } else {
      const sIdx = this.strokeIdx.get(op.id);
      if (sIdx !== undefined) {
        if (op.k === "u") this.del.add(op.id);
        else this.del.delete(op.id);
        this.rewind(sIdx);
      }
    }
    return true;
  }

  /** Start over from the empty canvas (a fresh browser joining). */
  reset(at: number) {
    this.ops = [];
    this.start = at;
    this.done = at;
    this.strokeIdx.clear();
    this.del.clear();
    this.checks = [];
    this.sinceCheck = 0;
    this.pending = [];
    this.baseG.clearRect(0, 0, this.W, this.H);
    this.covG.forEach((g) => g.clearRect(0, 0, this.W / 2, this.H / 2));
    this.workStale = true;
    this.dirty = this.fullDirty = true;
  }

  /** Redraw from the newest snapshot before `idx`. */
  private rewind(idx: number) {
    if (idx >= this.done) return;
    while (this.checks.length && this.checks[this.checks.length - 1].at > idx) this.checks.pop();
    const c = this.checks[this.checks.length - 1];
    this.baseG.globalCompositeOperation = "copy";
    this.baseG.globalAlpha = 1;
    if (c) {
      this.baseG.drawImage(c.base, 0, 0);
      c.cov.forEach((cv, i) => {
        this.covG[i].globalCompositeOperation = "copy";
        this.covG[i].drawImage(cv, 0, 0);
        this.covG[i].globalCompositeOperation = "source-over";
      });
      this.done = c.at;
    } else {
      this.baseG.clearRect(0, 0, this.W, this.H);
      this.covG.forEach((g) => g.clearRect(0, 0, this.W / 2, this.H / 2));
      this.done = this.start;
    }
    this.baseG.globalCompositeOperation = "source-over";
    this.sinceCheck = 0;
    this.workStale = true;
    this.dirty = this.fullDirty = true;
  }

  /** Render queued ops for up to `ms` milliseconds. Returns true when everything is drawn. */
  pump(ms = 10): boolean {
    const t0 = performance.now();
    while (this.done < this.total) {
      const op = this.ops[this.done - this.start];
      this.done++;
      if (op.k === "s" && !this.del.has(op.id)) {
        this.paintStroke(this.baseG, op, true);
        this.dirty = this.fullDirty = true;
        this.workStale = true;
        if (++this.sinceCheck >= CHECK_EVERY) this.snapshot();
      }
      if (performance.now() - t0 > ms) break;
    }
    return this.done >= this.total;
  }

  private snapshot() {
    this.sinceCheck = 0;
    const old = this.checks.length >= CHECKS_KEPT ? this.checks.shift()! : null;
    const b = old?.base ?? mk(this.W, this.H);
    const g = ctx2(b);
    g.globalCompositeOperation = "copy";
    g.drawImage(this.base, 0, 0);
    const cov = this.cov.map((cv, i) => {
      const c = old?.cov[i] ?? mk(this.W / 2, this.H / 2);
      const cg = ctx2(c);
      cg.globalCompositeOperation = "copy";
      cg.drawImage(cv, 0, 0);
      return c;
    });
    this.checks.push({ at: this.done, base: b, cov });
  }

  /** Paint a whole stroke onto `g` (base, or work for pending ones). `lasting`: update who-painted-where. */
  paintStroke(g: C2, op: StrokeOp, lasting: boolean) {
    const pts = decodePts(op.p);
    if (!pts.length) return;
    if (op.hd.b === "fill") return this.fill(g, op, pts[0], lasting);
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    const sp = new GroupPainter(this, op.hd, op.id, g, total, this.tempG);
    this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
    sp.add(pts);
    this.lay(g, sp, op.x ?? [], lasting ? op.s : -1);
  }

  /** Lay a finished stroke's layer down onto `g` and update whose paint is where. */
  lay(g: C2, sp: Painter, protect: number[], seat: number) {
    const b = sp.box;
    const x0 = Math.max(0, Math.floor(b.x0)), y0 = Math.max(0, Math.floor(b.y0));
    const x1 = Math.min(this.W, Math.ceil(b.x1)), y1 = Math.min(this.H, Math.ceil(b.y1));
    const w = x1 - x0, h = y1 - y0;
    if (sp.usesTemp && w > 0 && h > 0) {
      const t = sp.layer;
      const tc = t.canvas;
      if (sp.hd.b === "eraser") {
        // an eraser leaves alone the paint of anyone who asked for that
        t.globalAlpha = 1;
        t.globalCompositeOperation = "destination-out";
        for (const s of protect) if (this.cov[s]) t.drawImage(this.cov[s], 0, 0, this.W, this.H);
        t.globalCompositeOperation = "source-over";
        if (seat >= 0)
          this.covG.forEach((cg) => {
            cg.globalCompositeOperation = "destination-out";
            cg.globalAlpha = sp.hd.o / 100;
            cg.drawImage(tc, 0, 0, this.W / 2, this.H / 2);
            cg.globalCompositeOperation = "source-over";
            cg.globalAlpha = 1;
          });
      }
      g.globalAlpha = sp.hd.b === "eraser" ? sp.hd.o / 100 : sp.layAlpha();
      g.globalCompositeOperation = sp.layOp();
      g.drawImage(tc, x0, y0, w, h, x0, y0, w, h);
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
      t.clearRect(x0, y0, w, h);
    }
    if (seat >= 0 && sp.hd.b !== "eraser") this.claim(seat);
    this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
  }

  /** The stroke just painted (in `foot`) is now `seat`'s paint on top. */
  private claim(seat: number) {
    this.covG.forEach((cg, i) => {
      cg.globalCompositeOperation = i === seat ? "source-over" : "destination-out";
      cg.drawImage(this.foot, 0, 0);
      cg.globalCompositeOperation = "source-over";
    });
  }

  private fill(g: C2, op: StrokeOp, at: Pt, lasting: boolean) {
    const img = g.getImageData(0, 0, this.W, this.H);
    const res = fillMask(img, at.x, at.y, op.hd.h);
    if (!res) return;
    const { mask, box } = res;
    const [r, gg, b] = hexRgb(op.hd.c);
    const x0 = Math.max(0, box.x0 - 1), y0 = Math.max(0, box.y0 - 1);
    const x1 = Math.min(this.W - 1, box.x1 + 1), y1 = Math.min(this.H - 1, box.y1 + 1);
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    const out = new ImageData(w, h);
    const A = Math.round((op.hd.o / 100) * 255);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const X = x + x0, Y = y + y0;
        // one pixel wider than the area, so no pale seam is left against the lines
        let on = mask[Y * this.W + X];
        if (!on)
          on =
            (X > 0 && mask[Y * this.W + X - 1]) || (X < this.W - 1 && mask[Y * this.W + X + 1]) || (Y > 0 && mask[(Y - 1) * this.W + X]) || (Y < this.H - 1 && mask[(Y + 1) * this.W + X])
              ? 1
              : 0;
        if (!on) continue;
        const k = (y * w + x) * 4;
        out.data[k] = r;
        out.data[k + 1] = gg;
        out.data[k + 2] = b;
        out.data[k + 3] = A;
      }
    this.tempG.putImageData(out, x0, y0);
    g.globalCompositeOperation = "source-over";
    g.drawImage(this.temp, x0, y0, w, h, x0, y0, w, h);
    if (lasting) {
      this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
      this.footG.drawImage(this.temp, x0, y0, w, h, x0 / 2, y0 / 2, w / 2, h / 2);
      this.claim(op.s);
      this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
    }
    this.tempG.clearRect(x0, y0, w, h);
  }

  /* ---------- live drawing ---------- */

  /** Bring `work` up to date: base plus your strokes on their way to the table. */
  freshWork() {
    if (!this.workStale) return;
    this.workG.globalCompositeOperation = "copy";
    this.workG.globalAlpha = 1;
    this.workG.drawImage(this.base, 0, 0);
    this.workG.globalCompositeOperation = "source-over";
    for (const op of this.pending) if (!this.del.has(op.id)) this.paintStroke(this.workG, op, false);
    this.workStale = false;
  }
  get needsWork() {
    return this.pending.length > 0;
  }
  markWorkStale() {
    this.workStale = true;
    this.dirty = this.fullDirty = true;
  }

  /* ---------- partner previews ---------- */

  previewPiece(s: number, id: string, hd: Head | undefined, pts: Pt[], end: boolean) {
    // the finished stroke is already in the log (a late piece, or pieces in the same message): no preview
    if (this.strokeIdx.has(id)) return;
    let pv = this.previews.get(id);
    if (!pv) {
      if (!hd) return;
      pv = { hd, pts: [], s, at: performance.now() };
      this.previews.set(id, pv);
    }
    pv.pts.push(...pts);
    pv.at = performance.now();
    const last = pv.pts[pv.pts.length - 1];
    if (last) this.partnerPen = { x: last.x, y: last.y, hd: pv.hd, at: pv.at };
    this.previewStale = true;
    this.dirty = this.fullDirty = true;
    void end;
  }
  /** Drop previews that never finished (the partner's connection dropped mid-stroke). */
  tidyPreviews(now: number) {
    for (const [id, pv] of this.previews)
      if (now - pv.at > 8000) {
        this.previews.delete(id);
        this.previewStale = true;
        // redraw, or the dropped line stays on screen until something else changes
        this.dirty = this.fullDirty = true;
      }
  }
  private drawPreviews() {
    const g = this.previewG;
    g.clearRect(0, 0, this.W, this.H);
    for (const pv of this.previews.values()) {
      const hd = pv.hd;
      if (hd.b === "eraser" || hd.b === "blend" || hd.b === "fill") {
        g.globalAlpha = 0.5;
        g.strokeStyle = "#ffffff";
        g.setLineDash([6, 6]);
      } else {
        g.globalAlpha = Math.min(0.85, hd.o / 100);
        g.strokeStyle = hd.c;
        g.setLineDash([]);
      }
      g.lineCap = "round";
      g.lineJoin = "round";
      g.lineWidth = Math.max(1, hd.w * 0.8);
      g.beginPath();
      pv.pts.forEach((q, i) => (i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)));
      if (pv.pts.length === 1) g.lineTo(pv.pts[0].x + 0.1, pv.pts[0].y);
      g.stroke();
    }
    g.setLineDash([]);
    g.globalAlpha = 1;
    this.previewStale = false;
  }

  /**
   * Draw what's on screen into `out` (same size as the painting): the painting, your stroke in progress
   * (`live`, with whose paint an eraser must skip), and your partner's strokes in progress.
   */
  present(out: C2, live: Painter | null, protect: number[]) {
    // only your stroke changed since the last frame: redraw just its area
    const b = live && !this.fullDirty && !this.previewStale && !this.previews.size ? live.box : null;
    const clip = b && b.x1 > b.x0;
    if (clip) {
      out.save();
      out.beginPath();
      out.rect(Math.floor(b.x0) - 4, Math.floor(b.y0) - 4, Math.ceil(b.x1 - b.x0) + 8, Math.ceil(b.y1 - b.y0) + 8);
      out.clip();
    }
    out.globalCompositeOperation = "copy";
    out.globalAlpha = 1;
    const showWork = !!live || this.needsWork;
    // never rebuilt mid-stroke: your stroke's direct stamps live in work
    if (showWork && !live) this.freshWork();
    out.drawImage(showWork ? this.work : this.base, 0, 0);
    out.globalCompositeOperation = "source-over";
    if (live?.usesTemp) {
      let layer: HTMLCanvasElement = this.ltemp;
      if (live.hd.b === "eraser" && protect.length) {
        const s = this.scratchG;
        s.globalCompositeOperation = "copy";
        s.drawImage(this.ltemp, 0, 0);
        s.globalCompositeOperation = "destination-out";
        for (const p of protect) s.drawImage(this.cov[p], 0, 0, this.W, this.H);
        s.globalCompositeOperation = "source-over";
        layer = this.scratch;
      }
      out.globalAlpha = live.hd.b === "eraser" ? live.hd.o / 100 : live.layAlpha();
      out.globalCompositeOperation = live.layOp();
      out.drawImage(layer, 0, 0);
      out.globalAlpha = 1;
      out.globalCompositeOperation = "source-over";
    }
    if (this.previewStale) this.drawPreviews();
    if (this.previews.size) out.drawImage(this.preview, 0, 0);
    if (clip) out.restore();
    this.dirty = this.fullDirty = false;
  }

  /** A new stroke of yours, painted into `work` as you draw. */
  begin(hd: Head, id: string): Painter {
    this.freshWork();
    this.workStale = true;
    this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
    this.ltempG.clearRect(0, 0, this.W, this.H);
    return new GroupPainter(this, hd, id, this.workG, null, this.ltempG);
  }
  /** The stroke you drew is done: it waits in `pending` until the table puts it in order. */
  end(sp: Painter, op: StrokeOp) {
    this.ltempG.clearRect(0, 0, this.W, this.H);
    this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
    this.pending.push(op);
    this.workStale = true;
    this.dirty = this.fullDirty = true;
    void sp;
  }
  cancel() {
    this.ltempG.clearRect(0, 0, this.W, this.H);
    this.footG.clearRect(0, 0, this.W / 2, this.H / 2);
    this.workStale = true;
    this.dirty = this.fullDirty = true;
  }

  /** The colour under (x, y), or null on bare paper. */
  pick(x: number, y: number): string | null {
    const d = this.baseG.getImageData(Math.max(0, Math.min(this.W - 1, Math.floor(x))), Math.max(0, Math.min(this.H - 1, Math.floor(y))), 1, 1).data;
    if (d[3] < 12) return null;
    // un-premultiply against nothing: the colour of the paint itself
    return rgbHex(d[0], d[1], d[2]);
  }
  get isEmpty() {
    return this.liveStrokes().length === 0 && !this.pending.length;
  }
}

/* ---------------- paper ---------------- */

export const PAPER_LOOK: Record<PaperId, { bg: string; tooth: number; weave?: boolean }> = {
  smooth: { bg: "#fbf6ec", tooth: 0.0 },
  watercolour: { bg: "#f8f1e2", tooth: 0.09 },
  canvas: { bg: "#f2e8d5", tooth: 0.04, weave: true },
  kraft: { bg: "#c9a57a", tooth: 0.07 },
  night: { bg: "#13262f", tooth: 0.05 },
};

/** Draw a paper into `g` (w×h). */
export function paintPaper(g: C2, w: number, h: number, paper: PaperId) {
  const look = PAPER_LOOK[paper];
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
  g.fillStyle = look.bg;
  g.fillRect(0, 0, w, h);
  if (look.tooth > 0) {
    // the tooth as soft shade: valleys a little darker (or lighter on night paper)
    const t = mk(256, 256);
    const tg = ctx2(t);
    tg.drawImage(tooth(), 0, 0);
    tg.globalCompositeOperation = "source-in";
    tg.fillStyle = paper === "night" ? "#ffffff" : "#5a4a30";
    tg.fillRect(0, 0, 256, 256);
    g.globalAlpha = look.tooth;
    g.fillStyle = g.createPattern(t, "repeat")!;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 1;
  }
  if (look.weave) {
    g.globalAlpha = 0.07;
    g.fillStyle = "#4a3b22";
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h);
    g.globalAlpha = 1;
  }
}

export type Frame = "none" | "thin" | "snapshot" | "gallery";
export const FRAMES: Frame[] = ["none", "thin", "snapshot", "gallery"];
/** Finishing touches for the saved picture. warm: −100 (cool) … 100 (warm); glow, vignette: 0–100. */
export type Finish = { warm: number; glow: number; vignette: number; frame: Frame; title: string; byline: string };
export const NO_FINISH: Finish = { warm: 0, glow: 0, vignette: 0, frame: "none", title: "", byline: "" };

/** A soft blur that works in every browser: down to a small copy and back up. */
function blurred(src: HTMLCanvasElement, k: number) {
  const s = mk(Math.max(1, src.width / k), Math.max(1, src.height / k));
  const sg = ctx2(s);
  sg.imageSmoothingQuality = "high";
  sg.drawImage(src, 0, 0, s.width, s.height);
  const back = mk(src.width, src.height);
  const bg = ctx2(back);
  bg.imageSmoothingQuality = "high";
  bg.drawImage(s, 0, 0, src.width, src.height);
  return back;
}

/** The picture with its finishing touches (no frame). */
function finished(p: Painting, paper: PaperId, f: Finish) {
  const c = mk(p.W, p.H);
  const g = ctx2(c);
  paintPaper(g, p.W, p.H, paper);
  p.freshWork();
  g.drawImage(p.needsWork ? p.work : p.base, 0, 0);
  if (f.glow > 0) {
    // light colours bloom a little, like a photo of a painting in soft light
    g.globalCompositeOperation = "screen";
    g.globalAlpha = (f.glow / 100) * 0.55;
    g.drawImage(blurred(c, 10), 0, 0);
  }
  if (f.warm !== 0) {
    g.globalCompositeOperation = "soft-light";
    g.globalAlpha = (Math.abs(f.warm) / 100) * 0.55;
    g.fillStyle = f.warm > 0 ? "#ff9a4d" : "#4d9aff";
    g.fillRect(0, 0, c.width, c.height);
  }
  if (f.vignette > 0) {
    const r = Math.hypot(c.width, c.height) / 2;
    const grad = g.createRadialGradient(c.width / 2, c.height / 2, r * 0.45, c.width / 2, c.height / 2, r);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, `rgba(20,14,10,${(f.vignette / 100) * 0.7})`);
    g.globalCompositeOperation = "multiply";
    g.globalAlpha = 1;
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);
  }
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
  return c;
}

/** The finished picture as a canvas: finishing touches, then the frame (with the title on a snapshot). */
export function framedPicture(p: Painting, paper: PaperId, f: Finish = NO_FINISH): HTMLCanvasElement {
  const art = finished(p, paper, f);
  const W = art.width, H = art.height;
  if (f.frame === "none") return art;
  const unit = Math.round(Math.min(W, H) / 32);
  if (f.frame === "thin") {
    const m = unit;
    const c = mk(W + m * 2, H + m * 2);
    const g = ctx2(c);
    g.fillStyle = "#fffdf7";
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(art, m, m);
    g.strokeStyle = "rgba(10,31,43,0.25)";
    g.lineWidth = Math.max(1, unit / 8);
    g.strokeRect(m - unit / 4, m - unit / 4, W + unit / 2, H + unit / 2);
    return c;
  }
  if (f.frame === "gallery") {
    const wood = unit * 1.6, mat = unit * 3;
    const c = mk(W + (wood + mat) * 2, H + (wood + mat) * 2);
    const g = ctx2(c);
    const grad = g.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, "#3b2a1f");
    grad.addColorStop(0.5, "#5a3f2c");
    grad.addColorStop(1, "#2e2018");
    g.fillStyle = grad;
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#f4efe4";
    g.fillRect(wood, wood, c.width - wood * 2, c.height - wood * 2);
    g.fillStyle = "rgba(0,0,0,0.12)";
    g.fillRect(wood + mat - unit / 6, wood + mat - unit / 6, W + unit / 3, H + unit / 3);
    g.drawImage(art, wood + mat, wood + mat);
    return c;
  }
  // Snapshot: white border, a deep bottom with the title and who painted it
  const side = unit * 1.5, bottom = unit * (f.title || f.byline ? 6 : 4.5);
  const c = mk(W + side * 2, H + side + bottom);
  const g = ctx2(c);
  g.fillStyle = "#fffdf7";
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(art, side, side);
  g.textAlign = "center";
  g.fillStyle = "#0a1f2b";
  const cx = c.width / 2;
  if (f.title) {
    g.font = `800 ${Math.round(unit * 1.5)}px "Bricolage Grotesque", "Arial Black", system-ui, sans-serif`;
    g.fillText(f.title.slice(0, 48), cx, H + side + unit * 2.6, c.width - side * 2);
  }
  if (f.byline) {
    g.font = `700 ${Math.round(unit * 0.85)}px Figtree, system-ui, sans-serif`;
    g.fillStyle = "#5a6a6a";
    g.fillText(f.byline.slice(0, 64), cx, H + side + unit * (f.title ? 4.2 : 2.6), c.width - side * 2);
  }
  return c;
}

/** The finished picture as a PNG or JPEG blob. */
export async function exportPicture(p: Painting, paper: PaperId, f: Finish = NO_FINISH, type: "image/png" | "image/jpeg" = "image/png"): Promise<Blob | null> {
  const c = framedPicture(p, paper, f);
  return new Promise((res) => c.toBlob((b) => res(b), type, 0.92));
}
