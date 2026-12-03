/**
 * Domino Rush's picture, look B "Bauhaus Blocks" (Shoaib picked it on the canvas "Domino Rush: looks and screens", 23 Nov 2026,
 * "refine it for live"): flat poster primaries on warm paper with a ruled grid, hard black shadows, no gradients. One 2D canvas:
 * the paper floor with a few big Bauhaus shapes painted on it, the thick black edge, packs (little stacks of dominoes), every line
 * of standing dominoes in its runner's colour, waves as dominoes tipping over and lying flat with their pips up (edged in the colour
 * of whoever knocked them over), the runners, names and pop-ups.
 */
import { drawSay } from "../shared/ioSay";
import { A as FULL_A, SPACING } from "./engine";

/** The eight colours (start card picker, runners, minimap). Red first: the poster's own red is yours by default. */
export const LOOKS = ["#d62828", "#1d4e9e", "#f2b705", "#2a9d5c", "#ef7b2d", "#7b5ea7", "#111111", "#e85fa0"];
const INK = "#111111";
const PAPER = "#f1ece1";

/** A runner as the picture needs it (offline from the engine, online from the table's snapshots). */
export type VRun = {
  id: number;
  x: number;
  y: number;
  ang: number;
  alive: boolean;
  out: boolean;
  shield: boolean;
  danger: boolean;
  pts: number;
  hand: number;
  line: number;
  look: number;
  label: string;
  you: boolean;
  /** Seconds since knocked over, else 0. */
  down: number;
};

/** The dominoes on the floor: position, the way the line ran, owner (−1 = empty slot), state 0 standing / 1 falling / 2 fallen,
 *  `k` = how far it has fallen (0–1) or, fallen, how far it has faded (0–1), and who knocked it over. */
export type Floor = { x: Float64Array; y: Float64Array; a: Float32Array; own: Int16Array; st: Uint8Array; k: Float32Array; by: Int16Array };

export function newFloor(n: number): Floor {
  return { x: new Float64Array(n), y: new Float64Array(n), a: new Float32Array(n), own: new Int16Array(n).fill(-1), st: new Uint8Array(n), k: new Float32Array(n), by: new Int16Array(n).fill(-1) };
}

type Spark = { x: number; y: number; vx: number; vy: number; t: number; life: number; c: string; r: number };
type Pop = { x: number; y: number; t: number; s: string; c: string };

/** Pips of a domino half (n = 0–6) in a box of size s centred at 0,0. */
const PIPS: number[][][] = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];

export class Renderer {
  c: CanvasRenderingContext2D;
  w = 1;
  h = 1;
  dpr = 1;
  cx = 0;
  cy = 0;
  zoom = 0.9;
  /** Half the side of the arena at this table (a party room without bots plays on a smaller one). */
  A = FULL_A;
  lowQ = false;
  fixed = false;
  private sparks: Spark[] = [];
  private pops: Pop[] = [];
  private shake = 0;
  private T = 0;

  constructor(private cv: HTMLCanvasElement) {
    const c = cv.getContext("2d", { alpha: false });
    if (!c) throw new Error("no 2d");
    this.c = c;
  }

