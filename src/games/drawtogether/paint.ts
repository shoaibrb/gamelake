/**
 * Draw Together's painter (browser only). Every tool is a plain line or shape the browser draws in one go
 * on the graphics card: the pen, a see-through marker, a grainy crayon, a rainbow line, stamps (heart, star,
 * flower), the eraser and the fill bucket. Nothing reads pixels back while you draw (only the fill bucket
 * does, once per click), so a stroke costs well under a millisecond however detailed the drawing gets.
 *
 * Canvases (all the drawing's size, transparent; the paper colour sits behind them on the page):
 * - `base`: every stroke the log has put in order;
 * - `work`: base plus your strokes still on their way to the table (online), rebuilt only when those change;
 * - `live`: the stroke you're drawing, drawn a few new segments at a time and laid over work on screen;
 * - `preview`: your partner's strokes in progress.
 * Undo goes back to a saved copy of `base` (every CHECK_EVERY strokes) and redraws from there. A drawing kept
 * on this device comes back as a picture (`restore`) instead of being redrawn stroke by stroke.
 */
import { decodePts, type Head, type Op, type PaperId, type StrokeOp } from "./engine";

export type Pt = { x: number; y: number; p: number };
type C2 = CanvasRenderingContext2D;
type Box = { x0: number; y0: number; x1: number; y1: number };

/** A saved copy of base every this many strokes, and how many copies are kept (undo reaches that far back). */
export const CHECK_EVERY = 30;
export const CHECKS_KEPT = 6;

const mk = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c;
};
const ctx2 = (c: HTMLCanvasElement) => c.getContext("2d")!;

/** A small seeded random generator, so stamps land the same on every screen. */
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

/* ---------------- papers ---------------- */

export const PAPER_BG: Record<PaperId, string> = { paper: "#fbf6ec", white: "#ffffff", night: "#1f2b3d" };

/* ---------------- crayon grain and stamps ---------------- */

/** Crayon: the colour with tiny holes where the paper shows through. The holes are fixed to the canvas and
 *  fully clear or fully solid, so going over a spot twice never makes it darker. */
const grainCache = new Map<string, CanvasPattern>();
function crayonPattern(g: C2, color: string): CanvasPattern | string {
  const key = color;
  const hit = grainCache.get(key);
  if (hit) return hit;
  const S = 96;
  const c = mk(S, S);
  const t = ctx2(c);
  t.fillStyle = color;
  t.fillRect(0, 0, S, S);
  const rnd = seeded("crayon");
  t.globalCompositeOperation = "destination-out";
  for (let i = 0; i < S * S * 0.2; i++) {
    const w = rnd() < 0.7 ? 1 : 2;
    t.fillRect(Math.floor(rnd() * S), Math.floor(rnd() * S), w, 1);
  }
  const p = g.createPattern(c, "repeat");
  if (!p) return color;
  grainCache.set(key, p);
  if (grainCache.size > 40) grainCache.delete(grainCache.keys().next().value!);
  return p;
}

const STAMP_PX = 96;
const stampCache = new Map<string, HTMLCanvasElement>();
function stampPath(kind: number, r: number): Path2D {
  const p = new Path2D();
  if (kind === 0) {
    // heart
    p.moveTo(0, r * 0.85);
    p.bezierCurveTo(-r * 1.25, -r * 0.05, -r * 0.62, -r * 1.02, 0, -r * 0.42);
    p.bezierCurveTo(r * 0.62, -r * 1.02, r * 1.25, -r * 0.05, 0, r * 0.85);
  } else if (kind === 1) {
    // star
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.45 : r;
      if (i) p.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else p.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    p.closePath();
  } else {
    // flower petals
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      p.moveTo(Math.cos(a) * r * 0.52 + r * 0.42, Math.sin(a) * r * 0.52);
      p.arc(Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52, r * 0.42, 0, Math.PI * 2);
    }
  }
  return p;
}
function stampSprite(kind: number, color: string): HTMLCanvasElement {
  const key = kind + color;
  const hit = stampCache.get(key);
  if (hit) return hit;
  const S = STAMP_PX;
  const c = mk(S, S);
  const g = ctx2(c);
  g.translate(S / 2, S / 2);
  const r = S * 0.44;
  g.fillStyle = color;
  g.fill(stampPath(kind, r), "nonzero");
  if (kind === 2) {
    g.fillStyle = lighten(color, 0.65);
    g.beginPath();
    g.arc(0, 0, r * 0.3, 0, Math.PI * 2);
    g.fill();
  } else {
    // a little shine
    g.fillStyle = "rgba(255,255,255,0.55)";
    g.beginPath();
    g.ellipse(-r * 0.3, -r * (kind === 0 ? 0.35 : 0.2), r * 0.13, r * 0.08, -0.6, 0, Math.PI * 2);
    g.fill();
  }
  stampCache.set(key, c);
  if (stampCache.size > 60) stampCache.delete(stampCache.keys().next().value!);
  return c;
}

