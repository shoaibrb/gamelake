/**
 * Goose Road's 3D board (three.js, loaded with import() behind the start card). The spiral of 63 squares climbs a hill
 * island to the castle keep; geese stand by their squares. Art (CC0): Quaternius' Stylized Nature, Medieval Village and
 * Fantasy Props kits and Plewr's goose (public/goose/SOURCE.txt). All static scenery is merged per material once built
 * (~55 draw calls), the 63 tile faces share one canvas atlas. The page drives it with `Board`: pieces, dice, walks,
 * flights and the camera; every animation runs on real time (frames that drag don't slow the game down).
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { quietShaders, releaseGL } from "../shared/gl";
import { GEESE, SPECIALS, type Special } from "./engine";

export const ART = ["/goose/nature.glb", "/goose/village.glb", "/goose/goose.glb"];

export type Board = {
  /** Pawns in these colours on these squares (snaps, no animation). */
  setPlayers(colors: number[], pos: number[]): void;
  /** Snap every pawn to these squares (a table view arriving mid-animation). */
  snap(pos: number[]): void;
  setActive(p: number | null): void;
  dice(p: number, d: [number, number], onClack: () => void): Promise<void>;
  clearDice(): Promise<void>;
  walk(p: number, to: number, onHop: (i: number) => void): Promise<void>;
  jump(p: number, to: number, height: number): Promise<void>;
  goose(p: number, to: number, onFlap: () => void): Promise<void>;
  cheer(p: number): Promise<void>;
  setOverview(on: boolean): void;
  /** Animations take this long times speed (bots' turns can hurry). */
  speed: number;
  render(): void;
  dispose(): void;
};

type Opts = { labels: Record<Special | "goose", string>; tier: 0 | 1 | 2; touch: boolean; onSlow?: () => void };

const R0 = 21, B = 7.6 / (Math.PI * 2), STEP = 2.45;
const hill = (r: number) => 6.2 * Math.pow(Math.max(0, 1 - r / 24), 1.35);
const groundY = (x: number, z: number) => hill(Math.hypot(x, z));
type Sq = { n: number; x: number; z: number; y: number; a: number; r: number };
const PAL = ["#fff3dc", "#ffe1a8", "#cfe9f6", "#f9d1c2", "#d9efc7"];
const SP_COL: Record<Special, string> = { bridge: "#c98a4b", inn: "#d9703f", well: "#4a7fbf", maze: "#5f9a4c", tower: "#7a6aa8", storm: "#55607a" };
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function road(): Sq[] {
  const out: Sq[] = [];
  let th = 0, acc = 0, n = 1, px = R0, pz = 0;
  out.push({ n: 1, x: px, z: pz, y: hill(R0), a: 0, r: R0 });
  while (n < 63) {
    th += 0.002;
    const r = R0 - B * th, x = r * Math.cos(th), z = -r * Math.sin(th);
    acc += Math.hypot(x - px, z - pz);
    px = x;
    pz = z;
    if (acc >= STEP) {
      acc = 0;
      n++;
      out.push({ n, x, z, y: hill(r), a: th, r });
    }
  }
  return out;
}

/** Static scenery as one mesh per material: the kit's quantized attributes are turned into plain floats first. */
function mergeStatic(root: THREE.Object3D) {
  root.updateMatrixWorld(true);
  const groups = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[]; cast: boolean }>();
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = m.material as THREE.Material;
    const key = mat.uuid + "|" + Object.keys(m.geometry.attributes).sort().join(",") + "|" + (m.geometry.index ? 1 : 0);
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { mat, geos: [], cast: m.castShadow }));
    const geo = new THREE.BufferGeometry();
    for (const [name, a] of Object.entries(m.geometry.attributes) as [string, THREE.BufferAttribute][]) {
      const f = new Float32Array(a.count * a.itemSize);
      const get = [a.getX, a.getY, a.getZ, a.getW].map((fn) => fn.bind(a)); // these undo normalized quantization
      for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) f[i * a.itemSize + c] = get[c](i);
      geo.setAttribute(name, new THREE.BufferAttribute(f, a.itemSize));
    }
    if (m.geometry.index) geo.setIndex(Array.from(m.geometry.index.array as ArrayLike<number>));
    geo.applyMatrix4(m.matrixWorld);
    g.geos.push(geo);
  });
  const merged = new THREE.Group();
  for (const g of groups.values()) {
    const geo = mergeGeometries(g.geos, false);
    for (const x of g.geos) x.dispose();
    if (!geo) continue;
    const m = new THREE.Mesh(geo, g.mat);
    m.castShadow = g.cast;
    m.receiveShadow = true;
    merged.add(m);
  }
  return merged;
}

