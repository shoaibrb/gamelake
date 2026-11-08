/**
 * Brick Breaker's "Sunset Arcade" look (Nov 2026): a retro sunset over a neon grid floor, glossy chrome
 * bricks, a chrome paddle with a neon stripe and a glowing ball. Everything is drawn in world units
 * (W × H, see ./engine); bricks are cached as sprites by the component.
 */
import { BH, BW, H, PADDLE_H, PADDLE_Y, SHIELD_Y, W, WATER_Y, BAD, type Brick, type Power, type State } from "./engine";

/** Colour bricks: [shine, light, mid, dark] for a–f (pink, yellow, lime, cyan, violet, orange). */
export const COLS: [string, string, string, string][] = [
  ["#FFE3F0", "#FFB0D6", "#FF4FA3", "#8A0E52"],
  ["#FFF6D0", "#FFE38A", "#FFB020", "#8A5200"],
  ["#F0FFD0", "#D8FF8A", "#9BE22A", "#3A6A06"],
  ["#E0FCFF", "#9DF7FF", "#22D3EE", "#0A5A6A"],
  ["#EFE3FF", "#D4B3FF", "#9B6BFF", "#3A1580"],
  ["#FFE6D6", "#FFB38A", "#FF7A3D", "#8A2A06"],
];
export const HORIZON = 232;
const SUN = { x: W / 2, y: 206, r: 60 };

export const POWER_COL: Record<Power, string> = {
  wide: "#FFB020",
  multi: "#9B6BFF",
  slow: "#22D3EE",
  sticky: "#9BE22A",
  laser: "#FF5A6A",
  fire: "#FF7A3D",
  shield: "#7CF2E0",
  magnet: "#FF4FA3",
  shrink: "#6A1030",
  fast: "#6A1030",
};

export function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** The sky, sun and floor, drawn once per size. */
export function makeBackground(pw: number, ph: number, scale: number): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const c = cv.getContext("2d")!;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  const sky = c.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, "#160A33");
  sky.addColorStop(0.42, "#2E1052");
  sky.addColorStop(0.78, "#6A1D6E");
  sky.addColorStop(1, "#B23A7C");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, HORIZON + 1);
  // a few stars up top
  for (let i = 0; i < 34; i++) {
    const x = (i * 71.3) % W;
    const y = 6 + ((i * 37.7) % 120);
    c.fillStyle = `rgba(255,232,246,${0.18 + (i % 4) * 0.08})`;
    c.beginPath();
    c.arc(x, y, 0.35 + (i % 3) * 0.2, 0, 7);
    c.fill();
  }
  // the sun: a glow, a warm disc and the classic stripes cut across its lower half
  const glow = c.createRadialGradient(SUN.x, SUN.y, SUN.r * 0.6, SUN.x, SUN.y, SUN.r * 1.9);
  glow.addColorStop(0, "rgba(255,120,170,0.35)");
  glow.addColorStop(1, "rgba(255,120,170,0)");
  c.fillStyle = glow;
  c.fillRect(0, SUN.y - SUN.r * 2, W, SUN.r * 4);
  // the sun goes on its own little canvas so the stripes cut only the sun, not the sky behind it
  const sc = document.createElement("canvas");
  sc.width = Math.ceil(SUN.r * 2 * scale);
  sc.height = Math.ceil(SUN.r * 2 * scale);
  const s2 = sc.getContext("2d")!;
  s2.setTransform(scale, 0, 0, scale, 0, 0);
  const sun = s2.createLinearGradient(0, 0, 0, SUN.r * 1.5);
  sun.addColorStop(0, "#FFE27A");
  sun.addColorStop(0.55, "#FF9A5A");
  sun.addColorStop(1, "#FF4F8F");
  s2.fillStyle = sun;
  s2.beginPath();
  s2.arc(SUN.r, SUN.r, SUN.r, 0, 7);
  s2.fill();
  s2.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 6; i++) s2.fillRect(0, SUN.r + 2 + i * 5, SUN.r * 2, 0.8 + i * 0.55);
  c.save();
  c.beginPath();
  c.rect(0, 0, W, HORIZON);
  c.clip();
  c.drawImage(sc, SUN.x - SUN.r, SUN.y - SUN.r, SUN.r * 2, SUN.r * 2);
  c.restore();
  // the floor
  const floor = c.createLinearGradient(0, HORIZON, 0, H);
  floor.addColorStop(0, "#2A0C40");
  floor.addColorStop(1, "#12051F");
  c.fillStyle = floor;
  c.fillRect(0, HORIZON, W, H - HORIZON);
  // perspective lines to the vanishing point
  c.strokeStyle = "rgba(255,90,200,0.4)";
  c.lineWidth = 0.6;
  for (let i = -10; i <= 10; i++) {
    c.beginPath();
    c.moveTo(W / 2, HORIZON);
    c.lineTo(W / 2 + i * 34, H);
    c.stroke();
  }
  // the horizon line, glowing
  const hz = c.createLinearGradient(0, HORIZON - 3, 0, HORIZON + 3);
  hz.addColorStop(0, "rgba(255,138,216,0)");
  hz.addColorStop(0.5, "rgba(255,138,216,0.9)");
  hz.addColorStop(1, "rgba(255,138,216,0)");
  c.fillStyle = hz;
  c.fillRect(0, HORIZON - 3, W, 6);
  // a soft shade over the brick area so the bricks and ball read clearly
  const shade = c.createLinearGradient(0, 0, 0, 170);
  shade.addColorStop(0, "rgba(10,4,24,0.45)");
  shade.addColorStop(1, "rgba(10,4,24,0)");
  c.fillStyle = shade;
  c.fillRect(0, 0, W, 170);
  // side walls: thin neon rails
  for (const x of [0.6, W - 0.6]) {
    c.strokeStyle = "rgba(255,90,200,0.55)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, H);
    c.stroke();
  }
  c.strokeStyle = "rgba(255,90,200,0.55)";
  c.beginPath();
  c.moveTo(0, 0.6);
  c.lineTo(W, 0.6);
  c.stroke();
  return cv;
}