/* ---------------- drawing one stroke ---------------- */

const MARKER_ALPHA = 0.5;
/** How a finished stroke's marks go onto the picture. */
const layAlpha = (hd: Head) => (hd.b === "marker" ? MARKER_ALPHA : 1);
const layOp = (hd: Head): GlobalCompositeOperation => (hd.b === "eraser" ? "destination-out" : "source-over");
/** Strokes that are drawn on a layer first (so they don't darken where they cross themselves, or so they can cut). */
const layered = (hd: Head) => hd.b === "marker" || hd.b === "eraser";

const penWidth = (w: number, p: number) => {
  // pressure 0–1 (a mouse or finger sends about 0.5): from a third to about 1.6× the size, in 12 steps
  const k = 0.32 + Math.min(1, Math.max(0, p)) * 1.36;
  return Math.max(1, Math.round(w * k * 2) / 2);
};

/**
 * Draws one stroke, a few points at a time (`add`), as solid marks. Pen widths and rainbow hues come in
 * steps, so a whole stroke is only a handful of lines for the browser however many points it has.
 */
export class StrokeDraw {
  private n = 0;
  private dist = 0;
  private carry = 0;
  private rnd: () => number;
  readonly box: Box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  constructor(readonly hd: Head, seed: string) {
    this.rnd = seeded(seed);
  }
  private grow(x: number, y: number, r: number) {
    const b = this.box;
    b.x0 = Math.min(b.x0, x - r);
    b.y0 = Math.min(b.y0, y - r);
    b.x1 = Math.max(b.x1, x + r);
    b.y1 = Math.max(b.y1, y + r);
  }

  /** Draw the points from where it got to last time up to the end of `pts`. */
  add(g: C2, pts: Pt[]) {
    const hd = this.hd;
    const from = this.n;
    if (pts.length <= from) return;
    this.n = pts.length;
    if (hd.b === "stamp") return this.stamps(g, pts, from);
    g.lineCap = "round";
    g.lineJoin = "round";
    const color = hd.b === "eraser" ? "#000" : hd.c;
    g.strokeStyle = hd.b === "crayon" ? crayonPattern(g, color) : color;
    g.lineWidth = hd.w;
    if (pts.length === 1 || (from === 0 && pts.length === 1)) {
      const q = pts[0];
      const w = hd.b === "pen" ? penWidth(hd.w, q.p) : hd.w;
      g.fillStyle = hd.b === "rainbow" ? "hsl(0 90% 58%)" : (g.strokeStyle as string | CanvasPattern);
      g.beginPath();
      g.arc(q.x, q.y, w / 2, 0, Math.PI * 2);
      g.fill();
      this.grow(q.x, q.y, w / 2 + 2);
      return;
    }
    let key = -1;
    let open = false;
    for (let i = Math.max(1, from); i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      let k = 0;
      let w = hd.w;
      if (hd.b === "pen") {
        w = penWidth(hd.w, b.p);
        k = w;
      } else if (hd.b === "rainbow") k = Math.floor(this.dist / 10) % 36;
      this.dist += d;
      if (k !== key || !open) {
        if (open) g.stroke();
        key = k;
        if (hd.b === "pen") g.lineWidth = w;
        if (hd.b === "rainbow") g.strokeStyle = `hsl(${k * 10} 90% 58%)`;
        g.beginPath();
        g.moveTo(a.x, a.y);
        open = true;
      }
      g.lineTo(b.x, b.y);
      this.grow(b.x, b.y, w / 2 + 2);
      if (i === 1) this.grow(a.x, a.y, w / 2 + 2);
    }
    if (open) g.stroke();
  }

