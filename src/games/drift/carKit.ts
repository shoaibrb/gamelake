/**
 * Detail kit for the model car (playtest `cars`): parts the free model doesn't have, fitted to its body
 * (measured by ray-casting the model in a viewer, 23 Nov 2026; car.glb = Concept Car 025, 4.4 m, nose +z).
 *  - rear: full-width LED tail bar + outer lamp blades (the car's brake material, so they flare when braking),
 *    carbon diffuser with fins, quad exhaust tips, honeycomb vents, a number plate;
 *  - front: carbon splitter following the bumper, honeycomb lower grille, side mirrors in the car's paint.
 * Geometry is built once and shared by every car, merged per material (5 draw calls a car) with one small
 * canvas texture, so the kit costs a few thousand triangles and no downloads.
 * Rebuild the numbers below if the model file changes (its rear face sits at z ≈ -1.96, front at +2.42).
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** The rear face's depth across the car (it bows back a little at the middle). */
const rearZ = (x: number) => -1.962 + 0.042 * Math.min(1, (x / 0.9) ** 2);
/** The front bumper's line just above the ground (y 0.15–0.25), x across. */
const FRONT = [
  [0, 2.42],
  [0.15, 2.42],
  [0.3, 2.405],
  [0.45, 2.39],
  [0.6, 2.36],
  [0.75, 2.3],
  [0.86, 2.2],
  [0.93, 2.08],
] as const;
const frontZ = (x: number) => {
  const a = Math.abs(x);
  for (let i = 1; i < FRONT.length; i++) {
    const [x0, z0] = FRONT[i - 1];
    const [x1, z1] = FRONT[i];
    if (a <= x1) return z0 + ((a - x0) / (x1 - x0)) * (z1 - z0);
  }
  return FRONT[FRONT.length - 1][1];
};

/** Atlas regions (u0, v0, u1, v1) of the kit texture, in canvas units (v0 = top). */
const R = {
  carbon: [0.0, 0.0, 0.5, 0.5],
  honey: [0.5, 0.0, 1.0, 0.5],
  plate: [0.0, 0.5, 0.5, 0.75],
  satin: [0.56, 0.56, 0.94, 0.7],
  dark: [0.05, 0.8, 0.95, 0.97],
} as const;
type Region = keyof typeof R;

function atlas(): THREE.CanvasTexture {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  // carbon twill: 2 × 2 weave of glossy tows
  g.fillStyle = "#0a0b0d";
  g.fillRect(0, 0, S / 2, S / 2);
  const n = 32;
  const cs = S / 2 / n;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const across = (i + j) % 4 < 2;
      const gr = g.createLinearGradient(i * cs, j * cs, across ? i * cs : (i + 1) * cs, across ? (j + 1) * cs : j * cs);
      gr.addColorStop(0, "#15171b");
      gr.addColorStop(0.5, across ? "#30343b" : "#262a30");
      gr.addColorStop(1, "#111316");
      g.fillStyle = gr;
      g.fillRect(i * cs + 0.4, j * cs + 0.4, cs - 0.8, cs - 0.8);
    }
  // honeycomb mesh: dark cells with lit rims
  g.fillStyle = "#020203";
  g.fillRect(S / 2, 0, S / 2, S / 2);
  g.strokeStyle = "#3a3e46";
  g.lineWidth = 2;
  const r = 9;
  const hx = r * Math.sqrt(3);
  for (let row = -1; row * r * 1.5 < S / 2 + r; row++)
    for (let col = -1; col * hx < S / 2 + hx; col++) {
      const cx = S / 2 + col * hx + (row % 2 ? hx / 2 : 0);
      const cy = row * r * 1.5;
      g.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        const px = cx + Math.cos(a) * (r - 1.5);
        const py = cy + Math.sin(a) * (r - 1.5);
        if (k) g.lineTo(px, py);
        else g.moveTo(px, py);
      }
      g.closePath();
      g.stroke();
    }
  // number plate (made-up, no country): white with a thin black rim and the site name
  const py0 = S / 2;
  g.fillStyle = "#0c0d0f";
  g.fillRect(0, py0, S / 2, S / 4);
  g.fillStyle = "#f2f2ee";
  g.fillRect(6, py0 + 22, S / 2 - 12, S / 4 - 44);
  g.strokeStyle = "#111";
  g.lineWidth = 3;
  g.strokeRect(10, py0 + 26, S / 2 - 20, S / 4 - 52);
  g.fillStyle = "#111";
  g.font = "bold 46px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("GAMELAKE", S / 4, py0 + S / 8 + 2, S / 2 - 40);
  // satin black and the dark insides of pipes and vents
  g.fillStyle = "#121316";
  g.fillRect(S / 2, py0, S / 2, S / 4);
  g.fillStyle = "#020202";
  g.fillRect(0, (S * 3) / 4, S, S / 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Point a geometry's uv (0–1) into an atlas region; canvas y runs down, uv v runs up. */
function region(geo: THREE.BufferGeometry, k: Region): THREE.BufferGeometry {
  const [u0, v0, u1, v1] = R[k];
  const uv = geo.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), 1 - (v0 + (1 - uv.getY(i)) * (v1 - v0)));
  return geo;
}
const flat = (g: THREE.BufferGeometry) => (g.index ? g.toNonIndexed() : g);