/** The grid's moving lines (they roll towards you). */
export function drawGrid(c: CanvasRenderingContext2D, now: number, reduced: boolean) {
  const t = reduced ? 0 : (now / 1600) % 1;
  c.save();
  c.strokeStyle = "rgba(255,90,200,0.5)";
  for (let i = 0; i < 9; i++) {
    const k = (i + t) / 9;
    const y = HORIZON + k * k * (H - HORIZON);
    c.lineWidth = 0.4 + k * 0.9;
    c.globalAlpha = 0.25 + k * 0.6;
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(W, y);
    c.stroke();
  }
  c.restore();
  // the edge: past here a ball is lost
  c.save();
  c.strokeStyle = "rgba(255,79,163,0.35)";
  c.setLineDash([3, 3]);
  c.lineWidth = 0.7;
  c.beginPath();
  c.moveTo(0, WATER_Y + 1);
  c.lineTo(W, WATER_Y + 1);
  c.stroke();
  c.restore();
}

/** Colours of a brick for shards and effects. */
export function brickColors(kind: Brick["kind"], color: number): string[] {
  if (kind === "stone") return ["#F4F6FF", "#C9CEE6", "#8A90B0"];
  if (kind === "ice") return ["#FFFFFF", "#BFF6FF", "#7FDDF5"];
  if (kind === "gold") return ["#FFF6C8", "#FFD24A", "#E59A10"];
  if (kind === "tnt") return ["#FFE0A0", "#FF5A4A", "#C2342E"];
  if (kind === "cage") return ["#E8ECF5", "#9AA4BC", "#1FB8AE"];
  if (kind === "rock") return ["#5A3A8A", "#3A2060"];
  if (kind === "boss") return ["#E4D2FF", "#9B6BFF", "#FF4FA3"];
  return COLS[color % COLS.length];
}

function chrome(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, col: string[], r = 1.6) {
  const [shine, light, mid, dark] = col;
  c.fillStyle = dark;
  rr(c, x, y + 0.9, w, h - 0.9, r);
  c.fill();
  const g = c.createLinearGradient(0, y, 0, y + h - 0.9);
  g.addColorStop(0, shine);
  g.addColorStop(0.28, light);
  g.addColorStop(0.7, mid);
  g.addColorStop(1, dark);
  c.fillStyle = g;
  rr(c, x, y, w, h - 0.9, r);
  c.fill();
  c.strokeStyle = "rgba(255,255,255,0.55)";
  c.lineWidth = 0.45;
  rr(c, x + 0.35, y + 0.35, w - 0.7, h - 1.6, r * 0.8);
  c.stroke();
  c.fillStyle = "rgba(255,255,255,0.7)";
  rr(c, x + 1.6, y + 1.1, w * 0.42, 0.9, 0.45);
  c.fill();
}

function crack(c: CanvasRenderingContext2D, x: number, y: number, n: number, col: string) {
  c.strokeStyle = col;
  c.lineWidth = 0.55;
  c.beginPath();
  if (n >= 1) {
    c.moveTo(x + 7, y + 0.8);
    c.lineTo(x + 9, y + 4);
    c.lineTo(x + 8, y + 6.4);
    c.lineTo(x + 11, y + 8.8);
    c.moveTo(x + 9, y + 4);
    c.lineTo(x + 12.5, y + 3);
  }
  if (n >= 2) {
    c.moveTo(x + 2, y + 2);
    c.lineTo(x + 5, y + 5);
    c.lineTo(x + 4, y + 8.4);
    c.moveTo(x + 5, y + 5);
    c.lineTo(x + 15, y + 6);
    c.lineTo(x + 18, y + 2.4);
  }
  c.stroke();
}

