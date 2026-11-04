/**
 * Drawing the pinball table on a canvas, in table units (400 × 720). Two looks: the painted lake
 * (lily pads, lotus bumpers, Hops on the apron) and the classic look (a dark 90s desktop table with
 * chrome rails, red bumpers and glowing inserts). The parts that never move are drawn once into an
 * offscreen canvas per size and look.
 */
import {
  ARCH,
  ARCH_PTS,
  BUMPERS,
  CX,
  DROP_W,
  DROP_Y,
  DROPS,
  FLIP,
  HOP_X,
  HOPS,
  KICK,
  LANE,
  LANES,
  ORBIT_GUIDE,
  PIVOTS,
  R,
  SAUCER,
  SEPARATOR,
  SLING,
  TH,
  TW,
  ballSaveOn,
  canLaunch,
  type Game,
} from "./engine";
import type { Aim } from "./teach";
import { drawLogoBadge } from "../shared/sponsorDraw";

export type Look = "lake" | "classic";

export type Fx = {
  bump: number[];
  sling: number[];
  hop: number[];
  lane: number[];
  drop: number[];
  saucer: number;
  flip: number;
  popups: {
    x: number;
    y: number;
    text: string;
    t0: number;
    big?: boolean;
    color?: string;
  }[];
  /** Plunger pull, 0–1. */
  pull: number;
  /** Hops on the apron cheers (time of the last cheer) and his mood picture. */
  hopAt: number;
  hopMood: "idle" | "happy" | "win" | "nervous" | "lost";
  trail: { x: number; y: number }[][];
};

export const newFx = (): Fx => ({
  bump: [0, 0, 0],
  sling: [0, 0],
  hop: [0, 0, 0],
  lane: [0, 0, 0],
  drop: [0, 0, 0, 0],
  saucer: 0,
  flip: 0,
  popups: [],
  pull: 0,
  hopAt: 0,
  hopMood: "idle",
  trail: [],
});

type Pal = {
  frame: string;
  waterTop: string;
  waterBot: string;
  lane: string;
  rail: string;
  railEdge: string;
  post: string;
  sling: string;
  slingFace: string;
  flipper: string;
  flipperEdge: string;
  rubber: string;
  lit: string;
  unlit: string;
  warm: string;
  text: string;
};
const PAL: Record<Look, Pal> = {
  lake: {
    frame: "#0a2a33",
    waterTop: "#38c6cf",
    waterBot: "#0f7383",
    lane: "#0d5f6c",
    rail: "#f3ecd2",
    railEdge: "#0a1f2b",
    post: "#f3ecd2",
    sling: "#f3ecd2",
    slingFace: "#ff6b2c",
    flipper: "#c8f53b",
    flipperEdge: "#0a1f2b",
    rubber: "#4b8a12",
    lit: "#c8f53b",
    unlit: "rgba(10, 31, 43, 0.35)",
    warm: "#ffc93c",
    text: "#0a1f2b",
  },
  classic: {
    frame: "#0b0b12",
    waterTop: "#262b7a",
    waterBot: "#0a0c2c",
    lane: "#07081c",
    rail: "#d5d9e2",
    railEdge: "#3a3f4c",
    post: "#e8e8e8",
    sling: "#f4f4f4",
    slingFace: "#d0161c",
    flipper: "#f6f6f2",
    flipperEdge: "#555b66",
    rubber: "#d0161c",
    lit: "#ffd23a",
    unlit: "rgba(255, 210, 58, 0.16)",
    warm: "#ff8a1c",
    text: "#ffffff",
  },
};

/* ---------------- the parts that never move ---------------- */

function playfieldPath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(12, TH + 4);
  for (const [x, y] of ARCH_PTS) ctx.lineTo(x, y);
  ctx.lineTo(LANE.x1, TH + 4);
  ctx.closePath();
}

function rail(ctx: CanvasRenderingContext2D, pts: number[][], p: Pal, w = 5) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = p.railEdge;
  ctx.lineWidth = w + 3;
  ctx.stroke();
  ctx.strokeStyle = p.rail;
  ctx.lineWidth = w;
  ctx.stroke();
}

