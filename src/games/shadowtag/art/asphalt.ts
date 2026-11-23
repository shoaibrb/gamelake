/**
 * Chalk Schoolyard ground (look B of the canvas "Shadow Tag: looks and screens", Shoaib 23 Nov 2026): afternoon asphalt seen
 * from above. One seamless tile, painted once per detail level: grey with pale and dark grit, a few lighter worn patches, tar
 * seams and thin cracks. Everything near an edge is painted again on the other side, so the tile repeats without a seam.
 */

/** mulberry32 */
function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draw `fn` at (x, y) and at every copy needed so it wraps across the tile's edges. */
function wrapDraw(w: number, h: number, x: number, y: number, r: number, fn: (x: number, y: number) => void) {
  for (const dx of x - r < 0 ? [0, w] : x + r > w ? [0, -w] : [0])
    for (const dy of y - r < 0 ? [0, h] : y + r > h ? [0, -h] : [0]) fn(x + dx, y + dy);
}

/** Paint the tile (`w` × `h` px) for a world tile of `w / s` units: `s` = px per unit. */
export function paintAsphalt(c: CanvasRenderingContext2D, w: number, h: number, seed: number, s: number) {
  const R = rng(seed);
  c.fillStyle = "#545a64";
  c.fillRect(0, 0, w, h);
  // worn, lighter patches and darker damp ones
  for (let i = 0; i < 14; i++) {
    const x = R() * w;
    const y = R() * h;
    const r = (90 + R() * 220) * s;
    const light = R() < 0.6;
    wrapDraw(w, h, x, y, r, (px, py) => {
      const g = c.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, light ? "rgba(120,126,138,0.22)" : "rgba(40,44,52,0.2)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(px - r, py - r, r * 2, r * 2);
    });
  }
  // grit: lots of tiny pale and dark specks
  const n = Math.round((w * h) / 7);
  for (let i = 0; i < n; i++) {
    const v = R();
    c.fillStyle = v < 0.4 ? "rgba(98,104,116,0.55)" : v < 0.75 ? "rgba(72,78,88,0.5)" : v < 0.97 ? "rgba(90,96,106,0.5)" : "rgba(140,144,152,0.6)";
    const sz = Math.max(0.8, (0.6 + R() * 1.2) * s * 1.6);
    c.fillRect(R() * w, R() * h, sz, sz);
  }
  // tar seams: long dark wavy lines
  c.lineCap = "round";
  for (let i = 0; i < 2; i++) {
    let x = R() * w;
    let y = R() * h;
    let a = R() * Math.PI * 2;
    c.strokeStyle = "rgba(44,48,56,0.35)";
    c.lineWidth = Math.max(1, 6 * s);
    for (let k = 0; k < 26; k++) {
      const nx = x + Math.cos(a) * 30 * s;
      const ny = y + Math.sin(a) * 30 * s;
      for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) {
        c.beginPath();
        c.moveTo(x + ox, y + oy);
        c.lineTo(nx + ox, ny + oy);
        c.stroke();
      }
      x = (nx + w) % w;
      y = (ny + h) % h;
      a += (R() - 0.5) * 0.5;
    }
  }
  // fine cracks
  for (let i = 0; i < 6; i++) {
    let x = R() * w;
    let y = R() * h;
    let a = R() * Math.PI * 2;
    c.strokeStyle = "rgba(36,38,46,0.35)";
    c.lineWidth = Math.max(0.5, 1.2 * s);
    const len = 4 + Math.floor(R() * 8);
    for (let k = 0; k < len; k++) {
      const nx = x + Math.cos(a) * 14 * s;
      const ny = y + Math.sin(a) * 14 * s;
      wrapDraw(w, h, x, y, 20 * s, (px, py) => {
        c.beginPath();
        c.moveTo(px, py);
        c.lineTo(px + (nx - x), py + (ny - y));
        c.stroke();
      });
      x = nx;
      y = ny;
      a += (R() - 0.5) * 1.2;
    }
  }
}
