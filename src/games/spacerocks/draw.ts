/**
 * Space Rocks drawing: the night-lake look and the Classic vector look.
 * Everything is drawn in world units (the canvas transform scales 1000 units to the canvas width).
 */
import {
  ROCK_R,
  SAUCER_R,
  SHIP_R,
  WORLD,
  type Rock,
  type Saucer,
  type Ship,
  type State,
} from "./engine";
import type { Tip } from "./teach";

export type Look = "lake" | "classic";

/** Short-lived bits drawn over the game: rock chunks, sparks, rings and "+50" labels. */
export type Bit = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  kind: "chunk" | "spark" | "ring" | "text";
  text?: string;
  rot?: number;
};

const TAU = Math.PI * 2;

/** The site's display font for canvas text (a CSS variable can't go in ctx.font directly). */
let displayFont = "";
function fontFamily(): string {
  if (!displayFont) {
    const v =
      typeof document !== "undefined"
        ? getComputedStyle(document.body)
            .getPropertyValue("--font-display")
            .trim()
        : "";
    displayFont = `${v ? `${v}, ` : ""}system-ui, sans-serif`;
  }
  return displayFont;
}
const INK = "#14303A";
const LINE = "#eef3ff";

/* ---------------- rock shapes (client only, so Math.sin is fine here) ---------------- */

/** Eight lumpy outlines, as radius factors around the circle. */
const SHAPES: number[][] = Array.from({ length: 8 }, (_, s) => {
  let seed = 977 * (s + 3);
  const r = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 11 }, () => 0.78 + r() * 0.3);
});

/** Spin per tick, by rock id (just for looks). */
const spinOf = (id: number) =>
  (((id * 2654435761) >>> 0) / 4294967296 - 0.5) * 0.03;

/** Colours by rock size: big rocks lavender, medium warm grey, small sandy. */
const ROCK_COL: Record<number, [string, string, string]> = {
  3: ["#9C8FC4", "#6D5F9C", "#C2B8E6"],
  2: ["#B49A86", "#7F6656", "#D8C2AF"],
  1: ["#E2B866", "#A97F2C", "#F7DA98"],
};

const spriteCache = new Map<string, HTMLCanvasElement>();

function rockPath(
  ctx: CanvasRenderingContext2D,
  shape: number,
  R: number,
  smooth: boolean,
) {
  const pts = SHAPES[shape % SHAPES.length].map((f, i, a) => {
    const t = (i / a.length) * TAU;
    // the vector look wants sharper, more jagged outlines than the lake's soft lumps
    const k = smooth ? f : 0.58 + ((f - 0.78) / 0.3) * 0.5;
    return [Math.cos(t) * R * k, Math.sin(t) * R * k];
  });
  ctx.beginPath();
  if (!smooth) {
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    return;
  }
  const mid = (i: number) => {
    const a = pts[i % pts.length];
    const b = pts[(i + 1) % pts.length];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  };
  const m0 = mid(0);
  ctx.moveTo(m0[0], m0[1]);
  for (let i = 1; i <= pts.length; i++) {
    const p = pts[i % pts.length];
    const m = mid(i);
    ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]);
  }
  ctx.closePath();
}

