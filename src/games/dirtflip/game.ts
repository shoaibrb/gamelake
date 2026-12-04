/**
 * Dirt Flip's 3D view (three.js, loaded with import() after the start card): the trail built from the level's outline
 * (a dirt slab with layered earth on its face, steel-scaffold ramps with plywood decks, crates, barrels, logs, feather
 * flags and the finish arch), the meadow and cartoon firs round it under a painted sky, the bike and rider (rider.glb)
 * and the clock that runs the engine at 240 steps a second. Everything is cel-shaded (MeshToonMaterial) with ink
 * outlines (inverted hulls), the look Shoaib approved on 24 Nov 2026. The page (DirtFlip.tsx) draws every HUD and card
 * and talks to this through `DFGame`.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { quietShaders, releaseGL } from "../shared/gl";
import type { Tier } from "../shared/gpuTier";
import { dfSound } from "./audio";
import { DT, FRONT, HZ, REAR, WHEEL_R, Key, groundY, newRun, progressOf, step, timeOf, type Inputs, type Level, type State } from "./engine";
import { levelAt } from "./levels";

export const ART = ["/dirtflip/rider.glb", "/dirtflip/kit.glb", "/dirtflip/mud.webp", "/dirtflip/grass.webp", "/dirtflip/ply.webp"];
// The trail runs between ZF and ZB in depth. The camera looks from +z: the trail's earth face stands on ZB, and the
// field and scenery are built from ZB outwards and mirrored behind the trail (see mirrored()).
const ZF = -2.3;
const ZB = 2.3;

export type Snap = { secs: number; flips: number; crashes: number; prog: number; flag: number; flags: number; speed: number; done: boolean; air: boolean; stuck: boolean };
export type Host = {
  tier: Tier;
  touch: boolean;
  /** The keys held now (Key bits). */
  keys: () => number;
  /** About ten times a second, the numbers the HUD shows. */
  onSnap: (s: Snap) => void;
  /** Things that happened this frame (engine event bits), for pop-ups. */
  onEvent: (ev: number, s: State) => void;
  onEnd: (s: State) => void;
  onSlow?: (t: Tier) => void;
};
export type DFGame = {
  /** Shows a level behind the menu: the bike waiting at the start, or with `demo` Hops riding it (his best run,
   * over and over, silently and without reaching the HUD). */
  show: (level: number, demo?: Inputs | null) => void;
  /** Starts a run of a level (with Hops' ghost riding beside you when `ghost` is given). */
  start: (level: number, ghost?: Inputs | null) => void;
  /** Back to the last flag (R). */
  toFlag: () => void;
  setGhost: (g: Inputs | null) => void;
  setPaused: (p: boolean) => void;
  state: () => State | null;
  /** The inputs of this run so far (for the online race). */
  inputs: () => Inputs;
  resize: () => void;
  dispose: () => void;
};

type Look = {
  /** Painted sky (equirectangular), drawn as the background. */
  sky: string;
  fog: string;
  hemi: [number, number, number];
  sun: [number, number];
  sunDir: [number, number, number];
  /** Tints over the painted grass: near the trail, far away. */
  grass: [string, string];
  /** Fir tiers, dark to light, and the trunk. */
  fir: [string, string, string];
  dirt: [string, string, string];
  flag: string;
};
const LOOKS: Look[] = [
  {
    // Pine Ridge: a clear morning in the hills
    sky: "/dirtflip/sky_pine.webp",
    fog: "#b9d3e3",
    hemi: [0xe6f3ff, 0x5c7a3c, 1.25],
    sun: [0xfff4e2, 2.2],
    sunDir: [-14, 22, 18],
    grass: ["#ffffff", "#e6f2d0"],
    fir: ["#123d1c", "#1d5a26", "#5a3a22"],
    dirt: ["#d9c2a8", "#a8836a", "#7f5f4b"],
    flag: "#ff6a4a",
  },
  {
    // Golden Hour: the same ridge at sunset
    sky: "/dirtflip/sky_gold.webp",
    fog: "#e7b48f",
    hemi: [0xffd9b8, 0x4a3c3c, 1.0],
    sun: [0xffb878, 2.6],
    sunDir: [-22, 9, 14],
    grass: ["#fff2cc", "#ead7a6"],
    fir: ["#2a3a1c", "#46522a", "#4a2e1c"],
    dirt: ["#e8c3a2", "#b98a68", "#8c6248"],
    flag: "#ffb02e",
  },
];

const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const hashStr = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

/** Height of the dirt line at x (the level's own line, or the drawn one `pts`). */
function dirtAt(lv: Level, x: number, pts: [number, number][] = lv.dirt): number {
  const d = pts;
  if (x <= d[0][0]) return d[0][1];
  if (x > d[d.length - 1][0]) return d[d.length - 1][1];
  // the first point at or past x ends the segment that holds it (binary search: the line has thousands of points)
  let lo = 1;
  let hi = d.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (d[mid][0] >= x) hi = mid;
    else lo = mid + 1;
  }
  const [ax, ay] = d[lo - 1];
  const [bx, by] = d[lo];
  return bx - ax < 1e-6 ? Math.min(ay, by) : ay + ((x - ax) / (bx - ax)) * (by - ay);
}

/** Where the pits are: x ranges of the pit floors (k 5), walls included. */
const pitsOf = (lv: Level) => lv.segs.filter((g) => g.k === 5).map((g) => [Math.min(g.ax, g.bx), Math.max(g.ax, g.bx)] as const);

/**
 * The dirt line as it's drawn: the level's line with every hollow narrower than a wheel rounded off to the wheel's
 * radius (bumps meet in sharp notches, steps in square corners). A wheel can never reach the bottom of those, so
 * drawn as they are the bike hung in the air over a saw blade; rounded, the tyres sit on the drawn dirt. Pits are
 * left as they are. The physics keeps its own line (`segs`).
 */
function wheelDirt(lv: Level): [number, number][] {
  const src = lv.dirt;
  const pits = pitsOf(lv);
  const H = 0.05;
  const R = WHEEL_R;
  const xa = src[0][0];
  const xb = src[src.length - 1][0];
  const n = Math.floor((xb - xa) / H) + 1;
  const f = new Float32Array(n);
  for (let i = 0; i < n; i++) f[i] = dirtAt(lv, xa + i * H);
  const w = Math.round(R / H);
  const arc = new Float32Array(w + 1);
  for (let j = 0; j <= w; j++) arc[j] = Math.sqrt(Math.max(0, R * R - (j * H) ** 2));
  // the wheel's centre over each point, then the lowest the wheel's rim reaches
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let m = -Infinity;
    for (let j = -w; j <= w; j++) {
      const k = i + j;
      if (k >= 0 && k < n) m = Math.max(m, f[k] + arc[Math.abs(j)]);
    }
    c[i] = m;
  }
  const inPit = (x: number) => pits.some(([a, b]) => x > a - 1.2 && x < b + 1.2);
  const g = new Float32Array(n);
  const changed = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    let m = Infinity;
    for (let j = -w; j <= w; j++) {
      const k = i + j;
      if (k >= 0 && k < n) m = Math.min(m, c[k] - arc[Math.abs(j)]);
    }
    g[i] = Math.max(f[i], m);
    changed[i] = g[i] - f[i] > 0.003 && !inPit(xa + i * H) ? 1 : 0;
  }
  // runs of rounded points (padded a little) replace the line's own points there
  const runs: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    if (!changed[i]) continue;
    let e = i;
    while (e + 1 < n && changed[e + 1]) e++;
    const a = Math.max(0, i - 2);
    const b = Math.min(n - 1, e + 2);
    if (runs.length && a <= runs[runs.length - 1][1]) runs[runs.length - 1][1] = b;
    else runs.push([a, b]);
    i = e;
  }
  if (!runs.length) return src;
  const out: [number, number][] = [];
  let r = 0;
  for (let p = 0; p < src.length; p++) {
    const x = src[p][0];
    while (r < runs.length && xa + runs[r][1] * H < x) {
      const [a, b] = runs[r];
      for (let i = a; i <= b; i += i + 2 <= b ? 2 : 1) out.push([xa + i * H, i === a || i === b ? f[i] : g[i]]);
      r++;
    }
    if (r < runs.length && x >= xa + runs[r][0] * H) continue;
    out.push(src[p]);
  }
  for (; r < runs.length; r++) {
    const [a, b] = runs[r];
    for (let i = a; i <= b; i += i + 2 <= b ? 2 : 1) out.push([xa + i * H, i === a || i === b ? f[i] : g[i]]);
  }
  return out;
}

