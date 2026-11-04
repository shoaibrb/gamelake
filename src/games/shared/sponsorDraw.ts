/**
 * Drawing a sponsor logo on a canvas game (Air Hockey, Ping Pong, Pinball, Mini Golf, Snake, Brick Breaker,
 * Bubble Shooter). The logo is fitted inside its box without stretching; badges get a light disc behind it
 * so any logo colour reads on the dark lake palette.
 */

/** Draw `img` fitted (contain) inside the box centred on cx, cy. */
export function drawLogoContain(g: CanvasRenderingContext2D, img: HTMLImageElement, cx: number, cy: number, w: number, h: number, alpha = 1) {
  const k = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * k;
  const dh = img.naturalHeight * k;
  g.save();
  g.globalAlpha *= alpha;
  g.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  g.restore();
}

/** A round badge: a light disc with the logo inside, clipped to the circle. */
export function drawLogoBadge(g: CanvasRenderingContext2D, img: HTMLImageElement, cx: number, cy: number, r: number, opts: { ring?: string; fill?: string } = {}) {
  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fillStyle = opts.fill ?? "#f4f8f2";
  g.fill();
  g.clip();
  drawLogoContain(g, img, cx, cy, r * 1.45, r * 1.45);
  g.restore();
  if (opts.ring) {
    g.save();
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.lineWidth = r * 0.14;
    g.strokeStyle = opts.ring;
    g.stroke();
    g.restore();
  }
}