/** A little turtle (cages and the freed turtles), centred at x, y, s = size. */
export function turtle(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  c.fillStyle = "#9BE22A";
  for (const [dx, dy] of [
    [-0.55, -0.35],
    [0.55, -0.35],
    [-0.55, 0.4],
    [0.55, 0.4],
  ]) {
    c.beginPath();
    c.ellipse(x + dx * s, y + dy * s, s * 0.22, s * 0.16, 0, 0, 7);
    c.fill();
  }
  c.beginPath();
  c.arc(x, y - s * 0.62, s * 0.24, 0, 7);
  c.fill();
  c.fillStyle = "#1FB8AE";
  c.beginPath();
  c.ellipse(x, y, s * 0.5, s * 0.42, 0, 0, 7);
  c.fill();
  c.strokeStyle = "rgba(10,60,60,0.5)";
  c.lineWidth = s * 0.07;
  c.beginPath();
  c.ellipse(x, y, s * 0.26, s * 0.22, 0, 0, 7);
  c.stroke();
  c.fillStyle = "#14213a";
  c.beginPath();
  c.arc(x - s * 0.09, y - s * 0.68, s * 0.05, 0, 7);
  c.arc(x + s * 0.09, y - s * 0.68, s * 0.05, 0, 7);
  c.fill();
}

/** Paint one brick into a sprite (0, 0 … b.w, b.h). The boss is drawn live (drawBoss). */
export function paintBrick(c: CanvasRenderingContext2D, b: Brick, logo?: HTMLImageElement | null, drawLogo?: (c: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, r: number) => void) {
  const x = 0.4;
  const y = 0.4;
  const w = BW - 0.8;
  const h = BH - 0.8;
  switch (b.kind) {
    case "rock": {
      c.fillStyle = "#1E0F38";
      rr(c, x, y, w, h, 1.4);
      c.fill();
      c.strokeStyle = "rgba(255,90,200,0.75)";
      c.lineWidth = 0.6;
      rr(c, x + 0.5, y + 0.5, w - 1, h - 1, 1.1);
      c.stroke();
      c.strokeStyle = "rgba(255,90,200,0.3)";
      c.beginPath();
      c.moveTo(x + 3, y + h - 2.5);
      c.lineTo(x + w - 3, y + 2.5);
      c.stroke();
      return;
    }
    case "stone": {
      chrome(c, x, y, w, h, ["#FFFFFF", "#E8ECF8", "#B8BCD0", "#5E6280"]);
      c.fillStyle = "#5E6280";
      for (const px of [x + 2.2, x + w - 2.2]) {
        c.beginPath();
        c.arc(px, y + h / 2, 0.7, 0, 7);
        c.fill();
      }
      if (b.hp < b.max) crack(c, x, y, b.max - b.hp, "#3A3E5A");
      return;
    }
    case "ice": {
      // a cut crystal: translucent cyan with facets
      c.fillStyle = "rgba(60,170,210,0.9)";
      rr(c, x, y + 0.8, w, h - 0.8, 1.2);
      c.fill();
      const g = c.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, "rgba(240,255,255,0.98)");
      g.addColorStop(0.5, "rgba(150,235,255,0.92)");
      g.addColorStop(1, "rgba(90,200,240,0.95)");
      c.fillStyle = g;
      rr(c, x, y, w, h - 0.8, 1.2);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.75)";
      c.beginPath();
      c.moveTo(x + 2, y + 0.6);
      c.lineTo(x + 6, y + 0.6);
      c.lineTo(x + 4, y + h * 0.55);
      c.closePath();
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.35)";
      c.beginPath();
      c.moveTo(x + w * 0.55, y + 0.6);
      c.lineTo(x + w - 2, y + 0.6);
      c.lineTo(x + w * 0.7, y + h - 1.2);
      c.closePath();
      c.fill();
      if (b.hp < b.max) crack(c, x, y, b.max - b.hp, "rgba(20,90,130,0.85)");
      return;
    }
    case "gold": {
      chrome(c, x, y, w, h, ["#FFFBE0", "#FFE38A", "#FFC52E", "#8A5A00"]);
      if (logo && drawLogo) drawLogo(c, logo, BW / 2, BH / 2, 3.4);
      else {
        c.fillStyle = "#FFF8DD";
        c.strokeStyle = "#B87400";
        c.lineWidth = 0.7;
        c.beginPath();
        c.arc(BW / 2, BH / 2 - 0.3, 2.9, 0, 7);
        c.fill();
        c.stroke();
        c.fillStyle = "#D99100";
        c.fillRect(BW / 2 - 0.4, BH / 2 - 1.9, 0.8, 3.2);
      }
      return;
    }
    case "tnt": {
      chrome(c, x, y, w, h, ["#FFD0C0", "#FF7A6A", "#E0322A", "#6E0E0A"]);
      c.fillStyle = "#3A0A08";
      c.font = "900 5.6px system-ui, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("TNT", BW / 2, BH / 2 + 0.1);
      c.fillStyle = "#FFF2E0";
      c.fillText("TNT", BW / 2, BH / 2 - 0.4);
      return;
    }
    case "cage": {
      c.fillStyle = "rgba(30,40,80,0.85)";
      rr(c, x, y, w, h, 1.4);
      c.fill();
      turtle(c, BW / 2, BH / 2 + 0.6, 6.2);
      c.strokeStyle = b.hp < b.max ? "rgba(200,206,220,0.55)" : "#D8DCE8";
      c.lineWidth = 0.9;
      c.beginPath();
      for (let k = 0; k < 5; k++) {
        const bx = x + 1.6 + k * ((w - 3.2) / 4);
        c.moveTo(bx, y + 0.4);
        c.lineTo(bx, y + h - 0.4);
      }
      c.stroke();
      c.strokeStyle = "#AEB4C8";
      c.lineWidth = 1;
      rr(c, x + 0.3, y + 0.3, w - 0.6, h - 0.6, 1.2);
      c.stroke();
      if (b.hp < b.max) crack(c, x, y, 1, "rgba(255,255,255,0.7)");
      return;
    }
    default: {
      chrome(c, x, y, w, h, COLS[b.color % COLS.length]);
    }
  }
}

