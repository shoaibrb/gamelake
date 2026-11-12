/* Ping Pong's look: the floor around the table, the table, the net, paddles and ball, all drawn in table units
 * (the table is 0..W × 0..H; the view shows MX/MY more on each side). Nothing here changes what the ball hits:
 * the paddles keep the engine's pill shape and size. */
import { H, PT, R, W, lineY, padY, type Ball, type Side } from "./engine";

export type Look = {
  floor: (ctx: CanvasRenderingContext2D, now: number, mx: number, my: number) => void;
  top: [string, string];
  apron: string;
  line: string;
  net: { tape: string; mesh: string; post: string };
  ball: [string, string, string];
  score: string;
  glow?: string;
  you: string;
  them: string;
};

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/* ---------- floors ---------- */

function stadiumFloor(ctx: CanvasRenderingContext2D, _now: number, mx: number, my: number) {
  const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, H * 0.85);
  g.addColorStop(0, "#1E3F66");
  g.addColorStop(0.55, "#14294A");
  g.addColorStop(1, "#0B1730");
  ctx.fillStyle = g;
  ctx.fillRect(-mx - 2, -my - 2, W + 2 * mx + 4, H + 2 * my + 4);
  // court boundary and the low barriers at both ends
  ctx.strokeStyle = "rgba(255,255,255,0.07)";
  ctx.lineWidth = 1.2;
  rr(ctx, -mx + 6, -my + 6, W + 2 * mx - 12, H + 2 * my - 12, 6);
  ctx.stroke();
  for (const y of [-my + 1, H + my - 6]) {
    const b = ctx.createLinearGradient(0, y, 0, y + 5);
    b.addColorStop(0, "#2B5A8F");
    b.addColorStop(1, "#1A3A63");
    ctx.fillStyle = b;
    ctx.fillRect(-mx, y, W + 2 * mx, 5);
  }
  // the spotlight on the table
  const sp = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, H * 0.62);
  sp.addColorStop(0, "rgba(160, 205, 255, 0.16)");
  sp.addColorStop(1, "rgba(160, 205, 255, 0)");
  ctx.fillStyle = sp;
  ctx.fillRect(-mx, -my, W + 2 * mx, H + 2 * my);
}

/** The Stadium look (chosen 13 Nov 2026): a blue pro table under a spotlight in a dark arena. */
export const STADIUM: Look = {
  floor: stadiumFloor,
  top: ["#2563B8", "#1A4C94"],
  apron: "#0E2A52",
  line: "rgba(255,255,255,0.95)",
  net: { tape: "#FFFFFF", mesh: "rgba(10, 20, 40, 0.75)", post: "#1B1F27" },
  ball: ["#FFFFFF", "#EDEFF3", "rgba(30, 40, 70, 0.3)"],
  score: "rgba(255,255,255,0.13)",
  you: "#E8343F",
  them: "#20242C",
};

/** The floor, the table with its apron and lines, and the net. */
export function drawTable(ctx: CanvasRenderingContext2D, look: Look, now: number, mx: number, my: number) {
  look.floor(ctx, now, mx, my);
  // soft shadow on the floor, then the table's thickness (apron) and its top
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = look.apron;
  rr(ctx, -3, -3, W + 6, H + 9, 5);
  ctx.fill();
  ctx.restore();
  const top = ctx.createLinearGradient(0, 0, W, H);
  top.addColorStop(0, look.top[0]);
  top.addColorStop(1, look.top[1]);
  ctx.fillStyle = top;
  rr(ctx, -3, -3, W + 6, H + 6, 4);
  ctx.fill();
  // a long soft sheen from the lights
  const sh = ctx.createLinearGradient(0, 0, W, H * 0.6);
  sh.addColorStop(0, "rgba(255,255,255,0.10)");
  sh.addColorStop(0.45, "rgba(255,255,255,0)");
  ctx.fillStyle = sh;
  ctx.fillRect(-3, -3, W + 6, H + 6);
  // the white edge lines and the centre line (lime in Midnight, with a glow)
  ctx.save();
  if (look.glow) {
    ctx.shadowColor = look.glow;
    ctx.shadowBlur = 6;
  }
  ctx.strokeStyle = look.line;
  ctx.lineWidth = 3;
  rr(ctx, 1.5, 1.5, W - 3, H - 3, 2.5);
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(W / 2, 3);
  ctx.lineTo(W / 2, H - 3);
  ctx.stroke();
  ctx.restore();
  // net: shadow on the table, the mesh, the white tape and the posts with clamps
  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.fillRect(-6, H / 2 + 2, W + 12, 5);
  ctx.fillStyle = look.net.mesh;
  ctx.fillRect(-8, H / 2 - 3, W + 16, 5);
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 0.6;
  for (let x = -8; x < W + 8; x += 3) {
    ctx.beginPath();
    ctx.moveTo(x, H / 2 - 3);
    ctx.lineTo(x + 1.5, H / 2 + 2);
    ctx.stroke();
  }
  ctx.save();
  if (look.glow) {
    ctx.shadowColor = look.glow;
    ctx.shadowBlur = 8;
  }
  ctx.fillStyle = look.net.tape;
  ctx.fillRect(-8, H / 2 - 3.4, W + 16, 1.8);
  ctx.restore();
  for (const x of [-13, W + 7]) {
    ctx.fillStyle = look.net.post;
    rr(ctx, x, H / 2 - 6, 6, 12, 1.5);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.fillRect(x + 1, H / 2 - 5, 1.4, 10);
  }
}

