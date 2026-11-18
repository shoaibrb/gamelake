// The fruit, drawn with the canvas (Picnic Crate look, Shoaib picked A2 on the looks canvas, 18 Nov 2026): shaded round
// fruit with their own details (strawberry seeds, orange peel, grape bunch, pineapple crown and cross-hatch, melon net,
// watermelon stripes), a highlight, a stem and leaf, and a small face on the bigger ones. Same order as KINDS in engine.ts.

/** Light and deep colour per fruit. */
export const FRUIT_COLOURS: [string, string][] = [
  ["#ff5a6a", "#b3122a"], // cherry
  ["#ff6a5c", "#c81e30"], // strawberry
  ["#b585ef", "#5b2a98"], // grape
  ["#fff27a", "#e3b512"], // lemon
  ["#ffb24a", "#e2700c"], // orange
  ["#ff7466", "#c3221f"], // apple
  ["#e3f07a", "#9fb52a"], // pear
  ["#ffd0b5", "#f0866a"], // peach
  ["#ffe06a", "#e0a313"], // pineapple
  ["#d8f39a", "#83bd4a"], // melon
  ["#6ccf5e", "#2c7f2a"], // watermelon
];
const STEM = new Set([0, 3, 4, 5, 6, 7]);

export function drawFruit(ctx: CanvasRenderingContext2D, k: number, x: number, y: number, r: number, angle: number, face: boolean) {
  const [a, b] = FRUIT_COLOURS[k];
  ctx.save();
  ctx.translate(x, y);
  // soft contact shadow
  ctx.fillStyle = "rgba(60,30,10,0.18)";
  ctx.beginPath();
  ctx.arc(0, r * 0.08, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.rotate(angle);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.1, 0, 0, r * 1.05);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  if (k === 1) {
    ctx.fillStyle = "#ffe7a8";
    for (const [dx, dy] of [[-0.4, 0], [0, 0.2], [0.4, 0], [-0.2, 0.5], [0.2, 0.5], [0, -0.25], [-0.5, 0.35], [0.5, 0.35]]) {
      ctx.beginPath();
      ctx.ellipse(dx * r, dy * r, r * 0.06, r * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#4caf3a";
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, -r * 0.8);
    for (let i = 1; i <= 4; i++) ctx.lineTo(-r * 0.5 + i * r * 0.25, -r * (i % 2 ? 0.55 : 0.85));
    ctx.lineTo(r * 0.5, -r);
    ctx.lineTo(-r * 0.5, -r);
    ctx.fill();
  } else if (k === 2) {
    ctx.fillStyle = "rgba(125,71,191,0.4)";
    for (const [dx, dy] of [[-0.4, -0.3], [0.3, -0.35], [0, 0.1], [-0.35, 0.45], [0.4, 0.35]]) {
      ctx.beginPath();
      ctx.arc(dx * r, dy * r, r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (k === 4) {
    ctx.fillStyle = "rgba(217,96,10,0.45)";
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.arc(Math.cos(i * 0.9) * r * 0.6, Math.sin(i * 0.9) * r * 0.6, Math.max(0.4, r * 0.035), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (k === 7) {
    ctx.strokeStyle = "rgba(228,116,106,0.5)";
    ctx.lineWidth = Math.max(0.4, r * 0.05);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.9);
    ctx.quadraticCurveTo(-r * 0.25, 0, 0, r * 0.85);
    ctx.stroke();
  } else if (k === 8) {
    ctx.strokeStyle = "rgba(160,90,0,0.35)";
    ctx.lineWidth = Math.max(0.4, r * 0.05);
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(i * r * 0.35 - r, -r);
      ctx.lineTo(i * r * 0.35 + r, r);
      ctx.moveTo(i * r * 0.35 + r, -r);
      ctx.lineTo(i * r * 0.35 - r, r);
      ctx.stroke();
    }
  } else if (k === 9) {
    ctx.strokeStyle = "rgba(246,255,224,0.4)";
    ctx.lineWidth = Math.max(0.4, r * 0.04);
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(0, 0, r * (0.25 + Math.abs(i) * 0.18), r, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * (0.25 + Math.abs(i) * 0.18), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (k === 10) {
    ctx.strokeStyle = "rgba(29,94,34,0.6)";
    ctx.lineWidth = r * 0.13;
    for (const o of [-0.55, 0, 0.55]) {
      ctx.beginPath();
      ctx.moveTo(o * r, -r);
      ctx.quadraticCurveTo(o * r * 1.3, 0, o * r, r);
      ctx.stroke();
    }
  }
  // edge shade
  const sh = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r);
  sh.addColorStop(0, "rgba(0,0,0,0)");
  sh.addColorStop(1, "rgba(0,0,0,0.18)");
  ctx.fillStyle = sh;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.restore();
  // highlight
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath();
  ctx.ellipse(-r * 0.38, -r * 0.42, r * 0.26, r * 0.15, -0.44, 0, Math.PI * 2);
  ctx.fill();
  if (k === 8) {
    // pineapple crown
    ctx.fillStyle = "#3e9a3a";
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, -r * 0.92);
    ctx.lineTo(-r * 0.15, -r * 1.35);
    ctx.lineTo(0, -r * 1.0);
    ctx.lineTo(r * 0.15, -r * 1.35);
    ctx.lineTo(r * 0.3, -r * 0.92);
    ctx.fill();
  }
  if (STEM.has(k)) {
    ctx.strokeStyle = "#6b4423";
    ctx.lineWidth = Math.max(0.5, r * 0.09);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.92);
    ctx.quadraticCurveTo(r * 0.05, -r * 1.27, r * 0.25, -r * 1.37);
    ctx.stroke();
    ctx.fillStyle = "#56a83b";
    ctx.beginPath();
    ctx.moveTo(r * 0.12, -r * 1.15);
    ctx.quadraticCurveTo(r * 0.52, -r * 1.4, r * 0.72, -r * 1.15);
    ctx.quadraticCurveTo(r * 0.42, -r * 0.9, r * 0.12, -r * 1.15);
    ctx.fill();
  }
  if (face && r >= 6) {
    const e = Math.max(0.35, r * 0.075);
    ctx.fillStyle = "#2b1a10";
    for (const sx of [-0.28, 0.28]) {
      ctx.beginPath();
      ctx.arc(sx * r, r * 0.02, e, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#fff";
    for (const sx of [-0.28, 0.28]) {
      ctx.beginPath();
      ctx.arc(sx * r + e * 0.35, r * 0.02 - e * 0.35, e * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#2b1a10";
    ctx.lineWidth = Math.max(0.3, r * 0.05);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-r * 0.12, r * 0.2);
    ctx.quadraticCurveTo(0, r * 0.32, r * 0.12, r * 0.2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,122,138,0.45)";
    for (const sx of [-0.48, 0.48]) {
      ctx.beginPath();
      ctx.ellipse(sx * r, r * 0.2, r * 0.12, r * 0.07, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
