/**
 * Kite Fight's kites, look B "Above the Clouds" (Shoaib picked B, 23 Nov 2026: "the quality of kites better than the
 * mockups"). Each kite is drawn ONCE per shape × colour × size into a sprite (sail, panels, ripstop weave, billow light,
 * hems, stitching, rim light, carbon spars and tip fittings) plus a blurred shadow sprite; a frame only rotates and
 * places those. Tails are ribbons that twist (width and shade follow the twist) and are drawn every frame from a chain.
 *
 * Local units: the kite is 1 long, nose at y = −0.5 (forward), tail at y = +0.5. The sun is low in the upper left.
 */

export type Shape = "diamond" | "fighter" | "hexagon";
export type Pt = readonly [number, number];
export type Paint = { base: string; deep: string; accent: string; cream: string };

/** Kite colours, each with the deeper tone and the accent its panels use (picked to sit on a golden sky). */
export const PAINTS: Paint[] = [
  { base: "#ef6a4a", deep: "#b83a2a", accent: "#2f3a6b", cream: "#fff3df" }, // coral / navy
  { base: "#3b8fd9", deep: "#1f5ea3", accent: "#f2b632", cream: "#fff6e6" }, // sky / saffron
  { base: "#f2b632", deep: "#c47f14", accent: "#b8322f", cream: "#fff8e8" }, // saffron / red
  { base: "#8a5cd6", deep: "#5a3399", accent: "#ffd37a", cream: "#fbf2ff" }, // violet / gold
  { base: "#22a58f", deep: "#11705f", accent: "#ef6a4a", cream: "#f2fff9" }, // teal / coral
  { base: "#e2578f", deep: "#a52c5f", accent: "#2b2d55", cream: "#fff0f5" }, // rose / ink
  { base: "#f4efe4", deep: "#c9bfa9", accent: "#d23f35", cream: "#ffffff" }, // paper white / red
  { base: "#2c3352", deep: "#171b30", accent: "#e8b04a", cream: "#efe6d2" }, // night / brass
];

const SUN = norm([-0.62, -0.78]);

function norm(v: [number, number]): [number, number] {
  const l = Math.hypot(v[0], v[1]) || 1;
  return [v[0] / l, v[1] / l];
}

/** The sail's outline (clockwise from the nose). */
export function outline(shape: Shape): Pt[] {
  if (shape === "diamond")
    return [
      [0, -0.5],
      [0.4, -0.13],
      [0, 0.5],
      [-0.4, -0.13],
    ];
  if (shape === "fighter")
    return [
      [0, -0.5],
      [0.47, 0.0],
      [0, 0.5],
      [-0.47, 0.0],
    ];
  return [
    [0, -0.5],
    [0.4, -0.25],
    [0.4, 0.25],
    [0, 0.5],
    [-0.4, 0.25],
    [-0.4, -0.25],
  ];
}

/** Where the tail ties on, in kite units. */
export const TAIL_AT: Pt = [0, 0.5];

function poly(c: Ctx, pts: Pt[], s: number) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x * s, y * s) : c.moveTo(x * s, y * s)));
  c.closePath();
}

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Can = HTMLCanvasElement | OffscreenCanvas;

