/**
 * Lantern Night's canal town, drawn on a 2D canvas: each town is a set of pictures rendered in Blender (plates.ts: three
 * zoom levels, wide pictures for computers and square ones for upright phones, no lanterns in them), and every lantern
 * the player owns is drawn on top from a sheet of rendered lanterns (sprites.ts), dark or lit, with its glow, the light
 * it throws on the stones, its reflection on the water and the ropes it hangs from. Positions come from the camera each
 * picture was rendered with (view.ts), so the lanterns sit exactly where the town plan (towns.ts) puts them.
 *
 * The view picks the closest picture that still shows every owned lantern and fades to the next one as the town grows.
 * A tap anywhere lights the nearest owned lantern; a drag pans, a pinch or the wheel zooms in. No three.js.
 */
import type { Tier } from "../shared/gpuTier";
import { PLATES, PLATE_RES } from "./plates";
import { ATLAS, SPRITES, SPRITE_PPM } from "./sprites";
import { QUAY, spotAt, town as townOf, type Kind, type Town, type TownId } from "./towns";
import { project, type Cam } from "./view";

export type Host = {
  tier: Tier;
  phone: boolean;
  /** the game's clock (seconds into this town), read every frame */
  clock: () => number;
  /** a tap: the lantern it picked (−1 none owned) and where it was */
  onTap: (spot: number, x: number, y: number) => void;
  onSlow?: (t: Tier) => void;
};
export type Scene2D = {
  setTown: (id: TownId) => void;
  setOwned: (owned: Uint8Array) => void;
  setLit: (lit: number[]) => void;
  fire: (order: number[], depth: number[], at: number, until: number) => void;
  setSky: (n: number, win: number) => void;
  zoom: (f: number) => void;
  insets: (top: number, bottom: number) => void;
  screenOf: (spot: number) => { x: number; y: number } | null;
  look: (spot: number) => void;
  dispose: () => void;
};

/** the pictures one town needs in a form (for the loading bar) */
export const plateFiles = (id: TownId, form: "w" | "p") => [0, 1, 2].map((l) => `/lanternnight/${id}_${form}${l}.webp`);
export const ATLAS_FILE = "/lanternnight/lanterns.webp";

const STEP = 0.085; // seconds between one lantern and the next in a chain
const RISE = 0.22;
const FADE = 0.9;

type Look = { key: string; scale: number; glow: string; col: [number, number, number] };
const PAPER_COLS: [string, [number, number, number]][] = [
  ["red", [255, 70, 30]],
  ["amber", [255, 150, 50]],
  ["rose", [255, 105, 95]],
  ["cream", [255, 205, 140]],
];
const RIVER_COLS: [string, [number, number, number]][] = [
  ["amber", [255, 165, 70]],
  ["rose", [255, 120, 105]],
  ["cream", [255, 210, 150]],
];
function rng(seed: number) {
  let k = seed % 2147483647 || 7;
  return () => (k = (k * 16807) % 2147483647) / 2147483647;
}
function lookOf(k: Kind, r: () => number): Look {
  if (k === "paper" || k === "bridge") {
    const [c, col] = k === "bridge" ? PAPER_COLS[r() < 0.5 ? 0 : 1] : PAPER_COLS[Math.floor(r() * 4)];
    return { key: `paper_${c}`, scale: k === "bridge" ? 0.75 : 1, glow: c, col };
  }
  if (k === "river") {
    const [c, col] = RIVER_COLS[Math.floor(r() * 3)];
    return { key: `river_${c}`, scale: 1, glow: c, col };
  }
  if (k === "post") return { key: "post", scale: 1, glow: "cream", col: [255, 200, 130] };
  if (k === "kite") return { key: "kite", scale: 1, glow: "amber", col: [255, 175, 70] };
  return { key: "great", scale: 1, glow: "red", col: [255, 60, 25] };
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, no) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => ok(im);
    im.onerror = () => no(new Error(src));
    im.src = src;
  });
}
/** a soft round glow in one colour, drawn once */
function glowCanvas(col: [number, number, number]): HTMLCanvasElement {
  const n = 128;
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  const [r, gg, b] = col;
  gr.addColorStop(0, `rgba(255,${Math.min(255, gg + 70)},${Math.min(255, b + 80)},0.9)`);
  gr.addColorStop(0.12, `rgba(${r},${gg},${b},0.55)`);
  gr.addColorStop(0.4, `rgba(${r},${gg},${b},0.16)`);
  gr.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, n, n);
  return c;
}