  private stamps(g: C2, pts: Pt[], from: number) {
    const hd = this.hd;
    const size = Math.max(10, hd.w * 1.8);
    const gap = size * 1.15;
    const spr = stampSprite(hd.k ?? 0, hd.c);
    const put = (x: number, y: number) => {
      const s = size * (0.85 + this.rnd() * 0.3);
      const a = (this.rnd() - 0.5) * 0.7;
      g.save();
      g.translate(x, y);
      g.rotate(a);
      g.drawImage(spr, -s / 2, -s / 2, s, s);
      g.restore();
      this.grow(x, y, s * 0.75);
    };
    if (from === 0) {
      put(pts[0].x, pts[0].y);
      this.carry = 0;
    }
    for (let i = Math.max(1, from); i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      let t = gap - this.carry;
      while (t <= d) {
        put(a.x + ((b.x - a.x) * t) / d, a.y + ((b.y - a.y) * t) / d);
        t += gap;
      }
      this.carry = d - (t - gap);
    }
  }
}

/* ---------------- flood fill ---------------- */

const FILL_TOL = 34;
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

/** The fill of `color` at `at` over what `src` shows, as a small canvas and where it goes; null if nothing. */
function fillPiece(src: C2, W: number, H: number, at: Pt, color: string): { c: HTMLCanvasElement; x: number; y: number } | null {
  const img = src.getImageData(0, 0, W, H);
  const res = fillMask(img, at.x, at.y, FILL_TOL);
  if (!res) return null;
  const { mask, box } = res;
  const [r, gg, b] = hexRgb(color);
  const x0 = Math.max(0, box.x0 - 1), y0 = Math.max(0, box.y0 - 1);
  const x1 = Math.min(W - 1, box.x1 + 1), y1 = Math.min(H - 1, box.y1 + 1);
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const out = new ImageData(w, h);
  const d = out.data;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const X = x + x0, Y = y + y0, m = Y * W + X;
      // one pixel wider than the area, so no pale seam is left against the lines
      const on = mask[m] || (X > 0 && mask[m - 1]) || (X < W - 1 && mask[m + 1]) || (Y > 0 && mask[m - W]) || (Y < H - 1 && mask[m + W]);
      if (!on) continue;
      const k = (y * w + x) * 4;
      d[k] = r;
      d[k + 1] = gg;
      d[k + 2] = b;
      d[k + 3] = 255;
    }
  const c = mk(w, h);
  ctx2(c).putImageData(out, 0, 0);
  return { c, x: x0, y: y0 };
}

/* ---------------- the drawing ---------------- */

type Check = { at: number; c: HTMLCanvasElement };

export class Painting {
  readonly W: number;
  readonly H: number;
  readonly base: HTMLCanvasElement;
  readonly baseG: C2;
  private work: HTMLCanvasElement;
  private workG: C2;
  private live: HTMLCanvasElement;
  private liveG: C2;
  private layer: HTMLCanvasElement;
  private layerG: C2;
  private preview: HTMLCanvasElement;
  private previewG: C2;