function canvas(w: number, h: number): Can {
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(w, h);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function hex(c: string): [number, number, number] {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** `a` mixed toward `b` by t, as rgba(). */
export function mix(a: string, b: string, t: number, alpha = 1): string {
  const x = hex(a);
  const y = hex(b);
  const m = x.map((v, i) => Math.round(v + (y[i] - v) * t));
  return `rgba(${m[0]},${m[1]},${m[2]},${alpha})`;
}

/** The ripstop weave, one tile, laid with a pattern over every sail. */
let weave: Can | null = null;
function weaveTile(): Can {
  if (weave) return weave;
  const t = canvas(24, 24);
  const c = t.getContext("2d") as Ctx;
  c.fillStyle = "rgba(0,0,0,0.045)";
  for (let i = 0; i < 24; i += 3) {
    c.fillRect(i, 0, 1, 24);
    c.fillRect(0, i, 24, 1);
  }
  c.fillStyle = "rgba(0,0,0,0.07)";
  c.fillRect(0, 0, 24, 1);
  c.fillRect(0, 0, 1, 24);
  c.fillStyle = "rgba(255,255,255,0.05)";
  c.fillRect(1, 1, 22, 1);
  weave = t;
  return t;
}

/** The painted panels of each shape (drawn before the light, so the light falls on them too). */
function panels(c: Ctx, shape: Shape, p: Paint, s: number) {
  if (shape === "diamond") {
    // lower half in the deep tone, a cream band under the cross spar, an accent chevron at the nose
    c.fillStyle = mix(p.base, p.deep, 0.55);
    c.beginPath();
    c.moveTo(-0.4 * s, -0.13 * s);
    c.lineTo(0.4 * s, -0.13 * s);
    c.lineTo(0, 0.5 * s);
    c.closePath();
    c.fill();
    c.fillStyle = p.cream;
    c.beginPath();
    c.moveTo(-0.4 * s, -0.13 * s);
    c.lineTo(0.4 * s, -0.13 * s);
    c.lineTo(0.37 * s, -0.07 * s);
    c.lineTo(-0.37 * s, -0.07 * s);
    c.closePath();
    c.fill();
    c.fillStyle = p.accent;
    c.beginPath();
    c.moveTo(0, -0.5 * s);
    c.lineTo(0.17 * s, -0.343 * s);
    c.lineTo(0, -0.29 * s);
    c.lineTo(-0.17 * s, -0.343 * s);
    c.closePath();
    c.fill();
    return;
  }
  if (shape === "fighter") {
    // patang style: nose and tail corners in the accent, a cream moon with a coloured heart in the middle
    c.fillStyle = p.accent;
    c.beginPath();
    c.moveTo(0, -0.5 * s);
    c.lineTo(0.2 * s, -0.287 * s);
    c.quadraticCurveTo(0, -0.22 * s, -0.2 * s, -0.287 * s);
    c.closePath();
    c.fill();
    c.fillStyle = mix(p.base, p.deep, 0.6);
    c.beginPath();
    c.moveTo(0, 0.5 * s);
    c.lineTo(0.16 * s, 0.33 * s);
    c.quadraticCurveTo(0, 0.28 * s, -0.16 * s, 0.33 * s);
    c.closePath();
    c.fill();
    c.fillStyle = p.cream;
    c.beginPath();
    c.arc(0, 0.03 * s, 0.17 * s, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = p.base;
    c.beginPath();
    c.arc(0.045 * s, 0.0, 0.14 * s, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = p.accent;
    c.beginPath();
    c.arc(-0.035 * s, 0.07 * s, 0.045 * s, 0, Math.PI * 2);
    c.fill();
    return;
  }
  // hexagon (rokkaku): a band between the spars in the deep tone, edged with cream, and an accent ring
  c.fillStyle = mix(p.base, p.deep, 0.5);
  c.fillRect(-0.5 * s, -0.25 * s, s, 0.5 * s);
  c.fillStyle = p.cream;
  c.fillRect(-0.5 * s, -0.25 * s, s, 0.035 * s);
  c.fillRect(-0.5 * s, 0.215 * s, s, 0.035 * s);
  c.strokeStyle = p.accent;
  c.lineWidth = 0.05 * s;
  c.beginPath();
  c.arc(0, 0, 0.16 * s, 0, Math.PI * 2);
  c.stroke();
  c.fillStyle = p.cream;
  c.beginPath();
  c.arc(0, 0, 0.075 * s, 0, Math.PI * 2);
  c.fill();
}

/** The spars: [from, to, bend] (bend = how far the middle bows toward the nose). */
function spars(shape: Shape): [Pt, Pt, number][] {
  if (shape === "diamond")
    return [
      [[0, -0.5], [0, 0.5], 0],
      [[-0.4, -0.13], [0.4, -0.13], 0.045],
    ];
  if (shape === "fighter")
    return [
      [[0, -0.5], [0, 0.5], 0],
      [[-0.47, 0], [0.47, 0], 0.2],
    ];
  return [
    [[0, -0.5], [0, 0.5], 0],
    [[-0.4, -0.25], [0.4, -0.25], 0.035],
    [[-0.4, 0.25], [0.4, 0.25], 0.035],
  ];
}

function sparPath(c: Ctx, [a, b, bend]: [Pt, Pt, number], s: number) {
  c.beginPath();
  c.moveTo(a[0] * s, a[1] * s);
  if (bend) c.quadraticCurveTo(((a[0] + b[0]) / 2) * s, ((a[1] + b[1]) / 2 - bend * 2) * s, b[0] * s, b[1] * s);
  else c.lineTo(b[0] * s, b[1] * s);
}

export type Sprite = { img: Can; shadow: Can; half: number; size: number };

/**
 * In play the size a kite is drawn at follows the camera's zoom, which eases at launch and as a string grows. Making a new
 * sprite (with its blurred shadow) for every few pixels of zoom, for every kite on screen at once, froze phones for a frame
 * or more each time. So sprites come in a few fixed sizes (each a third of an octave apart) and are drawn scaled; a size
 * not made yet is stood in for by the nearest one already made, and made later, one a frame (`warmSprite`).
 */
const STEP_OCT = 1 / 3;
export const sizeBucket = (want: number) => Math.round(16 * 2 ** (Math.ceil(Math.log2(Math.max(16, want) / 16) / STEP_OCT - 1e-6) * STEP_OCT));
const pending: [Shape, number, number][] = [];
export function playSprite(shape: Shape, paint: number, want: number): { sp: Sprite; k: number } {
  const size = sizeBucket(want);
  const hit = cache.get(`${shape}|${paint}|${size}`);
  if (hit) return { sp: hit, k: want / hit.size };
  let best: Sprite | null = null;
  const pre = `${shape}|${paint}|`;
  cache.forEach((v, key) => {
    if (key.startsWith(pre) && (!best || Math.abs(Math.log(v.size / want)) < Math.abs(Math.log(best.size / want)))) best = v;
  });
  if (!best) {
    const sp = kiteSprite(shape, paint, size);
    return { sp, k: want / sp.size };
  }
  if (!pending.some((q) => q[0] === shape && q[1] === paint && q[2] === size)) pending.push([shape, paint, size]);
  const b = best as Sprite;
  return { sp: b, k: want / b.size };
}
/** Make one sprite a frame that `playSprite` had to stand in for. */
export function warmSprite() {
  const q = pending.shift();
  if (q) kiteSprite(q[0], q[1], q[2]);
}

const cache = new Map<string, Sprite>();

/** The kite drawn at `size` px long (device pixels), centred in a square of 2·half. Cached. */
export function kiteSprite(shape: Shape, paint: number, size: number): Sprite {
  size = Math.max(16, Math.round(size));
  const key = `${shape}|${paint}|${size}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const p = PAINTS[paint % PAINTS.length];
  const s = size;
  const half = Math.ceil(s * 0.62);
  const img = canvas(half * 2, half * 2);
  const c = img.getContext("2d") as Ctx;
  c.translate(half, half);
  const pts = outline(shape);
  const wide = Math.max(...pts.map((q) => q[0]));
  const lw = Math.max(1, s / 90);

  // the sail: flat paint, panels, weave
  c.save();
  poly(c, pts, s);
  c.clip();
  c.fillStyle = p.base;
  c.fillRect(-half, -half, half * 2, half * 2);
  panels(c, shape, p, s);
  const pat = c.createPattern(weaveTile() as CanvasImageSource, "repeat");
  if (pat) {
    c.save();
    c.scale(Math.max(0.35, s / 260), Math.max(0.35, s / 260));
    c.fillStyle = pat;
    c.fillRect(-half * 3, -half * 3, half * 6, half * 6);
    c.restore();
  }

  // billow: each half of the sail fills like a shallow scoop, lit across its middle, folded at the spine and pulled at the edge
  c.globalCompositeOperation = "multiply";
  for (const side of [-1, 1]) {
    const g = c.createLinearGradient(side * wide * s, 0, 0, 0);
    const lit = side < 0; // the sun is on the left
    g.addColorStop(0, lit ? "#c7bdb2" : "#9d938c");
    g.addColorStop(0.18, lit ? "#efe8df" : "#c8bfb7");
    g.addColorStop(0.5, lit ? "#ffffff" : "#dcd4cc");
    g.addColorStop(0.86, lit ? "#f6f1ea" : "#d2c9c0");
    g.addColorStop(1, lit ? "#beb4aa" : "#968c85");
    c.fillStyle = g;
    c.fillRect(side < 0 ? -half : 0, -half, half, half * 2);
  }
  const v = c.createLinearGradient(0, -0.5 * s, 0, 0.5 * s);
  v.addColorStop(0, "#ffffff");
  v.addColorStop(0.55, "#f3ece4");
  v.addColorStop(1, "#cdbfb3");
  c.fillStyle = v;
  c.fillRect(-half, -half, half * 2, half * 2);

  // tension wrinkles from the spar tips toward the middle (a light ridge with a soft shade under it)
  c.lineCap = "round";
  for (const [a, b, bend] of spars(shape)) {
    if (a[0] === b[0]) continue;
    for (const end of [a, b]) {
      for (let k = 0; k < 3; k++) {
        const ty = (end[1] + 0.12 + k * 0.1) * s;
        c.strokeStyle = "rgba(120,100,90,0.10)";
        c.lineWidth = lw * 1.6;
        c.beginPath();
        c.moveTo(end[0] * s * 0.92, end[1] * s + lw);
        c.quadraticCurveTo(end[0] * s * 0.55, ty - bend * s, end[0] * s * (0.18 + k * 0.05), ty);
        c.stroke();
      }
    }
  }
  c.globalCompositeOperation = "screen";
  for (const [a, b] of spars(shape)) {
    if (a[0] === b[0]) continue;
    for (const end of [a, b]) {
      for (let k = 0; k < 3; k++) {
        const ty = (end[1] + 0.12 + k * 0.1) * s;
        c.strokeStyle = "rgba(255,240,220,0.13)";
        c.lineWidth = lw;
        c.beginPath();
        c.moveTo(end[0] * s * 0.92, end[1] * s - lw);
        c.quadraticCurveTo(end[0] * s * 0.55, ty - lw * 2, end[0] * s * (0.18 + k * 0.05), ty - lw * 1.5);
        c.stroke();
      }
    }
  }
  // the warm sheen where the sail faces the low sun, and the light through the fabric
  const hl = c.createRadialGradient(-wide * 0.5 * s, -0.2 * s, 0, -wide * 0.5 * s, -0.2 * s, 0.42 * s);
  hl.addColorStop(0, "rgba(255,226,170,0.55)");
  hl.addColorStop(0.5, "rgba(255,214,150,0.18)");
  hl.addColorStop(1, "rgba(255,214,150,0)");
  c.fillStyle = hl;
  c.fillRect(-half, -half, half * 2, half * 2);
  c.globalCompositeOperation = "source-over";

  // hem: a folded sleeve round the edge, darker and a little glossy
  poly(c, pts, s);
  c.strokeStyle = mix(p.base, "#1a1420", 0.38, 0.9);
  c.lineWidth = s * 0.055;
  c.stroke();
  poly(c, pts, s);
  c.strokeStyle = "rgba(255,240,220,0.16)";
  c.lineWidth = s * 0.02;
  c.stroke();
  c.restore();

  // stitching just inside the hem
  c.save();
  c.translate(0, 0);
  const inset = pts.map(([x, y]) => [x * 0.9, y * 0.9 + 0.0] as Pt);
  poly(c, inset, s);
  c.setLineDash([lw * 2.2, lw * 1.8]);
  c.strokeStyle = mix(p.cream, "#ffffff", 0.3, 0.55);
  c.lineWidth = Math.max(0.6, lw * 0.7);
  c.stroke();
  c.restore();

  // edge: a crisp dark line all round, then a gold rim on the edges facing the sun
  poly(c, pts, s);
  c.strokeStyle = mix(p.deep, "#120c18", 0.5, 0.85);
  c.lineWidth = lw * 1.1;
  c.lineJoin = "round";
  c.stroke();
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const n = norm([b[1] - a[1], -(b[0] - a[0])]);
    const f = n[0] * SUN[0] + n[1] * SUN[1];
    if (f <= 0.05) continue;
    c.strokeStyle = `rgba(255,222,150,${(0.35 + 0.6 * f).toFixed(2)})`;
    c.lineWidth = lw * (1 + f);
    c.beginPath();
    c.moveTo((a[0] - n[0] * 0.006) * s, (a[1] - n[1] * 0.006) * s);
    c.lineTo((b[0] - n[0] * 0.006) * s, (b[1] - n[1] * 0.006) * s);
    c.stroke();
  }

  // carbon spars over the sail: soft shadow, dark rod, a thin highlight along the sunny side
  c.lineCap = "round";
  for (const sp of spars(shape)) {
    c.save();
    poly(c, pts, s);
    c.clip();
    sparPath(c, sp, s);
    c.translate(lw * 1.4, lw * 1.8);
    c.strokeStyle = "rgba(40,20,10,0.22)";
    c.lineWidth = s * 0.03;
    c.stroke();
    c.restore();
  }
  for (const sp of spars(shape)) {
    sparPath(c, sp, s);
    c.strokeStyle = "#2a2730";
    c.lineWidth = s * 0.02;
    c.stroke();
    c.save();
    c.translate(-lw * 0.35, -lw * 0.45);
    sparPath(c, sp, s);
    c.strokeStyle = "rgba(255,236,200,0.55)";
    c.lineWidth = Math.max(0.6, s * 0.006);
    c.stroke();
    c.restore();
  }
  // tip fittings and the centre T-joint
  const tips = new Set<string>();
  for (const [a, b] of spars(shape)) for (const q of [a, b]) tips.add(q.join(","));
  for (const t of tips) {
    const [x, y] = t.split(",").map(Number);
    c.fillStyle = "#1b1820";
    c.beginPath();
    c.arc(x * s, y * s, s * 0.022, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(255,236,200,0.6)";
    c.beginPath();
    c.arc(x * s - s * 0.007, y * s - s * 0.008, s * 0.007, 0, Math.PI * 2);
    c.fill();
  }
  for (const [a, b, bend] of spars(shape)) {
    if (a[0] === b[0]) continue;
    const cy = (a[1] - bend) * s;
    c.fillStyle = "#3a3640";
    c.beginPath();
    c.roundRect(-s * 0.03, cy - s * 0.022, s * 0.06, s * 0.044, s * 0.012);
    c.fill();
    c.fillStyle = "rgba(255,236,200,0.35)";
    c.fillRect(-s * 0.022, cy - s * 0.017, s * 0.044, Math.max(0.6, s * 0.007));
  }

  // the shadow: the outline, soft, for the clouds below
  const shadow = canvas(half * 2, half * 2);
  const sc = shadow.getContext("2d") as Ctx;
  sc.translate(half, half);
  sc.filter = `blur(${Math.max(1, s * 0.035)}px)`;
  poly(sc, pts.map(([x, y]) => [x * 0.94, y * 0.94] as Pt), s);
  sc.fillStyle = "rgba(90,52,40,1)";
  sc.fill();

  const out: Sprite = { img, shadow, half, size: s };
  cache.set(key, out);
  return out;
}

/** Draw a kite: centre (x, y) in device pixels, heading `ang` (0 = nose up), `flex` 0..1 for the sail breathing in the wind. */
export function drawKite(c: Ctx, sp: Sprite, x: number, y: number, ang: number, flex = 0, k = 1) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(k * (1 - flex * 0.05), k * (1 + flex * 0.015));
  c.drawImage(sp.img as CanvasImageSource, -sp.half, -sp.half);
  c.restore();
}

/** Its shadow on the clouds: pushed away from the sun by the height it flies at. */
export function drawShadow(c: Ctx, sp: Sprite, x: number, y: number, ang: number, lift: number, alpha = 0.28, k = 1) {
  c.save();
  c.globalAlpha = alpha;
  c.translate(x - SUN[0] * lift, y - SUN[1] * lift);
  c.rotate(ang);
  c.scale(0.96 * k, 0.96 * k);
  c.drawImage(sp.shadow as CanvasImageSource, -sp.half, -sp.half);
  c.restore();
}

/**
 * A ribbon tail along `pts` (device pixels, from the kite outward). It twists as it flutters: where it turns edge-on it
 * narrows and darkens, face-on it widens and catches the sun. `phase` moves the twist along it over time.
 */
export function drawTail(c: Ctx, pts: { x: number; y: number }[], width: number, paint: number, phase: number, kind: Shape) {
  const p = PAINTS[paint % PAINTS.length];
  const n = pts.length;
  if (n < 2) return;
  const cols = kind === "fighter" ? [p.accent, p.cream] : kind === "hexagon" ? [p.cream, p.base] : [p.base, p.accent];
  const L: [number, number][] = [];
  const R: [number, number][] = [];
  const shade: number[] = [];
  let run = 0;
  for (let i = 0; i < n; i++) {
    if (i) run += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const d = norm([b.x - a.x, b.y - a.y]);
    const tw = Math.cos(phase + run / (width * 3.2));
    const taper = kind === "fighter" ? 1 - (i / n) * 0.5 : 1 - (i / n) * 0.25;
    const w = (width / 2) * taper * (0.22 + 0.78 * Math.abs(tw));
    L.push([pts[i].x - d[1] * w, pts[i].y + d[0] * w]);
    R.push([pts[i].x + d[1] * w, pts[i].y - d[0] * w]);
    shade.push(tw);
  }
  c.save();
  c.lineJoin = "round";
  // soft shadow of the whole ribbon
  c.globalAlpha = 0.18;
  c.fillStyle = "#5a3428";
  c.beginPath();
  for (let i = 0; i < n; i++) c.lineTo(L[i][0] + width * 0.5, L[i][1] + width * 0.7);
  for (let i = n - 1; i >= 0; i--) c.lineTo(R[i][0] + width * 0.5, R[i][1] + width * 0.7);
  c.fill();
  c.globalAlpha = 1;
  for (let i = 0; i < n - 1; i++) {
    // which face shows: the sign of the twist; how lit: how face-on it is
    const t = (shade[i] + shade[i + 1]) / 2;
    const face = t >= 0 ? cols[0] : cols[1];
    const lit = Math.abs(t);
    c.fillStyle = mix(face, "#2a1a20", 0.42 * (1 - lit));
    c.beginPath();
    c.moveTo(L[i][0], L[i][1]);
    c.lineTo(L[i + 1][0], L[i + 1][1]);
    c.lineTo(R[i + 1][0], R[i + 1][1]);
    c.lineTo(R[i][0], R[i][1]);
    c.closePath();
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = 0.8;
    c.stroke();
    if (lit > 0.75) {
      c.fillStyle = `rgba(255,230,180,${((lit - 0.75) * 1.2).toFixed(2)})`;
      c.fill();
    }
  }
  // bows along a diamond's tail
  if (kind === "diamond") {
    for (let i = 4; i < n - 1; i += 5) {
      const a = pts[i - 1];
      const b = pts[i + 1];
      const d = norm([b.x - a.x, b.y - a.y]);
      const q = pts[i];
      const w = width * 0.95;
      c.fillStyle = mix(p.accent, "#000000", 0.1);
      for (const sgn of [-1, 1]) {
        c.beginPath();
        c.moveTo(q.x, q.y);
        c.lineTo(q.x - d[1] * w * sgn - d[0] * w * 0.5, q.y + d[0] * w * sgn - d[1] * w * 0.5);
        c.lineTo(q.x - d[1] * w * sgn + d[0] * w * 0.5, q.y + d[0] * w * sgn + d[1] * w * 0.5);
        c.closePath();
        c.fill();
      }
      c.fillStyle = p.cream;
      c.beginPath();
      c.arc(q.x, q.y, width * 0.45, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}
