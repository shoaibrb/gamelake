/**
 * Brick Breaker's "Corner Café" look (Shoaib picked B of the canvas "Brick Breaker: own frame", 22 Nov 2026: pleasant for
 * every age, easy on the eyes): a warm café counter, rounded pastel tiles like iced cookies with a small shape on each colour
 * (so colour-blind players can tell them apart), tough tiles show the hits they have left, kittens napping in baskets to free.
 * Everything is drawn in world units (W × H, see ./engine); bricks are cached as sprites by the component.
 */
import { BH, BW, H, PADDLE_H, PADDLE_Y, SHIELD_Y, W, WATER_Y, BAD, type Brick, type Power, type State } from "./engine";

/** Colour tiles: [shine, light, mid, dark] for a–f (rose, sage, butter, lavender, sky, peach). */
export const COLS: [string, string, string, string][] = [
  ["#FBE4E0", "#F1BDB6", "#E9A8A1", "#B9756E"],
  ["#EAF1E2", "#CADBBA", "#B9CFA6", "#80996C"],
  ["#FCF1D6", "#F5DEA6", "#F0D28F", "#B8975A"],
  ["#EEE8F6", "#D3C8E6", "#C3B4DC", "#8C7CA8"],
  ["#E6F2F5", "#C2DDE4", "#A9CDD8", "#6E97A4"],
  ["#FCE8DC", "#F6CDB4", "#F2B99A", "#BC8464"],
];
/** The cafe's ink: warm cocoa for outlines, marks and text. */
const INK = "#5B4638";

export const POWER_COL: Record<Power, string> = {
  wide: "#E7B35A",
  multi: "#B49CD0",
  slow: "#8FBCCB",
  sticky: "#A3C08C",
  laser: "#E09A8C",
  fire: "#EBA27E",
  shield: "#9CCFC2",
  magnet: "#E5A0B6",
  shrink: "#8A4E4A",
  fast: "#8A4E4A",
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

/** The cafe wall and counter, drawn once per size: cream plaster, a faint tiled backsplash, a wooden counter edge at the bottom. */
export function makeBackground(pw: number, ph: number, scale: number): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = pw;
  cv.height = ph;
  const c = cv.getContext("2d")!;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  const wall = c.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, "#F8F0E6");
  wall.addColorStop(1, "#EFE2D2");
  c.fillStyle = wall;
  c.fillRect(0, 0, W, H);
  // a very faint backsplash of square tiles behind the bricks
  c.strokeStyle = "rgba(91,70,56,0.05)";
  c.lineWidth = 0.4;
  for (let x = 0; x <= W; x += 12) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, 190);
    c.stroke();
  }
  for (let y = 0; y <= 190; y += 12) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(W, y);
    c.stroke();
  }
  const fade = c.createLinearGradient(0, 120, 0, 200);
  fade.addColorStop(0, "rgba(239,226,210,0)");
  fade.addColorStop(1, "rgba(239,226,210,1)");
  c.fillStyle = fade;
  c.fillRect(0, 120, W, 80);
  // the counter: a warm wooden edge under the line where a ball is lost
  const wood = c.createLinearGradient(0, WATER_Y + 2, 0, H);
  wood.addColorStop(0, "#C9A688");
  wood.addColorStop(1, "#B28E70");
  c.fillStyle = wood;
  c.fillRect(0, WATER_Y + 2, W, H - WATER_Y - 2);
  c.fillStyle = "rgba(255,255,255,0.35)";
  c.fillRect(0, WATER_Y + 2, W, 0.8);
  c.strokeStyle = "rgba(91,70,56,0.12)";
  c.lineWidth = 0.3;
  for (let x = -20; x < W; x += 26) {
    c.beginPath();
    c.moveTo(x, WATER_Y + 4);
    c.quadraticCurveTo(x + 13, WATER_Y + 7, x + 30, WATER_Y + 5);
    c.stroke();
  }
  return cv;
}

/** The line past which a ball is lost (nothing moves: the cafe is calm). */
export function drawGrid(c: CanvasRenderingContext2D, _now: number, _reduced: boolean) {
  c.save();
  c.strokeStyle = "rgba(91,70,56,0.22)";
  c.setLineDash([3, 3]);
  c.lineWidth = 0.6;
  c.beginPath();
  c.moveTo(0, WATER_Y + 1);
  c.lineTo(W, WATER_Y + 1);
  c.stroke();
  c.restore();
}

