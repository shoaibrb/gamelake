/**
 * Tower Defense's 3D board (three.js, loaded with import() after the start card): the hex island built from the KayKit CC0
 * kit (one merged mesh for everything that never moves), towers, skeletons with their own animations, knights, shots and
 * effects, plus the clock that runs the engine at a fixed 30 steps a second. The page (TowerDefense.tsx) draws every HUD
 * and card and talks to this through `TDGame`.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { quietShaders, releaseGL } from "../shared/gl";
import type { Tier } from "../shared/gpuTier";
import { tdSound } from "./audio";
import {
  STEP, TOWERS, biomeOf, built, hillReach, buildTower, cellKey, centre, newGame, sell, sendWave, step, tick, upgrade, wavesIn,
  type Diff, type EnemyKind, type Ev, type State, type TowerKind,
} from "./engine";
import { MAPS } from "./maps";
import type { Act } from "./live";

/** Engine units → world: the KayKit hexes are 2 wide, so neighbours sit 2 apart. */
const S = 2;
const COLS = 15;
const ROWS = 11;

// which edges (0 E, 1 NE, 2 NW, 3 W, 4 SW, 5 SE) each tile's road / river / water reaches, measured off the models
// off their textures; a tile turned by k × 60° moves edge e to (e + k) % 6
const ROAD: Record<string, number[]> = {
  hex_road_A: [0, 3], hex_road_B: [1, 3], hex_road_C: [2, 3], hex_road_D: [1, 3, 5], hex_road_E: [0, 1, 3], hex_road_F: [0, 3, 5],
  hex_road_G: [2, 3, 4], hex_road_H: [0, 2, 3, 4], hex_road_M: [3],
};
const RIVER: Record<string, number[]> = { hex_river_A: [0, 3], hex_river_B: [1, 3], hex_river_C: [2, 3], hex_river_D: [1, 3, 5], hex_river_E: [0, 1, 3], hex_river_F: [0, 3, 5] };
const COAST: Record<string, number[]> = { hex_coast_A: [5], hex_coast_B: [4, 5], hex_coast_C: [0, 4, 5] };

function fit(table: Record<string, number[]>, want: number[]): [string, number] | null {
  const w = [...want].sort().join();
  for (const [name, edges] of Object.entries(table))
    for (let k = 0; k < 6; k++)
      if (edges.map((e) => (e + k) % 6).sort().join() === w) return [name, k];
  return null;
}
const dirTo = (a: [number, number], b: [number, number]) => {
  for (let d = 0; d < 6; d++) {
    const [c, r] = step(a[0], a[1], d);
    if (c === b[0] && r === b[1]) return d;
  }
  return -1;
};

export type TowerInfo = { id: number; kind: TowerKind; lvl: number; col: number; row: number };
export type Snapshot = {
  gold: number; lives: number; maxLives: number; wave: number; waves: number; next: number; over: State["over"];
  killed: number; tick: number; enemies: number; speed: number; paused: boolean;
};
export type Host = {
  tier: Tier;
  touch: boolean;
  /** Called about ten times a second with the numbers the HUD shows. */
  onSnap: (s: Snapshot) => void;
  /** A tap on the board: a free hex, a tower, or nothing. */
  onTap: (t: { col: number; row: number; tower: TowerInfo | null; buildable: boolean } | null) => void;
  /** Gold popping out of a fallen skeleton, at a screen point. */
  onGold: (x: number, y: number, n: number) => void;
  onEnd: (s: State) => void;
  /** Frames are too slow: the game lowered its resolution and wants a lower level saved. */
  onSlow?: (t: Tier) => void;
  /** Room the page's HUD covers (px), so the camera keeps the board clear of it. */
  insets: () => { top: number; bottom: number; left: number; right: number };
};

/** Each biome repaints a few swatches of the kit's colour sheet (8 × 4 swatches, each a top-to-bottom gradient) and sets the sea,
 *  the light and the scenery round the map. Swatches: grass 0,2 · leaves 1,2 · rock 2,2 · road/sand 3,2 + 4,2 · water 1,1 · hill earth 2,1. */
type Biome = ReturnType<typeof biomeOf>;
type Look = { swatch: Record<string, [string, string]>; sea: string; sky: [number, number, number]; sun: [number, number]; snow?: boolean; rocky?: boolean };
const LOOKS: Record<Biome, Look | null> = {
  meadow: null,
  frost: {
    swatch: {
      "0,2": ["#f7fafd", "#c3d4e3"],
      "1,2": ["#4d7f74", "#1c3a3a"],
      "1,1": ["#bfe6f6", "#4f93c2"],
      "3,2": ["#9a8f82", "#675d52"],
      "4,2": ["#d9d3c8", "#a99e8b"],
      "2,1": ["#8f8a92", "#4d4a55"],
      "2,2": ["#c7d3de", "#6f7f8f"],
    },
    sea: "#5d9cc8",
    sky: [0xeaf4ff, 0x6c7f95, 1.35],
    sun: [0xf2f6ff, 2.0],
    snow: true,
  },
  high: {
    swatch: {
      "0,2": ["#93a160", "#5d6a3a"],
      "1,2": ["#e08a3a", "#8c3118"],
      "1,1": ["#4fa3a6", "#1b4c5d"],
      "3,2": ["#8f6448", "#5b3c27"],
      "4,2": ["#e2c49a", "#a9875d"],
      "2,1": ["#9c6a4a", "#5a3a28"],
      "2,2": ["#b5a597", "#6b5c50"],
    },
    sea: "#2d6f82",
    sky: [0xfff0dc, 0x5a4a3a, 1.25],
    sun: [0xffd3a0, 2.4],
    rocky: true,
  },
};
const hex = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
export type TDGame = {
  start: (map: number, diff: Diff, endless?: boolean) => void;
  state: () => State | null;
  build: (col: number, row: number, kind: TowerKind) => boolean;
  upgrade: (id: number) => boolean;
  sell: (id: number) => boolean;
  sendWave: () => boolean;
  setSpeed: (x: number) => void;
  setPaused: (p: boolean) => void;
  /** The hex under the finger gets a ring; a tower kind shows its range and a ghost. */
  select: (cell: { col: number; row: number } | null, kind?: TowerKind | null) => void;
  /** Hops' hint: a soft gold column over a hex. */
  hint: (cell: { col: number; row: number } | null) => void;
  resize: () => void;
  dispose: () => void;
  /** Online: the table runs the game. Actions go to `send` instead of the local copy, and the page hands over each new copy. */
  remote: (send: ((a: Act) => void) | null) => void;
  /** The start card's backdrop: a map on its own, no game. */
  show: (map: number) => void;
  /** `fresh` = a new game (another map, or Play again): the old towers and skeletons go. */
  adopt: (s: State, ev: Ev[], fresh: boolean) => void;
};

const KIT = "/towerdefense/kit.glb";
const UNITS: Record<"minion" | "warrior" | "rogue" | "mage" | "knight", string> = {
  minion: "/towerdefense/minion.glb", warrior: "/towerdefense/warrior.glb", rogue: "/towerdefense/rogue.glb",
  mage: "/towerdefense/mage.glb", knight: "/towerdefense/knight.glb",
};
export const ART = [KIT, ...Object.values(UNITS)];

type Part = { geo: THREE.BufferGeometry; mat: THREE.Material; m: THREE.Matrix4 };
type Unit = { root: THREE.Object3D; clips: Map<string, THREE.AnimationClip>; height: number };