const mirror = (pts: number[][]) => pts.map(([x, y]) => [2 * CX - x, y]);

/** Little lily pad (decor, the apron, the drop targets). */
export function lilyPad(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot: number,
  fill: string,
  vein = "rgba(10,31,43,0.25)",
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, rx, 0.32, Math.PI * 2 - 0.12);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = vein;
  ctx.lineWidth = 1.2;
  for (let k = 0; k < 5; k++) {
    const a = 0.9 + k * 1.05;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * rx * 0.75, Math.sin(a) * rx * 0.75);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawStatic(ctx: CanvasRenderingContext2D, look: Look) {
  const p = PAL[look];
  ctx.fillStyle = p.frame;
  ctx.fillRect(0, 0, TW, TH);

  // playfield
  ctx.save();
  playfieldPath(ctx);
  const water = ctx.createLinearGradient(0, 0, 0, TH);
  water.addColorStop(0, p.waterTop);
  water.addColorStop(1, p.waterBot);
  ctx.fillStyle = water;
  ctx.fill();
  ctx.clip();
  if (look === "lake") {
    // soft light ripples and a few lily pads painted on the water
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 2;
    const ripples = [
      [92, 250, 30],
      [270, 420, 26],
      [120, 470, 22],
      [250, 140, 18],
      [300, 560, 20],
      [70, 360, 16],
    ];
    for (const [x, y, r] of ripples) {
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        ctx.ellipse(x, y, r + k * 10, (r + k * 10) * 0.45, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    const pads = [
      [96, 420, 16, 0.4],
      [276, 470, 13, 2.2],
      [232, 520, 10, 1.2],
      [128, 548, 9, 4.0],
      [300, 175, 12, 3.1],
    ];
    for (const [x, y, r, a] of pads)
      lilyPad(
        ctx,
        x,
        y,
        r,
        r * 0.8,
        a,
        "rgba(111, 210, 58, 0.35)",
        "rgba(10,31,43,0.12)",
      );
    // a sandy bank along the bottom, under the flippers
    const sand = ctx.createLinearGradient(0, 640, 0, TH);
    sand.addColorStop(0, "rgba(243, 236, 210, 0)");
    sand.addColorStop(1, "rgba(243, 236, 210, 0.35)");
    ctx.fillStyle = sand;
    ctx.fillRect(0, 640, TW, 80);
  } else {
    // classic: a starry deep-space playfield with painted rays
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    let s = 7;
    for (let k = 0; k < 70; k++) {
      s = (s * 9301 + 49297) % 233280;
      const x = 14 + (s / 233280) * 340;
      s = (s * 9301 + 49297) % 233280;
      const y = 10 + (s / 233280) * 640;
      ctx.fillRect(x, y, k % 5 === 0 ? 1.6 : 0.9, k % 5 === 0 ? 1.6 : 0.9);
    }
    ctx.strokeStyle = "rgba(120, 140, 255, 0.10)";
    ctx.lineWidth = 14;
    for (let k = 0; k < 7; k++) {
      ctx.beginPath();
      ctx.moveTo(CX, 520);
      ctx.lineTo(CX + (k - 3) * 70, 40);
      ctx.stroke();
    }
  }
  // shooter lane
  ctx.fillStyle = p.lane;
  ctx.fillRect(LANE.x0, LANE.top, LANE.x1 - LANE.x0, TH);
  ctx.restore();

  // walls and rails
  rail(ctx, ARCH_PTS, p, 6);
  rail(
    ctx,
    [
      [12, ARCH.y],
      [12, TH + 6],
    ],
    p,
    6,
  );
  rail(
    ctx,
    [
      [LANE.x1, ARCH.y],
      [LANE.x1, TH + 6],
    ],
    p,
    6,
  );
  rail(
    ctx,
    [
      [LANE.x0, LANE.top],
      [LANE.x0, TH + 6],
    ],
    p,
    5,
  );
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? 2 * CX - x : x);
    rail(
      ctx,
      [
        [X(ORBIT_GUIDE.x), ORBIT_GUIDE.top + (side ? 26 : 0)],
        [X(ORBIT_GUIDE.x), ORBIT_GUIDE.bottom],
      ],
      p,
      6,
    );
    rail(
      ctx,
      [
        [X(12), 430],
        [X(30), 460],
      ],
      p,
      5,
    );
    rail(ctx, side ? mirror(SEPARATOR) : SEPARATOR, p, 5);
    // slingshot body
    const tri = [SLING.a, SLING.b, SLING.c].map(([x, y]) => [X(x), y]);
    ctx.beginPath();
    tri.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = p.sling;
    ctx.strokeStyle = p.railEdge;
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.fill();
    ctx.stroke();
    // apron pieces below the separators
    const sep = side ? mirror(SEPARATOR) : SEPARATOR;
    ctx.beginPath();
    ctx.moveTo(sep[1][0], sep[1][1]);
    ctx.lineTo(sep[2][0], sep[2][1]);
    ctx.lineTo(sep[2][0], TH);
    ctx.lineTo(sep[1][0], TH);
    ctx.closePath();
    ctx.fillStyle =
      look === "lake" ? "rgba(10, 42, 51, 0.55)" : "rgba(0,0,0,0.55)";
    ctx.fill();
  }
  // top lane posts
  for (const x of [124, 164, 204, 244])
    rail(
      ctx,
      [
        [x, 60],
        [x, 100],
      ],
      p,
      6,
    );
  // the gate at the top of the shooter lane
  ctx.strokeStyle = p.rail;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(LANE.x1, 214);
  ctx.lineTo(LANE.x0, LANE.top);
  ctx.stroke();
  // rubber posts above the slings
  for (const x of [44, 2 * CX - 44]) {
    ctx.beginPath();
    ctx.arc(x, 490, 5, 0, Math.PI * 2);
    ctx.fillStyle = look === "lake" ? "#ff6b2c" : "#d0161c";
    ctx.fill();
    ctx.strokeStyle = p.railEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // lane labels: small arrows under the top lanes
  ctx.fillStyle =
    look === "lake" ? "rgba(10,31,43,0.3)" : "rgba(255,255,255,0.18)";
  for (const x of LANES) {
    ctx.beginPath();
    ctx.moveTo(x, 132);
    ctx.lineTo(x - 6, 124);
    ctx.lineTo(x + 6, 124);
    ctx.closePath();
    ctx.fill();
  }
  // Hops' hollow log (the saucer) sits in a ring of reeds
  if (look === "lake") {
    ctx.strokeStyle = "#2e7d32";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    for (let k = 0; k < 6; k++) {
      const a = -2.6 + k * 0.35;
      const bx = SAUCER.x + Math.cos(a) * 20;
      const by = SAUCER.y + Math.sin(a) * 20;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(
        bx + Math.cos(a) * 6,
        by - 6,
        bx + Math.cos(a) * 9,
        by - 14,
      );
      ctx.stroke();
    }
  }
}

/* ---------------- moving parts ---------------- */

function lamp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  on: boolean,
  p: Pal,
  color?: string,
  blink = false,
  now = 0,
) {
  const lit = on && (!blink || Math.floor(now / 220) % 2 === 0);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (lit) {
    ctx.save();
    ctx.shadowColor = color ?? p.lit;
    ctx.shadowBlur = r * 1.6;
    ctx.fillStyle = color ?? p.lit;
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = p.unlit;
    ctx.fill();
  }
}