/** Colours of a brick for shards and effects. */
export function brickColors(kind: Brick["kind"], color: number): string[] {
  if (kind === "stone") return ["#F6F2EC", "#DCD5CB", "#ADA397"];
  if (kind === "ice") return ["#FFFFFF", "#DDEFF2", "#B5D3D8"];
  if (kind === "gold") return ["#FBEFCF", "#E7C27A", "#C79A45"];
  if (kind === "tnt") return ["#FCE3D9", "#E5A08A", "#C47A64"];
  if (kind === "cage") return ["#F4EADB", "#D9BF9B", "#B69472"];
  if (kind === "rock") return ["#8A6E5C", "#6E5444"];
  if (kind === "boss") return ["#FBE4E0", "#E9A8A1", "#C3B4DC"];
  return COLS[color % COLS.length];
}

/** A soft rounded tile: a darker lip under it, the colour, and a gentle top highlight (no hard chrome shine). */
function chrome(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, col: string[], r = 2.4) {
  const [shine, light, mid, dark] = col;
  c.fillStyle = dark;
  rr(c, x, y + 0.9, w, h - 0.9, r);
  c.fill();
  const g = c.createLinearGradient(0, y, 0, y + h - 0.9);
  g.addColorStop(0, light);
  g.addColorStop(1, mid);
  c.fillStyle = g;
  rr(c, x, y, w, h - 0.9, r);
  c.fill();
  c.fillStyle = shine;
  c.globalAlpha = 0.7;
  rr(c, x + 1.6, y + 1, w - 3.2, 1.3, 0.65);
  c.fill();
  c.globalAlpha = 1;
}

/** The small shape on each colour (circle, triangle, square, diamond, plus, heart), in white. */
function mark(c: CanvasRenderingContext2D, shape: number, x: number, y: number) {
  c.fillStyle = "rgba(255,255,255,0.88)";
  c.strokeStyle = "rgba(255,255,255,0.88)";
  c.lineWidth = 0.9;
  c.lineCap = "round";
  c.beginPath();
  switch (shape % 6) {
    case 0:
      c.arc(x, y, 1.5, 0, 7);
      c.fill();
      return;
    case 1:
      c.moveTo(x, y - 1.8);
      c.lineTo(x + 1.8, y + 1.3);
      c.lineTo(x - 1.8, y + 1.3);
      c.closePath();
      c.fill();
      return;
    case 2:
      c.rect(x - 1.4, y - 1.4, 2.8, 2.8);
      c.fill();
      return;
    case 3:
      c.moveTo(x, y - 1.9);
      c.lineTo(x + 1.9, y);
      c.lineTo(x, y + 1.9);
      c.lineTo(x - 1.9, y);
      c.closePath();
      c.fill();
      return;
    case 4:
      c.moveTo(x - 1.6, y);
      c.lineTo(x + 1.6, y);
      c.moveTo(x, y - 1.6);
      c.lineTo(x, y + 1.6);
      c.stroke();
      return;
    default:
      c.moveTo(x, y + 1.6);
      c.bezierCurveTo(x - 2.4, y - 0.2, x - 1.2, y - 2, x, y - 0.7);
      c.bezierCurveTo(x + 1.2, y - 2, x + 2.4, y - 0.2, x, y + 1.6);
      c.fill();
  }
}

