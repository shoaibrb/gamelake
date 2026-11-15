import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * The pigeon flock: low-poly pigeons (grey body, green-and-purple sheen on the neck, dark wing bars, orange
 * eyes and feet). The whole flock is three instanced meshes (bodies, left wings, right wings) plus one for
 * the feathers, so it costs four draw calls however many birds there are.
 * The world says where each bird should be (`aims`); birds fly there smoothly, bank into turns and flap.
 */

function part(g: THREE.BufferGeometry, color: string, m?: THREE.Matrix4) {
  const p = g.index ? g.toNonIndexed() : g;
  if (m) p.applyMatrix4(m);
  const c = new THREE.Color(color);
  const n = p.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  p.setAttribute("color", new THREE.BufferAttribute(col, 3));
  for (const k of Object.keys(p.attributes)) if (k !== "position" && k !== "color") p.deleteAttribute(k);
  return p;
}
const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

/** The body (everything but the wings), about 0.5 m nose to tail, facing -z. */
function bodyGeo() {
  const parts = [
    part(new THREE.IcosahedronGeometry(0.2, 1), "#8b95a3", M(0, 0, 0, 0, 0, 0, 0.85, 0.78, 1.35)),
    part(new THREE.IcosahedronGeometry(0.14, 1), "#a5aeba", M(0, -0.02, -0.16)),
    part(new THREE.IcosahedronGeometry(0.105, 1), "#5b7d76", M(0, 0.11, -0.25, 0, 0, 0, 0.95, 1.15, 0.9)),
    part(new THREE.IcosahedronGeometry(0.1, 1), "#6e6390", M(0, 0.04, -0.23, 0, 0, 0, 1.05, 0.7, 0.85)),
    part(new THREE.IcosahedronGeometry(0.095, 1), "#7b8696", M(0, 0.19, -0.31)),
    part(new THREE.ConeGeometry(0.025, 0.09, 6), "#2c2a2a", M(0, 0.17, -0.42, -Math.PI / 2)),
    part(new THREE.IcosahedronGeometry(0.022, 0), "#eceae4", M(0, 0.19, -0.385)),
    part(new THREE.CylinderGeometry(0.13, 0.04, 0.24, 6, 1, false, -0.9, 1.8), "#6f7988", M(0, 0, 0.33, Math.PI / 2 + 0.15, 0, 0, 1, 1, 0.25)),
    part(new THREE.BoxGeometry(0.24, 0.02, 0.05), "#2f343b", M(0, -0.01, 0.45)),
  ];
  for (const sx of [-1, 1]) {
    parts.push(part(new THREE.IcosahedronGeometry(0.02, 0), "#ff8a1e", M(sx * 0.07, 0.215, -0.345)));
    parts.push(part(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 5), "#e8603c", M(sx * 0.05, -0.17, 0.05, 1.1)));
  }
  return mergeGeometries(parts)!;
}
/** One wing from the shoulder (origin) outwards along x (sx = -1 left, 1 right), flat in the xz plane. */
function wingGeo(sx: number) {
  const s = new THREE.Shape();
  s.moveTo(0, 0.06); s.lineTo(0.18, 0.1); s.lineTo(0.42, 0.05); s.lineTo(0.58, -0.04);
  s.lineTo(0.5, -0.12); s.lineTo(0.34, -0.16); s.lineTo(0.16, -0.17); s.lineTo(0, -0.12); s.closePath();
  const parts = [
    part(new THREE.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: false }), "#97a1ae", M(0, 0, 0, Math.PI / 2, 0, 0, sx, 1, 1)),
    part(new THREE.BoxGeometry(0.03, 0.006, 0.17), "#454b55", M(sx * 0.14, 0.03, -0.03)),
    part(new THREE.BoxGeometry(0.03, 0.006, 0.16), "#454b55", M(sx * 0.22, 0.03, -0.03)),
    part(new THREE.BoxGeometry(0.12, 0.008, 0.09), "#5a6270", M(sx * 0.48, 0.03, -0.01)),
  ];
  return mergeGeometries(parts)!;
}

type Bird = { p: THREE.Vector3; yaw: number; roll: number; phase: number; rate: number; fold: number; vis: boolean };
/** Where a bird should be: position, heading, and whether it stands (wings folded). */
export type Aim = { x: number; y: number; z: number; yaw: number; perch?: boolean };

