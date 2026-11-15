import { ARENA, BE, BF, BH, BK, Char, CHARS, FE, FF, FH, FK, FLOOR, Fighter, Game, HEAD, HIP, NECK, TAUNT_DUR, V, WALL_L, WALL_R, WEAPON, WeaponKind } from "./engine";
import { alleyAnimated, alleyBackline, alleyFloor, alleyForeground, alleyLayers, stageEnd, teaAnimated, teaBackline, teaFloor, teaForeground, teaLayers } from "./stages";

const INK = "#07040b";

/** Words drawn on the canvas (shouts, speech bubbles, banners) are written in English by the engine and
 *  translated here, so the online table can stay language-free. */
let DICT: Record<string, string> = {};
export function setRenderDict(d: Record<string, string>) {
  DICT = d;
}
export function tr(s: string): string {
  if (!s) return s;
  const hit = DICT[s];
  if (hit) return hit;
  let m = /^ROUND (\d+)$/.exec(s);
  if (m && DICT["ROUND {n}"]) return DICT["ROUND {n}"].replace("{n}", m[1]);
  m = /^(.+) WINS$/.exec(s);
  if (m && DICT["{name} WINS"]) return DICT["{name} WINS"].replace("{name}", m[1]);
  m = /^(\d+) DAMAGE$/.exec(s);
  if (m && DICT["{n} DAMAGE"]) return DICT["{n} DAMAGE"].replace("{n}", m[1]);
  m = /^([A-Z]+)\?!$/.exec(s);
  if (m && DICT[m[1]]) return DICT[m[1]] + "?!";
  return s;
}

// ---------------------------------------------------------------- stages
export type StageId = "dusk" | "moon" | "street" | "garden";
type Pal = {
  name: string; sky: string[]; orb: string; orbGlow: string; orbX: number; orbY: number; orbR: number;
  ridges: string[]; mist: string; mistA: number; back: string; mid: string; floorTop: string; floorBot: string; edge: string;
  light: V; prop: string; particles: "petals" | "embers" | "rain" | "leaves" | "motes";
  /** Weapons only this stage drops. */
  extra?: WeaponKind[];
};
export const STAGES: Record<StageId, Pal> = {
  dusk: {
    name: "Bamboo Temple", sky: ["#160c2c", "#4a2257", "#b8475a", "#ee8a52", "#f7c27c"], orb: "#ffe2a8", orbGlow: "rgba(255,190,120,", orbX: 0.62, orbY: 0.5, orbR: 130,
    ridges: ["#b05a6c", "#7c3d62", "#4e2549"], mist: "255,214,176", mistA: 0.42, back: "#3b1c3c", mid: "#1f0f22", floorTop: "#2a1626", floorBot: "#0b0610", edge: "#ffb27a",
    light: { x: 1, y: -0.55 }, prop: "#ff8a3c", particles: "petals",
  },
  street: {
    name: "Back Alley", sky: ["#2b1d3f", "#6b3b5a", "#d0645a", "#f39a5b", "#ffd28a"], orb: "#fff0c8", orbGlow: "rgba(255,190,120,", orbX: 0.58, orbY: 0.58, orbR: 110,
    ridges: ["#b05a6c", "#7c3d62", "#4e2549"], mist: "255,190,140", mistA: 0.3, back: "#3a2228", mid: "#24161b", floorTop: "#4a3a3c", floorBot: "#141012", edge: "#ffcf8a",
    light: { x: 1, y: -0.5 }, prop: "#ffd28a", particles: "motes", extra: ["cone", "umbrella"],
  },
  garden: {
    name: "Tea House", sky: ["#8ec5ef", "#bfe0f5", "#f6e7cf", "#f9d9b0", "#f3c39a"], orb: "#fff6d8", orbGlow: "rgba(255,236,190,", orbX: 0.22, orbY: 0.3, orbR: 70,
    ridges: ["#9fb9c8", "#86a6b4", "#6f8f99"], mist: "240,246,250", mistA: 0.5, back: "#3c6a48", mid: "#203a28", floorTop: "#cdbf9f", floorBot: "#8a7d62", edge: "#fff6dc",
    light: { x: -1, y: -0.6 }, prop: "#ffcf7a", particles: "leaves", extra: ["rake"],
  },
  moon: {
    name: "Blood Moon Gate", sky: ["#030207", "#0e0410", "#220812", "#3d0c16", "#5e151b"], orb: "#ff5a48", orbGlow: "rgba(255,60,50,", orbX: 0.36, orbY: 0.3, orbR: 120,
    ridges: ["#3a1016", "#250a10", "#15060b"], mist: "255,80,70", mistA: 0.16, back: "#1a0710", mid: "#0d0408", floorTop: "#1d0a0f", floorBot: "#050204", edge: "#ff4a3a",
    light: { x: -0.55, y: -1 }, prop: "#ff7a2c", particles: "embers",
  },
};

type Layers = { far: HTMLCanvasElement; mid: HTMLCanvasElement };
const LW = 2600;
const layerCache = new Map<StageId, Layers>();

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function bamboo(c: CanvasRenderingContext2D, x: number, top: number, bottom: number, w: number, col: string, r: () => number, lean = 0) {
  c.save();
  c.translate(x, bottom);
  c.rotate(lean);
  c.fillStyle = col;
  c.beginPath();
  c.roundRect(-w / 2, top - bottom, w, bottom - top, w / 2);
  c.fill();
  for (let y = -40; y > top - bottom + 20; y -= 50 + r() * 35) c.fillRect(-w / 2 - 1.5, y, w + 3, Math.max(2, w / 4));
  for (let k = 0; k < 2 + Math.floor(r() * 3); k++) {
    const ly = (top - bottom) * (0.5 + r() * 0.45);
    const d = r() < 0.5 ? -1 : 1;
    for (let j = 0; j < 3; j++) {
      const ln = (30 + r() * 24) * (w / 10);
      c.save();
      c.translate(0, ly);
      c.rotate(d * (0.25 + j * 0.3));
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(d * ln * 0.5, -ln * 0.22, d * ln, ln * 0.12);
      c.quadraticCurveTo(d * ln * 0.5, ln * 0.05, 0, 0);
      c.fill();
      c.restore();
    }
  }
  c.restore();
}

function ridge(c: CanvasRenderingContext2D, col: string, base: number, amp: number, seed: number, mist: string, mistA: number) {
  const r = rng(seed);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(0, 720);
  let x = 0;
  c.lineTo(0, base);
  while (x < LW) {
    x += 70 + r() * 110;
    c.lineTo(x, base - r() * amp);
  }
  c.lineTo(LW, 720);
  c.closePath();
  c.fill();
  const g = c.createLinearGradient(0, base - amp, 0, base + 120);
  g.addColorStop(0, `rgba(${mist},0)`);
  g.addColorStop(1, `rgba(${mist},${mistA})`);
  c.fillStyle = g;
  c.fillRect(0, base - amp, LW, 240);
}

