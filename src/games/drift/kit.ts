/**
 * Small building blocks shared by the circuit worlds: geometry laid along the track samples (so the picture
 * matches where the physics puts the road, kerbs and walls), canvas textures and a seeded random.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Track } from "./track";

export const PINK = 0xff2d6f;
export const CYAN = 0x3ef0ff;

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** A strip along the track between two offsets (left of travel = +), at height y. */
export function strip(T: Track, a0: number, a1: number, y: number, vScale = 8, every = 1): THREE.BufferGeometry {
  const S = T.S;
  // always from the left edge to the right edge, so the faces point up
  const o0 = Math.max(a0, a1);
  const o1 = Math.min(a0, a1);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const n = S.length;
  let k = 0;
  for (let i = 0; i <= n; i += every) {
    const p = S[i % n];
    const s = i * (T.len / n);
    for (const o of [o0, o1]) {
      pos.push(p.x + p.nx * o, y, p.z + p.nz * o);
      uv.push(o === o0 ? 0 : 1, s / vScale);
    }
    if (i + every <= n) idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    k += 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A vertical band along the track at offset o, from y0 to y1 (a wall face). */
export function wallBand(T: Track, o: number, y0: number, y1: number, every = 2): THREE.BufferGeometry {
  const S = T.S;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const n = S.length;
  let k = 0;
  for (let i = 0; i <= n; i += every) {
    const p = S[i % n];
    for (const y of [y0, y1]) {
      pos.push(p.x + p.nx * o, y, p.z + p.nz * o);
      uv.push(i / 8, y === y0 ? 0 : 1);
    }
    if (i + every <= n) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    k += 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}


export function stripPart(T: Track, o0: number, o1: number, y: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  T.S.forEach((p, i) => {
    pos.push(p.x + p.nx * o0, y, p.z + p.nz * o0, p.x + p.nx * o1, y, p.z + p.nz * o1);
    if (i < T.S.length - 1) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A sky dome: a big inside-out sphere with a vertical gradient (no fog, always behind everything). */
export function skyDome(top: number, horizon: number, below: number, radius = 1400): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, hor: { value: new THREE.Color(horizon) }, bel: { value: new THREE.Color(below) } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader:
      "uniform vec3 top; uniform vec3 hor; uniform vec3 bel; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(hor, top, pow(min(1.0, h * 1.6), 0.7)) : mix(hor, bel, min(1.0, -h * 6.0)); gl_FragColor = vec4(c, 1.0); }",
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 16), mat);
  m.renderOrder = -10;
  m.frustumCulled = false;
  // the scene keeps it centred on the camera: left at the origin, its far side fell past the camera's far plane
  // and the plain background showed through as a pale polygon in the sky
  m.userData.sky = true;
  return m;
}

/** Catch fences on top of the barriers: see-through wire mesh between steel posts every 6 m. */
export function catchFence(sc: THREE.Scene, T: Track, o: number, y0: number, y1: number, tint = 0x8a8f99, fine = false) {
  // `fine`: thin galvanised wire for daylight (the night weight reads as a dark wall in the sun)
  const wire = canvasTex(64, 64, (g) => {
    g.clearRect(0, 0, 64, 64);
    g.strokeStyle = fine ? "rgba(235,238,242,.75)" : "rgba(220,225,235,.9)";
    g.lineWidth = fine ? 1.1 : 2;
    for (let i = -64; i < 128; i += 16) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + 64, 64);
      g.moveTo(i + 64, 0);
      g.lineTo(i, 64);
      g.stroke();
    }
  });
  wire.repeat.set(1, 1);
  const mat = new THREE.MeshStandardMaterial({ color: tint, map: wire, alphaMap: wire, transparent: true, alphaTest: fine ? 0.12 : 0.25, side: THREE.DoubleSide, metalness: fine ? 0.25 : 0.6, roughness: 0.5, depthWrite: false, opacity: fine ? 0.7 : 1 });
  const g = wallBand(T, o, y0, y1, 2);
  // wire squares about 0.45 m: stretch the uv to metres
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * 8) / 1.8, uv.getY(i) * ((y1 - y0) / 1.8));
  sc.add(new THREE.Mesh(g, mat));
  // posts
  const n = T.S.length;
  const step = Math.max(1, Math.round(6 / (T.len / n)));
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.05, y1 - y0 + 0.1, 6), new THREE.MeshStandardMaterial({ color: 0x5b606a, metalness: 0.7, roughness: 0.4 }), Math.ceil(n / step));
  const m4 = new THREE.Matrix4();
  let k = 0;
  for (let i = 0; i < n; i += step) {
    const p = T.S[i];
    m4.makeTranslation(p.x + p.nx * o, (y0 + y1) / 2, p.z + p.nz * o);
    posts.setMatrixAt(k++, m4);
  }
  posts.count = k;
  sc.add(posts);
}