/** A lake-look rock, pre-drawn once per shape, size and scale: flat two-tone with craters. */
function rockSprite(
  shape: number,
  size: number,
  px: number,
): HTMLCanvasElement {
  const key = `${shape}-${size}-${px.toFixed(3)}`;
  const hit = spriteCache.get(key);
  if (hit) return hit;
  const R = ROCK_R[size];
  const span = R * 2.6;
  const c = document.createElement("canvas");
  c.width = c.height = Math.max(4, Math.ceil(span * px));
  const g = c.getContext("2d")!;
  g.scale(px, px);
  g.translate(span / 2, span / 2);
  const [face, dark, light] = ROCK_COL[size];
  // darker copy below for depth, then the face, then a light cap
  g.save();
  g.translate(R * 0.06, R * 0.12);
  rockPath(g, shape, R, true);
  g.fillStyle = dark;
  g.fill();
  g.restore();
  rockPath(g, shape, R, true);
  g.fillStyle = face;
  g.fill();
  g.save();
  rockPath(g, shape, R, true);
  g.clip();
  g.fillStyle = light;
  g.globalAlpha = 0.55;
  g.beginPath();
  g.ellipse(-R * 0.28, -R * 0.36, R * 0.62, R * 0.4, -0.5, 0, TAU);
  g.fill();
  g.globalAlpha = 1;
  // craters: a darker dent with a lighter lip
  const craters =
    size === 1
      ? [[0.2, 0.15, 0.26]]
      : [
          [0.25, 0.2, 0.22],
          [-0.35, 0.28, 0.15],
          [0.05, -0.38, 0.12],
        ];
  for (const [cx, cy, cr] of craters) {
    g.fillStyle = dark;
    g.globalAlpha = 0.55;
    g.beginPath();
    g.arc(cx * R, cy * R, cr * R, 0, TAU);
    g.fill();
    g.fillStyle = light;
    g.globalAlpha = 0.5;
    g.beginPath();
    g.arc(
      cx * R - cr * R * 0.2,
      cy * R - cr * R * 0.25,
      cr * R * 0.6,
      Math.PI * 0.9,
      Math.PI * 1.7,
    );
    g.lineWidth = Math.max(1, R * 0.05);
    g.strokeStyle = light;
    g.stroke();
  }
  g.restore();
  g.globalAlpha = 0.35;
  rockPath(g, shape, R, true);
  g.lineWidth = Math.max(1.5, R * 0.06);
  g.strokeStyle = INK;
  g.stroke();
  spriteCache.set(key, c);
  return c;
}

/** Draw `fn` at (x, y) and again across the edges it overlaps, so things wrap smoothly. */
function around(
  x: number,
  y: number,
  r: number,
  fn: (x: number, y: number) => void,
) {
  const xs = [x];
  const ys = [y];
  if (x < r) xs.push(x + WORLD);
  else if (x > WORLD - r) xs.push(x - WORLD);
  if (y < r) ys.push(y + WORLD);
  else if (y > WORLD - r) ys.push(y - WORLD);
  for (const a of xs) for (const b of ys) fn(a, b);
}

/* ---------------- the night-lake sky ---------------- */

let skyCache: { key: string; c: HTMLCanvasElement } | null = null;
type Star = { x: number; y: number; r: number; tw: number };
const STARS: Star[] = (() => {
  let seed = 4242;
  const r = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 150 }, () => ({
    x: r() * WORLD,
    y: r() * WORLD * 0.92,
    r: 0.8 + r() * r() * 3.2,
    tw: r() * TAU,
  }));
})();

