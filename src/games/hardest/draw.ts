/**
 * The Hardest Game: drawing. The level IS the screen: walls run to every edge of the canvas, the floor sits in the
 * middle, nothing floats in a box. Phones held upright see the level turned a quarter (start at the bottom, finish
 * at the top). Sprites were baked in Blender from the approved 3D scene (public/hardest/, SOURCE.txt), so the 2D
 * game keeps the rendered look and stays light.
 */
import { FINISH, FLOOR, WALL, orbAt, type Level, type Mover, type Pt, type State } from "./engine";

export type Sprites = Record<"floor" | "wall" | "start" | "finish" | "orb" | "coin" | "player", HTMLImageElement>;
const NAMES = ["floor", "wall", "start", "finish", "orb", "coin", "player"] as const;

let loading: Promise<Sprites> | null = null;
/** Load the baked sprites once (they are small webp files). */
export function loadSprites(): Promise<Sprites> {
  if (loading) return loading;
  loading = Promise.all(
    NAMES.map(
      (n) =>
        new Promise<[string, HTMLImageElement]>((ok, bad) => {
          const im = new Image();
          im.decoding = "async";
          im.onload = () => ok([n, im]);
          im.onerror = bad;
          im.src = `/hardest/${n}.webp`;
        }),
    ),
  ).then((all) => Object.fromEntries(all) as Sprites);
  loading.catch(() => (loading = null));
  return loading;
}

export type Layout = {
  w: number;
  h: number;
  /** Pixels a tile. */
  cell: number;
  /** Turned a quarter (upright screens): level x runs up the screen. */
  turned: boolean;
  ox: number;
  oy: number;
};

export function layout(lv: Level, w: number, h: number): Layout {
  const turned = h > w * 1.05 && lv.w > lv.h;
  const cols = turned ? lv.h : lv.w;
  const rows = turned ? lv.w : lv.h;
  // the outer wall ring may be cut a little so the floor gets the room (it is just wall, drawn to the edges anyway)
  const cell = Math.max(8, Math.min(w / (cols - 1.2), h / (rows - 1.2)));
  return { w, h, cell, turned, ox: (w - cols * cell) / 2, oy: (h - rows * cell) / 2 };
}

/** Level point → screen pixel. */
export function toScreen(L: Layout, lv: Level, x: number, y: number): Pt {
  if (!L.turned) return [L.ox + x * L.cell, L.oy + y * L.cell];
  return [L.ox + y * L.cell, L.oy + (lv.w - x) * L.cell];
}

/** Screen direction bits (1 up, 2 down, 4 left, 8 right) → level direction bits. */
export function toLevelBits(L: Layout, b: number): number {
  if (!L.turned) return b;
  let o = 0;
  if (b & 1) o |= 8; // screen up = towards the finish (level right)
  if (b & 2) o |= 4;
  if (b & 4) o |= 1;
  if (b & 8) o |= 2;
  return o;
}

const kindAt = (lv: Level, tx: number, ty: number) => (tx < 0 || ty < 0 || tx >= lv.w || ty >= lv.h ? WALL : lv.grid[ty * lv.w + tx]);

