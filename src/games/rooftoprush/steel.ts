import * as THREE from "three";

/**
 * Harbour Docks' metal, drawn in code (no downloads): shipping-container steel with real ribs (a normal map from the
 * actual trapezoid profile, 0.28 m pitch like a real box), rails and corner posts, paint that is glossy where clean and
 * rough where it's dirty or rusty, and diamond tread plate for ramps, planks and the speed strip. Each picture comes as
 * colour (white, tinted by the material's paint), normal and roughness maps drawn on the same tile, so they line up.
 */
type Maps = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture };

const rnd = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

function tex(c: HTMLCanvasElement, srgb: boolean) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
/** A normal map from a height field (0–1 per pixel, `k` = how deep it reads). */
function normalFrom(h: Float32Array, w: number, hh: number, k: number) {
  const c = canvas(w, hh), g = c.getContext("2d")!, img = g.createImageData(w, hh);
  for (let y = 0; y < hh; y++)
    for (let x = 0; x < w; x++) {
      const at = (xx: number, yy: number) => h[((yy + hh) % hh) * w + ((xx + w) % w)];
      const dx = (at(x + 1, y) - at(x - 1, y)) * k, dy = (at(x, y + 1) - at(x, y - 1)) * k;
      const l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
      img.data[i] = (-dx / l * 0.5 + 0.5) * 255;
      img.data[i + 1] = (dy / l * 0.5 + 0.5) * 255;
      img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  return tex(c, false);
}
/** Trapezoid corrugation: 0 in the trough, 1 on the outer face, sloped sides. u = position within one pitch (0–1). */
const rib = (u: number) => {
  const a = 0.18, b = 0.32, c = 0.68, d = 0.82;
  return u < a ? 0 : u < b ? (u - a) / (b - a) : u < c ? 1 : u < d ? 1 - (u - c) / (d - c) : 0;
};

/** Grime on top of a white base: streaks running down from the top rail and the rib seams, rust blooms near the bottom
 *  rail and on chipped edges, a few sun-faded patches. Writes into the colour and roughness canvases. */
function weather(g: CanvasRenderingContext2D, rg: CanvasRenderingContext2D, w: number, h: number, seed: number, side = true) {
  const r = rnd(seed);
  // sun-faded and touched-up patches (a slightly different shade of the same paint)
  for (let i = 0; i < 6; i++) {
    g.fillStyle = r() < 0.5 ? `rgba(255,252,244,${0.05 + r() * 0.06})` : `rgba(0,0,0,${0.03 + r() * 0.04})`;
    g.fillRect(r() * w, r() * h, 60 + r() * 220, 30 + r() * 140);
  }
  // scuffs where the paint is worn to grey primer (lighter, rougher)
  for (let i = 0; i < (side ? 30 : 90); i++) {
    const x = r() * w, y = r() * h, l = 4 + r() * (side ? 18 : 30);
    g.strokeStyle = `rgba(190,188,182,${0.12 + r() * 0.18})`; g.lineWidth = 1 + r() * 2;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * (r() - 0.5) * 2, y + l * (r() - 0.5) * (side ? 0.6 : 2)); g.stroke();
    rg.strokeStyle = "rgba(200,200,200,0.5)"; rg.lineWidth = 2;
    rg.beginPath(); rg.moveTo(x, y); rg.lineTo(x + l * 0.5, y + 1); rg.stroke();
  }
  if (!side) return;
  // dirty run-off from the top rail and the seams, a little rust weeping from a few of them
  for (let i = 0; i < 18; i++) {
    const x = r() * w, len = h * (0.15 + r() * 0.55), wd = 2 + r() * 6, rust = r() < 0.3;
    const gr = g.createLinearGradient(0, 0, 0, len);
    gr.addColorStop(0, rust ? "rgba(122,62,30,0.28)" : "rgba(40,34,28,0.16)");
    gr.addColorStop(1, "rgba(40,34,28,0)");
    g.fillStyle = gr; g.fillRect(x, 0, wd, len);
    rg.fillStyle = "rgba(210,210,210,0.25)"; rg.fillRect(x, 0, wd, len * 0.6);
  }
  // a few small rust spots, mostly along the bottom rail where water sits
  for (let i = 0; i < 16; i++) {
    const x = r() * w, y = r() < 0.75 ? h - 4 - r() * h * 0.1 : r() * h, rad = 1 + r() * 3.5;
    g.fillStyle = `rgba(${125 + r() * 25},${62 + r() * 18},${30 + r() * 10},${0.35 + r() * 0.3})`;
    g.beginPath(); g.ellipse(x, y, rad * (1 + r()), rad, r() * 3, 0, Math.PI * 2); g.fill();
    rg.fillStyle = "rgba(240,240,240,0.8)"; rg.beginPath(); rg.ellipse(x, y, rad * 1.4, rad, 0, 0, Math.PI * 2); rg.fill();
  }
}