/** The two lived-in stages (built in stages.ts). Not a type guard on purpose. */
function isLived(id: StageId): boolean {
  return id === "street" || id === "garden";
}
function makeLayers(id: StageId): Layers {
  if (isLived(id)) {
    const L = id === "street" ? alleyLayers() : teaLayers();
    layerCache.set(id, L);
    return L;
  }
  const p = STAGES[id];
  const mk = () => {
    const cv = document.createElement("canvas");
    cv.width = LW;
    cv.height = 720;
    return cv;
  };
  const far = mk(), mid = mk();
  const f = far.getContext("2d")!;
  if (id === "street") {
    const r = rng(11);
    for (const [col, base, hmin, hmax, wmin] of [["#141a3c", 470, 120, 300, 50], ["#0e1230", 520, 90, 240, 70]] as const) {
      for (let x = 0; x < LW; ) {
        const w = wmin + r() * 70, h = hmin + r() * (hmax - hmin);
        f.fillStyle = col;
        f.fillRect(x, base - h, w, h + 200);
        if (r() < 0.3) f.fillRect(x + w / 2 - 1, base - h - 30, 2, 30);
        for (let wy = base - h + 12; wy < base - 10; wy += 16) {
          for (let wx = x + 8; wx < x + w - 8; wx += 12) {
            if (r() < 0.32) {
              f.fillStyle = r() < 0.7 ? "rgba(255,210,122,0.75)" : "rgba(127,211,255,0.7)";
              f.fillRect(wx, wy, 5, 7);
            }
          }
        }
        x += w + 4 + r() * 10;
      }
    }
    const g0 = f.createLinearGradient(0, 380, 0, 612);
    g0.addColorStop(0, `rgba(${p.mist},0)`);
    g0.addColorStop(1, `rgba(${p.mist},0.18)`);
    f.fillStyle = g0;
    f.fillRect(0, 380, LW, 232);
  } else {
    ridge(f, p.ridges[0], 400, 90, 7, p.mist, p.mistA);
    ridge(f, p.ridges[1], 450, 70, 19, p.mist, p.mistA);
  }
  if (id === "street" || id === "garden") {
    // (drawn above)
  } else if (id === "dusk") {
    // pagodas on the ridge
    for (const [px, py, sc] of [[520, 405, 1], [1860, 420, 0.8]]) {
      f.fillStyle = "#3a1b3a";
      for (let k = 0; k < 4; k++) {
        const w = (70 - k * 14) * sc, y = py - k * 22 * sc;
        f.beginPath();
        f.moveTo(px - w / 2 - 10 * sc, y);
        f.quadraticCurveTo(px, y - 10 * sc, px + w / 2 + 10 * sc, y);
        f.lineTo(px + w / 2, y - 6 * sc);
        f.lineTo(px - w / 2, y - 6 * sc);
        f.fill();
        f.fillRect(px - w / 2 + 6 * sc, y - 20 * sc, w - 12 * sc, 16 * sc);
      }
    }
  } else {
    // a great gate and broken towers on the ridge
    f.fillStyle = "#12050a";
    const gx = 1300, gy = 470;
    f.fillRect(gx - 150, gy - 190, 26, 190);
    f.fillRect(gx + 124, gy - 190, 26, 190);
    f.beginPath();
    f.moveTo(gx - 200, gy - 200);
    f.quadraticCurveTo(gx, gy - 230, gx + 200, gy - 200);
    f.lineTo(gx + 190, gy - 184);
    f.lineTo(gx - 190, gy - 184);
    f.fill();
    f.fillRect(gx - 170, gy - 160, 340, 14);
    for (const [tx, th] of [[380, 200], [520, 140], [2100, 230], [2260, 160]]) {
      f.fillRect(tx, 470 - th, 40, th);
      f.beginPath();
      f.moveTo(tx - 6, 470 - th);
      f.lineTo(tx + 20, 470 - th - 30);
      f.lineTo(tx + 46, 470 - th);
      f.fill();
    }
  }
  if (id !== "street") ridge(f, p.ridges[2], 500, 50, 31, p.mist, p.mistA * 0.8);

  const m = mid.getContext("2d")!;
  const r = rng(id === "dusk" ? 3 : 5);
  if (id === "street") {
    // close buildings with neon signs, fire escapes and wires
    const signs = ["NOODLES", "24H", "ARCADE", "HOTEL", "KARAOKE", "BAR", "DOJO"];
    const neon = ["#ff4fd8", "#3ff0ff", "#ffd23f", "#7cff6b", "#ff6b3d"];
    let k = 0;
    for (let x = -20; x < LW; ) {
      const w = 160 + r() * 140, h = 280 + r() * 200;
      m.fillStyle = p.mid;
      m.fillRect(x, 612 - h, w, h);
      m.fillStyle = "#0d0f20";
      for (let wy = 612 - h + 30; wy < 560; wy += 46) for (let wx = x + 18; wx < x + w - 30; wx += 44) m.fillRect(wx, wy, 22, 28);
      m.strokeStyle = "#141734";
      m.lineWidth = 3;
      for (let fy = 612 - h + 80; fy < 540; fy += 70) {
        m.strokeRect(x + 20, fy, 60, 4);
        m.beginPath();
        m.moveTo(x + 22, fy);
        m.lineTo(x + 78, fy - 66);
        m.stroke();
      }
      if (r() < 0.85) {
        const txt = signs[k++ % signs.length];
        const col = neon[Math.floor(r() * neon.length)];
        const sx = x + w * 0.35, sy = 612 - h + 60 + r() * 120;
        m.font = "800 30px 'Arial Black', system-ui, sans-serif";
        const tw = m.measureText(txt).width;
        m.shadowColor = col;
        m.shadowBlur = 18;
        m.strokeStyle = col;
        m.lineWidth = 3;
        m.strokeRect(sx - 10, sy - 30, tw + 20, 42);
        m.fillStyle = col;
        m.fillText(txt, sx, sy);
        m.shadowBlur = 0;
      }
      x += w + 30 + r() * 40;
    }
    m.strokeStyle = "#05060c";
    m.lineWidth = 2;
    for (let x = 0; x < LW; x += 260) {
      m.beginPath();
      m.moveTo(x, 300);
      m.quadraticCurveTo(x + 130, 360, x + 260, 300);
      m.stroke();
    }
  } else if (id === "garden") {
    // trees with round crowns, clipped hedges with flowers, a moon gate in the wall
    m.fillStyle = "#4a6b4a";
    m.fillRect(0, 520, LW, 92);
    m.fillStyle = "#3f5d40";
    for (let x = 0; x < LW; x += 48) m.fillRect(x, 520, 46, 6);
    m.fillStyle = "#c9b98f";
    m.beginPath();
    m.arc(1300, 560, 70, Math.PI, 0);
    m.fill();
    m.fillStyle = "#24402c";
    m.beginPath();
    m.arc(1300, 560, 56, Math.PI, 0);
    m.fill();
    for (let x = 30; x < LW; x += 180 + r() * 160) {
      const h = 200 + r() * 160;
      m.fillStyle = "#2b2016";
      m.fillRect(x - 6, 612 - h, 12, h);
      m.fillStyle = r() < 0.4 ? "#c98aa8" : p.back;
      for (let i = 0; i < 6; i++) {
        m.beginPath();
        m.arc(x + (r() - 0.5) * 120, 612 - h - 10 + (r() - 0.5) * 70, 40 + r() * 30, 0, Math.PI * 2);
        m.fill();
      }
    }
    for (let x = -30; x < LW; x += 120 + r() * 60) {
      m.fillStyle = p.mid;
      m.beginPath();
      m.roundRect(x, 560, 110, 60, 26);
      m.fill();
      for (let i = 0; i < 8; i++) {
        m.fillStyle = ["#ffd1e1", "#fff3c4", "#ff9fb8", "#ffffff"][Math.floor(r() * 4)];
        m.beginPath();
        m.arc(x + 10 + r() * 90, 566 + r() * 24, 3.5, 0, Math.PI * 2);
        m.fill();
      }
    }
  } else if (id === "dusk") {
    for (let x = -10; x < LW + 20; x += 34) {
      if (r() < 0.35) continue;
      bamboo(m, x + r() * 12, 40 + r() * 200, 612, 7 + r() * 4, p.back, r, (r() - 0.5) * 0.06);
    }
    const g = m.createLinearGradient(0, 360, 0, 612);
    g.addColorStop(0, `rgba(${p.mist},0)`);
    g.addColorStop(1, `rgba(${p.mist},0.35)`);
    m.fillStyle = g;
    m.fillRect(0, 360, LW, 252);
    for (let x = 30; x < LW; x += 160 + r() * 200) bamboo(m, x, -40 + r() * 100, 620, 12 + r() * 6, p.mid, r, (r() - 0.5) * 0.08);
  } else {
    // stone pillars with hanging chains and banners
    for (let x = 60; x < LW; x += 220 + r() * 80) {
      const h = 300 + r() * 160;
      m.fillStyle = p.back;
      m.fillRect(x, 612 - h, 34, h);
      m.fillRect(x - 8, 612 - h, 50, 14);
      if (r() < 0.6) {
        m.fillStyle = "#3a0a12";
        m.beginPath();
        m.moveTo(x + 4, 612 - h + 20);
        m.lineTo(x + 30, 612 - h + 20);
        m.lineTo(x + 30, 612 - h + 140);
        m.lineTo(x + 17, 612 - h + 124);
        m.lineTo(x + 4, 612 - h + 140);
        m.fill();
      }
      m.strokeStyle = p.mid;
      m.lineWidth = 3;
      m.beginPath();
      m.moveTo(x + 34, 612 - h + 30);
      m.quadraticCurveTo(x + 130, 612 - h + 110, x + 230, 612 - h + 40);
      m.stroke();
    }
    const g = m.createLinearGradient(0, 380, 0, 612);
    g.addColorStop(0, `rgba(${p.mist},0)`);
    g.addColorStop(1, `rgba(${p.mist},0.22)`);
    m.fillStyle = g;
    m.fillRect(0, 380, LW, 232);
  }
  const L = { far, mid };
  layerCache.set(id, L);
  return L;
}

// ---------------------------------------------------------------- camera
export type Cam = { x: number; scale: number; ready: boolean; /** Closest framing (world units across) and room around the fighters; phones zoom in closer. */ minVW?: number; pad?: number; /** World height that must fit above the floor (jumps); phones need less. */ minH?: number };
export function newCam(): Cam {
  return { x: ARENA / 2, scale: 1, ready: false };
}
function updateCam(cam: Cam, g: Game, cw: number, ch: number) {
  const [a, b] = g.f;
  const sep = Math.abs(a.x - b.x);
  const vw = Math.max(cam.minVW ?? 960, Math.min(1500, sep + (cam.pad ?? 760)));
  let scale = Math.min(cw / vw, ch / (cam.minH ?? 600));
  scale *= 1 + g.zoomPunch * 0.05;
  const half = cw / scale / 2;
  let x = (a.x + b.x) / 2;
  x = half * 2 >= ARENA ? ARENA / 2 : Math.max(half, Math.min(ARENA - half, x));
  if (!cam.ready) {
    cam.x = x;
    cam.scale = scale;
    cam.ready = true;
  } else {
    cam.x += (x - cam.x) * 0.12;
    cam.scale += (scale - cam.scale) * 0.08;
  }
}

// ---------------------------------------------------------------- fighters
function taper(path: Path2D, a: V, b: V, w1: number, w2: number) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l = Math.hypot(dx, dy) || 0.001;
  const nx = -dy / l, ny = dx / l;
  path.moveTo(a.x + nx * w1 / 2, a.y + ny * w1 / 2);
  path.lineTo(b.x + nx * w2 / 2, b.y + ny * w2 / 2);
  path.arc(b.x, b.y, w2 / 2, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true);
  path.lineTo(a.x - nx * w1 / 2, a.y - ny * w1 / 2);
  path.arc(a.x, a.y, w1 / 2, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true);
  path.closePath();
}

function chainPath(path: Path2D, pts: V[], w0: number, w1: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const u = i / (pts.length - 1);
    const u2 = (i + 1) / (pts.length - 1);
    taper(path, pts[i], pts[i + 1], w0 + (w1 - w0) * u, w0 + (w1 - w0) * u2);
  }
}