/** The level's still parts (walls, floor, pads, rails), painted once per size. */
export function paintStatic(lv: Level, L: Layout, dpr: number, sp: Sprites): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = Math.round(L.w * dpr);
  c.height = Math.round(L.h * dpr);
  const g = c.getContext("2d")!;
  g.scale(dpr, dpr);
  // walls everywhere first
  g.fillStyle = "#070c18";
  g.fillRect(0, 0, L.w, L.h);
  const wallPat = g.createPattern(sp.wall, "repeat")!;
  wallPat.setTransform(new DOMMatrix().translate(L.ox, L.oy).scale((L.cell * 4) / sp.wall.width));
  g.fillStyle = wallPat;
  g.fillRect(0, 0, L.w, L.h);
  g.save();
  g.translate(L.ox, L.oy);
  if (L.turned) g.transform(0, -1, 1, 0, 0, lv.w * L.cell);
  const s = L.cell;
  const pat = (im: HTMLImageElement, tiles: number) => {
    const p = g.createPattern(im, "repeat")!;
    p.setTransform(new DOMMatrix().scale((s * tiles) / im.width));
    return p;
  };
  const floorP = pat(sp.floor, 4);
  const startP = pat(sp.start, 2);
  const finP = pat(sp.finish, 2);
  for (let ty = 0; ty < lv.h; ty++)
    for (let tx = 0; tx < lv.w; tx++) {
      const k = lv.grid[ty * lv.w + tx];
      if (k === WALL) continue;
      g.fillStyle = k === FLOOR ? floorP : k === FINISH ? finP : startP;
      g.fillRect(tx * s, ty * s, s + 0.5, s + 0.5);
    }
  // where the floor meets a wall: the wall's shadow on the floor and a cyan light strip on the wall's lip
  const edges: [number, number, number, number][] = [];
  for (let ty = 0; ty < lv.h; ty++)
    for (let tx = 0; tx < lv.w; tx++) {
      if (lv.grid[ty * lv.w + tx] === WALL) continue;
      const x0 = tx * s;
      const y0 = ty * s;
      const sh = s * 0.32;
      // [neighbour, the lip's line, the shadow's rect (x, y, w, h), the gradient's start and end]
      const sides: [number, number, number[], number[], number[]][] = [
        [tx, ty - 1, [x0, y0, x0 + s, y0], [x0, y0, s, sh], [x0, y0, x0, y0 + sh]],
        [tx, ty + 1, [x0, y0 + s, x0 + s, y0 + s], [x0, y0 + s - sh, s, sh], [x0, y0 + s, x0, y0 + s - sh]],
        [tx - 1, ty, [x0, y0, x0, y0 + s], [x0, y0, sh, s], [x0, y0, x0 + sh, y0]],
        [tx + 1, ty, [x0 + s, y0, x0 + s, y0 + s], [x0 + s - sh, y0, sh, s], [x0 + s, y0, x0 + s - sh, y0]],
      ];
      for (const [nx, ny, line, rect, gr] of sides) {
        if (kindAt(lv, nx, ny) !== WALL) continue;
        edges.push(line as [number, number, number, number]);
        const grad = g.createLinearGradient(gr[0], gr[1], gr[2], gr[3]);
        grad.addColorStop(0, "rgba(0,0,0,0.55)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.fillRect(rect[0], rect[1], rect[2], rect[3]);
      }
    }
  g.lineCap = "round";
  g.shadowColor = "rgba(80, 200, 255, 0.9)";
  g.shadowBlur = s * 0.35;
  g.strokeStyle = "rgba(150, 225, 255, 0.95)";
  g.lineWidth = Math.max(1.5, s * 0.06);
  g.beginPath();
  for (const e of edges) {
    g.moveTo(e[0], e[1]);
    g.lineTo(e[2], e[3]);
  }
  g.stroke();
  g.shadowBlur = 0;
  // the orbs' rails and paths, faint
  g.lineWidth = Math.max(1, s * 0.05);
  for (const m of lv.def.orbs) railPath(g, m, s);
  g.restore();
  return c;
}

function railPath(g: CanvasRenderingContext2D, m: Mover, s: number) {
  g.strokeStyle = "rgba(90, 170, 255, 0.32)";
  g.beginPath();
  if (m.k === "line") {
    g.moveTo(m.a[0] * s, m.a[1] * s);
    g.lineTo(m.b[0] * s, m.b[1] * s);
  } else if (m.k === "orbit") {
    g.setLineDash([s * 0.12, s * 0.18]);
    g.arc(m.c[0] * s, m.c[1] * s, m.r * s, 0, Math.PI * 2);
  } else {
    m.pts.forEach((p, i) => (i ? g.lineTo(p[0] * s, p[1] * s) : g.moveTo(p[0] * s, p[1] * s)));
    g.closePath();
  }
  g.stroke();
  g.setLineDash([]);
}

export type Frame = {
  /** How far between the last two steps this frame falls (0–1), for smooth motion. */
  a: number;
  px: number;
  py: number;
  /** Milliseconds now. */
  t: number;
  /** The fail flash (1 → 0). */
  dead: number;
  ghost: Pt | null;
};

