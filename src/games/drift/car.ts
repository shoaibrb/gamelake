/**
 * The cars (three.js), built from numbers: a lofted body (cross-sections along the car, rounded like a real
 * panel, with wheel arches), a glass cabin with a painted roof, lights, grille, mirrors, a diffuser and
 * proper wheels (tyre with sidewall, spoked rim, brake disc and caliper). No model files to download.
 *
 * Local space: +z is the nose, +y up, +x the car's left. A car is about 4.4 long, 1.9 wide, 1.3 high
 * (metres), resting on y = 0. `Body` styles change the proportions.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type Body = "gt" | "hatch" | "muscle";

export type Shape = {
  /** Half length, half width. */
  hl: number;
  hw: number;
  /** Ride: underside height; beltline (hood/deck top) at the rear, middle, nose. */
  bot: number;
  deck: number;
  belt: number;
  nose: number;
  /** Cabin: windscreen base, roof front, roof back, rear window base (z), roof height, roof half widths. */
  ws: number;
  rf: number;
  rb: number;
  rw: number;
  roof: number;
  cw: [number, number];
  /** Wheel centres (z), wheel radius, track half width. */
  wz: [number, number];
  wr: number;
  tw: number;
  wing: boolean;
};

const SHAPES: Record<Body, Shape> = {
  gt: { hl: 2.28, hw: 0.97, bot: 0.2, deck: 0.9, belt: 0.84, nose: 0.56, ws: 0.78, rf: -0.12, rb: -0.7, rw: -1.48, roof: 1.2, cw: [0.8, 0.58], wz: [1.3, -1.36], wr: 0.37, tw: 0.84, wing: true },
  hatch: { hl: 2.05, hw: 0.92, bot: 0.22, deck: 0.98, belt: 0.9, nose: 0.64, ws: 0.82, rf: 0.12, rb: -1.28, rw: -1.95, roof: 1.36, cw: [0.8, 0.64], wz: [1.22, -1.3], wr: 0.35, tw: 0.8, wing: true },
  muscle: { hl: 2.4, hw: 0.99, bot: 0.22, deck: 0.96, belt: 0.93, nose: 0.72, ws: 0.5, rf: -0.22, rb: -0.82, rw: -1.5, roof: 1.25, cw: [0.82, 0.62], wz: [1.4, -1.44], wr: 0.38, tw: 0.86, wing: false },
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** A rounded-square cross-section point (superellipse), angle a. */
function se(a: number, n: number): [number, number] {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [Math.sign(c) * Math.abs(c) ** (2 / n), Math.sign(s) * Math.abs(s) ** (2 / n)];
}

/** Loft rings into a closed mesh: ring(i) returns M points (x, y) at z(i). */
function loft(N: number, M: number, z: (i: number) => number, ring: (i: number, j: number) => [number, number]): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const [x, y] = ring(i, j);
    pos.push(x, y, z(i));
  }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M; j++) {
    const a = i * M + j;
    const b = i * M + ((j + 1) % M);
    const c = (i + 1) * M + j;
    const d = (i + 1) * M + ((j + 1) % M);
    idx.push(a, b, c, b, d, c);
  }
  // caps: their own copies of the end rings, so the bumper faces get flat normals instead of smearing the flanks
  for (const [i, flip] of [[0, false], [N - 1, true]] as const) {
    let cx = 0;
    let cy = 0;
    for (let j = 0; j < M; j++) {
      cx += pos[(i * M + j) * 3];
      cy += pos[(i * M + j) * 3 + 1];
    }
    const base = pos.length / 3;
    for (let j = 0; j < M; j++) pos.push(pos[(i * M + j) * 3], pos[(i * M + j) * 3 + 1], pos[(i * M + j) * 3 + 2]);
    const k = pos.length / 3;
    pos.push(cx / M, cy / M, pos[i * M * 3 + 2]);
    for (let j = 0; j < M; j++) {
      const a = base + j;
      const b = base + ((j + 1) % M);
      if (flip) idx.push(k, a, b);
      else idx.push(k, b, a);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** The body's outline at a point along the car: half width, top and underside. The nose and tail are
 *  rounded off in plan (a corner radius, not a point) and over the top edge, so the ends are real bumpers. */
export function section(S: Shape, z: number): { pw: number; top: number; bot: number } {
  const az = Math.abs(z);
  const rc = 0.42; // plan corner radius at the four corners
  const dz = az - (S.hl - rc);
  let pw = S.hw * (1 - 0.035 * (az / S.hl) ** 2);
  if (dz > 0) pw -= rc - Math.sqrt(Math.max(0, rc * rc - dz * dz));
  // top line: deck at the back, belt in the middle, sloping down the bonnet to the nose
  let top = z < 0 ? lerp(S.belt, S.deck, smooth(0, S.hl, -z)) : lerp(S.belt, S.nose, smooth(S.hl * 0.2, S.hl, z) ** 1.4);
  // the top edge rounds over into the bumper face
  const rv = 0.16;
  const dv = az - (S.hl - rv);
  if (dv > 0) top -= rv - Math.sqrt(Math.max(0, rv * rv - dv * dv));
  // underside: ground clearance, rising a little at the very ends (approach angle), and into the wheel arches
  let bot = S.bot + 0.06 * smooth(S.hl - 0.35, S.hl, az);
  for (const wz of S.wz) {
    const d = Math.abs(z - wz);
    const r = S.wr + 0.08;
    if (d < r) bot = Math.max(bot, S.wr * 0.98 + Math.sqrt(r * r - d * d) * 0.92);
  }
  bot = Math.min(bot, top - 0.14);
  return { pw, top, bot };
}

/** How much the fender must rise above the body line at z to clear the tyre under it (smooth bell). */
function fender(S: Shape, z: number, top: number): number {
  let lift = 0;
  for (const wz of S.wz) {
    const d = Math.abs(z - wz) / (S.wr + 0.3);
    if (d >= 1) continue;
    const need = S.wr * 2 + 0.09 - top;
    if (need > 0) lift = Math.max(lift, need * (0.5 + 0.5 * Math.cos(Math.PI * d)));
  }
  return lift;
}

/** The body shell: bonnet, flanks, wheel arches, rounded nose and tail. */
function bodyGeo(S: Shape): THREE.BufferGeometry {
  const N = 90;
  const M = 44;
  const zs = (i: number) => {
    const u = i / (N - 1);
    // more rings near the ends so the corners round off smoothly
    const v = 0.5 - 0.5 * Math.cos(Math.PI * u);
    return lerp(-S.hl, S.hl, v * 0.7 + u * 0.3);
  };
  return loft(N, M, zs, (i, j) => {
    const z = zs(i);
    const { pw, top, bot } = section(S, z);
    const a = (j / M) * Math.PI * 2;
    const [cx, cy] = se(a, 6);
    const mid = (top + bot) / 2;
    const h = (top - bot) / 2;
    // tumblehome: the upper flank leans in a little
    const lean = 1 - 0.07 * Math.max(0, cy);
    // wheel-arch fenders: the outer part of the bonnet and deck swells over each tyre
    let y = mid + cy * h;
    if (cy > 0) y += fender(S, z, top) * smooth(0.35, 0.8, Math.abs(cx)) * cy;
    return [cx * pw * lean, y];
  });
}

/** The cabin: windscreen, roof and rear glass; roof faces get the paint, the rest is glass. */
function cabinGeo(S: Shape): THREE.BufferGeometry {
  const N = 40;
  const M = 32;
  const z0 = S.rw;
  const z1 = S.ws;
  const zs = (i: number) => lerp(z0, z1, i / (N - 1));
  const beltAt = (z: number) => section(S, z).top;
  const g = loft(N, M, zs, (i, j) => {
    const z = zs(i);
    const base = beltAt(z) - 0.04;
    // roof line: up the windscreen, flat roof, down the rear glass (curved)
    let top: number;
    if (z > S.rf) top = lerp(S.roof, base + 0.02, smooth(S.rf, S.ws, z) ** 0.9);
    else if (z < S.rb) top = lerp(S.roof, base + 0.02, smooth(S.rb, S.rw, z) ** 0.8);
    else top = S.roof;
    top = Math.max(top, base + 0.02);
    const a = (j / M) * Math.PI * 2;
    const [cx, cy] = se(a, 4);
    const t = (cy + 1) / 2;
    // squeeze in at the windscreen and rear window ends
    const endIn = 1 - 0.12 * Math.max(smooth(S.rf, S.ws, z), smooth(S.rb, S.rw, z));
    const w = lerp(S.cw[0], S.cw[1], t) * endIn;
    return [cx * w, lerp(base, top, t)];
  });
  // split faces: roof (paint) vs glass
  const pos = g.getAttribute("position") as THREE.BufferAttribute;
  const nor = g.getAttribute("normal") as THREE.BufferAttribute;
  const ix = g.getIndex()!.array;
  const paint: number[] = [];
  const glass: number[] = [];
  for (let f = 0; f < ix.length; f += 3) {
    let ny = 0;
    let y = 0;
    let z = 0;
    for (let k = 0; k < 3; k++) {
      ny += nor.getY(ix[f + k]);
      y += pos.getY(ix[f + k]);
      z += pos.getZ(ix[f + k]);
    }
    ny /= 3;
    y /= 3;
    z /= 3;
    const roof = ny > 0.82 && y > S.roof - 0.05 && z < S.rf + 0.02 && z > S.rb - 0.02;
    (roof ? paint : glass).push(ix[f], ix[f + 1], ix[f + 2]);
  }
  g.setIndex([...glass, ...paint]);
  g.clearGroups();
  g.addGroup(0, glass.length, 0);
  g.addGroup(glass.length, paint.length, 1);
  return g;
}

/** A tyre (lathed, with rounded sidewalls) and a spoked rim with a brake disc and caliper. */
function wheel(r: number, rimMat: THREE.Material, caliper: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const w = 0.27;
  const prof: THREE.Vector2[] = [];
  const ri = r * 0.66;
  for (let k = 0; k <= 16; k++) {
    const a = -Math.PI / 2 + (k / 16) * Math.PI;
    prof.push(new THREE.Vector2(r - 0.05 + Math.cos(a) * 0.05, (Math.sin(a) * w) / 2));
  }
  prof.unshift(new THREE.Vector2(ri, -w / 2 + 0.02));
  prof.push(new THREE.Vector2(ri, w / 2 - 0.02));
  const tyre = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.92 }));
  tyre.rotation.z = Math.PI / 2;
  g.add(tyre);
  // the rim: a shallow dish, five twin spokes, a centre cap
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(ri, ri, w * 0.86, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x1b1d22, metalness: 0.6, roughness: 0.4, side: THREE.DoubleSide }));
  dish.rotation.z = Math.PI / 2;
  g.add(dish);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(ri - 0.01, 0.018, 8, 40), rimMat);
  lip.rotation.y = Math.PI / 2;
  lip.position.x = w * 0.42;
  g.add(lip);
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + (k % 2 ? 0.12 : -0.12);
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.03, ri * 0.92, 0.045), rimMat);
    sp.position.set(w * 0.4, Math.cos(a) * ri * 0.46, Math.sin(a) * ri * 0.46);
    sp.rotation.x = -a;
    g.add(sp);
  }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 20), rimMat);
  cap.rotation.z = Math.PI / 2;
  cap.position.x = w * 0.42;
  g.add(cap);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(ri * 0.82, ri * 0.82, 0.03, 32), new THREE.MeshStandardMaterial({ color: 0x5a5d66, metalness: 0.9, roughness: 0.35 }));
  disc.rotation.z = Math.PI / 2;
  disc.position.x = w * 0.1;
  g.add(disc);
  const cal = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.1), caliper);
  cal.position.set(w * 0.2, ri * 0.55, -ri * 0.25);
  g.add(cal);
  return g;
}