  resize(w: number, h: number) {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.lowQ ? 1 : 2);
    this.cv.width = Math.round(this.w * this.dpr);
    this.cv.height = Math.round(this.h * this.dpr);
  }

  /** How much floor to show: about 760 units across the short side (480 on a phone), a little more for a long line. */
  wantZoom(line: number) {
    const short = Math.min(this.w, this.h);
    const base = short / (short < 600 ? 480 : 760);
    const far = 1 - Math.min(0.25, Math.sqrt(line) / 60);
    return Math.max(0.3, Math.min(1.3, base * far * (Math.max(this.w, this.h) > 1100 ? 1.1 : 1)));
  }

  burst(x: number, y: number, col: string, n = 24) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 60 + Math.random() * 220;
      this.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: 0.5 + Math.random() * 0.5, c: i % 3 ? col : INK, r: 3 + Math.random() * 4 });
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
  sx(x: number) {
    return (x - this.cx) * this.zoom + this.w / 2;
  }
  sy(y: number) {
    return (y - this.cy) * this.zoom + this.h / 2;
  }

  draw(runs: VRun[], f: Floor, px: Float64Array, py: Float64Array, o: { T: number; dt: number; follow: VRun | null; line: number; say?: (id: number) => string | undefined }) {
    const c = this.c;
    const { dt } = o;
    this.T = o.T;
    const dpr = this.dpr;
    const fol = o.follow;
    if (fol) {
      const kk = 1 - Math.exp(-dt * 6);
      this.cx += (fol.x - this.cx) * kk;
      this.cy += (fol.y - this.cy) * kk;
    }
    if (!this.fixed) this.zoom += (this.wantZoom(o.line) - this.zoom) * (1 - Math.exp(-dt * 1.6));
    const z = this.zoom;
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const shk = this.shake * 9;
    const ox = shk ? (Math.random() - 0.5) * shk : 0;
    const oy = shk ? (Math.random() - 0.5) * shk : 0;
    const vw = this.w / z / 2 + 60;
    const vh = this.h / z / 2 + 60;
    const seen = (x: number, y: number, m: number) => Math.abs(x - this.cx) < vw + m && Math.abs(y - this.cy) < vh + m;

    // --- paper, grid, the poster shapes, the edge
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = "#dcd5c6";
    c.fillRect(0, 0, this.w, this.h);
    c.setTransform(dpr * z, 0, 0, dpr * z, (this.w / 2 - this.cx * z + ox) * dpr, (this.h / 2 - this.cy * z + oy) * dpr);
    c.fillStyle = PAPER;
    c.fillRect(-this.A, -this.A, this.A * 2, this.A * 2);
    this.shapes(seen);
    c.strokeStyle = "rgba(17,17,17,0.11)";
    c.lineWidth = 1 / z;
    c.beginPath();
    const gx0 = Math.max(-this.A, Math.floor((this.cx - vw) / 80) * 80);
    const gx1 = Math.min(this.A, this.cx + vw);
    const gy0 = Math.max(-this.A, Math.floor((this.cy - vh) / 80) * 80);
    const gy1 = Math.min(this.A, this.cy + vh);
    for (let x = gx0; x <= gx1; x += 80) {
      c.moveTo(x, Math.max(-this.A, gy0));
      c.lineTo(x, gy1);
    }
    for (let y = gy0; y <= gy1; y += 80) {
      c.moveTo(Math.max(-this.A, gx0), y);
      c.lineTo(gx1, y);
    }
    c.stroke();
    c.fillStyle = INK;
    c.fillRect(-this.A - 30, -this.A - 30, this.A * 2 + 60, 30);
    c.fillRect(-this.A - 30, this.A, this.A * 2 + 60, 30);
    c.fillRect(-this.A - 30, -this.A, 30, this.A * 2);
    c.fillRect(this.A, -this.A, 30, this.A * 2);

    // --- packs: a little stack of three dominoes
    for (let k = 0; k < px.length; k++) {
      const x = px[k];
      if (Number.isNaN(x)) continue;
      const y = py[k];
      if (!seen(x, y, 30)) continue;
      const bob = Math.sin(this.T * 3 + k) * 1.5;
      c.save();
      c.translate(x, y + bob);
      c.rotate(((k * 37) % 60 - 30) * 0.02);
      for (let i = 0; i < 3; i++) {
        c.fillStyle = INK;
        c.fillRect(-11 + 3, -6 - i * 5 + 3, 22, 11);
        c.fillStyle = "#ffffff";
        c.fillRect(-11, -6 - i * 5, 22, 11);
        c.strokeStyle = INK;
        c.lineWidth = 1.6;
        c.strokeRect(-11, -6 - i * 5, 22, 11);
      }
      c.fillStyle = "#d62828";
      c.beginPath();
      c.arc(-5, -10.5, 1.8, 0, Math.PI * 2);
      c.arc(5, -10.5, 1.8, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // --- dominoes: fallen ones first (flat on the floor), then the ones tipping, then the standing lines
    for (let pass = 2; pass >= 0; pass--)
      for (let s = 0; s < f.own.length; s++) {
        const own = f.own[s];
        if (own < 0) continue;
        const st = f.st[s];
        if (st !== pass) continue;
        const x = f.x[s];
        const y = f.y[s];
        if (!seen(x, y, 20)) continue;
        const col = LOOKS[(runs[own]?.look ?? own) % LOOKS.length];
        this.domino(x, y, f.a[s], st, f.k[s], col, f.by[s] >= 0 ? LOOKS[(runs[f.by[s]]?.look ?? f.by[s]) % LOOKS.length] : col, s);
      }

    // --- runners
    for (const r of runs) {
      if (r.out || !seen(r.x, r.y, 40)) continue;
      this.runner(r, z);
    }

    // --- sparks
    this.sparks = this.sparks.filter((p) => {
      p.t += dt;
      if (p.t >= p.life) return false;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 1 - dt * 3;
      p.vy *= 1 - dt * 3;
      c.globalAlpha = 1 - p.t / p.life;
      c.fillStyle = p.c;
      c.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r);
      return true;
    });
    c.globalAlpha = 1;

    // --- names and pop-ups (screen space)
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "700 12px Figtree, system-ui, sans-serif";
    for (const r of runs) {
      if (!r.alive || !r.label || !seen(r.x, r.y, 0)) continue;
      const x = this.sx(r.x) + ox;
      const y = this.sy(r.y) + oy - 15 * z - 18;
      const tw = c.measureText(r.label).width + 14;
      c.fillStyle = r.you ? "#d62828" : INK;
      c.fillRect(x - tw / 2, y - 10, tw, 20);
      c.fillStyle = "#ffffff";
      c.fillText(r.label, x, y + 0.5);
      const said = o.say?.(r.id);
      if (said) drawSay(c, x, y - 12, said, { bg: "#ffffff", ink: "#111111", line: "#111111", font: "700 13px Figtree, system-ui, sans-serif", radius: 0, shadow: "#111111" });
    }
    c.font = "400 24px 'Archivo Black', Figtree, system-ui, sans-serif";
    this.pops = this.pops.filter((p) => {
      p.t += dt;
      if (p.t > 1.3) return false;
      const x = this.sx(p.x) + ox;
      const y = this.sy(p.y) + oy - p.t * 36;
      c.globalAlpha = Math.min(1, (1.3 - p.t) * 2.2);
      c.lineWidth = 5;
      c.strokeStyle = INK;
      c.strokeText(p.s, x, y);
      c.fillStyle = p.c;
      c.fillText(p.s, x, y);
      return true;
    });
    c.globalAlpha = 1;
  }

  /** Big flat poster shapes painted on the floor (fixed, so every screen sees the same floor). */
  private shapes(seen: (x: number, y: number, m: number) => boolean) {
    const c = this.c;
    const S: [string, number, number, number, string, number][] = [
      ["circle", -820, -760, 260, "#f2b705", 0.22],
      ["quarter", 700, -1100, 380, "#d62828", 0.14],
      ["rect", 420, 380, 420, "#1d4e9e", 0.12],
      ["circle", -300, 650, 180, "#1d4e9e", 0.12],
      ["tri", -1050, 300, 330, "#d62828", 0.12],
      ["circle", 1000, 980, 300, "#f2b705", 0.2],
      ["rect", -600, -150, 220, "#111111", 0.06],
      ["quarter", -1250, 1250, 420, "#2a9d5c", 0.1],
      ["circle", 150, -350, 120, "#d62828", 0.14],
    ];
    for (const [kind, x, y, r, col, a] of S) {
      if (!seen(x, y, r)) continue;
      c.globalAlpha = a;
      c.fillStyle = col;
      c.beginPath();
      if (kind === "circle") c.arc(x, y, r, 0, Math.PI * 2);
      else if (kind === "quarter") {
        c.moveTo(x, y);
        c.arc(x, y, r, Math.PI / 2, Math.PI);
        c.closePath();
      } else if (kind === "rect") c.rect(x - r / 2, y - r / 4, r, r / 2);
      else {
        c.moveTo(x, y - r / 2);
        c.lineTo(x + r / 2, y + r / 2);
        c.lineTo(x - r / 2, y + r / 2);
        c.closePath();
      }
      c.fill();
    }
    c.globalAlpha = 1;
  }

  /** One domino: standing = a thin block across the line in its colour with a hard shadow; falling = tipping forward; fallen =
   *  lying flat along the line, pips up, edged in the colour of whoever knocked it over. */
  private domino(x: number, y: number, a: number, st: number, k: number, col: string, byCol: string, seed: number) {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    if (st === 0) {
      // the block stands 6 along the line, 18 across it
      c.fillStyle = INK;
      c.fillRect(-3 + 3, -9 + 3, 6, 18);
      c.fillStyle = col;
      c.fillRect(-3, -9, 6, 18);
      c.strokeStyle = INK;
      c.lineWidth = 1.4;
      c.strokeRect(-3, -9, 6, 18);
      c.fillStyle = "rgba(255,255,255,0.85)";
      c.fillRect(-1, -6, 2, 12);
    } else if (st === 1) {
      // tipping forward along the line: it gets longer as it leans
      const L = 6 + 16 * k;
      const W = 18 - 7 * k;
      c.fillStyle = INK;
      c.fillRect(-3 + 3 * (1 - k), -W / 2 + 3 * (1 - k), L, W);
      c.fillStyle = k > 0.5 ? "#ffffff" : col;
      c.fillRect(-3, -W / 2, L, W);
      c.strokeStyle = INK;
      c.lineWidth = 1.4;
      c.strokeRect(-3, -W / 2, L, W);
    } else {
      // flat, pips up; fades away near the end
      c.globalAlpha = k > 0.75 ? Math.max(0, 1 - (k - 0.75) / 0.25) : 1;
      const L = SPACING + 6;
      c.fillStyle = byCol;
      c.fillRect(-3 - 1.5, -6.5, L + 3, 13);
      c.fillStyle = "#ffffff";
      c.fillRect(-3, -5, L, 10);
      c.fillStyle = INK;
      c.fillRect(-3 + L / 2 - 0.6, -4.2, 1.2, 8.4);
      const p1 = seed % 7;
      const p2 = (seed * 5 + 3) % 7;
      for (const [half, n] of [[0, p1], [1, p2]] as const) {
        const hx = -3 + L * (half ? 0.75 : 0.25);
        for (const [u, v] of PIPS[n]) c.fillRect(hx + u * 2.6 - 0.8, v * 2.6 - 0.8, 1.6, 1.6);
      }
      c.globalAlpha = 1;
    }
    c.restore();
  }

  private runner(r: VRun, z: number) {
    const c = this.c;
    const col = LOOKS[r.look % LOOKS.length];
    let a = 1;
    let sc = 1;
    if (!r.alive) {
      const u = Math.min(1, r.down / 1.2);
      a = 1 - u;
      sc = 1 + u * 0.6;
      if (a <= 0) return;
    }
    c.globalAlpha = a * (r.shield ? 0.65 + Math.sin(this.T * 14) * 0.2 : 1);
    const R = 14 * sc;
    // a wave you didn't start is in your line: a red ring pulses round you
    if (r.danger && r.alive) {
      c.strokeStyle = "#d62828";
      c.lineWidth = 4 / Math.max(0.5, z);
      c.beginPath();
      c.arc(r.x, r.y, R + 8 + Math.sin(this.T * 18) * 3, 0, Math.PI * 2);
      c.stroke();
    }
    c.fillStyle = INK;
    c.beginPath();
    c.arc(r.x + 3, r.y + 3, R, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = col;
    c.beginPath();
    c.arc(r.x, r.y, R, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.stroke();
    // which way they run: a white wedge
    c.save();
    c.translate(r.x, r.y);
    c.rotate(r.ang);
    c.fillStyle = col === "#111111" ? "#f2b705" : "#ffffff";
    c.beginPath();
    c.moveTo(R * 0.72, 0);
    c.lineTo(-R * 0.25, -R * 0.45);
    c.lineTo(-R * 0.25, R * 0.45);
    c.closePath();
    c.fill();
    c.restore();
    if (r.you && r.alive) {
      c.strokeStyle = INK;
      c.lineWidth = 2 / Math.max(0.5, z);
      c.setLineDash([5 / z, 4 / z]);
      c.beginPath();
      c.arc(r.x, r.y, R + 6, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
    }
    c.globalAlpha = 1;
  }

  mini(c: CanvasRenderingContext2D, size: number, runs: VRun[]) {
    const s = size / (this.A * 2 + 120);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, size, size);
    c.fillStyle = PAPER;
    c.fillRect(0, 0, size, size);
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.strokeRect(1.5, 1.5, size - 3, size - 3);
    for (const r of runs) {
      if (!r.alive) continue;
      c.fillStyle = LOOKS[r.look % LOOKS.length];
      const x = size / 2 + r.x * s;
      const y = size / 2 + r.y * s;
      const rad = r.you ? 4.5 : 3;
      c.beginPath();
      c.arc(x, y, rad, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = r.you ? 2 : 1;
      c.stroke();
    }
  }

  dispose() {
    this.sparks = [];
  }
}
