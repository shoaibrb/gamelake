/**
 * Mini Golf drawing: the lake look (painted pads, docks and stones over water) and the classic look
 * (a chunky 90s pixel putt-putt course on green felt). Both draw the same Level in tile units.
 */
import {
  BALL_R,
  COLS,
  CUP_R,
  K,
  LOG_R,
  POST_R,
  ROWS,
  dcos,
  dsin,
  logEnds,
  millAngle,
  type Level,
} from "./engine";
import { drawLogoContain } from "../shared/sponsorDraw";

const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const isFair = (lv: Level, c: number, r: number) =>
  c >= 0 &&
  r >= 0 &&
  c < COLS &&
  r < ROWS &&
  (lv.kind[r * COLS + c] === K.Fair || lv.kind[r * COLS + c] === K.Sand);
const isWall = (lv: Level, c: number, r: number) =>
  c >= 0 && r >= 0 && c < COLS && r < ROWS && lv.kind[r * COLS + c] === K.Wall;
const isLand = (lv: Level, c: number, r: number) =>
  isFair(lv, c, r) || isWall(lv, c, r);

/** Per-corner radii for a tile in a region: round the corners that stick out. */
function corners(
  test: (c: number, r: number) => boolean,
  c: number,
  r: number,
  rad: number,
): [number, number, number, number] {
  const out = (dc: number, dr: number) =>
    !test(c + dc, r) && !test(c, r + dr) ? rad : 0;
  return [out(-1, -1), out(1, -1), out(1, 1), out(-1, 1)];
}

function rrect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: [number, number, number, number],
) {
  const [tl, tr, br, bl] = r;
  ctx.moveTo(x + tl, y);
  ctx.lineTo(x + w - tr, y);
  if (tr) ctx.arcTo(x + w, y, x + w, y + tr, tr);
  else ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - br);
  if (br) ctx.arcTo(x + w, y + h, x + w - br, y + h, br);
  else ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + bl, y + h);
  if (bl) ctx.arcTo(x, y + h, x, y + h - bl, bl);
  else ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + tl);
  if (tl) ctx.arcTo(x, y, x + tl, y, tl);
  else ctx.lineTo(x, y);
  ctx.closePath();
}

const SURF_COL = [
  ["#7fd15a", "#74c650"], // lily: mown stripes
  ["#d9a466", "#cf9a5b"], // dock planks
  ["#c9c2b2", "#bdb5a4"], // stone path
];

/* ======================= lake look ======================= */

/** The course that never moves (water, pads, walls, cup, tee), painted once per size. */
/**
 * Where a sponsor billboard can float: the best open-water rectangle (2–4 tiles wide, 1–2 tall), well away from
 * the land and from where logs and windmill arms sweep, so it never covers anything you play over. Null if the
 * hole has no such water.
 */
export function billboardSpot(lv: Level): { c: number; r: number; w: number; h: number } | null {
  const blocked = new Uint8Array(COLS * ROWS);
  const block = (x0: number, y0: number, x1: number, y1: number) => {
    for (let r = Math.max(0, Math.floor(y0)); r <= Math.min(ROWS - 1, Math.floor(y1)); r++)
      for (let c = Math.max(0, Math.floor(x0)); c <= Math.min(COLS - 1, Math.floor(x1)); c++) blocked[r * COLS + c] = 1;
  };
  for (const g of lv.logs) {
    const pad = g.len / 2 + 0.6;
    block(Math.min(g.x0, g.x1) - pad, Math.min(g.y0, g.y1) - pad, Math.max(g.x0, g.x1) + pad, Math.max(g.y0, g.y1) + pad);
  }
  for (const m of lv.mills) block(m.x - m.len - 0.5, m.y - m.len - 0.5, m.x + m.len + 0.5, m.y + m.len + 0.5);
  const open = (c: number, r: number) => lv.kind[r * COLS + c] === K.Water && !blocked[r * COLS + c];
  let best: { c: number; r: number; w: number; h: number } | null = null;
  let bestScore = -Infinity;
  for (let h = 1; h <= 2; h++)
    for (let w = 2; w <= 4; w++)
      for (let r = 0; r + h <= ROWS; r++)
        for (let c = 0; c + w <= COLS; c++) {
          let ok = true;
          for (let y = r; y < r + h && ok; y++) for (let x = c; x < c + w && ok; x++) ok = open(x, y);
          if (!ok) continue;
          // bigger is better, a wide sign reads best, and the top of the course is seen first
          const score = w * h - Math.abs(w / h - 2.4) * 0.6 - r * 0.02;
          if (score > bestScore) {
            bestScore = score;
            best = { c, r, w, h };
          }
        }
  return best;
}