/** The long side of a container: one tile = 6.1 m × 2.6 m (a 20 ft box), 22 ribs, top and bottom rails, corner posts. */
export function containerSide(seed = 1): Maps {
  const W = 1024, H = 448, pxM = W / 6.1;
  const post = Math.round(0.16 * pxM), topR = Math.round(0.12 * pxM), botR = Math.round(0.17 * pxM);
  const ht = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let v: number;
      if (x < post || x >= W - post) v = 0.9; // corner posts stand proud
      else if (y < topR || y >= H - botR) v = 0.85; // rails
      else v = 0.25 + rib((((x - post) / pxM) / 0.278) % 1) * 0.5;
      ht[y * W + x] = v;
    }
  const normalMap = normalFrom(ht, W, H, 9);
  const c = canvas(W, H), g = c.getContext("2d")!, rc = canvas(W, H), rg = rc.getContext("2d")!;
  g.fillStyle = "#ece9e3"; g.fillRect(0, 0, W, H);
  rg.fillStyle = "#6e6e6e"; rg.fillRect(0, 0, W, H); // ~0.43 roughness: semi-gloss marine paint
  // the outer faces of the ribs catch a little more light than the troughs (dust settles in the troughs)
  for (let x = post; x < W - post; x++) {
    const u = (((x - post) / pxM) / 0.278) % 1;
    if (rib(u) < 0.05) { g.fillStyle = "rgba(60,50,40,0.08)"; g.fillRect(x, topR, 1, H - topR - botR); }
  }
  // rails and posts a shade darker, with chipped bare steel along their edges
  g.fillStyle = "rgba(30,28,26,0.18)";
  g.fillRect(0, 0, W, topR); g.fillRect(0, H - botR, W, botR); g.fillRect(0, 0, post, H); g.fillRect(W - post, 0, post, H);
  weather(g, rg, W, H, seed);
  // corner castings: dark steel blocks with their oval holes
  for (const x of [0, W - post]) for (const y of [0, H - Math.round(0.18 * pxM)]) {
    g.fillStyle = "#2c2a28"; g.fillRect(x, y, post, Math.round(0.18 * pxM));
    g.fillStyle = "#111"; g.beginPath(); g.ellipse(x + post / 2, y + Math.round(0.09 * pxM), post * 0.28, post * 0.18, 0, 0, Math.PI * 2); g.fill();
    rg.fillStyle = "#b0b0b0"; rg.fillRect(x, y, post, Math.round(0.18 * pxM));
  }
  return { map: tex(c, true), normalMap, roughnessMap: tex(rc, false) };
}

/** A container roof: one tile = 2.44 m × 6.1 m, shallow pressed panels across it (0.46 m pitch) inside the top rails. */
export function containerTop(seed = 2): Maps {
  const W = 256, H = 640, pxM = W / 2.44, edge = Math.round(0.1 * pxM);
  const ht = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const u = ((y / pxM) / 0.46) % 1;
      ht[y * W + x] = x < edge || x >= W - edge || y < edge || y >= H - edge ? 0.8 : 0.35 + Math.sin(u * Math.PI) ** 2 * 0.35;
    }
  const normalMap = normalFrom(ht, W, H, 30);
  const c = canvas(W, H), g = c.getContext("2d")!, rc = canvas(W, H), rg = rc.getContext("2d")!;
  g.fillStyle = "#e6e3dd"; g.fillRect(0, 0, W, H);
  rg.fillStyle = "#7a7a7a"; rg.fillRect(0, 0, W, H);
  // boots wear the paint along the middle; dust collects in the dips
  const r = rnd(seed);
  for (let i = 0; i < 90; i++) {
    const x = W * (0.25 + r() * 0.5), y = r() * H;
    g.fillStyle = `rgba(70,60,50,${0.03 + r() * 0.04})`; g.fillRect(x, y, 2 + r() * 10, 2 + r() * 6);
    rg.fillStyle = "rgba(200,200,200,0.35)"; rg.fillRect(x, y, 6, 4);
  }
  weather(g, rg, W, H, seed + 7, false);
  g.fillStyle = "rgba(30,28,26,0.2)";
  g.fillRect(0, 0, edge, H); g.fillRect(W - edge, 0, edge, H);
  return { map: tex(c, true), normalMap, roughnessMap: tex(rc, false) };
}