/** The fighter's silhouette as separate shapes (filled one by one so overlaps never cancel out). */
export function bodyPath(ch: Char, p: V[], face: number, hair: V[][] | null, hatOn = true, k = 1, bellyK = 1): Path2D[] {
  const parts: Path2D[] = [];
  let path = new Path2D();
  const P = () => {
    path = new Path2D();
    parts.push(path);
    return path;
  };
  const b = ch.body;
  const s = b.h * k;
  const L = b.limb * s;
  const clothed = b.hood || b.hoodie;
  // legs (sweatpants: baggy, gathered at a cuff above the foot) and arms
  if (b.sweats) {
    for (const [hp, kn, ft] of [[HIP, BK, BF], [HIP, FK, FF]] as const) {
      taper(P(), p[hp], p[kn], 21 * L, 17 * L);
      const cx = p[kn].x + (p[ft].x - p[kn].x) * 0.82, cy = p[kn].y + (p[ft].y - p[kn].y) * 0.82;
      taper(P(), p[kn], { x: cx, y: cy }, 17 * L, 14 * L);
      taper(P(), { x: cx, y: cy }, p[ft], 9 * L, 8 * L);
    }
  } else {
    taper(P(), p[HIP], p[BK], 17 * L, 12 * L);
    taper(P(), p[BK], p[BF], 12 * L, 8.5 * L);
    taper(P(), p[HIP], p[FK], 17 * L, 12 * L);
    taper(P(), p[FK], p[FF], 12 * L, 8.5 * L);
  }
  const sleeve = clothed ? 1.25 : 1;
  taper(P(), p[NECK], p[BE], 12 * L * sleeve, 10 * L * sleeve);
  taper(P(), p[BE], p[BH], 10 * L * (clothed ? 1.15 : 1), 7.5 * L * (b.hoodie ? 1.2 : 1));
  taper(P(), p[NECK], p[FE], 12 * L * sleeve, 10 * L * sleeve);
  taper(P(), p[FE], p[FH], 10 * L * (clothed ? 1.15 : 1), 7.5 * L * (b.hoodie ? 1.2 : 1));
  for (const h of [BH, FH]) P().arc(p[h].x, p[h].y, 6.5 * L, 0, Math.PI * 2);
  // feet point forward along the shin's direction of travel
  for (const [k, f] of [[BK, BF], [FK, FF]] as const) {
    const fx = p[f].x + face * 13 * s, fy = p[f].y + 2 * s;
    P();
    path.moveTo(p[f].x, p[f].y);
    taper(P(), p[f], { x: fx, y: fy }, 9 * L, 7 * L);
    void k;
  }
  // torso: chest, waist, hips around the spine
  const n = p[NECK], h = p[HIP];
  const ux = (h.x - n.x), uy = (h.y - n.y);
  const len = Math.hypot(ux, uy) || 1;
  let nx = -uy / len, ny = ux / len;
  if (nx * face < 0) {
    nx = -nx;
    ny = -ny;
  }
  const at = (t: number, off: number) => ({ x: n.x + ux * t + nx * off, y: n.y + uy * t + ny * off });
  const chestF = b.chest * s * (b.female ? 0.62 : 0.62) * (clothed ? 1.12 : 1);
  const chestB = b.chest * s * 0.5 * (clothed ? 1.15 : 1);
  const waist = b.waist * s * 0.5 * (b.hoodie ? 1.25 : 1);
  const hipW = b.hip * s * 0.5 * (clothed ? 1.12 : 1);
  const pts = [at(0, chestF * 0.55), at(0.32, chestF), at(0.7, waist), at(1.02, hipW), at(1.02, -hipW), at(0.7, -waist), at(0.3, -chestB), at(0, -chestB * 0.7)];
  P();
  path.moveTo(pts[0].x, pts[0].y);
  path.quadraticCurveTo(at(0.12, chestF * 1.05).x, at(0.12, chestF * 1.05).y, pts[1].x, pts[1].y);
  path.quadraticCurveTo(at(0.52, (chestF + waist) / 2 * (b.female ? 0.9 : 1)).x, at(0.52, (chestF + waist) / 2 * (b.female ? 0.9 : 1)).y, pts[2].x, pts[2].y);
  path.quadraticCurveTo(at(0.88, hipW * 1.05).x, at(0.88, hipW * 1.05).y, pts[3].x, pts[3].y);
  path.lineTo(pts[4].x, pts[4].y);
  path.quadraticCurveTo(at(0.86, -hipW).x, at(0.86, -hipW).y, pts[5].x, pts[5].y);
  path.quadraticCurveTo(at(0.5, -chestB * 0.9).x, at(0.5, -chestB * 0.9).y, pts[6].x, pts[6].y);
  path.quadraticCurveTo(at(0.12, -chestB).x, at(0.12, -chestB).y, pts[7].x, pts[7].y);
  path.closePath();
  if (b.female) {
    // bust
    P();
    const bc = at(0.3, chestF * 0.78);
    path.moveTo(bc.x + 8.5 * s, bc.y);
    path.arc(bc.x, bc.y, 8.5 * s, 0, Math.PI * 2);
  }
  if (b.belly) {
    // a big round belly out front (pulses on a belly bop)
    P();
    const bw = b.waist * s * 0.82 * b.belly * bellyK;
    const bc = at(0.74, b.waist * s * 0.55 * bellyK);
    path.moveTo(bc.x + bw, bc.y);
    path.ellipse(bc.x, bc.y, bw, bw * 0.92, 0, 0, Math.PI * 2);
    // a little sag over the belt, and chubby back
    const bb = at(0.55, -chestB * 0.5);
    path.moveTo(bb.x + chestB * 0.95, bb.y);
    path.arc(bb.x, bb.y, chestB * 0.95, 0, Math.PI * 2);
  }
  if (b.hoodie) {
    // hood lying down on the shoulders, and the hoodie's hem over the waistband
    P();
    const hc = at(0.06, -chestB * 0.55);
    path.moveTo(hc.x + 13 * s, hc.y);
    path.ellipse(hc.x, hc.y, 13 * s, 10 * s, 0, 0, Math.PI * 2);
    P();
    const h0 = at(0.88, hipW * 1.12), h1 = at(0.98, hipW * 1.12), h2 = at(0.98, -hipW * 1.12), h3 = at(0.88, -hipW * 1.12);
    path.moveTo(h0.x, h0.y);
    path.lineTo(h1.x, h1.y);
    path.lineTo(h2.x, h2.y);
    path.lineTo(h3.x, h3.y);
    path.closePath();
  }
  if (b.skirt) {
    // short wrap skirt flaring out over the thighs
    P();
    const k0 = at(0.86, hipW * 0.95), k1 = at(0.86, -hipW * 0.95);
    const thighF = { x: (p[HIP].x + p[FK].x) / 2, y: (p[HIP].y + p[FK].y) / 2 };
    const thighB = { x: (p[HIP].x + p[BK].x) / 2, y: (p[HIP].y + p[BK].y) / 2 };
    const lo = Math.max(thighF.y, thighB.y) + 6 * s;
    const fx = (thighF.x - p[HIP].x) * face > (thighB.x - p[HIP].x) * face ? thighF.x : thighB.x;
    const bx = fx === thighF.x ? thighB.x : thighF.x;
    path.moveTo(k0.x, k0.y);
    path.lineTo(fx + face * 13 * s, lo);
    path.quadraticCurveTo((fx + bx) / 2, lo + 5 * s, bx - face * 13 * s, lo);
    path.lineTo(k1.x, k1.y);
    path.closePath();
  }
  // neck and head
  taper(P(), p[NECK], p[HEAD], 9 * s, 9 * s);
  const hd = p[HEAD];
  const hr = (b.female ? 17.5 : 18.5) * s * (b.belly ? 1.08 : 1);
  const hx = (hd.x - n.x), hy = (hd.y - n.y);
  const hl = Math.hypot(hx, hy) || 1;
  const upx = hx / hl, upy = hy / hl;
  const bkx = -face, fwx = face;
  P();
  path.moveTo(hd.x + hr, hd.y);
  path.arc(hd.x, hd.y, hr, 0, Math.PI * 2);
  // jaw/chin toward the front
  P();
  path.moveTo(hd.x + fwx * hr * 0.4, hd.y + hr * 0.7);
  path.arc(hd.x + fwx * hr * 0.35, hd.y + hr * 0.45, hr * (b.belly ? 0.66 : 0.5), 0, Math.PI * 2);
  if (b.hood) {
    P();
    path.moveTo(hd.x + bkx * 4 * s + hr + 7 * s, hd.y - 2 * s);
    path.arc(hd.x + bkx * 4 * s, hd.y - 2 * s, hr + 7 * s, 0, Math.PI * 2);
    P();
    path.moveTo(hd.x + bkx * (hr + 4) * s, hd.y);
    path.lineTo(hd.x + bkx * (hr + 12) * s, hd.y + hr * 1.3);
    path.lineTo(hd.x + bkx * 2, hd.y + hr * 1.2);
    path.closePath();
  }
  if (b.hair === "short") {
    P();
    path.moveTo(hd.x + hr + 2 * s, hd.y - 2 * s);
    path.arc(hd.x + bkx * 2 * s + upx * 2, hd.y + upy * 2, hr + 2.5 * s, 0, Math.PI * 2);
  }
  if (b.hair === "bob") {
    P();
    path.moveTo(hd.x + bkx * 5 * s + hr + 4 * s, hd.y + 2 * s);
    path.arc(hd.x + bkx * 5 * s, hd.y + 2 * s, hr + 4 * s, 0, Math.PI * 2);
    P();
    path.moveTo(hd.x, hd.y - hr - 2);
    path.quadraticCurveTo(hd.x + fwx * hr * 1.2, hd.y - hr * 0.9, hd.x + fwx * hr * 1.05, hd.y - hr * 0.1);
    path.lineTo(hd.x, hd.y - hr * 0.4);
    path.closePath();
  }
  if (b.hair === "buns") {
    P();
    path.moveTo(hd.x + upx * (hr + 2) + 9 * s, hd.y + upy * (hr + 2));
    path.arc(hd.x + upx * (hr + 2) + bkx * 4, hd.y + upy * (hr + 2), 9 * s, 0, Math.PI * 2);
    P();
    path.moveTo(hd.x + bkx * (hr + 3) + 9 * s, hd.y - 6 * s);
    path.arc(hd.x + bkx * (hr + 3), hd.y - 6 * s, 9 * s, 0, Math.PI * 2);
  }
  if (b.hair === "topknot") {
    P();
    const kx = hd.x + upx * (hr + 4) - face * 5 * s, ky = hd.y + upy * (hr + 4);
    path.moveTo(kx + 8 * s, ky);
    path.arc(kx, ky, 8 * s, 0, Math.PI * 2);
    taper(P(), { x: kx, y: ky }, { x: kx - face * 14 * s, y: ky + 6 * s }, 7 * s, 3 * s);
  }
  if (b.tophat && hatOn) {
    // a top hat sitting on the head, tilted with it
    const rx = -upy, ry = upx;
    const L2 = (a: number, b2: number) => ({ x: hd.x + rx * a * s + upx * (hr - 3 + b2 * s), y: hd.y + ry * a * s + upy * (hr - 3 + b2 * s) });
    P();
    const pts2 = [L2(-27, 0), L2(27, 0), L2(27, 7), L2(17, 7), L2(16, 44), L2(-16, 44), L2(-17, 7), L2(-27, 7)];
    path.moveTo(pts2[0].x, pts2[0].y);
    for (const q of pts2.slice(1)) path.lineTo(q.x, q.y);
    path.closePath();
  }
  if (b.hair === "long") {
    // full hair: a cap over the scalp, bangs to the front, falling behind
    P();
    path.moveTo(hd.x + hr + 3 * s, hd.y - 2 * s);
    path.arc(hd.x + bkx * 3 * s, hd.y - 2 * s, hr + 3 * s, 0, Math.PI * 2);
    P();
    path.moveTo(hd.x + bkx * 4 * s, hd.y - hr - 3 * s);
    path.quadraticCurveTo(hd.x + fwx * hr * 1.25, hd.y - hr * 0.95, hd.x + fwx * hr * 1.08, hd.y + hr * 0.05);
    path.lineTo(hd.x + fwx * hr * 0.2, hd.y - hr * 0.45);
    path.closePath();
    P();
    // long hair falling down the back, past the shoulders, with a little sway
    const sw = Math.sin(performance.now() / 380) * 2 * s;
    path.moveTo(hd.x + bkx * (hr + 3 * s), hd.y - 4 * s);
    path.quadraticCurveTo(hd.x + bkx * (hr + 12 * s) + sw, hd.y + hr * 1.6, hd.x + bkx * (hr + 4 * s) + sw, hd.y + hr * 3.1);
    path.quadraticCurveTo(hd.x + bkx * (hr * 0.4) + sw, hd.y + hr * 3.0, hd.x + bkx * 2 * s, hd.y + hr * 0.9);
    path.closePath();
  }
  if (b.hair === "pony") {
    P();
    path.moveTo(hd.x + hr + 2, hd.y - 2);
    path.arc(hd.x + bkx * 2, hd.y - 2, hr + 2, 0, Math.PI * 2);
  }
  if (b.hair === "mohawk") {
    for (let k = 0; k < 4; k++) {
      const a = -Math.PI / 2 + (k - 1.2) * 0.42 * -face;
      const bx0 = hd.x + Math.cos(a - 0.18) * hr, by0 = hd.y + Math.sin(a - 0.18) * hr;
      const bx1 = hd.x + Math.cos(a + 0.18) * hr, by1 = hd.y + Math.sin(a + 0.18) * hr;
      const tx = hd.x + Math.cos(a) * (hr + 16 * s) + bkx * 4, ty = hd.y + Math.sin(a) * (hr + 16 * s);
      P();
      path.moveTo(bx0, by0);
      path.lineTo(tx, ty);
      path.lineTo(bx1, by1);
      path.closePath();
    }
  }
  if (b.beard) {
    P();
    path.moveTo(hd.x + fwx * hr * 0.9, hd.y + 2);
    path.quadraticCurveTo(hd.x + fwx * hr * 1.0, hd.y + hr * 1.5, hd.x + fwx * 2, hd.y + hr * 1.35);
    path.lineTo(hd.x + bkx * hr * 0.3, hd.y + hr * 0.6);
    path.closePath();
  }
  if (hair) {
    for (const chain of hair) {
      if (b.headband) chainPath(P(), chain, 5 * s, 2 * s);
      else if (b.hair === "long") chainPath(P(), chain, 15 * s, 6 * s);
      else chainPath(P(), chain, 10 * s, 3.5 * s);
    }
  }
  return parts;
}