/** Live bits drawn over a brick's sprite: the TNT fuse spark, a mover's arrows, the hit flash. */
export function drawBrickExtras(c: CanvasRenderingContext2D, b: Brick, now: number) {
  if (b.kind === "tnt") {
    const fl = 0.6 + 0.4 * Math.sin(now / 70 + b.i);
    c.fillStyle = `rgba(255,220,120,${fl.toFixed(2)})`;
    c.beginPath();
    c.arc(b.x + BW - 2.4, b.y + 0.6, 0.9 + fl * 0.6, 0, 7);
    c.fill();
  }
  if (b.move && b.kind !== "boss") {
    const dir = Math.sign(b.move.v) || 1;
    const p = (now / 260) % 1;
    c.fillStyle = `rgba(255,255,255,${(0.75 - p * 0.5).toFixed(2)})`;
    const ex = dir > 0 ? b.x + b.w + 1 + p * 2 : b.x - 1 - p * 2;
    c.beginPath();
    c.moveTo(ex + dir * 1.8, b.y + b.h / 2);
    c.lineTo(ex, b.y + b.h / 2 - 1.8);
    c.lineTo(ex, b.y + b.h / 2 + 1.8);
    c.closePath();
    c.fill();
  }
  if (b.hit < 0.12) {
    c.save();
    c.globalAlpha = 0.65 * (1 - b.hit / 0.12);
    c.fillStyle = "#fff";
    rr(c, b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1.4, 1.4);
    c.fill();
    c.restore();
  }
}

/** The boss: a big chrome brick creature with eyes that follow the ball, getting angrier as it weakens. */
export function drawBoss(c: CanvasRenderingContext2D, b: Brick, look: { x: number; y: number } | null, now: number) {
  const x = b.x + 0.5;
  const y = b.y + 0.5;
  const w = b.w - 1;
  const h = b.h - 1;
  const hurt = 1 - b.hp / b.max;
  const bob = Math.sin(now / 300) * 0.6;
  c.save();
  c.translate(0, bob);
  // glow
  c.fillStyle = `rgba(155,107,255,${(0.25 + hurt * 0.2).toFixed(2)})`;
  rr(c, x - 2, y - 2, w + 4, h + 4, 5);
  c.fill();
  chrome(c, x, y, w, h, hurt > 0.6 ? ["#FFE0EC", "#FF9AC4", "#E0408A", "#5A0A30"] : ["#F4ECFF", "#D4B3FF", "#9B6BFF", "#3A1580"], 3);
  // horns
  c.fillStyle = "#FFB020";
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(x + w / 2 + s * w * 0.3, y + 0.5);
    c.lineTo(x + w / 2 + s * w * 0.42, y - 4);
    c.lineTo(x + w / 2 + s * w * 0.2, y + 0.5);
    c.closePath();
    c.fill();
  }
  // eyes following the ball
  const ey = y + h * 0.42;
  for (const s of [-1, 1]) {
    const ex = x + w / 2 + s * w * 0.2;
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(ex, ey, 4.4, 4, 0, 0, 7);
    c.fill();
    let px = 0;
    let py = 0;
    if (look) {
      const dx = look.x - ex;
      const dy = look.y - ey;
      const d = Math.hypot(dx, dy) || 1;
      px = (dx / d) * 1.8;
      py = (dy / d) * 1.6;
    }
    c.fillStyle = "#1A0A30";
    c.beginPath();
    c.arc(ex + px, ey + py, 1.9, 0, 7);
    c.fill();
    // brows: flat, then angry
    c.strokeStyle = "#1A0A30";
    c.lineWidth = 1.3;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(ex - s * 4, ey - 5 - hurt * 0.5);
    c.lineTo(ex + s * 3.5, ey - 5 + hurt * 2.4);
    c.stroke();
  }
  // mouth: a grin, then gritted teeth
  c.fillStyle = "#1A0A30";
  rr(c, x + w / 2 - 6, y + h * 0.7, 12, 3.2, 1.4);
  c.fill();
  c.fillStyle = "#fff";
  for (let k = 0; k < 4; k++) c.fillRect(x + w / 2 - 5 + k * 3, y + h * 0.7 + 0.3, 1.6, hurt > 0.4 ? 2.6 : 1.3);
  if (b.hit < 0.15) {
    c.globalAlpha = 0.6 * (1 - b.hit / 0.15);
    c.fillStyle = "#fff";
    rr(c, x, y, w, h, 3);
    c.fill();
    c.globalAlpha = 1;
  }
  c.restore();
  // health bar above it
  const bw = b.w - 4;
  c.fillStyle = "rgba(10,4,24,0.7)";
  rr(c, b.x + 2, b.y - 5.5, bw, 2.6, 1.3);
  c.fill();
  c.fillStyle = hurt > 0.6 ? "#FF4FA3" : "#C8F53B";
  rr(c, b.x + 2, b.y - 5.5, Math.max(1.3, bw * (b.hp / b.max)), 2.6, 1.3);
  c.fill();
}