/** The rubbered-in line: darker tyre bands worn into the asphalt, strongest on the line through bends. */
export function rubberLine(sc: THREE.Scene, T: Track, opacity = 0.3) {
  const tex = canvasTex(64, 256, (g) => {
    g.clearRect(0, 0, 64, 256);
    const r = rng(9);
    for (let i = 0; i < 900; i++) {
      // two worn bands where most cars' tyres run, streaky along the road
      const band = r() < 0.5 ? 18 : 46;
      const x = band + (r() - 0.5) * 22;
      g.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.12})`;
      g.fillRect(x, r() * 256, 1 + r() * 2.5, 8 + r() * 40);
    }
  });
  const mat = new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: tex, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  const sw = T.hw * 0.75;
  sc.add(new THREE.Mesh(strip(T, -sw, sw, 0.006, 22, 2), mat));
}

/** The middle sample of the straightest `len` metres of road between fractions `from` and `to` of the lap. */
export function straightAt(T: Track, len: number, from: number, to: number): { i: number; bend: number } {
  const n = T.S.length;
  const half = Math.round(len / 2 / (T.len / n));
  let best = Math.round(n * from);
  let bk = 1e9;
  for (let i = Math.round(n * from); i <= Math.round(n * to); i += 2) {
    let k = 0;
    for (let d = -half; d <= half; d += 2) k = Math.max(k, Math.abs(T.S[(((i + d) % n) + n) % n].k));
    if (k < bk) {
      bk = k;
      best = ((i % n) + n) % n;
    }
  }
  return { i: best, bend: bk };
}

/** Is (x, z) within `r` m of the road's walls? */
export function nearRoad(T: Track, x: number, z: number, r: number): boolean {
  for (let i = 0; i < T.S.length; i += 3) if (Math.hypot(T.S[i].x - x, T.S[i].z - z) < T.wall + r) return true;
  return false;
}

/**
 * A grandstand beside the track at sample i on side s (+1 / -1): stepped seat rows under a roof, set back from
 * the wall. It is only built where its whole footprint is clear of the road (else it tries the other side, then
 * gives up); returns a test for "is this spot inside the stand" so trees and buildings keep out of it.
 */
export function grandstand(sc: THREE.Scene, T: Track, i: number, s: number, seat: number, frame = 0x30333c, len = 60): (x: number, z: number, r: number) => boolean {
  const p = T.S[i];
  const back = T.wall + 5;
  const depth = 10.5;
  const fits = (side: number) => {
    for (let a = -len / 2; a <= len / 2; a += 5)
      for (const d of [0, depth / 2, depth]) {
        const o = side * (back + d);
        const x = p.x + p.tx * a + p.nx * o;
        const z = p.z + p.tz * a + p.nz * o;
        if (nearRoad(T, x, z, 1.2)) return false;
      }
    return true;
  };
  if (!fits(s)) {
    if (fits(-s)) s = -s;
    else return () => false;
  }
  const ox = p.x + p.nx * s * back;
  const oz = p.z + p.nz * s * back;
  const g = new THREE.Group();
  g.position.set(ox, 0, oz);
  const frameM = new THREE.MeshStandardMaterial({ color: frame, metalness: 0.5, roughness: 0.5 });
  const seatT = canvasTex(64, 64, (c) => {
    c.fillStyle = "#" + new THREE.Color(seat).getHexString();
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = "rgba(0,0,0,.35)";
    for (let x = 0; x < 64; x += 8) c.fillRect(x, 0, 2, 64);
  });
  seatT.repeat.set(len / 2, 1);
  const seatM = new THREE.MeshStandardMaterial({ map: seatT, roughness: 0.7 });
  // the rows step up and away from the track (local +x is the track's side direction; s flips it)
  for (let r = 0; r < 8; r++) {
    const row = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, len), r % 2 ? seatM : frameM);
    row.position.set(s * (r * 1.2 + 0.6), 0.6 + r * 0.7, 0);
    g.add(row);
    // the riser under each row, so the stand reads as solid steps
    const riser = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.6 + r * 0.7, len), frameM);
    riser.position.set(s * (r * 1.2 + 0.6), (0.6 + r * 0.7) / 2, 0);
    g.add(riser);
  }
  const backW = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.5, len), frameM);
  backW.position.set(s * 9.8, 3.75, 0);
  g.add(backW);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(11, 0.3, len + 2), frameM);
  roof.position.set(s * 5, 8.2, 0);
  roof.rotation.z = s * -0.08;
  g.add(roof);
  for (let z = -len / 2; z <= len / 2; z += 12) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.3, 8, 0.3), frameM);
    col.position.set(s * 9.6, 4, z);
    g.add(col);
  }
  // the group's local x lines up with the track's side direction (nx, nz)
  g.rotation.y = Math.atan2(-p.nz, p.nx);
  g.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  g.userData.stand = true;
  sc.add(g);
  return (x, z, r) => {
    const dx = x - ox;
    const dz = z - oz;
    const across = (dx * p.nx + dz * p.nz) * s;
    const along = dx * p.tx + dz * p.tz;
    return across > -1.5 - r && across < depth + 1 + r && Math.abs(along) < len / 2 + 1.5 + r;
  };
}

/** Trackside boards on the inner face of a barrier: our own simple graphics (no brands). */
export function boards(sc: THREE.Scene, T: Track, o: number, every: number, styles: ((g: CanvasRenderingContext2D) => void)[], y0 = 0.15, h = 0.75) {
  const mats = styles.map((d) => new THREE.MeshStandardMaterial({ map: canvasTex(256, 64, d), roughness: 0.55, emissive: 0xffffff, emissiveIntensity: 0.0 }));
  const n = T.S.length;
  const step = Math.max(1, Math.round(every / (T.len / n)));
  const L = 8;
  const geos: THREE.BufferGeometry[][] = mats.map(() => []);
  let k = 0;
  for (let i = 0; i < n; i += step) {
    const p = T.S[i];
    const q = T.S[(i + Math.round(L / (T.len / n))) % n];
    // skip bends: boards look best on straights
    if (Math.abs(p.k) > 1 / 120) continue;
    const ax = p.x + p.nx * o;
    const az = p.z + p.nz * o;
    const bx = q.x + q.nx * o;
    const bz = q.z + q.nz * o;
    const pos = [ax, y0, az, bx, y0, bz, ax, y0 + h, az, bx, y0 + h, bz];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    // the text runs along the track on the left and against it on the right, so it reads from the road on both sides
    g.setAttribute("uv", new THREE.Float32BufferAttribute(o > 0 ? [1, 0, 0, 0, 1, 1, 0, 1] : [0, 0, 1, 0, 0, 1, 1, 1], 2));
    g.setIndex(o > 0 ? [0, 2, 1, 1, 2, 3] : [0, 1, 2, 1, 3, 2]);
    g.computeVertexNormals();
    geos[k++ % mats.length].push(g);
  }
  geos.forEach((list, i) => {
    if (!list.length) return;
    const m = new THREE.Mesh(mergeGeometries(list), mats[i]);
    m.material.side = THREE.DoubleSide;
    sc.add(m);
  });
}

/** Tag what a block added to the scene (its children from index `from` on) as scenery of `kind`, so a playtest
 *  (envProps.ts) can hide it when it puts real models in its place. */
export function markScenery(sc: THREE.Scene, from: number, kind: string) {
  for (let i = from; i < sc.children.length; i++) sc.children[i].userData.scenery = kind;
}