/** A paddle: the engine's pill, drawn as a rubber face on a wooden blade with the handle towards its player. */
export function drawPaddle(
  ctx: CanvasRenderingContext2D,
  look: Look,
  side: Side,
  x: number,
  w: number,
  squash: number,
  rubber: string,
) {
  const y = padY(side);
  const sw = w * (1 + 0.1 * squash);
  const sh = PT * (1 - 0.3 * squash);
  const out = side === 0 ? 1 : -1;
  // shadow on the table
  ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
  rr(ctx, x - sw / 2 + 3, y - sh / 2 + 4 * out + 2, sw, sh, sh / 2);
  ctx.fill();
  // handle: flared wood with a darker grip
  const hy = side === 0 ? y + sh / 2 - 1 : y - sh / 2 - 15;
  const hg = ctx.createLinearGradient(x - 5, 0, x + 5, 0);
  hg.addColorStop(0, "#9C6B3E");
  hg.addColorStop(0.5, "#D9A86C");
  hg.addColorStop(1, "#8A5A30");
  ctx.fillStyle = hg;
  rr(ctx, x - 4.5, hy, 9, 16, 3);
  ctx.fill();
  ctx.fillStyle = "rgba(60, 30, 10, 0.35)";
  ctx.fillRect(x - 4.5, side === 0 ? hy + 6 : hy + 2, 9, 1.2);
  // blade edge (wood) and the rubber
  ctx.fillStyle = "#C8955E";
  rr(ctx, x - sw / 2 - 1.2, y - sh / 2 - 1.2, sw + 2.4, sh + 2.4, (sh + 2.4) / 2);
  ctx.fill();
  ctx.save();
  if (look.glow) {
    ctx.shadowColor = rubber;
    ctx.shadowBlur = 10;
  }
  ctx.fillStyle = rubber;
  rr(ctx, x - sw / 2, y - sh / 2, sw, sh, sh / 2);
  ctx.fill();
  ctx.restore();
  // pimples hinted with dots, and a gloss line
  ctx.fillStyle = "rgba(0,0,0,0.14)";
  for (let px = x - sw / 2 + 5; px < x + sw / 2 - 4; px += 4) ctx.fillRect(px, y + 0.5, 1, 1);
  ctx.fillStyle = "rgba(255,255,255,0.38)";
  rr(ctx, x - sw / 2 + 4, y - sh / 2 + 1.3, sw - 8, 2.2, 1.1);
  ctx.fill();
}

/** The ball: it rises between the paddles (bigger, shadow further away) and leaves a short streak. */
export function drawBall(
  ctx: CanvasRenderingContext2D,
  look: Look,
  b: Ball,
  moving: boolean,
  trail: { x: number; y: number }[],
) {
  const p = Math.min(1, Math.max(0, (b.y - lineY(1)) / (lineY(0) - lineY(1))));
  const z = moving ? Math.sin(p * Math.PI * 2) ** 2 : 0;
  // streak
  if (trail.length > 1) {
    ctx.save();
    ctx.lineCap = "round";
    for (let i = 1; i < trail.length; i++) {
      const k = i / trail.length;
      ctx.strokeStyle = look.ball[1];
      ctx.globalAlpha = k * 0.35;
      ctx.lineWidth = R * 2 * (0.3 + k * 0.6);
      ctx.beginPath();
      ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
      ctx.lineTo(trail[i].x, trail[i].y);
      ctx.stroke();
    }
    ctx.restore();
  }
  // shadow
  ctx.fillStyle = `rgba(0, 0, 0, ${0.34 - z * 0.12})`;
  ctx.beginPath();
  ctx.ellipse(b.x + 2 + z * 6, b.y + 3 + z * 7, R * (0.95 - z * 0.1), R * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  const r = R * (1 + z * 0.18);
  ctx.save();
  if (look.glow) {
    ctx.shadowColor = look.glow;
    ctx.shadowBlur = 10;
  }
  const g = ctx.createRadialGradient(b.x - r * 0.35, b.y - r * 0.4, r * 0.1, b.x, b.y, r);
  g.addColorStop(0, look.ball[0]);
  g.addColorStop(1, look.ball[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = look.ball[2];
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
  ctx.stroke();
}