/** A sponsor billboard floating on the water: a cream sign in a wooden frame on two posts, the logo inside. */
function billboard(ctx: CanvasRenderingContext2D, spot: { c: number; r: number; w: number; h: number }, logo: HTMLImageElement) {
  const x = spot.c + 0.14;
  const y = spot.r + 0.05;
  const w = spot.w - 0.28;
  // leave room under the sign for its posts
  const h = Math.min(spot.h - 0.27, w / 2);
  // posts into the water, with ripples
  ctx.strokeStyle = "#5e3518";
  ctx.lineWidth = 0.09;
  ctx.lineCap = "round";
  for (const px of [x + w * 0.22, x + w * 0.78]) {
    ctx.beginPath();
    ctx.moveTo(px, y + h);
    ctx.lineTo(px, y + h + 0.18);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 0.035;
    ctx.beginPath();
    ctx.ellipse(px, y + h + 0.19, 0.14, 0.04, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#5e3518";
    ctx.lineWidth = 0.09;
  }
  // shadow on the water, frame, sign
  const box = (bx: number, by: number, bw: number, bh: number, r: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    rrect(ctx, bx, by, bw, bh, [r, r, r, r]);
    ctx.closePath();
    ctx.fill();
  };
  box(x + 0.06, y + 0.1, w, h, 0.12, "rgba(3, 30, 40, 0.35)");
  box(x, y, w, h, 0.12, "#8a5530");
  box(x + 0.07, y + 0.07, w - 0.14, h - 0.14, 0.07, "#fbf6ea");
  drawLogoContain(ctx, logo, x + w / 2, y + h / 2, w - 0.24, h - 0.18);
}

export function paintCourse(
  lv: Level,
  pw: number,
  ph: number,
  bg: HTMLImageElement | null,
  logo?: HTMLImageElement | null,
): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const ctx = cv.getContext("2d")!;
  const k = pw / COLS;
  // water
  if (bg?.complete && bg.naturalWidth) {
    const sc = Math.max(pw / bg.naturalWidth, ph / bg.naturalHeight);
    ctx.drawImage(
      bg,
      (pw - bg.naturalWidth * sc) / 2,
      (ph - bg.naturalHeight * sc) / 2,
      bg.naturalWidth * sc,
      bg.naturalHeight * sc,
    );
  } else {
    ctx.fillStyle = "#2fb3c4";
    ctx.fillRect(0, 0, pw, ph);
  }
  const g = ctx.createLinearGradient(0, 0, 0, ph);
  g.addColorStop(0, "rgba(6, 50, 66, 0.35)");
  g.addColorStop(1, "rgba(6, 40, 56, 0.5)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, pw, ph);
  ctx.scale(k, k);

  // soft shadows of the land on the water
  ctx.fillStyle = "rgba(3, 30, 40, 0.35)";
  ctx.beginPath();
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (isLand(lv, c, r))
        rrect(
          ctx,
          c + 0.06,
          r + 0.16,
          1,
          1,
          corners((a, b) => isLand(lv, a, b), c, r, 0.32),
        );
  ctx.fill();
  // land edge (the side of the pad / dock you see above the water)
  ctx.fillStyle = "#3d7a2a";
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      if (!isFair(lv, c, r)) continue;
      ctx.fillStyle = ["#3f8a2a", "#8a5a2b", "#7b7568"][lv.surf[r * COLS + c]];
      ctx.beginPath();
      rrect(
        ctx,
        c,
        r + 0.1,
        1,
        1,
        corners((a, b) => isFair(lv, a, b), c, r, 0.32),
      );
      ctx.fill();
    }
  // one solid base under the surfaces, so tiles never show hairline seams between them
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      if (!isFair(lv, c, r)) continue;
      ctx.fillStyle = SURF_COL[lv.surf[r * COLS + c]][r % 2];
      ctx.beginPath();
      const rad = corners((a, b) => isFair(lv, a, b), c, r, 0.32);
      const gx = isFair(lv, c + 1, r) ? 0.02 : 0;
      const gy = isFair(lv, c, r + 1) ? 0.02 : 0;
      rrect(ctx, c, r, 1 + gx, 1 + gy, rad);
      ctx.fill();
    }
  // surfaces
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      if (!isFair(lv, c, r)) continue;
      const i = r * COLS + c;
      const rad = corners((a, b) => isFair(lv, a, b), c, r, 0.32);
      ctx.save();
      ctx.beginPath();
      rrect(
        ctx,
        c,
        r,
        1 + (isFair(lv, c + 1, r) ? 0.02 : 0),
        1 + (isFair(lv, c, r + 1) ? 0.02 : 0),
        rad,
      );
      ctx.clip();
      if (lv.kind[i] === K.Sand) {
        ctx.fillStyle = "#f2d690";
        ctx.fillRect(c, r, 1, 1);
        ctx.fillStyle = "rgba(170, 120, 40, 0.35)";
        for (let n = 0; n < 9; n++) {
          ctx.beginPath();
          ctx.arc(
            c + 0.1 + hash(i, n) * 0.8,
            r + 0.1 + hash(n, i) * 0.8,
            0.035,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      } else {
        const s = lv.surf[i];
        ctx.fillStyle = SURF_COL[s][r % 2];
        ctx.fillRect(c, r, 1, 1);
        if (s === 0) {
          // a soft round lily-pad sheen, one per tile, so the green isn't flat
          ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
          ctx.beginPath();
          ctx.arc(
            c + 0.3 + hash(c, r) * 0.4,
            r + 0.3 + hash(r, c) * 0.4,
            0.22,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        } else if (s === 1) {
          ctx.strokeStyle = "rgba(110, 66, 24, 0.45)";
          ctx.lineWidth = 0.025;
          for (let y = 0.25; y < 1; y += 0.25) {
            ctx.beginPath();
            ctx.moveTo(c, r + y);
            ctx.lineTo(c + 1, r + y);
            ctx.stroke();
          }
          ctx.fillStyle = "rgba(90, 55, 20, 0.5)";
          for (const y of [0.125, 0.375, 0.625, 0.875]) {
            ctx.beginPath();
            ctx.arc(c + 0.1, r + y, 0.025, 0, Math.PI * 2);
            ctx.arc(c + 0.9, r + y, 0.025, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          for (let n = 0; n < 4; n++) {
            const x = c + (n % 2) * 0.5;
            const y = r + Math.floor(n / 2) * 0.5;
            ctx.fillStyle = hash(i, n) < 0.5 ? "#d3ccbc" : "#c4bcab";
            ctx.beginPath();
            rrect(ctx, x + 0.04, y + 0.04, 0.42, 0.42, [0.1, 0.1, 0.1, 0.1]);
            ctx.fill();
          }
        }
      }
      if (lv.slope[i]) {
        ctx.fillStyle = "rgba(20, 60, 30, 0.12)";
        ctx.fillRect(c, r, 1, 1);
      }
      ctx.restore();
    }
  // tee mat
  ctx.fillStyle = "rgba(20, 70, 30, 0.35)";
  ctx.beginPath();
  rrect(
    ctx,
    lv.tee.x - 0.34,
    lv.tee.y - 0.22,
    0.68,
    0.44,
    [0.12, 0.12, 0.12, 0.12],
  );
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  for (const dx of [-0.24, 0.24]) {
    ctx.beginPath();
    ctx.arc(lv.tee.x + dx, lv.tee.y, 0.05, 0, Math.PI * 2);
    ctx.fill();
  }
  // log tracks: a faint groove where each log glides
  for (const l of lv.logs) {
    ctx.strokeStyle = "rgba(40, 30, 10, 0.16)";
    ctx.lineWidth = LOG_R * 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (l.vert) {
      ctx.moveTo(l.x0, Math.min(l.y0, l.y1) - l.len / 2);
      ctx.lineTo(l.x0, Math.max(l.y0, l.y1) + l.len / 2);
    } else {
      ctx.moveTo(Math.min(l.x0, l.x1) - l.len / 2, l.y0);
      ctx.lineTo(Math.max(l.x0, l.x1) + l.len / 2, l.y0);
    }
    ctx.stroke();
  }
  // walls: rounded stone blocks with a lit top
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      if (!isWall(lv, c, r)) continue;
      const rad = corners((a, b) => isWall(lv, a, b), c, r, 0.28);
      ctx.fillStyle = "#4f5d63";
      ctx.beginPath();
      rrect(ctx, c, r + 0.08, 1, 1, rad);
      ctx.fill();
      ctx.fillStyle = "#8d9ea4";
      ctx.beginPath();
      rrect(ctx, c, r, 1, 0.94, rad);
      ctx.fill();
      ctx.fillStyle = hash(c, r) < 0.5 ? "#9fb0b5" : "#97a9ae";
      ctx.beginPath();
      rrect(ctx, c + 0.08, r + 0.07, 0.84, 0.74, [0.16, 0.16, 0.16, 0.16]);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath();
      ctx.ellipse(c + 0.35, r + 0.25, 0.2, 0.08, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  // the cup
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.beginPath();
  ctx.arc(lv.cup.x, lv.cup.y, CUP_R + 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0d2a24";
  ctx.beginPath();
  ctx.arc(lv.cup.x, lv.cup.y, CUP_R, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.beginPath();
  ctx.arc(lv.cup.x, lv.cup.y + 0.06, CUP_R * 0.8, 0, Math.PI * 2);
  ctx.fill();
  // the sponsor's billboard on open water (gamelake.com only)
  if (logo) {
    const spot = billboardSpot(lv);
    if (spot) billboard(ctx, spot, logo);
  }
  return cv;
}

export type Dyn = {
  now: number;
  tick: number;
  ball: {
    x: number;
    y: number;
    scale: number;
    alpha: number;
    sx: number;
    sy: number;
  } | null;
  trail: number[];
  /** Bumper squash: post index → time it was hit. */
  postHit: Map<number, number>;
  flagUp: number;
  reduced: boolean;
  /** Colour of the ball (pass and play gives every player their own). */
  ballColor: string;
};

/** Everything that moves, drawn over the painted course each frame. */
export function drawDynamic(ctx: CanvasRenderingContext2D, lv: Level, d: Dyn) {
  // water glints
  if (!d.reduced) {
    ctx.strokeStyle = "rgba(220, 250, 255, 0.22)";
    ctx.lineWidth = 0.04;
    ctx.lineCap = "round";
    for (let n = 0; n < 14; n++) {
      const x = (hash(n, 7) * COLS + d.now / 2600) % COLS;
      const y = hash(7, n) * ROWS;
      const c = Math.floor(x);
      const r = Math.floor(y);
      if (lv.kind[r * COLS + c] !== K.Water) continue;
      const w = 0.25 + 0.15 * Math.sin(d.now / 700 + n);
      ctx.beginPath();
      ctx.moveTo(x - w, y);
      ctx.quadraticCurveTo(x, y - 0.06, x + w, y);
      ctx.stroke();
    }
  }
  // slope chevrons, drifting the way the slope pushes
  const off = d.reduced ? 0.3 : (d.now / 1400) % 1;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
  ctx.lineWidth = 0.06;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const s = lv.slope[r * COLS + c];
      if (!s) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(c, r, 1, 1);
      ctx.clip();
      ctx.translate(c + 0.5, r + 0.5);
      ctx.rotate([0, -Math.PI / 2, 0, Math.PI / 2, Math.PI][s]);
      for (let n = -1; n <= 1; n++) {
        const x = (n + off) * 0.5;
        ctx.globalAlpha = 0.9 - Math.abs(x) * 0.9;
        ctx.beginPath();
        ctx.moveTo(x - 0.1, -0.16);
        ctx.lineTo(x + 0.06, 0);
        ctx.lineTo(x - 0.1, 0.16);
        ctx.stroke();
      }
      ctx.restore();
    }
  ctx.globalAlpha = 1;

  // bumpers: pink flower posts that squash when hit
  lv.posts.forEach((p, i) => {
    const t = d.postHit.get(i);
    const e = t !== undefined ? Math.min(1, (d.now - t) / 260) : 1;
    const sq = 1 + 0.18 * Math.sin(e * Math.PI) * (1 - e);
    ctx.fillStyle = "rgba(3, 30, 40, 0.3)";
    ctx.beginPath();
    ctx.arc(p.x + 0.05, p.y + 0.09, POST_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c2275f";
    ctx.beginPath();
    ctx.arc(p.x, p.y + 0.05, POST_R * sq, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff7aa8";
    ctx.beginPath();
    ctx.arc(p.x, p.y, POST_R * sq, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffd6e5";
    for (let n = 0; n < 5; n++) {
      const a = (n * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(
        p.x + Math.cos(a) * 0.13 * sq,
        p.y + Math.sin(a) * 0.13 * sq,
        0.07,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.fillStyle = "#ffc93c";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 0.07, 0, Math.PI * 2);
    ctx.fill();
  });

  // logs
  for (const l of lv.logs) {
    const e = logEnds(l, d.tick);
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(3, 30, 40, 0.3)";
    ctx.lineWidth = LOG_R * 2;
    ctx.beginPath();
    ctx.moveTo(e.ax + 0.05, e.ay + 0.1);
    ctx.lineTo(e.bx + 0.05, e.by + 0.1);
    ctx.stroke();
    ctx.strokeStyle = "#7a4a22";
    ctx.beginPath();
    ctx.moveTo(e.ax, e.ay);
    ctx.lineTo(e.bx, e.by);
    ctx.stroke();
    ctx.strokeStyle = "#a8692f";
    ctx.lineWidth = LOG_R * 1.3;
    ctx.beginPath();
    ctx.moveTo(e.ax, e.ay - (l.vert ? 0 : 0.04));
    ctx.lineTo(e.bx, e.by - (l.vert ? 0 : 0.04));
    ctx.stroke();
    // bark lines
    ctx.strokeStyle = "rgba(70, 40, 15, 0.55)";
    ctx.lineWidth = 0.025;
    const len = l.len;
    for (let n = 1; n < 5; n++) {
      const f = n / 5;
      const x = e.ax + (e.bx - e.ax) * f;
      const y = e.ay + (e.by - e.ay) * f;
      ctx.beginPath();
      if (l.vert) {
        ctx.moveTo(x - 0.12, y);
        ctx.lineTo(x + 0.12, y + 0.04);
      } else {
        ctx.moveTo(x, y - 0.12);
        ctx.lineTo(x + 0.04, y + 0.12);
      }
      ctx.stroke();
    }
    // cut ends with rings
    for (const [x, y] of [
      [e.ax, e.ay],
      [e.bx, e.by],
    ]) {
      ctx.fillStyle = "#e9c48a";
      ctx.beginPath();
      ctx.arc(x, y, LOG_R * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(140, 90, 40, 0.7)";
      ctx.lineWidth = 0.02;
      ctx.beginPath();
      ctx.arc(x, y, LOG_R * 0.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    void len;
  }

  // the cup's flag (lowered when the ball is close, like a real caddie would)
  ctx.save();
  ctx.globalAlpha = 1 - d.flagUp * 0.8;
  ctx.strokeStyle = "#eef6ee";
  ctx.lineWidth = 0.05;
  ctx.beginPath();
  ctx.moveTo(lv.cup.x, lv.cup.y);
  ctx.lineTo(lv.cup.x, lv.cup.y - 0.95);
  ctx.stroke();
  const wave = d.reduced ? 0 : Math.sin(d.now / 260) * 0.05;
  ctx.fillStyle = "#c8f53b";
  ctx.beginPath();
  ctx.moveTo(lv.cup.x, lv.cup.y - 0.95);
  ctx.quadraticCurveTo(
    lv.cup.x + 0.25,
    lv.cup.y - 0.9 + wave,
    lv.cup.x + 0.5,
    lv.cup.y - 0.8 + wave,
  );
  ctx.lineTo(lv.cup.x, lv.cup.y - 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // the ball: trail, shadow, body
  if (d.ball) {
    const b = d.ball;
    for (let n = 0; n + 1 < d.trail.length; n += 2) {
      const f = n / d.trail.length;
      ctx.fillStyle = `rgba(255,255,255,${0.25 * f})`;
      ctx.beginPath();
      ctx.arc(
        d.trail[n],
        d.trail[n + 1],
        BALL_R * (0.4 + 0.5 * f),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.save();
    ctx.globalAlpha = b.alpha;
    ctx.translate(b.x, b.y);
    ctx.fillStyle = "rgba(3, 30, 40, 0.35)";
    ctx.beginPath();
    ctx.ellipse(
      0.04 * b.scale,
      0.07 * b.scale,
      BALL_R * b.scale * b.sx,
      BALL_R * b.scale * b.sy * 0.85,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    const r = BALL_R * b.scale;
    const gr = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r);
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.7, d.ballColor);
    gr.addColorStop(1, shade(d.ballColor));
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * b.sx, r * b.sy, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // windmills: a little tower on the wall block, sails sweeping over the path
  for (const m of lv.mills) {
    const { a } = millAngle(m, d.tick);
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.fillStyle = "rgba(3, 30, 40, 0.25)";
    for (let i = 0; i < m.arms; i++) {
      const t = a + (i * Math.PI * 2) / m.arms;
      ctx.save();
      ctx.translate(0.08, 0.14);
      ctx.rotate(t);
      ctx.fillRect(0.12, -0.13, m.len - 0.12, 0.26);
      ctx.restore();
    }
    for (let i = 0; i < m.arms; i++) {
      const t = a + (i * Math.PI * 2) / m.arms;
      ctx.save();
      ctx.rotate(t);
      ctx.fillStyle = "#7a4a22";
      ctx.fillRect(0, -0.04, m.len, 0.08);
      ctx.fillStyle = "#fff4dc";
      ctx.fillRect(0.3, -0.15, m.len - 0.32, 0.15);
      ctx.strokeStyle = "rgba(122, 74, 34, 0.75)";
      ctx.lineWidth = 0.025;
      ctx.beginPath();
      for (let x = 0.3; x <= m.len; x += 0.22) {
        ctx.moveTo(x, -0.15);
        ctx.lineTo(x, 0);
      }
      ctx.moveTo(0.3, -0.075);
      ctx.lineTo(m.len - 0.02, -0.075);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = "#ff6b2c";
    ctx.beginPath();
    ctx.arc(0, 0, 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b23a06";
    ctx.beginPath();
    ctx.arc(0, 0, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function shade(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (x: number) => Math.round(x * 0.72);
  return `rgb(${f((n >> 16) & 255)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

/* ======================= classic look ======================= */

/** Pixels per tile on the classic low-res course (scaled up crisp). */
export const PX = 16;

const C = {
  water: "#1f3fbf",
  water2: "#3a63e0",
  felt: "#21a33b",
  felt2: "#1c9133",
  dock: "#b5652e",
  dock2: "#8c4a1f",
  stone: "#a8a8a8",
  stone2: "#8a8a8a",
  sand: "#f0d070",
  sand2: "#d8b040",
  brick: "#a8432a",
  brick2: "#7a2a18",
  mortar: "#d9b38c",
  ink: "#000000",
  white: "#ffffff",
  arrow: "#ffe24a",
  post: "#ff3fa4",
  log: "#7a3f12",
  log2: "#c27a3a",
  sail: "#f0f0f0",
  red: "#e8202a",
};

/** The classic course: flat colours, no smoothing, everything on a 16-pixel tile grid. */
export function paintClassic(lv: Level): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = COLS * PX;
  cv.height = ROWS * PX;
  const ctx = cv.getContext("2d")!;
  const px = (x: number, y: number, w: number, h: number, col: string) => {
    ctx.fillStyle = col;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      const x = c * PX;
      const y = r * PX;
      const kd = lv.kind[i];
      if (kd === K.Water) {
        px(x, y, PX, PX, C.water);
        const o = (c + r) % 2 ? 4 : 10;
        px(x + o, y + 5, 4, 1, C.water2);
        px(x + ((o + 6) % 12), y + 11, 4, 1, C.water2);
      } else if (kd === K.Wall) {
        px(x, y, PX, PX, C.brick);
        for (let row = 0; row < 4; row++) {
          px(x, y + row * 4 + 3, PX, 1, C.mortar);
          const o = row % 2 ? 4 : 0;
          px(x + o + 7, y + row * 4, 1, 3, C.mortar);
          if (o) px(x + o - 4, y + row * 4, 1, 3, C.mortar);
        }
        px(x, y + PX - 1, PX, 1, C.brick2);
      } else if (kd === K.Sand) {
        px(x, y, PX, PX, C.sand);
        for (let n = 0; n < 6; n++)
          px(
            x + Math.floor(hash(i, n) * 14) + 1,
            y + Math.floor(hash(n, i) * 14) + 1,
            1,
            1,
            C.sand2,
          );
      } else {
        const s = lv.surf[i];
        if (s === 1) {
          px(x, y, PX, PX, C.dock);
          for (let yy = 3; yy < PX; yy += 4) px(x, y + yy, PX, 1, C.dock2);
        } else if (s === 2) {
          px(x, y, PX, PX, C.stone);
          px(x + 7, y, 1, PX, C.stone2);
          px(x, y + 7, PX, 1, C.stone2);
        } else px(x, y, PX, PX, (c + r) % 2 ? C.felt : C.felt2);
        const sl = lv.slope[i];
        if (sl) {
          // a pixel arrow pointing the way the slope pushes
          const pts =
            sl === 1
              ? [
                  [7, 4],
                  [6, 5],
                  [8, 5],
                  [5, 6],
                  [9, 6],
                  [7, 5],
                  [7, 6],
                  [7, 7],
                  [7, 8],
                  [7, 9],
                  [7, 10],
                ]
              : sl === 3
                ? [
                    [7, 11],
                    [6, 10],
                    [8, 10],
                    [5, 9],
                    [9, 9],
                    [7, 10],
                    [7, 9],
                    [7, 8],
                    [7, 7],
                    [7, 6],
                    [7, 5],
                  ]
                : sl === 2
                  ? [
                      [11, 7],
                      [10, 6],
                      [10, 8],
                      [9, 5],
                      [9, 9],
                      [10, 7],
                      [9, 7],
                      [8, 7],
                      [7, 7],
                      [6, 7],
                      [5, 7],
                    ]
                  : [
                      [4, 7],
                      [5, 6],
                      [5, 8],
                      [6, 5],
                      [6, 9],
                      [5, 7],
                      [6, 7],
                      [7, 7],
                      [8, 7],
                      [9, 7],
                      [10, 7],
                    ];
          for (const [ax, ay] of pts) px(x + ax, y + ay, 2, 2, C.arrow);
        }
      }
    }
  // cup and tee
  const cx = Math.round(lv.cup.x * PX);
  const cy = Math.round(lv.cup.y * PX);
  px(cx - 3, cy - 2, 6, 4, C.ink);
  px(cx - 2, cy - 3, 4, 6, C.ink);
  const tx = Math.round(lv.tee.x * PX);
  const ty = Math.round(lv.tee.y * PX);
  px(tx - 5, ty - 1, 2, 2, C.white);
  px(tx + 3, ty - 1, 2, 2, C.white);
  return cv;
}

/** The moving bits of the classic course, drawn on the low-res canvas. */
export function drawClassicDynamic(
  ctx: CanvasRenderingContext2D,
  lv: Level,
  d: Dyn,
) {
  const px = (x: number, y: number, w: number, h: number, col: string) => {
    ctx.fillStyle = col;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const cx = Math.round(lv.cup.x * PX);
  const cy = Math.round(lv.cup.y * PX);
  // flag on a pole
  if (d.flagUp < 0.5) {
    px(cx, cy - 14, 1, 13, C.white);
    const f = Math.floor(d.now / 300) % 2;
    px(cx + 1, cy - 14 + f, 5, 3, C.red);
    px(cx + 1, cy - 11 + f, 3, 1, C.red);
  }
  lv.posts.forEach((p) => {
    const x = Math.round(p.x * PX);
    const y = Math.round(p.y * PX);
    px(x - 3, y - 4, 6, 8, C.post);
    px(x - 4, y - 3, 8, 6, C.post);
    px(x - 1, y - 2, 2, 2, C.white);
  });
  for (const l of lv.logs) {
    const e = logEnds(l, d.tick);
    const x0 = Math.round(Math.min(e.ax, e.bx) * PX) - 3;
    const y0 = Math.round(Math.min(e.ay, e.by) * PX) - 3;
    const w = Math.round(Math.abs(e.bx - e.ax) * PX) + 6;
    const h = Math.round(Math.abs(e.by - e.ay) * PX) + 6;
    px(x0, y0, w, h, C.log);
    if (l.vert) px(x0 + 2, y0, 2, h, C.log2);
    else px(x0, y0 + 2, w, 2, C.log2);
  }
  for (const m of lv.mills) {
    const { a } = millAngle(m, d.tick);
    for (let i = 0; i < m.arms; i++) {
      const t = a + (i * Math.PI * 2) / m.arms;
      for (let s = 0.25; s <= m.len; s += 0.11) {
        px(
          m.x * PX + dcos(t) * s * PX - 1,
          m.y * PX + dsin(t) * s * PX - 1,
          3,
          3,
          s > 0.4 ? C.sail : C.log,
        );
      }
    }
    px(m.x * PX - 3, m.y * PX - 3, 6, 6, C.red);
  }
  if (d.ball && d.ball.alpha > 0.3) {
    const x = Math.round(d.ball.x * PX);
    const y = Math.round(d.ball.y * PX);
    const s = d.ball.scale < 0.7 ? 1 : 2;
    px(x - s, y - s + 1, s * 2 + 1, s * 2 + 1, C.ink);
    px(
      x - s,
      y - s,
      s * 2,
      s * 2,
      d.ballColor === "#ffffff" ? C.white : d.ballColor,
    );
  }
}