/** The hits a tough tile has left, small in its right corner. */
function hits(c: CanvasRenderingContext2D, n: number, x: number, y: number, col: string) {
  c.fillStyle = col;
  c.font = "800 4.6px system-ui, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(String(n), x, y);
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

/** A little kitten (in the baskets and the freed ones), centred at x, y, s = size. */
export function kitten(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  c.fillStyle = "#F2C9A0";
  c.beginPath();
  c.moveTo(x - s * 0.46, y - s * 0.12);
  c.lineTo(x - s * 0.36, y - s * 0.6);
  c.lineTo(x - s * 0.1, y - s * 0.34);
  c.lineTo(x + s * 0.1, y - s * 0.34);
  c.lineTo(x + s * 0.36, y - s * 0.6);
  c.lineTo(x + s * 0.46, y - s * 0.12);
  c.closePath();
  c.fill();
  c.beginPath();
  c.ellipse(x, y, s * 0.48, s * 0.4, 0, 0, 7);
  c.fill();
  c.fillStyle = "#E3A98A";
  c.beginPath();
  c.moveTo(x - s * 0.36, y - s * 0.48);
  c.lineTo(x - s * 0.3, y - s * 0.3);
  c.lineTo(x - s * 0.2, y - s * 0.34);
  c.closePath();
  c.moveTo(x + s * 0.36, y - s * 0.48);
  c.lineTo(x + s * 0.3, y - s * 0.3);
  c.lineTo(x + s * 0.2, y - s * 0.34);
  c.closePath();
  c.fill();
  // sleepy closed eyes, a pink nose
  c.strokeStyle = INK;
  c.lineWidth = s * 0.06;
  c.lineCap = "round";
  c.beginPath();
  c.arc(x - s * 0.17, y - s * 0.04, s * 0.08, 0.2, Math.PI - 0.2);
  c.moveTo(x + s * 0.25, y - s * 0.02);
  c.arc(x + s * 0.17, y - s * 0.04, s * 0.08, 0.2, Math.PI - 0.2);
  c.stroke();
  c.fillStyle = "#E58F8F";
  c.beginPath();
  c.arc(x, y + s * 0.1, s * 0.05, 0, 7);
  c.fill();
}

/** Paint one brick into a sprite (0, 0 … b.w, b.h). The boss is drawn live (drawBoss). */
export function paintBrick(c: CanvasRenderingContext2D, b: Brick) {
  const x = 0.5;
  const y = 0.5;
  const w = BW - 1;
  const h = BH - 1;
  switch (b.kind) {
    case "rock": {
      // a walnut block: never breaks
      chrome(c, x, y, w, h, ["#A88A74", "#8A6E5C", "#7A5E4C", "#5A4234"], 1.6);
      c.strokeStyle = "rgba(255,255,255,0.18)";
      c.lineWidth = 0.4;
      for (const gx of [x + w / 3, x + (2 * w) / 3]) {
        c.beginPath();
        c.moveTo(gx, y + 1.2);
        c.lineTo(gx, y + h - 1.8);
        c.stroke();
      }
      return;
    }
    case "stone": {
      // a sugar cube: two hits
      chrome(c, x, y, w, h, ["#FFFFFF", "#F6F2EC", "#E6DFD4", "#B5AA9C"], 1.8);
      c.fillStyle = "rgba(181,170,156,0.55)";
      for (let k = 0; k < 7; k++) c.fillRect(x + 2 + ((k * 5.3) % (w - 6)), y + 2.6 + ((k * 2.7) % (h - 5)), 0.6, 0.6);
      if (b.hp < b.max) crack(c, x, y, b.max - b.hp, "#9A8778");
      hits(c, b.hp, x + w - 2.8, y + h / 2 - 0.3, "#8A7768");
      return;
    }
    case "ice": {
      // rock candy: clear, three hits
      c.fillStyle = "rgba(181,211,216,0.9)";
      rr(c, x, y + 0.8, w, h - 0.8, 2);
      c.fill();
      const g = c.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, "rgba(255,255,255,0.97)");
      g.addColorStop(1, "rgba(214,236,240,0.95)");
      c.fillStyle = g;
      rr(c, x, y, w, h - 0.8, 2);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.9)";
      c.beginPath();
      c.moveTo(x + 2.4, y + 0.8);
      c.lineTo(x + 5.6, y + 0.8);
      c.lineTo(x + 4, y + h * 0.55);
      c.closePath();
      c.fill();
      if (b.hp < b.max) crack(c, x, y, b.max - b.hp, "rgba(110,151,164,0.9)");
      hits(c, b.hp, x + w - 2.8, y + h / 2 - 0.3, "#6E97A4");
      return;
    }
    case "gold": {
      // a coin tile: always drops a power-up
      chrome(c, x, y, w, h, ["#FFF6DC", "#F2D79A", "#E7C27A", "#B48A45"]);
      c.fillStyle = "#FFF9EA";
      c.beginPath();
      c.arc(BW / 2, BH / 2 - 0.3, 2.8, 0, 7);
      c.fill();
      c.fillStyle = "#D3A452";
      c.beginPath();
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? 0.9 : 2;
        const a = -Math.PI / 2 + (k * Math.PI) / 5;
        const px = BW / 2 + Math.cos(a) * r;
        const py = BH / 2 - 0.3 + Math.sin(a) * r;
        if (k) c.lineTo(px, py);
        else c.moveTo(px, py);
      }
      c.closePath();
      c.fill();
      return;
    }
    case "tnt": {
      // a fizz tile: bursts its neighbours
      chrome(c, x, y, w, h, ["#FDEEE8", "#EDB8A6", "#E5A08A", "#B3725E"]);
      c.fillStyle = "rgba(255,255,255,0.92)";
      c.beginPath();
      c.arc(BW / 2, BH / 2 - 0.2, 2.9, 0, 7);
      c.fill();
      c.strokeStyle = "#C47A64";
      c.lineWidth = 0.6;
      c.lineCap = "round";
      c.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        c.moveTo(BW / 2 + Math.cos(a) * 1.1, BH / 2 - 0.2 + Math.sin(a) * 1.1);
        c.lineTo(BW / 2 + Math.cos(a) * 2.2, BH / 2 - 0.2 + Math.sin(a) * 2.2);
      }
      c.stroke();
      return;
    }
    case "cage": {
      // a wicker basket with a sleepy kitten
      chrome(c, x, y, w, h, ["#FBF3E6", "#E9D6B8", "#D9BF9B", "#A88866"], 2);
      kitten(c, BW / 2, BH / 2 + 0.5, 6.4);
      c.strokeStyle = b.hp < b.max ? "rgba(138,104,72,0.45)" : "#9C7A58";
      c.lineWidth = 0.7;
      c.beginPath();
      for (const bx of [x + 2.4, x + w - 2.4]) {
        c.moveTo(bx, y + 0.8);
        c.lineTo(bx, y + h - 1.4);
      }
      c.stroke();
      if (b.hp < b.max) crack(c, x, y, 1, "rgba(255,255,255,0.7)");
      return;
    }
    default: {
      chrome(c, x, y, w, h, COLS[b.color % COLS.length]);
      mark(c, b.color, BW / 2, BH / 2 - 0.4);
    }
  }
}