function arrowInsert(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ang: number,
  size: number,
  on: boolean,
  p: Pal,
  color: string,
  now: number,
  blink = true,
) {
  const lit = on && (!blink || Math.floor(now / 200) % 2 === 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.beginPath();
  ctx.moveTo(size, 0);
  ctx.lineTo(-size * 0.6, -size * 0.75);
  ctx.lineTo(-size * 0.25, 0);
  ctx.lineTo(-size * 0.6, size * 0.75);
  ctx.closePath();
  if (lit) {
    ctx.shadowColor = color;
    ctx.shadowBlur = size;
    ctx.fillStyle = color;
  } else ctx.fillStyle = p.unlit;
  ctx.fill();
  ctx.restore();
}

function lotus(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  flash: number,
) {
  const s = 1 + 0.14 * flash;
  ctx.save();
  ctx.translate(x, y);
  // pad underneath
  ctx.fillStyle = "rgba(4, 40, 50, 0.3)";
  ctx.beginPath();
  ctx.ellipse(3, 5, r + 3, r * 0.9, 0, 0, Math.PI * 2);
  ctx.fill();
  lilyPad(ctx, 0, 0, r + 3, r + 2, 0.6, "#3f9c22", "rgba(10,31,43,0.3)");
  ctx.scale(s, s);
  // petals: outer pink ring, inner lighter ring
  for (const [n, len, wid, col, off] of [
    [8, r * 0.95, r * 0.36, "#ff7aa8", 0],
    [8, r * 0.7, r * 0.3, "#ffb3cd", Math.PI / 8],
  ] as const) {
    for (let k = 0; k < n; k++) {
      ctx.save();
      ctx.rotate(off + (k * Math.PI * 2) / n);
      ctx.beginPath();
      ctx.ellipse(0, -len * 0.55, wid, len * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = "rgba(10,31,43,0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = flash > 0.2 ? "#ffffff" : "#ffc93c";
  ctx.fill();
  ctx.restore();
  if (flash > 0) {
    ctx.strokeStyle = `rgba(255,255,255,${0.8 * flash})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r + 6 + (1 - flash) * 12, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function classicBumper(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  flash: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.beginPath();
  ctx.arc(3, 4, r + 2, 0, Math.PI * 2);
  ctx.fill();
  // skirt
  ctx.beginPath();
  ctx.arc(0, 0, r + 1, 0, Math.PI * 2);
  ctx.fillStyle = "#e8e8e8";
  ctx.fill();
  ctx.strokeStyle = "#555";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // cap
  const cap = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r * 0.85);
  cap.addColorStop(0, flash > 0.2 ? "#ffffff" : "#ff7b6b");
  cap.addColorStop(1, flash > 0.2 ? "#ffd23a" : "#c01218");
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.fillStyle = cap;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd23a";
  ctx.fill();
  ctx.restore();
  if (flash > 0) {
    ctx.save();
    ctx.shadowColor = "#ffd23a";
    ctx.shadowBlur = 18 * flash;
    ctx.strokeStyle = `rgba(255,210,58,${flash})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function flipperShape(
  ctx: CanvasRenderingContext2D,
  f: number,
  ang: number,
  p: Pal,
) {
  const pv = PIVOTS[f];
  ctx.save();
  ctx.translate(pv.x, pv.y);
  ctx.rotate(ang);
  const { L, r1, r2 } = FLIP;
  const path = () => {
    ctx.beginPath();
    ctx.arc(0, 0, r1, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.lineTo(L, -r2);
    ctx.arc(L, 0, r2, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
  };
  // shadow
  ctx.save();
  ctx.translate(2, 4);
  path();
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.fill();
  ctx.restore();
  path();
  ctx.fillStyle = p.flipper;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = p.rubber;
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = p.flipperEdge;
  ctx.stroke();
  // pivot screw
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = p.flipperEdge;
  ctx.fill();
  ctx.restore();
}

function ball(ctx: CanvasRenderingContext2D, x: number, y: number, look: Look) {
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(x + 3, y + 5, R, R * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();
  const gr = ctx.createRadialGradient(
    x - R * 0.4,
    y - R * 0.45,
    1,
    x,
    y,
    R * 1.05,
  );
  if (look === "lake") {
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.35, "#e6f2f4");
    gr.addColorStop(1, "#7f97a0");
  } else {
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.3, "#c9ced8");
    gr.addColorStop(0.7, "#6d7482");
    gr.addColorStop(1, "#2a2f3a");
  }
  ctx.fillStyle = gr;
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(10,31,43,0.55)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

export type Imgs = Partial<Record<Fx["hopMood"], HTMLImageElement>>;

/** Everything that moves or lights up, on top of the static layer. */
export function drawDynamic(
  ctx: CanvasRenderingContext2D,
  g: Game,
  fx: Fx,
  look: Look,
  now: number,
  imgs: Imgs,
  launchHint: boolean,
  /** Sponsor logo for the bumper centres (gamelake.com only). */
  logo?: HTMLImageElement | null,
) {
  const p = PAL[look];
  const fade = (t: number, ms: number) => Math.max(0, 1 - (now - t) / ms);

  /* inserts */
  const skillOn = (g.saveArm > 0 && canLaunch(g)) || g.tick < g.skillUntil;
  LANES.forEach((x, i) => {
    const flash = fade(fx.lane[i], 400);
    lamp(ctx, x, 112, 6.5 + flash * 2, g.lanes[i] || flash > 0, p, p.lit);
    if (skillOn && i === g.skill)
      lamp(ctx, x, 112, 9, true, p, p.warm, true, now);
  });
  // multiplier ladder
  [2, 3, 4, 5].forEach((n, k) => {
    const x = CX - 36 + k * 24;
    const y = 520;
    lamp(ctx, x, y, 9, g.mult >= n, p, look === "lake" ? "#ffc93c" : "#ff8a1c");
    ctx.fillStyle =
      g.mult >= n
        ? p.text
        : look === "lake"
          ? "rgba(10,31,43,0.55)"
          : "rgba(255,255,255,0.4)";
    ctx.font = "800 10px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`×${n}`, x, y + 0.5);
  });
  // H-O-P letters beside the targets
  HOPS.forEach((y, i) => {
    const flash = fade(fx.hop[i], 350);
    lamp(
      ctx,
      HOP_X + 22,
      y,
      9,
      g.hop[i] || flash > 0,
      p,
      look === "lake" ? "#ff7aa8" : "#3ad0ff",
    );
    ctx.fillStyle = g.hop[i]
      ? p.text
      : look === "lake"
        ? "rgba(10,31,43,0.6)"
        : "rgba(255,255,255,0.5)";
    ctx.font = "900 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("HOP"[i], HOP_X + 22, y + 0.5);
  });
  // kickbacks
  for (const side of [0, 1]) {
    const x = side ? 2 * CX - KICK.x : KICK.x;
    arrowInsert(
      ctx,
      x,
      596,
      -Math.PI / 2,
      9,
      g.kick[side],
      p,
      look === "lake" ? "#c8f53b" : "#3ad0ff",
      now,
      false,
    );
  }
  // shoot-again lily under the flippers
  const saving = ballSaveOn(g) || (g.saveArm > 0 && !canLaunch(g));
  const armed = g.saveArm > 0 && canLaunch(g);
  if (look === "lake")
    lilyPad(
      ctx,
      CX,
      694,
      13,
      9,
      -Math.PI / 2 - 0.1,
      saving && Math.floor(now / 250) % 2 === 0
        ? "#c8f53b"
        : armed
          ? "#8bc34a"
          : "rgba(10,31,43,0.3)",
    );
  else lamp(ctx, CX, 694, 9, saving || armed, p, "#ff3b30", saving, now);
  // the saucer's arrow: multiball lit (orange) or jackpot lit (lime)
  const sauOn = g.mbLit || (g.multiball && g.jackpotLit);
  arrowInsert(
    ctx,
    SAUCER.x - 8,
    SAUCER.y + 44,
    -Math.PI / 2 - 0.25,
    11,
    sauOn,
    p,
    g.multiball ? p.lit : p.warm,
    now,
  );
  // orbit arrows during multiball when the jackpot needs relighting
  for (const x of [31, 2 * CX - 31])
    arrowInsert(
      ctx,
      x,
      470,
      -Math.PI / 2,
      9,
      g.multiball && !g.jackpotLit,
      p,
      p.warm,
      now,
    );

  /* targets */
  DROPS.forEach((x, i) => {
    const down = g.drops[i];
    const t = fade(fx.drop[i], 300);
    if (look === "lake") {
      if (down)
        lilyPad(
          ctx,
          x,
          DROP_Y + 2,
          DROP_W / 2 - 2,
          4,
          0,
          "rgba(63, 140, 30, 0.35)",
          "rgba(0,0,0,0)",
        );
      else {
        ctx.fillStyle = "rgba(4,40,50,0.3)";
        ctx.fillRect(x - DROP_W / 2 + 2, DROP_Y + 1, DROP_W - 2, 6);
        lilyPad(
          ctx,
          x,
          DROP_Y - 3,
          DROP_W / 2,
          7,
          0.0,
          t > 0 ? "#d6ff8a" : "#6fd23a",
          "rgba(10,31,43,0.35)",
        );
        ctx.strokeStyle = "#0a1f2b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - DROP_W / 2 + 1, DROP_Y);
        ctx.lineTo(x + DROP_W / 2 - 1, DROP_Y);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = down ? "rgba(255,210,58,0.15)" : "#ffd23a";
      ctx.fillRect(
        x - DROP_W / 2 + 1,
        DROP_Y - (down ? 1 : 5),
        DROP_W - 2,
        down ? 2 : 6,
      );
      if (!down) {
        ctx.fillStyle = "#b8860b";
        ctx.fillRect(x - DROP_W / 2 + 1, DROP_Y, DROP_W - 2, 1.5);
      }
    }
  });
  HOPS.forEach((y, i) => {
    const t = fade(fx.hop[i], 250);
    ctx.fillStyle =
      t > 0
        ? "#ffffff"
        : look === "lake"
          ? "#ff7aa8"
          : ["#d0161c", "#ffd23a", "#3ad0ff"][i];
    ctx.strokeStyle = p.railEdge;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(HOP_X - 3 - t * 2, y - 12, 7, 24, 2);
    ctx.fill();
    ctx.stroke();
  });

  /* saucer: Hops' hollow log */
  {
    const { x, y } = SAUCER;
    const t = fade(fx.saucer, 500);
    if (look === "lake") {
      ctx.fillStyle = "#8a5a2b";
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5b3716";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 220, 160, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, 12.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#2b1a0a";
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const gr = ctx.createRadialGradient(x, y, 2, x, y, 16);
      gr.addColorStop(0, "#000");
      gr.addColorStop(0.6, "#111");
      gr.addColorStop(0.75, "#d5d9e2");
      gr.addColorStop(1, "#555");
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    if (t > 0) {
      ctx.strokeStyle = `rgba(200, 245, 59, ${t})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 18 + (1 - t) * 16, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  /* bumpers and sling faces */
  BUMPERS.forEach((b, i) => {
    const t = fade(fx.bump[i], 180);
    if (look === "lake") lotus(ctx, b.x, b.y, b.r, t);
    else classicBumper(ctx, b.x, b.y, b.r, t);
    // the sponsor's logo badge in the middle; the bumper still flashes around it when hit
    if (logo) drawLogoBadge(ctx, logo, b.x, b.y, b.r * 0.58, { ring: t > 0 ? `rgba(255,255,255,${0.5 + t / 2})` : look === "lake" ? "#f7c6d9" : "#c0c4cc" });
  });
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? 2 * CX - x : x);
    const t = fade(fx.sling[side], 160);
    ctx.lineCap = "round";
    ctx.strokeStyle = t > 0 ? "#ffffff" : p.slingFace;
    ctx.lineWidth = 4 + t * 2;
    ctx.beginPath();
    // the rubber bulges in when it kicks
    const [ax, ay] = [X(SLING.a[0]), SLING.a[1]];
    const [cx, cy] = [X(SLING.c[0]), SLING.c[1]];
    const mxp = (ax + cx) / 2 + (side ? 1 : -1) * t * 4;
    const myp = (ay + cy) / 2 + t * 3;
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(mxp, myp, cx, cy);
    ctx.stroke();
  }

  /* plunger */
  {
    const top = LANE.rest + fx.pull * 26;
    const x = LANE.ball;
    ctx.strokeStyle = look === "lake" ? "#c9d6d9" : "#9aa0ab";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k <= 8; k++) {
      const yy = top + 4 + ((TH - top - 4) * k) / 8;
      ctx.lineTo(x + (k % 2 ? 7 : -7), yy);
    }
    ctx.stroke();
    ctx.fillStyle = look === "lake" ? "#ff6b2c" : "#d0161c";
    ctx.beginPath();
    ctx.roundRect(x - 12, top, 24, 6, 2);
    ctx.fill();
    if (launchHint) {
      const bob = (now / 500) % 1;
      ctx.globalAlpha = 1 - bob;
      arrowInsert(
        ctx,
        x,
        650 + bob * 20,
        Math.PI / 2,
        9,
        true,
        p,
        p.lit,
        now,
        false,
      );
      ctx.globalAlpha = 1;
    }
  }

  /* Hops on the apron */
  if (look === "lake") {
    const since = now - fx.hopAt;
    const jump = since < 700 ? Math.sin((since / 700) * Math.PI) * 14 : 0;
    const img = imgs[fx.hopMood] ?? imgs.idle;
    lilyPad(ctx, 76, 702, 26, 9, -Math.PI / 2 - 0.2, "#4caf50");
    if (img?.complete && img.naturalWidth) {
      const sz = 56;
      const sq = since < 120 ? 1 - since / 600 : 1;
      ctx.drawImage(img, 76 - sz / 2, 704 - sz * sq - jump, sz, sz * sq);
    }
  }

  /* flippers */
  flipperShape(ctx, 0, g.fb[0], p);
  flipperShape(ctx, 1, g.fb[1], p);

  /* balls, with a short trail when fast */
  g.balls.forEach((b, i) => {
    const tr = (fx.trail[i] ??= []);
    tr.push({ x: b.x, y: b.y });
    if (tr.length > 6) tr.shift();
    const sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    if (sp > 900 && !b.held) {
      tr.forEach((q, k) => {
        ctx.fillStyle =
          look === "lake"
            ? `rgba(255,255,255,${0.05 * k})`
            : `rgba(255,210,58,${0.06 * k})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, R * (0.5 + k * 0.08), 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ball(ctx, b.x, b.y, look);
  });
  fx.trail.length = g.balls.length;

  /* score popups */
  fx.popups = fx.popups.filter((q) => now - q.t0 < (q.big ? 1400 : 800));
  for (const q of fx.popups) {
    const age = (now - q.t0) / (q.big ? 1400 : 800);
    ctx.save();
    ctx.globalAlpha = 1 - age * age;
    ctx.translate(q.x, q.y - age * (q.big ? 30 : 22));
    const sc = q.big ? 1 + Math.min(1, age * 6) * 0.2 : 1;
    ctx.scale(sc, sc);
    ctx.font = q.big
      ? "900 26px system-ui, sans-serif"
      : "800 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = q.big ? 5 : 3;
    ctx.strokeStyle = look === "lake" ? "#0a1f2b" : "#000";
    ctx.strokeText(q.text, 0, 0);
    ctx.fillStyle = q.color ?? (look === "lake" ? "#ffffff" : "#ffd23a");
    ctx.fillText(q.text, 0, 0);
    ctx.restore();
  }
}

/** "Teach me": a ring on the shot to go for, the traced path to it, the lime spot on the flipper, and FLIP! when it's time. */
export function drawTeach(
  ctx: CanvasRenderingContext2D,
  aim: Aim,
  now: number,
  flipNow: boolean,
  flipWord: string,
  look: Look,
) {
  const lime = look === "lake" ? "#c8f53b" : "#ffd23a";
  const pulse = 0.5 + 0.5 * Math.sin(now / 160);
  ctx.save();
  // the path, dotted, fading towards the target
  aim.path.forEach(([x, y], i) => {
    if (i === 0) return;
    ctx.globalAlpha = 0.85 - (0.5 * i) / aim.path.length;
    ctx.fillStyle = lime;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  // the target
  ctx.strokeStyle = lime;
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 5]);
  ctx.lineDashOffset = -now / 40;
  ctx.beginPath();
  ctx.arc(aim.target.x, aim.target.y, 20 + pulse * 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // the spot on the flipper
  ctx.shadowColor = lime;
  ctx.shadowBlur = flipNow ? 18 : 8;
  ctx.fillStyle = lime;
  ctx.strokeStyle = "#0a1f2b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(aim.spot.x, aim.spot.y, flipNow ? 9 : 5 + pulse * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  if (flipNow) {
    const x = aim.f ? aim.spot.x + 30 : aim.spot.x - 30;
    ctx.font = "900 20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#0a1f2b";
    ctx.strokeText(flipWord, x, aim.spot.y - 34);
    ctx.fillStyle = lime;
    ctx.fillText(flipWord, x, aim.spot.y - 34);
  }
  ctx.restore();
}