type S = { k: Kind; look: Look; ground: number; water: boolean; on: number; off: number; fadeX: [number, number][] };

export async function mountTown(root: HTMLElement, host: Host, first: TownId, onProgress?: (p: number) => void): Promise<Scene2D> {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  root.prepend(canvas);
  const ctx = canvas.getContext("2d", { alpha: false })!;
  let ratio = Math.min(window.devicePixelRatio || 1, host.tier === 2 ? 2 : host.phone ? 1.5 : 1.25);

  let W = 1, H = 1, cssW = 1, cssH = 1, insetT = 0, insetB = 0;
  let form: "w" | "p" = "w";
  const formFor = () => (root.clientWidth / Math.max(1, root.clientHeight) < 1.15 ? "p" : "w");

  // ---- pictures
  const cache = new Map<string, Promise<HTMLImageElement>>();
  const got = new Map<string, HTMLImageElement>();
  const img = (src: string) => {
    let p = cache.get(src);
    if (!p) {
      p = loadImg(src).then((im) => (got.set(src, im), im));
      cache.set(src, p);
    }
    return p;
  };
  form = formFor();
  const glows: Record<string, HTMLCanvasElement> = {};
  for (const [c, col] of [...PAPER_COLS, ...RIVER_COLS]) glows[c] = glowCanvas(col);

  let tw: Town = townOf(first);
  let S: S[] = [];
  let owned = new Uint8Array(0);
  let order: number[] = []; // far to near
  let ropeSpots: number[][] = [];

  // ---- view state
  let level = 0, prevLevel = -1, fadeT = 1; // fadeT 0..1: the new picture fading in over the old
  let zoomK = 1, zoomTo = 1, panU = 0, panTo = 0;
  let cu = 0.5, cuTo = 0.5, cv = 0.45, cvTo = 0.45;
  let skyN = 0, skyShown = 0, win = 0.5;

  const cams = () => PLATES[tw.id][form];
  const plateSrc = (l: number) => `/lanternnight/${tw.id}_${form}${l}.webp`;
  const res = () => PLATE_RES[form];

  function groundAt(x: number, y: number): number {
    let z = QUAY;
    for (const t of tw.terraces) if (y >= t.y0 - 1e-6) z = t.z;
    return z;
  }
  const inRect = (r: { x0: number; x1: number; y0: number; y1: number }, x: number, y: number) => r.x0 <= x && x <= r.x1 && r.y0 <= y && y <= r.y1;

  function build() {
    const r = rng(tw.spots.length * 131 + tw.id.length);
    S = tw.spots.map((sp) => {
      const water = tw.water.some((w) => inRect(w, sp.x, sp.y)) && !tw.piers.some((p) => inRect(p, sp.x, sp.y));
      const ground = sp.k === "post" ? sp.z - 3.4 : sp.k === "bridge" ? sp.z - 1.35 : water ? 0 : groundAt(sp.x, sp.y);
      // river lanterns slip under bridges and piers: fade them there
      const fadeX: [number, number][] = [];
      if (sp.lane) {
        for (const b of tw.bridges) if (b.ax === "y" && Math.min(b.a, b.b) - 0.5 < sp.y && sp.y < Math.max(b.a, b.b) + 0.5) fadeX.push([b.at - b.w / 2 - 0.6, b.at + b.w / 2 + 0.6]);
        for (const p of tw.piers) if (p.y0 - 0.5 < sp.y && sp.y < p.y1 + 0.5) fadeX.push([p.x0 - 0.6, p.x1 + 0.6]);
      }
      return { k: sp.k, look: lookOf(sp.k, r), ground, water, on: -1e9, off: -1e9, fadeX };
    });
    owned = new Uint8Array(S.length);
    order = S.map((_, i) => i).sort((a, b) => tw.spots[b].y - tw.spots[a].y || tw.spots[b].z - tw.spots[a].z);
    // which lanterns each rope carries (a rope shows once one of them is owned)
    ropeSpots = tw.ropes.map(([ax, ay, az, bx, by, bz]) => {
      const out: number[] = [];
      const L2 = (bx - ax) ** 2 + (by - ay) ** 2;
      tw.spots.forEach((sp, i) => {
        if (sp.lane) return;
        const t = L2 > 0 ? ((sp.x - ax) * (bx - ax) + (sp.y - ay) * (by - ay)) / L2 : 0;
        if (t < -0.02 || t > 1.02) return;
        const px = ax + (bx - ax) * t, py = ay + (by - ay) * t, pz = az + (bz - az) * t;
        if (Math.hypot(sp.x - px, sp.y - py) < 0.35 && Math.abs(sp.z - pz) < 1.2) out.push(i);
      });
      return out;
    });
  }

  /** the closest picture that shows every owned lantern inside the free part of the screen */
  function fit(snap = false) {
    const cs = cams();
    const [iw, ih] = res();
    const pts: [number, number, number][] = [];
    for (let i = 0; i < S.length; i++) {
      if (!owned[i]) continue;
      const sp = tw.spots[i];
      if (sp.lane) pts.push([sp.lane.x0 + 4, sp.y, sp.z], [sp.lane.x1 - 4, sp.y, sp.z]);
      else pts.push([sp.x, sp.y, sp.z]);
    }
    if (!pts.length) pts.push([tw.start[0], tw.start[1], QUAY + 3]);
    let pick = 2;
    let u0 = 0, u1 = 1, v0 = 0, v1 = 1;
    for (let l = 0; l < 3; l++) {
      let a = 1, b = 0, c = 1, d = 0;
      for (const p of pts) {
        const q = project(cs[l], p[0], p[1], p[2]);
        a = Math.min(a, q.u); b = Math.max(b, q.u); c = Math.min(c, q.v); d = Math.max(d, q.v);
      }
      const sc = Math.max(W / iw, H / ih);
      const visU = W / (iw * sc), visV = (H - insetT - insetB) / (ih * sc);
      if (a >= 0.01 && b <= 0.99 && b - a <= visU * 0.94 && d - c <= visV * 0.9 && c >= 0.02 && d <= 0.98) {
        pick = l;
        u0 = a; u1 = b; v0 = c; v1 = d;
        break;
      }
      u0 = a; u1 = b; v0 = c; v1 = d;
    }
    if (pick !== level) {
      prevLevel = snap ? -1 : level;
      level = pick;
      fadeT = snap ? 1 : 0;
      img(plateSrc(level));
      if (level < 2) img(plateSrc(level + 1));
    }
    if (pick === 2 && !(u0 >= 0 && u1 <= 1)) {
      u0 = 0; u1 = 1;
    }
    cuTo = (u0 + u1) / 2;
    cvTo = (v0 + v1) / 2;
    if (snap) {
      cu = cuTo;
      cv = cvTo;
    }
  }

  // ---- mapping: picture of level l → canvas pixels
  type Map = { ox: number; oy: number; s: number; cam: Cam };
  function mapFor(l: number): Map {
    const [iw, ih] = res();
    const s = Math.max(W / iw, H / ih) * zoomK;
    const fx = (insetT + (H - insetB)) / 2;
    let ox = W / 2 - (cu + panU) * iw * s;
    let oy = fx - cv * ih * s;
    ox = Math.min(0, Math.max(W - iw * s, ox));
    oy = Math.min(0, Math.max(H - ih * s, oy));
    return { ox, oy, s, cam: cams()[l] };
  }
  function toScreen(m: Map, x: number, y: number, z: number) {
    const [iw, ih] = res();
    const q = project(m.cam, x, y, z);
    return { x: m.ox + q.u * iw * m.s, y: m.oy + q.v * ih * m.s, ppm: q.ppm * ih * m.s, d: q.depth };
  }
  /** a point on the screen, blended between the two pictures while one fades into the other */
  function at(mA: Map, mB: Map | null, x: number, y: number, z: number) {
    const a = toScreen(mA, x, y, z);
    if (!mB || fadeT >= 1) return a;
    const b = toScreen(mB, x, y, z);
    const k = fadeT * fadeT * (3 - 2 * fadeT);
    return { x: b.x + (a.x - b.x) * k, y: b.y + (a.y - b.y) * k, ppm: b.ppm + (a.ppm - b.ppm) * k, d: a.d };
  }

  // ---- drawing
  let atlas: HTMLImageElement | null = null;
  const sprite = (key: string, x: number, y: number, scale: number, alpha: number) => {
    const sp = SPRITES[key];
    if (!sp || !atlas || alpha <= 0.01) return;
    const [sx, sy, sw, sh, ax, ay] = sp;
    ctx.globalAlpha = alpha;
    ctx.drawImage(atlas, sx, sy, sw, sh, x - ax * scale, y - ay * scale, sw * scale, sh * scale);
  };
  const skyPts = Array.from({ length: 200 }, (_, i) => {
    const r = rng(((i + 1) * 2654435761) % 2147483647);
    r(); r();
    return { x: r(), ph: r() * 60, v: 0.6 + r() * 0.8, s: 0.6 + r() * 0.8, col: ["amber", "red", "cream"][Math.floor(r() * 3)] };
  });
  let lastT = 0;
  function frame(ms: number) {
    const dt = Math.min(0.1, lastT ? (ms - lastT) / 1000 : 0.016);
    lastT = ms;
    const st = host.clock();
    const t = ms / 1000;
    const k = 1 - Math.exp(-dt * 3);
    zoomK += (zoomTo - zoomK) * k;
    panU += (panTo - panU) * k;
    cu += (cuTo - cu) * k;
    cv += (cvTo - cv) * k;
    if (fadeT < 1) fadeT = Math.min(1, fadeT + dt / 0.7);
    const cur = got.get(plateSrc(level));
    const prev = prevLevel >= 0 ? got.get(plateSrc(prevLevel)) : undefined;
    if (!cur && prev) fadeT = 0; // hold the old picture until the new one is in
    const mA = mapFor(level);
    const mB = prevLevel >= 0 && fadeT < 1 && prev ? mapFor(prevLevel) : null;

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#070a16";
    ctx.fillRect(0, 0, W, H);
    const [iw, ih] = res();
    if (mB && prev) {
      // the old picture grows/shrinks towards where the new one puts the same place, then fades out
      ctx.drawImage(prev, mB.ox, mB.oy, iw * mB.s, ih * mB.s);
    }
    if (cur) {
      ctx.globalAlpha = mB ? fadeT * fadeT * (3 - 2 * fadeT) : 1;
      ctx.drawImage(cur, mA.ox, mA.oy, iw * mA.s, ih * mA.s);
      ctx.globalAlpha = 1;
    }

    // how lit each lantern is, and the warm wash over the town as more light up
    const n = S.length;
    const lit = new Float32Array(n);
    let litN = 0;
    for (let i = 0; i < n; i++) {
      if (!owned[i]) continue;
      const s = S[i];
      const up = Math.min(1, Math.max(0, (st - s.on) / RISE));
      const down = st < s.off ? 1 : Math.max(0, 1 - (st - s.off) / FADE);
      lit[i] = up * down;
      if (lit[i] > 0.5) litN++;
    }
    const wash = Math.min(0.16, litN / 1400) + win * 0.03;
    if (wash > 0.005) {
      ctx.globalCompositeOperation = "soft-light";
      ctx.globalAlpha = wash * 3;
      ctx.fillStyle = "#ff9a40";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    // sky lanterns: rise over the town into the sky
    skyShown += (skyN - skyShown) * Math.min(1, dt * 0.8);
    const sn = Math.min(skyPts.length, Math.round(skyShown));
    if (sn > 0) {
      const horizon = Math.max(0, mA.oy + ih * mA.s * 0.3);
      for (let i = 0; i < sn; i++) {
        const p = skyPts[i];
        const life = ((t * p.v * 0.6 + p.ph) % 60) / 60;
        const y = horizon - life * (horizon + 40 * ratio) + 20 * ratio;
        const x = p.x * W + Math.sin(t * 0.2 + p.ph) * 18 * ratio * life;
        const a = Math.min(1, life * 8) * (1 - Math.max(0, life - 0.85) / 0.15);
        const sc = (0.045 + 0.05 * p.s) * (1 - life * 0.55) * ratio;
        ctx.globalCompositeOperation = "lighter";
        const g = glows[p.col];
        const gs = 900 * sc;
        ctx.globalAlpha = a * 0.5;
        ctx.drawImage(g, x - gs / 2, y - gs / 2, gs, gs);
        ctx.globalCompositeOperation = "source-over";
        sprite(`sky_${p.col}`, x, y, sc, a);
      }
    }

    // ropes
    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = "rgba(20,14,12,0.9)";
    ctx.lineWidth = Math.max(1, 1.2 * ratio);
    ctx.beginPath();
    tw.ropes.forEach(([ax, ay, az, bx, by, bz], r) => {
      if (!ropeSpots[r].some((i) => owned[i])) return;
      const a = at(mA, mB, ax, ay, az), b = at(mA, mB, bx, by, bz);
      const m = at(mA, mB, (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2 - 0.28);
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(2 * m.x - (a.x + b.x) / 2, 2 * m.y - (a.y + b.y) / 2, b.x, b.y);
    });
    ctx.stroke();
    ctx.globalAlpha = 1;

    // light on the ground and on the water, under everything
    ctx.globalCompositeOperation = "lighter";
    for (const i of order) {
      if (!owned[i] || lit[i] <= 0.01) continue;
      const s = S[i];
      const [x, y, z] = spotAt(tw.spots[i], st);
      const fa = fadeOf(s, x);
      if (fa <= 0.01) continue;
      const g = glows[s.look.glow];
      if (s.water || tw.water.some((w) => inRect(w, x, y))) {
        // a reflection: a tall soft streak below the lantern
        const p = at(mA, mB, x, y, -z * 0.9);
        const L = 0.5 * p.ppm * (s.k === "great" ? 2 : 1);
        ctx.globalAlpha = lit[i] * 0.55 * fa;
        ctx.drawImage(g, p.x - L * 0.9, p.y - L * 2.6, L * 1.8, L * 5.2);
      } else {
        const p = at(mA, mB, x, y, s.ground + 0.02);
        const R = (s.k === "great" ? 5 : s.k === "post" ? 3.4 : 2.4) * p.ppm;
        ctx.globalAlpha = lit[i] * 0.42 * fa;
        ctx.drawImage(g, p.x - R, p.y - R * 0.42, R * 2, R * 0.84);
      }
    }
    ctx.globalCompositeOperation = "source-over";

    // poles for kites and the great lanterns, then the lanterns far to near
    for (const i of order) {
      if (!owned[i]) continue;
      const s = S[i];
      const [x, y, z0] = spotAt(tw.spots[i], st);
      const z = tw.spots[i].lane ? z0 + Math.sin(st * 1.3 + i) * 0.04 : z0;
      const fa = fadeOf(s, x);
      if (fa <= 0.01) continue;
      const p = at(mA, mB, x, y, z);
      const sc = (p.ppm / SPRITE_PPM) * s.look.scale;
      if (s.k === "kite" || s.k === "great") {
        const g = at(mA, mB, x, y, s.ground);
        ctx.globalAlpha = fa;
        ctx.strokeStyle = "#2a1a12";
        ctx.lineWidth = Math.max(1, 0.12 * p.ppm);
        ctx.beginPath();
        ctx.moveTo(g.x, g.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      const L = lit[i];
      const flare = st >= s.on && st - s.on < 0.6 ? 1 + 1.4 * (1 - (st - s.on) / 0.6) : 1;
      if (L < 0.99) sprite(`${s.look.key}_off`, p.x, p.y, sc, fa);
      if (L > 0.01) sprite(`${s.look.key}_on`, p.x, p.y, sc, L * fa);
      if (L > 0.01) {
        ctx.globalCompositeOperation = "lighter";
        const G = (s.k === "great" ? 7 : s.k === "kite" ? 4 : s.k === "post" ? 3 : 2.4) * p.ppm * flare * s.look.scale;
        ctx.globalAlpha = L * fa * (0.55 + 0.06 * Math.sin(t * 7 + i));
        ctx.drawImage(glows[s.look.glow], p.x - G / 2, p.y - G / 2, G, G);
        ctx.globalCompositeOperation = "source-over";
      }
    }
    ctx.globalAlpha = 1;
  }
  function fadeOf(s: S, x: number) {
    let a = 1;
    for (const [x0, x1] of s.fadeX) {
      if (x > x0 - 0.8 && x < x1 + 0.8) a = Math.min(a, Math.min(Math.abs(x - x0), Math.abs(x - x1), x0 < x && x < x1 ? 0 : 1) / 0.8);
    }
    return Math.max(0, Math.min(1, a));
  }

  // ---- loop with a frame-time watch (only ever lowers the resolution)
  let raf = 0, lastMs = 0, slowSince = 0;
  const loop = (ms: number) => {
    raf = requestAnimationFrame(loop);
    if (document.hidden) return;
    const d = lastMs ? ms - lastMs : 16;
    lastMs = ms;
    if (d > 40 && d < 400) {
      if (!slowSince) slowSince = ms;
      else if (ms - slowSince > 3000 && ratio > 0.75) {
        ratio = Math.max(0.75, ratio - 0.25);
        slowSince = 0;
        resize();
        host.onSlow?.(host.tier > 0 ? ((host.tier - 1) as Tier) : 0);
      }
    } else slowSince = 0;
    frame(ms);
  };
  function resize() {
    cssW = root.clientWidth || 1;
    cssH = root.clientHeight || 1;
    W = Math.round(cssW * ratio);
    H = Math.round(cssH * ratio);
    canvas.width = W;
    canvas.height = H;
    const f = formFor();
    if (f !== form) {
      form = f;
      prevLevel = -1;
      img(plateSrc(level));
    }
    fit(true);
  }
  const ro = new ResizeObserver(() => resize());
  ro.observe(root);

  // ---- input: a tap lights the nearest owned lantern, wherever it lands
  function screenOfIdx(i: number, st: number) {
    const [x, y, z] = spotAt(tw.spots[i], st);
    const mA = mapFor(level);
    const p = toScreen(mA, x, y, z);
    return p;
  }
  function screenOf(i: number) {
    if (i < 0 || i >= S.length) return null;
    const p = screenOfIdx(i, host.clock());
    if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) return null;
    const b = canvas.getBoundingClientRect();
    return { x: b.left + p.x / ratio, y: b.top + p.y / ratio };
  }
  function pick(cx: number, cy: number): number {
    const b = canvas.getBoundingClientRect();
    const px = (cx - b.left) * ratio, py = (cy - b.top) * ratio;
    const st = host.clock();
    let best = -1, bestD = Infinity;
    for (let i = 0; i < S.length; i++) {
      if (!owned[i]) continue;
      const [x] = spotAt(tw.spots[i], st);
      if (fadeOf(S[i], x) < 0.3) continue;
      const p = screenOfIdx(i, st);
      const d = (p.x - px) ** 2 + (p.y - py) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }
  const ptrs = new Map<number, { x: number; y: number; x0: number; y0: number; moved: boolean }>();
  let pinch0 = 0, zoom0 = 1;
  const clampZoom = (z: number) => Math.min(2.4, Math.max(1, z));
  const clampPan = (u: number) => Math.min(0.5, Math.max(-0.5, u));
  const onDown = (e: PointerEvent) => {
    canvas.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false });
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      pinch0 = Math.hypot(a.x - b.x, a.y - b.y);
      zoom0 = zoomTo;
    }
  };
  const onMove = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x;
    p.x = e.clientX;
    p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 10) p.moved = true;
    if (ptrs.size === 2 && pinch0 > 0) {
      const [a, b] = [...ptrs.values()];
      zoomTo = clampZoom(zoom0 * (Math.hypot(a.x - b.x, a.y - b.y) / Math.max(10, pinch0)));
    } else if (p.moved) {
      const [iw] = res();
      const s = Math.max(W / iw, H / res()[1]) * zoomK;
      panTo = clampPan(panTo - (dx * ratio) / (iw * s));
      panU = panTo;
    }
  };
  const onUp = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch0 = 0;
    if (p && !p.moved && ptrs.size === 0) host.onTap(pick(e.clientX, e.clientY), e.clientX, e.clientY);
  };
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    zoomTo = clampZoom(zoomTo * Math.exp(-e.deltaY * 0.0012));
  };
  const onCancel = (e: PointerEvent) => {
    ptrs.delete(e.pointerId);
    pinch0 = 0;
  };
  const noMenu = (e: Event) => e.preventDefault();
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("contextmenu", noMenu);

  function setTown(id: TownId) {
    tw = townOf(id);
    build();
    level = 0;
    prevLevel = -1;
    fadeT = 1;
    panTo = panU = 0;
    zoomTo = zoomK = 1;
    for (const l of [0, 1, 2]) img(plateSrc(l));
    fit(true);
  }

  // ---- first load: the atlas and this town's pictures in the current form
  const first3 = [0, 1, 2].map((l) => `/lanternnight/${first}_${form}${l}.webp`);
  const want = [ATLAS_FILE, ...first3];
  let done = 0;
  await Promise.all(
    want.map((src) =>
      img(src).then(
        (im) => {
          onProgress?.(++done / want.length);
          return im;
        },
        () => {
          onProgress?.(++done / want.length);
          return null;
        },
      ),
    ),
  );
  atlas = got.get(ATLAS_FILE) ?? null;
  if (!atlas) throw new Error("lantern sheet missing");
  void ATLAS;
  setTown(first);
  resize();
  frame(performance.now());
  raf = requestAnimationFrame(loop);

  return {
    setTown,
    setOwned(o) {
      owned = o.slice();
      fit();
    },
    setLit(lit) {
      for (let i = 0; i < S.length; i++) {
        S[i].on = -1e9;
        S[i].off = lit[i] ?? -1e9;
      }
    },
    fire(order, depth, at0, until) {
      order.forEach((j, n) => {
        const s = S[j];
        if (!s) return;
        const on = at0 + depth[n] * STEP;
        if (!(s.on <= at0 && s.off > at0)) s.on = on;
        s.off = until + depth[n] * STEP;
      });
    },
    setSky(n, w) {
      skyN = n;
      win = w;
    },
    zoom(f) {
      zoomTo = clampZoom(zoomTo / f);
    },
    insets(t, b) {
      insetT = t * ratio;
      insetB = b * ratio;
      fit();
    },
    screenOf,
    look(i) {
      const sp = tw.spots[i];
      if (!sp) return;
      const q = project(cams()[level], sp.x, sp.y, sp.z);
      panTo = clampPan(q.u - cu);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("contextmenu", noMenu);
      canvas.remove();
    },
  };
}