/** Live bits drawn over a brick's sprite: the TNT fuse spark, a mover's arrows, the hit flash. */
export function drawBrickExtras(c: CanvasRenderingContext2D, b: Brick, now: number) {
  if (b.kind === "tnt") {
    const fl = 0.6 + 0.4 * Math.sin(now / 70 + b.i);
    c.fillStyle = `rgba(255,236,190,${fl.toFixed(2)})`;
    c.beginPath();
    c.arc(b.x + BW - 2.4, b.y + 0.6, 0.9 + fl * 0.6, 0, 7);
    c.fill();
  }
  if (b.move && b.kind !== "boss") {
    const dir = Math.sign(b.move.v) || 1;
    const p = (now / 260) % 1;
    c.fillStyle = `rgba(91,70,56,${(0.55 - p * 0.4).toFixed(2)})`;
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
  c.fillStyle = `rgba(195,180,220,${(0.2 + hurt * 0.15).toFixed(2)})`;
  rr(c, x - 2, y - 2, w + 4, h + 4, 5);
  c.fill();
  chrome(c, x, y, w, h, hurt > 0.6 ? ["#FBE4E0", "#EDB8B0", "#E09A90", "#A8665E"] : ["#F3EEF8", "#D9CDEA", "#C3B4DC", "#8C7CA8"], 3.5);
  // little bear ears
  c.fillStyle = "#E7C27A";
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
    c.fillStyle = INK;
    c.beginPath();
    c.arc(ex + px, ey + py, 1.9, 0, 7);
    c.fill();
    // brows: flat, then angry
    c.strokeStyle = INK;
    c.lineWidth = 1.3;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(ex - s * 4, ey - 5 - hurt * 0.5);
    c.lineTo(ex + s * 3.5, ey - 5 + hurt * 2.4);
    c.stroke();
  }
  // mouth: a grin, then gritted teeth
  c.fillStyle = INK;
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
  c.fillStyle = "rgba(91,70,56,0.25)";
  rr(c, b.x + 2, b.y - 5.5, bw, 2.6, 1.3);
  c.fill();
  c.fillStyle = hurt > 0.6 ? "#E09A90" : "#9BB98A";
  rr(c, b.x + 2, b.y - 5.5, Math.max(1.3, bw * (b.hp / b.max)), 2.6, 1.3);
  c.fill();
}