/** The doors end: one tile = 2.44 m × 2.6 m: two doors with vertical ribs, four locking bars with their handles and
 *  cams, the frame round it. */
export function containerDoors(seed = 3): Maps {
  const W = 384, H = 410, pxM = W / 2.44, frame = Math.round(0.12 * pxM);
  const bars = [0.18, 0.38, 0.62, 0.82].map((f) => Math.round(f * W));
  const ht = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let v = 0.3 + rib(((x / pxM) / 0.2) % 1) * 0.25;
      if (x < frame || x >= W - frame || y < frame || y >= H - frame) v = 0.85;
      if (Math.abs(x - W / 2) < 2) v = 0.1;
      for (const b of bars) if (Math.abs(x - b) < 5 && y > frame && y < H - frame) v = 1;
      if (Math.abs(y - H * 0.55) < 6 && bars.some((b) => x > b - 6 && x < b + 22)) v = 1;
      ht[y * W + x] = v;
    }
  const normalMap = normalFrom(ht, W, H, 8);
  const c = canvas(W, H), g = c.getContext("2d")!, rc = canvas(W, H), rg = rc.getContext("2d")!;
  g.fillStyle = "#ece9e3"; g.fillRect(0, 0, W, H);
  rg.fillStyle = "#6e6e6e"; rg.fillRect(0, 0, W, H);
  weather(g, rg, W, H, seed);
  g.fillStyle = "#4a4744";
  for (const b of bars) g.fillRect(b - 4, frame, 8, H - frame * 2);
  g.fillStyle = "#33302d";
  for (const b of bars) g.fillRect(b - 5, H * 0.55 - 6, 26, 12);
  rg.fillStyle = "#555";
  for (const b of bars) rg.fillRect(b - 4, frame, 8, H - frame * 2);
  return { map: tex(c, true), normalMap, roughnessMap: tex(rc, false) };
}

/** Diamond tread plate: one tile = 0.6 m square, raised diamonds in a herringbone, worn bright where feet go. */
export function treadPlate(): Maps {
  const N = 256, pxM = N / 0.6, ht = new Float32Array(N * N);
  const p = 0.05 * pxM;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const cx = Math.floor(x / p), cy = Math.floor(y / p);
      const fx = (x % p) / p - 0.5, fy = (y % p) / p - 0.5;
      const dir = (cx + cy) % 2 ? 1 : -1;
      const a = (fx + dir * fy) * 0.7071, b = (fx - dir * fy) * 0.7071;
      const d = Math.abs(a) * 3.2 + Math.abs(b) * 0.9;
      ht[y * N + x] = Math.max(0, 1 - d * 1.6);
    }
  const normalMap = normalFrom(ht, N, N, 7);
  const c = canvas(N, N), g = c.getContext("2d")!, rc = canvas(N, N), rg = rc.getContext("2d")!;
  g.fillStyle = "#c9ccd0"; g.fillRect(0, 0, N, N);
  rg.fillStyle = "#6a6a6a"; rg.fillRect(0, 0, N, N);
  const r = rnd(9);
  for (let i = 0; i < 400; i++) {
    const x = r() * N, y = r() * N, s = 1 + r() * 6;
    const dark = r() < 0.7;
    g.fillStyle = dark ? `rgba(60,55,50,${0.05 + r() * 0.12})` : `rgba(130,70,35,${0.1 + r() * 0.2})`;
    g.fillRect(x, y, s, s);
    rg.fillStyle = dark ? "rgba(150,150,150,0.4)" : "rgba(235,235,235,0.7)";
    rg.fillRect(x, y, s, s);
  }
  return { map: tex(c, true), normalMap, roughnessMap: tex(rc, false) };
}

/** Golden-hour environment for reflections: the same sky the player sees, so paint and steel catch its light. */
export function skyEnvironment(renderer: THREE.WebGLRenderer, sky: THREE.Object3D, floor: string) {
  const scene = new THREE.Scene();
  const s = sky.clone();
  s.position.set(0, 0, 0);
  scene.add(s);
  // the ground half: the quay's warm grey, so undersides don't mirror the sky
  const ground = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: floor, side: THREE.BackSide }));
  scene.add(ground);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(scene, 0.03).texture;
  pm.dispose();
  return env;
}