export type CarLook = { body: Body; paint: number; accent?: number; caliper?: number; rim?: number };

export type CarMesh = {
  root: THREE.Group;
  /** Front wheel pivots (steer about y) and all four wheels (spin about x). */
  steer: THREE.Object3D[];
  wheels: THREE.Object3D[];
  brake: THREE.MeshStandardMaterial;
  paint: THREE.MeshPhysicalMaterial;
  /** Height of the body roll pivot. */
  shape: Shape;
};

/** Build a car. Materials are made per car, so paint and brake lights can change on their own. */
export function buildCar(look: CarLook): CarMesh {
  const S = SHAPES[look.body];
  const root = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({
    color: look.paint,
    metalness: 0.45,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x05070c, metalness: 0.3, roughness: 0.12, clearcoat: 0.6, clearcoatRoughness: 0.08, envMapIntensity: 0.45 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.55, metalness: 0.2 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.35, metalness: 0.5 });
  const chrome = new THREE.MeshStandardMaterial({ color: look.rim ?? 0xd9dde4, metalness: 1, roughness: 0.18 });
  const caliper = new THREE.MeshStandardMaterial({ color: look.caliper ?? 0xffc21a, roughness: 0.4, metalness: 0.2 });
  const head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdff2ff, emissiveIntensity: 2.4 });
  const brake = new THREE.MeshStandardMaterial({ color: 0x400008, emissive: 0xff1430, emissiveIntensity: 1.4 });

  const body = new THREE.Mesh(bodyGeo(S), paint);
  body.castShadow = true;
  root.add(body);
  const cab = new THREE.Mesh(cabinGeo(S), [glass, paint]);
  cab.castShadow = true;
  root.add(cab);

  // lower body: dark side skirts and a front splitter that ground the car visually
  for (const s of [-1, 1]) {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, (S.wz[0] - S.wz[1]) - S.wr * 2 - 0.2), black);
    sk.position.set(s * (S.hw - 0.03), S.bot + 0.05, (S.wz[0] + S.wz[1]) / 2);
    root.add(sk);
  }
  // front: the bumper face is the flat end of the body, so the parts sit on it
  const F = section(S, S.hl - 0.02);
  const faceW = F.pw * 2;
  const split = new THREE.Mesh(new THREE.BoxGeometry(faceW * 0.92, 0.035, 0.26), black);
  split.position.set(0, F.bot + 0.02, S.hl - 0.08);
  root.add(split);
  // lower intake: a dark mesh opening with a thin frame
  const gr = new THREE.Mesh(new THREE.BoxGeometry(faceW * 0.62, Math.max(0.08, (F.top - F.bot) * 0.38), 0.04), black);
  gr.position.set(0, F.bot + (F.top - F.bot) * 0.32, S.hl + 0.005);
  root.add(gr);
  for (const sx of [-1, 1]) {
    // side intakes at the corners
    const si = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.04), trim);
    si.position.set(sx * faceW * 0.38, F.bot + 0.08, S.hl - 0.03);
    root.add(si);
  }
  // headlights: slim units set into the bonnet's leading slope, following its angle
  const zH = S.hl - 0.24;
  const H = section(S, zH);
  const H2 = section(S, zH + 0.1);
  const slope = Math.atan2(H.top - H2.top, 0.1);
  for (const sx of [-1, 1]) {
    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.035, 0.16), head);
    lens.position.set(sx * (H.pw - 0.26), H.top - 0.004, zH);
    lens.rotation.set(slope, sx * 0.18, 0);
    root.add(lens);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.2), black);
    housing.position.set(sx * (H.pw - 0.26), H.top - 0.016, zH);
    housing.rotation.copy(lens.rotation);
    root.add(housing);
  }
  // tail: two slim lamps joined by a thin bar, a dark diffuser with two exhausts
  const B = section(S, -S.hl + 0.03);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(B.pw * 1.7, 0.035, 0.03), brake);
  tail.position.set(0, B.top - 0.07, -S.hl - 0.03);
  root.add(tail);
  const tailBand = new THREE.Mesh(new THREE.BoxGeometry(B.pw * 1.86, 0.11, 0.02), black);
  tailBand.position.set(0, B.top - 0.07, -S.hl - 0.015);
  root.add(tailBand);
  const diff = new THREE.Mesh(new THREE.BoxGeometry(B.pw * 1.5, 0.12, 0.22), black);
  diff.position.set(0, B.bot + 0.04, -S.hl + 0.1);
  root.add(diff);
  for (const sx of [-1, 1]) {
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.12, 16, 1, true), chrome);
    ex.rotation.x = Math.PI / 2;
    ex.position.set(sx * 0.34, B.bot + 0.07, -S.hl + 0.01);
    root.add(ex);
  }
  // mirrors
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 10), paint);
    m.scale.set(1.3, 0.75, 0.85);
    m.position.set(s * (S.cw[0] + 0.1), S.belt + 0.1, S.ws - 0.2);
    root.add(m);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.04), black);
    arm.position.set(s * (S.cw[0] + 0.03), S.belt + 0.07, S.ws - 0.2);
    root.add(arm);
  }
  // wing
  if (S.wing) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(S.hw * 1.8, 0.04, 0.3), black);
    wing.position.set(0, S.deck + 0.26, -S.hl + 0.25);
    wing.rotation.x = 0.12;
    root.add(wing);
    for (const s of [-1, 1]) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.12), black);
      st.position.set(s * S.hw * 0.55, S.deck + 0.13, -S.hl + 0.28);
      root.add(st);
    }
  }
  // accent stripe over the car
  if (look.accent !== undefined) {
    const am = new THREE.MeshPhysicalMaterial({ color: look.accent, roughness: 0.3, clearcoat: 1 });
    // two stripes laid on the bonnet, following its slope down to the nose
    for (const sx of [-0.13, 0.13]) {
      const pos: number[] = [];
      const z0 = S.ws + 0.08;
      const z1 = S.hl - 0.1;
      const n = 14;
      for (let k = 0; k <= n; k++) {
        const z = lerp(z0, z1, k / n);
        const y = section(S, z).top + 0.014;
        pos.push(sx - 0.075, y, z, sx + 0.075, y, z);
      }
      const idx: number[] = [];
      for (let k = 0; k < n; k++) {
        const a0 = k * 2;
        idx.push(a0, a0 + 2, a0 + 1, a0 + 1, a0 + 2, a0 + 3);
      }
      const gg = new THREE.BufferGeometry();
      gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      gg.setIndex(idx);
      gg.computeVertexNormals();
      const st = new THREE.Mesh(gg, am);
      root.add(st);
    }
  }
  // wheels
  const steer: THREE.Object3D[] = [];
  const wheels: THREE.Object3D[] = [];
  for (const wz of S.wz) for (const s of [-1, 1]) {
    const piv = new THREE.Group();
    piv.position.set(s * S.tw, S.wr, wz);
    const w = wheel(S.wr, chrome, caliper);
    mergeByMaterial(w);
    if (s < 0) w.scale.x = -1;
    w.traverse((o) => ((o as THREE.Mesh).castShadow = true));
    piv.add(w);
    root.add(piv);
    wheels.push(w);
    if (wz > 0) steer.push(piv);
  }
  // a soft contact shadow under the car (always, even without shadow maps)
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(S.hw * 2.5, S.hl * 2.3), new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false, opacity: 0.85 }));
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.012;
  root.add(sh);
  // one mesh per material for the body parts (wheels, cabin and the contact shadow stay separate)
  mergeByMaterial(root, (o) => o === sh);
  return { root, steer, wheels, brake, paint, shape: S };
}