  /** The log: ops[i] has absolute index start + i. */
  private ops: Op[] = [];
  private start = 0;
  /** Absolute index drawn into base so far. */
  private done = 0;
  /** Strokes before this index can't be drawn again quickly (the oldest copy is gone, or base came from a picture). */
  private floor = 0;
  private strokeIdx = new Map<string, number>();
  readonly del = new Set<string>();
  private checks: Check[] = [];
  private sinceCheck = 0;
  /** Your strokes sent to the table and not yet back in the log, in order. */
  pending: StrokeOp[] = [];
  private pendFills = new Map<string, { c: HTMLCanvasElement; x: number; y: number } | null>();
  private workStale = true;
  /** The stroke you're drawing. */
  private cur: { sd: StrokeDraw; pts: Pt[] } | null = null;
  /** Partner strokes being drawn: id → their points so far. */
  private previews = new Map<string, { hd: Head; pts: Pt[]; s: number; at: number }>();
  private previewStale = false;
  /** Something changed on screen. */
  dirty = true;
  /** Where the partner's pen is (canvas px), with their tool, for the little name tag. */
  partnerPen: { x: number; y: number; hd: Head; at: number } | null = null;

  constructor(w: number, h: number) {
    this.W = w;
    this.H = h;
    this.base = mk(w, h);
    this.baseG = ctx2(this.base);
    this.work = mk(w, h);
    this.workG = ctx2(this.work);
    this.live = mk(w, h);
    this.liveG = ctx2(this.live);
    this.layer = mk(w, h);
    this.layerG = ctx2(this.layer);
    this.preview = mk(w, h);
    this.previewG = ctx2(this.preview);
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
  /** The oldest stroke index undo can go back to quickly. */
  get undoFloor() {
    return Math.max(this.floor, this.start);
  }
  /** Every stroke still showing, in order (to keep the drawing, or carry it to a new table). */
  liveStrokes(): StrokeOp[] {
    return this.ops.filter((o): o is StrokeOp => o.k === "s" && !this.del.has(o.id));
  }
  get isEmpty() {
    return this.liveStrokes().length === 0 && !this.pending.length;
  }

  private clearAll(at: number) {
    this.ops = [];
    this.start = at;
    this.done = at;
    this.floor = at;
    this.strokeIdx.clear();
    this.del.clear();
    this.checks = [];
    this.sinceCheck = 0;
    this.baseG.clearRect(0, 0, this.W, this.H);
    this.workStale = true;
    this.dirty = true;
  }

  /** Add the next op of the log (absolute index `idx`). Returns false if it doesn't follow on. */
  push(idx: number, op: Op): boolean {
    if (idx !== this.total) return false;
    if (op.k === "x") {
      this.clearAll(idx + 1);
      return true;
    }
    this.ops.push(op);
    if (op.k === "s") {
      this.strokeIdx.set(op.id, idx);
      if (this.previews.delete(op.id)) this.previewStale = true;
      const pi = this.pending.findIndex((q) => q.id === op.id);
      if (pi >= 0) {
        this.pending.splice(pi, 1);
        this.pendFills.delete(op.id);
      }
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
    this.clearAll(at);
    this.pending = [];
    this.pendFills.clear();
  }

  /**
   * Show a saved picture of the whole log so far instead of drawing it again (a drawing kept on this
   * device). Undo can't reach strokes from before it.
   */
  restore(pic: CanvasImageSource) {
    this.baseG.globalCompositeOperation = "copy";
    this.baseG.drawImage(pic, 0, 0, this.W, this.H);
    this.baseG.globalCompositeOperation = "source-over";
    this.done = this.floor = this.total;
    this.checks = [];
    this.sinceCheck = 0;
    this.workStale = true;
    this.dirty = true;
  }

  /** Draw again from the newest copy before `idx`. */
  private rewind(idx: number) {
    if (idx >= this.done) return;
    while (this.checks.length && this.checks[this.checks.length - 1].at > idx) this.checks.pop();
    const c = this.checks[this.checks.length - 1];
    this.baseG.globalCompositeOperation = "copy";
    this.baseG.globalAlpha = 1;
    if (c) {
      this.baseG.drawImage(c.c, 0, 0);
      this.done = c.at;
    } else {
      this.baseG.clearRect(0, 0, this.W, this.H);
      // a picture restored over the start can't be rebuilt: everything is drawn again from the log
      this.done = this.start;
      this.floor = this.start;
    }
    this.baseG.globalCompositeOperation = "source-over";
    this.sinceCheck = 0;
    this.workStale = true;
    this.dirty = true;
  }

  /** Draw queued ops for up to `ms` milliseconds. Returns true when everything is drawn. */
  pump(ms = 8): boolean {
    const t0 = performance.now();
    while (this.done < this.total) {
      const op = this.ops[this.done - this.start];
      this.done++;
      if (op.k === "s" && !this.del.has(op.id)) {
        this.paintStroke(this.baseG, op);
        this.dirty = true;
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
    if (old) this.floor = Math.max(this.floor, old.at);
    const c = old?.c ?? mk(this.W, this.H);
    const g = ctx2(c);
    g.globalCompositeOperation = "copy";
    g.drawImage(this.base, 0, 0);
    g.globalCompositeOperation = "source-over";
    this.checks.push({ at: this.done, c });
  }

  /** Lay a layer's marks (in `box`) onto `g` the way the tool lays down. */
  private lay(g: C2, hd: Head, box: Box) {
    const x0 = Math.max(0, Math.floor(box.x0)), y0 = Math.max(0, Math.floor(box.y0));
    const x1 = Math.min(this.W, Math.ceil(box.x1)), y1 = Math.min(this.H, Math.ceil(box.y1));
    const w = x1 - x0, h = y1 - y0;
    if (w <= 0 || h <= 0) return;
    g.globalAlpha = layAlpha(hd);
    g.globalCompositeOperation = layOp(hd);
    g.drawImage(this.layer, x0, y0, w, h, x0, y0, w, h);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    this.layerG.clearRect(x0, y0, w, h);
  }

  /** Draw a whole stroke onto `g` (base, or work for strokes on their way). */
  private paintStroke(g: C2, op: StrokeOp) {
    if (op.hd.b === "fill") {
      const pts = decodePts(op.p);
      if (!pts.length) return;
      const f = g === this.workG && this.pendFills.has(op.id) ? this.pendFills.get(op.id)! : fillPiece(g, this.W, this.H, pts[0], op.hd.c);
      if (g === this.workG) this.pendFills.set(op.id, f);
      if (f) g.drawImage(f.c, f.x, f.y);
      return;
    }
    const pts = decodePts(op.p);
    if (!pts.length) return;
    const sd = new StrokeDraw(op.hd, op.id);
    if (!layered(op.hd)) return sd.add(g, pts);
    sd.add(this.layerG, pts);
    this.lay(g, op.hd, sd.box);
  }

  /** Bring `work` up to date: base plus your strokes on their way to the table. */
  private freshWork() {
    if (!this.workStale) return;
    this.workG.globalCompositeOperation = "copy";
    this.workG.globalAlpha = 1;
    this.workG.drawImage(this.base, 0, 0);
    this.workG.globalCompositeOperation = "source-over";
    for (const op of this.pending) if (!this.del.has(op.id)) this.paintStroke(this.workG, op);
    this.workStale = false;
  }

  /* ---------- your stroke ---------- */

  /** A new stroke of yours. Fill happens at once (it isn't drawn along a line). */
  begin(hd: Head, id: string) {
    this.liveG.clearRect(0, 0, this.W, this.H);
    this.cur = { sd: new StrokeDraw(hd, id), pts: [] };
  }
  /** More points of your stroke. */
  more(pts: Pt[]) {
    const c = this.cur;
    if (!c || !pts.length) return;
    c.pts.push(...pts);
    if (c.sd.hd.b === "fill") return;
    c.sd.add(this.liveG, c.pts);
    this.dirty = true;
  }
  /** The stroke you drew is done: it waits in `pending` until the table puts it in order (on this device, at once). */
  end(op: StrokeOp) {
    this.liveG.clearRect(0, 0, this.W, this.H);
    this.cur = null;
    this.pending.push(op);
    this.workStale = true;
    this.dirty = true;
  }
  cancel() {
    this.liveG.clearRect(0, 0, this.W, this.H);
    this.cur = null;
    this.dirty = true;
  }

  /* ---------- partner previews ---------- */

  previewPiece(s: number, id: string, hd: Head | undefined, pts: Pt[]) {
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
    this.dirty = true;
  }
  /** Drop previews that never finished (the partner's connection dropped mid-stroke). */
  tidyPreviews(now: number) {
    for (const [id, pv] of this.previews)
      if (now - pv.at > 8000) {
        this.previews.delete(id);
        this.previewStale = true;
        this.dirty = true;
      }
  }
  private drawPreviews() {
    const g = this.previewG;
    g.clearRect(0, 0, this.W, this.H);
    for (const [id, pv] of this.previews) {
      const hd = pv.hd;
      if (hd.b === "eraser" || hd.b === "fill") {
        // shown as a dashed line until it arrives in the log
        g.globalAlpha = 0.6;
        g.strokeStyle = "#ffffff";
        g.setLineDash([6, 6]);
        g.lineCap = "round";
        g.lineWidth = Math.max(2, hd.w * 0.5);
        g.beginPath();
        pv.pts.forEach((q, i) => (i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)));
        g.stroke();
        g.setLineDash([]);
        g.globalAlpha = 1;
        continue;
      }
      const sd = new StrokeDraw(hd, id);
      sd.add(this.layerG, pv.pts);
      this.lay(g, hd, sd.box);
    }
    this.previewStale = false;
  }

  /** Draw what's on screen into `out` (the drawing's size): the drawing, your stroke, your partner's strokes. */
  present(out: C2) {
    out.globalCompositeOperation = "copy";
    out.globalAlpha = 1;
    if (this.pending.length) {
      this.freshWork();
      out.drawImage(this.work, 0, 0);
    } else out.drawImage(this.base, 0, 0);
    out.globalCompositeOperation = "source-over";
    const c = this.cur;
    if (c && c.sd.hd.b !== "fill") {
      out.globalAlpha = layAlpha(c.sd.hd);
      out.globalCompositeOperation = layOp(c.sd.hd);
      out.drawImage(this.live, 0, 0);
      out.globalAlpha = 1;
      out.globalCompositeOperation = "source-over";
    }
    if (this.previewStale) this.drawPreviews();
    if (this.previews.size) out.drawImage(this.preview, 0, 0);
    this.dirty = false;
  }
}

/* ---------------- pictures ---------------- */

/** The drawing on its paper, as a canvas the size of the drawing. */
export function flatPicture(p: Painting, paper: PaperId): HTMLCanvasElement {
  const c = mk(p.W, p.H);
  const g = ctx2(c);
  g.fillStyle = PAPER_BG[paper];
  g.fillRect(0, 0, p.W, p.H);
  g.drawImage(p.base, 0, 0);
  return c;
}

export function exportPicture(p: Painting, paper: PaperId, type: "image/png" | "image/jpeg" = "image/png"): Promise<Blob | null> {
  const c = flatPicture(p, paper);
  return new Promise((res) => c.toBlob((b) => res(b), type, 0.92));
}

/** The drawing alone (transparent where nothing is drawn), to bring it back quickly next visit. */
export function basePicture(p: Painting): Promise<Blob | null> {
  return new Promise((res) => p.base.toBlob((b) => res(b), "image/png"));
}

/** A small example of a tool, for its button. */
export function drawSample(g: C2, hd: Head, w: number, h: number) {
  const pts: Pt[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push({ x: w * (0.14 + t * 0.72), y: h * (0.5 + Math.sin(t * Math.PI * 2) * 0.22), p: 0.35 + Math.sin(t * Math.PI) * 0.4 });
  }
  const sd = new StrokeDraw(hd, "sample");
  if (hd.b === "marker") g.globalAlpha = MARKER_ALPHA;
  sd.add(g, pts);
  g.globalAlpha = 1;
}