/** The paddle: chrome capsule, neon stripe, orange end caps; sticky goo and laser blasters when on. */
export function drawPaddle(c: CanvasRenderingContext2D, st: State, now: number, squash: number) {
  const p = st.paddle;
  const w = p.w * (1 + squash * 0.06);
  const h = PADDLE_H * (1 - squash * 0.22);
  const x = p.x - w / 2;
  const y = PADDLE_Y + (PADDLE_H - h) / 2;
  const bad = st.fx.shrink > 0;
  const g = c.createRadialGradient(p.x, y + h / 2, 2, p.x, y + h / 2, w * 0.7);
  g.addColorStop(0, bad ? "rgba(255,80,80,0.35)" : "rgba(255,90,200,0.35)");
  g.addColorStop(1, "rgba(255,90,200,0)");
  c.fillStyle = g;
  c.fillRect(x - 10, y - 10, w + 20, h + 20);
  c.fillStyle = "#5A5E80";
  rr(c, x, y + 1, w, h, h / 2);
  c.fill();
  const body = c.createLinearGradient(0, y, 0, y + h);
  body.addColorStop(0, "#FFFFFF");
  body.addColorStop(0.35, "#E8ECF8");
  body.addColorStop(0.7, "#A9AECB");
  body.addColorStop(1, "#6A6E90");
  c.fillStyle = body;
  rr(c, x, y, w, h, h / 2);
  c.fill();
  c.fillStyle = bad ? "#FF5A6A" : "#FF4FA3";
  rr(c, x + w * 0.16, y + h * 0.26, w * 0.68, h * 0.24, h * 0.12);
  c.fill();
  c.fillStyle = "rgba(255,255,255,0.85)";
  rr(c, x + w * 0.2, y + h * 0.28, w * 0.24, h * 0.08, h * 0.04);
  c.fill();
  // end caps
  c.fillStyle = "#FF7A3D";
  rr(c, x - 1.2, y - 0.8, 3.4, h + 1.6, 1.4);
  c.fill();
  rr(c, x + w - 2.2, y - 0.8, 3.4, h + 1.6, 1.4);
  c.fill();
  c.fillStyle = "#FFB38A";
  c.fillRect(x - 0.6, y, 0.9, h - 1);
  c.fillRect(x + w - 1.6, y, 0.9, h - 1);
  if (st.fx.sticky > 0) {
    c.fillStyle = "rgba(155,226,42,0.92)";
    rr(c, x + 2, y - 1, w - 4, 1.9, 0.9);
    c.fill();
    for (let k = 0; k < 4; k++) {
      const dx = x + 6 + ((w - 12) * k) / 3;
      const dl = 1.4 + Math.abs(Math.sin(now / 300 + k)) * 1.8;
      c.beginPath();
      c.ellipse(dx, y + 0.6 + dl / 2, 0.8, dl / 2, 0, 0, 7);
      c.fill();
    }
  }
  if (st.fx.laser > 0) {
    for (const s of [-1, 1]) {
      const bx = p.x + s * p.w * 0.32;
      c.fillStyle = "#3A3E5A";
      rr(c, bx - 1.4, y - 3, 2.8, 3.6, 0.8);
      c.fill();
      c.fillStyle = `rgba(255,90,106,${(0.6 + 0.4 * Math.sin(now / 80)).toFixed(2)})`;
      c.beginPath();
      c.arc(bx, y - 3, 1.1, 0, 7);
      c.fill();
    }
  }
  if (st.fx.magnet > 0) {
    c.strokeStyle = `rgba(255,79,163,${(0.35 + 0.25 * Math.sin(now / 120)).toFixed(2)})`;
    c.lineWidth = 0.8;
    for (let k = 1; k <= 2; k++) {
      c.beginPath();
      c.ellipse(p.x, y, w * 0.3 + k * 4, 3 + k * 2.4, 0, Math.PI, 0);
      c.stroke();
    }
  }
}