/** Merge a group's plain meshes that share a material into one mesh each (far fewer draw calls). */
export function mergeByMaterial(g: THREE.Object3D, keep: (o: THREE.Object3D) => boolean = () => false) {
  g.updateMatrix();
  const by = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const drop: THREE.Mesh[] = [];
  for (const o of g.children) {
    const m = o as THREE.Mesh;
    if (!m.isMesh || Array.isArray(m.material) || keep(m)) continue;
    m.updateMatrix();
    let geo = m.geometry.clone().applyMatrix4(m.matrix);
    if (geo.index) geo = geo.toNonIndexed();
    for (const k of Object.keys(geo.attributes)) if (k !== "position" && k !== "normal") geo.deleteAttribute(k);
    const list = by.get(m.material) ?? [];
    list.push(geo);
    by.set(m.material, list);
    drop.push(m);
  }
  for (const m of drop) {
    g.remove(m);
    m.geometry.dispose();
  }
  for (const [mat, list] of by) {
    const merged = mergeGeometries(list, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = true;
    g.add(mesh);
  }
}

let shadowT: THREE.Texture | null = null;
function shadowTex() {
  if (shadowT) return shadowT;
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 64, 4, 32, 64, 60);
  gr.addColorStop(0, "rgba(0,0,0,.75)");
  gr.addColorStop(0.6, "rgba(0,0,0,.35)");
  gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr;
  g.save();
  g.scale(1, 1);
  g.fillRect(0, 0, 64, 128);
  g.restore();
  shadowT = new THREE.CanvasTexture(c);
  return shadowT;
}
