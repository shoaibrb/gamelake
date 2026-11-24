/**
 * Dirt Flip's 3D view (three.js, loaded with import() after the start card): the trail built from the level's outline
 * (dirt slab with layered earth on its face, wooden ramps on legs, crates, barrels, logs, flags and the finish arch), the
 * field and hills behind it, the bike and rider (our own model, rider.glb) and the clock that runs the engine at 240 steps
 * a second. The page (DirtFlip.tsx) draws every HUD and card and talks to this through `DFGame`.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { releaseGL } from "../shared/gl";
import type { Tier } from "../shared/gpuTier";
import { dfSound } from "./audio";
import { DT, FRONT, HZ, REAR, Key, groundY, newRun, progressOf, step, timeOf, type Inputs, type Level, type State } from "./engine";
import { levelAt } from "./levels";

export const ART = ["/dirtflip/rider.glb", "/dirtflip/kit.glb"];
// The trail runs between ZF and ZB in depth. The camera looks from +z: the trail's earth face stands on ZB, and the
// field and scenery are built from ZB outwards and mirrored behind the trail (see mirrored()).
const ZF = -2.3;
const ZB = 2.3;

export type Snap = { secs: number; flips: number; crashes: number; prog: number; flag: number; flags: number; speed: number; done: boolean; air: boolean };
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
  /** Shows a level with the bike waiting at the start (the start card sits over it). */
  show: (level: number) => void;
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
  sky: [string, string, string];
  fog: string;
  hemi: [number, number, number];
  sun: [number, number];
  sunDir: [number, number, number];
  hills: string[];
  field: string;
  dirt: [string, string, string];
};
const LOOKS: Look[] = [
  {
    // Pine Ridge: a clear morning
    sky: ["#5aa7e8", "#a8d4f3", "#e6f4fb"],
    fog: "#cfe7f4",
    hemi: [0xe6f3ff, 0x5c7a3c, 1.3],
    sun: [0xfff4e2, 2.4],
    sunDir: [-14, 22, 18],
    hills: ["#c9e1d6", "#a9d3a8", "#7fbf73", "#5fae4a"],
    field: "#5fae4a",
    dirt: ["#a8693e", "#7c4a2c", "#5e3621"],
  },
  {
    // Golden Hour: the same ridge at sunset
    sky: ["#2a2f6b", "#ff8f6b", "#ffd2a1"],
    fog: "#f6b98c",
    hemi: [0xffd9b8, 0x4a3c3c, 1.05],
    sun: [0xffb878, 2.7],
    sunDir: [-22, 9, 14],
    hills: ["#c58a86", "#9b7a6a", "#6f8a4a", "#5a8a3c"],
    field: "#5e8f3e",
    dirt: ["#b8693a", "#87462a", "#5a3020"],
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

/** Height of the dirt line at x. */
function dirtAt(lv: Level, x: number): number {
  const d = lv.dirt;
  for (let i = 1; i < d.length; i++) {
    const [ax, ay] = d[i - 1];
    const [bx, by] = d[i];
    if (x >= ax && x <= bx) return bx - ax < 1e-6 ? Math.min(ay, by) : ay + ((x - ax) / (bx - ax)) * (by - ay);
  }
  return d[d.length - 1][1];
}

function skyTexture(c: [string, string, string]) {
  const cv = document.createElement("canvas");
  cv.width = 4;
  cv.height = 256;
  const g = cv.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, c[0]);
  gr.addColorStop(0.55, c[1]);
  gr.addColorStop(1, c[2]);
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Planks for the wooden ramps: boards across the ramp with dark gaps and a little grain. */
function plankTexture() {
  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 128;
  const g = cv.getContext("2d")!;
  g.fillStyle = "#c98b4e";
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 4; i++) {
    g.fillStyle = i % 2 ? "#c2834a" : "#d0955a";
    g.fillRect(i * 32, 0, 30, 128);
    g.fillStyle = "#7a4a26";
    g.fillRect(i * 32 + 30, 0, 2, 128);
  }
  g.globalAlpha = 0.12;
  g.strokeStyle = "#6b3e1e";
  for (let k = 0; k < 18; k++) {
    g.beginPath();
    const x = (k * 37) % 128;
    g.moveTo(x, 0);
    g.bezierCurveTo(x + 4, 40, x - 4, 80, x + 2, 128);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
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
  const [riderG, kitG] = await Promise.all(ART.map((u) => loader.loadAsync(u)));
  const proto = new Map<string, THREE.Object3D>();
  for (const c of [...kitG.scene.children]) proto.set(c.name, c);
  const meshesOf = (name: string): { geo: THREE.BufferGeometry; mat: THREE.Material; m: THREE.Matrix4 }[] => {
    const root = proto.get(name);
    if (!root) return [];
    root.updateMatrixWorld(true);
    const out: { geo: THREE.BufferGeometry; mat: THREE.Material; m: THREE.Matrix4 }[] = [];
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      if (mats.length === 1) out.push({ geo: m.geometry, mat: mats[0], m: m.matrixWorld.clone() });
      else
        m.geometry.groups.forEach((g) => {
          const sub = m.geometry.clone();
          sub.setIndex(Array.from((m.geometry.index!.array as ArrayLike<number>)).slice(g.start, g.start + g.count));
          sub.clearGroups();
          out.push({ geo: sub, mat: mats[g.materialIndex ?? 0], m: m.matrixWorld.clone() });
        });
    });
    return out;
  };
  // leaves and flowers are cut-outs: keep them two-sided with an alpha test (no sorting)
  kitG.scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    for (const mt of Array.isArray(m.material) ? m.material : [m.material]) {
      const s = mt as THREE.MeshStandardMaterial;
      if (s.transparent || s.alphaTest > 0) {
        s.transparent = false;
        s.alphaTest = 0.5;
        s.side = THREE.DoubleSide;
      }
    }
  });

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


  // ---- hands on the grips -------------------------------------------------------------------------------
  // The clips were made for another bike, so the hands floated through the bar (24 Nov 2026, Shoaib). After the
  // clips each frame a two-bone IK bends elbow and shoulder so each palm lands on its grip (the bike mesh's grip
  // rubber, bike-root units). Leaning clips keep their body; only the arms follow the bar.
  /** Radians each finger joint closes by (knuckle, middle, tip). */
  const CURL = [1.1, 1.3, 1.0];
  /** Where the knuckles go, from the grip's middle (bike units): a little in front of and over the bar. */
  const KNUCKLE = new THREE.Vector3(0.03, 0.025, 0);
  const GRIP = [new THREE.Vector3(0.4, 1.25, 0.355), new THREE.Vector3(0.4, 1.25, -0.355)];
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _t = new THREE.Vector3();
  const _p = new THREE.Vector3(), _u = new THREE.Vector3(), _v = new THREE.Vector3(), _ax = new THREE.Vector3();
  const _q = new THREE.Quaternion(), _pq = new THREE.Quaternion(), _wq = new THREE.Quaternion();
  /** Turns `bone` by the world rotation `dq` (about its own joint). */
  function turnWorld(bone: THREE.Object3D, dq: THREE.Quaternion) {
    bone.getWorldQuaternion(_wq);
    bone.parent!.getWorldQuaternion(_pq);
    bone.quaternion.copy(_pq.invert().multiply(dq).multiply(_wq));
    bone.updateMatrixWorld(true);
  }
  function makeArms(root: THREE.Object3D, bike: THREE.Object3D) {
    const side = (lr: string, g: THREE.Vector3) => {
      const up = root.getObjectByName(`mixamorig${lr}Arm`)!;
      const lo = root.getObjectByName(`mixamorig${lr}ForeArm`)!;
      const hand = root.getObjectByName(`mixamorig${lr}Hand`)!;
      const palm = root.getObjectByName(`mixamorig${lr}HandIndex1`)!;
      const fingers = [palm, root.getObjectByName(`mixamorig${lr}HandIndex2`)!, root.getObjectByName(`mixamorig${lr}HandIndex3`)!];
      return { up, lo, hand, palm, fingers, g };
    };
    // the rider's left hand holds the grip on its own left (+z here faces the camera; the rider faces +x)
    const arms = [side("Left", GRIP[1]), side("Right", GRIP[0])];
    // which grip is nearer each hand is decided once from the bind pose, so a mirrored rig still works
    root.updateMatrixWorld(true);
    const ga = bike.localToWorld(GRIP[0].clone()), gb = bike.localToWorld(GRIP[1].clone());
    const lh = arms[0].hand.getWorldPosition(new THREE.Vector3());
    if (lh.distanceTo(ga) < lh.distanceTo(gb)) [arms[0].g, arms[1].g] = [GRIP[0], GRIP[1]];
    return () => {
      root.updateMatrixWorld(true);
      for (const { up, lo, hand, palm, fingers, g } of arms) {
        // close the hand round the bar (the clips leave it open and flat)
        fingers.forEach((f, i) => f.quaternion.multiply(_q.setFromAxisAngle(_ax.set(1, 0, 0), CURL[i])));
        bike.localToWorld(_t.copy(g).add(KNUCKLE));
        for (let pass = 0; pass < 2; pass++) {
          up.getWorldPosition(_a);
          lo.getWorldPosition(_b);
          hand.getWorldPosition(_c);
          // aim the wrist so the knuckles sit just over the front of the bar: the palm then lies on the grip and the
          // curled fingers wrap down round its front
          palm.getWorldPosition(_p);
          const goal = _u.copy(_t).sub(_p.sub(_c));
          const la = _a.distanceTo(_b), lb = _b.distanceTo(_c);
          const d = Math.min(la + lb - 1e-4, Math.max(Math.abs(la - lb) + 1e-4, _a.distanceTo(goal)));
          // 1) elbow: bend to the angle that puts the wrist at distance d from the shoulder
          const want = Math.acos(Math.min(1, Math.max(-1, (la * la + lb * lb - d * d) / (2 * la * lb))));
          const ba = _v.copy(_a).sub(_b).normalize();
          const bc = _p.copy(_c).sub(_b).normalize();
          const now = Math.acos(Math.min(1, Math.max(-1, ba.dot(bc))));
          _ax.crossVectors(bc, ba);
          if (_ax.lengthSq() < 1e-8) _ax.set(0, 0, 1);
          _ax.normalize();
          turnWorld(lo, _q.setFromAxisAngle(_ax, now - want));
          // 2) shoulder: swing the whole arm so the wrist points at the goal
          hand.getWorldPosition(_c);
          _v.copy(_c).sub(_a).normalize();
          _p.copy(goal).sub(_a).normalize();
          turnWorld(up, _q.setFromUnitVectors(_v, _p));
        }
      }
    };
  }
  const gripArms = makeArms(riderNode, bikeRoot);
  const ghostArms = ghostRig.children.map((g) => makeArms(g.getObjectByName("GL_Rider")!, g));

  // ---- shared materials ---------------------------------------------------------------------------------
  const plank = plankTexture();
  const woodMat = new THREE.MeshStandardMaterial({ map: plank, roughness: 0.85 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x9c6638, roughness: 0.9 });
  const dirtMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  const fieldMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
  const hillMats = [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide }));
  const navyMat = new THREE.MeshStandardMaterial({ color: 0x13213d, roughness: 0.6 });
  const limeMat = new THREE.MeshStandardMaterial({ color: 0xb6f23a, roughness: 0.5 });
  const bannerMat = new THREE.MeshStandardMaterial({ map: bannerTexture(finishWord), roughness: 0.6 });
  const logMat = new THREE.MeshStandardMaterial({ color: 0x7a4a2a, roughness: 0.9 });
  const logEnd = new THREE.MeshStandardMaterial({ color: 0xd9b27c, roughness: 0.9 });
  const pitMat = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 1 });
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
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 });
  })();

  // ---- building a level --------------------------------------------------------------------------------
  // The field, trees, hills and clouds are built on +z and drawn mirrored in depth (`back`, scale.z -1; three.js
  // flips the face winding for it), so they stand BEHIND the trail, on the far side from the camera.
  const mirrored = () => {
    const g = new THREE.Group();
    g.scale.z = -1;
    return g;
  };
  let world = new THREE.Group();
  let back = mirrored();
  world.add(back);
  scene.add(world);
  let lvIdx = -1;
  let lv: Level = levelAt(0);
  let lookIdx = -1;

  const setLook = (i: number) => {
    if (i === lookIdx) return;
    lookIdx = i;
    const L = LOOKS[i];
    scene.background = skyTexture(L.sky);
    scene.fog = new THREE.Fog(L.fog, 90, 330);
    hemi.color.set(L.hemi[0]);
    hemi.groundColor.set(L.hemi[1]);
    hemi.intensity = L.hemi[2];
    sun.color.set(L.sun[0]);
    sun.intensity = L.sun[1];
    hillMats.forEach((m, k) => m.color.set(L.hills[k]));
  };

  function buildLevel(i: number) {
    lvIdx = i;
    lv = levelAt(i);
    setLook(lv.world);
    const L = LOOKS[lv.world];
    world.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh || (o as THREE.InstancedMesh).isInstancedMesh) m.geometry?.dispose();
    });
    scene.remove(world);
    world = new THREE.Group();
    back = mirrored();
    world.add(back);
    scene.add(world);
    const rand = rng(hashStr(lv.id));
    const x0 = -20;
    const x1 = lv.finish + 30;

    // the trail: a slab following the dirt line, its face showing layers of earth
    {
      const d = lv.dirt.slice();
      d.unshift([x0, d[0][1]]);
      d.push([x1, d[d.length - 1][1]]);
      const pos: number[] = [];
      const col: number[] = [];
      const idx: number[] = [];
      const c0 = new THREE.Color(L.dirt[0]);
      const c1 = new THREE.Color(L.dirt[1]);
      const c2 = new THREE.Color(L.dirt[2]);
      const top = new THREE.Color(L.dirt[0]).offsetHSL(0, -0.05, 0.05);
      const BOT = -16;
      const quad = (a: number, b: number, c: number, e: number) => idx.push(a, b, c, a, c, e);
      const v = (x: number, y: number, z: number, c: THREE.Color) => {
        pos.push(x, y, z);
        col.push(c.r, c.g, c.b);
        return pos.length / 3 - 1;
      };
      // layers on the face: bands under the surface
      const bands = [0, 0.5, 1.6, 3.4, 99];
      const bandCol = [c0, c1, c2, c1.clone().lerp(c2, 0.5)];
      for (let k = 1; k < d.length; k++) {
        const [ax, ay] = d[k - 1];
        const [bx, by] = d[k];
        // top
        const t0 = v(ax, ay, ZF, top);
        const t1 = v(bx, by, ZF, top);
        const t2 = v(bx, by, ZB, top);
        const t3 = v(ax, ay, ZB, top);
        quad(t0, t3, t2, t1);
        // face (towards the camera, on the near edge ZB), in bands
        for (let bnd = 0; bnd < 4; bnd++) {
          const da = Math.min(bands[bnd + 1], ay - BOT);
          const db = Math.min(bands[bnd + 1], by - BOT);
          const ua = ay - bands[bnd];
          const ub = by - bands[bnd];
          const la = ay - da;
          const lb = by - db;
          if (ua <= la && ub <= lb) continue;
          const cc = bandCol[bnd];
          const f0 = v(ax, ua, ZB, cc);
          const f1 = v(bx, ub, ZB, cc);
          const f2 = v(bx, Math.max(lb, BOT), ZB, cc);
          const f3 = v(ax, Math.max(la, BOT), ZB, cc);
          idx.push(f0, f3, f2, f0, f2, f1);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, dirtMat);
      m.receiveShadow = host.tier > 0;
      world.add(m);
    }

    // the field behind the trail: follows the trail's height near it, flattens out further back
    {
      const zs = [ZB, ZB + 0.6, 4, 8, 14, 24, 40, 70];
      const step = 2;
      const nx = Math.ceil((x1 - x0 + 60) / step) + 1;
      const pos: number[] = [];
      const col: number[] = [];
      const idx: number[] = [];
      const fc = new THREE.Color(L.field);
      const edge = fc.clone().offsetHSL(0, 0.05, 0.06);
      for (let i2 = 0; i2 < nx; i2++) {
        const x = x0 - 30 + i2 * step;
        const h = dirtAt(lv, Math.max(lv.dirt[0][0], Math.min(x, lv.dirt[lv.dirt.length - 1][0])));
        // smooth the trail height so pits and ramps don't show in the field
        let hs = 0;
        for (let k = -3; k <= 3; k++) hs += Math.max(-2, dirtAt(lv, x + k * 3));
        hs /= 7;
        zs.forEach((z, j) => {
          const f = j === 0 ? 0 : Math.min(1, (z - ZB) / 40);
          const y = j === 0 ? Math.max(h, hs - 0.2) + 0.06 : hs * (1 - f) + (rand() - 0.5) * 0.15 * f;
          pos.push(x, y, z);
          const c = j <= 1 ? edge : fc.clone().offsetHSL(0, 0, (rand() - 0.5) * 0.04);
          col.push(c.r, c.g, c.b);
        });
      }
      const nz = zs.length;
      for (let i2 = 0; i2 < nx - 1; i2++)
        for (let j = 0; j < nz - 1; j++) {
          const a = i2 * nz + j;
          idx.push(a, a + 1, a + nz + 1, a, a + nz + 1, a + nz);
        }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, fieldMat);
      m.receiveShadow = host.tier > 0;
      back.add(m);
    }

    // far hills: four layers of soft ridges
    [70, 110, 160, 230].forEach((z, k) => {
      const shape = new THREE.Shape();
      const len = x1 - x0 + 400;
      const sx = x0 - 200;
      const amp = [5, 9, 14, 22][k];
      const base = -4;
      shape.moveTo(sx, base - 30);
      for (let x = 0; x <= len; x += 8) {
        const y = base + amp * (0.55 + 0.45 * Math.sin((x + k * 53) / (28 + k * 14)) * Math.cos((x * 0.37 + k * 17) / (61 + k * 9)));
        shape.lineTo(sx + x, y);
      }
      shape.lineTo(sx + len, base - 30);
      const g = new THREE.ShapeGeometry(shape, 1);
      const m = new THREE.Mesh(g, hillMats[3 - k]);
      m.position.z = z;
      // the far layers move a little with the camera (parallax), set in the frame loop
      m.userData.par = 0.25 + k * 0.18;
      m.userData.x = 0;
      back.add(m);
    });

    // wooden ramps: planks along each run, posts down to the dirt
    {
      const geos: THREE.BufferGeometry[] = [];
      const legs: THREE.BufferGeometry[] = [];
      for (const run of lv.wood) {
        const pos: number[] = [];
        const uv: number[] = [];
        const idx: number[] = [];
        let u = 0;
        for (let k = 0; k < run.length; k++) {
          const [x, y] = run[k];
          if (k > 0) u += Math.hypot(x - run[k - 1][0], y - run[k - 1][1]);
          const n = pos.length / 3;
          // top surface + the plank's thickness on the front
          pos.push(x, y, ZF + 0.5, x, y, ZB - 0.5, x, y - 0.14, ZF + 0.5);
          uv.push(u / 1.2, 0, u / 1.2, 2.2, u / 1.2, 0.05);
          if (k > 0) {
            const p = n - 3;
            idx.push(p, n, n + 1, p, n + 1, p + 1); // top
            idx.push(p + 2, n + 2, n, p + 2, n, p); // front edge
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        geos.push(g);
        // posts every ~1.5 m
        const x0r = run[0][0];
        const x1r = run[run.length - 1][0];
        const nPosts = Math.max(2, Math.round((x1r - x0r) / 1.5) + 1);
        for (let k = 0; k < nPosts; k++) {
          const px = x0r + ((x1r - x0r) * k) / (nPosts - 1);
          // ramp height at px
          let py = run[0][1];
          for (let q = 1; q < run.length; q++)
            if (px <= run[q][0] + 1e-6) {
              const t = (px - run[q - 1][0]) / Math.max(1e-6, run[q][0] - run[q - 1][0]);
              py = run[q - 1][1] + t * (run[q][1] - run[q - 1][1]);
              break;
            }
          const gy = dirtAt(lv, px);
          const hgt = py - 0.12 - gy;
          if (hgt < 0.2) continue;
          for (const z of [ZF + 0.75, ZB - 0.75]) {
            const b = new THREE.BoxGeometry(0.18, hgt, 0.18);
            b.translate(Math.min(Math.max(px, x0r + 0.12), x1r - 0.12), gy + hgt / 2, z);
            legs.push(b);
          }
          // a cross beam under the planks
          const cb = new THREE.BoxGeometry(0.12, 0.12, ZB - ZF - 1.3);
          cb.translate(px, py - 0.2, 0);
          legs.push(cb);
        }
      }
      if (geos.length) {
        const m = new THREE.Mesh(mergeGeometries(geos), woodMat);
        m.castShadow = m.receiveShadow = host.tier > 0;
        world.add(m);
      }
      if (legs.length) {
        const m = new THREE.Mesh(mergeGeometries(legs), legMat);
        m.castShadow = host.tier > 0;
        world.add(m);
      }
    }

    // crates, barrels and logs on the trail
    const crateParts = meshesOf("crate_A_big");
    const barrelParts = meshesOf("barrel");
    const place = (parts: ReturnType<typeof meshesOf>, mats: THREE.Matrix4[], to: THREE.Group = world) => {
      for (const p of parts) {
        const im = new THREE.InstancedMesh(p.geo, p.mat, mats.length);
        mats.forEach((m, k) => im.setMatrixAt(k, m.clone().multiply(p.m)));
        im.castShadow = im.receiveShadow = host.tier > 0;
        to.add(im);
      }
    };
    const crates: THREE.Matrix4[] = [];
    const barrels: THREE.Matrix4[] = [];
    const logs: THREE.BufferGeometry[] = [];
    const logEnds: THREE.BufferGeometry[] = [];
    const UNIT = 0.21; // the KayKit crate and barrel are 0.21 across
    for (const d of lv.deco) {
      if (d.kind === "crate") {
        const n = Math.max(1, Math.round(d.w / d.h));
        const s = d.w / n;
        for (let k = 0; k < n; k++)
          for (const z of [-0.85, 0.85]) {
            const m = new THREE.Matrix4().compose(
              new THREE.Vector3(d.x + s * (k + 0.5), d.y, z),
              new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (rand() - 0.5) * 0.1 + (k % 2) * Math.PI / 2, 0)),
              new THREE.Vector3(s / UNIT, d.h / UNIT, 1.7 / UNIT),
            );
            crates.push(m);
          }
      } else if (d.kind === "barrel") {
        for (const z of [-1.0, 0.25, 1.5])
          barrels.push(
            new THREE.Matrix4().compose(
              new THREE.Vector3(d.x + d.w / 2, d.y + d.h / 2, z),
              new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)),
              new THREE.Vector3(d.w / UNIT, 1.2 / UNIT, d.h / UNIT),
            ),
          );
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
    if (crates.length) place(crateParts, crates);
    if (barrels.length) place(barrelParts, barrels);
    if (logs.length) {
      const m = new THREE.Mesh(mergeGeometries(logs), logMat);
      m.castShadow = host.tier > 0;
      world.add(m, new THREE.Mesh(mergeGeometries(logEnds), logEnd));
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

    // flags at the checkpoints, the start line and the finish arch
    const flagParts = meshesOf("flag_yellow");
    const flagM = lv.flags.map((fx) => new THREE.Matrix4().compose(new THREE.Vector3(fx, dirtAt(lv, fx), ZF + 0.2), new THREE.Quaternion(), new THREE.Vector3(8, 8, 8)));
    if (flagM.length) place(flagParts, flagM);
    {
      // the finish arch stands behind the trail, facing the camera, with a chequered line across the dirt
      const fx = lv.finish;
      const fy = dirtAt(lv, fx);
      const posts: THREE.BufferGeometry[] = [];
      for (const dx of [-2.9, 2.9]) {
        const b = new THREE.BoxGeometry(0.32, 4.8, 0.32);
        b.translate(fx + dx, fy + 2.4, ZB + 0.5);
        posts.push(b);
      }
      const pm = new THREE.Mesh(mergeGeometries(posts), navyMat);
      pm.castShadow = host.tier > 0;
      const banner = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.15, 0.3), [limeMat, limeMat, limeMat, limeMat, bannerMat, navyMat]);
      banner.position.set(fx, fy + 4.5, ZB + 0.5);
      banner.castShadow = host.tier > 0;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.8, ZB - ZF), lineMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(fx, fy + 0.03, 0);
      // behind the trail (the far side from the camera, where the field lies)
      pm.position.z = -2 * (ZB + 0.5);
      banner.position.z = -(ZB + 0.5);
      world.add(pm, banner, line);
    }

    // scenery: trees and rocks behind, flowers and grass along the edges, clouds far back
    const scatter = (names: string[], count: number, zMin: number, zMax: number, sMin: number, sMax: number, xs?: number[]) => {
      const by = new Map<string, THREE.Matrix4[]>();
      for (let k = 0; k < count; k++) {
        const name = names[Math.floor(rand() * names.length)];
        const x = xs ? xs[k % xs.length] + (rand() - 0.5) * 2 : x0 - 20 + rand() * (x1 - x0 + 40);
        const z = zMin + rand() * (zMax - zMin);
        // height of the field there
        let hs = 0;
        for (let q = -3; q <= 3; q++) hs += Math.max(-2, dirtAt(lv, x + q * 3));
        hs /= 7;
        const f = Math.min(1, (z - ZB) / 40);
        const y = z > ZB ? hs * (1 - f) : dirtAt(lv, x);
        const s = sMin + rand() * (sMax - sMin);
        const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y - 0.05, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * Math.PI * 2, 0)), new THREE.Vector3(s, s, s));
        if (!by.has(name)) by.set(name, []);
        by.get(name)!.push(m);
      }
      for (const [name, ms] of by) place(meshesOf(name), ms, back);
    };
    const lite = host.tier === 0;
    const trees = lv.world === 0 ? ["Pine_1", "Pine_2", "Pine_3", "Pine_4", "Pine_5", "Pine_2", "CommonTree_1"] : ["CommonTree_1", "CommonTree_2", "CommonTree_3", "CommonTree_4", "CommonTree_5", "Pine_3"];
    const span = (x1 - x0) / 100;
    scatter(trees, Math.round(span * (lite ? 14 : 26)), 7, 34, 0.7, 1.25);
    scatter(trees, Math.round(span * (lite ? 8 : 16)), 36, 70, 1.0, 1.5);
    scatter(["Bush_Common", "Bush_Common_Flowers", "Rock_Medium_1", "Rock_Medium_2", "Rock_Medium_3", "Fern_1"], Math.round(span * (lite ? 12 : 24)), 3.4, 9, 0.35, 0.6);
    if (!lite) scatter(["Flower_3_Group", "Flower_4_Group", "Grass_Common_Tall", "Grass_Common_Short", "Clover_1"], Math.round(span * 40), ZB + 0.4, 4.5, 0.5, 0.8);
    scatter(["cloud_big", "cloud_small"], Math.round(span * 6) + 3, 120, 200, 7, 12);
    // clouds float: lift them into the sky after placing
    back.children.forEach((o) => {
      const im = o as THREE.InstancedMesh;
      if (!im.isInstancedMesh) return;
      const mt = im.material as THREE.MeshStandardMaterial;
      if (mt.name && /cloud/i.test(mt.name)) im.position.y = 34;
    });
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
  let lastKeys = -1;
  let running = false;
  let paused = false;
  let ended = false;
  let acc = 0;
  let lean = 0;
  let crashT = 0;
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
    camera.fov = aspect >= 1 ? 30 : 42;
    camera.updateProjectionMatrix();
  }
  fitCamera();

  /** Tests only (`__df.zoom`): metres across the screen, 0 = the game's own framing. */
  let testWide = 0;
  let testAt = [0, 0];
  let testIk = true;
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
    camPos.set(camLook.x, camLook.y + dist * 0.12, dist);
    camera.position.copy(camPos);
    camera.lookAt(camLook.x, camLook.y, 0);
    // the shadow box follows the bike
    const L = LOOKS[lookIdx < 0 ? 0 : lookIdx];
    sun.position.set(b.x + L.sunDir[0], b.y + L.sunDir[1], L.sunDir[2]);
    sun.target.position.set(b.x, b.y, 0);
    // far hills drift slowly (parallax)
    for (const o of back.children) if (o.userData.par) o.position.x = camLook.x * o.userData.par;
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
    };
  }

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
        const k = host.keys();
        if (k !== lastKeys) {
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
      const k = running && !paused ? host.keys() : 0;
      const want = st.crash > 0 ? 0 : ((k & Key.Back) ? 1 : 0) - ((k & Key.Fwd) ? 1 : 0);
      lean += (want - lean) * Math.min(1, dt * 9);
      if (!riderLoose) {
        aRide?.setEffectiveWeight(1 - Math.abs(lean));
        aBack?.setEffectiveWeight(Math.max(0, lean));
        aFwd?.setEffectiveWeight(Math.max(0, -lean));
      }
      if (ev & 2) {
        loosenRider(b);
        crashT = 0;
        dfSound.crash();
      }
      if (riderLoose) {
        crashT += dt;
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
      if (ev & 16) dfSound.land(Math.min(1, Math.abs(b.vy) / 8));
      if (ev & 1) dfSound.flip(st.lastFlips);
      if (ev & 4) dfSound.flag();
      if (ev & 8) dfSound.finish();
      if (running && !paused && !st.done && st.crash === 0) dfSound.engine(Math.hypot(b.vx, b.vy), (k & Key.Gas) !== 0, !b.rg && !b.fg);
      else dfSound.idle();
      if (ev) host.onEvent(ev, st);
      if (now - snapAt > 100) {
        snapAt = now;
        host.onSnap(snapNow(st));
      }
      if (st.done && !ended) {
        ended = true;
        host.onSnap(snapNow(st));
        host.onEnd(st);
      }
    }
    mixer.update(dt);
    if (!riderLoose && testIk) gripArms();
    if (ghostRig.visible) {
      for (const m of gMixers) m.update(dt);
      for (const f of ghostArms) f();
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
    log = [];
    lastKeys = -1;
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
  if ((window as { __GL_TEST__?: boolean }).__GL_TEST__) (window as { __df?: unknown }).__df = { camera, state: () => st, view, zoom: (w: number, x = 0, y = 0.9) => ((testWide = w), (testAt = [x, y])), ik: (on: boolean) => (testIk = on), ghost: () => (gPose ? { x: gPose[gIdx * P], end: gPose[gEnd * P], on: ghostRig.visible } : null) };

  return {
    show(i) {
      ghostIn = null;
      reset(i, false);
    },
    start(i, g) {
      ghostIn = g ?? null;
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
