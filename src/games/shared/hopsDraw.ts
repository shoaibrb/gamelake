/**
 * Canvas drawings of Hops, the GameLake turtle, for games that draw him themselves
 * (the poses in public/hop come from scripts/mascot and use the same colours).
 * All sizes are relative to `s`: at s = 1 his head is 40 px wide.
 */

const SKIN = "#C8F53B";
const SKIN_D = "#A6D628";
const LID = "#7FAE10";
const BROW = "#5F8F00";
const SHELL = "#1FD1C1";
const SHELL_D = "#0F8F86";
const RIM = "#12A397";
const INK = "#0A1F2B";

type Pt = { x: number; y: number } | null | undefined;

export type HopsFace = {
  /** How far his top lids are down, 0 (wide awake) to 1 (shut). Default 0.42: bored. */
  lid?: number;
  /** Eyes squeezed shut in a grin. */
  happy?: boolean;
  /** Outline everything in ink (games drawn in an outlined style). */
  outline?: boolean;
  /** Hide the shell behind him (just the head). */
  noShell?: boolean;
};

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function ell(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** One eye: white, pupil looking at `look`, a bored top lid and a highlight. */
function eye(ctx: CanvasRenderingContext2D, ex: number, ey: number, r: number, look: Pt, lid: number, outline: boolean) {
  ell(ctx, ex, ey, r, r, "#FFFFFF");
  const px = look ? clamp((look.x - ex) / 40, -1, 1) * r * 0.38 : r * 0.12;
  const py = look ? clamp((look.y - ey) / 60, -1, 1) * r * 0.3 : r * 0.18;
  ell(ctx, ex + px, ey + py, r * 0.46, r * 0.46, INK);
  ell(ctx, ex + px - r * 0.16, ey + py - r * 0.17, r * 0.16, r * 0.16, "#FFFFFF");
  if (lid > 0) {
    const yl = ey - r + lid * 2 * r;
    ctx.save();
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = SKIN;
    ctx.beginPath();
    ctx.moveTo(ex - r - 1, ey - r - 1);
    ctx.lineTo(ex + r + 1, ey - r - 1);
    ctx.lineTo(ex + r + 1, yl);
    ctx.quadraticCurveTo(ex, yl + r * 0.22, ex - r - 1, yl);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = LID;
    ctx.lineWidth = r * 0.16;
    ctx.beginPath();
    ctx.moveTo(ex + r + 1, yl);
    ctx.quadraticCurveTo(ex, yl + r * 0.22, ex - r - 1, yl);
    ctx.stroke();
    ctx.restore();
  }
  if (outline) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = r * 0.22;
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, Math.PI * 2);
    ctx.stroke();
  }
}

/**
 * Hops peeking out of his shell, front view. (x, y) is the middle of his face;
 * `look` is a point in the same coordinates for his eyes to follow.
 */