/** A quantized (normalised int) geometry as plain floats, so it can be transformed and merged. */
const KEEP = new Set(["position", "normal", "uv", "skinIndex", "skinWeight"]);
function floatGeo(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(g.attributes)) {
    if (!KEEP.has(name)) continue;
    const at = a as THREE.BufferAttribute; // may be interleaved after meshopt: always read through getComponent
    if (name === "skinIndex") {
      out.setAttribute(name, new THREE.Uint16BufferAttribute(Array.from({ length: at.count * at.itemSize }, (_, i) => at.getComponent(Math.floor(i / at.itemSize), i % at.itemSize)), at.itemSize));
      continue;
    }
    const arr = new Float32Array(at.count * at.itemSize);
    for (let i = 0; i < at.count; i++)
      for (let k = 0; k < at.itemSize; k++) {
        const raw = at.getComponent(i, k);
        arr[i * at.itemSize + k] = raw; // getComponent already undoes normalisation
      }
    out.setAttribute(name, new THREE.BufferAttribute(arr, at.itemSize));
  }
  if (g.index) out.setIndex(Array.from(g.index.array as ArrayLike<number>));
  else out.setIndex(Array.from({ length: out.getAttribute("position").count }, (_, i) => i));
  // every merged geometry needs the same attributes
  const n = out.getAttribute("position").count;
  if (!out.getAttribute("normal")) out.computeVertexNormals();
  if (!out.getAttribute("uv")) out.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return out;
}

/** One unit's parts merged into a single skinned mesh (two draw calls with the glowing eyes), so forty skeletons stay cheap. */
export function prepUnit(g: { scene: THREE.Group; animations: THREE.AnimationClip[] }, id: string): Unit {
  const root = g.scene;
  root.updateMatrixWorld(true);
  const skinned: THREE.SkinnedMesh[] = [];
  const rigid: THREE.Mesh[] = [];
  root.traverse((o) => {
    const m = o as THREE.SkinnedMesh;
    if (m.isSkinnedMesh) skinned.push(m);
    else if ((o as THREE.Mesh).isMesh) rigid.push(o as THREE.Mesh);
  });
  // the knight carries one sword and the round shield; the pack's other weapons stay hidden
  for (const m of rigid) m.visible = id !== "knight" || /^(1H_Sword|Round_Shield|Knight_Helmet|Knight_Cape)$/.test(m.name);
  for (const m of rigid) if (m.visible) m.castShadow = true;
  const bones: THREE.Bone[] = [];
  const inverses: THREE.Matrix4[] = [];
  const index = new Map<THREE.Bone, number>();
  for (const sm of skinned)
    sm.skeleton.bones.forEach((b, k) => {
      if (index.has(b)) return;
      index.set(b, bones.length);
      bones.push(b);
      inverses.push(sm.skeleton.boneInverses[k].clone());
    });
  const holder = skinned[0].parent!;
  // the loader binds each part with its own bind matrix (usually all the same): bring every part into the first's
  const bind0 = skinned[0].bindMatrix.clone();
  const toFirst = new THREE.Matrix4().copy(bind0).invert();
  const mats: THREE.Material[] = [];
  const geos = skinned.map((sm) => {
    const geo = floatGeo(sm.geometry);
    const si = geo.getAttribute("skinIndex") as THREE.BufferAttribute;
    for (let v = 0; v < si.count; v++)
      for (let k = 0; k < 4; k++) si.setComponent(v, k, index.get(sm.skeleton.bones[si.getComponent(v, k)])!);
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(toFirst, sm.bindMatrix));
    const mat = sm.material as THREE.Material;
    let mi = mats.indexOf(mat);
    if (mi < 0) mi = mats.push(mat) - 1;
    geo.userData.mi = mi;
    return geo;
  });
  // group by material so the merge gives one draw call per material
  const byMat = mats.map((_, mi) => mergeGeometries(geos.filter((g2) => g2.userData.mi === mi)));
  const merged = mergeGeometries(byMat, true);
  const mesh = new THREE.SkinnedMesh(merged, mats);
  mesh.castShadow = false;
  mesh.frustumCulled = false;
  mesh.position.copy(skinned[0].position);
  mesh.quaternion.copy(skinned[0].quaternion);
  mesh.scale.copy(skinned[0].scale);
  holder.add(mesh);
  mesh.bind(new THREE.Skeleton(bones, inverses), bind0);
  for (const sm of skinned) sm.removeFromParent();
  const box = new THREE.Box3().setFromObject(root);
  return { root, clips: new Map(g.animations.map((c) => [c.name, c])), height: box.max.y - box.min.y };
}

