/**
 * The sky under the kites, look B: golden hour above a sea of clouds. Painted once per view size into a canvas (the
 * clouds are many soft puffs: lit warm on top, lilac in the folds), then scrolled. Seeded, so every player sees the
 * same clouds at the same place.
 */

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The air between the clouds: deep peach low, pale gold high, lilac haze. */
export function paintAir(c: Ctx, w: number, h: number) {
  const g = c.createLinearGradient(0, 0, w * 0.3, h);
  g.addColorStop(0, "#fbd9a6");
  g.addColorStop(0.45, "#f6b98c");
  g.addColorStop(1, "#e59a86");
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  const sun = c.createRadialGradient(w * 0.08, h * 0.05, 0, w * 0.08, h * 0.05, Math.max(w, h) * 0.8);
  sun.addColorStop(0, "rgba(255,244,214,0.85)");
  sun.addColorStop(0.35, "rgba(255,226,170,0.35)");
  sun.addColorStop(1, "rgba(255,210,160,0)");
  c.fillStyle = sun;
  c.fillRect(0, 0, w, h);
}

/** One cloud bank seen from above: a soft blob lit on its upper-left side, lilac folds and shade on the lower right. */
export function paintBank(c: Ctx, cx: number, cy: number, len: number, seed: number, scale = 1) {
  const r = rng(seed);
  const puffs: [number, number, number][] = [];
  // a wandering spine of puffs, fat in the middle, thin at the ends
  const n = Math.round(10 + len / (28 * scale));
  let wy = 0;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1) - 0.5;
    const fat = Math.cos(u * Math.PI) ** 0.7;
    wy += (r() - 0.5) * 10 * scale;
    const rad = (18 + r() * 26) * scale * (0.35 + 0.75 * fat);
    puffs.push([cx + u * len + (r() - 0.5) * 24 * scale, cy + wy + (r() - 0.5) * 30 * scale * fat, rad]);
    if (fat > 0.5 && r() < 0.6) puffs.push([cx + u * len + (r() - 0.5) * 40 * scale, cy + wy + (r() - 0.5) * 50 * scale, rad * (0.5 + r() * 0.4)]);
  }
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y, rad] of puffs) {
    x0 = Math.min(x0, x - rad); y0 = Math.min(y0, y - rad); x1 = Math.max(x1, x + rad); y1 = Math.max(y1, y + rad);
  }
  const pad = 40 * scale;
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const w = Math.ceil(x1 - x0), h = Math.ceil(y1 - y0);
  const tmp = makeCanvas(w, h);
  const t = tmp.getContext("2d") as Ctx;
  t.translate(-x0, -y0);
  // the silhouette, edges a touch soft
  t.filter = `blur(${1.2 * scale}px)`;
  t.fillStyle = "#fff";
  for (const [x, y, rad] of puffs) { t.beginPath(); t.arc(x, y, rad, 0, Math.PI * 2); t.fill(); }
  t.filter = "none";
  t.globalCompositeOperation = "source-atop";
  // overall light: warm cream where it faces the sun, lilac rose away from it
  const g = t.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, "#fffaf0");
  g.addColorStop(0.45, "#fbe9dc");
  g.addColorStop(1, "#e2b9c2");
  t.fillStyle = g;
  t.fillRect(x0, y0, w, h);
  // folds (each puff throws a soft shade down-right) and sun on each puff's upper-left: drawn sharp, blurred once each
  const lay = makeCanvas(w, h);
  const l = lay.getContext("2d") as Ctx;
  for (const [fill, dx, dy, k, blur] of [
    ["rgba(196,140,168,0.30)", 0.35, 0.45, 0.8, 7],
    ["rgba(255,251,240,0.75)", -0.3, -0.35, 0.55, 6],
  ] as [string, number, number, number, number][]) {
    l.setTransform(1, 0, 0, 1, 0, 0);
    l.clearRect(0, 0, w, h);
    l.translate(-x0, -y0);
    l.fillStyle = fill;
    for (const [x, y, rad] of puffs) { l.beginPath(); l.arc(x + rad * dx, y + rad * dy, rad * k, 0, Math.PI * 2); l.fill(); }
    t.filter = `blur(${blur * scale}px)`;
    t.drawImage(lay as CanvasImageSource, x0, y0);
    t.filter = "none";
  }
  // a gold rim along the sunny edge
  t.globalCompositeOperation = "source-atop";
  const rim = t.createLinearGradient(x0, y0, x0 + w * 0.5, y0 + h * 0.5);
  rim.addColorStop(0, "rgba(255,206,130,0.35)");
  rim.addColorStop(1, "rgba(255,206,130,0)");
  t.fillStyle = rim;
  t.fillRect(x0, y0, w, h);
  // its shadow on the haze below, then the bank
  // its shade on the haze below: a soft lilac copy of the bank, down and to the right
  const sh = makeCanvas(w, h);
  const shc = sh.getContext("2d") as Ctx;
  shc.drawImage(tmp as CanvasImageSource, 0, 0);
  shc.globalCompositeOperation = "source-in";
  shc.fillStyle = "rgb(150,92,120)";
  shc.fillRect(0, 0, w, h);
  c.save();
  c.filter = `blur(${12 * scale}px)`;
  c.globalAlpha = 0.28;
  c.drawImage(sh as CanvasImageSource, x0 + 22 * scale, y0 + 30 * scale);
  c.restore();
  c.drawImage(tmp as CanvasImageSource, x0, y0);
}

function makeCanvas(w: number, h: number) {
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(Math.max(1, w), Math.max(1, h));
  const k = document.createElement("canvas");
  k.width = Math.max(1, w);
  k.height = Math.max(1, h);
  return k;
}

/** A seamless tile of cloud banks on a clear background, w × h, for repeating under the kites. Banks that cross an edge are
 *  painted again on the far side so the tile joins itself. */
export function paintCloudTile(c: Ctx, w: number, h: number, seed: number, scale = 1) {
  const r = rng(seed ^ 0x9e3779b9);
  const rows = Math.max(1, Math.round(h / (260 * scale)));
  for (let j = 0; j < rows; j++) {
    const y = (j + 0.5) * (h / rows) + (r() - 0.5) * 90 * scale;
    let x = r() * 200 * scale;
    const stop = x + w;
    while (x < stop - 120 * scale) {
      const len = (180 + r() * 300) * scale;
      const sd = Math.floor(r() * 1e9);
      const sc = scale * (0.8 + r() * 0.4);
      const reach = len / 2 + 120 * scale;
      for (const dx of [-w, 0, w])
        for (const dy of [-h, 0, h]) {
          const cx = x + len / 2 + dx;
          const cy = y + dy;
          if (cx + reach < 0 || cx - reach > w || cy + 160 * scale < 0 || cy - 160 * scale > h) continue;
          paintBank(c, cx, cy, len, sd, sc);
        }
      x += len + (160 + r() * 280) * scale;
    }
  }
}

/** A whole field of sky for a w × h picture (covers, the kite sheet). */
export function paintSky(c: Ctx, w: number, h: number, seed: number, scale = 1) {
  paintAir(c, w, h);
  paintCloudTile(c, w, h, seed, scale);
}