function box(w: number, h: number, d: number, x: number, y: number, z: number, k: Region | null = "satin", ry = 0): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  if (k) region(g, k);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  return flat(g);
}

/** A thin panel standing on the rear face from x0 to x1, following its bow, in n slices. */
function rearPanel(x0: number, x1: number, y0: number, y1: number, out: number, depth: number, k: Region | null, n = 10): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * i) / n;
    const b = x0 + ((x1 - x0) * (i + 1)) / n;
    const m = (a + b) / 2;
    const z = rearZ(m) - out + depth / 2;
    const g = new THREE.BoxGeometry(b - a + 0.002, y1 - y0, depth);
    if (k) {
      // one stretch of the region per slice, so a texture runs on across slices
      const uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let j = 0; j < uv.count; j++) uv.setX(j, (i + uv.getX(j)) / n);
      region(g, k);
    }
    // turn each slice to the bow's slope so neighbours meet
    g.rotateY(Math.atan2(rearZ(b) - rearZ(a), b - a) * -1);
    g.translate(m, (y0 + y1) / 2, z);
    parts.push(flat(g));
  }
  return parts;
}

type Kit = {
  kit: THREE.BufferGeometry;
  chrome: THREE.BufferGeometry;
  brake: THREE.BufferGeometry;
  paint: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  mat: THREE.MeshStandardMaterial;
};
let built: Kit | null = null;