export async function mountTD(el: HTMLElement, host: Host): Promise<TDGame> {
  const renderer = new THREE.WebGLRenderer({ antialias: host.tier > 0, powerPreference: "high-performance" });
  quietShaders(renderer);
  const maxRatio = host.tier === 2 ? 2 : host.tier === 1 ? 1.5 : 1;
  let ratio = Math.min(window.devicePixelRatio || 1, maxRatio, host.touch ? 1.75 : 2);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = host.tier > 0;
  renderer.shadowMap.type = host.tier === 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // the sea round the island runs into the background: same colour as the water tiles after tone mapping
  // the look follows the map's world (biomeOf): `setLook` repaints the sea, the light and the colour sheet when the map changes
  let look: Look | null = null;
  let snow: THREE.Points | null = null;
  const SKY = new THREE.Color("#107db7");
  scene.background = SKY;
  scene.fog = new THREE.Fog(SKY, 60, 120);
  const hemi = new THREE.HemisphereLight(0xe8f4ff, 0x4a5a3a, 1.25);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff6ea, 2.3);
  sun.castShadow = host.tier > 0;
  sun.shadow.mapSize.set(host.tier === 2 ? 2048 : 1024, host.tier === 2 ? 2048 : 1024);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 90 });
  sun.shadow.bias = -0.0005;
  scene.add(sun, sun.target);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 220);

  // ---- assets -------------------------------------------------------------------------------------
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [kitG, ...unitG] = await Promise.all([loader.loadAsync(KIT), ...Object.values(UNITS).map((u) => loader.loadAsync(u))]);
  kitG.scene.updateMatrixWorld(true);
  const parts = new Map<string, Part[]>();
  for (const node of kitG.scene.children) {
    const list: Part[] = [];
    // every model sits at the kit's origin; its node's own move and scale undo the mesh quantization, so they stay
    const inv = new THREE.Matrix4();
    node.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      list.push({ geo: floatGeo(m.geometry), mat: m.material as THREE.Material, m: new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld) });
    });
    // a model's own spot on the kit sheet doesn't matter: it is placed by the board
    parts.set(node.name.split("~")[0], [...(parts.get(node.name.split("~")[0]) ?? []), ...list]);
  }
  const kitMat = (parts.get("hex_grass")![0].mat as THREE.MeshStandardMaterial);
  kitMat.roughness = 0.85;
  // a biome repaints its swatches of the colour sheet (made once per biome, then swapped in)
  const sheet0 = kitMat.map!;
  const sheets = new Map<Biome, THREE.Texture>();
  const sheetFor = (bi: Biome): THREE.Texture => {
    const lk = LOOKS[bi];
    if (!lk || !sheet0.image) return sheet0;
    const had = sheets.get(bi);
    if (had) return had;
    const look = lk;
    const kitMap = sheet0;
    const img = kitMap.image as CanvasImageSource & { width: number; height: number };
    const cv = document.createElement("canvas");
    cv.width = img.width;
    cv.height = img.height;
    const cx2 = cv.getContext("2d")!;
    cx2.drawImage(img, 0, 0);
    const sw = cv.width / 8, sh = cv.height / 4;
    for (const [key, [top, bot]] of Object.entries(look.swatch)) {
      const [i, j] = key.split(",").map(Number);
      const gr = cx2.createLinearGradient(0, j * sh, 0, (j + 1) * sh);
      gr.addColorStop(0, `rgb(${hex(top).join(",")})`);
      gr.addColorStop(1, `rgb(${hex(bot).join(",")})`);
      cx2.fillStyle = gr;
      cx2.fillRect(i * sw, j * sh, sw, sh);
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.flipY = kitMap.flipY;
    tex.colorSpace = kitMap.colorSpace;
    tex.magFilter = kitMap.magFilter;
    tex.minFilter = kitMap.minFilter;
    tex.anisotropy = kitMap.anisotropy;
    sheets.set(bi, tex);
    return tex;
  };
  const setLook = (bi: Biome) => {
    look = LOOKS[bi];
    SKY.set(look?.sea ?? "#107db7");
    hemi.color.setHex(look?.sky[0] ?? 0xe8f4ff);
    hemi.groundColor.setHex(look?.sky[1] ?? 0x4a5a3a);
    hemi.intensity = look?.sky[2] ?? 1.25;
    sun.color.setHex(look?.sun[0] ?? 0xfff6ea);
    sun.intensity = look?.sun[1] ?? 2.3;
    const map = sheetFor(bi);
    if (kitMat.map !== map) {
      kitMat.map = map; // same sampler slot: no new shader program
    }
    if (snow) snow.visible = !!look?.snow;
  };
  const g0 = parts.get("hex_grass")![0];
  const grassBox = new THREE.Box3().setFromBufferAttribute(g0.geo.clone().applyMatrix4(g0.m).getAttribute("position") as THREE.BufferAttribute);
  const TOP = grassBox.max.y;
  /** A kit model as its own object (towers, props that move). */
  const model = (name: string) => {
    const g = new THREE.Group();
    for (const p of parts.get(name) ?? []) {
      const mesh = new THREE.Mesh(p.geo, p.mat);
      mesh.applyMatrix4(p.m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      g.add(mesh);
    }
    return g;
  };

  const units = {} as Record<keyof typeof UNITS, Unit>;
  Object.keys(UNITS).forEach((id, i) => (units[id as keyof typeof UNITS] = prepUnit(unitG[i], id)));

  // ---- shared bits ---------------------------------------------------------------------------------------
  const world = (ex: number, ey: number) => new THREE.Vector3(ex * S, TOP, ey * S);
  const board = new THREE.Group();
  scene.add(board);
  const dynamic = new THREE.Group();
  scene.add(dynamic);

  // blob shadows under everything that walks (instanced: one draw call)
  const BLOBS = 160;
  const blobTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, "rgba(0,0,0,0.42)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const blobs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }), BLOBS);
  blobs.frustumCulled = false;
  scene.add(blobs);

  // health bars: a dark back and a coloured fill, both instanced, turned to the camera
  const BARS = 120;
  const barBack = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 0.13), new THREE.MeshBasicMaterial({ color: 0x1b2236, depthTest: false, transparent: true, opacity: 0.85 }), BARS);
  const barFill = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 0.09).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ depthTest: false, transparent: true }), BARS);
  barBack.renderOrder = 10;
  barFill.renderOrder = 11;
  barBack.frustumCulled = barFill.frustumCulled = false;
  barFill.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(BARS * 3), 3);
  scene.add(barBack, barFill);

  // shots: arrows, stones, magic bolts (instanced), and puffs where they land
  const SHOTS = 80;
  const arrows = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.05, 0.62), new THREE.MeshLambertMaterial({ color: 0x6b4a2b }), SHOTS);
  const stones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.26, 1), new THREE.MeshLambertMaterial({ color: 0x8d8a86 }), SHOTS);
  const bolts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 12, 8), new THREE.MeshBasicMaterial({ color: 0xc89bff }), SHOTS);
  for (const m of [arrows, stones, bolts]) {
    m.frustumCulled = false;
    m.castShadow = host.tier > 0;
    scene.add(m);
  }
  const PUFFS = 60;
  const puffTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, "rgba(255,255,255,0.95)");
    gr.addColorStop(0.5, "rgba(255,255,255,0.45)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const puffs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, vertexColors: false }), PUFFS);
  puffs.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 3), 3);
  puffs.frustumCulled = false;
  puffs.renderOrder = 5;
  scene.add(puffs);
  type Puff = { x: number; y: number; z: number; t: number; life: number; size: number; color: THREE.Color; rise: number };
  const puffList: Puff[] = [];
  const addPuff = (p: Omit<Puff, "t">) => {
    if (puffList.length >= PUFFS) puffList.shift();
    puffList.push({ ...p, t: 0 });
  };

  // selection: a gold hex ring, the range disc, a see-through ghost of the tower to build
  const hexRing = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.02, 6, 1).rotateX(-Math.PI / 2).rotateY(Math.PI / 6), new THREE.MeshBasicMaterial({ color: 0xf2c14e, transparent: true, opacity: 0.95, depthWrite: false }));
  const rangeDisc = new THREE.Mesh(new THREE.CircleGeometry(1, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd36e, transparent: true, opacity: 0.13, depthWrite: false }));
  const rangeRing = new THREE.Mesh(new THREE.RingGeometry(0.975, 1, 96).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd36e, transparent: true, opacity: 0.9, depthWrite: false }));
  const hintCol = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 6, 6, 1, true).rotateY(Math.PI / 6), new THREE.MeshBasicMaterial({ color: 0xf2c14e, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
  for (const m of [hexRing, rangeDisc, rangeRing, hintCol]) {
    m.visible = false;
    m.renderOrder = 4;
    scene.add(m);
  }
  let ghost: THREE.Group | null = null;
  const ghostMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false });

  // ---- the board ------------------------------------------------------------------------------------------
  let st: State | null = null;
  let mapIdx = -1;
  let hillY = new Map<number, number>();
  const TOWER_MODEL: Record<TowerKind, string> = {
    archer: "building_tower_A_blue", catapult: "building_tower_catapult_blue", mage: "building_tower_B_blue", knights: "building_barracks_blue",
  };

  function buildBoard(mi: number) {
    setLook(biomeOf(mi));
    for (const c of [...board.children]) {
      board.remove(c);
      c.traverse((o) => (o as THREE.Mesh).isMesh && (o as THREE.Mesh).geometry.dispose());
    }
    const def = MAPS[mi];
    const b = built(mi);
    let seed = mi * 9973 + 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const land: THREE.BufferGeometry[] = [];
    const water: THREE.BufferGeometry[] = [];
    const put = (name: string, x: number, y: number, z: number, rot = 0, s = 1, into = land) => {
      const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(s, s, s));
      for (const p of parts.get(name) ?? []) into.push(p.geo.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(m, p.m)));
    };
    const ch = (c: number, r: number) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? def.grid[r][c] : null);
    // road edges per cell (from each lane's neighbours; the gate's edge points off the map, the last cell's to the castle)
    const roadEdges = new Map<number, Set<number>>();
    const addEdge = (c: number, r: number, d: number) => {
      const k = cellKey(c, r);
      if (!roadEdges.has(k)) roadEdges.set(k, new Set());
      roadEdges.get(k)!.add(d);
    };
    const outside: [number, number, number][] = []; // road cells beyond the map edge: col, row, edge pair dir
    for (const l of b.lanes) {
      const cells = l.cells;
      for (let i = 0; i < cells.length; i++) {
        const [c, r] = cells[i];
        if (i > 0) addEdge(c, r, dirTo(cells[i], cells[i - 1]));
        if (i < cells.length - 1) addEdge(c, r, dirTo(cells[i], cells[i + 1]));
      }
      const last = cells[cells.length - 1];
      addEdge(last[0], last[1], dirTo(last, def.castle));
      // the road runs on out of the map, two hexes, the way the skeletons come in
      const back = dirTo(cells[0], cells[1]);
      const away = (back + 3) % 6;
      addEdge(cells[0][0], cells[0][1], away);
      let [oc, or] = cells[0];
      for (let k = 0; k < 3; k++) {
        [oc, or] = step(oc, or, away);
        outside.push([oc, or, away]);
      }
    }
    const outsideKey = new Set(outside.map(([c, r]) => cellKey(c, r)));
    // the river: a chain of 'r' cells, joined to their river neighbours (and off the map at its ends)
    const isRiver = (c: number, r: number) => ch(c, r) === "r";
    const isWater = (c: number, r: number) => {
      const x = ch(c, r);
      if (x === null) return !outsideKey.has(cellKey(c, r)) && (c < -2 || c > COLS + 1 || r < -2 || r > ROWS + 1);
      return x === "w";
    };
    hillY = new Map();
    for (let r = -6; r < ROWS + 6; r++)
      for (let c = -8; c < COLS + 8; c++) {
        const [ex, ey] = centre(c, r);
        const x = ex * S, z = ey * S;
        const k = cellKey(c, r);
        const t = ch(c, r);
        const turn = Math.floor(rnd() * 6) * (Math.PI / 3);
        if (outsideKey.has(k)) {
          const d = outside.find(([oc, or]) => oc === c && or === r)![2];
          const f = fit(ROAD, [d, (d + 3) % 6])!;
          put(f[0], x, 0, z, (f[1] * Math.PI) / 3);
          continue;
        }
        if (t === null) {
          // round the map: a ring of hills, forest and mountains, then the sea
          if (isWater(c, r)) {
            put("hex_water", x, 0, z, 0, 1, water);
            if (rnd() < 0.03) put(rnd() < 0.5 ? "waterlily_A" : "waterlily_B", x, 0, z, turn);
            continue;
          }
          const wn: number[] = [];
          for (let d = 0; d < 6; d++) if (isWater(...step(c, r, d))) wn.push(d);
          const coast = wn.length ? fit(COAST, wn) : null;
          put(coast ? coast[0] : "hex_grass", x, 0, z, coast ? (coast[1] * Math.PI) / 3 : 0);
          const v = rnd();
          const deco = look?.rocky
            ? v < 0.5 ? (rnd() < 0.5 ? "mountain_B" : `mountain_${"AC"[Math.floor(rnd() * 2)]}_grass_trees`) : v < 0.78 ? `hills_${"ABC"[Math.floor(rnd() * 3)]}_trees` : v < 0.9 ? "mountain_A_grass" : `trees_${"AB"[Math.floor(rnd() * 2)]}_medium`
            : v < 0.34 ? `mountain_${"ABC"[Math.floor(rnd() * 3)]}_grass_trees` : v < 0.62 ? `hills_${"ABC"[Math.floor(rnd() * 3)]}_trees` : v < 0.9 ? `trees_${"AB"[Math.floor(rnd() * 2)]}_large` : `trees_${"AB"[Math.floor(rnd() * 2)]}_medium`;
          if (!coast || wn.length < 2) put(deco, x, 0, z, turn);
          continue;
        }
        const re = roadEdges.get(k);
        if (t === "r") {
          const rv: number[] = [];
          for (let d = 0; d < 6; d++) {
            const [nc, nr] = step(c, r, d);
            if (isRiver(nc, nr) || (ch(nc, nr) === null && !outsideKey.has(cellKey(nc, nr)) && riverEnd(c, r, d))) rv.push(d);
          }
          if (re) {
            const cross = fit({ hex_river_crossing_A: [0, 3], hex_river_crossing_B: [0, 3] }, rv);
            const roadOk = cross && [2, 5].map((e) => (e + cross[1]) % 6).sort().join() === [...re].sort().join();
            const roadOk2 = cross && [1, 4].map((e) => (e + cross[1]) % 6).sort().join() === [...re].sort().join();
            if (cross && (roadOk || roadOk2)) {
              put(roadOk ? "hex_river_crossing_A" : "hex_river_crossing_B", x, 0, z, (cross[1] * Math.PI) / 3);
              // a wooden bridge along the road (the model spans edges 2 and 5 unturned)
              put("building_bridge_A", x, 0, z, (([...re][0] - 2) * Math.PI) / 3);
            }
            else {
              const f = fit(ROAD, [...re]) ?? ["hex_road_A", 0];
              put(f[0], x, 0, z, (f[1] * Math.PI) / 3);
            }
            continue;
          }
          const f = fit(RIVER, rv) ?? fit(RIVER, rv.slice(0, 2)) ?? ["hex_river_A", 0];
          put(f[0], x, 0, z, (f[1] * Math.PI) / 3);
          continue;
        }
        if (re) {
          const f = fit(ROAD, [...re]) ?? fit(ROAD, [...re].slice(0, 2)) ?? ["hex_road_A", 0];
          put(f[0], x, 0, z, (f[1] * Math.PI) / 3);
          continue;
        }
        if (t === "w") {
          put("hex_water", x, 0, z, 0, 1, water);
          if (rnd() < 0.18) put(rnd() < 0.5 ? "waterlily_A" : "waterplant_A", x, 0, z, turn);
          continue;
        }
        const wn: number[] = [];
        for (let d = 0; d < 6; d++) if (isWater(...step(c, r, d))) wn.push(d);
        const coast = wn.length ? fit(COAST, wn) : null;
        const lift = t === "h" ? 0.5 : 0;
        if (lift) hillY.set(k, lift);
        put(coast ? coast[0] : "hex_grass", x, lift, z, coast ? (coast[1] * Math.PI) / 3 : 0);
        if (c === def.castle[0] && r === def.castle[1]) continue;
        if (t === "t") put(rnd() < 0.5 ? `trees_${"AB"[Math.floor(rnd() * 2)]}_small` : `tree_single_${"AB"[Math.floor(rnd() * 2)]}`, x, 0, z, turn);
        else if (t === "x") put(`rock_single_${"ABCD"[Math.floor(rnd() * 4)]}`, x, 0, z, turn);
        else if (t === "m") put(`mountain_${"ABC"[Math.floor(rnd() * 3)]}_grass_trees`, x, 0, z, turn);
        else if (t === ",") {
          const props = ["barrel", "crate_A_small", "sack", "resource_stone", "wheelbarrow", "bucket_arrows"];
          if (rnd() < 0.5) put(props[Math.floor(rnd() * props.length)], x + (rnd() - 0.5) * 0.8, 0, z + (rnd() - 0.5) * 0.8, turn);
        }
      }
    function riverEnd(c: number, r: number, d: number) {
      // a river cell on the map's edge flows off it on the side away from its river neighbour
      let n = 0;
      let only = -1;
      for (let e = 0; e < 6; e++) if (isRiver(...step(c, r, e))) { n++; only = e; }
      return n === 1 && d === (only + 3) % 6;
    }
    const landMesh = new THREE.Mesh(mergeGeometries(land), kitMat);
    landMesh.castShadow = landMesh.receiveShadow = host.tier > 0;
    landMesh.receiveShadow = true;
    board.add(landMesh);
    if (water.length) {
      const wm = new THREE.Mesh(mergeGeometries(water), kitMat);
      wm.receiveShadow = true;
      board.add(wm);
    }
    // the castle at the end of the road, the skeletons' ruined gates where they come in
    const [cx, cy] = centre(...def.castle);
    const castle = model("building_castle_blue");
    castle.position.set(cx * S, 0, cy * S);
    castle.rotation.y = Math.PI / 6;
    castle.scale.setScalar(1.15);
    board.add(castle);
    for (const l of b.lanes) {
      const away = (dirTo(l.cells[0], l.cells[1]) + 3) % 6;
      const [gc, gr] = step(...step(...step(l.cells[0][0], l.cells[0][1], away), away), away);
      const [gx, gy] = centre(gc, gr);
      const ruin = model("building_destroyed");
      ruin.position.set(gx * S, 0, gy * S);
      ruin.rotation.y = (away * Math.PI) / 3;
      board.add(ruin);
    }
    fitCamera();
  }

  // ---- camera: the whole map in view, clear of the HUD; upright screens see it turned a quarter ------------------
  let upright = false;
  function fitCamera() {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    upright = h > w * 1.05;
    const ins = host.insets();
    const cx = ((COLS - 0.5) / 2) * S, cz = (((ROWS - 1) * Math.sqrt(3)) / 4) * S;
    const centre3 = new THREE.Vector3(cx, 0, cz);
    const tilt = upright ? 0.95 : 0.98; // radians above the horizon
    const dir = upright ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
    camera.fov = upright ? 40 : 32;
    // measure with no shift: the previous fit's offset would be counted twice, and fits in a row undid each other
    camera.clearViewOffset();
    camera.updateProjectionMatrix();
    const corners = [
      // a little of the coast on every side too (the near shore used to sit under the dock)
      [-1.5, -1.2], [COLS + 0.5, -1.2], [-1.5, ROWS + 1.0], [COLS + 0.5, ROWS + 1.0],
    ].map(([c, r]) => new THREE.Vector3(...((): [number, number, number] => { const [ex, ey] = [c + 0.25, (r * Math.sqrt(3)) / 2]; return [ex * S, 0, ey * S]; })()));
    // the usable box in normalised screen space
    const x0 = -1 + (2 * ins.left) / w, x1 = 1 - (2 * ins.right) / w, y0 = -1 + (2 * ins.bottom) / h, y1 = 1 - (2 * ins.top) / h;
    let lo = 8, hi = 140;
    for (let i = 0; i < 26; i++) {
      const d = (lo + hi) / 2;
      camera.position.copy(centre3).addScaledVector(dir, Math.cos(tilt) * d).setY(Math.sin(tilt) * d);
      camera.lookAt(centre3);
      camera.updateMatrixWorld();
      let ok = true;
      let minX = 9, maxX = -9, minY = 9, maxY = -9;
      for (const p of corners) {
        const q = p.clone().project(camera);
        minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y);
      }
      if (maxX - minX > x1 - x0 || maxY - minY > y1 - y0) ok = false;
      if (ok) hi = d;
      else lo = d;
    }
    const d = hi;
    camera.position.copy(centre3).addScaledVector(dir, Math.cos(tilt) * d).setY(Math.sin(tilt) * d);
    camera.lookAt(centre3);
    camera.updateMatrixWorld();
    // centre the board in the usable box: shift the camera sideways/along so the corners' middle sits in its middle
    let minX = 9, maxX = -9, minY = 9, maxY = -9;
    for (const p of corners) {
      const q = p.clone().project(camera);
      minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y);
    }
    camera.setViewOffset(w, h, (-((x0 + x1) / 2 - (minX + maxX) / 2) * w) / 2, (((y0 + y1) / 2 - (minY + maxY) / 2) * h) / 2, w, h);
    camera.updateProjectionMatrix();
    sun.position.set(cx - 14, 28, cz + 10);
    sun.target.position.copy(centre3);
    sun.shadow.camera.updateProjectionMatrix();
    scene.fog = new THREE.Fog(SKY, d * 0.9, d * 2.2);
  }

  // ---- things that move ---------------------------------------------------------------------------------------
  type EView = { obj: THREE.Object3D; mixer: THREE.AnimationMixer; act: string; acts: Map<string, THREE.AnimationAction>; kind: EnemyKind; dead: number; seen: boolean; x: number; z: number; a: number; scale: number };
  const eViews = new Map<number, EView>();
  type MView = { obj: THREE.Object3D; mixer: THREE.AnimationMixer; act: string; acts: Map<string, THREE.AnimationAction>; x: number; z: number; a: number };
  const mViews: MView[] = [];
  type TView = { obj: THREE.Group; lvl: number; kind: TowerKind; arm?: THREE.Object3D; orb?: THREE.Mesh; flags: THREE.Object3D[]; kick: number };
  const tViews = new Map<number, TView>();
  const UNIT_OF: Record<EnemyKind, keyof typeof UNITS> = { minion: "minion", warrior: "warrior", rogue: "rogue", mage: "mage", boss: "warrior" };
  const WALK: Record<EnemyKind, string> = { minion: "Walking_D_Skeletons", warrior: "Walking_D_Skeletons", rogue: "Running_A", mage: "Walking_D_Skeletons", boss: "Walking_D_Skeletons" };
  const DIE: Record<EnemyKind, string> = { minion: "Death_C_Skeletons", warrior: "Death_A", rogue: "Death_C_Skeletons", mage: "Death_A", boss: "Death_A" };
  const FIGHT: Record<EnemyKind, string> = { minion: "1H_Melee_Attack_Chop", warrior: "1H_Melee_Attack_Chop", rogue: "1H_Melee_Attack_Stab", mage: "Idle", boss: "1H_Melee_Attack_Chop" };
  const SIZE: Record<EnemyKind, number> = { minion: 0.8, warrior: 0.86, rogue: 0.76, mage: 0.82, boss: 1.4 };
  let bossMat: THREE.Material[] | null = null;

  function play(v: { mixer: THREE.AnimationMixer; act: string; acts: Map<string, THREE.AnimationAction> }, unit: Unit, name: string, once = false, speed = 1) {
    if (v.act === name) return;
    const clip = unit.clips.get(name) ?? unit.clips.get("Idle");
    if (!clip) return;
    let a = v.acts.get(name);
    if (!a) {
      a = v.mixer.clipAction(clip);
      v.acts.set(name, a);
    }
    a.reset();
    a.timeScale = speed;
    if (once) {
      a.setLoop(THREE.LoopOnce, 1);
      a.clampWhenFinished = true;
    }
    const prev = v.acts.get(v.act);
    a.play();
    if (prev) a.crossFadeFrom(prev, 0.18, false);
    v.act = name;
  }

  function newEnemy(id: number, kind: EnemyKind, x: number, z: number, a: number): EView {
    const u = units[UNIT_OF[kind]];
    const obj = cloneSkinned(u.root);
    const scale = SIZE[kind];
    obj.scale.setScalar(scale * 0.01);
    if (kind === "boss") {
      obj.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        if (!bossMat) bossMat = (Array.isArray(m.material) ? m.material : [m.material]).map((mm) => {
          const c = (mm as THREE.MeshStandardMaterial).clone();
          c.color = new THREE.Color(1, 0.62, 0.55);
          c.emissive = new THREE.Color(0.22, 0.02, 0.02);
          return c;
        });
        m.material = Array.isArray(m.material) ? bossMat : bossMat[0];
      });
    }
    obj.position.set(x, TOP, z);
    obj.rotation.y = a;
    dynamic.add(obj);
    const v: EView = { obj, mixer: new THREE.AnimationMixer(obj), act: "", acts: new Map(), kind, dead: 0, seen: true, x, z, a, scale };
    play(v, u, WALK[kind], false, kind === "rogue" ? 1.1 : 1.15);
    v.mixer.setTime(Math.random() * 2);
    return v;
  }

  function towerView(t: State["towers"][number]): TView {
    const g = new THREE.Group();
    const m = model(TOWER_MODEL[t.kind]);
    g.add(m);
    const [x, y] = centre(t.col, t.row);
    g.position.set(x * S, hillY.get(cellKey(t.col, t.row)) ?? 0, y * S);
    g.rotation.y = Math.PI / 6;
    dynamic.add(g);
    const v: TView = { obj: g, lvl: -1, kind: t.kind, flags: [], kick: 0 };
    if (t.kind === "mage") {
      const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 2), new THREE.MeshBasicMaterial({ color: 0xc89bff }));
      orb.position.y = 3.05;
      g.add(orb);
      v.orb = orb;
    }
    return v;
  }
  function setLevel(v: TView, lvl: number) {
    v.lvl = lvl;
    const s = [0.82, 0.94, 1.04][lvl];
    v.obj.children[0].scale.setScalar(s);
    for (const f of v.flags) f.removeFromParent();
    v.flags = [];
    // banners on the tower: one per level above the first
    for (let i = 0; i < lvl; i++) {
      const f = model("flag_blue");
      f.scale.setScalar(0.7);
      const a = (i ? -1 : 1) * 0.55;
      f.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
      v.obj.add(f);
      v.flags.push(f);
    }
    if (v.orb) v.orb.scale.setScalar(0.8 + lvl * 0.25);
  }

  // ---- input --------------------------------------------------------------------------------------------------
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -TOP);
  function cellAt(clientX: number, clientY: number): { col: number; row: number } | null {
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1), camera);
    const p = new THREE.Vector3();
    if (!ray.ray.intersectPlane(plane, p)) return null;
    const ex = p.x / S, ey = p.z / S;
    let best: [number, number] | null = null;
    let bd = 9;
    const r0 = Math.round(ey / (Math.sqrt(3) / 2));
    for (let row = r0 - 1; row <= r0 + 1; row++)
      for (let col = Math.floor(ex) - 1; col <= Math.ceil(ex) + 1; col++) {
        const [cx, cy] = centre(col, row);
        const d = Math.hypot(cx - ex, cy - ey);
        if (d < bd) { bd = d; best = [col, row]; }
      }
    if (!best || best[0] < 0 || best[0] >= COLS || best[1] < 0 || best[1] >= ROWS) return null;
    return { col: best[0], row: best[1] };
  }
  let downAt: [number, number] | null = null;
  const onDown = (e: PointerEvent) => { downAt = [e.clientX, e.clientY]; };
  const onUp = (e: PointerEvent) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 14) return;
    downAt = null;
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell || !st) return host.onTap(null);
    const tw = st.towers.find((t) => t.col === cell.col && t.row === cell.row) ?? null;
    host.onTap({ ...cell, tower: tw ? { id: tw.id, kind: tw.kind, lvl: tw.lvl, col: tw.col, row: tw.row } : null, buildable: built(st.map).build.has(cellKey(cell.col, cell.row)) && !tw });
  };
  renderer.domElement.addEventListener("pointerdown", onDown);
  renderer.domElement.addEventListener("pointerup", onUp);

  // ---- the clock ---------------------------------------------------------------------------------------------
  let speed = 1;
  let paused = false;
  let send: ((a: Act) => void) | null = null;
  let acc = 0;
  let last = performance.now();
  let raf = 0;
  // Frost: snow drifting over the whole island (one Points object, moved on the GPU's side by a single buffer update)
  {
    const N = host.tier === 0 ? 300 : 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) pos.set([Math.random() * 46 - 8, Math.random() * 18, Math.random() * 40 - 6], i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    snow = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, transparent: true, opacity: 0.85, depthWrite: false }));
    snow.frustumCulled = false;
    scene.add(snow); // visible while the shaders compile, then only on frost maps

  }
  const drift = (dt: number, t: number) => {
    if (!snow?.visible) return;
    const a = snow.geometry.getAttribute("position") as THREE.BufferAttribute;
    const p = a.array as Float32Array;
    for (let i = 0; i < p.length; i += 3) {
      p[i + 1] -= dt * (0.9 + ((i * 7) % 5) * 0.12);
      p[i] += Math.sin(t * 0.6 + i) * dt * 0.25;
      if (p[i + 1] < 0) p[i + 1] += 18;
    }
    a.needsUpdate = true;
  };
  let snapAt = 0;
  let ended = false;
  let frameMs = 16;
  let slowSince = 0;
  const tmpM = new THREE.Matrix4();
  const tmpQ = new THREE.Quaternion();
  const tmpV = new THREE.Vector3();
  const tmpS = new THREE.Vector3();
  const tmpC = new THREE.Color();
  const toScreen = (x: number, y: number, z: number) => {
    const v = new THREE.Vector3(x, y, z).project(camera);
    const r = renderer.domElement.getBoundingClientRect();
    return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height] as const;
  };

  function events(list: Ev[]) {
    for (const e of list) {
      if (e.k === "shoot") {
        if (e.kind === "archer") tdSound.arrow();
        else if (e.kind === "catapult") tdSound.catapult();
        else if (e.kind === "mage") tdSound.magic();
        const tv = tViews.get(e.tower);
        if (tv) tv.kick = 1;
      } else if (e.k === "hit") {
        const p = world(e.x, e.y);
        if (e.kind === "catapult") {
          tdSound.boom();
          addPuff({ x: p.x, y: p.y + 0.3, z: p.z, life: 0.55, size: 2.6, color: new THREE.Color(0xd9c9a8), rise: 0.6 });
          addPuff({ x: p.x, y: p.y + 0.2, z: p.z, life: 0.3, size: 1.6, color: new THREE.Color(0xffc566), rise: 0.2 });
        } else if (e.kind === "mage") addPuff({ x: p.x, y: p.y + 0.8, z: p.z, life: 0.35, size: 1.3, color: new THREE.Color(0xc89bff), rise: 0.4 });
        else addPuff({ x: p.x, y: p.y + 0.7, z: p.z, life: 0.22, size: 0.6, color: new THREE.Color(0xfff2d0), rise: 0.2 });
      } else if (e.k === "die") {
        tdSound.bones();
        tdSound.coin();
        const v = eViews.get(e.id);
        if (v) {
          v.dead = 0.001;
          play(v, units[UNIT_OF[v.kind]], DIE[v.kind], true);
        }
        const p = world(e.x, e.y);
        const [sx, sy] = toScreen(p.x, p.y + 1.3, p.z);
        host.onGold(sx, sy, e.gold);
      } else if (e.k === "leak") {
        tdSound.leak();
        const v = eViews.get(e.id);
        if (v) {
          v.obj.removeFromParent();
          eViews.delete(e.id);
        }
      } else if (e.k === "raise") {
        tdSound.raise();
        const p = world(e.x, e.y);
        addPuff({ x: p.x, y: p.y + 0.4, z: p.z, life: 0.8, size: 2.2, color: new THREE.Color(0x7dffb0), rise: 0.9 });
      } else if (e.k === "wave") tdSound.horn();
    }
  }

  /** Bring the 3D views in line with the engine's state. */
  function syncViews(s: State, dt: number) {
    // towers
    const seenT = new Set<number>();
    for (const t of s.towers) {
      seenT.add(t.id);
      let v = tViews.get(t.id);
      if (!v) {
        v = towerView(t);
        tViews.set(t.id, v);
        const p = v.obj.position;
        addPuff({ x: p.x, y: p.y + 0.6, z: p.z, life: 0.6, size: 2.8, color: new THREE.Color(0xe8dcc0), rise: 0.6 });
      }
      if (v.lvl !== t.lvl) setLevel(v, t.lvl);
      if (t.kind === "catapult") v.obj.children[0].rotation.y = t.aim - Math.PI / 6;
      if (v.kick > 0) {
        v.kick = Math.max(0, v.kick - dt * 5);
        v.obj.children[0].position.y = -Math.sin(v.kick * Math.PI) * 0.06;
      }
      if (v.orb) v.orb.position.y = 3.05 + Math.sin(performance.now() / 380 + t.id) * 0.12;
    }
    for (const [id, v] of tViews)
      if (!seenT.has(id)) {
        v.obj.removeFromParent();
        tViews.delete(id);
      }
    // enemies: alive ones follow the engine; fallen ones finish their death and lie as bones a while
    const alive = new Set<number>();
    for (const e of s.enemies) {
      alive.add(e.id);
      const x = e.x * S, z = e.y * S;
      let v = eViews.get(e.id);
      if (!v) {
        v = newEnemy(e.id, e.kind, x, z, e.a);
        eViews.set(e.id, v);
      }
      // ease toward the engine's point (it moves in 30 steps a second; frames come faster)
      const k = Math.min(1, dt * 14);
      v.x += (x - v.x) * k;
      v.z += (z - v.z) * k;
      let da = e.a - v.a;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      v.a += da * Math.min(1, dt * 8);
      v.obj.position.set(v.x, TOP, v.z);
      v.obj.rotation.y = v.a;
      // grow in at the gate
      const target = v.scale * (e.slow > 0 ? 0.96 : 1);
      const cur = v.obj.scale.x;
      v.obj.scale.setScalar(cur + (target - cur) * Math.min(1, dt * 6));
      const u = units[UNIT_OF[e.kind]];
      // a Bone Lord held by a knight still walks, slowed
      if (e.held && e.kind !== "boss") play(v, u, FIGHT[e.kind], false, 1);
      else play(v, u, WALK[e.kind], false, (e.kind === "rogue" ? 1.1 : 1.15) * (e.slow > 0 ? 0.6 : 1) * (e.held ? 0.5 : 1));
      v.mixer.update(dt);
    }
    for (const [id, v] of eViews) {
      if (alive.has(id)) continue;
      if (!v.dead) v.dead = 0.001;
      v.dead += dt;
      v.mixer.update(dt);
      // bones stay on the road a while (a necromancer may raise them), then sink away
      const stay = v.kind === "minion" || v.kind === "rogue" || v.kind === "warrior" ? 9 : 2.5;
      if (v.dead > stay) v.obj.position.y = TOP - (v.dead - stay) * 0.6;
      if (v.dead > stay + 1.2) {
        v.obj.removeFromParent();
        eViews.delete(id);
      }
    }
    // knights
    const men = s.men;
    while (mViews.length < men.length) {
      const obj = cloneSkinned(units.knight.root);
      obj.scale.setScalar(0.64);
      dynamic.add(obj);
      const mv: MView = { obj, mixer: new THREE.AnimationMixer(obj), act: "", acts: new Map(), x: 0, z: 0, a: 0 };
      play(mv, units.knight, "Idle");
      mViews.push(mv);
    }
    mViews.forEach((mv, i) => {
      const m = men[i];
      if (!m) {
        mv.obj.visible = false;
        return;
      }
      mv.obj.visible = m.back === 0;
      const x = m.x * S, z = m.y * S;
      const moving = Math.hypot(x - mv.x, z - mv.z) > 0.05;
      if (Math.hypot(x - mv.x, z - mv.z) > 3) { mv.x = x; mv.z = z; }
      mv.x += (x - mv.x) * Math.min(1, dt * 5);
      mv.z += (z - mv.z) * Math.min(1, dt * 5);
      const foe = m.foe ? s.enemies.find((e) => e.id === m.foe) : null;
      if (foe) {
        mv.a = Math.atan2(foe.x * S - mv.x, foe.y * S - mv.z);
        play(mv, units.knight, "1H_Melee_Attack_Chop");
        if (Math.random() < dt * 1.5) tdSound.clash();
      } else play(mv, units.knight, moving ? "Running_A" : "Idle");
      mv.obj.position.set(mv.x, TOP, mv.z);
      mv.obj.rotation.y = mv.a;
      mv.mixer.update(dt);
    });
    // blob shadows, health bars
    let nb = 0, nbar = 0;
    const camQ = camera.quaternion;
    for (const e of s.enemies) {
      const v = eViews.get(e.id);
      if (!v) continue;
      const big = e.kind === "boss" ? 1.9 : 1;
      if (nb < BLOBS) {
        tmpM.compose(tmpV.set(v.x, TOP + 0.02, v.z), tmpQ.identity(), tmpS.set(1.1 * big, 1, 1.1 * big));
        blobs.setMatrixAt(nb++, tmpM);
      }
      if (nbar < BARS && e.hp < e.max) {
        const h = units[UNIT_OF[e.kind]].height * v.obj.scale.x + 0.35;
        const w = 0.9 * big;
        tmpM.compose(tmpV.set(v.x, TOP + h, v.z), camQ, tmpS.set(w + 0.06, 1, 1));
        barBack.setMatrixAt(nbar, tmpM);
        const f = Math.max(0, e.hp / e.max);
        // the fill starts at the bar's left end, turned with the camera
        const left = new THREE.Vector3(-w / 2, 0, 0).applyQuaternion(camQ);
        tmpM.compose(tmpV.set(v.x + left.x, TOP + h + left.y, v.z + left.z), camQ, tmpS.set(w * f, 1, 1));
        barFill.setMatrixAt(nbar, tmpM);
        barFill.setColorAt(nbar, tmpC.set(f > 0.55 ? 0x5bd16a : f > 0.28 ? 0xffb03d : 0xe5484d));
        nbar++;
      }
    }
    for (const mv of mViews) if (mv.obj.visible && nb < BLOBS) { tmpM.compose(tmpV.set(mv.x, TOP + 0.02, mv.z), tmpQ.identity(), tmpS.set(0.9, 1, 0.9)); blobs.setMatrixAt(nb++, tmpM); }
    blobs.count = nb;
    blobs.instanceMatrix.needsUpdate = true;
    barBack.count = barFill.count = nbar;
    barBack.instanceMatrix.needsUpdate = barFill.instanceMatrix.needsUpdate = true;
    if (barFill.instanceColor) barFill.instanceColor.needsUpdate = true;
    // shots: an arc from the tower's top to where they land
    let na = 0, ns = 0, nm = 0;
    for (const sh of s.shots) {
      const f = sh.t / sh.dur;
      const tv = tViews.get(sh.from);
      const y0 = (tv?.obj.position.y ?? 0) + TOP + (sh.kind === "catapult" ? 1.6 : 2.6);
      const x = (sh.x0 + (sh.x1 - sh.x0) * f) * S, z = (sh.y0 + (sh.y1 - sh.y0) * f) * S;
      const arc = sh.kind === "catapult" ? 3.2 : sh.kind === "archer" ? 0.8 : 0.3;
      const y = y0 + (TOP + 0.6 - y0) * f + Math.sin(f * Math.PI) * arc;
      if (sh.kind === "archer" && na < SHOTS) {
        const f2 = Math.min(1, f + 0.05);
        const x2 = (sh.x0 + (sh.x1 - sh.x0) * f2) * S, z2 = (sh.y0 + (sh.y1 - sh.y0) * f2) * S;
        const y2 = y0 + (TOP + 0.6 - y0) * f2 + Math.sin(f2 * Math.PI) * arc;
        tmpM.lookAt(tmpV.set(x, y, z), new THREE.Vector3(x2, y2, z2), new THREE.Vector3(0, 1, 0));
        tmpQ.setFromRotationMatrix(tmpM);
        tmpM.compose(tmpV.set(x, y, z), tmpQ, tmpS.set(1, 1, 1));
        arrows.setMatrixAt(na++, tmpM);
      } else if (sh.kind === "catapult" && ns < SHOTS) {
        tmpM.compose(tmpV.set(x, y, z), tmpQ.setFromAxisAngle(new THREE.Vector3(1, 0, 0), f * 9), tmpS.set(1, 1, 1));
        stones.setMatrixAt(ns++, tmpM);
      } else if (sh.kind === "mage" && nm < SHOTS) {
        const pulse = 1 + Math.sin(performance.now() / 50) * 0.15;
        tmpM.compose(tmpV.set(x, y, z), tmpQ.identity(), tmpS.set(pulse, pulse, pulse));
        bolts.setMatrixAt(nm++, tmpM);
      }
    }
    arrows.count = na;
    stones.count = ns;
    bolts.count = nm;
    arrows.instanceMatrix.needsUpdate = stones.instanceMatrix.needsUpdate = bolts.instanceMatrix.needsUpdate = true;
    // puffs
    let np = 0;
    for (let i = puffList.length - 1; i >= 0; i--) {
      const p = puffList[i];
      p.t += dt;
      if (p.t >= p.life) {
        puffList.splice(i, 1);
        continue;
      }
      const f = p.t / p.life;
      const sz = p.size * (0.5 + f * 0.8);
      tmpM.compose(tmpV.set(p.x, p.y + p.rise * f, p.z), camQ, tmpS.set(sz, sz, sz));
      puffs.setMatrixAt(np, tmpM);
      puffs.setColorAt(np, tmpC.copy(p.color).multiplyScalar(1 - f * f));
      np++;
    }
    puffs.count = np;
    puffs.instanceMatrix.needsUpdate = true;
    if (puffs.instanceColor) puffs.instanceColor.needsUpdate = true;
    (puffs.material as THREE.MeshBasicMaterial).blending = THREE.AdditiveBlending;
  }

  function clearViews() {
    for (const v of eViews.values()) v.obj.removeFromParent();
    eViews.clear();
    for (const v of tViews.values()) v.obj.removeFromParent();
    tViews.clear();
    for (const mv of mViews) mv.obj.removeFromParent();
    mViews.length = 0;
    puffList.length = 0;
  }

  const snap = (s: State): Snapshot => ({
    gold: s.gold, lives: s.lives, maxLives: s.maxLives, wave: s.wave, waves: wavesIn(s), next: s.next, over: s.over,
    killed: s.killed, tick: s.tick, enemies: s.enemies.length + s.queue.length, speed, paused,
  });

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    frameMs = frameMs * 0.95 + dt * 1000 * 0.05;
    if (st && !st.over && !paused && !send) {
      acc += dt * speed;
      let n = 0;
      while (acc >= STEP && n < 8) {
        tick(st);
        events(st.ev);
        acc -= STEP;
        n++;
      }
      if (n === 8) acc = 0;
    }
    if (st) {
      syncViews(st, paused ? 0 : dt * (st.over ? 1 : speed));
      if (now - snapAt > 100) {
        snapAt = now;
        host.onSnap(snap(st));
      }
      if (st.over && !ended) {
        ended = true;
        host.onEnd(st);
      }
    }
    drift(dt, now / 1000);
    renderer.render(scene, camera);
    // too slow for this screen: a smaller picture now, a lower level next time (never a material swap mid-game)
    if (frameMs > 40) {
      if (!slowSince) slowSince = now;
      else if (now - slowSince > 3000 && ratio > 1) {
        ratio = Math.max(1, ratio - 0.25);
        renderer.setPixelRatio(ratio);
        slowSince = 0;
        if (host.tier > 0) host.onSlow?.((host.tier - 1) as Tier);
      }
    } else slowSince = 0;
  }

  const onResize = () => fitCamera();
  window.addEventListener("resize", onResize);
  const ro = new ResizeObserver(onResize);
  ro.observe(el);

  // compile every material once behind the start card (no freeze on the first skeleton or shot)
  await renderer.compileAsync(scene, camera).catch(() => undefined);
  if (snow) snow.visible = !!(look as Look | null)?.snow;
  raf = requestAnimationFrame(frame);
  // browser tests and the cover renderer aim the camera themselves
  if ((window as { __GL_TEST__?: boolean }).__GL_TEST__) (window as { __td?: unknown }).__td = { camera, fit: fitCamera, state: () => st };

  const api: TDGame = {
    start(mi, diff, endless = false) {
      clearViews();
      if (mi !== mapIdx) {
        mapIdx = mi;
        buildBoard(mi);
      }
      st = newGame(mi, diff, endless);
      ended = false;
      paused = false;
      speed = 1;
      acc = 0;
      tdSound.reset();
      host.onSnap(snap(st));
    },
    state: () => st,
    build(col, row, kind) {
      if (send) {
        if (!st || st.gold < TOWERS[kind][0].cost) return false;
        send({ k: "b", c: col, r: row, kind });
        tdSound.build();
        return true;
      }
      if (!st || !buildTower(st, col, row, kind)) return false;
      tdSound.build();
      host.onSnap(snap(st));
      return true;
    },
    upgrade(id) {
      if (send) {
        const tw = st?.towers.find((x) => x.id === id);
        if (!tw || tw.lvl >= 2 || st!.gold < TOWERS[tw.kind][tw.lvl + 1].cost) return false;
        send({ k: "u", id });
        tdSound.upgrade();
        return true;
      }
      if (!st || !upgrade(st, id)) return false;
      tdSound.upgrade();
      const v = tViews.get(id);
      if (v) addPuff({ x: v.obj.position.x, y: v.obj.position.y + 2, z: v.obj.position.z, life: 0.7, size: 3, color: new THREE.Color(0xf2c14e), rise: 1 });
      host.onSnap(snap(st));
      return true;
    },
    sell(id) {
      if (send) {
        send({ k: "s", id });
        tdSound.sell();
        return true;
      }
      if (!st || !sell(st, id)) return false;
      tdSound.sell();
      host.onSnap(snap(st));
      return true;
    },
    sendWave() {
      if (send) {
        send({ k: "w" });
        return true;
      }
      if (!st || !sendWave(st)) return false;
      events(st.ev);
      st.ev = [];
      host.onSnap(snap(st));
      return true;
    },
    setSpeed(x) {
      if (send) send({ k: "x", x });
      speed = x;
      if (st) host.onSnap(snap(st));
    },
    setPaused(p) {
      paused = p;
      if (st) host.onSnap(snap(st));
    },
    select(cell, kind) {
      hexRing.visible = rangeDisc.visible = rangeRing.visible = false;
      if (ghost) {
        ghost.removeFromParent();
        ghost = null;
      }
      if (!cell || !st) return;
      const [x, y] = centre(cell.col, cell.row);
      const lift = hillY.get(cellKey(cell.col, cell.row)) ?? 0;
      hexRing.position.set(x * S, TOP + lift + 0.04, y * S);
      hexRing.visible = true;
      const tw = st.towers.find((t) => t.col === cell.col && t.row === cell.row);
      const k = tw?.kind ?? kind;
      if (!k) return;
      const lvl = tw ? tw.lvl : 0;
      const r = TOWERS[k][lvl].range * (built(st.map).hill.has(cellKey(cell.col, cell.row)) ? hillReach(st.map) : 1) * S;
      for (const m of [rangeDisc, rangeRing]) {
        m.position.set(x * S, TOP + 0.05, y * S);
        m.scale.setScalar(r);
        m.visible = true;
      }
      if (!tw) {
        ghost = model(TOWER_MODEL[k]);
        ghost.traverse((o) => {
          const mm = o as THREE.Mesh;
          if (mm.isMesh) { mm.material = ghostMat; mm.castShadow = false; }
        });
        ghost.position.set(x * S, lift, y * S);
        ghost.rotation.y = Math.PI / 6;
        ghost.scale.setScalar(0.82);
        scene.add(ghost);
      }
    },
    hint(cell) {
      hintCol.visible = !!cell;
      if (!cell) return;
      const [x, y] = centre(cell.col, cell.row);
      hintCol.position.set(x * S, TOP + 3, y * S);
    },
    resize: () => fitCamera(),
    remote(fn) {
      send = fn;
      if (fn) paused = false;
    },
    show(mi) {
      clearViews();
      st = null;
      ended = false;
      if (mi !== mapIdx) {
        mapIdx = mi;
        buildBoard(mi);
      }
    },
    adopt(s, ev, fresh) {
      if (fresh) {
        clearViews();
        if (s.map !== mapIdx) {
          mapIdx = s.map;
          buildBoard(s.map);
        }
        ended = false;
        speed = 1;
      }
      st = s;
      events(ev);
    },
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) m.geometry?.dispose();
      });
      releaseGL(renderer);
      renderer.domElement.remove();
    },
  };
  return api;
}