export class Flock {
  group = new THREE.Group();
  birds: Bird[] = [];
  private body: THREE.InstancedMesh;
  private wl: THREE.InstancedMesh;
  private wr: THREE.InstancedMesh;
  private fe: THREE.InstancedMesh;
  private feathers: { p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; s: THREE.Vector3; life: number }[] = [];
  private m = new THREE.Matrix4();
  private w = new THREE.Matrix4();
  private o = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private v = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private one = new THREE.Vector3(1, 1, 1);
  private zero = new THREE.Matrix4().makeScale(0, 0, 0);
  constructor(public n: number) {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.7, metalness: 0.08, side: THREE.DoubleSide });
    this.body = new THREE.InstancedMesh(bodyGeo(), mat, n);
    this.wl = new THREE.InstancedMesh(wingGeo(-1), mat, n);
    this.wr = new THREE.InstancedMesh(wingGeo(1), mat, n);
    const fm = new THREE.MeshStandardMaterial({ color: "#eef0f2", emissive: "#8a8f96", emissiveIntensity: 0.6, side: THREE.DoubleSide, roughness: 0.9 });
    this.fe = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.06, 0.18), fm, 90);
    for (const im of [this.body, this.wl, this.wr, this.fe]) { im.frustumCulled = false; im.castShadow = im !== this.fe; this.group.add(im); }
    this.fe.count = 0;
    for (let i = 0; i < n; i++) this.birds.push({ p: new THREE.Vector3(), yaw: 0, roll: 0, phase: Math.random() * 6.28, rate: 8 + Math.random() * 3, fold: 0, vis: false });
  }
  /** Fly every bird toward its aim (null hides it). `bursts` throws out a handful of feathers at each point. */
  update(dt: number, aims: (Aim | null)[], t: number, bursts: THREE.Vector3[] = []) {
    const k = Math.min(1, dt * 4.5);
    this.birds.forEach((b, i) => {
      const a = aims[i];
      if (!a) {
        b.vis = false;
        this.body.setMatrixAt(i, this.zero); this.wl.setMatrixAt(i, this.zero); this.wr.setMatrixAt(i, this.zero);
        return;
      }
      if (!b.vis) { b.p.set(a.x, a.y, a.z); b.yaw = a.yaw; }
      b.vis = true;
      // fly toward the aim, but never faster than a pigeon can (no zipping across the screen)
      let mx = (a.x - b.p.x) * k, my = (a.y - b.p.y) * k, mz = (a.z - b.p.z) * k;
      const ml = Math.hypot(mx, my, mz), cap = 26 * dt;
      if (ml > cap) { mx *= cap / ml; my *= cap / ml; mz *= cap / ml; }
      b.p.x += mx; b.p.y += my; b.p.z += mz;
      let dy = a.yaw - b.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      b.yaw += dy * Math.min(1, dt * 6);
      b.roll += (Math.max(-0.6, Math.min(0.6, dy * 1.5)) - b.roll) * Math.min(1, dt * 5);
      b.fold += ((a.perch ? 1 : 0) - b.fold) * Math.min(1, dt * 8);
      this.q.setFromEuler(this.e.set(a.perch ? 0 : -0.15, b.yaw, b.roll * (1 - b.fold) + Math.sin(t * 2 + i) * 0.12 * (1 - b.fold)));
      this.m.compose(b.p, this.q, this.one);
      this.body.setMatrixAt(i, this.m);
      const f = Math.sin(t * b.rate + b.phase);
      for (const [im, sx] of [[this.wl, -1], [this.wr, 1]] as const) {
        const z = (-sx * f + sx * 0.15) * (1 - b.fold) + sx * 0.1 * b.fold;
        this.q.setFromEuler(this.e.set(0, -sx * 1.62 * b.fold, z));
        this.w.compose(this.v.set(sx * (0.13 - b.fold * 0.03), 0.08, -0.03), this.q, this.sc.setScalar(1 - b.fold * 0.28));
        im.setMatrixAt(i, this.o.multiplyMatrices(this.m, this.w));
      }
      if (!a.perch && this.feathers.length < 60 && Math.random() < dt * 0.2) this.feather(b.p, 0.3);
    });
    for (const p of bursts) for (let j = 0; j < 4; j++) if (this.feathers.length < 90) this.feather(p, 1.6);
    this.feathers = this.feathers.filter((f) => (f.life -= dt) > 0);
    this.feathers.forEach((f, i) => {
      f.v.y -= dt * 0.9;
      f.v.multiplyScalar(1 - dt * 0.8);
      f.p.addScaledVector(f.v, dt);
      f.r.x += f.s.x * dt; f.r.y += f.s.y * dt; f.r.z += f.s.z * dt;
      this.fe.setMatrixAt(i, this.m.compose(f.p, this.q.setFromEuler(f.r), this.one));
    });
    this.fe.count = this.feathers.length;
    for (const im of [this.body, this.wl, this.wr, this.fe]) im.instanceMatrix.needsUpdate = true;
  }
  private feather(at: THREE.Vector3, up: number) {
    this.feathers.push({
      p: at.clone(), v: new THREE.Vector3((Math.random() - 0.5) * 1.6, up * Math.random(), (Math.random() - 0.5) * 1.6),
      r: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6), s: new THREE.Vector3(Math.random() * 5, Math.random() * 5, Math.random() * 5), life: 2.4,
    });
  }
  dispose() {
    for (const im of [this.body, this.wl, this.wr, this.fe]) im.geometry.dispose();
  }
}
