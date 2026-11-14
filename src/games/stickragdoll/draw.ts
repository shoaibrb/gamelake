import { BE, BF, BH, BK, FE, FF, FH, FK, Fighter, Fx, Game, HatKind, HEAD, HIP, Item, NECK, RAFT_CX, RAFT_L, RAFT_R, RAFT_Y, SEA_Y, Stick, W, H, Weapon } from "./engine";

const K = "#0b0f14";
type Shape = { d: string; fill?: string; stroke?: string; lw?: number };
const circ = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y} h${w} v${h} h${-w} Z`;

const HATS: Record<HatKind, Shape[]> = {
  propeller: [
    { d: "M-21 -8 Q -20 -30 0 -30 Q 20 -30 21 -8 Z", fill: "#e8434f", stroke: K, lw: 4 },
    { d: "M-21 -8 Q -20 -30 0 -30 L 0 -8 Z", fill: "#f2c230", stroke: K, lw: 3 },
    { d: rect(-2, -40, 4, 10), fill: K },
    { d: "M-26 -42 Q -13 -50 0 -41 Q 13 -50 26 -42 Q 13 -36 0 -41 Q -13 -36 -26 -42 Z", fill: "#1fd1c1", stroke: K, lw: 3 },
  ],
  tophat: [
    { d: rect(-28, -20, 56, 8), fill: "#1b1b22", stroke: K, lw: 3 },
    { d: rect(-17, -60, 34, 42), fill: "#1b1b22", stroke: K, lw: 3 },
    { d: rect(-17, -30, 34, 7), fill: "#e8434f" },
  ],
  party: [
    { d: "M-14 -16 L 4 -62 L 16 -16 Z", fill: "#8e44c8", stroke: K, lw: 4 },
    { d: "M-8 -30 L 12 -34 M -2 -46 L 8 -48", stroke: "#f2c230", lw: 5 },
    { d: circ(4, -64, 6), fill: "#f2c230", stroke: K, lw: 3 },
  ],
  crown: [
    { d: "M-18 -16 L -20 -40 L -9 -28 L 0 -44 L 9 -28 L 20 -40 L 18 -16 Z", fill: "#f2c230", stroke: K, lw: 4 },
    { d: circ(0, -24, 3.5), fill: "#e8434f" },
  ],
  chef: [
    { d: rect(-16, -30, 32, 14), fill: "#ffffff", stroke: K, lw: 4 },
    { d: "M-20 -30 Q -30 -52 -12 -54 Q -6 -68 8 -60 Q 26 -62 22 -44 Q 30 -36 18 -30 Z", fill: "#ffffff", stroke: K, lw: 4 },
  ],
  cap: [
    { d: "M-21 -6 Q -20 -28 0 -28 Q 20 -28 21 -6 Z", fill: "#3a5bd9", stroke: K, lw: 4 },
    { d: "M10 -8 L 40 -6 L 38 0 L 8 -2 Z", fill: "#3a5bd9", stroke: K, lw: 4 },
  ],
  cowboy: [
    { d: "M-40 -14 Q 0 -4 40 -14 Q 34 -6 0 -4 Q -34 -6 -40 -14 Z", fill: "#8a5a2b", stroke: K, lw: 4 },
    { d: "M-18 -12 Q -20 -40 -8 -40 L 0 -34 L 8 -40 Q 20 -40 18 -12 Z", fill: "#a86f38", stroke: K, lw: 4 },
  ],
  viking: [
    { d: "M-22 -4 Q -22 -32 0 -32 Q 22 -32 22 -4 Z", fill: "#9aa3ad", stroke: K, lw: 4 },
    { d: "M-20 -18 Q -40 -22 -40 -46 Q -30 -30 -18 -28 Z", fill: "#f4ebd6", stroke: K, lw: 4 },
    { d: "M20 -18 Q 40 -22 40 -46 Q 30 -30 18 -28 Z", fill: "#f4ebd6", stroke: K, lw: 4 },
  ],
};

type Face = "angry" | "dizzy" | "derp" | "smug" | "shock" | "happy";
const FACES: Record<Face, Shape[]> = {
  angry: [
    { d: circ(6, -3, 3.5), fill: K }, { d: circ(15, -3, 3.5), fill: K },
    { d: "M1 -12 L 10 -8 M 20 -12 L 12 -8", stroke: K, lw: 3 },
    { d: "M2 7 Q 11 16 19 6 Z", fill: K },
  ],
  dizzy: [
    { d: "M-12 -8 L -4 0 M -4 -8 L -12 0 M 4 -8 L 12 0 M 12 -8 L 4 0", stroke: K, lw: 3 },
    { d: "M-7 9 a7 5 0 1 0 14 0 a7 5 0 1 0 -14 0 Z", fill: K },
    { d: "M0 11 Q 4 22 9 13", fill: "#e8434f", stroke: K, lw: 2 },
  ],
  derp: [
    { d: circ(-7, -3, 5), fill: "#ffffff", stroke: K, lw: 2.5 }, { d: circ(-6, -2, 2), fill: K },
    { d: circ(8, -4, 6.5), fill: "#ffffff", stroke: K, lw: 2.5 }, { d: circ(10, -6, 2.4), fill: K },
    { d: "M-6 9 Q 2 14 10 8", stroke: K, lw: 3 },
  ],
  smug: [
    { d: "M-11 -3 L -3 -3 M 4 -3 L 12 -3", stroke: K, lw: 3.5 },
    { d: "M-6 8 Q 4 12 11 5", stroke: K, lw: 3 },
  ],
  shock: [
    { d: circ(-7, -4, 3), fill: K }, { d: circ(7, -4, 3), fill: K },
    { d: "M-5 9 a5 7 0 1 0 10 0 a5 7 0 1 0 -10 0 Z", fill: K },
  ],
  happy: [
    { d: circ(-7, -4, 3.2), fill: K }, { d: circ(7, -4, 3.2), fill: K },
    { d: "M-9 5 Q 0 15 9 5", stroke: K, lw: 3 },
  ],
};

const WEAPON_SHAPES: Record<Weapon, Shape[]> = {
  chicken: [
    { d: "M0 0 Q 30 -14 62 -6 Q 84 -2 88 14 Q 78 28 52 22 Q 24 16 0 6 Z", fill: "#ffe27a", stroke: K, lw: 4 },
    { d: circ(92, 2, 11), fill: "#ffe27a", stroke: K, lw: 4 },
    { d: "M100 -2 L 114 2 L 100 7 Z", fill: "#ff8a2c", stroke: K, lw: 3 },
    { d: "M86 -9 Q 88 -20 94 -12 Q 98 -20 100 -8", fill: "#e8434f", stroke: K, lw: 3 },
    { d: "M89 -1 L 95 3 M 95 -1 L 89 3", stroke: K, lw: 2.5 },
    { d: "M58 20 L 56 34 M 66 20 L 68 34", stroke: "#ff8a2c", lw: 4 },
  ],
  pan: [
    { d: rect(-4, -4, 46, 8), fill: "#6b4423", stroke: K, lw: 3 },
    { d: "M40 0 a 28 20 0 1 0 56 0 a 28 20 0 1 0 -56 0 Z", fill: "#3a3f48", stroke: K, lw: 4 },
    { d: "M50 -6 a 14 9 0 0 1 22 -6", stroke: "#8a93a0", lw: 3 },
  ],
  fish: [
    { d: "M14 0 Q 50 -26 92 -4 Q 100 0 92 6 Q 50 26 14 2 Z", fill: "#6fb7d9", stroke: K, lw: 4 },
    { d: "M16 0 L -6 -16 L -2 0 L -6 16 Z", fill: "#4d93b8", stroke: K, lw: 3.5 },
    { d: circ(80, -4, 3.5), fill: K },
    { d: "M40 -6 Q 52 0 40 8 M 54 -8 Q 66 0 54 10", stroke: "#3d7ea0", lw: 2.5 },
  ],
  noodle: [
    { d: "M-2 -8 L 132 -8 Q 140 -8 140 0 Q 140 8 132 8 L -2 8 Q -10 8 -10 0 Q -10 -8 -2 -8 Z", fill: "#ff7aa8", stroke: K, lw: 4 },
    { d: "M20 -8 L 20 8 M 50 -8 L 50 8 M 80 -8 L 80 8 M 110 -8 L 110 8", stroke: "#ffd1e1", lw: 3 },
  ],
};

const cache = new Map<string, Path2D>();
function path(d: string) {
  let p = cache.get(d);
  if (!p) {
    p = new Path2D(d);
    cache.set(d, p);
  }
  return p;
}
function shapes(c: CanvasRenderingContext2D, list: Shape[]) {
  c.lineJoin = "round";
  c.lineCap = "round";
  for (const s of list) {
    const p = path(s.d);
    if (s.fill) {
      c.fillStyle = s.fill;
      c.fill(p);
    }
    if (s.stroke) {
      c.strokeStyle = s.stroke;
      c.lineWidth = s.lw ?? 3;
      c.stroke(p);
    }
  }
}

export function drawHat(c: CanvasRenderingContext2D, h: HatKind) {
  shapes(c, HATS[h]);
}
export function drawWeapon(c: CanvasRenderingContext2D, w: Weapon) {
  shapes(c, WEAPON_SHAPES[w]);
}

// ---------------------------------------------------------------- background (drawn once)
let bgCanvas: HTMLCanvasElement | null = null;
let bgScale = 0;
export function background(scale: number) {
  if (bgCanvas && bgScale === scale) return bgCanvas;
  const cv = document.createElement("canvas");
  cv.width = Math.round(W * scale);
  cv.height = Math.round(H * scale);
  const c = cv.getContext("2d")!;
  c.scale(scale, scale);
  const sky = c.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, "#5db8ee");
  sky.addColorStop(1, "#cdefff");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, 432);
  // sun
  c.save();
  c.translate(1110, 120);
  c.fillStyle = "#ffd64a";
  for (let k = 0; k < 12; k++) {
    c.save();
    c.rotate((k * Math.PI) / 6);
    c.beginPath();
    c.roundRect(-6, -92, 12, 28, 6);
    c.fill();
    c.restore();
  }
  shapes(c, [
    { d: circ(0, 0, 54), fill: "#ffd64a", stroke: K, lw: 5 },
    { d: circ(-16, -6, 5), fill: K }, { d: circ(16, -6, 5), fill: K },
    { d: "M-18 14 Q 0 28 18 14", stroke: K, lw: 5 },
  ]);
  c.restore();
  // clouds
  for (const [x, y, s] of [[180, 120, 1.1], [560, 80, 0.8], [820, 190, 0.9]]) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    shapes(c, [{ d: "M-80 20 Q -84 -10 -50 -12 Q -40 -44 -4 -36 Q 20 -58 50 -32 Q 86 -34 84 0 Q 96 22 70 24 Z", fill: "#ffffff", stroke: K, lw: 4 }]);
    c.restore();
  }
  // island with palms (left) and a lighthouse (right) on the horizon
  shapes(c, [{ d: "M60 432 Q 110 396 170 400 Q 230 398 270 432 Z", fill: "#f2d38a", stroke: K, lw: 4 }]);
  for (const [x, lean] of [[140, -1], [190, 1]]) {
    shapes(c, [
      { d: `M${x} 404 Q ${x + lean * 6} 380 ${x + lean * 14} 352`, stroke: "#8a5a2b", lw: 6 },
      { d: `M${x + lean * 14} 352 q -26 -6 -38 10 M ${x + lean * 14} 352 q 26 -6 38 10 M ${x + lean * 14} 352 q -14 -18 -32 -16 M ${x + lean * 14} 352 q 14 -18 32 -16`, stroke: "#2f8a52", lw: 7 },
    ]);
  }
  shapes(c, [
    { d: "M1080 432 L 1090 340 L 1112 340 L 1122 432 Z", fill: "#ffffff", stroke: K, lw: 4 },
    { d: "M1086 372 L 1116 372 L 1118 392 L 1084 392 Z", fill: "#e8434f" },
    { d: rect(1086, 322, 30, 18), fill: "#ffd64a", stroke: K, lw: 4 },
    { d: "M1082 322 L 1101 304 L 1120 322 Z", fill: "#e8434f", stroke: K, lw: 4 },
    { d: "M1060 432 Q 1101 418 1150 432 Z", fill: "#7b8794", stroke: K, lw: 3 },
  ]);
  // sea
  const sea = c.createLinearGradient(0, 430, 0, H);
  sea.addColorStop(0, "#3cc0d8");
  sea.addColorStop(1, "#0f6a96");
  c.fillStyle = sea;
  c.fillRect(0, 430, W, H - 430);
  c.strokeStyle = K;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(0, 431);
  c.lineTo(W, 431);
  c.stroke();
  // a sailboat far out
  shapes(c, [
    { d: "M800 446 L 860 446 L 850 456 L 810 456 Z", fill: "#ffffff", stroke: K, lw: 3 },
    { d: "M830 446 L 830 404 L 852 442 Z", fill: "#ff6b2c", stroke: K, lw: 3 },
  ]);
  bgCanvas = cv;
  bgScale = scale;
  return cv;
}

function waves(c: CanvasRenderingContext2D, t: number) {
  c.strokeStyle = "rgba(255,255,255,0.55)";
  c.lineWidth = 3;
  c.lineCap = "round";
  for (let i = 0; i < 22; i++) {
    const row = i % 6;
    const y = 452 + row * 42 + ((i * 37) % 17);
    const x = ((i * 233 + t * (14 + row * 6)) % (W + 140)) - 70;
    const w = 34 + ((i * 13) % 30);
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 4, y - 7, x + w / 2, y);
    c.quadraticCurveTo(x + (3 * w) / 4, y + 7, x + w, y);
    c.stroke();
  }
}

function seagull(c: CanvasRenderingContext2D, t: number) {
  const x = ((t * 60) % (W + 400)) - 200;
  const y = 210 + Math.sin(t * 0.7) * 30;
  const f = Math.sin(t * 9) * 10;
  c.strokeStyle = K;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(x - 20, y - f);
  c.quadraticCurveTo(x - 10, y - 10, x, y);
  c.quadraticCurveTo(x + 10, y - 10, x + 20, y - f);
  c.stroke();
}

function raft(c: CanvasRenderingContext2D, g: Game) {
  c.save();
  c.translate(RAFT_CX, RAFT_Y + g.raftDy);
  c.rotate(g.raftA);
  c.translate(-RAFT_CX, -RAFT_Y);
  c.fillStyle = "rgba(11,78,112,0.55)";
  c.beginPath();
  c.ellipse(RAFT_CX, 604, 340, 20, 0, 0, Math.PI * 2);
  c.fill();
  const logs = Math.round((RAFT_R - RAFT_L) / 62);
  const lw = (RAFT_R - RAFT_L) / logs;
  for (let i = 0; i < logs; i++) {
    const x = RAFT_L + i * lw;
    c.fillStyle = i % 2 ? "#b9824e" : "#a8723f";
    c.strokeStyle = K;
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(x, RAFT_Y, lw, 34, 12);
    c.fill();
    c.stroke();
    c.strokeStyle = "#7a4e28";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x + 12, RAFT_Y + 10);
    c.quadraticCurveTo(x + lw / 2, RAFT_Y + 16, x + lw - 12, RAFT_Y + 10);
    c.stroke();
  }
  for (const x of [RAFT_L + 22, RAFT_R - 32]) {
    c.fillStyle = "#e9d8b4";
    c.strokeStyle = K;
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(x, RAFT_Y + 6, 10, 24, 3);
    c.fill();
    c.stroke();
  }
  // flag
  const px = RAFT_L + 36;
  c.fillStyle = "#6b4423";
  c.strokeStyle = K;
  c.lineWidth = 3;
  c.fillRect(px, RAFT_Y - 120, 7, 122);
  c.strokeRect(px, RAFT_Y - 120, 7, 122);
  const w = Math.sin(g.time * 6) * 6;
  c.fillStyle = "#c8f53b";
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(px + 7, RAFT_Y - 114);
  c.quadraticCurveTo(px + 36, RAFT_Y - 124 + w, px + 66, RAFT_Y - 108 + w);
  c.quadraticCurveTo(px + 40, RAFT_Y - 98 - w, px + 7, RAFT_Y - 84);
  c.closePath();
  c.fill();
  c.stroke();
  c.restore();
}

function seaFront(c: CanvasRenderingContext2D, t: number) {
  c.fillStyle = "rgba(24,128,178,0.6)";
  c.beginPath();
  c.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) c.lineTo(x, SEA_Y + 4 + Math.sin(x / 40 + t * 2.2) * 4);
  c.lineTo(W, H);
  c.closePath();
  c.fill();
  c.strokeStyle = "rgba(255,255,255,0.75)";
  c.lineWidth = 3;
  c.beginPath();
  for (let x = 0; x <= W; x += 20) {
    const y = SEA_Y + 4 + Math.sin(x / 40 + t * 2.2) * 4;
    if (x === 0) c.moveTo(x, y);
    else c.lineTo(x, y);
  }
  c.stroke();
}

// ---------------------------------------------------------------- fighters
function face(f: Fighter, g: Game): Face {
  if (f.rag > 0 || f.wet) return "dizzy";
  if (f.stun > 0 || f.grabbedT > 0) return "shock";
  if (f.atk) return "angry";
  if (f.dance > 0) return "happy";
  if (g.state === "over") return g.winner === f.idx ? "happy" : "dizzy";
  if (f.bal < 35) return "derp";
  return f.stick.hat === "tophat" || f.stick.hat === "crown" ? "smug" : "happy";
}

function limb(c: CanvasRenderingContext2D, pts: { x: number; y: number }[], color: string, w: number) {
  c.beginPath();
  c.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
  c.strokeStyle = K;
  c.lineWidth = w + 7;
  c.stroke();
  c.strokeStyle = color;
  c.lineWidth = w;
  c.stroke();
}

export function drawFighter(c: CanvasRenderingContext2D, f: Fighter, g: Game | null, t: number) {
  const p = f.pts;
  const s = f.s;
  const col = f.stick.color;
  const lw = 7 * s;
  c.lineCap = "round";
  c.lineJoin = "round";
  if (g && !f.wet && g.onRaft(p[HIP].x)) {
    const fy = g.floorY(p[HIP].x);
    const hgt = Math.max(0, fy - Math.max(p[BF].y, p[FF].y));
    c.fillStyle = `rgba(0,0,0,${Math.max(0.08, 0.3 - hgt / 600)})`;
    c.beginPath();
    c.ellipse(p[HIP].x, fy + 2, Math.max(20, 46 * s - hgt / 8), 8, g.raftA, 0, Math.PI * 2);
    c.fill();
  }
  limb(c, [p[NECK], p[BE], p[BH]], col, lw);
  limb(c, [p[HIP], p[BK], p[BF]], col, lw);
  limb(c, [p[NECK], p[HIP]], col, lw + 1);
  limb(c, [p[HIP], p[FK], p[FF]], col, lw);
  if (f.weapon) {
    const a = Math.atan2(p[FH].y - p[FE].y, p[FH].x - p[FE].x);
    c.save();
    c.translate(p[FH].x, p[FH].y);
    c.rotate(a);
    c.scale(0.8 * s, 0.8 * s);
    drawWeapon(c, f.weapon);
    c.restore();
  }
  limb(c, [p[NECK], p[FE], p[FH]], col, lw);
  // head
  const h = p[HEAD];
  const tilt = Math.atan2(h.y - p[NECK].y, h.x - p[NECK].x) + Math.PI / 2;
  const r = 22;
  c.save();
  c.translate(h.x, h.y);
  c.rotate(tilt);
  c.scale(f.face * s, s);
  shapes(c, [
    { d: circ(0, 0, r), fill: "#ffffff", stroke: K, lw: 5 },
    { d: circ(0, 0, r - 5), stroke: col, lw: 4 },
  ]);
  shapes(c, FACES[face(f, g ?? ({ state: "play" } as Game))]);
  if (f.hatOn) drawHat(c, f.stick.hat);
  c.restore();
  // dizzy stars when nearly out of balance
  if (f.bal < 25 && f.rag <= 0 && !f.wet) {
    for (let i = 0; i < 3; i++) {
      const a = t * 4 + (i * Math.PI * 2) / 3;
      star(c, h.x + Math.cos(a) * 30 * s, h.y - 34 * s + Math.sin(a) * 8, 8, "#ffd64a");
    }
  }
}

function star(c: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, rot = -Math.PI / 2) {
  c.beginPath();
  for (let k = 0; k < 10; k++) {
    const a = rot + (k * Math.PI) / 5;
    const rr = k % 2 ? r * 0.45 : r;
    c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  c.strokeStyle = K;
  c.lineWidth = 2.5;
  c.stroke();
}

function burst(c: CanvasRenderingContext2D, x: number, y: number, r1: number, r2: number, n: number, fill: string) {
  c.beginPath();
  for (let k = 0; k < n * 2; k++) {
    const a = (k * Math.PI) / n + 0.2;
    const r = k % 2 ? r2 : r1;
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  c.strokeStyle = K;
  c.lineWidth = 4;
  c.stroke();
}

function item(c: CanvasRenderingContext2D, it: Item, t: number) {
  c.save();
  c.translate(it.x, it.y - (it.landed ? Math.abs(Math.sin(t * 4)) * 6 : 0));
  c.rotate(it.rot);
  if (it.landed) {
    c.fillStyle = "rgba(255,255,255,0.35)";
    c.beginPath();
    c.arc(0, -4, 44 + Math.sin(t * 6) * 4, 0, Math.PI * 2);
    c.fill();
  }
  const len = it.w === "noodle" ? 140 : it.w === "chicken" ? 114 : 96;
  c.scale(0.7, 0.7);
  c.translate(-len / 2, 0);
  drawWeapon(c, it.w);
  c.restore();
}

function fxDraw(c: CanvasRenderingContext2D, e: Fx) {
  const u = e.t / e.life;
  c.save();
  if (e.kind === "word") {
    const pop = e.t < 0.08 ? 0.6 + (e.t / 0.08) * 0.6 : e.t < 0.16 ? 1.2 - ((e.t - 0.08) / 0.08) * 0.2 : 1;
    c.globalAlpha = u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1;
    c.translate(e.x, e.y);
    c.rotate(e.rot ?? 0);
    c.scale(pop * (e.size ?? 1), pop * (e.size ?? 1));
    c.font = "800 44px 'Bricolage Grotesque', 'Arial Black', system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.strokeStyle = K;
    c.lineWidth = 9;
    c.strokeText(e.text ?? "", 0, 0);
    c.fillStyle = e.color ?? "#ffd64a";
    c.fillText(e.text ?? "", 0, 0);
  } else if (e.kind === "spark") {
    const s = (e.size ?? 1) * (0.7 + u * 0.6);
    c.globalAlpha = 1 - u;
    burst(c, e.x, e.y, 46 * s, 20 * s, 9, "#ffffff");
    burst(c, e.x, e.y, 26 * s, 12 * s, 7, "#ffd64a");
  } else if (e.kind === "drop") {
    c.globalAlpha = 1 - u * 0.6;
    c.fillStyle = "#e8f8ff";
    c.strokeStyle = "#1a7fb0";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(e.x, e.y, e.size ?? 5, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  } else if (e.kind === "ring") {
    c.globalAlpha = 1 - u;
    c.strokeStyle = "#ffffff";
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(e.x, e.y, (30 + u * 120) * (e.size ?? 1), (6 + u * 18) * (e.size ?? 1), 0, 0, Math.PI * 2);
    c.stroke();
  } else if (e.kind === "hat" && e.hat) {
    c.translate(e.x, e.y);
    c.rotate(e.rot ?? 0);
    drawHat(c, e.hat);
  } else if (e.kind === "chunk" && e.text) {
    c.globalAlpha = 1 - u * 0.5;
    c.translate(e.x, e.y);
    c.rotate(e.rot ?? 0);
    c.scale(0.5, 0.5);
    drawWeapon(c, e.text as Weapon);
  } else if (e.kind === "feather") {
    c.globalAlpha = 1 - u;
    c.translate(e.x, e.y);
    c.rotate(e.rot ?? 0);
    shapes(c, [{ d: "M0 0 q 9 -11 18 0 q -9 11 -18 0 Z", fill: "#ffffff", stroke: K, lw: 2.5 }]);
  } else if (e.kind === "star") {
    c.globalAlpha = 1 - u;
    star(c, e.x, e.y, 9, "#ffd64a", e.rot ?? 0);
  }
  c.restore();
}

/** Draws the whole scene. `scale`/`ox`/`oy` map the 1280×720 world into the canvas. */
export function render(c: CanvasRenderingContext2D, g: Game, cw: number, ch: number, scale: number, ox: number, oy: number) {
  // sky and sea past the world's edges (wide or tall screens)
  const horizon = oy + 430 * scale;
  const sky = c.createLinearGradient(0, oy, 0, horizon);
  sky.addColorStop(0, "#5db8ee");
  sky.addColorStop(1, "#cdefff");
  c.fillStyle = sky;
  c.fillRect(0, 0, cw, horizon);
  c.fillStyle = "#0f6a96";
  c.fillRect(0, horizon, cw, ch - horizon);
  c.save();
  const sh = g.shake;
  c.translate(ox + (sh ? (Math.random() - 0.5) * sh : 0) * scale, oy + (sh ? (Math.random() - 0.5) * sh : 0) * scale);
  c.drawImage(background(scale), 0, 0, W * scale, H * scale);
  c.scale(scale, scale);
  waves(c, g.time);
  seagull(c, g.time);
  raft(c, g);
  for (const it of g.items) item(c, it, g.time);
  // the one not attacking is drawn first so swings land on top
  const order = g.f[0].atk ? [g.f[1], g.f[0]] : [g.f[0], g.f[1]];
  for (const f of order) drawFighter(c, f, g, g.time);
  seaFront(c, g.time);
  for (const e of g.fx) fxDraw(c, e);
  if (g.tiltWarn > 0) {
    c.save();
    c.translate(640, 250);
    const pulse = 1 + Math.sin(g.time * 14) * 0.05;
    c.scale(pulse, pulse);
    c.font = "800 40px 'Bricolage Grotesque', 'Arial Black', system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.strokeStyle = K;
    c.lineWidth = 9;
    const txt = `RAFT TILTS IN ${Math.ceil(g.tiltWarn)}…`;
    c.strokeText(txt, 0, 0);
    c.fillStyle = "#ff6b2c";
    c.fillText(txt, 0, 0);
    c.restore();
  }
  c.restore();
}

/** A small standing stickman for the picker cards. */
export function drawPreview(c: CanvasRenderingContext2D, stick: Stick, w: number, h: number, t: number) {
  c.clearRect(0, 0, w, h);
  const f = new Fighter(0, stick, 0);
  f.dance = Math.max(0.0001, t);
  const sc = h / 250;
  c.save();
  c.translate(w / 2, h - 14 * sc);
  c.scale(sc, sc);
  f.x = 0;
  f.y = -68 * stick.size;
  f.ground = true;
  f.dance = t > 0 ? t : 0;
  const pose = f.pose(t);
  f.pts = pose.map((p) => ({ x: p.x, y: p.y, px: p.x, py: p.y }));
  c.fillStyle = "rgba(15,106,150,0.22)";
  c.beginPath();
  c.ellipse(0, 2, 46, 8, 0, 0, Math.PI * 2);
  c.fill();
  drawFighter(c, f, null, t);
  c.restore();
}

export { RAFT_L, RAFT_R };