/** The paddle: a cocoa-wood tray with a cream inlay; sticky honey, little piping nozzles for the laser, a soft magnet glow. */
export function drawPaddle(c: CanvasRenderingContext2D, st: State, now: number, squash: number) {
  const p = st.paddle;
  const w = p.w * (1 + squash * 0.06);
  const h = PADDLE_H * (1 - squash * 0.22);
  const x = p.x - w / 2;
  const y = PADDLE_Y + (PADDLE_H - h) / 2;
  const bad = st.fx.shrink > 0;
  c.fillStyle = "rgba(91,70,56,0.18)";
  rr(c, x + 1, y + 2.2, w, h, h / 2);
  c.fill();
  const body = c.createLinearGradient(0, y, 0, y + h);
  body.addColorStop(0, bad ? "#B37A70" : "#A5826C");
  body.addColorStop(1, bad ? "#8A4E4A" : "#7A5A48");
  c.fillStyle = body;
  rr(c, x, y, w, h, h / 2);
  c.fill();
  c.fillStyle = "#F5EBE0";
  rr(c, x + w * 0.14, y + h * 0.3, w * 0.72, h * 0.28, h * 0.14);
  c.fill();
  c.fillStyle = "rgba(255,255,255,0.35)";
  rr(c, x + w * 0.12, y + 0.6, w * 0.76, h * 0.16, h * 0.08);
  c.fill();
  if (st.fx.sticky > 0) {
    c.fillStyle = "rgba(231,179,90,0.92)";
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
      c.fillStyle = "#7A5A48";
      rr(c, bx - 1.4, y - 3, 2.8, 3.6, 0.8);
      c.fill();
      c.fillStyle = `rgba(224,154,140,${(0.6 + 0.4 * Math.sin(now / 80)).toFixed(2)})`;
      c.beginPath();
      c.arc(bx, y - 3, 1.1, 0, 7);
      c.fill();
    }
  }
  if (st.fx.magnet > 0) {
    c.strokeStyle = `rgba(229,160,182,${(0.35 + 0.25 * Math.sin(now / 120)).toFixed(2)})`;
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
  c.strokeStyle = "rgba(156,207,194,0.35)";
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(2, SHIELD_Y + 0.5);
  c.lineTo(W - 2, SHIELD_Y + 0.5);
  c.stroke();
  c.strokeStyle = "#7FB8AA";
  c.lineWidth = 1;
  c.stroke();
  c.restore();
}

/** A ball: a cream sugar pearl with a soft shadow (a warm peach glow while it's a fireball). */
export function drawBall(c: CanvasRenderingContext2D, x: number, y: number, r: number, fire: boolean, now: number) {
  if (fire) {
    const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 2.8);
    g.addColorStop(0, "rgba(235,162,126,0.5)");
    g.addColorStop(1, "rgba(235,162,126,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r * 2.8, 0, 7);
    c.fill();
  }
  c.fillStyle = "rgba(91,70,56,0.18)";
  c.beginPath();
  c.arc(x + 0.5, y + 1, r, 0, 7);
  c.fill();
  const b = c.createRadialGradient(x - r * 0.35, y - r * 0.4, 0.2, x, y, r);
  b.addColorStop(0, "#FFFFFF");
  b.addColorStop(0.7, fire ? "#F6D2BC" : "#FBF4EA");
  b.addColorStop(1, fire ? "#E59A74" : "#E6D6C2");
  c.fillStyle = b;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  c.strokeStyle = fire ? "#C47A5C" : "rgba(138,106,88,0.55)";
  c.lineWidth = 0.4;
  c.stroke();
  if (fire) {
    c.fillStyle = `rgba(255,${(200 + 40 * Math.sin(now / 50)) | 0},150,0.8)`;
    c.beginPath();
    c.arc(x + Math.sin(now / 40) * 0.6, y - r * 0.9, r * 0.4, 0, 7);
    c.fill();
  }
}

/** The comet tail behind a ball: a tapered streak along its recent path. */
export function drawTrail(c: CanvasRenderingContext2D, pts: { x: number; y: number }[], r: number, fire: boolean) {
  if (pts.length < 2) return;
  for (let i = 1; i < pts.length; i++) {
    const k = i / pts.length;
    c.strokeStyle = fire ? `rgba(235,${(150 + k * 60) | 0},120,${(k * 0.45).toFixed(3)})` : `rgba(138,106,88,${(k * 0.18).toFixed(3)})`;
    c.lineWidth = r * 2 * k;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(pts[i - 1].x, pts[i - 1].y);
    c.lineTo(pts[i].x, pts[i].y);
    c.stroke();
  }
}