function eyes(c: CanvasRenderingContext2D, f: Fighter, alpha = 1) {
  if (f.coneT > 0) return;
  const p = f.pts;
  const hd = p[HEAD];
  const s = f.s;
  const fw = f.face;
  const x = hd.x + fw * 9 * s, y = hd.y - 2 * s;
  c.globalAlpha = alpha;
  c.strokeStyle = "#fff6ea";
  c.fillStyle = "#fff6ea";
  c.lineCap = "round";
  const taunt = f.state === "taunt" ? f.ch.taunt : null;
  if (f.shrinkT > 0 && f.state !== "ko") {
    // scared: big white eyes, tiny shaking pupils, a sweat drop
    const j = Math.sin(performance.now() / 18) * 0.8;
    for (const dx of [0, -fw * 9 * s]) {
      c.fillStyle = "#fff6ea";
      c.beginPath();
      c.ellipse(x + dx, y - 1, 4.4 * s + 1.5, 5.4 * s + 1.5, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = INK;
      c.beginPath();
      c.arc(x + dx + fw * 1 + j, y - 1, 1.3, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "#8fd3ff";
    c.beginPath();
    const sx = hd.x - fw * 14 * s, sy = hd.y - 16 * s + ((performance.now() / 6) % 10);
    c.moveTo(sx, sy - 6);
    c.quadraticCurveTo(sx + 4, sy + 1, sx, sy + 3);
    c.quadraticCurveTo(sx - 4, sy + 1, sx, sy - 6);
    c.fill();
  } else if (taunt === "laugh" || taunt === "stop" || taunt === "crack" && f.st > 1.15) {
    // squeezed shut: ^ ^ laughing, a calm closed line for Syla, wincing for Ronin
    c.lineWidth = 2.2;
    for (const dx of [0, -fw * 9 * s]) {
      c.beginPath();
      if (taunt === "stop") {
        c.moveTo(x + dx - 4 * s, y);
        c.quadraticCurveTo(x + dx, y + 3 * s, x + dx + 4 * s, y);
      } else {
        c.moveTo(x + dx - 4 * s, y + 2 * s);
        c.lineTo(x + dx, y - 3 * s);
        c.lineTo(x + dx + 4 * s, y + 2 * s);
      }
      c.stroke();
    }
  } else if (f.state === "ko" || (taunt === "zap" && f.st > 1.0)) {
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(x - 4, y - 4);
    c.lineTo(x + 4, y + 4);
    c.moveTo(x + 4, y - 4);
    c.lineTo(x - 4, y + 4);
    c.stroke();
  } else if (f.state === "thrown" || f.state === "kneel" || f.dizzy > 0 || (f.state === "down" && f.dizzy > 0)) {
    // dizzy spirals
    c.lineWidth = 1.6;
    for (const dx of [0, -fw * 9 * s]) {
      c.beginPath();
      for (let a = 0; a < Math.PI * 4; a += 0.4) {
        const rr = 0.8 + a * 0.55 * s;
        const ang = a + performance.now() / 120;
        const px = x + dx + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr;
        if (a === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    }
  } else if (f.state === "stun" || f.state === "air" || f.state === "sit") {
    c.beginPath();
    c.arc(x, y, 3.2 * s, 0, Math.PI * 2);
    c.fill();
  } else {
    c.lineWidth = 3 * s;
    c.beginPath();
    c.moveTo(x - fw * 4 * s, y - 1);
    c.lineTo(x + fw * 5 * s, y - 2.5 * s);
    c.stroke();
    if (f.ch.body.female) {
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(x + fw * 4 * s, y - 3 * s);
      c.lineTo(x + fw * 7 * s, y - 6 * s);
      c.stroke();
    }
  }
  c.globalAlpha = 1;
}

function drawFighter(c: CanvasRenderingContext2D, f: Fighter, light: V, t: number) {
  if (f.alpha <= 0.01) return;
  c.save();
  c.globalAlpha = f.alpha;
  if (f.clipFloor) {
    c.beginPath();
    c.rect(-5000, -5000, 10000, 5000 + FLOOR + 2);
    c.clip();
  }
  drawFighterBody(c, f, light, t);
  c.restore();
}

function drawSword(c: CanvasRenderingContext2D, f: Fighter) {
  const p = f.pts;
  const dx = p[FH].x - p[FE].x, dy = p[FH].y - p[FE].y;
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l, uy = dy / l;
  const h = p[FH], s = f.s;
  const tipX = h.x + ux * 92 * s, tipY = h.y + uy * 92 * s;
  c.lineCap = "round";
  c.strokeStyle = "#16161c";
  c.lineWidth = 6 * s;
  c.beginPath();
  c.moveTo(h.x - ux * 14 * s, h.y - uy * 14 * s);
  c.lineTo(h.x + ux * 8 * s, h.y + uy * 8 * s);
  c.stroke();
  c.strokeStyle = f.ch.color;
  c.globalAlpha *= 0.5;
  c.lineWidth = 9 * s;
  c.beginPath();
  c.moveTo(h.x + ux * 10 * s, h.y + uy * 10 * s);
  c.lineTo(tipX, tipY);
  c.stroke();
  c.globalAlpha /= 0.5;
  c.strokeStyle = "#eef3f8";
  c.lineWidth = 3.5 * s;
  c.stroke();
}

/** Kuro's taunt: a top hat out of nowhere (his back pocket...), then a bunny out of the hat. */
function drawHatTrick(c: CanvasRenderingContext2D, f: Fighter, t: number) {
  const st = f.st, s = f.s, p = f.pts;
  if (st < 0.45 || st > 2.05) return;
  const hb = p[BH];
  // the hat, upside down, held by the brim
  c.save();
  c.translate(hb.x + f.face * 4 * s, hb.y + 2 * s);
  c.fillStyle = INK;
  c.strokeStyle = f.ch.color;
  c.lineWidth = 2;
  c.beginPath();
  c.rect(-15 * s, 0, 30 * s, 34 * s);
  c.moveTo(-23 * s, 0);
  c.rect(-23 * s, -5 * s, 46 * s, 6 * s);
  c.fill();
  c.stroke();
  c.restore();
  if (st < 1.15) return;
  // the bunny, held up by the ears
  const hf = p[FH];
  const bx = hf.x, by = hf.y + 6 * s;
  const wig = Math.sin(t * 14) * 0.15;
  c.save();
  c.translate(bx, by);
  c.rotate(wig);
  c.fillStyle = "#f5f1ea";
  c.beginPath();
  c.ellipse(-4 * s, -6 * s, 3 * s, 10 * s, -0.2, 0, Math.PI * 2);
  c.ellipse(4 * s, -6 * s, 3 * s, 10 * s, 0.2, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(0, 8 * s, 8 * s, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(0, 24 * s, 10 * s, 12 * s, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = INK;
  c.beginPath();
  c.arc(-3 * s, 7 * s, 1.3 * s, 0, Math.PI * 2);
  c.arc(3 * s, 7 * s, 1.3 * s, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#ff9fb8";
  c.beginPath();
  c.arc(0, 11 * s, 1.5 * s, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

/** Lag Spike: a loading spinner while Script buffers, colour-split glitch copies while he skips across. */
function drawLag(c: CanvasRenderingContext2D, f: Fighter, path: Path2D[], t: number) {
  const sp = f.special!;
  const hd = f.pts[HEAD];
  if (sp.phase === 0) {
    const cx = hd.x, cy = hd.y - 46 * f.s;
    c.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.floor(t * 12) * (Math.PI / 4);
      c.strokeStyle = `rgba(255,255,255,${0.15 + (i / 8) * 0.85})`;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
      c.lineTo(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11);
      c.stroke();
    }
  }
  if (sp.phase >= 1 && sp.t < 0.7) {
    const j = (Math.random() - 0.5) * 14;
    for (const [col, dx] of [["#00e5ff", -6 + j], ["#ff2bd6", 6 - j]] as const) {
      c.save();
      c.globalAlpha = 0.35;
      c.translate(dx, (Math.random() - 0.5) * 4);
      c.fillStyle = col;
      for (const part of path) c.fill(part);
      c.restore();
    }
  }
}

/** A weapon drawn pointing along +x from its grip at (0,0). */
export function drawWeapon(c: CanvasRenderingContext2D, k: WeaponKind, x: number, y: number, ang: number, s: number, open = false, peel = false, t = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(s, s);
  c.lineCap = "round";
  c.lineJoin = "round";
  const out = (w = 2.5) => {
    c.strokeStyle = INK;
    c.lineWidth = w;
    c.stroke();
  };
  switch (k) {
    case "bat": {
      c.beginPath();
      c.moveTo(-8, -3);
      c.lineTo(20, -4);
      c.quadraticCurveTo(70, -9, 76, -6);
      c.arc(76, 0, 6, -Math.PI / 2, Math.PI / 2);
      c.quadraticCurveTo(70, 9, 20, 4);
      c.lineTo(-8, 3);
      c.closePath();
      c.fillStyle = "#c98a4b";
      c.fill();
      out();
      c.fillStyle = "#6b3d1d";
      c.fillRect(-8, -3.5, 14, 7);
      break;
    }
    case "pan": {
      c.fillStyle = "#3a3f47";
      c.beginPath();
      c.roundRect(-6, -3, 26, 6, 3);
      c.fill();
      out(2);
      c.beginPath();
      c.ellipse(40, 0, 20, 17, 0, 0, Math.PI * 2);
      c.fillStyle = "#2b2f36";
      c.fill();
      out();
      c.fillStyle = "rgba(255,255,255,0.25)";
      c.beginPath();
      c.ellipse(36, -5, 9, 5, -0.5, 0, Math.PI * 2);
      c.fill();
      break;
    }
    case "nunchucks": {
      const sw = Math.sin(t * 25) * 0.9;
      c.fillStyle = "#8b4a2b";
      c.beginPath();
      c.roundRect(-4, -3.5, 26, 7, 3);
      c.fill();
      out(2);
      c.strokeStyle = "#cfd6de";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(22, 0);
      c.quadraticCurveTo(28, 6, 32, 0);
      c.stroke();
      c.save();
      c.translate(32, 0);
      c.rotate(sw);
      c.fillStyle = "#8b4a2b";
      c.beginPath();
      c.roundRect(0, -3.5, 26, 7, 3);
      c.fill();
      out(2);
      c.restore();
      break;
    }
    case "chicken": {
      c.fillStyle = "#ffd84a";
      c.beginPath();
      c.moveTo(-4, -2);
      c.quadraticCurveTo(20, -6, 34, -4);
      c.lineTo(34, 4);
      c.quadraticCurveTo(20, 6, -4, 2);
      c.closePath();
      c.fill();
      out(2);
      c.beginPath();
      c.ellipse(44, 0, 11, 8, 0, 0, Math.PI * 2);
      c.fill();
      out(2);
      c.fillStyle = "#ff3b3b";
      c.beginPath();
      c.arc(46, -9, 3.5, 0, Math.PI * 2);
      c.arc(50, -8, 3, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#ff9a2e";
      c.beginPath();
      c.moveTo(54, -1);
      c.lineTo(61, 1);
      c.lineTo(54, 3);
      c.fill();
      c.fillStyle = INK;
      c.beginPath();
      c.arc(47, -2, 1.6, 0, Math.PI * 2);
      c.fill();
      break;
    }
    case "chair": {
      c.strokeStyle = "#8e98a6";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(60, -6);
      c.moveTo(4, 14);
      c.lineTo(56, 20);
      c.moveTo(10, -2);
      c.lineTo(46, 24);
      c.moveTo(46, -4);
      c.lineTo(12, 22);
      c.stroke();
      c.fillStyle = "#5d6673";
      c.beginPath();
      c.roundRect(20, -10, 40, 9, 3);
      c.fill();
      out(2);
      break;
    }
    case "banana": {
      c.fillStyle = "#ffe066";
      if (peel) {
        for (const a of [-0.9, 0, 0.9]) {
          c.save();
          c.rotate(a - Math.PI / 2);
          c.beginPath();
          c.ellipse(0, 9, 4, 11, 0, 0, Math.PI * 2);
          c.fill();
          out(1.5);
          c.restore();
        }
      } else {
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(16, 14, 34, 2);
        c.quadraticCurveTo(18, 6, 0, -6);
        c.closePath();
        c.fill();
        out(2);
      }
      c.fillStyle = "#5b4a1e";
      c.fillRect(-2, -5, 4, 4);
      break;
    }
    case "cone": {
      c.fillStyle = "#ff7a1a";
      c.beginPath();
      c.moveTo(0, -14);
      c.lineTo(40, -3);
      c.lineTo(40, 3);
      c.lineTo(0, 14);
      c.closePath();
      c.fill();
      out(2);
      c.fillStyle = "#ffffff";
      c.fillRect(16, -9, 7, 18);
      c.fillStyle = "#3a2a20";
      c.fillRect(-4, -16, 4, 32);
      break;
    }
    case "umbrella": {
      c.strokeStyle = "#2a2a2e";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-4, 0);
      c.lineTo(66, 0);
      c.stroke();
      c.beginPath();
      c.arc(-4, 6, 6, Math.PI * 1.5, Math.PI * 0.5, true);
      c.stroke();
      if (open) {
        c.fillStyle = "#e5484d";
        c.beginPath();
        c.moveTo(66, 0);
        c.arc(30, 0, 38, -Math.PI / 2, Math.PI / 2, false);
        c.lineTo(66, 0);
        c.closePath();
        c.fill();
        out(2);
      } else {
        c.fillStyle = "#e5484d";
        c.beginPath();
        c.moveTo(14, -5);
        c.lineTo(62, -1);
        c.lineTo(62, 1);
        c.lineTo(14, 5);
        c.closePath();
        c.fill();
        out(1.5);
      }
      break;
    }
    case "rake": {
      c.strokeStyle = "#a8743f";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(-6, 0);
      c.lineTo(76, 0);
      c.stroke();
      c.strokeStyle = "#6f7782";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(76, -16);
      c.lineTo(76, 16);
      for (let i = -14; i <= 14; i += 7) {
        c.moveTo(76, i);
        c.lineTo(86, i);
      }
      c.stroke();
      break;
    }
  }
  c.restore();
}

function drawBunny(c: CanvasRenderingContext2D, x: number, y: number, dir: number, a: number) {
  c.save();
  c.globalAlpha = a;
  c.translate(x, y);
  c.scale(dir, 1);
  c.fillStyle = "#f5f1ea";
  c.beginPath();
  c.ellipse(0, -12, 13, 10, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(11, -22, 7, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(9, -36, 2.6, 9, -0.3, 0, Math.PI * 2);
  c.ellipse(14, -35, 2.6, 9, 0.2, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(-13, -14, 4, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = INK;
  c.beginPath();
  c.arc(14, -23, 1.4, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function drawBurger(c: CanvasRenderingContext2D, x: number, y: number, s: number, rot = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(s, s);
  c.fillStyle = "#e0a54f";
  c.beginPath();
  c.arc(0, -3, 13, Math.PI, 0);
  c.fill();
  c.fillStyle = "#6fcf4a";
  c.fillRect(-14, -3, 28, 3);
  c.fillStyle = "#5a2e16";
  c.fillRect(-13, 0, 26, 6);
  c.fillStyle = "#e0a54f";
  c.beginPath();
  c.roundRect(-13, 6, 26, 6, 3);
  c.fill();
  c.restore();
}

function drawFighterBody(c: CanvasRenderingContext2D, f: Fighter, light: V, t: number) {
  const p = f.pts;
  const col = f.ch.color;
  // after-images
  for (const gh of f.ghosts) {
    c.globalAlpha = 0.35 * (1 - gh.t / 0.25);
    c.fillStyle = col;
    for (const part of bodyPath(f.ch, gh.pts, f.face, null, true, f.shrinkK)) c.fill(part);
  }
  c.globalAlpha = 1;
  // trail of the striking limb
  if (f.trail.length > 2) {
    const tr = f.trail;
    c.lineCap = "round";
    for (let i = 1; i < tr.length; i++) {
      const u = i / tr.length;
      c.strokeStyle = col;
      c.globalAlpha = u * 0.55;
      c.lineWidth = 4 + u * 20;
      c.beginPath();
      c.moveTo(tr[i - 1].x, tr[i - 1].y);
      c.lineTo(tr[i].x, tr[i].y);
      c.stroke();
      c.strokeStyle = "#fffbe8";
      c.globalAlpha = u * 0.8;
      c.lineWidth = 2 + u * 5;
      c.stroke();
    }
    c.globalAlpha = 1;
  }
  const bellyK = f.bopT > 0 ? 1 + Math.sin((f.bopT / 0.32) * Math.PI) * 0.45 : f.state === "taunt" && f.ch.taunt === "burp" && f.st > 1.2 && f.st < 1.6 ? 1.15 : 1;
  const path = bodyPath(f.ch, p, f.face, f.hair, f.hatOn, f.shrinkK, bellyK);
  c.save();
  if (f.shrinkT > 0) c.translate(Math.sin(t * 90) * 1.2, 0);
  // spin flip (spinning kicks): squash across the hip
  if (f.flipT >= 0) {
    const sx = Math.cos((f.flipT / 0.2) * Math.PI * 2);
    c.translate(p[HIP].x, 0);
    c.scale(Math.sign(sx) * Math.max(0.15, Math.abs(sx)), 1);
    c.translate(-p[HIP].x, 0);
  }
  // rim light on the side facing the stage's light
  c.save();
  c.translate(light.x * 3, light.y * 3);
  c.fillStyle = col;
  c.globalAlpha = 0.95;
  for (const part of path) c.fill(part);
  c.restore();
  c.globalAlpha = 1;
  c.fillStyle = f.flash > 0 ? "#ffffff" : INK;
  for (const part of path) c.fill(part);
  if (f.ch.body.headband) {
    const hd = p[HEAD];
    c.strokeStyle = col;
    c.lineWidth = 4 * f.s;
    c.beginPath();
    c.arc(hd.x, hd.y, 18 * f.s, -Math.PI * 0.95, -Math.PI * 0.05);
    c.stroke();
  }
  if (f.ch.body.tophat && f.hatOn) {
    // band on the hat in the fighter's colour
    const hd = p[HEAD], n = p[NECK];
    const ux = (hd.x - n.x) / 24, uy = (hd.y - n.y) / 24;
    const l = Math.hypot(ux, uy) || 1;
    const upx = ux / l, upy = uy / l, rx = -upy, ry = upx, s2 = f.s, hr = 18.5 * s2;
    c.strokeStyle = col;
    c.lineWidth = 4 * s2;
    c.beginPath();
    c.moveTo(hd.x + rx * -16 * s2 + upx * (hr + 9 * s2), hd.y + ry * -16 * s2 + upy * (hr + 9 * s2));
    c.lineTo(hd.x + rx * 16 * s2 + upx * (hr + 9 * s2), hd.y + ry * 16 * s2 + upy * (hr + 9 * s2));
    c.stroke();
  }
  if (f.ch.body.hoodie) {
    // drawstrings in the fighter's colour
    const n = p[NECK], h = p[HIP];
    c.strokeStyle = col;
    c.lineWidth = 2 * f.s;
    c.lineCap = "round";
    for (const off of [5, 10]) {
      const ox = n.x + f.face * off * f.s, oy = n.y + 4 * f.s;
      c.beginPath();
      c.moveTo(ox, oy);
      c.lineTo(ox + (h.x - n.x) * 0.3, oy + (h.y - n.y) * 0.3);
      c.stroke();
    }
  }
  if (f.ch.body.flower) {
    // a flower behind the ear
    const hd = p[HEAD];
    const fx0 = hd.x - f.face * 12 * f.s, fy0 = hd.y - 14 * f.s;
    c.fillStyle = col;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3;
      c.beginPath();
      c.arc(fx0 + Math.cos(a) * 4.5 * f.s, fy0 + Math.sin(a) * 4.5 * f.s, 3.4 * f.s, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "#fff1a8";
    c.beginPath();
    c.arc(fx0, fy0, 2.4 * f.s, 0, Math.PI * 2);
    c.fill();
  }
  if (f.state === "taunt" && f.ch.taunt === "bunny") drawHatTrick(c, f, t);
  if (f.sword) drawSword(c, f);
  if (f.special?.kind === "sword") drawLag(c, f, path, t);
  if (f.weapon) {
    const e = p[FE], hnd = p[FH];
    const ang = Math.atan2(hnd.y - e.y, hnd.x - e.x);
    const open = f.weapon.kind === "umbrella" && (f.state === "block" || f.state === "cblock" || f.state === "bstun" || (!f.ground && f.vy > 0));
    if (open) drawWeapon(c, "umbrella", hnd.x, hnd.y, -Math.PI / 2 + f.face * 0.25, f.s, true);
    else drawWeapon(c, f.weapon.kind, hnd.x, hnd.y, ang, f.s, false, false, t);
  }
  if (f.coneT > 0) {
    const hd = p[HEAD], n = p[NECK];
    const ang = Math.atan2(hd.y - n.y, hd.x - n.x);
    drawWeapon(c, "cone", hd.x - Math.cos(ang) * 12 * f.s, hd.y - Math.sin(ang) * 12 * f.s, ang, f.s * 1.1);
  }
  if (f.burger) drawBurger(c, p[FH].x + f.face * 6 * f.s, p[FH].y - 4 * f.s, f.s);
  if (f.flash <= 0) eyes(c, f);
  if (f.dizzy > 0 || f.state === "kneel" || (f.state === "thrown" && f.ragT > 0)) {
    const hd = p[HEAD];
    for (let i = 0; i < 3; i++) {
      const a = t * 5 + (i * Math.PI * 2) / 3;
      const sx = hd.x + Math.cos(a) * 26 * f.s, sy = hd.y - 28 * f.s + Math.sin(a) * 7;
      c.fillStyle = "#ffd64a";
      c.beginPath();
      for (let k = 0; k < 10; k++) {
        const aa = -Math.PI / 2 + (k * Math.PI) / 5;
        const rr = k % 2 ? 2.6 : 6;
        c.lineTo(sx + Math.cos(aa) * rr, sy + Math.sin(aa) * rr);
      }
      c.fill();
    }
  }
  if (f.special && f.special.t < 0.3 && f.special.kind !== "teleport" && f.special.kind !== "vanish") {
    c.globalAlpha = 0.25 + Math.sin(t * 40) * 0.15;
    c.fillStyle = col;
    for (const part of path) c.fill(part);
    c.globalAlpha = 1;
  }
  c.restore();
}

/** Friends who aren't fighting sit at the back. They don't just watch: they get up and do their own taunt,
 * Samon eats, someone waves, two of them chat, someone nods off. On big hits everyone jumps up and cheers. */
type Act = "watch" | "taunt" | "snack" | "wave" | "chat" | "doze";
type Fan = { f: Fighter; act: Act; t: number; dur: number };
const crowd = new WeakMap<Game, Fan[]>();
/** Render switches (cover renders turn the watching friends off). */
export const RENDER = { crowd: true };
function nextAct(fan: Fan, others: Fan[]): void {
  const name = fan.f.ch.name;
  const pool: Act[] = ["watch", "watch", "taunt", "wave", "doze"];
  if (name === "Samon") pool.push("snack", "snack");
  if (others.length) pool.push("chat");
  fan.act = pool[Math.floor(Math.random() * pool.length)];
  fan.t = 0;
  fan.dur = fan.act === "taunt" ? TAUNT_DUR_OF(fan.f) : fan.act === "watch" ? 3 + Math.random() * 4 : 3 + Math.random() * 3;
  // a chat needs someone to talk to: they turn to each other
  if (fan.act === "chat") {
    const o = others[0];
    if (o.act === "watch" || o.act === "doze") {
      o.act = "chat";
      o.t = 0;
      o.dur = fan.dur;
    }
  }
}
const TAUNT_DUR_OF = (f: Fighter) => TAUNT_DUR[f.ch.taunt];

/** Moves the near hand (and its elbow) to a point, for small gestures on top of the sitting pose. */
function handTo(f: Fighter, x: number, y: number) {
  const n = f.pts[NECK];
  f.pts[FH].x = x;
  f.pts[FH].y = y;
  f.pts[FE].x = (n.x + x) / 2 + f.face * 6 * f.s;
  f.pts[FE].y = (n.y + y) / 2 + 10 * f.s;
}

function drawSpectators(c: CanvasRenderingContext2D, g: Game, seats: { x: number; y: number; sit: boolean }[], light: V) {
  let list = crowd.get(g);
  if (!list) {
    const busy = new Set(g.f.map((f) => f.ch.name));
    const free = CHARS.slice(0, 5).filter((ch) => !busy.has(ch.name));
    const pick = free.sort(() => Math.random() - 0.5).slice(0, seats.length);
    list = pick.map((ch, i) => {
      const f = new Fighter(0, ch, seats[i].x);
      f.shrinkK = 0.6;
      f.idlePh = Math.random() * 6;
      return { f, act: "watch" as Act, t: 0, dur: 2 + Math.random() * 4 };
    });
    crowd.set(g, list);
  }
  const all = list;
  const cheer = g.zoomPunch > 0.35 || g.phase === "ko";
  const mid = (g.f[0].x + g.f[1].x) / 2;
  all.forEach((fan, i) => {
    const seat = seats[i];
    if (!seat) return;
    const f = fan.f;
    fan.t += 1 / 60;
    if (fan.t > fan.dur) nextAct(fan, all.filter((o) => o !== fan));
    f.idlePh += 1 / 60;
    f.x = seat.x;
    const other = all.find((o, k) => o !== fan && seats[k]);
    const chatting = fan.act === "chat" && other;
    f.face = chatting ? (seats[all.indexOf(other!)].x > seat.x ? 1 : -1) : seat.x < mid ? 1 : -1;
    const standing = cheer || fan.act === "taunt";
    f.state = cheer ? "win" : fan.act === "taunt" ? "taunt" : "sit";
    f.st = fan.t;
    f.burger = !cheer && fan.act === "snack";
    f.y = standing ? seat.y - 68 * f.s : seat.y - 56 * f.s;
    const tg = f.targets(g.time + i);
    f.pts = tg.map((q) => ({ x: q.x, y: q.y, px: q.x, py: q.y }));
    if (!cheer) {
      const h = f.pts[HEAD], n = f.pts[NECK], s = f.s, t = fan.t;
      if (fan.act === "wave") handTo(f, h.x + f.face * 16 * s + Math.sin(t * 9) * 10 * s, h.y - 34 * s);
      else if (fan.act === "snack") {
        // a bite every second or so
        const k = Math.max(0, Math.sin(t * 3.4));
        handTo(f, n.x + f.face * (30 - k * 18) * s, n.y + (26 - k * 30) * s);
      } else if (fan.act === "chat") handTo(f, n.x + f.face * (26 + Math.sin(t * 6) * 6) * s, n.y + (4 + Math.sin(t * 4.3) * 8) * s);
      else if (fan.act === "doze") {
        h.x += f.face * 7 * s;
        h.y += 8 * s;
      }
    }
    drawFighter(c, f, light, g.time);
    if (!cheer && fan.act === "doze" && fan.t > 0.8) {
      // little z's drifting up
      c.save();
      c.fillStyle = "rgba(255,243,226,0.75)";
      c.textAlign = "center";
      for (let k = 0; k < 3; k++) {
        const u = (fan.t * 0.5 + k / 3) % 1;
        c.globalAlpha = Math.sin(u * Math.PI) * 0.8;
        c.font = `800 ${Math.round((10 + u * 8) * f.s * 2.2)}px 'Bricolage Grotesque', system-ui, sans-serif`;
        c.fillText("z", f.pts[HEAD].x + f.face * (14 + u * 18) * f.s, f.pts[HEAD].y - (16 + u * 40) * f.s);
      }
      c.restore();
    }
  });
}

/** A fighter standing in their stance, for the select screen. */
export function drawPortrait(c: CanvasRenderingContext2D, ch: Char, w: number, h: number, t: number, flip = false) {
  c.clearRect(0, 0, w, h);
  const f = new Fighter(0, ch, 0);
  f.idlePh = t;
  f.face = flip ? -1 : 1;
  f.x = 0;
  f.y = FLOOR - 68 * ch.body.h;
  const tg = f.targets(t);
  f.pts = tg.map((p) => ({ x: p.x, y: p.y, px: p.x, py: p.y }));
  // settle the hair
  f.hair = f.makeHair();
  const g = new Game(ch, ch);
  for (let i = 0; i < 40; i++) g.stepHair(f, 1 / 60);
  const sc = h / 230;
  c.save();
  c.translate(w / 2, h - 10 * sc);
  c.scale(sc, sc);
  c.translate(0, -FLOOR);
  const gr = c.createRadialGradient(0, FLOOR - 10, 4, 0, FLOOR - 10, 70);
  gr.addColorStop(0, ch.color + "66");
  gr.addColorStop(1, ch.color + "00");
  c.fillStyle = gr;
  c.fillRect(-90, FLOOR - 40, 180, 60);
  drawFighter(c, f, { x: 1, y: -0.6 }, t);
  c.restore();
}

// ---------------------------------------------------------------- effects
function fx(c: CanvasRenderingContext2D, g: Game) {
  for (const e of g.fx) {
    const u = e.t / e.life;
    if (e.kind === "spark") {
      c.strokeStyle = e.color ?? "#fff";
      c.globalAlpha = 1 - u;
      c.lineWidth = e.size ?? 2;
      c.beginPath();
      c.moveTo(e.x, e.y);
      c.lineTo(e.x - e.vx * 0.03, e.y - e.vy * 0.03);
      c.stroke();
    } else if (e.kind === "ink") {
      c.fillStyle = INK;
      c.globalAlpha = 1 - u * 0.7;
      c.beginPath();
      c.ellipse(e.x, e.y, (e.size ?? 4) * (1 + u), (e.size ?? 4) * 0.7, Math.atan2(e.vy, e.vx), 0, Math.PI * 2);
      c.fill();
    } else if (e.kind === "dust") {
      c.fillStyle = e.color ?? "rgba(200,180,170,1)";
      c.globalAlpha = (1 - u) * (e.color ? 0.45 : 0.25);
      c.beginPath();
      c.arc(e.x, e.y, (e.size ?? 8) * (1 + u * 1.5), 0, Math.PI * 2);
      c.fill();
    } else if (e.kind === "flash") {
      const r = 70 * (e.size ?? 1) * (0.6 + u * 0.8);
      const gr = c.createRadialGradient(e.x, e.y, 0, e.x, e.y, r);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.3, "rgba(255,248,220,0.8)");
      gr.addColorStop(1, (e.color ?? "#ffffff") + "00");
      c.globalAlpha = 1 - u;
      c.fillStyle = gr;
      c.beginPath();
      c.arc(e.x, e.y, r, 0, Math.PI * 2);
      c.fill();
      // star burst
      c.fillStyle = "#ffffff";
      c.beginPath();
      const n = 9;
      for (let k = 0; k < n * 2; k++) {
        const a = (k * Math.PI) / n + e.x;
        const rr = (k % 2 ? 10 : 46) * (e.size ?? 1) * (1 - u * 0.5);
        c.lineTo(e.x + Math.cos(a) * rr, e.y + Math.sin(a) * rr);
      }
      c.fill();
    } else if (e.kind === "ring") {
      c.strokeStyle = e.color ?? "#fff";
      c.globalAlpha = 1 - u;
      c.lineWidth = 4 * (1 - u) + 1;
      c.beginPath();
      c.arc(e.x, e.y, (20 + u * 80) * (e.size ?? 1), 0, Math.PI * 2);
      c.stroke();
    } else if (e.kind === "shock") {
      c.strokeStyle = e.color ?? "#fff";
      c.globalAlpha = 1 - u;
      c.lineWidth = 8 * (1 - u) + 2;
      c.beginPath();
      c.ellipse(e.x, e.y, 30 + u * 320, 8 + u * 30, 0, 0, Math.PI * 2);
      c.stroke();
    } else if (e.kind === "ember") {
      c.fillStyle = e.color ?? "#ffb347";
      c.globalAlpha = 1 - u;
      c.beginPath();
      c.arc(e.x, e.y, (e.size ?? 3) * (1 - u * 0.5), 0, Math.PI * 2);
      c.fill();
    } else if (e.kind === "speed") {
      c.strokeStyle = "#fff8e8";
      c.globalAlpha = (1 - u) * 0.6;
      c.lineWidth = 3;
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2 + k * 0.37;
        const r1 = 90 + u * 60, r2 = 220 + (k % 3) * 60 + u * 60;
        c.beginPath();
        c.moveTo(e.x + Math.cos(a) * r1, e.y + Math.sin(a) * r1);
        c.lineTo(e.x + Math.cos(a) * r2, e.y + Math.sin(a) * r2);
        c.stroke();
      }
    } else if (e.kind === "slash") {
      const a = 1 - u;
      c.globalAlpha = a;
      c.strokeStyle = e.color ?? "#fff";
      c.lineWidth = 16 * a;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(e.x, e.y);
      c.lineTo(e.vx, e.y);
      c.stroke();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 3;
      c.stroke();
    } else if (e.kind === "bolt") {
      const a = 1 - u;
      const pts: V[] = [];
      let x = e.x;
      for (let y = FLOOR - 900; y <= FLOOR; y += 60) {
        pts.push({ x, y });
        x = e.x + (Math.sin(y * 0.37 + e.t * 90) * 26) * (1 - (y - FLOOR + 900) / 1100);
      }
      pts.push({ x: e.x, y: FLOOR });
      for (const [w, col] of [[22, e.color ?? "#38bdf8"], [6, "#ffffff"]] as const) {
        c.globalAlpha = a * (w > 10 ? 0.5 : 1);
        c.strokeStyle = col;
        c.lineWidth = w;
        c.lineJoin = "round";
        c.beginPath();
        pts.forEach((q, i) => (i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)));
        c.stroke();
      }
      c.globalAlpha = a * 0.6;
      c.fillStyle = e.color ?? "#38bdf8";
      c.beginPath();
      c.ellipse(e.x, FLOOR, 70, 14, 0, 0, Math.PI * 2);
      c.fill();
    } else if (e.kind === "burger") {
      c.globalAlpha = 1 - Math.max(0, u - 0.7) / 0.3;
      drawBurger(c, e.x, e.y, 1, e.rot ?? 0);
    } else if (e.kind === "bunny") {
      drawBunny(c, e.x, e.y, e.rot ?? 1, u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1);
    } else if (e.kind === "say") {
      // speech bubble above the head
      const txt = tr(e.text ?? "");
      const a = e.t < 0.1 ? e.t / 0.1 : u > 0.85 ? 1 - (u - 0.85) / 0.15 : 1;
      c.save();
      c.globalAlpha = a;
      c.font = "700 19px 'Bricolage Grotesque', system-ui, sans-serif";
      const w = Math.min(340, c.measureText(txt).width + 26);
      const bx = Math.max(WALL_L - 40, Math.min(WALL_R + 40 - w, e.x - w / 2)), by = e.y - 92;
      c.fillStyle = "#fff8ee";
      c.strokeStyle = e.color ?? "#fff";
      c.lineWidth = 3;
      c.beginPath();
      c.roundRect(bx, by - 18, w, 36, 14);
      c.moveTo(e.x - 8, by + 17);
      c.lineTo(e.x, by + 30);
      c.lineTo(e.x + 8, by + 17);
      c.fill();
      c.stroke();
      c.fillStyle = "#fff8ee";
      c.fillRect(e.x - 7, by + 14, 14, 4);
      c.fillStyle = INK;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(txt, bx + w / 2, by + 1, w - 14);
      c.restore();
    } else if (e.kind === "word") {
      const pop = e.t < 0.08 ? 0.6 + (e.t / 0.08) * 0.6 : e.t < 0.16 ? 1.2 - ((e.t - 0.08) / 0.08) * 0.2 : 1;
      c.save();
      c.globalAlpha = u > 0.7 ? 1 - (u - 0.7) / 0.3 : 1;
      c.translate(e.x, e.y);
      c.rotate(e.rot ?? 0);
      c.scale(pop * (e.size ?? 1), pop * (e.size ?? 1));
      c.font = "800 34px 'Bricolage Grotesque', 'Arial Black', system-ui, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineJoin = "round";
      c.strokeStyle = INK;
      c.lineWidth = 8;
      const wtxt = tr(e.text ?? "");
      c.strokeText(wtxt, 0, 0);
      c.fillStyle = e.color ?? "#fff";
      c.fillText(wtxt, 0, 0);
      c.restore();
    }
  }
  c.globalAlpha = 1;
  // weapons: falling (with a shadow marking where), on the floor, flying
  for (const it of g.items) {
    if (it.state === "fall") {
      const k = Math.max(0, Math.min(1, (it.y + 260) / (FLOOR + 260)));
      c.fillStyle = `rgba(0,0,0,${0.15 + k * 0.35})`;
      c.beginPath();
      c.ellipse(it.x, FLOOR + 2, 14 + k * 20, 5, 0, 0, Math.PI * 2);
      c.fill();
    }
    const len = WEAPON[it.kind].len;
    const blink = it.state === "floor" && !it.peel && !it.trap && it.t > 35 ? (Math.sin(it.t * 20) > 0 ? 1 : 0.3) : 1;
    c.globalAlpha = blink;
    if (it.state === "floor") {
      // glow so it reads as "pick me up"
      if (!it.peel && !it.trap) {
        const gl = c.createRadialGradient(it.x, FLOOR - 6, 0, it.x, FLOOR - 6, 46);
        gl.addColorStop(0, "rgba(255,240,200,0.35)");
        gl.addColorStop(1, "rgba(255,240,200,0)");
        c.fillStyle = gl;
        c.fillRect(it.x - 50, FLOOR - 50, 100, 60);
      }
      drawWeapon(c, it.kind, it.x - len / 2, FLOOR - (it.kind === "chair" ? 18 : 6), it.trap ? 0 : 0, 1, false, it.peel);
    } else drawWeapon(c, it.kind, it.x, it.y, it.rot, 1, false, it.peel);
    c.globalAlpha = 1;
  }
  // Trickster's hat in flight
  for (const h of g.hats) {
    const col = g.f[h.owner].ch.color;
    c.save();
    c.translate(h.x, h.y);
    c.rotate(h.spin);
    c.fillStyle = col;
    c.fillRect(-29, -2, 58, 11);
    c.fillRect(-19, -46, 38, 48);
    c.fillStyle = INK;
    c.fillRect(-27, 0, 54, 7);
    c.fillRect(-17, -44, 34, 46);
    c.fillStyle = col;
    c.fillRect(-17, -14, 34, 5);
    c.restore();
  }
  // where lightning is about to fall
  for (const b of g.bolts) {
    if (b.t >= 0) continue;
    const col = g.f[b.owner].ch.color;
    const k = 1 + b.t / 0.28;
    c.globalAlpha = 0.4 + 0.4 * Math.sin(g.time * 40);
    c.strokeStyle = col;
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(b.x, FLOOR, 60 * (1.4 - k * 0.4), 12, 0, 0, Math.PI * 2);
    c.stroke();
    c.globalAlpha = 1;
  }
  // chi orbs
  for (const ob of g.orbs) {
    const col = g.f[ob.owner].ch.color;
    const gr = c.createRadialGradient(ob.x, ob.y, 0, ob.x, ob.y, 40);
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.3, col);
    gr.addColorStop(1, col + "00");
    c.fillStyle = gr;
    c.beginPath();
    c.arc(ob.x, ob.y, 40, 0, Math.PI * 2);
    c.fill();
  }
}

// ---------------------------------------------------------------- the whole frame
type Amb = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; pink: boolean };
let ambient: Amb[] = [];
let ambientStage: StageId | null = null;

/** `gameH`: on phones the fight sits in the top part of the screen and the controls get the ground below it. */
export function render(c: CanvasRenderingContext2D, g: Game, stage: StageId, cam: Cam, cw: number, ch: number, dt: number, gameH = ch) {
  const P = STAGES[stage];
  const L = layerCache.get(stage) ?? makeLayers(stage);
  updateCam(cam, g, cw, gameH);
  const sc = cam.scale;
  const sh = g.shake;
  const shx = sh ? (Math.random() - 0.5) * sh : 0, shy = sh ? (Math.random() - 0.5) * sh : 0;
  const ty = gameH * 0.9 - FLOOR * sc + shy * sc;
  const worldToScreenX = (wx: number) => cw / 2 + (wx - cam.x) * sc + shx * sc;

  // sky
  const sky = c.createLinearGradient(0, 0, 0, ty + 520 * sc);
  P.sky.forEach((col, i) => sky.addColorStop(i / (P.sky.length - 1), col));
  c.fillStyle = sky;
  c.fillRect(0, 0, cw, ch);
  // sun / moon with a halo, barely moving
  const ox = cw * P.orbX - (cam.x - ARENA / 2) * sc * 0.04;
  const oy = ty + (420 - 420 * (1 - P.orbY)) * sc - 120 * sc;
  const halo = c.createRadialGradient(ox, oy, 0, ox, oy, P.orbR * 3 * sc);
  halo.addColorStop(0, P.orbGlow + "0.55)");
  halo.addColorStop(1, P.orbGlow + "0)");
  c.fillStyle = halo;
  c.fillRect(0, 0, cw, ch);
  c.fillStyle = P.orb;
  c.beginPath();
  c.arc(ox, oy, P.orbR * sc, 0, Math.PI * 2);
  c.fill();
  if (stage === "moon") {
    c.fillStyle = "rgba(120,10,20,0.35)";
    for (const [dx, dy, r] of [[-30, -20, 22], [26, 30, 16], [40, -40, 10], [-10, 50, 12]]) {
      c.beginPath();
      c.arc(ox + dx * sc, oy + dy * sc, r * sc, 0, Math.PI * 2);
      c.fill();
    }
  }
  // parallax layers (drawn in world units, scaled like the world)
  const layer = (img: HTMLCanvasElement, f: number) => {
    // the layer point at the screen centre moves only a fraction f of the camera's travel
    const left = cw / 2 - (ARENA / 2 + (cam.x - ARENA / 2) * f - (ARENA / 2 - LW / 2)) * sc + shx * sc * f;
    c.drawImage(img, left, ty, LW * sc, 720 * sc);
  };
  layer(L.far, 0.25);
  layer(L.mid, 0.6);
  if (stage === "street" || stage === "garden") {
    const left = cw / 2 - (ARENA / 2 + (cam.x - ARENA / 2) * 0.6 - (ARENA / 2 - LW / 2)) * sc + shx * sc * 0.6;
    const toX = (lx: number) => left + lx * sc;
    if (stage === "street") alleyAnimated(c, g.time, toX, sc, ty);
    else teaAnimated(c, g.time, toX, sc, ty);
  }

  // floor
  const fy = ty + FLOOR * sc;
  const fl = c.createLinearGradient(0, fy, 0, ch);
  fl.addColorStop(0, P.floorTop);
  fl.addColorStop(1, P.floorBot);
  c.fillStyle = fl;
  c.fillRect(0, fy, cw, ch - fy);
  c.fillStyle = P.edge;
  c.globalAlpha = 0.45;
  c.fillRect(0, fy - 1, cw, 3 * sc);
  c.globalAlpha = 1;
  const lived = isLived(stage);
  if (lived) {
    if (stage === "street") alleyFloor(c, cw, ch, fy, sc, worldToScreenX);
    else teaFloor(c, cw, ch, fy, sc, worldToScreenX);
  }
  c.strokeStyle = "rgba(0,0,0,0.45)";
  c.lineWidth = 2;
  if (!lived) for (let wx = -400; wx < ARENA + 400; wx += 130) {
    const x0 = worldToScreenX(wx);
    const x1 = worldToScreenX(ARENA / 2 + (wx - ARENA / 2) * 1.9);
    c.beginPath();
    c.moveTo(x0, fy);
    c.lineTo(x1, ch);
    c.stroke();
  }
  if (!lived) for (const yy of [0.25, 0.6]) {
    c.beginPath();
    c.moveTo(0, fy + (ch - fy) * yy);
    c.lineTo(cw, fy + (ch - fy) * yy);
    c.stroke();
  }
  // light pooled on the stones under the sun/moon
  const pool = c.createRadialGradient(ox, fy + 10 * sc, 0, ox, fy + 10 * sc, 360 * sc);
  pool.addColorStop(0, P.orbGlow + "0.25)");
  pool.addColorStop(1, P.orbGlow + "0)");
  c.fillStyle = pool;
  c.fillRect(0, fy, cw, ch - fy);

  // world space
  c.save();
  c.translate(cw / 2 - cam.x * sc + shx * sc, ty);
  c.scale(sc, sc);
  if (lived) {
    const seats = stage === "street" ? alleyBackline(c, g.time) : teaBackline(c, g.time);
    if (RENDER.crowd) drawSpectators(c, g, seats, P.light);
  }
  // arena ends: stone posts with lamps (where wall bounces happen)
  for (const wx of [WALL_L - 34, WALL_R + 34]) {
    if (lived) {
      stageEnd(c, stage as "street" | "garden", wx, wx < ARENA / 2, g.time);
      continue;
    }
    if (stage === "street" || stage === "garden") {
      const flick = stage === "street" ? (Math.sin(g.time * 37 + wx) > 0.97 ? 0.4 : 1) : 1;
      const ly = stage === "street" ? FLOOR - 300 : FLOOR - 120;
      const lg = c.createRadialGradient(wx, ly, 0, wx, ly, stage === "street" ? 140 : 80);
      lg.addColorStop(0, P.prop + (stage === "street" ? "aa" : "cc"));
      lg.addColorStop(1, P.prop + "00");
      c.globalAlpha = flick;
      c.fillStyle = lg;
      c.beginPath();
      c.arc(wx, ly, stage === "street" ? 140 : 80, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
      c.fillStyle = "#07070d";
      if (stage === "street") {
        c.fillRect(wx - 6, FLOOR - 300, 12, 300);
        c.beginPath();
        c.roundRect(wx - 30, FLOOR - 312, 60, 14, 6);
        c.fill();
        c.fillStyle = P.prop;
        c.globalAlpha = flick;
        c.fillRect(wx - 24, FLOOR - 299, 48, 5);
        c.globalAlpha = 0.12 * flick;
        c.beginPath();
        c.moveTo(wx - 24, FLOOR - 296);
        c.lineTo(wx + 24, FLOOR - 296);
        c.lineTo(wx + 110, FLOOR);
        c.lineTo(wx - 110, FLOOR);
        c.closePath();
        c.fill();
        c.globalAlpha = 1;
      } else {
        // stone lantern
        c.fillRect(wx - 10, FLOOR - 90, 20, 90);
        c.fillRect(wx - 28, FLOOR - 104, 56, 14);
        c.fillStyle = "#ffd28a";
        c.fillRect(wx - 16, FLOOR - 140, 32, 36);
        c.fillStyle = "#07070d";
        c.fillRect(wx - 16, FLOOR - 140, 6, 36);
        c.fillRect(wx + 10, FLOOR - 140, 6, 36);
        c.beginPath();
        c.moveTo(wx - 40, FLOOR - 140);
        c.lineTo(wx, FLOOR - 172);
        c.lineTo(wx + 40, FLOOR - 140);
        c.closePath();
        c.fill();
      }
      continue;
    }
    c.fillStyle = "#08040a";
    c.fillRect(wx - 18, FLOOR - 230, 36, 230);
    c.fillRect(wx - 28, FLOOR - 240, 56, 16);
    const flick = 0.85 + Math.sin(g.time * 23 + wx) * 0.08 + Math.sin(g.time * 7) * 0.07;
    const lg = c.createRadialGradient(wx, FLOOR - 262, 0, wx, FLOOR - 262, 90 * flick);
    lg.addColorStop(0, P.prop + "cc");
    lg.addColorStop(1, P.prop + "00");
    c.fillStyle = lg;
    c.beginPath();
    c.arc(wx, FLOOR - 262, 90, 0, Math.PI * 2);
    c.fill();
    if (stage === "moon") {
      c.fillStyle = "#ffd06a";
      c.beginPath();
      c.moveTo(wx - 10, FLOOR - 246);
      c.quadraticCurveTo(wx - 12, FLOOR - 270 * flick, wx, FLOOR - 296 * flick);
      c.quadraticCurveTo(wx + 12, FLOOR - 270 * flick, wx + 10, FLOOR - 246);
      c.fill();
    } else {
      c.fillStyle = P.prop;
      c.beginPath();
      c.roundRect(wx - 13, FLOOR - 280, 26, 32, 8);
      c.fill();
    }
  }
  // shadows
  for (const f of g.f) {
    const hgt = Math.max(0, FLOOR - Math.max(f.pts[BF].y, f.pts[FF].y));
    c.fillStyle = `rgba(0,0,0,${Math.max(0.15, 0.55 - hgt / 500)})`;
    c.beginPath();
    c.ellipse(f.pts[HIP].x, FLOOR + 2, Math.max(24, 52 * f.s - hgt / 10), 7, 0, 0, Math.PI * 2);
    c.fill();
  }
  // attacker on top
  const [a, b] = g.f;
  const order = a.state === "atk" || a.special ? [b, a] : [a, b];
  for (const f of order) drawFighter(c, f, P.light, g.time);
  fx(c, g);
  c.restore();

  // ambient particles (screen space)
  if (ambientStage !== stage || ambient.length === 0) {
    ambientStage = stage;
    ambient = Array.from({ length: P.particles === "rain" ? 90 : 34 }, () => ({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, r: 0.6 + Math.random() * 0.9, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 3, pink: Math.random() < 0.5 }));
  }
  for (const a2 of ambient) {
    if (P.particles === "motes") {
      a2.x += Math.sin(g.time * 0.5 + a2.rot) * 0.004 * dt;
      a2.y -= 0.01 * a2.r * dt;
    } else if (P.particles === "rain") {
      a2.x -= 0.12 * dt;
      a2.y += 1.6 * a2.r * dt;
    } else if (P.particles === "petals" || P.particles === "leaves") {
      a2.x += (-0.02 + Math.sin(g.time + a2.rot) * 0.01) * dt;
      a2.y += 0.05 * a2.r * dt;
    } else {
      a2.x += Math.sin(g.time * 2 + a2.rot) * 0.01 * dt;
      a2.y -= 0.06 * a2.r * dt;
    }
    a2.rot += a2.vr * dt;
    if (a2.y > 1.05) a2.y = -0.05;
    if (a2.y < -0.05) a2.y = 1.05;
    if (a2.x < -0.05) a2.x = 1.05;
    if (a2.x > 1.05) a2.x = -0.05;
    const x = a2.x * cw, y = a2.y * ch;
    if (P.particles === "motes") {
      c.fillStyle = `rgba(255,230,180,${0.25 + 0.25 * Math.sin(g.time * 2 + a2.rot)})`;
      c.beginPath();
      c.arc(x, y, 1.6 * a2.r * sc, 0, Math.PI * 2);
      c.fill();
    } else if (P.particles === "rain") {
      c.strokeStyle = "rgba(170,200,255,0.35)";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x - 4 * sc, y + 22 * a2.r * sc);
      c.stroke();
    } else if (P.particles === "leaves") {
      c.save();
      c.translate(x, y);
      c.rotate(a2.rot);
      c.fillStyle = a2.pink ? "rgba(214,70,40,0.9)" : a2.r > 1.1 ? "rgba(242,160,60,0.9)" : "rgba(232,105,47,0.9)";
      c.beginPath();
      c.ellipse(0, 0, 6 * a2.r * sc, 3 * a2.r * sc, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    } else if (P.particles === "petals") {
      c.save();
      c.translate(x, y);
      c.rotate(a2.rot);
      c.fillStyle = a2.pink ? "rgba(255,179,200,0.85)" : "rgba(43,21,48,0.9)";
      c.beginPath();
      c.ellipse(0, 0, 6 * a2.r * sc, 2.6 * a2.r * sc, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    } else {
      c.fillStyle = a2.pink ? "rgba(255,120,60,0.9)" : "rgba(255,200,90,0.8)";
      c.beginPath();
      c.arc(x, y, 1.8 * a2.r * sc, 0, Math.PI * 2);
      c.fill();
    }
  }
  // foreground: dark shapes standing in a plane in front of the fighters. They belong to the world (fixed
  // places along the arena) and slide past a little faster than the floor, so walking past them gives depth.
  const FG = 1.35;
  const fgX = (wx: number) => cw / 2 + (wx - cam.x) * sc * FG + shx * sc;
  c.fillStyle = "rgba(4,2,6,0.9)";
  if (stage === "dusk") {
    for (const wx of [170, 880, 1560]) {
      const x = fgX(wx);
      if (x < -60 * sc || x > cw + 60 * sc) continue;
      c.beginPath();
      c.roundRect(x - 26 * sc, -20, 52 * sc, ch + 40, 26 * sc);
      c.fill();
    }
  } else if (stage === "garden") {
    teaForeground(c, cw, ch, fgX, g.time);
  } else if (stage === "street") {
    alleyForeground(c, cw, ch, fgX, g.time);
  } else {
    for (const [wx, dir] of [[260, 1], [1440, -1]] as const) {
      const x = fgX(wx), w = ch * 0.48;
      if (x + w < 0 || x - w > cw) continue;
      c.beginPath();
      c.moveTo(x - w * 0.6, ch);
      c.lineTo(x - w * 0.6, ch * 0.92);
      c.quadraticCurveTo(x - w * 0.1 * dir, ch * 0.86, x + w * 0.6, ch);
      c.fill();
    }
  }
  // vignette, and a dark red pulse during the knockout
  const vg = c.createRadialGradient(cw / 2, ch * 0.5, Math.min(cw, ch) * 0.35, cw / 2, ch * 0.5, Math.max(cw, ch) * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.7)");
  c.fillStyle = vg;
  c.fillRect(0, 0, cw, ch);
  if (g.phase === "ko" && g.phaseT < 1.2) {
    c.fillStyle = `rgba(120,0,10,${0.35 * (1 - g.phaseT / 1.2)})`;
    c.fillRect(0, 0, cw, ch);
  }
  // combo counters
  for (const f of g.f) {
    if (f.combo < 2 || f.comboT <= 0) continue;
    const left = f.idx === 0;
    const x = left ? cw * 0.06 : cw * 0.94;
    const y = ch * 0.38;
    const a2 = Math.min(1, f.comboT / 0.3);
    const pop = 1 + Math.max(0, f.comboT - 0.95) * 3;
    c.save();
    c.globalAlpha = a2;
    c.translate(x, y);
    c.scale(pop, pop);
    c.textAlign = left ? "left" : "right";
    c.textBaseline = "alphabetic";
    const big = Math.max(40, Math.min(96, ch * 0.14));
    c.font = `800 ${big}px 'Bricolage Grotesque', 'Arial Black', sans-serif`;
    c.lineJoin = "round";
    c.strokeStyle = INK;
    c.lineWidth = 8;
    c.strokeText(String(f.combo), 0, 0);
    c.fillStyle = "#fff3e2";
    c.fillText(String(f.combo), 0, 0);
    const w = c.measureText(String(f.combo)).width;
    c.font = `800 ${big * 0.34}px 'Bricolage Grotesque', 'Arial Black', sans-serif`;
    c.fillStyle = f.ch.color;
    c.strokeText(tr("HITS"), left ? w + 8 : -w - 8, 0);
    c.fillText(tr("HITS"), left ? w + 8 : -w - 8, 0);
    c.font = `700 ${big * 0.2}px Figtree, system-ui, sans-serif`;
    c.fillStyle = "#ffcf5a";
    c.strokeText(tr(`${Math.round(f.comboDmg)} DAMAGE`), 0, big * 0.32);
    c.fillText(tr(`${Math.round(f.comboDmg)} DAMAGE`), 0, big * 0.32);
    c.restore();
  }
  // banner: ROUND 1, FIGHT!, K.O., winner
  const bn = g.banner;
  if (bn) {
    const pop = bn.t < 0.12 ? 1.6 - (bn.t / 0.12) * 0.6 : 1;
    const fade = g.phase === "fight" ? Math.max(0, 1 - bn.t / 0.8) : 1;
    c.save();
    c.globalAlpha = Math.min(1, bn.t / 0.06) * fade;
    const btxt = tr(bn.text);
    let size = Math.max(40, Math.min(150, Math.min(cw * 0.11, ch * 0.2)));
    c.font = `800 ${size}px 'Bricolage Grotesque', 'Arial Black', sans-serif`;
    // long words ("SYLA GEWINNT") shrink to fit the width
    const tw = c.measureText(btxt).width * 1.12;
    if (tw > cw * 0.9) size = Math.max(26, (size * cw * 0.9) / tw);
    // below the health and chi bars (about 100 px tall), high enough to leave the speech bubbles readable
    c.translate(cw / 2, Math.max(ch * 0.24, 104 + size * 0.55));
    c.scale(pop, pop);
    c.font = `800 ${size}px 'Bricolage Grotesque', 'Arial Black', sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.shadowColor = bn.color;
    c.shadowBlur = 30;
    c.strokeStyle = INK;
    c.lineWidth = size * 0.12;
    c.strokeText(btxt, 0, 0);
    c.shadowBlur = 0;
    const gr = c.createLinearGradient(0, -size / 2, 0, size / 2);
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.45, bn.color);
    gr.addColorStop(1, "#3a0006");
    c.fillStyle = gr;
    c.fillText(btxt, 0, 0);
    if (bn.sub) {
      c.font = `800 ${size * 0.36}px 'Bricolage Grotesque', 'Arial Black', sans-serif`;
      c.lineWidth = 6;
      c.strokeText(tr(bn.sub), 0, size * 0.75);
      c.fillStyle = "#ffd38a";
      c.fillText(tr(bn.sub), 0, size * 0.75);
    }
    c.restore();
  }
}