/** The shield line under the paddle. */
export function drawShield(c: CanvasRenderingContext2D, now: number, left: number) {
  const a = left < 3 ? 0.4 + 0.4 * Math.abs(Math.sin(now / 90)) : 0.85;
  c.save();
  c.globalAlpha = a;
  c.strokeStyle = "rgba(124,242,224,0.35)";
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(2, SHIELD_Y + 0.5);
  c.lineTo(W - 2, SHIELD_Y + 0.5);
  c.stroke();
  c.strokeStyle = "#7CF2E0";
  c.lineWidth = 1;
  c.stroke();
  c.restore();
}

/** A ball (or a fireball). */
export function drawBall(c: CanvasRenderingContext2D, x: number, y: number, r: number, fire: boolean, now: number) {
  const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  g.addColorStop(0, fire ? "rgba(255,140,60,0.55)" : "rgba(255,211,106,0.5)");
  g.addColorStop(1, "rgba(255,211,106,0)");
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r * 3.2, 0, 7);
  c.fill();
  const b = c.createRadialGradient(x - r * 0.35, y - r * 0.4, 0.2, x, y, r);
  b.addColorStop(0, "#FFFFFF");
  b.addColorStop(0.6, fire ? "#FFD08A" : "#FFF6D6");
  b.addColorStop(1, fire ? "#FF6A2A" : "#FFD36A");
  c.fillStyle = b;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  if (fire) {
    c.fillStyle = `rgba(255,${(180 + 60 * Math.sin(now / 50)) | 0},80,0.8)`;
    c.beginPath();
    c.arc(x + Math.sin(now / 40) * 0.6, y - r * 0.9, r * 0.45, 0, 7);
    c.fill();
  }
}

/** The comet tail behind a ball: a tapered streak along its recent path. */
export function drawTrail(c: CanvasRenderingContext2D, pts: { x: number; y: number }[], r: number, fire: boolean) {
  if (pts.length < 2) return;
  for (let i = 1; i < pts.length; i++) {
    const k = i / pts.length;
    c.strokeStyle = fire ? `rgba(255,${(110 + k * 110) | 0},60,${(k * 0.55).toFixed(3)})` : `rgba(255,${(150 + k * 80) | 0},${(140 - k * 30) | 0},${(k * 0.45).toFixed(3)})`;
    c.lineWidth = r * 2 * k;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(pts[i - 1].x, pts[i - 1].y);
    c.lineTo(pts[i].x, pts[i].y);
    c.stroke();
  }
}