/** One frame: static layer, fail marks, coins, orbs with their trails, the ghost, the player. */
export function paintFrame(g: CanvasRenderingContext2D, base: HTMLCanvasElement, s: State, L: Layout, dpr: number, sp: Sprites, f: Frame) {
  const lv = s.lv;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(base, 0, 0);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.translate(L.ox, L.oy);
  if (L.turned) g.transform(0, -1, 1, 0, 0, lv.w * L.cell);
  const c = L.cell;
  // ghost cubes where you failed before
  g.save();
  g.strokeStyle = "rgba(255, 70, 95, 0.75)";
  g.shadowColor = "rgba(255, 50, 80, 0.8)";
  g.shadowBlur = c * 0.25;
  g.lineWidth = Math.max(1, c * 0.045);
  for (let i = 0; i < s.marks.length; i++) {
    const m = s.marks[i];
    const r = ((i * 47) % 30) - 15;
    g.save();
    g.translate(m[0] * c, m[1] * c);
    g.rotate((r * Math.PI) / 180);
    const q = c * 0.3;
    g.strokeRect(-q, -q, q * 2, q * 2);
    g.globalAlpha = 0.5;
    g.strokeRect(-q * 0.55, -q * 0.55, q * 1.1, q * 1.1);
    g.restore();
  }
  g.restore();
  // coins (spin and bob)
  const cs = lv.def.coins;
  for (let i = 0; i < cs.length; i++) {
    if (s.coins[i]) continue;
    const [x, y] = cs[i];
    const spin = Math.abs(Math.cos(f.t / 520 + i));
    const sz = c * 0.66;
    const glow = g.createRadialGradient(x * c, y * c, 0, x * c, y * c, c * 0.6);
    glow.addColorStop(0, "rgba(255, 190, 70, 0.45)");
    glow.addColorStop(1, "rgba(255, 190, 70, 0)");
    g.fillStyle = glow;
    g.fillRect(x * c - c * 0.6, y * c - c * 0.6, c * 1.2, c * 1.2);
    g.drawImage(sp.coin, x * c - (sz * Math.max(0.18, spin)) / 2, y * c - sz / 2 + Math.sin(f.t / 400 + i) * c * 0.04, sz * Math.max(0.18, spin), sz);
  }
  // orbs: a fading trail, a glow on the floor, then the glass orb
  const n = s.n - 1 + f.a;
  const osz = c * 0.6;
  for (const m of lv.def.orbs) {
    for (let k = 5; k >= 1; k--) {
      const p = orbAt(m, n - k * 2.5);
      g.globalAlpha = 0.16 * (1 - k / 6);
      g.drawImage(sp.orb, p[0] * c - (osz * (1 - k * 0.07)) / 2, p[1] * c - (osz * (1 - k * 0.07)) / 2, osz * (1 - k * 0.07), osz * (1 - k * 0.07));
    }
    g.globalAlpha = 1;
    const p = orbAt(m, n);
    const glow = g.createRadialGradient(p[0] * c, p[1] * c, 0, p[0] * c, p[1] * c, c * 0.75);
    glow.addColorStop(0, "rgba(70, 150, 255, 0.5)");
    glow.addColorStop(1, "rgba(70, 150, 255, 0)");
    g.fillStyle = glow;
    g.fillRect(p[0] * c - c * 0.75, p[1] * c - c * 0.75, c * 1.5, c * 1.5);
    g.drawImage(sp.orb, p[0] * c - osz / 2, p[1] * c - osz / 2, osz, osz);
  }
  // Hops' ghost (Teach me)
  if (f.ghost) {
    g.globalAlpha = 0.38 + 0.12 * Math.sin(f.t / 180);
    const psz = c * 0.72;
    g.drawImage(sp.player, f.ghost[0] * c - psz / 2, f.ghost[1] * c - psz / 2, psz, psz);
    g.globalAlpha = 1;
  }
  // the player
  const psz = c * 0.72;
  g.save();
  g.translate(f.px * c, f.py * c);
  if (f.dead > 0) {
    g.globalAlpha = Math.max(0, f.dead * 1.4 - 0.4);
    const k = 1 + (1 - f.dead) * 0.9;
    g.scale(k, k);
  }
  const shadow = g.createRadialGradient(0, c * 0.08, 0, 0, c * 0.08, c * 0.5);
  shadow.addColorStop(0, "rgba(0,0,0,0.45)");
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = shadow;
  g.fillRect(-c * 0.5, -c * 0.42, c, c);
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, c * 0.7);
  glow.addColorStop(0, "rgba(255, 60, 80, 0.35)");
  glow.addColorStop(1, "rgba(255, 60, 80, 0)");
  g.fillStyle = glow;
  g.fillRect(-c * 0.7, -c * 0.7, c * 1.4, c * 1.4);
  g.rotate(s.face);
  g.drawImage(sp.player, -psz / 2, -psz / 2, psz, psz);
  g.restore();
  // the fail burst
  if (f.dead > 0) {
    const r = (1 - f.dead) * c * 1.4;
    g.strokeStyle = `rgba(255, 80, 100, ${f.dead})`;
    g.lineWidth = c * 0.06;
    g.beginPath();
    g.arc(f.px * c, f.py * c, r, 0, Math.PI * 2);
    g.stroke();
  }
}