function build(): Kit {
  const kit: THREE.BufferGeometry[] = [];
  const chrome: THREE.BufferGeometry[] = [];
  const brake: THREE.BufferGeometry[] = [];
  const paint: THREE.BufferGeometry[] = [];
  const glass: THREE.BufferGeometry[] = [];

  // --- rear ---
  // tail bar: a black housing with the red LED strip set into it, and blades running down the outer ends
  kit.push(...rearPanel(-0.89, 0.89, 0.71, 0.8, 0.012, 0.03, "satin", 14));
  brake.push(...rearPanel(-0.86, 0.86, 0.737, 0.773, 0.03, 0.022, null, 14));
  for (const sx of [-1, 1]) {
    kit.push(box(0.07, 0.15, 0.03, sx * 0.85, 0.7, rearZ(0.85) - 0.012 + 0.015, "satin"));
    brake.push(box(0.03, 0.12, 0.022, sx * 0.85, 0.7, rearZ(0.85) - 0.03 + 0.011, null));
  }
  // number plate in a black recess
  kit.push(box(0.56, 0.16, 0.02, 0, 0.485, rearZ(0) - 0.008, "satin"));
  kit.push(box(0.52, 0.13, 0.012, 0, 0.485, rearZ(0) - 0.022, "plate"));
  // honeycomb vents either side of the plate
  for (const sx of [-1, 1]) {
    kit.push(...rearPanel(sx > 0 ? 0.36 : -0.8, sx > 0 ? 0.8 : -0.36, 0.42, 0.56, 0.006, 0.014, "honey", 6));
    kit.push(...rearPanel(sx > 0 ? 0.34 : -0.82, sx > 0 ? 0.82 : -0.34, 0.405, 0.42, 0.01, 0.02, "satin", 6));
  }
  // carbon diffuser under the bumper with five fins
  kit.push(box(1.62, 0.18, 0.2, 0, 0.18, -1.87, "carbon"));
  // fins: thin blades that rise towards the back, standing just proud of the diffuser
  for (const x of [-0.62, -0.42, 0, 0.42, 0.62]) {
    const f = new THREE.BoxGeometry(0.012, 0.17, 0.11);
    region(f, "carbon");
    f.rotateX(-0.25);
    f.translate(x, 0.19, -1.995);
    kit.push(flat(f));
  }
  // quad exhaust tips (chrome rings with dark insides) between the inner fins
  for (const x of [-0.27, -0.13, 0.13, 0.27]) {
    const tube = new THREE.CylinderGeometry(0.048, 0.044, 0.16, 20, 1, true);
    tube.rotateX(Math.PI / 2);
    tube.translate(x, 0.2, -1.99);
    chrome.push(flat(tube));
    const lip = new THREE.TorusGeometry(0.046, 0.006, 6, 20);
    lip.translate(x, 0.2, -2.07);
    chrome.push(flat(lip));
    const inside = new THREE.CircleGeometry(0.044, 20);
    region(inside, "dark");
    inside.rotateY(Math.PI);
    inside.translate(x, 0.2, -2.02);
    kit.push(flat(inside));
  }

  // --- front ---
  // splitter: a carbon blade following the bumper 7 cm out, just off the ground
  const sh = new THREE.Shape();
  const xs = [-0.93, -0.86, -0.75, -0.6, -0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.86, 0.93];
  sh.moveTo(-0.93, 1.98);
  for (const x of xs) sh.lineTo(x, frontZ(x) + 0.07);
  sh.lineTo(0.93, 1.98);
  sh.closePath();
  const sp = new THREE.ExtrudeGeometry(sh, {
    depth: 0.025,
    bevelEnabled: false,
  });
  // shape (x, y) → car (x, z); the extrusion (+z) turns into -y, so lift it by its thickness
  sp.rotateX(Math.PI / 2);
  sp.translate(0, 0.12, 0);
  // planar uv from the car's top view into the carbon region
  {
    const pos = sp.getAttribute("position") as THREE.BufferAttribute;
    const uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = (pos.getX(i) + 1) / 2;
      uv[i * 2 + 1] = (pos.getZ(i) - 1.9) / 0.6;
    }
    sp.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    region(sp, "carbon");
  }
  kit.push(flat(sp));
  // lower grille: honeycomb set into the bumper's middle
  {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = -0.44 + (0.88 * i) / n;
      const b = -0.44 + (0.88 * (i + 1)) / n;
      const m = (a + b) / 2;
      const g = new THREE.BoxGeometry(b - a + 0.002, 0.15, 0.012);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let j = 0; j < uv.count; j++) uv.setX(j, (i + uv.getX(j)) / n);
      region(g, "honey");
      g.rotateY(Math.atan2(frontZ(b) - frontZ(a), b - a));
      g.translate(m, 0.255, frontZ(m) + 0.004);
      kit.push(flat(g));
    }
    // a satin frame round it
    kit.push(box(0.92, 0.014, 0.03, 0, 0.335, frontZ(0) + 0.006, "satin"));
    kit.push(box(0.92, 0.014, 0.03, 0, 0.175, frontZ(0) + 0.006, "satin"));
  }

  // side mirrors: a painted pod on a black arm off each door's top, the glass facing back
  for (const sx of [-1, 1]) {
    // the arm leaves the door just under the window line and sweeps out and up
    const arm = new THREE.BoxGeometry(0.17, 0.022, 0.05);
    region(arm, "satin");
    arm.rotateZ(sx * 0.28);
    arm.translate(sx * 0.7, 0.935, 0.37);
    kit.push(flat(arm));
    // pod: a half egg, flat at the back (where the glass is), tapered towards the nose
    const pod = new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    pod.rotateX(Math.PI / 2);
    pod.scale(0.13, 0.062, 0.11);
    pod.translate(sx * 0.85, 0.975, 0.3);
    paint.push(flat(pod));
    const rim = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true);
    rim.rotateX(Math.PI / 2);
    rim.scale(0.13, 0.062, 0.012);
    rim.translate(sx * 0.85, 0.975, 0.294);
    region(rim, "satin");
    kit.push(flat(rim));
    const face = new THREE.CircleGeometry(1, 20);
    face.scale(0.118, 0.052, 1);
    face.rotateY(Math.PI);
    face.translate(sx * 0.85, 0.975, 0.289);
    glass.push(flat(face));
  }

  const strip = (gs: THREE.BufferGeometry[]) => {
    // the kit only needs position, normal and uv; some three primitives add nothing else, but be sure
    for (const g of gs) for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
    const m = mergeGeometries(gs, false)!;
    m.computeBoundingSphere();
    return m;
  };
  const mat = new THREE.MeshStandardMaterial({
    map: atlas(),
    roughness: 0.42,
    metalness: 0.25,
    envMapIntensity: 1,
  });
  mat.name = "kit";
  return {
    kit: strip(kit),
    chrome: strip(chrome),
    brake: strip(brake),
    paint: strip(paint),
    glass: strip(glass),
    mat,
  };
}

/** Tail-lamp glow spots for the kit's light bar (the car's local space). */
export const KIT_LAMPS = [new THREE.Vector3(-0.72, 0.755, -2.0), new THREE.Vector3(0.72, 0.755, -2.0)];

/** Add the kit to a car; `own` gives the car's paint/brake and the shared chrome/glass materials. */
export function addKit(
  parent: THREE.Object3D,
  mats: {
    paint: THREE.Material;
    brake: THREE.Material;
    chrome: THREE.Material;
    glass: THREE.Material;
  },
) {
  built ??= build();
  const k = built;
  const add = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.name = "kit";
    // small parts: no shadow casting (the body's own shadow covers them)
    mesh.castShadow = false;
    parent.add(mesh);
  };
  add(k.kit, k.mat);
  add(k.chrome, mats.chrome);
  add(k.brake, mats.brake);
  add(k.paint, mats.paint);
  add(k.glass, mats.glass);
}