/** A falling capsule (s scales it, for the active-power chips). Bad ones are dark red with a warning edge. */
export function drawCapsule(c: CanvasRenderingContext2D, k: Power, x: number, y: number, now: number, s = 1) {
  const bad = BAD.includes(k);
  const w = 13 * s;
  const h = 6.4 * s;
  const col = POWER_COL[k];
  c.save();
  c.translate(x, y);
  if (s === 1) {
    const g = c.createRadialGradient(0, 0, 1, 0, 0, 12);
    g.addColorStop(0, bad ? "rgba(255,60,80,0.4)" : `${col}66`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g;
    c.fillRect(-14, -12, 28, 24);
  }
  c.fillStyle = bad ? "#3A0612" : "#1A0A30";
  rr(c, -w / 2, -h / 2 + 0.8 * s, w, h, h / 2);
  c.fill();
  const body = c.createLinearGradient(0, -h / 2, 0, h / 2);
  body.addColorStop(0, bad ? "#FF8A9A" : "#FFFFFF");
  body.addColorStop(0.3, bad ? "#C2283E" : col);
  body.addColorStop(1, bad ? "#5A0A18" : col);
  c.fillStyle = body;
  rr(c, -w / 2, -h / 2, w, h, h / 2);
  c.fill();
  if (bad) {
    c.strokeStyle = `rgba(255,220,90,${(0.6 + 0.4 * Math.sin(now / 90)).toFixed(2)})`;
    c.lineWidth = 0.7 * s;
    rr(c, -w / 2, -h / 2, w, h, h / 2);
    c.stroke();
  }
  c.fillStyle = "#fff";
  c.strokeStyle = "#fff";
  c.lineWidth = 0.75 * s;
  c.lineCap = "round";
  c.lineJoin = "round";
  icon(c, k, s);
  c.restore();
}

function icon(c: CanvasRenderingContext2D, k: Power, u: number) {
  c.beginPath();
  switch (k) {
    case "wide":
      c.moveTo(-3.6 * u, 0);
      c.lineTo(3.6 * u, 0);
      c.moveTo(-2.2 * u, -1.4 * u);
      c.lineTo(-3.6 * u, 0);
      c.lineTo(-2.2 * u, 1.4 * u);
      c.moveTo(2.2 * u, -1.4 * u);
      c.lineTo(3.6 * u, 0);
      c.lineTo(2.2 * u, 1.4 * u);
      c.stroke();
      return;
    case "shrink":
      c.moveTo(-3.8 * u, 0);
      c.lineTo(-1 * u, 0);
      c.moveTo(-2.4 * u, -1.4 * u);
      c.lineTo(-1 * u, 0);
      c.lineTo(-2.4 * u, 1.4 * u);
      c.moveTo(3.8 * u, 0);
      c.lineTo(1 * u, 0);
      c.moveTo(2.4 * u, -1.4 * u);
      c.lineTo(1 * u, 0);
      c.lineTo(2.4 * u, 1.4 * u);
      c.stroke();
      return;
    case "multi":
      for (const px of [-2.4, 0, 2.4]) {
        c.moveTo(px * u + 1.05 * u, 0);
        c.arc(px * u, 0, 1.05 * u, 0, 7);
      }
      c.fill();
      return;
    case "slow":
      for (let a = 0; a < 9; a += 0.4) {
        const r = 0.26 * a * u;
        if (a === 0) c.moveTo(0, 0);
        else c.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.85);
      }
      c.stroke();
      return;
    case "fast":
      for (const ox of [-1.6, 1]) {
        c.moveTo((ox - 0.6) * u, -1.8 * u);
        c.lineTo((ox + 1.2) * u, 0);
        c.lineTo((ox - 0.6) * u, 1.8 * u);
      }
      c.stroke();
      return;
    case "sticky":
      c.moveTo(-2.6 * u, -1.8 * u);
      c.lineTo(-2.6 * u, 0.4 * u);
      c.quadraticCurveTo(-2.6 * u, 2 * u, 0, 2 * u);
      c.quadraticCurveTo(2.6 * u, 2 * u, 2.6 * u, 0.4 * u);
      c.lineTo(2.6 * u, -1.8 * u);
      c.stroke();
      return;
    case "laser":
      c.moveTo(-1.6 * u, 2 * u);
      c.lineTo(-1.6 * u, -2 * u);
      c.moveTo(1.6 * u, 2 * u);
      c.lineTo(1.6 * u, -2 * u);
      c.stroke();
      return;
    case "fire":
      c.moveTo(0, -2.4 * u);
      c.quadraticCurveTo(2.4 * u, 0, 1.4 * u, 1.6 * u);
      c.quadraticCurveTo(0, 2.6 * u, -1.4 * u, 1.6 * u);
      c.quadraticCurveTo(-2.2 * u, 0.2 * u, 0, -2.4 * u);
      c.fill();
      return;
    case "shield":
      c.moveTo(0, -2.2 * u);
      c.lineTo(2 * u, -1.4 * u);
      c.lineTo(1.6 * u, 1 * u);
      c.lineTo(0, 2.2 * u);
      c.lineTo(-1.6 * u, 1 * u);
      c.lineTo(-2 * u, -1.4 * u);
      c.closePath();
      c.fill();
      return;
    case "magnet":
      c.moveTo(-2 * u, -2 * u);
      c.lineTo(-2 * u, 0.4 * u);
      c.arc(0, 0.4 * u, 2 * u, Math.PI, 0, true);
      c.lineTo(2 * u, -2 * u);
      c.lineWidth = 1.2 * u;
      c.stroke();
      return;
  }
}

/* ---------------- effects ---------------- */

export type Fx =
  | { k: "shard"; x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; rot: number; vr: number }
  | { k: "spark"; x: number; y: number; vx: number; vy: number; life: number; max: number; color: string }
  | { k: "ring"; x: number; y: number; life: number; max: number; r: number; color: string; width: number }
  | { k: "flash"; x: number; y: number; life: number; max: number; r: number; color: string }
  | { k: "text"; x: number; y: number; life: number; max: number; text: string; color: string; size: number }
  | { k: "turtle"; x: number; y: number; life: number; max: number; dir: number }
  | { k: "coin"; x: number; y: number; life: number; max: number };