function lathe(pts: [number, number][], seg = 28) {
  return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
}
const PAWN_GEO = lathe([[0, 0], [0.52, 0], [0.55, 0.08], [0.5, 0.18], [0.3, 0.32], [0.22, 0.7], [0.3, 0.82], [0.12, 0.9], [0, 0.9]]);
const HEAD_GEO = new THREE.SphereGeometry(0.28, 28, 20);
function pawn(color: number) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.02 });
  const body = new THREE.Mesh(PAWN_GEO, m);
  const head = new THREE.Mesh(HEAD_GEO, m);
  head.position.y = 1.08;
  body.castShadow = head.castShadow = true;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.78, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  ring.name = "ring";
  g.add(body, head, ring);
  g.scale.setScalar(0.95);
  return g;
}
const PIPS: Record<number, number[][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const DIE_GEO = new RoundedBoxGeometry(1.1, 1.1, 1.1, 4, 0.18);
const PIP_GEO = new THREE.SphereGeometry(0.1, 12, 8);
/** A die with `top` facing up and every face filled. */
function die(top: number, body: THREE.Material, pip: THREE.Material) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(DIE_GEO, body);
  m.castShadow = true;
  g.add(m);
  const a = [1, 2, 3, 4, 5, 6].find((v) => v !== top && v !== 7 - top)!;
  const b = [1, 2, 3, 4, 5, 6].find((v) => v !== top && v !== 7 - top && v !== a && v !== 7 - a)!;
  const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
  const faces: [number, THREE.Vector3, THREE.Vector3, THREE.Vector3][] = [[top, Y, X, Z], [7 - top, Y.clone().negate(), X, Z], [a, X, Y, Z], [7 - a, X.clone().negate(), Y, Z], [b, Z, X, Y], [7 - b, Z.clone().negate(), X, Y]];
  for (const [v, nrm, u, w] of faces)
    for (const [i, j] of PIPS[v]) {
      const p = new THREE.Mesh(PIP_GEO, pip);
      p.position.copy(nrm).multiplyScalar(0.545).addScaledVector(u, i * 0.27).addScaledVector(w, j * 0.27);
      p.scale.set(1, 1, 1).addScaledVector(new THREE.Vector3(Math.abs(nrm.x), Math.abs(nrm.y), Math.abs(nrm.z)), -0.55);
      g.add(p);
    }
  return g;
}