/** A falling capsule (s scales it, for the active-power chips): a cream pill with a coloured band and an ink icon.
 *  Bad ones are cocoa-red with a dashed edge. `label` = the power's name, written under a falling one so nobody has to guess. */
export function drawCapsule(c: CanvasRenderingContext2D, k: Power, x: number, y: number, now: number, s = 1, label?: string) {
  const bad = BAD.includes(k);
  const w = 13 * s;
  const h = 6.4 * s;
  const col = POWER_COL[k];
  c.save();
  c.translate(x, y);
  c.fillStyle = "rgba(91,70,56,0.2)";
  rr(c, -w / 2, -h / 2 + 0.9 * s, w, h, h / 2);
  c.fill();
  c.fillStyle = bad ? "#8A4E4A" : "#FFFBF5";
  rr(c, -w / 2, -h / 2, w, h, h / 2);
  c.fill();
  c.strokeStyle = bad ? `rgba(255,236,200,${(0.6 + 0.4 * Math.sin(now / 90)).toFixed(2)})` : col;
  c.lineWidth = 0.9 * s;
  if (bad) c.setLineDash([1.2 * s, 1 * s]);
  rr(c, -w / 2 + 0.45 * s, -h / 2 + 0.45 * s, w - 0.9 * s, h - 0.9 * s, h / 2);
  c.stroke();
  c.setLineDash([]);
  c.fillStyle = bad ? "#FFF2E6" : INK;
  c.strokeStyle = bad ? "#FFF2E6" : INK;
  c.lineWidth = 0.75 * s;
  c.lineCap = "round";
  c.lineJoin = "round";
  icon(c, k, s);
  if (label && s === 1) {
    c.font = "800 4.4px system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "top";
    c.lineWidth = 1.6;
    c.strokeStyle = "rgba(255,251,245,0.9)";
    c.strokeText(label, 0, h / 2 + 1.2);
    c.fillStyle = bad ? "#8A4E4A" : INK;
    c.fillText(label, 0, h / 2 + 1.2);
  }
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
  | { k: "kitten"; x: number; y: number; life: number; max: number; dir: number }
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
      fx.push({ k: "spark", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 0.3 + Math.random() * 0.2, color: i % 2 ? "#FFFBF5" : "#F0D28F" });
    }
  fx.push({ k: "ring", x, y, life: 0, max: 0.3, r: big ? 18 : 10, color: "#FFFBF5", width: 1 });
}
/** TNT: a big flash and two rings. */
export function boomFx(fx: Fx[], x: number, y: number, few: boolean) {
  fx.push({ k: "flash", x, y, life: 0, max: 0.35, r: 34, color: "#F5DEA6" });
  fx.push({ k: "ring", x, y, life: 0, max: 0.45, r: 38, color: "#E5A08A", width: 2.2 });
  if (!few) fx.push({ k: "ring", x, y, life: 0, max: 0.6, r: 52, color: "#E9A8A1", width: 1.2 });
  breakFx(fx, x, y, ["#F5DEA6", "#E5A08A", "#E9A8A1", "#FFFBF5"], few, true);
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
        g.addColorStop(0, `rgba(255,252,240,${(0.8 * (1 - t)).toFixed(3)})`);
        g.addColorStop(0.4, `rgba(245,222,166,${(0.5 * (1 - t)).toFixed(3)})`);
        g.addColorStop(1, "rgba(229,160,138,0)");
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
        c.strokeStyle = "rgba(255,251,245,0.92)";
        c.strokeText(f.text, 0, 0);
        c.fillStyle = f.color;
        c.fillText(f.text, 0, 0);
        break;
      }
      case "kitten": {
        // a freed kitten hops off to the side, with a little heart
        f.x += f.dir * 34 * dt;
        f.y -= 16 * dt;
        c.globalAlpha = Math.min(1, (1 - t) * 2);
        c.translate(f.x, f.y + Math.abs(Math.sin(f.life * 10)) * -2);
        kitten(c, 0, 0, 7);
        c.fillStyle = "#E58F8F";
        c.font = "900 6px system-ui";
        c.fillText("♥", -2, -7 - t * 6);
        break;
      }
      case "coin": {
        // a coin spins up and fades
        f.y -= 30 * dt;
        c.globalAlpha = 1 - t;
        c.translate(f.x, f.y);
        c.scale(Math.cos(f.life * 14), 1);
        c.fillStyle = "#E7C27A";
        c.strokeStyle = "#B48A45";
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