/** The sky behind everything, drawn once per canvas size. */
function sky(px: number): HTMLCanvasElement {
  const key = px.toFixed(3);
  if (skyCache?.key === key) return skyCache.c;
  const c = document.createElement("canvas");
  c.width = c.height = Math.ceil(WORLD * px);
  const g = c.getContext("2d")!;
  g.scale(px, px);
  const grd = g.createLinearGradient(0, 0, 0, WORLD);
  grd.addColorStop(0, "#0c1838");
  grd.addColorStop(0.55, "#17305c");
  grd.addColorStop(0.85, "#1a4a6a");
  grd.addColorStop(1, "#14606e");
  g.fillStyle = grd;
  g.fillRect(0, 0, WORLD, WORLD);
  // a soft milky band across the sky
  g.save();
  g.translate(WORLD / 2, WORLD * 0.4);
  g.rotate(-0.5);
  const band = g.createRadialGradient(0, 0, 10, 0, 0, WORLD * 0.6);
  band.addColorStop(0, "rgba(160, 190, 255, 0.16)");
  band.addColorStop(1, "rgba(160, 190, 255, 0)");
  g.fillStyle = band;
  g.scale(1, 0.22);
  g.beginPath();
  g.arc(0, 0, WORLD * 0.6, 0, TAU);
  g.fill();
  g.restore();
  // the moon: a friendly crescent with a glow
  const mx = WORLD * 0.82;
  const my = WORLD * 0.16;
  const glow = g.createRadialGradient(mx, my, 20, mx, my, 160);
  glow.addColorStop(0, "rgba(255, 244, 200, 0.35)");
  glow.addColorStop(1, "rgba(255, 244, 200, 0)");
  g.fillStyle = glow;
  g.fillRect(mx - 170, my - 170, 340, 340);
  g.fillStyle = "#FFF3C4";
  g.beginPath();
  g.arc(mx, my, 46, 0, TAU);
  g.fill();
  g.fillStyle = "#17305c";
  g.globalAlpha = 0.92;
  g.beginPath();
  g.arc(mx + 22, my - 14, 40, 0, TAU);
  g.fill();
  g.globalAlpha = 1;
  // faint stars (the bright ones twinkle on top each frame)
  for (const s of STARS) {
    g.fillStyle = "rgba(238, 246, 238, 0.55)";
    g.beginPath();
    g.arc(s.x, s.y, s.r * 0.7, 0, TAU);
    g.fill();
  }
  // the lake far below: a shimmer and a few lily pads along the bottom
  for (let i = 0; i < 7; i++) {
    g.strokeStyle = `rgba(143, 232, 255, ${0.06 + (i % 3) * 0.03})`;
    g.lineWidth = 3;
    g.beginPath();
    const y = WORLD - 70 + i * 10;
    g.moveTo(80 + i * 97, y);
    g.lineTo(200 + i * 97, y);
    g.stroke();
  }
  for (const [x, r] of [
    [90, 30],
    [260, 18],
    [560, 26],
    [840, 22],
  ]) {
    g.fillStyle = "rgba(10, 60, 50, 0.7)";
    g.beginPath();
    g.ellipse(x, WORLD - 22, r * 1.4, r * 0.45, 0, 0.35, TAU - 0.1);
    g.lineTo(x, WORLD - 22);
    g.fill();
  }
  skyCache = { key, c };
  return c;
}

/* ---------------- lake-look pieces ---------------- */