/** A brick breaking: chunks of its colour, sparks and a small ring. */
export function breakFx(fx: Fx[], x: number, y: number, cols: string[], few: boolean, big = false) {
  const n = few ? 4 : big ? 14 : 9;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 30 + Math.random() * (big ? 110 : 70);
    fx.push({ k: "shard", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, life: 0, max: 0.5 + Math.random() * 0.4, size: 1.6 + Math.random() * 2.4, color: cols[i % cols.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12 });
  }
  if (!few)
    for (let i = 0; i < 5; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 40 + Math.random() * 60;
      fx.push({ k: "spark", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 0.3 + Math.random() * 0.2, color: i % 2 ? "#FFF6D6" : "#FFD36A" });
    }
  fx.push({ k: "ring", x, y, life: 0, max: 0.3, r: big ? 18 : 10, color: "#FFF6D6", width: 1 });
}
/** TNT: a big flash and two rings. */
export function boomFx(fx: Fx[], x: number, y: number, few: boolean) {
  fx.push({ k: "flash", x, y, life: 0, max: 0.35, r: 34, color: "#FFE38A" });
  fx.push({ k: "ring", x, y, life: 0, max: 0.45, r: 38, color: "#FF7A3D", width: 2.2 });
  if (!few) fx.push({ k: "ring", x, y, life: 0, max: 0.6, r: 52, color: "#FF4FA3", width: 1.2 });
  breakFx(fx, x, y, ["#FFE0A0", "#FF7A3D", "#FF4FA3", "#FFF6D6"], few, true);
}

export function stepAndDrawFx(c: CanvasRenderingContext2D, fx: Fx[], dt: number): Fx[] {
  const keep: Fx[] = [];
  for (const f of fx) {
    f.life += dt;
    if (f.life >= f.max) continue;
    keep.push(f);
    const t = f.life / f.max;
    c.save();
    switch (f.k) {
      case "shard":
        f.vy += 260 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rot += f.vr * dt;
        c.globalAlpha = 1 - t;
        c.translate(f.x, f.y);
        c.rotate(f.rot);
        c.fillStyle = f.color;
        c.fillRect(-f.size / 2, -f.size / 3, f.size, (f.size * 2) / 3);
        break;
      case "spark":
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vx *= 0.92;
        f.vy *= 0.92;
        c.globalAlpha = 1 - t;
        c.fillStyle = f.color;
        c.beginPath();
        c.arc(f.x, f.y, 0.9, 0, 7);
        c.fill();
        break;
      case "ring":
        c.globalAlpha = (1 - t) * 0.9;
        c.strokeStyle = f.color;
        c.lineWidth = f.width * (1 - t * 0.5);
        c.beginPath();
        c.arc(f.x, f.y, f.r * (0.3 + t * 0.7), 0, 7);
        c.stroke();
        break;
      case "flash": {
        const g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255,255,240,${(0.9 * (1 - t)).toFixed(3)})`);
        g.addColorStop(0.4, `rgba(255,200,110,${(0.6 * (1 - t)).toFixed(3)})`);
        g.addColorStop(1, "rgba(255,120,80,0)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(f.x, f.y, f.r, 0, 7);
        c.fill();
        break;
      }
      case "text": {
        c.globalAlpha = Math.min(1, (1 - t) * 1.8);
        c.textAlign = "center";
        c.textBaseline = "middle";
        const sc = f.size > 10 ? 1 + Math.max(0, 0.25 - f.life) * 1.6 : 1;
        c.translate(f.x, f.y - t * (f.size > 10 ? 10 : 18));
        c.scale(sc, sc);
        c.font = `900 ${f.size}px var(--font-display, system-ui)`;
        c.lineWidth = f.size > 10 ? 3.4 : 2.2;
        c.strokeStyle = "rgba(20,6,40,0.8)";
        c.strokeText(f.text, 0, 0);
        c.fillStyle = f.color;
        c.fillText(f.text, 0, 0);
        break;
      }
      case "turtle": {
        // a freed turtle swims off to the side, with a little heart
        f.x += f.dir * 34 * dt;
        f.y -= 16 * dt;
        c.globalAlpha = Math.min(1, (1 - t) * 2);
        c.translate(f.x, f.y);
        c.rotate((f.dir * Math.PI) / 2.4 + Math.sin(f.life * 12) * 0.15);
        turtle(c, 0, 0, 7);
        c.rotate(-((f.dir * Math.PI) / 2.4));
        c.fillStyle = "#FF6B8A";
        c.font = "900 6px system-ui";
        c.fillText("♥", -2, -9 - t * 6);
        break;
      }
      case "coin": {
        // a coin spins up and fades
        f.y -= 30 * dt;
        c.globalAlpha = 1 - t;
        c.translate(f.x, f.y);
        c.scale(Math.cos(f.life * 14), 1);
        c.fillStyle = "#FFD24A";
        c.strokeStyle = "#B87400";
        c.lineWidth = 0.7;
        c.beginPath();
        c.arc(0, 0, 3.4, 0, 7);
        c.fill();
        c.stroke();
        break;
      }
    }
    c.restore();
  }
  return keep;
}