export function drawHopsPeek(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1, look?: Pt, face: HopsFace = {}) {
  const lid = face.lid ?? 0.42;
  const lw = 1.8 * s;
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  if (!face.noShell) {
    // the shell behind his head: a teal dome with a few scutes, and its rim
    ctx.fillStyle = SHELL;
    ctx.beginPath();
    ctx.ellipse(x, y + 8 * s, 31 * s, 27 * s, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    if (face.outline) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    ctx.strokeStyle = SHELL_D;
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    for (const [ax, ay, bx, by] of [
      [-22, -2, -14, -12],
      [-14, -12, -4, -17],
      [22, -2, 14, -12],
      [14, -12, 4, -17],
    ]) {
      ctx.moveTo(x + ax * s, y + ay * s);
      ctx.lineTo(x + bx * s, y + by * s);
    }
    ctx.stroke();
    ctx.fillStyle = RIM;
    ctx.beginPath();
    ctx.roundRect(x - 33 * s, y + 6 * s, 66 * s, 7 * s, 3.5 * s);
    ctx.fill();
    if (face.outline) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }
  // the head
  ell(ctx, x, y, 20 * s, 16.5 * s, SKIN);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 20 * s, 16.5 * s, 0, 0, Math.PI * 2);
  ctx.clip();
  ell(ctx, x + 3 * s, y + 12 * s, 22 * s, 9 * s, SKIN_D);
  ctx.restore();
  if (face.outline) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.ellipse(x, y, 20 * s, 16.5 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  const er = 6.6 * s;
  for (const side of [-1, 1]) {
    const ex = x + side * 8.2 * s;
    const ey = y - 3.6 * s;
    // brow
    ctx.strokeStyle = BROW;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(ex - 5 * s, ey - er - 2.6 * s);
    ctx.lineTo(ex + 5 * s, ey - er - 2.6 * s + (face.happy ? -1.2 * s : 0));
    ctx.stroke();
    if (face.happy) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.moveTo(ex - 4.8 * s, ey + 1.5 * s);
      ctx.quadraticCurveTo(ex, ey - 4.5 * s, ex + 4.8 * s, ey + 1.5 * s);
      ctx.stroke();
    } else {
      eye(ctx, ex, ey, er, look, lid, !!face.outline);
    }
  }
  // mouth
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  if (face.happy) {
    ctx.moveTo(x - 7 * s, y + 6 * s);
    ctx.quadraticCurveTo(x, y + 12 * s, x + 7 * s, y + 6 * s);
  } else {
    ctx.moveTo(x - 5.5 * s, y + 8 * s);
    ctx.quadraticCurveTo(x, y + 9 * s, x + 5.5 * s, y + 8 * s);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Hops seen from above, facing +x: shell with scutes, head in front, four flippers.
 * Drawn around (0, 0) with the shell `r` long (half-length).
 */
export function drawHopsTop(ctx: CanvasRenderingContext2D, r: number) {
  ctx.save();
  for (const [fx, fy, a] of [
    [0.45, 0.62, 0.6],
    [0.45, -0.62, -0.6],
    [-0.55, 0.5, -0.5],
    [-0.55, -0.5, 0.5],
  ]) {
    ctx.fillStyle = SKIN_D;
    ctx.beginPath();
    ctx.ellipse(fx * r, fy * r, r * 0.3, r * 0.15, a, 0, Math.PI * 2);
    ctx.fill();
  }
  // head, poking forward
  ell(ctx, r * 0.95, 0, r * 0.32, r * 0.27, SKIN);
  for (const side of [-1, 1]) {
    ell(ctx, r * 1.08, side * r * 0.13, r * 0.09, r * 0.09, "#FFFFFF");
    ell(ctx, r * 1.12, side * r * 0.13, r * 0.045, r * 0.045, INK);
  }
  // shell
  ell(ctx, 0, 0, r * 0.75, r * 0.62, RIM);
  ell(ctx, -r * 0.03, 0, r * 0.66, r * 0.54, SHELL);
  ctx.strokeStyle = SHELL_D;
  ctx.lineWidth = Math.max(1, r * 0.06);
  ctx.lineJoin = "round";
  const hex = (cx: number, cy: number, hr: number) => {
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (Math.PI / 3) * k;
      const px = cx + Math.cos(a) * hr;
      const py = cy + Math.sin(a) * hr;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  };
  hex(-r * 0.03, 0, r * 0.22);
  for (const [hx, hy] of [
    [0.33, 0.25],
    [0.33, -0.25],
    [-0.39, 0.25],
    [-0.39, -0.25],
  ])
    hex(hx * r, hy * r, r * 0.17);
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.beginPath();
  ctx.ellipse(-r * 0.2, -r * 0.24, r * 0.26, r * 0.1, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Hops' face on the knob of his Air Hockey mallet, seen from above; eyes follow `look`. */
export function drawHopsKnob(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, look: { x: number; y: number }) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, "#DCFF86");
  g.addColorStop(1, SKIN_D);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  for (const side of [-1, 1]) {
    const ex = x + side * r * 0.42;
    const ey = y - r * 0.08;
    ctx.strokeStyle = BROW;
    ctx.lineWidth = r * 0.14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ex - r * 0.22, ey - r * 0.5);
    ctx.lineTo(ex + r * 0.22, ey - r * 0.5);
    ctx.stroke();
    eye(ctx, ex, ey, r * 0.36, look, 0.42, false);
  }
}