function drawShipLake(
  ctx: CanvasRenderingContext2D,
  sh: Ship,
  now: number,
  recoil: number,
) {
  const ang = (sh.a / 1024) * TAU;
  around(sh.x, sh.y, SHIP_R * 2, (x, y) => {
    ctx.save();
    ctx.translate(x, y);
    // new ship: a soft bubble shield while it can't be hit
    if (sh.inv > 0) {
      ctx.globalAlpha = 0.25 + 0.2 * Math.sin(now / 90);
      ctx.strokeStyle = "#8FE8FF";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, SHIP_R * 1.9, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = sh.inv % 20 < 10 ? 0.6 : 1;
    }
    ctx.rotate(ang);
    // squash a little on each shot
    ctx.scale(1 - recoil * 0.12, 1 + recoil * 0.08);
    const R = SHIP_R * 1.45;
    if (sh.thrust) {
      const fl = 0.8 + Math.random() * 0.45;
      ctx.fillStyle = "#FFB52E";
      ctx.beginPath();
      ctx.moveTo(-R * 0.75, -R * 0.42);
      ctx.quadraticCurveTo(-R * (1.3 + fl), 0, -R * 0.75, R * 0.42);
      ctx.fill();
      ctx.fillStyle = "#C8F53B";
      ctx.beginPath();
      ctx.moveTo(-R * 0.75, -R * 0.24);
      ctx.quadraticCurveTo(-R * (1 + fl * 0.6), 0, -R * 0.75, R * 0.24);
      ctx.fill();
    }
    // the lily pad, its notch at the back
    ctx.fillStyle = "#3E9A3A";
    ctx.beginPath();
    ctx.moveTo(0, R * 0.12);
    ctx.arc(0, R * 0.12, R, Math.PI + 0.35, Math.PI - 0.35 + TAU);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#6FC653";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, R, Math.PI + 0.35, Math.PI - 0.35 + TAU);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(62, 154, 58, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(R * 0.15, 0);
    ctx.lineTo(R * 0.8, 0);
    ctx.stroke();
    // a cream nose so you can always see which way it points
    ctx.fillStyle = "#FFF8EA";
    ctx.beginPath();
    ctx.moveTo(R * 1.45, 0);
    ctx.lineTo(R * 0.82, -R * 0.3);
    ctx.lineTo(R * 0.82, R * 0.3);
    ctx.closePath();
    ctx.fill();
    // Hops, seen from above, looking ahead
    ctx.fillStyle = "#2F8F3A";
    ctx.beginPath();
    ctx.ellipse(-R * 0.05, R * 0.05, R * 0.5, R * 0.42, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#8BD86A";
    ctx.beginPath();
    ctx.ellipse(-R * 0.08, 0, R * 0.5, R * 0.42, 0, 0, TAU);
    ctx.fill();
    for (const s of [-1, 1]) {
      ctx.fillStyle = "#8BD86A";
      ctx.beginPath();
      ctx.arc(R * 0.3, s * R * 0.24, R * 0.2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(R * 0.34, s * R * 0.24, R * 0.13, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#06151e";
      ctx.beginPath();
      ctx.arc(R * 0.39, s * R * 0.24, R * 0.07, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  });
}

function drawSaucerLake(ctx: CanvasRenderingContext2D, s: Saucer, now: number) {
  const R = SAUCER_R[s.small ? "small" : "big"];
  around(s.x, s.y, R * 2, (x, y) => {
    ctx.save();
    ctx.translate(x, y + Math.sin(now / 160 + s.id) * 2);
    ctx.rotate(Math.sin(now / 300) * 0.12);
    const body = s.small ? "#FF7AA8" : "#A673FF";
    const dark = s.small ? "#C2275F" : "#5A2DB0";
    // dome with a happy little face
    ctx.fillStyle = "rgba(143, 232, 255, 0.85)";
    ctx.beginPath();
    ctx.ellipse(0, -R * 0.25, R * 0.55, R * 0.55, 0, Math.PI, TAU);
    ctx.fill();
    ctx.fillStyle = "#06151e";
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(sx * R * 0.18, -R * 0.45, R * 0.07, 0, TAU);
      ctx.fill();
    }
    ctx.strokeStyle = "#06151e";
    ctx.lineWidth = Math.max(1.2, R * 0.05);
    ctx.beginPath();
    ctx.arc(0, -R * 0.35, R * 0.14, 0.3, Math.PI - 0.3);
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(0, R * 0.12, R * 1.15, R * 0.42, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.15, R * 0.4, 0, 0, TAU);
    ctx.fill();
    // blinking lights round the rim
    for (let i = 0; i < 5; i++) {
      const on = Math.floor(now / 140 + i) % 2 === 0;
      ctx.fillStyle = on ? "#FFE36B" : "rgba(255, 227, 107, 0.35)";
      ctx.beginPath();
      ctx.arc((i - 2) * R * 0.42, R * 0.05, R * 0.09, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  });
}

/* ---------------- Classic vector pieces ---------------- */

/** Stroke a path twice: a wide faint pass for the phosphor glow, then the thin bright line. */
function glow(ctx: CanvasRenderingContext2D, path: () => void, w = 2) {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(200, 220, 255, 0.22)";
  ctx.lineWidth = w * 3.2;
  path();
  ctx.stroke();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = w;
  path();
  ctx.stroke();
}

/** Vector digits on a 4 × 6 grid, drawn as strokes like an old vector monitor. */
const DIGITS: Record<string, number[][][]> = {
  "0": [
    [
      [0, 0],
      [4, 0],
      [4, 6],
      [0, 6],
      [0, 0],
    ],
  ],
  "1": [
    [
      [2, 0],
      [2, 6],
    ],
  ],
  "2": [
    [
      [0, 0],
      [4, 0],
      [4, 3],
      [0, 3],
      [0, 6],
      [4, 6],
    ],
  ],
  "3": [
    [
      [0, 0],
      [4, 0],
      [4, 6],
      [0, 6],
    ],
    [
      [0, 3],
      [4, 3],
    ],
  ],
  "4": [
    [
      [0, 0],
      [0, 3],
      [4, 3],
    ],
    [
      [4, 0],
      [4, 6],
    ],
  ],
  "5": [
    [
      [4, 0],
      [0, 0],
      [0, 3],
      [4, 3],
      [4, 6],
      [0, 6],
    ],
  ],
  "6": [
    [
      [0, 0],
      [0, 6],
      [4, 6],
      [4, 3],
      [0, 3],
    ],
  ],
  "7": [
    [
      [0, 0],
      [4, 0],
      [4, 6],
    ],
  ],
  "8": [
    [
      [0, 0],
      [4, 0],
      [4, 6],
      [0, 6],
      [0, 0],
    ],
    [
      [0, 3],
      [4, 3],
    ],
  ],
  "9": [
    [
      [4, 3],
      [0, 3],
      [0, 0],
      [4, 0],
      [4, 6],
    ],
  ],
};
export function vectorText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  h: number,
  align: "left" | "center" | "right" = "left",
) {
  const u = h / 6;
  const w = text.length * 6 * u - 2 * u;
  const ox = align === "left" ? x : align === "center" ? x - w / 2 : x - w;
  glow(
    ctx,
    () => {
      ctx.beginPath();
      let cx = ox;
      for (const ch of text) {
        for (const line of DIGITS[ch] ?? [])
          line.forEach(([a, b], i) =>
            i
              ? ctx.lineTo(cx + a * u, y + b * u)
              : ctx.moveTo(cx + a * u, y + b * u),
          );
        cx += 6 * u;
      }
    },
    Math.max(1.5, h / 9),
  );
}

function classicShipPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  a: number,
  s = 1,
  flame = false,
) {
  const c = Math.cos(a);
  const n = Math.sin(a);
  const P = (px: number, py: number): [number, number] => [
    x + (px * c - py * n) * s,
    y + (px * n + py * c) * s,
  ];
  const pts = [P(19, 0), P(-13, -12), P(-8, -9), P(-8, 9), P(-13, 12)];
  ctx.moveTo(...pts[0]);
  ctx.lineTo(...pts[1]);
  ctx.moveTo(...pts[2]);
  ctx.lineTo(...pts[3]);
  ctx.moveTo(...pts[4]);
  ctx.lineTo(...pts[0]);
  if (flame) {
    ctx.moveTo(...P(-8, -5));
    ctx.lineTo(...P(-8 - 10 - Math.random() * 8, 0));
    ctx.lineTo(...P(-8, 5));
  }
}

function classicSaucerPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  R: number,
) {
  const k = R / 24;
  const P = (px: number, py: number): [number, number] => [
    x + px * k,
    y + py * k,
  ];
  ctx.moveTo(...P(-24, 2));
  ctx.lineTo(...P(24, 2));
  ctx.lineTo(...P(14, 10));
  ctx.lineTo(...P(-14, 10));
  ctx.lineTo(...P(-24, 2));
  ctx.lineTo(...P(-12, -6));
  ctx.lineTo(...P(12, -6));
  ctx.lineTo(...P(24, 2));
  ctx.moveTo(...P(-12, -6));
  ctx.lineTo(...P(-6, -14));
  ctx.lineTo(...P(6, -14));
  ctx.lineTo(...P(12, -6));
}

/* ---------------- the frame ---------------- */

export type Frame = {
  st: State;
  look: Look;
  now: number;
  /** Canvas pixels per world unit (CSS px × device pixel ratio / 1000). */
  px: number;
  bits: Bit[];
  shake: number;
  recoil: number;
  reduced: boolean;
  tip: Tip | null;
  /** Classic look: the best score shown at the top. */
  best: number;
  /** Big text in the middle ("Wave 3"), with its age in ms. */
  banner: { text: string; at: number } | null;
  /** Where the player is touching to aim (world units), for a small crosshair. */
  aimAt: { x: number; y: number } | null;
};

export function drawFrame(ctx: CanvasRenderingContext2D, f: Frame) {
  const { st, look, now } = f;
  const classic = look === "classic";
  ctx.setTransform(f.px, 0, 0, f.px, 0, 0);
  if (classic) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, WORLD, WORLD);
  } else ctx.drawImage(sky(f.px), 0, 0, WORLD, WORLD);

  if (f.shake > 0 && !f.reduced)
    ctx.translate(
      (Math.random() - 0.5) * f.shake,
      (Math.random() - 0.5) * f.shake,
    );

  if (!classic) {
    // bright stars twinkle
    for (let i = 0; i < STARS.length; i += 6) {
      const s = STARS[i];
      const a = f.reduced ? 0.8 : 0.45 + 0.45 * Math.sin(now / 700 + s.tw);
      ctx.fillStyle = `rgba(255, 250, 225, ${a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 0.9 + 0.6, 0, TAU);
      ctx.fill();
    }
  }

  // rocks
  for (const r of st.rocks) drawRock(ctx, r, st.tick, f.px, classic);

  // shots
  for (const s of st.shots) {
    if (classic) {
      ctx.fillStyle = LINE;
      ctx.fillRect(s.x - 3.5, s.y - 3.5, 7, 7);
      continue;
    }
    const col = s.foe ? "#FF7AA8" : "#C8F53B";
    ctx.strokeStyle = s.foe
      ? "rgba(255, 122, 168, 0.35)"
      : "rgba(200, 245, 59, 0.35)";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.vx * 1.6, s.y - s.vy * 1.6);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.foe ? 8 : 7.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(s.x - 2, s.y - 2, 2.6, 0, TAU);
    ctx.fill();
  }

  // saucer
  if (st.saucer) {
    const s = st.saucer;
    if (classic)
      glow(ctx, () => {
        ctx.beginPath();
        classicSaucerPath(ctx, s.x, s.y, SAUCER_R[s.small ? "small" : "big"]);
      });
    else drawSaucerLake(ctx, s, now);
  }

  // the ship
  const sh = st.ship;
  if (!sh.dead) {
    if (classic) {
      if (!(sh.inv > 0 && sh.inv % 16 < 6))
        glow(ctx, () => {
          ctx.beginPath();
          around(sh.x, sh.y, 34, (x, y) =>
            classicShipPath(
              ctx,
              x,
              y,
              (sh.a / 1024) * TAU,
              1.4,
              sh.thrust && Math.random() < 0.7,
            ),
          );
        });
    } else drawShipLake(ctx, sh, now, f.recoil);
  }

  // Teach me: ring what to watch and dot the line to where the shot should go
  if (f.tip && !sh.dead) drawTip(ctx, f.tip, sh, now, classic);

  // chunks, sparks, rings and points
  for (const b of f.bits) {
    const t = b.life / b.max;
    ctx.globalAlpha = Math.max(0, 1 - t * t);
    if (b.kind === "ring") {
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 3 * (1 - t) + 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size * (0.3 + t), 0, TAU);
      ctx.stroke();
    } else if (b.kind === "text") {
      ctx.fillStyle = b.color;
      ctx.font = `800 ${b.size}px ${fontFamily()}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(6, 21, 30, 0.6)";
      ctx.strokeText(b.text ?? "", b.x, b.y - t * 30);
      ctx.fillText(b.text ?? "", b.x, b.y - t * 30);
    } else if (b.kind === "chunk") {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate((b.rot ?? 0) + t * 4);
      if (classic) {
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-b.size, 0);
        ctx.lineTo(b.size, 0);
        ctx.stroke();
      } else {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.moveTo(-b.size, -b.size * 0.6);
        ctx.lineTo(b.size * 0.9, -b.size * 0.4);
        ctx.lineTo(b.size * 0.3, b.size * 0.8);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else {
      ctx.fillStyle = classic ? LINE : b.color;
      if (classic) ctx.fillRect(b.x - 1.5, b.y - 1.5, 3, 3);
      else {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size * (1 - t * 0.5), 0, TAU);
        ctx.fill();
      }
    }
  }
  ctx.globalAlpha = 1;
  ctx.setTransform(f.px, 0, 0, f.px, 0, 0);

  // the aim marker under the player's finger
  if (f.aimAt && !sh.dead) {
    ctx.strokeStyle = classic
      ? "rgba(238, 243, 255, 0.6)"
      : "rgba(200, 245, 59, 0.8)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(f.aimAt.x, f.aimAt.y, 22, 0, TAU);
    ctx.moveTo(f.aimAt.x - 34, f.aimAt.y);
    ctx.lineTo(f.aimAt.x - 12, f.aimAt.y);
    ctx.moveTo(f.aimAt.x + 12, f.aimAt.y);
    ctx.lineTo(f.aimAt.x + 34, f.aimAt.y);
    ctx.moveTo(f.aimAt.x, f.aimAt.y - 34);
    ctx.lineTo(f.aimAt.x, f.aimAt.y - 12);
    ctx.moveTo(f.aimAt.x, f.aimAt.y + 12);
    ctx.lineTo(f.aimAt.x, f.aimAt.y + 34);
    ctx.stroke();
  }

  // Classic look: the score, the ships left and the best score, in vector digits
  if (classic) {
    vectorText(ctx, String(st.score).padStart(2, "0"), 40, 34, 46);
    for (let i = 0; i < Math.min(st.lives - (sh.dead ? 0 : 1), 8); i++)
      glow(
        ctx,
        () => {
          ctx.beginPath();
          classicShipPath(ctx, 52 + i * 30, 112, -Math.PI / 2, 0.8);
        },
        1.6,
      );
    vectorText(
      ctx,
      String(f.best).padStart(2, "0"),
      WORLD / 2,
      38,
      26,
      "center",
    );
  }

  // the wave banner
  if (f.banner) {
    const age = now - f.banner.at;
    if (age < 1800) {
      const a = age < 200 ? age / 200 : age > 1300 ? 1 - (age - 1300) / 500 : 1;
      const pop = f.reduced ? 1 : 1 + 0.15 * Math.max(0, 1 - age / 250);
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.translate(WORLD / 2, WORLD * 0.38);
      ctx.scale(pop, pop);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (classic) {
        ctx.font = "400 64px ui-monospace, 'Courier New', monospace";
        ctx.fillStyle = LINE;
        ctx.fillText(f.banner.text.toUpperCase(), 0, 0);
      } else {
        ctx.font = `800 84px ${fontFamily()}`;
        ctx.lineWidth = 12;
        ctx.strokeStyle = "rgba(6, 21, 30, 0.55)";
        ctx.strokeText(f.banner.text, 0, 0);
        ctx.fillStyle = "#C8F53B";
        ctx.fillText(f.banner.text, 0, 0);
      }
      ctx.restore();
    }
  }
}

function drawRock(
  ctx: CanvasRenderingContext2D,
  r: Rock,
  tick: number,
  px: number,
  classic: boolean,
) {
  const R = ROCK_R[r.size];
  const rot = r.id * 0.7 + tick * spinOf(r.id);
  if (classic) {
    glow(ctx, () => {
      ctx.beginPath();
      around(r.x, r.y, R, (x, y) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot * 0.3);
        rockPath(ctx, r.shape, R, false);
        ctx.restore();
      });
    });
    return;
  }
  const sp = rockSprite(r.shape, r.size, px);
  const span = R * 2.6;
  around(r.x, r.y, R * 1.3, (x, y) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.drawImage(sp, -span / 2, -span / 2, span, span);
    ctx.restore();
  });
}