/** The finish banner: GameLake lime on navy with a chequered edge. */
function bannerTexture(word: string) {
  const cv = document.createElement("canvas");
  cv.width = 512;
  cv.height = 96;
  const g = cv.getContext("2d")!;
  g.fillStyle = "#13213d";
  g.fillRect(0, 0, 512, 96);
  for (let i = 0; i < 32; i++)
    for (let j = 0; j < 2; j++) {
      g.fillStyle = (i + j) % 2 ? "#13213d" : "#b6f23a";
      g.fillRect(i * 16, j === 0 ? 0 : 80, 16, 16);
    }
  g.fillStyle = "#b6f23a";
  g.font = "bold 52px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(word, 256, 50);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export async function mountDF(el: HTMLElement, host: Host, finishWord: string): Promise<DFGame> {
  const renderer = new THREE.WebGLRenderer({ antialias: host.tier > 0, powerPreference: "high-performance" });
  quietShaders(renderer);
  const maxRatio = host.tier === 2 ? 2 : host.tier === 1 ? 1.5 : 1;
  let ratio = Math.min(window.devicePixelRatio || 1, maxRatio, host.touch ? 1.5 : 2);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = host.tier > 0;
  renderer.shadowMap.type = host.tier === 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xffffff, 0x445533, 1.2);
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.castShadow = host.tier > 0;
  sun.shadow.mapSize.set(host.tier === 2 ? 2048 : 1024, host.tier === 2 ? 2048 : 1024);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 12, bottom: -12, near: 1, far: 80 });
  sun.shadow.bias = -0.0006;
  scene.add(hemi, sun, sun.target);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 400);

  // ---- assets ----------------------------------------------------------------------------------------
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const texLoader = new THREE.TextureLoader();
  const tex = (u: string, rep = true) =>
    texLoader.loadAsync(u).then((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = host.tier === 2 ? 4 : 1;
      return t;
    });
  const [riderG, kitG, mudTex, grassTex, plyTex] = await Promise.all([
    loader.loadAsync(ART[0]),
    loader.loadAsync(ART[1]),
    tex(ART[2]),
    tex(ART[3]),
    tex(ART[4]),
  ]);

  // ---- the cartoon look ------------------------------------------------------------------------------
  // Three light steps (shadow, mid, lit) instead of smooth shading, and a dark ink line round the bike, rider and
  // props: a copy of the mesh drawn from the back, pushed out along its normals.
  const steps = new THREE.DataTexture(new Uint8Array([105, 165, 225, 255]), 4, 1, THREE.RedFormat);
  steps.minFilter = steps.magFilter = THREE.NearestFilter;
  steps.needsUpdate = true;
  const toon = (p: THREE.MeshToonMaterialParameters) => new THREE.MeshToonMaterial({ gradientMap: steps, ...p });
  const inkMats = new Map<number, THREE.MeshBasicMaterial>();
  /** The ink material for a line `w` thick in the mesh's own units. */
  const ink = (w: number) => {
    const key = Math.round(w * 1e5);
    let m = inkMats.get(key);
    if (m) return m;
    m = new THREE.MeshBasicMaterial({ color: 0x1a1009, side: THREE.BackSide });
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace(
        "#include <project_vertex>",
        `#ifdef USE_SKINNING
          transformed += normalize(objectNormal) * ${w.toFixed(5)};
        #else
          transformed += normalize(normal) * ${w.toFixed(5)};
        #endif
        #include <project_vertex>`,
      );
    };
    m.customProgramCacheKey = () => `ink${key}`;
    inkMats.set(key, m);
    return m;
  };
  /** Adds the ink line to a mesh (line `w` metres thick at the mesh's scale `scale`). */
  const outline = (m: THREE.Mesh, w: number, scale = 1) => {
    const skinned = (m as THREE.SkinnedMesh).isSkinnedMesh;
    let o: THREE.Mesh;
    if (skinned) {
      const sk = m as THREE.SkinnedMesh;
      const so = new THREE.SkinnedMesh(sk.geometry, ink(w / scale));
      so.bind(sk.skeleton, sk.bindMatrix);
      o = so;
    } else if ((m as THREE.InstancedMesh).isInstancedMesh) {
      const im = m as THREE.InstancedMesh;
      const io = new THREE.InstancedMesh(im.geometry, ink(w / scale), im.count);
      io.instanceMatrix = im.instanceMatrix;
      o = io;
    } else o = new THREE.Mesh(m.geometry, ink(w / scale));
    o.userData.ink = true;
    o.frustumCulled = m.frustumCulled;
    o.position.copy(m.position);
    o.quaternion.copy(m.quaternion);
    o.scale.copy(m.scale);
    m.parent?.add(o);
    return o;
  };
  /** The glTF's standard materials as cel-shaded ones (colour, picture and the mud vertex colours kept). */
  const toToon = (root: THREE.Object3D) => {
    const made = new Map<THREE.Material, THREE.Material>();
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const conv = (mt: THREE.Material) => {
        let t = made.get(mt);
        if (!t) {
          const s = mt as THREE.MeshStandardMaterial;
          t = toon({ color: s.color, map: s.map, vertexColors: !!m.geometry.attributes.color });
          made.set(mt, t);
        }
        return t;
      };
      m.material = Array.isArray(m.material) ? m.material.map(conv) : conv(m.material);
    });
  };
  toToon(riderG.scene);
  toToon(kitG.scene);

  const proto = new Map<string, THREE.Object3D>();
  for (const c of [...kitG.scene.children]) proto.set(c.name, c);
  const meshesOf = (name: string): { geo: THREE.BufferGeometry; mat: THREE.Material; m: THREE.Matrix4 }[] => {
    const root = proto.get(name);
    if (!root) return [];
    root.updateMatrixWorld(true);
    const out: { geo: THREE.BufferGeometry; mat: THREE.Material; m: THREE.Matrix4 }[] = [];
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) out.push({ geo: m.geometry, mat: Array.isArray(m.material) ? m.material[0] : m.material, m: m.matrixWorld.clone() });
    });
    return out;
  };

  // the bike and rider
  const rig = new THREE.Group();
  const bikeRoot = riderG.scene;
  rig.add(bikeRoot);
  bikeRoot.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = host.tier > 0;
      m.frustumCulled = false;
    }
  });
  const wheelF = bikeRoot.getObjectByName("WheelF")!;
  const wheelR = bikeRoot.getObjectByName("WheelR")!;
  const wheelRest = { f: wheelF.position.y, r: wheelR.position.y };
  const riderNode = bikeRoot.getObjectByName("GL_Rider")!;
  const riderParent = riderNode.parent!;
  const riderHome = { pos: riderNode.position.clone(), quat: riderNode.quaternion.clone(), scale: riderNode.scale.clone() };
  const mixer = new THREE.AnimationMixer(riderNode);
  const clip = (n: string) => riderG.animations.find((c) => c.name === n);
  const act = (n: string) => {
    const c = clip(n);
    if (!c) return null;
    const a = mixer.clipAction(c);
    a.play();
    a.setEffectiveWeight(0);
    return a;
  };
  const aRide = act("ride");
  const aBack = act("back");
  const aFwd = act("fwd");
  const aCrash = act("crash");
  // the fall plays once and the rider stays lying where it ends
  if (aCrash) {
    aCrash.setLoop(THREE.LoopOnce, 1);
    aCrash.clampWhenFinished = true;
  }
  if (aRide) aRide.setEffectiveWeight(1);
  scene.add(rig);

  // Hops' ghost: the same bike in glowing see-through lime. A depth-only copy is drawn first, so only the ghost's
  // front surface shows (no inside parts and no double layers where bike and rider overlap), and a rim glow
  // (brighter where the surface turns away from the camera) gives it a clean outline against the trail.
  const ghostMat = new THREE.MeshStandardMaterial({
    color: 0xc9ff70,
    emissive: 0x6fbf1a,
    emissiveIntensity: 0.55,
    roughness: 0.45,
    metalness: 0,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });
  ghostMat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <dithering_fragment>",
      `#include <dithering_fragment>
      float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.0);
      gl_FragColor.rgb += vec3(0.62, 1.0, 0.3) * rim * 0.85;
      gl_FragColor.a = opacity * (0.42 + 0.58 * rim);`,
    );
  };
  const ghostDepth = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true });
  const ghostRig = new THREE.Group();
  const gWheels: { f: THREE.Object3D; r: THREE.Object3D }[] = [];
  const gActs: { ride: THREE.AnimationAction | null; back: THREE.AnimationAction | null; fwd: THREE.AnimationAction | null }[] = [];
  const gMixers: THREE.AnimationMixer[] = [];
  for (const pass of [ghostDepth, ghostMat]) {
    const g = cloneSkinned(bikeRoot);
    g.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = pass;
        m.castShadow = false;
        m.receiveShadow = false;
        m.renderOrder = pass === ghostDepth ? 1 : 2;
      }
    });
    ghostRig.add(g);
    gWheels.push({ f: g.getObjectByName("WheelF")!, r: g.getObjectByName("WheelR")! });
    const mx = new THREE.AnimationMixer(g.getObjectByName("GL_Rider")!);
    const a = (n: string) => {
      const c = clip(n);
      if (!c) return null;
      const x = mx.clipAction(c);
      x.play();
      x.setEffectiveWeight(n === "ride" ? 1 : 0);
      return x;
    };
    gActs.push({ ride: a("ride"), back: a("back"), fwd: a("fwd") });
    gMixers.push(mx);
  }
  ghostRig.visible = false;
  scene.add(ghostRig);

  // ink lines on your own bike and rider (after the ghost copies were made: the ghost has none)
  {
    const own: THREE.Mesh[] = [];
    bikeRoot.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) own.push(o as THREE.Mesh);
    });
    for (const m of own) outline(m, (m as THREE.SkinnedMesh).isSkinnedMesh ? 0.022 : 0.018, (m as THREE.SkinnedMesh).isSkinnedMesh ? riderNode.scale.x : 1).castShadow = false;
  }

  // ---- shared materials ---------------------------------------------------------------------------------
  const deckMat = toon({ map: plyTex });
  const steelMat = toon({ color: 0xc3ccd6 });
  const mudMat = toon({ map: mudTex, vertexColors: true });
  const faceMat = toon({ map: mudTex, vertexColors: true });
  const grassMat = toon({ map: grassTex, vertexColors: true });
  const firMat = toon({ vertexColors: true });
  const flagMat = toon({ color: 0xff6a4a, side: THREE.DoubleSide });
  const poleMat = toon({ color: 0x2b2f38 });
  const navyMat = toon({ color: 0x13213d });
  const limeMat = toon({ color: 0xb6f23a });
  const bannerMat = toon({ map: bannerTexture(finishWord) });
  const logMat = toon({ color: 0x7a4a2a });
  const logEnd = toon({ color: 0xd9b27c });
  const pitMat = toon({ color: 0x3a2416 });
  const lineMat = (() => {
    const cv = document.createElement("canvas");
    cv.width = 32;
    cv.height = 128;
    const g = cv.getContext("2d")!;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 8; j++) {
      g.fillStyle = (i + j) % 2 ? "#13213d" : "#f4f6fa";
      g.fillRect(i * 16, j * 16, 16, 16);
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return toon({ map: t });
  })();
  /** A cartoon fir: a trunk and five cone tiers, coloured per vertex (one geometry for every fir, instanced). */
  const firGeo = (L: Look) => {
    const parts: THREE.BufferGeometry[] = [];
    const paint = (g: THREE.BufferGeometry, c: string) => {
      const col = new THREE.Color(c);
      const n = g.attributes.position.count;
      const a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) a.set([col.r, col.g, col.b], i * 3);
      g.setAttribute("color", new THREE.BufferAttribute(a, 3));
      return g.toNonIndexed();
    };
    const trunk = new THREE.CylinderGeometry(0.12, 0.17, 1.1, 7);
    trunk.translate(0, 0.55, 0);
    parts.push(paint(trunk, L.fir[2]));
    for (let k = 0; k < 5; k++) {
      const r = 1.45 - k * 0.24;
      const c = new THREE.ConeGeometry(r, 1.5 - k * 0.12, 9);
      c.translate(0, 1.5 + k * 0.72, 0);
      parts.push(paint(c, k % 2 ? L.fir[1] : L.fir[0]));
    }
    const g = mergeGeometries(parts.map((p) => {
      p.deleteAttribute("uv");
      return p;
    }));
    g.computeVertexNormals();
    return g;
  };

  // ---- building a level --------------------------------------------------------------------------------
  // The camera looks from +z: the trail runs between ZF and ZB, the meadow, firs and props behind it stand at -z,
  // a low verge with a few props lies in front of it.
  let world = new THREE.Group();
  scene.add(world);
  let lvIdx = -1;
  let lv: Level = levelAt(0);
  let lookIdx = -1;
  const skies = new Map<string, Promise<THREE.Texture>>();

  const setLook = (i: number) => {
    if (i === lookIdx) return;
    lookIdx = i;
    const L = LOOKS[i];
    scene.background = new THREE.Color(L.fog);
    let sky = skies.get(L.sky);
    if (!sky) {
      sky = tex(L.sky, false).then((t) => {
        t.mapping = THREE.EquirectangularReflectionMapping;
        return t;
      });
      skies.set(L.sky, sky);
    }
    sky.then((t) => {
      if (lookIdx === i) scene.background = t;
    }).catch(() => undefined);
    scene.backgroundRotation.set(0, Math.PI, 0);
    scene.fog = new THREE.Fog(L.fog, 70, 260);
    hemi.color.set(L.hemi[0]);
    hemi.groundColor.set(L.hemi[1]);
    hemi.intensity = L.hemi[2];
    sun.color.set(L.sun[0]);
    sun.intensity = L.sun[1];
    flagMat.color.set(L.flag);
  };

  /**
   * The ground the meadow, firs and props stand on, sampled every metre from the drawn dirt line (`vd`). The trail is a
   * dirt embankment on that ground, so the grass never copies the trail's own shapes (25 Nov 2026, Shoaib: green
   * ridges and mounds beside bumps, tables and hills): `base` = the lowest the trail gets within ±BASE_W metres (pits
   * bridged), averaged over the same reach. It is never above the trail (each average takes in the trail's own height
   * at x), it follows long climbs and descents, and bumps, tables, kickers and short hills stand up out of it.
   * `pitLow` = the bottom of a pit near x (the verge in front dips into it so pits still read; 1e6 elsewhere), and
   * `wide` = base averaged over ±WIDE metres, which the meadow eases into as it runs away from the trail.
   */
  const BASE_W = 10;
  const WIDE = 24;
  let gx0 = 0;
  let vd: [number, number][] = [];
  let base = new Float32Array(1);
  let wide = new Float32Array(1);
  let pitLow = new Float32Array(1);
  let verge = new Float32Array(1);
  const sample = (a: Float32Array, x: number) => {
    const f = Math.max(0, Math.min(a.length - 1.001, x - gx0));
    const i = Math.floor(f);
    return a[i] + (a[i + 1] - a[i]) * (f - i);
  };
  /** Average of `a` over ±r samples (a running sum). */
  const boxAvg = (a: Float32Array, r: number) => {
    const n = a.length;
    const pre = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    const out = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const lo = Math.max(0, i - r);
      const hi = Math.min(n - 1, i + r);
      out[i] = (pre[hi + 1] - pre[lo]) / (hi - lo + 1);
    }
    return out;
  };
  function buildGround(xa: number, xb: number) {
    gx0 = Math.floor(xa);
    const n = Math.ceil(xb) - gx0 + 1;
    const first = vd[0][0];
    const lastX = vd[vd.length - 1][0];
    const at = (x: number) => dirtAt(lv, Math.max(first, Math.min(lastX, x)), vd);
    const pits = pitsOf(lv).map(([a, b]) => [a, b, at(a - 0.05), at(b + 0.05)] as const);
    /** The dirt with the pits bridged straight across from edge to edge. */
    const bridged = (x: number) => {
      for (const [a, b, ha, hb] of pits) if (x >= a - 0.05 && x <= b + 0.05) return ha + ((x - a) / Math.max(0.1, b - a)) * (hb - ha);
      return at(x);
    };
    // the lowest bridged dirt round each metre (a quarter-metre look, so nothing between samples dips under it)
    const lo = new Float32Array(n);
    pitLow = new Float32Array(n).fill(1e6); // "no pit here" (finite: samples are interpolated)
    for (let i = 0; i < n; i++) {
      const x = gx0 + i;
      let m = Infinity;
      for (let q = -2; q <= 2; q++) m = Math.min(m, bridged(x + q * 0.25));
      lo[i] = m;
      for (const [a, b] of pits) if (x > a - 1.5 && x < b + 1.5) pitLow[i] = Math.min(pitLow[i], at(Math.max(a, Math.min(b, x))), at((a + b) / 2));
    }
    // lowest within ±BASE_W, then averaged over ±BASE_W: every value averaged in is ≤ the trail at x
    const env = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let m = Infinity;
      for (let k = Math.max(0, i - BASE_W); k <= Math.min(n - 1, i + BASE_W); k++) m = Math.min(m, lo[k]);
      env[i] = m;
    }
    base = boxAvg(env, BASE_W);
    wide = boxAvg(base, WIDE);
    // the verge's edge in front: under the base, dipping into pits with sloped sides (a 1 m step was a wall of grass)
    const v = new Float32Array(n);
    for (let i = 0; i < n; i++) v[i] = Math.min(base[i] - 0.45, pitLow[i] - 0.55);
    verge = boxAvg(v, 2);
  }
  /** How far from the trail's edge (metres) the meadow has fully eased into the wide ground. */
  const EASE = 22;
  /** Height of the meadow behind the trail (z < ZF) or of the verge in front of it (z > ZB). */
  const groundAt = (x: number, z: number) => {
    const back = z < ZB;
    const dz = back ? Math.max(0, ZF - z) : z - ZB;
    const t = Math.min(1, dz / EASE);
    const e = t * t * (3 - 2 * t);
    const g = sample(base, x);
    // behind, the meadow runs just under the trail's back edge; in front the verge sits lower, so the earth face shows
    // the embankment, and by a pit it dips into the pit (only close to the trail, so no canyon runs across the field)
    const near = back ? g - 0.06 : sample(verge, x);
    // further out the verge never climbs towards the camera above the ground by the trail (it would hide the trail)
    const far = back ? sample(wide, x) - 0.3 : Math.min(sample(wide, x) - 0.3, g - 0.45);
    return near + (far - near) * e;
  };

  function buildLevel(i: number) {
    lvIdx = i;
    lv = levelAt(i);
    setLook(lv.world);
    const L = LOOKS[lv.world];
    world.traverse((o) => {
      const m = o as THREE.Mesh;
      if ((m.isMesh || (o as THREE.InstancedMesh).isInstancedMesh) && !o.userData.ink) m.geometry?.dispose();
    });
    scene.remove(world);
    world = new THREE.Group();
    scene.add(world);
    const rand = rng(hashStr(lv.id));
    const x0 = -20;
    const x1 = lv.finish + 30;
    vd = wheelDirt(lv);
    buildGround(x0 - 60, x1 + 60);
    const shadows = host.tier > 0;
    const lite = host.tier === 0;
    const add = (m: THREE.Mesh, cast = false, line = 0) => {
      m.castShadow = cast && shadows;
      m.receiveShadow = shadows;
      world.add(m);
      if (line) outline(m, line);
      return m;
    };

    // the trail: a slab following the dirt line; packed mud on top, layers of earth on its face
    {
      const d = vd.slice();
      d.unshift([x0, d[0][1]]);
      d.push([x1, d[d.length - 1][1]]);
      const top = { pos: [] as number[], uv: [] as number[], col: [] as number[], idx: [] as number[] };
      const face = { pos: [] as number[], uv: [] as number[], col: [] as number[], idx: [] as number[] };
      const BOT = -16;
      const v = (g: typeof top, x: number, y: number, z: number, u: number, w: number, c: THREE.Color) => {
        g.pos.push(x, y, z);
        g.uv.push(u, w);
        g.col.push(c.r, c.g, c.b);
        return g.pos.length / 3 - 1;
      };
      const white = new THREE.Color(1, 1, 1);
      const bands = [0, 0.45, 1.5, 3.4, 99];
      const bandCol = [new THREE.Color(L.dirt[0]), new THREE.Color(L.dirt[1]), new THREE.Color(L.dirt[2]), new THREE.Color(L.dirt[1]).lerp(new THREE.Color(L.dirt[2]), 0.5)];
      // the top shares its points between neighbouring pieces, so curves (hills, bumps, tables) shade smoothly; only a
      // real corner (a pit's wall, a step, the edge of a table) starts new points. One set of points per piece drew
      // every half-metre piece flat, and the cartoon light steps turned that into stripes and teeth.
      let prev: [number, number] | null = null;
      const dir = (k: number) => Math.atan2(d[k][1] - d[k - 1][1], d[k][0] - d[k - 1][0]);
      for (let k = 1; k < d.length; k++) {
        const [ax, ay] = d[k - 1];
        const [bx, by] = d[k];
        const smooth = k > 1 && Math.abs(dir(k) - dir(k - 1)) < 0.6 && prev !== null;
        const [t0, t3] = smooth && prev ? prev : [v(top, ax, ay, ZF, ax / 3, ZF / 3, white), v(top, ax, ay, ZB, ax / 3, ZB / 3, white)];
        const t1 = v(top, bx, by, ZF, bx / 3, ZF / 3, white);
        const t2 = v(top, bx, by, ZB, bx / 3, ZB / 3, white);
        top.idx.push(t0, t3, t2, t0, t2, t1);
        prev = [t1, t2];
        for (let bnd = 0; bnd < 4; bnd++) {
          const da = Math.min(bands[bnd + 1], ay - BOT);
          const db = Math.min(bands[bnd + 1], by - BOT);
          const ua = ay - bands[bnd];
          const ub = by - bands[bnd];
          const la = Math.max(ay - da, BOT);
          const lb = Math.max(by - db, BOT);
          if (ua <= la && ub <= lb) continue;
          const cc = bandCol[bnd];
          const f0 = v(face, ax, ua, ZB, ax / 4, ua / 4, cc);
          const f1 = v(face, bx, ub, ZB, bx / 4, ub / 4, cc);
          const f2 = v(face, bx, lb, ZB, bx / 4, lb / 4, cc);
          const f3 = v(face, ax, la, ZB, ax / 4, la / 4, cc);
          face.idx.push(f0, f3, f2, f0, f2, f1);
        }
      }
      for (const [g, mat] of [[top, mudMat], [face, faceMat]] as const) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(g.pos, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.uv, 2));
        geo.setAttribute("color", new THREE.Float32BufferAttribute(g.col, 3));
        geo.setIndex(g.idx);
        geo.computeVertexNormals();
        add(new THREE.Mesh(geo, mat));
      }
    }

    // the meadow: behind the trail it follows the trail's height and flattens out into the distance; in front of it a
    // verge a little lower than the trail (so the earth face and the pits still show)
    {
      const step = 1;
      const nx = Math.ceil((x1 - x0 + 80) / step) + 1;
      const near = new THREE.Color(L.grass[0]);
      const far = new THREE.Color(L.grass[1]);
      const strip = (zs: number[], yAt: (x: number, z: number, j: number) => number) => {
        const pos: number[] = [];
        const uv: number[] = [];
        const col: number[] = [];
        const idx: number[] = [];
        for (let i2 = 0; i2 < nx; i2++) {
          const x = x0 - 40 + i2 * step;
          zs.forEach((z, j) => {
            pos.push(x, yAt(x, z, j), z);
            uv.push(x / 5, z / 5);
            const c = near.clone().lerp(far, Math.min(1, Math.abs(z) / 60)).offsetHSL(0, 0, (rand() - 0.5) * 0.05);
            col.push(c.r, c.g, c.b);
          });
        }
        const nz = zs.length;
        // wound so the face looks up whichever way the z list runs
        const up = zs[1] > zs[0];
        for (let i2 = 0; i2 < nx - 1; i2++)
          for (let j = 0; j < nz - 1; j++) {
            const a = i2 * nz + j;
            if (up) idx.push(a, a + 1, a + nz + 1, a, a + nz + 1, a + nz);
            else idx.push(a, a + nz + 1, a + 1, a, a + nz, a + nz + 1);
          }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        return g;
      };
      // rows close together near the trail (where the ground follows it closely), wider apart in the distance
      const backZ = [ZF, ZF - 0.5, ZF - 1.5, ZF - 3, ZF - 5, ZF - 8, ZF - 12, ZF - 17, ZF - 24, -40, -70, -110];
      add(new THREE.Mesh(strip(backZ, (x, z) => groundAt(x, z) + (z < -30 ? (rand() - 0.5) * 0.3 : 0)), grassMat));
      const frontZ = [ZB, ZB + 0.6, ZB + 1.6, ZB + 3, ZB + 5.5, ZB + 9, 16, 30];
      add(new THREE.Mesh(strip(frontZ, (x, z) => groundAt(x, z)), grassMat));
      // where the trail runs lower than the meadow behind it (a pit), an earth bank closes the gap between them
      {
        const pos: number[] = [];
        const uv: number[] = [];
        const col: number[] = [];
        const idx: number[] = [];
        const cc = new THREE.Color(L.dirt[1]);
        for (let x = x0; x < x1; x += 0.5) {
          const h0 = dirtAt(lv, x, vd);
          const h1 = dirtAt(lv, x + 0.5, vd);
          const g0 = groundAt(x, ZF);
          const g1 = groundAt(x + 0.5, ZF);
          if (g0 - h0 < 0.05 && g1 - h1 < 0.05) continue;
          const b = pos.length / 3;
          for (const [px, py] of [[x, Math.min(h0, g0)], [x + 0.5, Math.min(h1, g1)], [x + 0.5, g1], [x, g0]]) {
            pos.push(px, py, ZF + 0.01);
            uv.push(px / 4, py / 4);
            col.push(cc.r, cc.g, cc.b);
          }
          idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
        }
        if (idx.length) {
          const g = new THREE.BufferGeometry();
          g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
          g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
          g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
          g.setIndex(idx);
          g.computeVertexNormals();
          add(new THREE.Mesh(g, faceMat));
        }
      }
    }

    // ramps: plywood decks on steel scaffolding (posts at both edges, rails and cross braces between them)
    {
      const decks: THREE.BufferGeometry[] = [];
      const tubes: THREE.Matrix4[] = [];
      const tube = (a: THREE.Vector3, b: THREE.Vector3) => {
        const len = a.distanceTo(b);
        if (len < 0.05) return;
        const mid = a.clone().add(b).multiplyScalar(0.5);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        tubes.push(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, len, 1)));
      };
      const Z0 = ZF + 0.45;
      const Z1 = ZB - 0.45;
      for (const run of lv.wood) {
        const pos: number[] = [];
        const uv: number[] = [];
        const idx: number[] = [];
        let u = 0;
        for (let k = 0; k < run.length; k++) {
          const [x, y] = run[k];
          if (k > 0) u += Math.hypot(x - run[k - 1][0], y - run[k - 1][1]);
          const n = pos.length / 3;
          // deck top, its front edge (the plywood's thickness) and the same on the far side
          pos.push(x, y, Z0, x, y, Z1, x, y - 0.06, Z1, x, y - 0.06, Z0);
          uv.push(u / 2.4, 0, u / 2.4, 1.6, u / 2.4, 1.62, u / 2.4, 0.02);
          if (k > 0) {
            const p = n - 4;
            idx.push(p, p + 1, n + 1, p, n + 1, n); // top
            idx.push(p + 1, p + 2, n + 2, p + 1, n + 2, n + 1); // near edge
            idx.push(p + 3, p, n, p + 3, n, n + 3); // far edge
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        decks.push(g);
        // scaffolding: a bay every ~1.4 m
        const xa = run[0][0];
        const xb = run[run.length - 1][0];
        const nb = Math.max(1, Math.round((xb - xa) / 1.4));
        const yAt = (px: number) => {
          for (let q = 1; q < run.length; q++)
            if (px <= run[q][0] + 1e-6) {
              const t = (px - run[q - 1][0]) / Math.max(1e-6, run[q][0] - run[q - 1][0]);
              return run[q - 1][1] + t * (run[q][1] - run[q - 1][1]);
            }
          return run[run.length - 1][1];
        };
        let prev: { x: number; top: number; g: number } | null = null;
        for (let k = 0; k <= nb; k++) {
          const px = Math.min(Math.max(xa + ((xb - xa) * k) / nb, xa + 0.06), xb - 0.06);
          const top = yAt(px) - 0.1;
          const gy = Math.min(top, dirtAt(lv, px));
          const here = { x: px, top, g: gy };
          if (top - gy > 0.25) {
            for (const z of [Z0, Z1]) tube(new THREE.Vector3(px, gy, z), new THREE.Vector3(px, top, z));
            tube(new THREE.Vector3(px, top, Z0), new THREE.Vector3(px, top, Z1));
            // a rail across low down when it's tall
            if (top - gy > 1.2) tube(new THREE.Vector3(px, gy + 0.35, Z0), new THREE.Vector3(px, gy + 0.35, Z1));
          }
          if (prev) {
            for (const z of [Z0, Z1]) {
              tube(new THREE.Vector3(prev.x, prev.top, z), new THREE.Vector3(px, top, z));
              const lo = Math.max(prev.g, gy) + 0.3;
              if (Math.min(prev.top, top) - lo > 0.5) tube(new THREE.Vector3(prev.x, lo, z), new THREE.Vector3(px, Math.min(top, prev.top + 2) - 0.08, z));
            }
          }
          prev = here;
        }
      }
      if (decks.length) add(new THREE.Mesh(mergeGeometries(decks), deckMat), true, 0.025);
      if (tubes.length) {
        const cyl = new THREE.CylinderGeometry(0.045, 0.045, 1, 7, 1, true);
        const im = new THREE.InstancedMesh(cyl, steelMat, tubes.length);
        tubes.forEach((m, k) => im.setMatrixAt(k, m));
        add(im, true);
        outline(im, 0.02);
      }
    }

    // crates, barrels and logs on the trail
    const place = (parts: ReturnType<typeof meshesOf>, mats: THREE.Matrix4[], line = 0.03) => {
      for (const p of parts) {
        const im = new THREE.InstancedMesh(p.geo, p.mat, mats.length);
        mats.forEach((m, k) => im.setMatrixAt(k, m.clone().multiply(p.m)));
        im.castShadow = shadows;
        im.receiveShadow = shadows;
        world.add(im);
        if (line) outline(im, line);
      }
    };
    const crates: THREE.Matrix4[] = [];
    const barrels: THREE.Matrix4[] = [];
    const logs: THREE.BufferGeometry[] = [];
    const logEnds: THREE.BufferGeometry[] = [];
    // the crate model is 0.83 long, 0.35 high and 0.41 deep; the barrel 0.56 across and 0.88 long
    for (const d of lv.deco) {
      if (d.kind === "crate") {
        const n = Math.max(1, Math.round(d.w / Math.max(0.5, d.h * 1.6)));
        const s = d.w / n;
        const sx = s / 0.83;
        const sz = Math.max(sx, 0.8);
        const nz = Math.max(1, Math.floor((ZB - ZF - 0.6) / (0.41 * sz)));
        for (let k = 0; k < n; k++)
          for (let q = 0; q < nz; q++) {
            const z = ZF + 0.3 + (q + 0.5) * ((ZB - ZF - 0.6) / nz);
            crates.push(new THREE.Matrix4().compose(
              new THREE.Vector3(d.x + s * (k + 0.5), d.y, z),
              new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (rand() - 0.5) * 0.08, 0)),
              new THREE.Vector3(sx, d.h / 0.35, ((ZB - ZF - 0.6) / nz) / 0.41 * 0.96),
            ));
          }
      } else if (d.kind === "barrel") {
        const s = d.h / 0.56;
        const len = 0.88 * Math.max(1, d.w / 0.56);
        const nz = Math.max(1, Math.floor((ZB - ZF - 0.4) / (len + 0.1)));
        for (let q = 0; q < nz; q++) {
          const z = ZF + 0.2 + (q + 0.5) * ((ZB - ZF - 0.4) / nz) - len / 2;
          barrels.push(new THREE.Matrix4().compose(
            new THREE.Vector3(d.x + d.w / 2, d.y + d.h / 2, z),
            new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, (rand() - 0.5) * 0.6)),
            new THREE.Vector3(d.w / 0.56, len / 0.88, s),
          ));
        }
      } else if (d.kind === "log") {
        const r = d.w / 2;
        const c = new THREE.CylinderGeometry(r, r, ZB - ZF - 0.6, 14, 1, true);
        c.rotateX(Math.PI / 2);
        c.translate(d.x + r, d.y + r, 0);
        logs.push(c);
        for (const z of [ZF + 0.3, ZB - 0.3]) {
          const e = new THREE.CircleGeometry(r, 14);
          if (z < 0) e.rotateY(Math.PI);
          e.translate(d.x + r, d.y + r, z);
          logEnds.push(e);
        }
      }
    }
    if (crates.length) place(meshesOf("crate"), crates);
    if (barrels.length) place(meshesOf("barrel"), barrels);
    if (logs.length) {
      add(new THREE.Mesh(mergeGeometries(logs), logMat), true, 0.025);
      add(new THREE.Mesh(mergeGeometries(logEnds), logEnd));
    }

    // pits: a dark floor so a fall reads as a fall
    for (let k = 1; k < lv.dirt.length - 1; k++) {
      const [ax, ay] = lv.dirt[k];
      const [bx, by] = lv.dirt[k + 1];
      if (Math.abs(ay - by) < 1e-6 && ay < dirtAt(lv, ax - 0.5) - 2 && bx - ax > 1) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(bx - ax, ZB - ZF), pitMat);
        p.rotation.x = -Math.PI / 2;
        p.position.set((ax + bx) / 2, ay + 0.02, 0);
        world.add(p);
      }
    }

    // feather flags at the checkpoints (behind the trail), and the finish arch
    {
      const poles: THREE.BufferGeometry[] = [];
      const sails: THREE.BufferGeometry[] = [];
      const sail = new THREE.Shape();
      sail.moveTo(0, 0.5);
      sail.lineTo(0, 3.05);
      sail.quadraticCurveTo(0.42, 3.15, 0.62, 2.75);
      sail.quadraticCurveTo(0.5, 1.4, 0.34, 0.5);
      sail.lineTo(0, 0.5);
      for (const fx of lv.flags) {
        const fy = dirtAt(lv, fx);
        const p = new THREE.CylinderGeometry(0.035, 0.035, 3.2, 6);
        p.translate(fx, fy + 1.6, ZF - 0.35);
        poles.push(p);
        const sg = new THREE.ShapeGeometry(sail, 6);
        sg.translate(fx + 0.03, fy, ZF - 0.35);
        sails.push(sg);
      }
      if (poles.length) {
        add(new THREE.Mesh(mergeGeometries(poles), poleMat), true);
        add(new THREE.Mesh(mergeGeometries(sails), flagMat), true, 0.02);
      }
      const fx = lv.finish;
      const fy = dirtAt(lv, fx);
      const posts: THREE.BufferGeometry[] = [];
      for (const dx of [-2.9, 2.9]) {
        const b = new THREE.BoxGeometry(0.32, 4.8, 0.32);
        b.translate(fx + dx, fy + 2.4, ZF - 0.5);
        posts.push(b);
      }
      add(new THREE.Mesh(mergeGeometries(posts), navyMat), true, 0.025);
      const banner = add(new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.15, 0.3), [limeMat, limeMat, limeMat, limeMat, bannerMat, navyMat]), true);
      banner.position.set(fx, fy + 4.5, ZF - 0.5);
      outline(banner, 0.025);
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.8, ZB - ZF), lineMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(fx, fy + 0.03, 0);
      world.add(line);
    }

    // scenery: cartoon firs behind (rows of them in the distance), props on both verges
    {
      const firs: THREE.Matrix4[] = [];
      const span = (x1 - x0) / 100;
      const firAt = (x: number, z: number, s: number) => {
        const y = groundAt(x, z);
        firs.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y - 0.1, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * 6.28, 0)), new THREE.Vector3(s, s * (0.9 + rand() * 0.35), s)));
      };
      const nNear = Math.round(span * (lite ? 16 : 30));
      for (let k = 0; k < nNear; k++) firAt(x0 - 20 + rand() * (x1 - x0 + 40), -6 - rand() * 22, 0.75 + rand() * 0.6);
      const nFar = Math.round(span * (lite ? 18 : 40));
      for (let k = 0; k < nFar; k++) firAt(x0 - 40 + rand() * (x1 - x0 + 80), -30 - rand() * 60, 1.1 + rand() * 0.8);
      const fg = firGeo(L);
      const im = new THREE.InstancedMesh(fg, firMat, firs.length);
      firs.forEach((m, k) => im.setMatrixAt(k, m));
      im.castShadow = shadows;
      world.add(im);
      outline(im, 0.07);
      // tyres, stumps and mossy rocks along both sides
      const props: Record<string, THREE.Matrix4[]> = { tyre: [], crate: [], barrel: [] };
      const nProps = Math.round(span * (lite ? 14 : 26));
      for (let k = 0; k < nProps; k++) {
        const kind = (["tyre", "tyre", "crate", "barrel", "tyre"] as const)[Math.floor(rand() * 5)];
        const front = rand() < 0.35;
        const x = x0 - 10 + rand() * (x1 - x0 + 20);
        const z = front ? ZB + 1.2 + rand() * 4 : ZF - 1.2 - rand() * 4;
        const y = groundAt(x, z) - 0.03;
        const s = kind === "tyre" ? 1 : 0.9 + rand() * 0.3;
        const q = kind === "tyre" && rand() < 0.5 ? new THREE.Euler(Math.PI / 2, 0, rand() * 6.28) : new THREE.Euler(0, rand() * 6.28, 0);
        const lift = kind === "tyre" && q.x !== 0 ? 0 : 0;
        props[kind].push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + lift, z), new THREE.Quaternion().setFromEuler(q), new THREE.Vector3(s, s, s)));
        // tyres come in stacks
        if (kind === "tyre" && q.x !== 0) {
          const h = 1 + Math.floor(rand() * 3);
          for (let t = 1; t < h; t++) props.tyre.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + t * 0.16, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, rand() * 6.28)), new THREE.Vector3(1, 1, 1)));
        }
      }
      for (const [k, ms] of Object.entries(props)) if (ms.length) place(meshesOf(k), ms, 0.03);
    }
  }

  // ---- the run ----------------------------------------------------------------------------------------
  let st: State | null = null;
  /** Hops' lesson: his whole run recorded once as poses, played one obstacle at a time (see `lesson`). */
  let ghostIn: Inputs | null = null;
  let gPose: Float32Array | null = null;
  let gN = 0;
  let gIdx = 0;
  let gEnd = 0;
  let gWait = 0;
  let gFade = 0;
  let gLean = 0;
  let log: Inputs = [];
  /** The menu's attract ride: Hops' run played from its inputs, then again from the start. */
  let demo: Inputs | null = null;
  let demoI = 0;
  let demoEnd = 0;
  const demoKeys = () => {
    if (!demo || !st) return 0;
    while (demoI + 1 < demo.length && demo[demoI + 1][0] <= st.t) demoI++;
    return demo[demoI] && demo[demoI][0] <= st.t ? demo[demoI][1] : 0;
  };
  let lastKeys = -1;
  let running = false;
  let paused = false;
  let ended = false;
  let acc = 0;
  let lean = 0;
  const riderVel = new THREE.Vector3();
  let riderLoose = false;

  const camPos = new THREE.Vector3(0, 2, 20);
  const camLook = new THREE.Vector3();
  let camLead = 3;
  let aspect = 1;

  function attachRider() {
    if (!riderLoose) return;
    riderLoose = false;
    scene.remove(riderNode);
    riderParent.add(riderNode);
    riderNode.position.copy(riderHome.pos);
    riderNode.quaternion.copy(riderHome.quat);
    riderNode.scale.copy(riderHome.scale);
    aCrash?.stop();
    aCrash?.play();
    aCrash?.setEffectiveWeight(0);
  }
  function loosenRider(b: State["bike"]) {
    if (riderLoose) return;
    riderLoose = true;
    riderNode.updateMatrixWorld(true);
    const wp = new THREE.Vector3();
    const wq = new THREE.Quaternion();
    const ws = new THREE.Vector3();
    riderNode.matrixWorld.decompose(wp, wq, ws);
    riderParent.remove(riderNode);
    scene.add(riderNode);
    riderNode.position.copy(wp);
    riderNode.quaternion.copy(wq);
    riderNode.scale.copy(ws);
    riderVel.set(b.vx * 0.6, Math.max(1.5, b.vy * 0.3 + 2), 0);
    // stand the rider up (only the facing kept): the fall clip lays the body down from its feet, so any roll here
    // swung the body under the ground
    riderNode.rotation.set(0, riderNode.rotation.y, 0);
    if (aCrash) {
      aCrash.reset();
      aCrash.setEffectiveWeight(1);
    }
    aRide?.setEffectiveWeight(0);
    aBack?.setEffectiveWeight(0);
    aFwd?.setEffectiveWeight(0);
  }

  function placeRig(r: THREE.Group, b: State["bike"], wf: THREE.Object3D, wr: THREE.Object3D) {
    r.position.set(b.x, b.y, 0);
    r.rotation.set(0, 0, b.a);
    wf.rotation.z = -b.fs;
    wr.rotation.z = -b.rs;
    wf.position.y = (r === rig ? wheelRest.f : wheelRest.f) + Math.min(0.12, b.fc);
    wr.position.y = (r === rig ? wheelRest.r : wheelRest.r) + Math.min(0.12, b.rc);
  }

  function fitCamera() {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    aspect = w / h;
    camera.aspect = aspect;
    // show about 19 m of trail across a wide screen (more as the bike speeds up), a little less height on tall ones
    camera.fov = aspect >= 1 ? 38 : 50;
    camera.updateProjectionMatrix();
  }
  fitCamera();

  /** Tests only (`__df.zoom`): metres across the screen, 0 = the game's own framing. */
  let testWide = 0;
  let testAt = [0, 0];
  /** How far behind the rider the camera sits (radians round from straight side-on). */
  const YAW = 0.33;
  const view = () => {
    if (!st) return;
    const b = st.bike;
    const speed = Math.hypot(b.vx, b.vy);
    camLead += ((2.5 + Math.max(-2, Math.min(6, b.vx * 0.32))) - camLead) * 0.04;
    const wide = testWide || (aspect >= 1 ? 19 : 15) + Math.min(7, speed * 0.3);
    // distance so `wide` metres fit across
    const vfov = (camera.fov * Math.PI) / 180;
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
    const dist = wide / 2 / Math.tan(hfov / 2);
    const bx = riderLoose && st.crash > 0 ? b.x : b.x;
    const tx = bx + (testWide ? testAt[0] : camLead);
    const ty = testWide ? b.y + testAt[1] : Math.max(dirtAt(lv, bx) + 1.4, b.y + 0.9);
    camLook.x += (tx - camLook.x) * 0.12;
    camLook.y += (ty - camLook.y) * 0.08;
    // a follow camera a little behind the rider and above the trail (the look Shoaib approved, 24 Nov 2026)
    camPos.set(camLook.x - Math.sin(YAW) * dist, camLook.y + dist * 0.11, Math.cos(YAW) * dist);
    camera.position.copy(camPos);
    camera.lookAt(camLook.x, camLook.y, 0);
    // the shadow box follows the bike
    const L = LOOKS[lookIdx < 0 ? 0 : lookIdx];
    sun.position.set(b.x + L.sunDir[0], b.y + L.sunDir[1], L.sunDir[2]);
    sun.target.position.set(b.x, b.y, 0);
  };

  function snapNow(s: State): Snap {
    return {
      secs: timeOf(s),
      flips: s.flips,
      crashes: s.crashes,
      prog: progressOf(s),
      flag: s.flag,
      flags: s.lv.flags.length,
      speed: Math.hypot(s.bike.vx, s.bike.vy),
      done: s.done,
      air: !s.bike.rg && !s.bike.fg,
      stuck: stuckFor > 3,
    };
  }
  /** Seconds the bike hasn't got further along (the HUD then points at "back to the last flag"). */
  let stuckFor = 0;
  let stuckX = -1e9;

  let raf = 0;
  let last = performance.now();
  let snapAt = 0;
  let slowSince = 0;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    const frameMs = now - last;
    last = now;
    let ev = 0;
    if (st && running && !paused && !st.done) {
      acc += dt;
      let n = 0;
      while (acc >= DT && n < 30) {
        const k = demo ? demoKeys() : host.keys();
        if (!demo && k !== lastKeys) {
          log.push([st.t, k]);
          lastKeys = k;
        }
        step(st, k);
        ev |= st.ev;
        if (gPose && gWait <= 0) {
          if (gIdx < gEnd) gIdx++;
          else gWait = LESSON_PAUSE;
        }
        acc -= DT;
        n++;
        if (st.done) break;
      }
      if (n === 30) acc = 0;
    }
    if (st) {
      const b = st.bike;
      const k = !running || paused ? 0 : demo ? demoKeys() : host.keys();
      const want = st.crash > 0 ? 0 : ((k & Key.Back) ? 1 : 0) - ((k & Key.Fwd) ? 1 : 0);
      lean += (want - lean) * Math.min(1, dt * 9);
      if (!riderLoose) {
        aRide?.setEffectiveWeight(1 - Math.abs(lean));
        aBack?.setEffectiveWeight(Math.max(0, lean));
        aFwd?.setEffectiveWeight(Math.max(0, -lean));
      }
      if (ev & 2) {
        loosenRider(b);
        if (!demo) dfSound.crash();
      }
      if (riderLoose) {
        riderVel.y -= 14 * dt;
        riderNode.position.addScaledVector(riderVel, dt);
        const gy = Math.max(groundY(lv, riderNode.position.x), dirtAt(lv, riderNode.position.x)) + 0.02;
        if (riderNode.position.y <= gy) {
          // on the ground: the feet rest on the dirt and the slide slows down
          riderNode.position.y = gy;
          riderVel.y = 0;
          riderVel.x *= Math.max(0, 1 - dt * 4);
        }
        if (st.crash === 0) attachRider();
      }
      placeRig(rig, b, wheelF, wheelR);
      if (gPose) lessonFrame(running && !paused && !st.done ? dt : 0);
      if (demo) {
        // the attract ride stays quiet, keeps out of the HUD and starts over a moment after the finish
        ev = 0;
        if (st.done && (demoEnd += dt) > 1.4) reset(lvIdx, true);
      }
      if (ev & 16) dfSound.land(Math.min(1, Math.abs(b.vy) / 8));
      if (ev & 1) dfSound.flip(st.lastFlips);
      if (ev & 4) dfSound.flag();
      if (ev & 8) dfSound.finish();
      if (b.x > stuckX + 0.6 || st.crash > 0 || st.done || !running) {
        stuckX = b.x;
        stuckFor = 0;
      } else if (!paused) stuckFor += dt;
      if (running && !paused && !st.done && st.crash === 0 && !demo) dfSound.engine(Math.hypot(b.vx, b.vy), (k & Key.Gas) !== 0, !b.rg && !b.fg);
      else dfSound.idle();
      if (ev) host.onEvent(ev, st);
      if (demo) {
        /* nothing reaches the HUD */
      } else if (now - snapAt > 100) {
        snapAt = now;
        host.onSnap(snapNow(st));
      }
      if (st.done && !ended && !demo) {
        ended = true;
        host.onSnap(snapNow(st));
        host.onEnd(st);
      }
    }
    mixer.update(dt);
    if (ghostRig.visible) {
      for (const m of gMixers) m.update(dt);
    }
    view();
    renderer.render(scene, camera);
    // too slow for this screen: a smaller picture now, a lower level next time (never a material swap mid-run)
    if (frameMs > 40 && running) {
      if (!slowSince) slowSince = now;
      else if (now - slowSince > 3000 && ratio > 1) {
        ratio = Math.max(1, ratio - 0.25);
        renderer.setPixelRatio(ratio);
        fitCamera();
        slowSince = 0;
        if (host.tier > 0) host.onSlow?.((host.tier - 1) as Tier);
      }
    } else slowSince = 0;
  }

  const onResize = () => fitCamera();
  window.addEventListener("resize", onResize);
  const ro = new ResizeObserver(onResize);
  ro.observe(el);

  // ---- Hops' lesson ------------------------------------------------------------------------------------
  // Riding his whole run beside you, the ghost was soon gone off the screen and nobody could learn from it. Now he
  // shows ONE obstacle at a time: he starts just behind you, rides the next obstacle (a kicker and its landing count
  // as one), fades out, and comes back to wherever you are to show it again, or the next one once you're past it.
  /** Metres behind you he starts, the most one lesson rides, without an obstacle ahead how far, the pause between. */
  const LESSON_BACK = 1.5;
  const LESSON_MAX = 26;
  const LESSON_SPAN = 12;
  const LESSON_PAUSE = 0.7;
  const P = 8; // floats a pose: x, y, a, fs, rs, fc, rc, keys
  function setLesson(g: Inputs | null) {
    gPose = null;
    ghostRig.visible = false;
    if (!g) return;
    const s = newRun(lv);
    const max = HZ * 300;
    const buf = new Float32Array(max * P);
    let i = 0;
    let keys = 0;
    let n = 0;
    while (!s.done && n < max) {
      while (i < g.length && g[i][0] <= s.t) keys = g[i++][1];
      step(s, keys);
      const b = s.bike;
      buf.set([b.x, b.y, b.a, b.fs, b.rs, b.fc, b.rc, s.crash > 0 ? -1 : keys], n * P);
      n++;
    }
    gPose = buf;
    gN = n;
    nextLesson();
  }
  /** The first pose at or after x (binary search: x only grows along Hops' clean run). */
  function poseAt(x: number) {
    let lo = 0;
    let hi = gN - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (gPose![m * P] < x) lo = m + 1;
      else hi = m;
    }
    return lo;
  }
  function nextLesson() {
    if (!gPose || !st) return;
    const px = st.bike.x;
    // the next obstacle ahead of the rider, joined with any that follows within 6 m (a kicker and its landing)
    const ahead = lv.deco.filter((d) => d.x + d.w > px + 0.8).sort((a, b) => a.x - b.x);
    let end = px + LESSON_SPAN;
    if (ahead.length) {
      end = ahead[0].x + ahead[0].w;
      for (let k = 1; k < ahead.length && ahead[k].x - end < 6; k++) end = Math.max(end, ahead[k].x + ahead[k].w);
      end = Math.min(px + LESSON_MAX, end + 3.5);
    }
    gIdx = poseAt(px - LESSON_BACK);
    gEnd = Math.max(gIdx + 1, Math.min(gN - 1, poseAt(end)));
    gWait = 0;
    gFade = 0;
  }
  function lessonFrame(dt: number) {
    if (!gPose) return;
    if (gWait > 0) {
      gWait -= dt;
      gFade = Math.max(0, gFade - dt * 4);
      if (gWait <= 0) nextLesson();
    } else gFade = Math.min(1, gFade + dt * 4);
    const o = gIdx * P;
    const p = gPose;
    const b = { x: p[o], y: p[o + 1], a: p[o + 2], fs: p[o + 3], rs: p[o + 4], fc: p[o + 5], rc: p[o + 6] } as State["bike"];
    for (const w of gWheels) placeRig(ghostRig, b, w.f, w.r);
    ghostMat.opacity = 0.62 * gFade;
    ghostRig.visible = gFade > 0.01;
    // he leans the way his keys say, so you can see what he presses
    const k = p[o + 7];
    const want = k < 0 ? 0 : ((k & Key.Back) ? 1 : 0) - ((k & Key.Fwd) ? 1 : 0);
    gLean += (want - gLean) * Math.min(1, dt * 9);
    for (const a of gActs) {
      a.ride?.setEffectiveWeight(1 - Math.abs(gLean));
      a.back?.setEffectiveWeight(Math.max(0, gLean));
      a.fwd?.setEffectiveWeight(Math.max(0, -gLean));
    }
  }

  const reset = (i: number, run: boolean) => {
    if (i !== lvIdx) buildLevel(i);
    attachRider();
    st = newRun(lv);
    stuckX = -1e9;
    stuckFor = 0;
    log = [];
    lastKeys = -1;
    demoI = 0;
    demoEnd = 0;
    acc = 0;
    ended = false;
    running = run;
    paused = false;
    lean = 0;
    camLook.set(st.bike.x + 3, st.bike.y + 1.4, 0);
    camLead = 3;
    setLesson(ghostIn);
    placeRig(rig, st.bike, wheelF, wheelR);
    view();
  };

  // build the first level and compile every material behind the start card
  reset(0, false);
  // the ghost's two materials too (it is hidden until Teach me, and hidden things aren't compiled)
  ghostRig.visible = true;
  ghostRig.position.set(st!.bike.x, st!.bike.y, 0);
  await renderer.compileAsync(scene, camera).catch(() => undefined);
  ghostRig.visible = false;
  last = performance.now();
  raf = requestAnimationFrame(frame);
  if ((window as { __GL_TEST__?: boolean }).__GL_TEST__) (window as { __df?: unknown }).__df = { camera, scene, renderer, state: () => st, view, zoom: (w: number, x = 0, y = 0.9) => ((testWide = w), (testAt = [x, y])), ghost: () => (gPose ? { x: gPose[gIdx * P], end: gPose[gEnd * P], on: ghostRig.visible } : null) };

  return {
    show(i, d) {
      ghostIn = null;
      demo = d ?? null;
      reset(i, !!demo);
    },
    start(i, g) {
      ghostIn = g ?? null;
      demo = null;
      reset(i, true);
    },
    toFlag() {
      if (!st || st.done) return;
      if (st.crash === 0) {
        st.crash = 1;
      }
    },
    setGhost(g) {
      ghostIn = g;
      setLesson(g);
    },
    setPaused(p) {
      paused = p;
      if (p) dfSound.idle();
    },
    state: () => st,
    inputs: () => log,
    resize: fitCamera,
    dispose() {
      cancelAnimationFrame(raf);
      dfSound.stop();
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) m.geometry?.dispose();
      });
      releaseGL(renderer);
      renderer.domElement.remove();
    },
  };
}

// keep the wheel rest positions in the engine and the model in step (FRONT/REAR are the physics' wheel centres)
void FRONT;
void REAR;