function atlasTexture(labels: Opts["labels"]) {
  const c = document.createElement("canvas");
  c.width = c.height = 2048;
  const g = c.getContext("2d")!;
  for (let n = 1; n <= 63; n++) {
    const ox = ((n - 1) % 8) * 256, oy = Math.floor((n - 1) / 8) * 256;
    const sp = SPECIALS[n], goose = GEESE.includes(n);
    let bg = PAL[n % PAL.length], ink = "#3b2a1e";
    if (goose) bg = "#ffffff";
    if (sp) {
      bg = SP_COL[sp];
      ink = "#fff8ec";
    }
    if (n === 63) {
      bg = "#f2b632";
      ink = "#5a3510";
    }
    g.fillStyle = bg;
    g.fillRect(ox, oy, 256, 256);
    g.strokeStyle = "rgba(59,42,30,0.22)";
    g.lineWidth = 10;
    g.strokeRect(ox + 14, oy + 14, 228, 228);
    g.fillStyle = ink;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `700 ${sp ? 104 : 128}px Fredoka, sans-serif`;
    g.fillText(String(n), ox + 128, oy + (sp ? 108 : 132));
    const fit = (text: string, size: number, y: number, col?: string) => {
      g.font = `700 ${size}px Fredoka, sans-serif`;
      const w = g.measureText(text).width;
      if (w > 212) g.font = `700 ${Math.floor((size * 212) / w)}px Fredoka, sans-serif`;
      if (col) g.fillStyle = col;
      g.fillText(text, ox + 128, oy + y);
    };
    if (sp) fit(labels[sp], 40, 200);
    if (goose) fit(labels.goose, 30, 218, "#e58a2b");
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export async function createBoard(host: HTMLElement, o: Opts): Promise<Board> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const loadG = (url: string) => new Promise<{ scene: THREE.Group; scenes: THREE.Group[] }>((res, rej) => loader.load(url, (g) => res(g as never), undefined, rej));
  const [natKit, vilKit, gooseFile] = await Promise.all(ART.map(loadG));
  await document.fonts.load("700 40px Fredoka").catch(() => undefined);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  quietShaders(renderer);
  const baseRatio = Math.min(window.devicePixelRatio || 1, o.tier === 0 ? 1 : o.touch ? 1.5 : 2);
  let ratio = baseRatio;
  renderer.setPixelRatio(ratio);
  renderer.shadowMap.enabled = o.tier > 0;
  renderer.shadowMap.type = o.tier === 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.display = "block";
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 600);
  const resize = () => {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setSize(w, h);
    cam.aspect = w / h;
    cam.fov = w < h ? 56 : 44;
    cam.updateProjectionMatrix();
    dirty = true;
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 256;
    const g = c.getContext("2d")!;
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, "#4f93d6");
    gr.addColorStop(0.42, "#8fc3ec");
    gr.addColorStop(0.5, "#cfe6f2");
    gr.addColorStop(1, "#bfe0ea");
    g.fillStyle = gr;
    g.fillRect(0, 0, 4, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false })));
  }
  scene.fog = new THREE.Fog(0xbfe0ea, 70, 190);
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x6f8a4a, 1.1));
  const sun = new THREE.DirectionalLight(0xffe2b8, 2.6);
  sun.position.set(-30, 45, 22);
  sun.castShadow = o.tier > 0;
  const sm = o.tier === 2 && !o.touch ? 4096 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 140 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  const squares = road();
  {
    // the goal tile is bigger: set it a little further on so it never runs into 62
    const a = squares[61], b = squares[62], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz);
    b.x += (dx / l) * 0.55;
    b.z += (dz / l) * 0.55;
    b.y = hill(Math.hypot(b.x, b.z));
  }
  const START: Sq = { n: 0, x: R0 + 0.2, z: 2.6, y: hill(R0 + 0.2), a: -0.12, r: R0 };
  const at = (n: number) => (n <= 0 ? START : squares[Math.min(63, n) - 1]);
  const out = (n: number, d: number) => {
    const s = at(n), k = (s.r + d) / s.r;
    return [s.x * k, s.z * k] as const;
  };
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---- models ----
  const models: Record<string, THREE.Object3D> = {};
  for (const k of [natKit, vilKit]) for (const s of k.scenes) for (const c of s.children) models[c.name] = c;
  for (const m of Object.values(models))
    m.traverse((x) => {
      const mesh = x as THREE.Mesh;
      if (mesh.isMesh) mesh.castShadow = mesh.receiveShadow = true;
    });
  const statics = new THREE.Group();
  scene.add(statics);
  function put(name: string, x: number, y: number, z: number, s = 1, ry = 0, parent: THREE.Object3D = statics) {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    holder.rotation.y = ry;
    holder.scale.setScalar(s);
    const src = models[name];
    // keep the node's own transform: it carries the kit's quantization scale
    if (src) holder.add(src.clone(true));
    parent.add(holder);
    return holder;
  }
  const WS = 0.42;
  function house(x: number, z: number, ry: number, h: { w?: number; d?: number; storeys?: number; wall?: string; roof?: string; s?: number } = {}) {
    const w = h.w ?? 4, d = h.d ?? 4, st = h.storeys ?? 1, s = h.s ?? WS, wall = h.wall ?? "Plaster";
    const g = new THREE.Group();
    g.position.set(x, groundY(x, z) - 0.05, z);
    g.rotation.y = ry;
    g.scale.setScalar(s);
    statics.add(g);
    for (let k = 0; k < st; k++) {
      const y = k * 3.12;
      const sides: [number, number, number, number][] = [[0, d / 2, 0, w], [0, -d / 2, Math.PI, w], [w / 2, 0, Math.PI / 2, d], [-w / 2, 0, -Math.PI / 2, d]];
      sides.forEach(([cx, cz, r, len], si) => {
        for (let i = 0; i < len / 2; i++) {
          const t = -len / 2 + 1 + i * 2, px = cx + Math.cos(r) * t, pz = cz - Math.sin(r) * t;
          const door = k === 0 && si === 0 && i === 0;
          const piece = door ? `Wall_${wall}_Door_Round` : k === 0 ? (i % 2 ? `Wall_${wall}_Window_Thin_Round` : `Wall_${wall}_Straight`) : `Wall_${wall}_Window_Wide_Round`;
          put(piece, px, y, pz, 1, r, g);
          if (door) put("Door_1_Round", px - 0.52, y, pz + 0.02, 1, r, g);
        }
      });
      for (const [cx, cz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) put(wall === "Plaster" ? "Corner_Exterior_Wood" : "Corner_Exterior_Brick", (cx * w) / 2, y, (cz * d) / 2, 1, 0, g);
    }
    put(h.roof ?? `Roof_RoundTiles_${w}x${d}`, 0, st * 3.12, 0, 1, 0, g);
    put("Prop_Chimney", w / 2 - 0.9, st * 3.12 + 0.4, -d / 4, 0.8, 0, g);
  }
  function tower(x: number, z: number, storeys = 3, s = WS) {
    const g = new THREE.Group();
    g.position.set(x, groundY(x, z) - 0.05, z);
    g.scale.setScalar(s);
    statics.add(g);
    for (let k = 0; k < storeys; k++) {
      for (const [cx, cz, r] of [[0, 2, 0], [0, -2, Math.PI], [2, 0, Math.PI / 2], [-2, 0, -Math.PI / 2]] as const)
        for (const t of [-1, 1])
          put(k === 0 && r === 0 && t === -1 ? "Wall_UnevenBrick_Door_Round" : k > 0 && t === 1 ? "Wall_UnevenBrick_Window_Thin_Round" : "Wall_UnevenBrick_Straight", cx + Math.cos(r) * t, k * 3.12, cz - Math.sin(r) * t, 1, r, g);
      for (const [cx, cz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) put("Corner_Exterior_Brick", cx * 2, k * 3.12, cz * 2, 1, 0, g);
    }
    put("Roof_Tower_RoundTiles", 0, storeys * 3.12, 0, 1, 0, g);
  }
  function well(x: number, z: number, ry: number) {
    const g = new THREE.Group();
    g.position.set(x, groundY(x, z), z);
    g.rotation.y = ry;
    g.scale.setScalar(WS);
    statics.add(g);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 1.0, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x9aa1a8, roughness: 0.9, side: THREE.DoubleSide }));
    ring.position.y = 0.5;
    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.14, 8, 28), new THREE.MeshStandardMaterial({ color: 0xb7bcc0, roughness: 0.85 }));
    lip.rotation.x = Math.PI / 2;
    lip.position.y = 1.0;
    const water = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24), new THREE.MeshStandardMaterial({ color: 0x3f7fa0, roughness: 0.1 }));
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.6;
    for (const m of [ring, lip, water]) {
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    }
    for (const t of [-1, 1]) put("Corner_Exterior_Wood", t * 1.05, 0, 0, 1, 0, g).scale.set(1, 0.8, 1);
    put("Roof_Wooden_2x1", 0, 2.35, 0, 1.05, 0, g);
    put("Roof_Wooden_2x1", 0, 2.35, 0, 1.05, Math.PI, g);
    put("Bucket_Wooden_1", 0.9, 1.05, 0.5, 1.4, 0, g);
  }

  // ---- the goose ----
  const gooseSrc = gooseFile.scene;
  gooseSrc.traverse((x) => {
    const m = x as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = m.material as THREE.MeshStandardMaterial;
    if (mat?.name === "siyah") {
      // the eyes are dense spheres: swap for light ones
      m.geometry.computeBoundingBox();
      const bb = m.geometry.boundingBox!, c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
      const e = new THREE.SphereGeometry(0.5, 10, 8);
      e.scale(sz.x, sz.y, sz.z);
      e.translate(c.x, c.y, c.z);
      m.geometry = e;
    }
    m.castShadow = true;
    if (mat?.name === "govde") {
      mat.color.set(0xfff3e2);
      mat.roughness = 0.75;
    }
  });
  const gBox = new THREE.Box3().setFromObject(gooseSrc), gH = gBox.max.y - gBox.min.y;
  const wingM = new THREE.MeshStandardMaterial({ color: 0xfff3e2, roughness: 0.75, side: THREE.DoubleSide });
  const wingGeo = (() => {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0.05);
    sh.quadraticCurveTo(0.7, 0.22, 1.65, 0.0);
    sh.quadraticCurveTo(1.62, -0.2, 1.42, -0.24);
    sh.quadraticCurveTo(1.3, -0.42, 1.08, -0.4);
    sh.quadraticCurveTo(0.95, -0.6, 0.72, -0.55);
    sh.quadraticCurveTo(0.55, -0.72, 0.32, -0.62);
    sh.quadraticCurveTo(0.1, -0.6, 0, 0.05);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.025, bevelSegments: 2 });
    g.translate(0, 0, -0.025);
    return g;
  })();
  /** faces +x, feet at y = 0 */
  function makeGoose(flying = false) {
    const outer = new THREE.Group(), inner = gooseSrc.clone(true);
    const k = 2.1 / gH;
    inner.scale.setScalar(k);
    inner.position.y = -gBox.min.y * k;
    inner.rotation.y = Math.PI / 2;
    outer.add(inner);
    const wings: THREE.Group[] = [];
    if (flying)
      for (const s of [1, -1]) {
        const geo = wingGeo.clone().rotateX(-Math.PI / 2).rotateY(-Math.PI / 2);
        if (s < 0) geo.rotateX(Math.PI);
        const w = new THREE.Mesh(geo, wingM);
        w.castShadow = true;
        w.scale.setScalar(1.7);
        const piv = new THREE.Group();
        piv.position.set(-0.05, 1.05, 0.32 * s);
        piv.add(w);
        piv.userData.side = s;
        outer.add(piv);
        wings.push(piv);
      }
    outer.userData.wings = wings;
    return outer;
  }

  // ---- island ----
  {
    const RS = 90, AS = 220, v: number[] = [], ix: number[] = [], cols: number[] = [];
    const c1 = new THREE.Color("#5fae43"), c2 = new THREE.Color("#86c955"), c3 = new THREE.Color("#ecd79c");
    for (let i = 0; i <= RS; i++)
      for (let j = 0; j <= AS; j++) {
        const r = (27 * i) / RS, a = (j / AS) * Math.PI * 2, x = r * Math.cos(a), z = r * Math.sin(a);
        let y = hill(r) + 0.08 * Math.sin(x * 0.7) * Math.cos(z * 0.6);
        if (r > 24.5) y -= (r - 24.5) * 0.55;
        v.push(x, y, z);
        const k = Math.min(1, Math.max(0, 0.5 + 0.35 * Math.sin(x * 0.31 + z * 0.23) + 0.25 * Math.sin(x * 1.3 - z * 0.9) * Math.cos(z * 1.1)));
        const c = r > 24.2 ? c3 : c1.clone().lerp(c2, k);
        cols.push(c.r, c.g, c.b);
      }
    for (let i = 0; i < RS; i++)
      for (let j = 0; j < AS; j++) {
        const p = i * (AS + 1) + j, q = p + AS + 1;
        ix.push(p, p + 1, q, p + 1, q + 1, q);
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    land.receiveShadow = true;
    scene.add(land);
    const water = new THREE.Mesh(new THREE.CircleGeometry(300, 64), new THREE.MeshStandardMaterial({ color: 0x5fb3c8, roughness: 0.2, metalness: 0.1 }));
    water.rotation.x = -Math.PI / 2;
    water.position.y = -0.55;
    water.receiveShadow = true;
    scene.add(water);
  }
  {
    // tiles: two meshes (sides, and the tops from one atlas)
    const tileGeo = new RoundedBoxGeometry(2.05, 0.42, 2.05, 3, 0.14);
    const sideMat = new THREE.MeshStandardMaterial({ color: 0xb98a5e, roughness: 0.75 });
    const topMat = new THREE.MeshStandardMaterial({ map: atlasTexture(o.labels), roughness: 0.55 });
    const sides: THREE.BufferGeometry[] = [], tops: THREE.BufferGeometry[] = [];
    const mtx = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0);
    for (const s of squares) {
      const big = s.n === 63 ? 1.4 : 1;
      mtx.compose(new THREE.Vector3(s.x, s.y + 0.28, s.z), new THREE.Quaternion().setFromAxisAngle(up, s.a), new THREE.Vector3(big, 1, big));
      sides.push(tileGeo.clone().applyMatrix4(mtx));
      const t = new THREE.PlaneGeometry(1.86, 1.86);
      t.rotateX(-Math.PI / 2);
      t.translate(0, 0.212, 0);
      const uv = t.attributes.uv, cx = (s.n - 1) % 8, cy = Math.floor((s.n - 1) / 8);
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (cx + uv.getX(i)) / 8, 1 - (cy + 1 - uv.getY(i)) / 8);
      tops.push(t.applyMatrix4(mtx));
    }
    const a = new THREE.Mesh(mergeGeometries(sides), sideMat);
    a.castShadow = a.receiveShadow = true;
    const b = new THREE.Mesh(mergeGeometries(tops), topMat);
    b.receiveShadow = true;
    scene.add(a, b);
  }
  for (const n of GEESE) {
    const [x, z] = out(n, 2.0);
    const g = makeGoose();
    g.scale.setScalar(0.6);
    g.position.set(x, groundY(x, z), z);
    g.rotation.y = at(n).a + Math.PI;
    statics.add(g);
  }
  {
    const [x, z] = out(6, 3.4);
    put("Stall_Cart_Empty", x, groundY(x, z), z, WS * 1.3, at(6).a + Math.PI / 2);
    for (let k = -1; k <= 1; k++) {
      const s2 = at(6 + k), kk = (s2.r - 1.9) / s2.r;
      put("Prop_WoodenFence_Single", s2.x * kk, groundY(s2.x * kk, s2.z * kk), s2.z * kk, WS * 1.2, s2.a + Math.PI / 2);
    }
  }
  {
    const [x, z] = out(19, 3.9);
    house(x, z, -at(19).a, { storeys: 2 });
    const [bx, bz] = out(18, 2.3);
    put("Barrel", bx, groundY(bx, bz), bz, WS * 1.3);
    put("Barrel_Apples", bx + 0.5, groundY(bx, bz), bz + 0.3, WS * 1.3);
    const [tx, tz] = out(20, 2.3);
    put("Bench", tx, groundY(tx, tz), tz, WS * 1.2, at(20).a + Math.PI / 2);
  }
  {
    const [x, z] = out(31, 2.6);
    well(x, z, at(31).a);
  }
  for (let k = -2; k <= 2; k++) {
    const s2 = at(42 + k);
    for (const d of [1.9, -1.9]) {
      const kk = (s2.r + d) / s2.r;
      put("Bush_Common", s2.x * kk, groundY(s2.x * kk, s2.z * kk), s2.z * kk, 0.62, k);
    }
  }
  {
    const [x, z] = out(52, 3.0);
    tower(x, z, 2);
  }
  {
    const [x, z] = out(58, 2.4);
    for (let i = 0; i < 3; i++) put(["Rock_Medium_1", "Rock_Medium_2", "Rock_Medium_3"][i], x + (i - 1) * 0.9, groundY(x, z) - 0.15, z + (i % 2) * 0.6, 0.35, i * 2);
  }
  tower(0, 0, 4, 0.5);
  house(3.4, 2.2, 0.4, { storeys: 2, wall: "UnevenBrick" });
  house(-3.2, 2.8, -0.6);
  house(-1.5, -3.6, 2.8, { storeys: 2 });
  house(3.1, -2.4, 2.2, { wall: "UnevenBrick" });
  house(24.6, 6.5, 2.2, { w: 4, d: 6, roof: "Roof_RoundTiles_4x6", s: 0.4 });
  house(-23.8, -8, 1.2, { s: 0.4 });
  house(-6, 25.5, 0.2, { s: 0.38 });
  const freeAt = (x: number, z: number, d: number) => squares.every((s) => Math.hypot(s.x - x, s.z - z) > d) && Math.hypot(x, z) > 6.8 && Math.hypot(x - START.x, z - START.z) > 2.4;
  const trees = ["CommonTree_3", "CommonTree_4", "CommonTree_5", "CommonTree_1", "Pine_1", "Pine_2"];
  const small = ["Bush_Common_Flowers", "Bush_Common", "Flower_3_Group", "Flower_4_Group", "Grass_Common_Short", "Grass_Common_Tall", "Mushroom_Common", "Fern_1"];
  const rocks = ["Rock_Medium_1", "Rock_Medium_2", "Rock_Medium_3"];
  // Low-end devices keep the same layout (rnd is drawn the same) but place fewer far props.
  const keepTree = o.tier === 0 ? 0.6 : 1, keepSmall = o.tier === 0 ? 0.35 : o.touch ? 0.7 : 1;
  const keep = (i: number, k: number) => k >= 1 || ((i * 2654435761) >>> 0) % 1000 < k * 1000;
  for (let i = 0; i < 560; i++) {
    const r = 6.5 + rnd() * 19, a = rnd() * Math.PI * 2, x = r * Math.cos(a), z = r * Math.sin(a), roll = rnd();
    if (roll < 0.26) {
      if (freeAt(x, z, 3.6)) {
        const n = trees[(rnd() * trees.length) | 0], sc = rnd(), turn = rnd();
        if (keep(i, keepTree)) put(n, x, groundY(x, z) - 0.1, z, 0.28 + sc * 0.12, turn * 6);
      }
    } else if (roll < 0.36) {
      if (freeAt(x, z, 2.6)) put(rocks[(rnd() * 3) | 0], x, groundY(x, z) - 0.1, z, 0.32 + rnd() * 0.2, rnd() * 6);
    } else if (freeAt(x, z, 1.6)) {
      const n = small[(rnd() * small.length) | 0], sc = rnd(), turn = rnd();
      if (keep(i, keepSmall)) put(n, x, groundY(x, z), z, n === "Fern_1" ? 0.5 : n === "Mushroom_Common" ? 0.9 : 0.45 + sc * 0.2, turn * 6);
    }
  }
  const grass = o.tier === 0 ? 0 : o.touch ? 260 : 420;
  for (let i = 0; i < grass; i++) {
    const r = 6.5 + rnd() * 19.5, a = rnd() * Math.PI * 2, x = r * Math.cos(a), z = r * Math.sin(a);
    if (freeAt(x, z, 1.4)) put(rnd() < 0.8 ? "Grass_Common_Short" : "Grass_Wispy_Short", x, groundY(x, z), z, 0.35 + rnd() * 0.2, rnd() * 6);
  }
  for (const [n, d, k] of [[9, 2.4, "FarmCrate_Apple"], [12, 2.6, "Crate_Wooden"], [24, 2.4, "Barrel"], [36, 2.3, "Crate_Wooden"], [47, 2.3, "Barrel_Apples"]] as const) {
    const [x, z] = out(n, d);
    put(k, x, groundY(x, z), z, WS * (k === "FarmCrate_Apple" ? 2.2 : 1.3), rnd() * 6);
  }
  {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xdfeaf2, emissiveIntensity: 0.35 });
    for (const [x, z, s] of [[-14, 34, 1.4], [32, -14, 1.2], [6, -36, 1.3], [-34, 9, 1.1]] as const) {
      const g = new THREE.Group();
      for (let i = 0; i < 7; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(1 + rnd() * 0.9, 16, 12), m);
        b.position.set((i - 3) * 1.1, rnd() * 0.6, (rnd() - 0.5) * 1.2);
        b.scale.y = 0.7;
        g.add(b);
      }
      g.position.set(x, 24 + rnd() * 5, z);
      g.scale.setScalar(s);
      statics.add(g);
    }
  }
  const merged = mergeStatic(statics);
  scene.remove(statics);
  scene.add(merged);

  // ---- pieces and animation ----
  const dieBody = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.35 });
  const pipMat = new THREE.MeshStandardMaterial({ color: 0xd8352b, roughness: 0.4 });
  let pawns: THREE.Group[] = [];
  let pos: number[] = [];
  let active: number | null = null;
  let dice: THREE.Group[] = [];
  let following: THREE.Object3D | null = null, overview = false, dirty = true;
  const focus = new THREE.Vector3(R0, 0, 0);
  const camPos = new THREE.Vector3(44, 34, 0), camLook = new THREE.Vector3();
  const tasks = new Set<(dt: number) => boolean>();
  const board: Board = {
    speed: 1,
    setPlayers(colors, p) {
      for (const x of pawns) scene.remove(x);
      pawns = colors.map((c) => pawn(c));
      for (const x of pawns) scene.add(x);
      pos = [...p];
      settle();
    },
    snap(p) {
      pos = [...p];
      settle();
    },
    setActive(p) {
      active = p;
      pawns.forEach((x, i) => (((x.getObjectByName("ring") as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = i === p ? 0.85 : 0));
      if (p !== null && pawns[p]) focus.copy(pawns[p].position);
    },
    async dice(p, d, onClack) {
      for (const x of dice) scene.remove(x);
      dice = d.map((n) => {
        const x = die(n, dieBody, pipMat);
        x.scale.setScalar(0.9);
        scene.add(x);
        return x;
      });
      // land flat on the road's own squares just ahead: no hill, rocks or bushes to sink into
      // side by side across one square a little ahead (near the end both used to land on 62, one inside the other)
      const t = at(Math.max(1, Math.min(63, pos[p] + 2)));
      const across = new THREE.Vector3(Math.cos(t.a), 0, -Math.sin(t.a)); // the road's sideways direction at that square
      const gap = t.n === 63 ? 0.75 : 0.56;
      const ends = dice.map((_, i) => new THREE.Vector3(t.x, t.y + 0.49 + 0.5, t.z).addScaledVector(across, i ? gap : -gap));
      const s = at(Math.max(1, pos[p] + 2)), inward = new THREE.Vector3(-s.x, 0, -s.z).normalize();
      const starts = ends.map((e) => e.clone().add(new THREE.Vector3(-inward.x * 3, 5, -inward.z * 3)));
      const spin = dice.map(() => new THREE.Euler(Math.random() * 9 + 6, Math.random() * 6, Math.random() * 9 + 6));
      const yaw = dice.map(() => Math.random() * Math.PI * 2);
      let clacks = 0;
      await anim(900, (t) => {
        const k = ease(t);
        dice.forEach((x, i) => {
          x.position.lerpVectors(starts[i], ends[i], k);
          x.position.y += Math.abs(Math.sin(t * Math.PI * 2.2)) * (1 - t) * 1.6;
          const r = 1 - k;
          x.rotation.set(spin[i].x * r, yaw[i] + spin[i].y * r, spin[i].z * r);
        });
        if (t > 0.3 * (clacks + 1) && clacks < 3) {
          clacks++;
          onClack();
        }
      });
    },
    async clearDice() {
      const ds = dice;
      dice = [];
      if (!ds.length) return;
      await anim(220, (t) => ds.forEach((x) => x.scale.setScalar(0.9 * (1 - t))));
      for (const x of ds) scene.remove(x);
    },
    async walk(p, to, onHop) {
      const dir = to > pos[p] ? 1 : -1;
      let i = 0;
      while (pos[p] !== to) {
        const x = pawns[p], a = x.position.clone(), next = pos[p] + dir;
        const b = slotFor(p, next);
        await anim(230, (t) => {
          x.position.lerpVectors(a, b, t);
          x.position.y += Math.sin(t * Math.PI) * 0.9;
          const sq = 1 + 0.15 * Math.sin(t * Math.PI);
          x.scale.set(0.95 / Math.sqrt(sq), 0.95 * sq, 0.95 / Math.sqrt(sq));
        });
        pos[p] = next;
        x.scale.setScalar(0.95);
        onHop(i++);
      }
      settle();
    },
    async jump(p, to, height) {
      const x = pawns[p], a = x.position.clone(), b = slotFor(p, to), n = Math.abs(to - pos[p]);
      await anim(650 + n * 25, (u) => {
        const t = ease(u);
        x.position.lerpVectors(a, b, t);
        x.position.y += Math.sin(t * Math.PI) * height;
      });
      pos[p] = to;
      settle();
    },
    async goose(p, to, onFlap) {
      const g = makeGoose(true);
      g.scale.setScalar(0.85);
      scene.add(g);
      const x = pawns[p], start = x.position.clone(), end = slotFor(p, to);
      const s0 = at(pos[p]), s1 = at(to);
      const head = Math.atan2(-(s1.z - s0.z), s1.x - s0.x);
      g.rotation.y = head;
      following = g;
      const wings = g.userData.wings as THREE.Group[];
      let clock = 0, flaps = 0;
      const flap = () => {
        for (const w of wings) w.rotation.x = -w.userData.side * (0.5 + 0.55 * Math.sin(clock));
        const n = Math.floor(clock / (Math.PI * 2));
        if (n > flaps) {
          flaps = n;
          onFlap();
        }
      };
      const lift = new THREE.Vector3(0, 1.45, 0);
      const inFrom = start.clone().add(new THREE.Vector3(-Math.cos(head) * 6, 5, Math.sin(head) * 6));
      await anim(600, (t) => {
        clock += 0.4;
        flap();
        g.position.lerpVectors(inFrom, start.clone().add(lift), ease(t));
      });
      const dist = Math.hypot(s1.x - s0.x, s1.z - s0.z);
      await anim(900 + dist * 90, (u) => {
        const t = ease(u);
        clock += 0.35;
        flap();
        const q = new THREE.Vector3().lerpVectors(start, end, t);
        q.y += Math.sin(t * Math.PI) * (3.2 + dist * 0.15);
        x.position.copy(q);
        g.position.copy(q).add(lift);
      });
      pos[p] = to;
      settle();
      following = null;
      const away = g.position.clone();
      await anim(700, (t) => {
        clock += 0.4;
        flap();
        g.position.copy(away).add(new THREE.Vector3(Math.cos(head) * 8 * t, 6 * t, -Math.sin(head) * 8 * t));
      });
      scene.remove(g);
    },
    async cheer(p) {
      const x = pawns[p], y0 = x.position.y;
      await anim(900, (t) => (x.position.y = y0 + Math.abs(Math.sin(t * Math.PI * 3)) * 1.2));
      x.position.y = y0;
    },
    setOverview(on) {
      overview = on;
    },
    render: () => (dirty = true),
    dispose() {
      disposed = true;
      renderer.setAnimationLoop(null);
      ro.disconnect();
      scene.traverse((x) => {
        const m = x as THREE.Mesh;
        if (m.isMesh) {
          m.geometry.dispose();
          for (const mat of ([] as THREE.Material[]).concat(m.material)) {
            for (const v of Object.values(mat)) if ((v as THREE.Texture)?.isTexture) (v as THREE.Texture).dispose();
            mat.dispose();
          }
        }
      });
      releaseGL(renderer);
      renderer.domElement.remove();
    },
  };
  function slotFor(p: number, sq: number) {
    const here = pos.map((q, i) => (i === p ? sq : q)).map((q, i) => [q, i] as const).filter(([q]) => q === sq).map(([, i]) => i);
    const s = at(sq), i = here.indexOf(p);
    if (here.length < 2) return new THREE.Vector3(s.x, s.y + 0.49, s.z);
    const ang = s.a + (i / here.length) * Math.PI * 2 + 0.6;
    return new THREE.Vector3(s.x + Math.cos(ang) * 0.45, s.y + 0.49, s.z + Math.sin(ang) * 0.45);
  }
  function settle() {
    pawns.forEach((x, i) => x.position.copy(slotFor(i, pos[i])));
    dirty = true;
  }
  function anim(ms: number, f: (t: number) => void) {
    return new Promise<void>((res) => {
      if (disposed) return res();
      let e = 0;
      tasks.add((dt) => {
        e += dt * board.speed;
        const t = Math.min(1, e / ms);
        f(t);
        if (t >= 1) {
          res();
          return false;
        }
        return true;
      });
    });
  }
  function desired(): [THREE.Vector3, THREE.Vector3] {
    const portrait = host.clientWidth < host.clientHeight;
    if (overview || active === null || !pawns.length) return [new THREE.Vector3(24, 36, 36).multiplyScalar(portrait ? 1.35 : 1), new THREE.Vector3(0, 0.5, 0)];
    const f = following ? following.position : focus;
    const r = Math.max(4, Math.hypot(f.x, f.z)), th = Math.atan2(-f.z, f.x);
    // outside the ring, a little back along the road, looking ahead and in
    const back = th - 0.32, ahead = th + 0.28;
    return [new THREE.Vector3((r + 6.5) * Math.cos(back), f.y + 8.5, -(r + 6.5) * Math.sin(back)), new THREE.Vector3((r - 1.5) * Math.cos(ahead), f.y - 0.6, -(r - 1.5) * Math.sin(ahead))];
  }

  // ---- frame loop ----
  let disposed = false, last = performance.now(), introT = 0, slow = 0, fast = 0;
  resize();
  renderer.compile(scene, cam);
  renderer.setAnimationLoop((now) => {
    if (disposed) return;
    const raw = Math.min(300, now - last);
    last = now;
    for (const t of [...tasks]) if (!t(raw)) tasks.delete(t);
    const [p, l] = desired();
    if (!pawns.length) {
      // slow orbit behind the start card
      introT += raw * 0.00005;
      camPos.set(Math.cos(introT) * 44, 34, Math.sin(introT) * 44);
      camLook.set(0, 1, 0);
    } else {
      if (!following && active !== null && pawns[active]) focus.lerp(pawns[active].position, 1 - Math.pow(0.002, raw / 1000));
      const k = 1 - Math.pow(0.04, raw / 1000);
      camPos.lerp(p, k);
      camLook.lerp(l, k);
    }
    for (const x of pawns) (x.getObjectByName("ring") as THREE.Mesh).rotation.z += raw * 0.002;
    cam.position.copy(camPos);
    cam.lookAt(camLook);
    renderer.render(scene, cam);
    dirty = false;
    // the frame watch only lowers the resolution (never swaps materials mid-game)
    if (raw > 45) slow++;
    else if (raw < 25) fast++;
    if (slow > 40 && ratio > 0.75) {
      ratio = Math.max(0.75, ratio * 0.8);
      renderer.setPixelRatio(ratio);
      resize();
      slow = 0;
      o.onSlow?.();
    }
    if (fast > 600) {
      slow = 0;
      fast = 0;
    }
  });
  void dirty;
  return board;
}