function drawTip(
  ctx: CanvasRenderingContext2D,
  tip: Tip,
  sh: Ship,
  now: number,
  classic: boolean,
) {
  const lime = classic ? "rgba(238, 243, 255, 0.9)" : "#C8F53B";
  const pulse = 0.5 + 0.5 * Math.sin(now / 160);
  ctx.save();
  if (tip.target) {
    ctx.strokeStyle =
      tip.kind === "threat" ? (classic ? LINE : "#FF6B2C") : lime;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(tip.target.x, tip.target.y, tip.target.r + 6 * pulse, 0, TAU);
    ctx.stroke();
  }
  if (tip.aim) {
    ctx.setLineDash([6, 12]);
    ctx.strokeStyle = lime;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y);
    ctx.lineTo(sh.x + tip.aim.dx, sh.y + tip.aim.dy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = lime;
    ctx.beginPath();
    ctx.arc(sh.x + tip.aim.dx, sh.y + tip.aim.dy, 8 + 3 * pulse, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/** Bits for a rock breaking: chunks in its colours and a puff of sparks. */
export function rockBits(
  x: number,
  y: number,
  size: number,
  reduced: boolean,
): Bit[] {
  const out: Bit[] = [];
  const [face, dark, light] = ROCK_COL[size];
  const n = reduced ? 3 : 4 + size * 3;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU;
    const v = 1 + Math.random() * (3.2 - size * 0.4);
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 30 + Math.random() * 25,
      size: 4 + size * 2.5 * Math.random(),
      color: [face, dark, light][i % 3],
      kind: "chunk",
      rot: Math.random() * TAU,
    });
  }
  for (let i = 0; i < (reduced ? 2 : 6 + size * 2); i++) {
    const a = Math.random() * TAU;
    const v = 2 + Math.random() * 4;
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 18 + Math.random() * 14,
      size: 2.5 + Math.random() * 2,
      color: i % 2 ? "#FFF3C4" : "#C8F53B",
      kind: "spark",
    });
  }
  out.push({
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 22,
    size: ROCK_R[size] * 1.3,
    color: "rgba(255, 243, 196, 0.8)",
    kind: "ring",
  });
  return out;
}

/** A bigger, rounder burst (the ship or a saucer). */
export function burstBits(
  x: number,
  y: number,
  colors: string[],
  reduced: boolean,
): Bit[] {
  const out: Bit[] = [];
  for (let i = 0; i < (reduced ? 6 : 26); i++) {
    const a = Math.random() * TAU;
    const v = 1 + Math.random() * 5;
    out.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      life: 0,
      max: 30 + Math.random() * 30,
      size: 3 + Math.random() * 4,
      color: colors[i % colors.length],
      kind: "spark",
    });
  }
  out.push({
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0,
    max: 30,
    size: 70,
    color: colors[0],
    kind: "ring",
  });
  return out;
}

/** Move bits along (frame-rate independent: `k` is elapsed frames at 60 fps). */
export function stepBits(bits: Bit[], k: number): Bit[] {
  for (const b of bits) {
    b.life += k;
    b.x += b.vx * k;
    b.y += b.vy * k;
    b.vx *= Math.pow(0.97, k);
    b.vy *= Math.pow(0.97, k);
  }
  return bits.filter((b) => b.life < b.max);
}
