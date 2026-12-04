// Rift Patrol's 3D game: a pixel-sized render of the two maps, the rail camera that carries you from stop to stop, the
// monsters that come through the rifts, the two kings and the jump through the rift between the maps. Story plays Downtown
// then the Harbour; Endless loops both with waves that grow, and perks that grow with them. When a monster's sight starts
// closing, the camera punches in on it for a beat of slow motion, then lets go and moves on to the next (the Virtua Cop feel).
// The page (RiftPatrol.tsx) draws the HUD from `hud` reports and the cards; everything that moves is here.
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { quietShaders, releaseGL } from "../../shared/gl";
import { MAPS, endlessWave, type Kind, type Look, type MapDef, type RiftDef, type Spawn, type Stop } from "./level";
import { Rift } from "./rift";
import { rpSfx } from "../audio";

/** Blender metres → three: x stays, Blender's y runs into the screen (−z), z is up. */
const B = (x: number, y: number, z = 0) => new THREE.Vector3(x, z, -y);

export const LIVES = 5;
export const MAG = 6;
const RELOAD_S = 0.7;
const RUSH_S = 5;
const RUSH_SLOW = 0.35;
/** how long each kind takes to lock on before it strikes (the sight closing on it) */
const LOCK: Record<Kind | "boss", number> = { imp: 2.7, claw: 2.3, caster: 2.5, brute: 3.3, boss: 3.3 };
const FOV = 42;
/** the punch-in on a monster whose sight starts closing: how long it holds (real seconds), how slow time runs meanwhile */
const FOCUS_S = 0.8;
const FOCUS_SLOW = 0.42;
const BOSS_HP = [96, 120];
export type Mode = "story" | "endless";

export type Hud = {
  lives: number; score: number; ammo: number; reloading: boolean; mult: number; rush: number; rushOn: boolean;
  area: string; map: number; stop: number; stops: number; boss: number | null; wave: number | null; dmg: number; quick: number;
};
export type Say = "reload" | "sealed" | "clear" | "rush" | "boss" | "boss2" | "stagger" | "hurt" | "go" | "jump" | "harbour" | "perkDmg" | "perkReload" | "life" | "wave";
export type Stats = { score: number; kills: number; heads: number; shots: number; hits: number; seals: number; secs: number; wave: number; map: number; mode: Mode };
export type RpHost = {
  hud: (h: Hud) => void;
  say: (s: Say, n?: number) => void;
  over: (won: boolean, st: Stats) => void;
  ready: () => void;
  fail: () => void;
  coarse: boolean;
  words: { head: string; sealed: string; clear: string; king: string; stagger: string };
};
export type RpApi = {
  start: (mode: Mode) => void;
  pause: (on: boolean) => void;
  reload: () => void;
  attract: () => void;
  destroy: () => void;
};

// ------------------------------------------------------------------ textures: the imp in other colours
function rgb2hsv(r: number, g: number, b: number): [number, number, number] {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx];
}
function hsv2rgb(h: number, s: number, v: number): [number, number, number] {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r + m, g + m, b + m];
}
const LOOKS: Record<Look, { hue: number; sat: number; val: number; glow: number }> = {
  red: { hue: 0, sat: 1, val: 1, glow: 0 },
  ash: { hue: 0, sat: 0.14, val: 0.78, glow: 0 },
  rift: { hue: -72, sat: 1.25, val: 1.05, glow: 0.35 },
  ember: { hue: 22, sat: 1.3, val: 1.18, glow: 0.2 },
  tide: { hue: 172, sat: 0.9, val: 0.9, glow: 0 },
};
function tinted(src: THREE.Texture, look: Look): THREE.Texture {
  const L = LOOKS[look];
  const img = src.image as CanvasImageSource & { width: number; height: number };
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(img, 0, 0);
  if (look !== "red") {
    const d = x.getImageData(0, 0, c.width, c.height);
    const p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const [h, s, v] = rgb2hsv(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255);
      const [r, g, b] = hsv2rgb((h + L.hue + 360) % 360, Math.min(1, s * L.sat), Math.min(1, v * L.val));
      p[i] = r * 255;
      p[i + 1] = g * 255;
      p[i + 2] = b * 255;
    }
    x.putImageData(d, 0, 0);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = src.flipY;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestMipmapLinearFilter;
  return t;
}

/** Every material becomes a cheap lit one with crisp pixels (the retro look, and fast on any phone). */
/** the maps' small tiling textures (bricks, windows) melt into flat colour on walls seen side-on without anisotropic filtering */
let ANISO = 1;
function retro(m: THREE.Material, map?: THREE.Texture | null, emissive = 0): THREE.MeshLambertMaterial {
  const s = m as THREE.MeshStandardMaterial;
  const tex = map ?? s.map;
  if (tex) {
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestMipmapLinearFilter;
    tex.anisotropy = ANISO;
  }
  const cut = s.transparent || s.alphaTest > 0; // leaves on the map's trees are cut-outs
  const out = new THREE.MeshLambertMaterial({ map: tex ?? null, color: map ? 0xffffff : s.color, side: cut ? THREE.DoubleSide : THREE.FrontSide, alphaTest: cut ? 0.5 : 0 });
  if (emissive && tex) {
    out.emissiveMap = tex;
    out.emissive = new THREE.Color(0xffffff);
    out.emissiveIntensity = emissive;
  } else if (!tex && s.emissive && s.emissive.getHex() !== 0) out.emissive = s.emissive.clone(); // the harbour's yard lamps
  return out;
}

// ------------------------------------------------------------------ one monster
type Unit = {
  id: number;
  kind: Kind | "boss";
  look: Look;
  root: THREE.Object3D;
  mixer: THREE.AnimationMixer;
  acts: Record<string, THREE.AnimationAction>;
  cur: string;
  bones: { head: THREE.Object3D; chest: THREE.Object3D; hips: THREE.Object3D };
  size: number;
  hp: number;
  state: string;
  t: number;
  /** how long the sight takes to lock on, and how far it has got */
  ring: number;
  ringT: number;
  /** the camera has punched in on it already; how long its leap takes */
  focused?: boolean;
  dash?: number;
  mark: THREE.Vector3;
  from: THREE.Vector3;
  shadow: THREE.Mesh;
  alive: boolean;
  gone?: boolean;
  stun?: number;
  moves?: number;
  /** its own see-through copies of the materials, made when it dies so it can fade away */
  fade?: THREE.Material[];
};

/** a fireball or a thrown rock; `arc` lifts a rock along a curve (it still lands where it was aimed) */
type Proj = { pos: THREE.Vector3; vel: THREE.Vector3; mesh: THREE.Mesh; t: number; life: number; arc: number; last?: number };
type Bit = { x: number; y: number; vx: number; vy: number; t: number; life: number; c: string; s: number };

/** The colours a monster bursts into when it falls. */
const BURST: Record<Look | "boss", string[]> = {
  red: ["#ff5a3a", "#ffb08a", "#7a1410"],
  ash: ["#d8d0c8", "#8f877f", "#ffffff"],
  rift: ["#c070ff", "#f0c8ff", "#5a1a9a"],
  ember: ["#ffa030", "#ffe08a", "#a03a08"],
  tide: ["#40e0d0", "#b8fff4", "#126a66"],
  boss: ["#ff7020", "#ffd040", "#ffffff"],
};

export function mountRiftPatrol(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, host: RpHost): RpApi {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  quietShaders(renderer);
  renderer.setPixelRatio(1);
  ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.1, 160);
  const fog = new THREE.Fog(0x3a2a55, 22, 70);
  scene.fog = fog;
  const hemi = new THREE.HemisphereLight(0xc4b8ff, 0x4a3a30, 1.6);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffc59a, 2.0);
  scene.add(sun);
  const skies = MAPS.map((m) => {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 128;
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, 0, 128);
    m.look.sky.forEach((col, i) => g.addColorStop([0, 0.55, 0.78, 1][i], col));
    x.fillStyle = g;
    x.fillRect(0, 0, 4, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
  /** dusk downtown, night at the harbour: fog, sky and lights change with the map (no new lights, so nothing recompiles) */
  function applyLook(m: MapDef) {
    const L = m.look;
    fog.color.setHex(L.fog);
    fog.near = L.near;
    fog.far = L.far;
    scene.background = skies[MAPS.indexOf(m)];
    hemi.color.setHex(L.hemi[0]);
    hemi.groundColor.setHex(L.hemi[1]);
    hemi.intensity = L.hemi[2];
    sun.color.setHex(L.sun[0]);
    sun.intensity = L.sun[1];
    sun.position.set(...L.sun[2]);
  }
  applyLook(MAPS[0]);
  // the rifts' lights: always two in the scene (a changing number of lights would recompile every material mid-run)
  const lights = [0, 1].map(() => {
    const l = new THREE.PointLight(0xffffff, 0, 16, 1.4);
    scene.add(l);
    return l;
  });

  const ctx = overlay.getContext("2d")!;
  let W = 1, H = 1, dpr = 1, lowH = 360;

  // ---------------------------------------------------------------- loading: Downtown and the imp first, the Harbour behind it
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  let impG: GLTF | null = null;
  const worlds: (THREE.Object3D | null)[] = [null, null];
  const worldMeshes: THREE.Mesh[][] = [[], []];
  let streetMeshes: THREE.Mesh[] = [];
  let mapIx = 0;
  const impTex: Partial<Record<Look, THREE.Texture[]>> = {};
  let alive = true;
  let onHarbour: (() => void) | null = null;

  function addWorld(i: number, g: GLTF) {
    const w = g.scene;
    w.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        // the packed maps keep no normals on their flat-shaded walls (smaller files): rebuild them, one per face
        if (!m.geometry.getAttribute("normal")) {
          const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
          geo.computeVertexNormals();
          m.geometry = geo;
        }
        m.material = Array.isArray(m.material) ? m.material.map((x) => retro(x)) : retro(m.material);
        worldMeshes[i].push(m);
      }
    });
    w.visible = i === mapIx;
    scene.add(w);
    worlds[i] = w;
    if (i === mapIx) streetMeshes = worldMeshes[i];
  }
  function showMap(i: number) {
    mapIx = i;
    worlds.forEach((w, k) => w && (w.visible = k === i));
    streetMeshes = worldMeshes[i];
    applyLook(MAPS[i]);
  }
  const map = () => MAPS[mapIx];

  Promise.all([MAPS[0].glb, "/riftpatrol/imp.glb"].map((u) => loader.loadAsync(u)))
    .then(([st, imp]) => {
      if (!alive) return;
      addWorld(0, st);
      impG = imp;
      // warm up behind the start screen: every look, a fading monster and a tear in the sky, compiled once
      dress();
      const w = makeUnit("imp", "red", 1);
      w.root.position.copy(B(43.75, 20));
      for (const l of Object.keys(LOOKS) as Look[]) impMats(l);
      fadeOut(w, 0.5);
      const sky = new Rift(B(43.75, 20, 3.5), 0.8, new THREE.Color(0xb04dff), 3, 0, true);
      scene.add(sky.group);
      renderer.compile(scene, camera);
      // kept (hidden, never disposed) so their shaders stay compiled for the whole visit
      sky.group.visible = false;
      w.root.visible = false;
      w.shadow.visible = false;
      units.length = 0;
      host.ready();
      ready = true;
      // the harbour comes in behind, compiled while it's hidden
      return loader.loadAsync(MAPS[1].glb).then((hb) => {
        if (!alive) return;
        addWorld(1, hb);
        worlds[1]!.visible = true;
        renderer.compile(scene, camera);
        worlds[1]!.visible = mapIx === 1;
        const f = onHarbour;
        onHarbour = null;
        f?.();
      });
    })
    .catch(() => host.fail());

  // ---------------------------------------------------------------- units
  let nextId = 1;
  const units: Unit[] = [];
  const projs: Proj[] = [];
  const blobTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const x = c.getContext("2d")!;
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(0,0,0,0.6)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  })();
  const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false });
  const blobGeo = new THREE.PlaneGeometry(1, 1);

  function impMats(look: Look): THREE.Texture[] {
    if (impTex[look]) return impTex[look]!;
    const list: THREE.Texture[] = [];
    impG!.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        const src = (m.material as THREE.MeshStandardMaterial).map;
        if (src && !list.some((t) => (t.userData.src as THREE.Texture) === src)) {
          const t = tinted(src, look);
          t.userData.src = src;
          list.push(t);
        }
      }
    });
    impTex[look] = list;
    return list;
  }
  const matCache = new Map<string, THREE.MeshLambertMaterial>();

  function makeUnit(kind: Unit["kind"], look: Look, size: number): Unit {
    const g = impG!;
    const root = cloneSkinned(g.scene);
    root.scale.setScalar(size);
    const tex = impMats(look);
    root.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isMesh) return;
      m.frustumCulled = false;
      const src = (m.material as THREE.MeshStandardMaterial).map;
      const key = `${look}:${src?.uuid}`;
      let mat = matCache.get(key);
      if (!mat) {
        const t = tex.find((x) => x.userData.src === src) ?? null;
        mat = retro(m.material as THREE.Material, t, LOOKS[look].glow);
        matCache.set(key, mat);
      }
      m.material = mat;
      if (/Mace/.test(m.name) && (kind === "claw" || kind === "caster")) m.visible = false;
    });
    const mixer = new THREE.AnimationMixer(root);
    const acts: Record<string, THREE.AnimationAction> = {};
    for (const c of g.animations) acts[c.name] = mixer.clipAction(c);
    const find = (n: string) => root.getObjectByName(n)!;
    const shadow = new THREE.Mesh(blobGeo, blobMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.setScalar(0.9 * size);
    scene.add(shadow);
    scene.add(root);
    const u: Unit = {
      id: nextId++, kind, look, root, mixer, acts, cur: "", size,
      bones: { head: find("Head"), chest: find("spine_03"), hips: find("pelvis") },
      hp: 1, state: "idle", t: 0, ring: 0, ringT: 0, mark: new THREE.Vector3(), from: new THREE.Vector3(), shadow, alive: true,
    };
    units.push(u);
    return u;
  }

  function play(u: Unit, name: string, opts: { once?: boolean; fade?: number; speed?: number; at?: number } = {}) {
    const a = u.acts[name];
    if (!a || (u.cur === name && !opts.once)) return;
    const prev = u.acts[u.cur];
    a.reset();
    a.setLoop(opts.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    a.clampWhenFinished = !!opts.once;
    a.timeScale = opts.speed ?? 1;
    if (opts.at !== undefined) a.time = a.getClip().duration * opts.at;
    a.play();
    if (prev && prev !== a) prev.crossFadeTo(a, opts.fade ?? 0.15, false);
    u.cur = name;
  }

  function removeUnit(u: Unit) {
    u.alive = false;
    u.gone = true;
    scene.remove(u.root);
    scene.remove(u.shadow);
    u.mixer.stopAllAction();
    u.fade?.forEach((m) => m.dispose());
  }

  /** See-through copies of its materials (its own, the shared ones stay as they are), at an opacity. */
  function fadeOut(u: Unit, k: number) {
    if (!u.fade) {
      u.fade = [];
      const made = new Map<THREE.Material, THREE.Material>();
      u.root.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        const src = m.material as THREE.Material;
        let c = made.get(src);
        if (!c) {
          c = src.clone();
          c.transparent = true;
          c.depthWrite = false;
          made.set(src, c);
          u.fade!.push(c);
        }
        m.material = c;
      });
    }
    for (const m of u.fade) m.opacity = k;
    u.shadow.scale.setScalar(0.9 * u.size * k);
  }

  const face = (u: Unit, to: THREE.Vector3) => {
    const dx = to.x - u.root.position.x, dz = to.z - u.root.position.z;
    if (Math.abs(dx) + Math.abs(dz) > 0.001) u.root.rotation.y = Math.atan2(dx, dz);
  };

  // ---------------------------------------------------------------- rifts
  const rifts = new Map<string, Rift>();
  let riftSeed = 7;

  function openRift(id: string, d: RiftDef, flat = false, instant = false): Rift {
    const old = rifts.get(id);
    if (old && !old.sealing) return old;
    old?.dispose();
    const r = new Rift(B(...d.at), d.r, new THREE.Color(d.color), (riftSeed += 13), ((d.turn ?? 0) * Math.PI) / 180, flat);
    if (instant) r.open = 1;
    scene.add(r.group);
    rifts.set(id, r);
    // the light goes to the newest rift; the oldest one gives its light up
    const free = lights.find((l) => ![...rifts.values()].some((x) => x.light === l));
    const l = free ?? lights[0];
    for (const x of rifts.values()) if (x.light === l) x.light = null;
    r.light = l;
    l.color.copy(r.color);
    l.position.copy(flat ? r.at.clone().setY(r.at.y - 1) : r.foot().setY(r.at.y));
    l.distance = d.r * 9;
    return r;
  }

  function sealRift(id: string) {
    const r = rifts.get(id);
    if (!r || r.sealing) return false;
    r.sealing = true;
    return true;
  }

  function clearRifts() {
    for (const r of rifts.values()) r.dispose();
    rifts.clear();
    for (const l of lights) l.intensity = 0;
  }

  // ---------------------------------------------------------------- the run
  let free: { c: [number, number, number]; l: [number, number, number] } | null = null;
  let ready = false;
  let running = false;
  let paused = false;
  let attract = true;
  let mode: Mode = "story";
  let stopIx = 0;
  let toBoss = false;
  let stop: Stop = MAPS[0].stops[0];
  let phase: "move" | "fight" | "clear" | "boss" | "portal" | "win" | "over" = "move";
  let waveT = 0;
  let waveSpawns: Spawn[] = [];
  let stopT = 0;
  let clearT = 0;
  let lives = LIVES;
  let score = 0;
  let ammo = MAG;
  let reloadT = 0;
  let combo = 0;
  let rush = 0;
  let rushT = 0;
  let hurtT = 0;
  let shake = 0;
  let clock = 0;
  let playT = 0;
  /** Endless: the wave reached, and the perks it has given (damage ×, reload time ×) */
  let wave = 0;
  let dmgMult = 1;
  let reloadMult = 1;
  let seed = 1;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  /** the camera's feel: a short slow-motion on the last kill of a stop, zoom kicks, recoil and the roll on turns */
  let killCam = 0;
  let zoom = 0;
  let recoil = 0;
  let roll = 0;
  let lastYaw = 0;
  /** the punch-in: who the camera is on, how far in (0–1), the ones waiting their turn */
  let focus: { u: Unit; t: number; out: boolean } | null = null;
  let focusK = 0;
  let focusGap = 0;
  const focusQ: Unit[] = [];
  const focusAt = new THREE.Vector3();
  /** the jump through the king's rift: 0–1 white-out */
  let flash = 0;
  const st: Stats = { score: 0, kills: 0, heads: 0, shots: 0, hits: 0, seals: 0, secs: 0, wave: 0, map: 1, mode: "story" };
  // rail camera
  const camFrom = new THREE.Vector3(), lookFrom = new THREE.Vector3(), lookTo = new THREE.Vector3();
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tmpLook = new THREE.Vector3();
  let moveT = 1, moveS = 3.2, onArrive: (() => void) | null = null;
  // boss
  let boss: Unit | null = null;
  let bossHp = 0;
  let bossMax = BOSS_HP[0];
  let bossEyes = 0;
  let bossCycle = 0;
  const marks: { x: number; y: number; t: number; c: string }[] = [];
  const pops: { x: number; y: number; t: number; text: string; c: string }[] = [];
  const bits: Bit[] = [];

  const mult = () => Math.min(5, 1 + Math.floor(combo / 5));
  const riftDef = (id: string): RiftDef => map().rifts[id];
  /** how long a sight takes to close: shorter stop by stop, shorter again at the harbour and as Endless goes on */
  const lockTime = (k: Kind) =>
    LOCK[k] * (mode === "endless" ? Math.max(0.6, 1 - wave * 0.018) : (1 - 0.018 * stopIx) * (mapIx === 0 ? 1 : 0.9));

  function clearUnits() {
    for (const u of [...units]) removeUnit(u);
    units.length = 0;
    for (const p of projs) scene.remove(p.mesh);
    projs.length = 0;
    focus = null;
    focusQ.length = 0;
  }

  /** The map before its first stop: the camera there, its first rift already open. */
  function dress() {
    clearRifts();
    stop = map().stops[0];
    for (const id of stop.open ?? []) openRift(id, riftDef(id), false, true);
    camPos.copy(B(...stop.cam));
    camLook.copy(B(...stop.look));
    moveT = 1;
  }

  /** The way the camera goes (corners in between, at eye height). */
  let path: THREE.Vector3[] = [];
  let pathLen: number[] = [];
  function moveTo(cam: THREE.Vector3, look: THREE.Vector3, secs: number, then: () => void, via: [number, number][] = []) {
    path = [camPos.clone(), ...via.map(([x, y]) => B(x, y, cam.y)), cam.clone()];
    pathLen = [0];
    for (let i = 1; i < path.length; i++) pathLen.push(pathLen[i - 1] + path[i].distanceTo(path[i - 1]));
    camFrom.copy(camPos);
    lookFrom.copy(camLook);
    lookTo.copy(look);
    moveT = 0;
    moveS = secs;
    onArrive = then;
    phase = "move";
  }

  function goStop(i: number) {
    stopIx = i;
    stop = map().stops[i];
    moveTo(B(...stop.cam), B(...stop.look), stop.secs, beginStop, stop.via);
  }

  function beginStop() {
    phase = "fight";
    waveT = 0;
    stopT = 0;
    for (const id of stop.open ?? []) openRift(id, riftDef(id));
    if (mode === "endless") {
      wave++;
      st.wave = wave;
      // a wave that needs a rift opens the stop's rifts even if story opened them earlier
      for (const s of stop.spawns) if (s.from && !rifts.has(s.from)) openRift(s.from, riftDef(s.from));
      waveSpawns = endlessWave(stop, wave, rnd);
      if (wave > 1 && wave % 3 === 1) perk();
      else host.say("wave", wave);
    } else {
      waveSpawns = stop.spawns.map((s) => ({ ...s }));
      if (stopIx === 0) host.say(mapIx === 0 ? "go" : "harbour");
    }
  }

  /** Endless: every third wave makes the patrol stronger, damage and reload in turn, a life every ninth. */
  function perk() {
    const n = Math.floor((wave - 1) / 3);
    if (n % 3 === 2 && lives < LIVES) {
      lives++;
      host.say("life");
    } else if (n % 2 === 1) {
      reloadMult = Math.max(0.35, reloadMult * 0.85);
      host.say("perkReload", Math.round((1 / reloadMult - 1) * 100));
    } else {
      dmgMult += 0.35;
      host.say("perkDmg", Math.round((dmgMult - 1) * 100));
    }
    rpSfx("rush");
  }

  /** The last one fell: a beat of slow motion on it, the rifts here close, and the camera moves on. */
  function stopClear() {
    phase = "clear";
    clearT = 1.5;
    killCam = 0.55;
    let sealed = false;
    for (const id of stop.seal ?? []) if (sealRift(id)) {
      sealed = true;
      st.seals++;
      rpSfx("seal");
    }
    if (mode === "endless") for (const id of [...rifts.keys()]) if (sealRift(id)) sealed = true;
    const bonus = Math.max(200, 1500 - Math.round(stopT) * 60);
    score += bonus;
    pops.push({ x: W / 2, y: H * 0.36, t: 0, text: `${sealed ? host.words.sealed : host.words.clear} +${bonus}`, c: sealed ? "#9ff5ff" : "#ffd23f" });
    host.say(sealed ? "sealed" : "clear", bonus);
  }

  function nextStop() {
    clearUnits();
    if (stopIx + 1 < map().stops.length) goStop(stopIx + 1);
    else {
      const b = map().boss;
      toBoss = true;
      moveTo(B(...b.cam), B(...b.look), b.secs, startBoss, b.via);
    }
  }

  /** The king is down and his rift stays open: walk into it, white out, come out at the other map's first stop. */
  function jump() {
    phase = "portal";
    const r = rifts.get(map().boss.rift);
    host.say("jump");
    const into = r ? r.at.clone() : camLook.clone();
    setTimeout(() => {
      if (!alive || !running) return;
      rpSfx("rush");
      moveTo(into.clone().setY(into.y * 0.85), into.clone().add(new THREE.Vector3(0, 0, -6)), 1.7, () => {
        flash = 1;
        const go = () => {
          if (!alive || !running) return;
          clearUnits();
          clearRifts();
          boss = null;
          toBoss = false;
          showMap((mapIx + 1) % MAPS.length);
          // the jump heals: story starts the new map fresh, Endless gives one life back
          lives = mode === "story" ? LIVES : Math.min(LIVES, lives + 1);
          st.map = Math.max(st.map, mapIx + 1);
          dress();
          camPos.copy(B(...map().start));
          camLook.copy(B(...map().stops[0].look));
          lastYaw = yawOf(tmp.copy(camLook).sub(camPos));
          goStop(0);
        };
        if (worlds[(mapIx + 1) % MAPS.length]) go();
        else onHarbour = go;
      });
    }, 1600);
  }

  function spawn(s: Spawn) {
    const size = s.kind === "brute" ? 1.45 : s.kind === "claw" ? 0.88 : 1.0;
    const u = makeUnit(s.kind, s.look ?? "red", size);
    const tough = mode === "endless" ? 1 + wave * 0.07 : 1 + mapIx * 0.25;
    u.hp = (s.kind === "brute" ? 6 : 2) * tough;
    u.mark.copy(B(s.mark[0], s.mark[1]));
    u.t = 0;
    if (s.drop) {
      // a tear opens in the sky right above its spot, and it drops through
      const id = `sky${u.id}`;
      openRift(id, { at: [s.mark[0], s.mark[1], 3.5], r: 0.75, color: 0xa63dff }, true);
      u.from.copy(B(s.mark[0], s.mark[1], 3.2));
      u.root.position.copy(u.from);
      u.root.scale.setScalar(0.01);
      u.state = "drop";
      (u as Unit & { sky?: string }).sky = id;
      face(u, camPos);
      play(u, "Jump_Loop");
    } else {
      const r = (s.from && rifts.get(s.from)) || [...rifts.values()].filter((x) => !x.flat && !x.sealing).pop() || [...rifts.values()].pop();
      if (!r) return;
      u.from.copy(r.foot());
      const side = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), r.turn);
      u.from.addScaledVector(side, (Math.random() - 0.5) * r.r * 0.8);
      u.root.position.copy(u.from);
      u.state = "emerge";
      u.root.scale.setScalar(0.01);
      play(u, s.kind === "brute" ? "Walk_Loop" : "Sprint_Loop");
    }
    rpSfx("spawn");
  }

  function addScore(n: number, at?: THREE.Vector3, label?: string) {
    const pts = n * mult();
    score += pts;
    if (at) {
      const s = toScreen(at);
      pops.push({ x: s.x, y: s.y, t: 0, text: label ? `${label} +${pts}` : `+${pts}`, c: "#ffd23f" });
    }
  }

  function hurt() {
    if (hurtT > 0 || phase === "over" || phase === "win") return;
    lives--;
    hurtT = 1.1;
    shake = 0.45;
    zoom = -3.5;
    combo = 0;
    rpSfx("hurt");
    host.say("hurt");
    if (lives <= 0) end(false);
  }

  function end(won: boolean) {
    phase = won ? "win" : "over";
    running = false;
    st.score = score;
    st.secs = Math.round(playT);
    st.mode = mode;
    rpSfx(won ? "win" : "lose");
    setTimeout(() => host.over(won, { ...st }), won ? 1800 : 900);
  }

  // ---------------------------------------------------------------- shooting
  const ray = new THREE.Raycaster();
  const tmp = new THREE.Vector3();
  const tmp2 = new THREE.Vector3();

  function toScreen(p: THREE.Vector3) {
    tmp2.copy(p).project(camera);
    return { x: (tmp2.x * 0.5 + 0.5) * W, y: (-tmp2.y * 0.5 + 0.5) * H, z: tmp2.z };
  }
  const shootable = (u: Unit) => u.alive && u.state !== "dead";
  /** Sphere targets of a unit, in the world: head, chest, hips. */
  function spheres(u: Unit): { c: THREE.Vector3; r: number; part: "head" | "body" }[] {
    const s = u.root.scale.x;
    const h = u.bones.head.getWorldPosition(new THREE.Vector3());
    h.y += 0.09 * s;
    return [
      { c: h, r: 0.2 * s, part: "head" },
      { c: u.bones.chest.getWorldPosition(new THREE.Vector3()), r: 0.3 * s, part: "body" },
      { c: u.bones.hips.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, -0.25 * s, 0)), r: 0.3 * s, part: "body" },
    ];
  }

  function rayHit(r: THREE.Ray, c: THREE.Vector3, rad: number): number {
    tmp.copy(c).sub(r.origin);
    const t = tmp.dot(r.direction);
    if (t < 0) return Infinity;
    const d2 = tmp.lengthSq() - t * t;
    return d2 <= rad * rad ? t : Infinity;
  }

  function shoot(px: number, py: number) {
    if (!running || paused || phase === "move" || phase === "portal" || phase === "win" || phase === "over") return;
    if (reloadT > 0) return;
    if (ammo <= 0) {
      rpSfx("empty");
      host.say("reload");
      return;
    }
    ammo--;
    st.shots++;
    recoil = 1;
    rpSfx("shot");
    // phones: a finger is wide, snap to the nearest target within a small reach
    let sx = px, sy = py;
    if (host.coarse) {
      let best = 30 * dpr;
      for (const c of targetsOnScreen()) {
        const d = Math.hypot(c.x - px, c.y - py) - c.r;
        if (d < best) {
          best = d;
          sx = c.x;
          sy = c.y;
        }
      }
    }
    const ndc = new THREE.Vector2((sx / W) * 2 - 1, -(sy / H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const r = ray.ray;
    // what's nearest along the shot
    let bestT = Infinity;
    let hitU: Unit | null = null;
    let part: "head" | "body" = "body";
    let projHit = -1;
    for (const u of units) {
      if (!shootable(u)) continue;
      for (const s of spheres(u)) {
        const t = rayHit(r, s.c, s.r);
        if (t < bestT) {
          bestT = t;
          hitU = u;
          part = s.part;
          projHit = -1;
        }
      }
    }
    projs.forEach((p, i) => {
      const t = rayHit(r, p.pos, 0.42);
      if (t < bestT) {
        bestT = t;
        hitU = null;
        projHit = i;
      }
    });
    // walls and cars stop shots
    if (bestT < Infinity && streetMeshes.length) {
      ray.far = bestT;
      const wall = ray.intersectObjects(streetMeshes, false)[0];
      ray.far = Infinity;
      if (wall && wall.distance < bestT - 0.2) bestT = Infinity;
    }
    marks.push({ x: sx, y: sy, t: 0, c: bestT < Infinity ? "#fff6c2" : "#9aa" });
    if (bestT === Infinity) {
      combo = 0;
      return;
    }
    st.hits++;
    if (projHit >= 0) {
      const p = projs[projHit];
      burst(toScreen(p.pos), ["#ff7b2e", "#ffd080", "#ffffff"], 10);
      scene.remove(p.mesh);
      projs.splice(projHit, 1);
      combo++;
      addScore(50, p.pos);
      rpSfx("pop");
      return;
    }
    if (hitU) hitUnit(hitU, part);
  }

  function hitUnit(u: Unit, part: "head" | "body") {
    if (u.kind === "boss") {
      combo++;
      const eyes = part === "head" && bossWindup();
      const dmg = (eyes ? 4 : part === "head" ? 2 : 1) * dmgMult;
      bossHp = Math.max(0, bossHp - dmg);
      if (eyes) {
        bossEyes++;
        rpSfx("head");
        if (bossEyes >= 2) {
          // staggered: the slam is off
          u.state = "stagger";
          u.t = 0;
          play(u, "Hit_Head", { once: true });
          host.say("stagger");
          zoom = 2.5;
          addScore(400, u.bones.head.getWorldPosition(new THREE.Vector3()), host.words.stagger);
        } else addScore(60);
      } else {
        rpSfx("hit");
        addScore(20);
      }
      if (bossHp <= 0) {
        u.state = "dead";
        u.t = 0;
        play(u, "Death01", { once: true });
        st.kills++;
        killCam = 1.2;
        addScore(5000, u.bones.chest.getWorldPosition(new THREE.Vector3()), host.words.king);
        burst(toScreen(u.bones.chest.getWorldPosition(new THREE.Vector3())), BURST.boss, 40);
        for (const x of units) if (x !== u && shootable(x)) kill(x, false);
        // the last map in story: the city is safe. Otherwise his rift stays open and the patrol jumps through it
        if (mode === "story" && mapIx === MAPS.length - 1) {
          if (sealRift(map().boss.rift)) st.seals++;
          rpSfx("seal");
          end(true);
        } else jump();
      }
      return;
    }
    combo++;
    const head = part === "head";
    u.hp -= (head ? 2 : 1) * dmgMult;
    rpSfx(head ? "head" : "hit");
    if (head) rush = Math.min(1, rush + 0.26);
    if (u.hp <= 0) kill(u, head);
    else {
      play(u, head ? "Hit_Head" : "Hit_Chest", { once: true, fade: 0.05 });
      u.stun = 0.35;
    }
    if (rush >= 1 && rushT <= 0) {
      rushT = RUSH_S;
      rush = 0;
      host.say("rush");
      rpSfx("rush");
    }
  }

  function kill(u: Unit, head: boolean) {
    const at = u.bones.chest.getWorldPosition(new THREE.Vector3());
    u.state = "dead";
    u.t = 0;
    play(u, "Death01", { once: true, fade: 0.06 });
    st.kills++;
    if (head) st.heads++;
    rush = Math.min(1, rush + 0.08);
    zoom = Math.max(zoom, head ? 1.4 : 0.8);
    rpSfx("die");
    burst(toScreen(at), BURST[u.look], head ? 22 : 16);
    addScore(u.kind === "brute" ? 400 : head ? 200 : 100, at, head ? host.words.head : undefined);
  }

  /** Pixel bits flying out of a point on the screen. */
  function burst(p: { x: number; y: number; z: number }, cols: string[], n: number) {
    if (p.z > 1) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (60 + Math.random() * 220) * dpr;
      bits.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90 * dpr, t: 0, life: 0.45 + Math.random() * 0.4, c: cols[i % cols.length], s: (2 + Math.random() * 3) * dpr });
    }
  }

  function targetsOnScreen() {
    const out: { x: number; y: number; r: number }[] = [];
    for (const u of units) {
      if (!shootable(u)) continue;
      for (const s of spheres(u)) {
        const p = toScreen(s.c);
        if (p.z > 1) continue;
        const e = toScreen(tmp.copy(s.c).add(new THREE.Vector3(s.r, 0, 0)));
        out.push({ x: p.x, y: p.y, r: Math.abs(e.x - p.x) });
      }
    }
    for (const p of projs) {
      const s = toScreen(p.pos);
      out.push({ x: s.x, y: s.y, r: 12 * dpr });
    }
    return out;
  }

  // ---------------------------------------------------------------- the Brute King
  function startBoss() {
    clearRifts();
    const b = map().boss;
    const r = openRift(b.rift, riftDef(b.rift));
    boss = makeUnit("boss", b.look2, mapIx === 0 ? 1.85 : 2.05);
    hornsOn(boss);
    boss.from.copy(r.foot());
    boss.from.z -= 1.4;
    boss.root.position.copy(boss.from);
    boss.mark.copy(B(...b.mark));
    boss.state = "emerge";
    boss.t = 0;
    boss.root.scale.setScalar(0.01);
    play(boss, "Walk_Loop", { speed: 0.8 });
    bossMax = Math.round(BOSS_HP[mapIx] * (mode === "endless" ? 1 + wave * 0.04 : 1));
    bossHp = bossMax;
    bossCycle = 0;
    phase = "boss";
    shake = 0.5;
    host.say(mapIx === 0 ? "boss" : "boss2");
    rpSfx("boss");
  }

  function hornsOn(u: Unit) {
    const mat = new THREE.MeshLambertMaterial({ color: 0x2a1a14 });
    const eye = new THREE.MeshBasicMaterial({ color: 0xffb030, fog: false });
    const head = u.bones.head;
    for (const side of [-1, 1]) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        pts.push(new THREE.Vector3(side * (0.09 + 0.22 * t), 0.12 + 0.3 * Math.sin(t * 1.4), -0.05 * t + 0.12 * t * t));
      }
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.05, 6), mat);
      attachHead(u, head, tube);
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), eye);
      e.position.set(side * 0.045, 0.07, 0.115);
      attachHead(u, head, e);
      e.name = "eye";
    }
  }
  /** Bones in these rigs point along +y with their own roll: place a part in the head's rest frame. */
  function attachHead(u: Unit, head: THREE.Object3D, part: THREE.Object3D) {
    head.updateWorldMatrix(true, false);
    const inv = new THREE.Matrix4().copy(head.matrixWorld).invert();
    const rootM = u.root.matrixWorld.clone();
    const hp = head.getWorldPosition(new THREE.Vector3());
    const local = new THREE.Matrix4().compose(
      hp.clone().applyMatrix4(new THREE.Matrix4().copy(rootM).invert()),
      new THREE.Quaternion(),
      new THREE.Vector3(1, 1, 1),
    );
    const m = new THREE.Matrix4().multiplyMatrices(inv, new THREE.Matrix4().multiplyMatrices(rootM, local));
    m.multiply(new THREE.Matrix4().compose(part.position.clone(), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)));
    part.position.set(0, 0, 0);
    part.applyMatrix4(m);
    head.add(part);
  }

  const bossWindup = () => boss?.state === "windup";

  function bossStep(dt: number) {
    const u = boss!;
    u.t += dt;
    if (u.state === "emerge") {
      const k = Math.min(1, u.t / 2.6);
      u.root.scale.setScalar(u.size * Math.min(1, u.t * 2));
      u.root.position.lerpVectors(u.from, u.mark, k);
      face(u, camPos);
      if (Math.floor(u.t / 0.65) !== Math.floor((u.t - dt) / 0.65)) shake = Math.max(shake, 0.18); // his steps
      if (k >= 1) {
        u.state = "idle";
        u.t = 0;
        play(u, "Sword_Idle");
      }
      return;
    }
    if (u.state === "dead") return;
    face(u, camPos);
    if (u.state === "idle" && u.t > 2.2) {
      bossCycle++;
      if (bossCycle % 2 === 0) {
        // he calls two through: one out of the rift, one from the sky
        for (const sp of map().boss.summon) spawn(sp);
      }
      u.state = "windup";
      u.t = 0;
      u.ring = LOCK.boss * (mapIx === 0 ? 1 : 0.88) * (mode === "endless" ? Math.max(0.7, 1 - wave * 0.01) : 1);
      bossEyes = 0;
      play(u, "Sword_Attack", { once: true, speed: 0.001, at: 0.18 });
    } else if (u.state === "windup" && u.t > u.ring) {
      u.state = "slam";
      u.t = 0;
      u.acts["Sword_Attack"].timeScale = 1;
    } else if (u.state === "slam" && u.t > 0.45) {
      if (u.t - dt <= 0.45) {
        hurt();
        shake = 0.7;
        rpSfx("slam");
      }
      if (u.t > 1.3) {
        u.state = "idle";
        u.t = 0;
        play(u, "Sword_Idle");
      }
    } else if (u.state === "stagger" && u.t > 1.4) {
      u.state = "idle";
      u.t = 0;
      play(u, "Sword_Idle");
    }
  }

  // ---------------------------------------------------------------- one unit a frame
  function stepUnit(u: Unit, dt: number) {
    u.t += dt;
    const p = u.root.position;
    if (u.state === "dead") {
      // falls, then fades out where it lies (never through the floor)
      if (u.t > 0.8) fadeOut(u, Math.max(0, 1 - (u.t - 0.8) / 0.45));
      if (u.t > 1.25) removeUnit(u);
      return;
    }
    if (u.stun && u.stun > 0) {
      u.stun -= dt;
      return;
    }
    const speed = u.kind === "brute" ? 1.6 : 4.4;
    switch (u.state) {
      case "emerge": {
        u.root.scale.setScalar(u.size * Math.min(1, u.t * 2.5));
        if (u.t > 0.35) {
          u.state = "run";
          u.t = 0;
        }
        face(u, u.mark);
        break;
      }
      case "drop": {
        // falls out of the tear in the sky
        u.root.scale.setScalar(u.size * Math.min(1, u.t * 4));
        const y = u.from.y - 0.5 * 15 * u.t * u.t;
        p.y = Math.max(0, y);
        if (y <= 0) {
          p.y = 0;
          u.state = "land";
          u.t = 0;
          shake = Math.max(shake, 0.12);
          rpSfx("land");
          play(u, "Idle_Loop", { fade: 0.08 });
          const sky = (u as Unit & { sky?: string }).sky;
          if (sky) sealRift(sky);
        }
        break;
      }
      case "land": {
        // a squash on landing
        const k = Math.min(1, u.t / 0.3);
        u.root.scale.set(u.size * (1 + 0.18 * (1 - k)), u.size * (1 - 0.25 * (1 - k)), u.size * (1 + 0.18 * (1 - k)));
        face(u, camPos);
        if (k >= 1) {
          u.root.scale.setScalar(u.size);
          u.state = "run";
          u.t = 0;
        }
        break;
      }
      case "run": {
        const dir = tmp.copy(u.mark).sub(p).setY(0);
        const d = dir.length();
        if (d < 0.15 && hidden(u) && (u.moves ?? 0) < 4) {
          // behind a car or a wall: step out towards the camera's line so it can be shot
          u.moves = (u.moves ?? 0) + 1;
          u.mark.x += (camPos.x - u.mark.x) * 0.5;
          u.mark.z += (camPos.z - u.mark.z) * 0.15;
        } else if (d < 0.15) {
          u.state = "ready";
          u.t = 0;
          u.ring = lockTime(u.kind as Kind);
          u.ringT = 0;
          play(u, u.kind === "brute" ? "Sword_Idle" : "Idle_Loop");
          rpSfx("lock");
          if (!u.focused) focusQ.push(u);
        } else {
          if (u.cur !== (u.kind === "brute" ? "Walk_Loop" : "Sprint_Loop")) play(u, u.kind === "brute" ? "Walk_Loop" : "Sprint_Loop");
          dir.normalize();
          p.addScaledVector(dir, Math.min(d, speed * dt));
          face(u, u.mark);
        }
        break;
      }
      case "ready": {
        face(u, camPos);
        u.ringT += dt;
        if (u.ringT >= u.ring) {
          u.ringT = 0;
          if (u.kind === "caster") {
            play(u, "Spell_Simple_Shoot", { once: true });
            u.state = "cast";
            u.t = 0;
          } else if (u.kind === "brute") {
            play(u, "Sword_Attack", { once: true });
            u.state = "swing";
            u.t = 0;
          } else if (u.kind === "imp" && p.distanceTo(camPos) > 9) {
            // too far to leap: it hurls something at you instead (shoot it out of the air)
            play(u, "Punch_Cross", { once: true });
            u.state = "throw";
            u.t = 0;
          } else {
            // locked on: it leaps at you
            u.state = "charge";
            u.t = 0;
            u.from.copy(p);
            u.dash = 0.35 + p.distanceTo(camPos) * 0.045;
            play(u, "Sprint_Loop", { speed: 1.4 });
            rpSfx("growl");
          }
        }
        break;
      }
      case "throw": {
        if (u.t > 0.3 && u.t - dt <= 0.3) fireball(u, true);
        if (u.t > 0.9) {
          u.state = "ready";
          u.ring = 3.0;
          play(u, "Idle_Loop");
        }
        break;
      }
      case "cast": {
        if (u.t > 0.5 && u.t - dt <= 0.5) fireball(u);
        if (u.t > 1.1) {
          u.state = "ready";
          u.ring = 3.2;
          play(u, "Idle_Loop");
        }
        break;
      }
      case "swing": {
        if (u.t > 0.55 && u.t - dt <= 0.55) {
          hurt();
          rpSfx("slam");
        }
        if (u.t > 1.4) {
          u.state = "ready";
          u.ring = 3.2;
          play(u, "Sword_Idle");
        }
        break;
      }
      case "charge": {
        // dash to just in front of the camera and strike
        const fwd = tmp2.copy(camLook).sub(camPos).setY(0).normalize();
        const target = tmp.copy(camPos).setY(0).addScaledVector(fwd, 1.5);
        const k = Math.min(1, u.t / (u.dash ?? 0.6));
        p.lerpVectors(u.from, target, k * k);
        face(u, camPos);
        if (k >= 1) {
          play(u, u.kind === "claw" ? "Punch_Cross" : "Sword_Attack", { once: true, speed: 1.4 });
          u.state = "strike";
          u.t = 0;
        }
        break;
      }
      case "strike": {
        if (u.t > 0.25 && u.t - dt <= 0.25) hurt();
        if (u.t > 0.8) {
          // back to where it stood
          u.state = "run";
          u.t = 0;
        }
        break;
      }
    }
  }

  /** Is a monster's chest behind something solid, seen from the camera? */
  const losRay = new THREE.Raycaster();
  function hidden(u: Unit): boolean {
    if (!streetMeshes.length) return false;
    const c = u.bones.chest.getWorldPosition(new THREE.Vector3());
    const dir = c.clone().sub(camPos);
    const dist = dir.length();
    losRay.set(camPos, dir.normalize());
    losRay.far = dist;
    const hit = losRay.intersectObjects(streetMeshes, false)[0];
    return !!hit && hit.distance < dist - 0.3;
  }

  const ballGeo = new THREE.IcosahedronGeometry(0.22, 1);
  const ballMat = new THREE.MeshBasicMaterial({ color: 0xff7b2e, fog: false });
  const rockGeo = new THREE.DodecahedronGeometry(0.2, 0);
  const rockMat = new THREE.MeshBasicMaterial({ color: 0x8a6a52, fog: false });
  function fireball(u: Unit, rock = false) {
    const from = u.bones.chest.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, rock ? 0.5 : 0.2, 0));
    const to = tmp.copy(camPos).add(new THREE.Vector3((Math.random() - 0.5) * 0.6, -0.15, 0));
    const life = Math.max(1.3, from.distanceTo(to) / (rock ? 10 : 9));
    const vel = to.clone().sub(from).divideScalar(life);
    const mesh = new THREE.Mesh(rock ? rockGeo : ballGeo, rock ? rockMat : ballMat);
    mesh.position.copy(from);
    scene.add(mesh);
    projs.push({ pos: from, vel, mesh, t: 0, life, arc: rock ? 1.6 : 0 });
    rpSfx(rock ? "growl" : "cast");
  }

  // ---------------------------------------------------------------- the punch-in on a monster about to strike
  /** One at a time: in (0.18 s), hold, out (0.28 s), a short breath, then the next one whose sight is closing. */
  function stepFocus(dt: number) {
    if (focusGap > 0) focusGap -= dt;
    const fighting = running && (phase === "fight" || phase === "boss");
    if (focus) {
      const u = focus.u;
      focus.t += dt;
      if (!fighting || !shootable(u) || focus.t > FOCUS_S || (u.state !== "ready" && u.state !== "throw" && u.state !== "cast")) focus.out = true;
      if (shootable(u)) focusAt.copy(u.bones.chest.getWorldPosition(tmp2));
      focusK = focus.out ? Math.max(0, focusK - dt / 0.28) : Math.min(1, focusK + dt / 0.18);
      if (focus.out && focusK <= 0) {
        focus = null;
        focusGap = 0.12;
      }
      return;
    }
    focusK = 0;
    if (!fighting || focusGap > 0 || moveT < 1) return;
    while (focusQ.length) {
      const u = focusQ.shift()!;
      if (!shootable(u) || u.state !== "ready" || u.focused) continue;
      // never hold on one that's about to hit you: the player needs the wide view then
      if (u.ringT > u.ring * 0.6) continue;
      u.focused = true;
      focus = { u, t: 0, out: false };
      focusAt.copy(u.bones.chest.getWorldPosition(tmp2));
      rpSfx("lock");
      break;
    }
  }

  // ---------------------------------------------------------------- the frame
  let last = performance.now();
  let raf = 0;
  let hudT = 0;
  const yawOf = (v: THREE.Vector3) => Math.atan2(v.x, -v.z);

  function frame(now: number) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    let dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (paused) dt = 0;
    clock += dt;
    if (killCam > 0) killCam -= dt;
    stepFocus(dt);
    const slow = Math.min(rushT > 0 ? RUSH_SLOW : killCam > 0 ? 0.3 : 1, 1 - (1 - FOCUS_SLOW) * focusK);
    const gdt = dt * slow;
    if (running) {
      playT += dt;
      stopT += dt;
    }
    if (reloadT > 0) {
      reloadT -= dt;
      if (reloadT <= 0) ammo = MAG;
    }
    if (rushT > 0) rushT -= dt;
    if (hurtT > 0) hurtT -= dt;
    if (shake > 0) shake = Math.max(0, shake - dt);
    zoom += (0 - zoom) * Math.min(1, dt * 5);
    recoil = Math.max(0, recoil - dt * 9);

    // camera: along its path; on the way the eyes follow the turn, a whip pan eases in and out
    if (moveT < 1) {
      moveT = Math.min(1, moveT + dt / moveS);
      const k = moveT < 0.5 ? 4 * moveT * moveT * moveT : 1 - Math.pow(-2 * moveT + 2, 3) / 2;
      const L = pathLen[pathLen.length - 1] * k;
      let i = 1;
      while (i < pathLen.length - 1 && pathLen[i] < L) i++;
      const seg = pathLen[i] - pathLen[i - 1];
      camPos.lerpVectors(path[i - 1], path[i], seg > 0 ? (L - pathLen[i - 1]) / seg : 1);
      if (i < path.length - 1) {
        // walking round a corner: look where the walk goes, not through the wall beside it
        const ahead = path[i].clone().add(path[i].clone().sub(path[i - 1]).setY(0).normalize().multiplyScalar(8));
        ahead.y = camPos.y;
        camLook.lerp(ahead, Math.min(1, dt * 4));
      } else camLook.lerp(tmpLook.lerpVectors(lookFrom, lookTo, k), path.length > 2 ? Math.min(1, dt * 3) : 1);
      const walk = pathLen[pathLen.length - 1];
      if (walk > 1) camPos.y += Math.abs(Math.sin(L * 1.9)) * 0.045; // footsteps
      if (moveT >= 1) camLook.copy(lookTo);
      if (moveT >= 1 && onArrive) {
        const f = onArrive;
        onArrive = null;
        f();
      }
    }
    camera.position.copy(camPos);
    if (attract) {
      // a slow look round the street behind the start screen
      camera.position.x += Math.sin(clock * 0.3) * 0.5;
      camera.position.y += Math.sin(clock * 0.21) * 0.08;
    }
    if (shake > 0) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * shake * 0.32, (Math.random() - 0.5) * shake * 0.32, 0));
    // roll into turns: the faster the camera swings, the more it banks
    const dir = tmp.copy(camLook).sub(camPos);
    const yaw = yawOf(dir);
    let dy = yaw - lastYaw;
    if (dy > Math.PI) dy -= Math.PI * 2;
    if (dy < -Math.PI) dy += Math.PI * 2;
    lastYaw = yaw;
    const want = dt > 0 ? Math.max(-0.16, Math.min(0.16, (-dy / dt) * 0.045)) : roll;
    roll += (want - roll) * Math.min(1, dt * 6);
    // the punch-in: the eyes swing onto the monster and the lens closes in, by how far away it stands
    let fov = FOV - zoom * 2.2;
    let lookAt = tmpLook.copy(camLook);
    if (focusK > 0 && focus) {
      const e = focusK * focusK * (3 - 2 * focusK);
      const d = Math.max(4, focusAt.distanceTo(camPos));
      lookAt = tmpLook.copy(camLook).lerp(focusAt, 0.8 * e);
      fov += (Math.max(19, Math.min(FOV, (FOV * 8.5) / d)) - FOV) * e;
    }
    camera.fov = fov;
    camera.updateProjectionMatrix();
    if (free) {
      camera.position.copy(B(...free.c));
      if (free.c[2] > 30) camera.up.set(0, 0, -1);
      camera.lookAt(B(...free.l));
      camera.up.set(0, 1, 0);
    } else {
      camera.lookAt(lookAt.add(new THREE.Vector3(0, recoil * 0.06, 0)));
      camera.rotateZ(roll);
    }

    // the game
    if (running && phase === "fight") {
      waveT += gdt;
      for (const s of waveSpawns) if (s.at >= 0 && waveT >= s.at) {
        spawn(s);
        s.at = -1;
      }
      const left = waveSpawns.some((s) => s.at >= 0) || units.some(shootable);
      if (!left) stopClear();
    } else if (running && phase === "clear") {
      clearT -= dt;
      if (clearT <= 0) nextStop();
    } else if (running && phase === "boss" && boss) bossStep(gdt);
    if (flash > 0) flash = Math.max(0, flash - dt * 0.9);
    for (const u of [...units]) if (u.alive && u !== boss) stepUnit(u, gdt);
    for (const u of units) {
      if (!u.alive) continue;
      u.mixer.update(gdt);
      u.shadow.position.set(u.root.position.x, 0.03, u.root.position.z);
      u.shadow.visible = u.root.scale.x > 0.2;
    }
    for (let i = units.length - 1; i >= 0; i--) if (units[i].gone) units.splice(i, 1);
    for (let i = projs.length - 1; i >= 0; i--) {
      const p = projs[i];
      p.t += gdt;
      p.pos.addScaledVector(p.vel, gdt);
      const lift = p.arc * 4 * (p.t / p.life) * (1 - p.t / p.life);
      p.pos.y += lift - (p.last ?? 0);
      p.last = lift;
      p.mesh.position.copy(p.pos);
      p.mesh.rotation.x += gdt * 6;
      if (p.t >= p.life) {
        scene.remove(p.mesh);
        projs.splice(i, 1);
        hurt();
      }
    }
    for (const [id, r] of rifts) {
      r.update(clock, dt);
      if (r.gone) {
        if (r.light) r.light.intensity = 0;
        r.dispose();
        rifts.delete(id);
      }
    }
    renderer.render(scene, camera);
    drawOverlay(dt);
    hudT -= dt;
    if (hudT <= 0 && running) {
      hudT = 0.1;
      report();
    }
  }
  raf = requestAnimationFrame(frame);

  function report() {
    host.hud({
      lives, score, ammo, reloading: reloadT > 0, mult: mult(), rush, rushOn: rushT > 0,
      area: toBoss ? (mapIx === 0 ? "boss" : "boss2") : stop.area, map: mapIx,
      stop: Math.min(stopIx + 1, map().stops.length), stops: map().stops.length, boss: boss && phase === "boss" ? bossHp / bossMax : null,
      wave: mode === "endless" ? wave : null, dmg: dmgMult, quick: 1 / reloadMult,
    });
  }

  // ---------------------------------------------------------------- the 2D layer: lock-on sights, hits, bursts
  /** The sight closing on a monster that's about to strike: big and loose, then tight, green to yellow to red. */
  function sight(x: number, y: number, base: number, k: number, dashed: boolean) {
    const e = 1 - Math.min(1, k);
    const R = Math.min(base * (1 + 1.9 * e * e), base + Math.min(W, H) * 0.12);
    const spin = e * 1.9;
    const col = k > 0.78 ? "#ff3b30" : k > 0.48 ? "#ffd23f" : "#4cd964";
    const blink = k > 0.85 && Math.floor(clock * 14) % 2 === 0;
    const lw = Math.max(2, 2.5 * dpr);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(spin);
    const path = () => {
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const c = Math.cos(a), s = Math.sin(a);
        ctx.moveTo(c * R * 0.45, s * R * 0.45);
        ctx.lineTo(c * R * 1.35, s * R * 1.35);
      }
      // corner brackets
      const q = R * 1.15, l = R * 0.35;
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        ctx.moveTo(sx * q, sy * (q - l));
        ctx.lineTo(sx * q, sy * q);
        ctx.lineTo(sx * (q - l), sy * q);
      }
    };
    path();
    ctx.lineWidth = lw * 2.2;
    ctx.strokeStyle = "rgba(0,0,0,0.85)";
    ctx.stroke();
    path();
    ctx.lineWidth = lw;
    ctx.strokeStyle = blink ? "#ffffff" : col;
    if (dashed) ctx.setLineDash([7 * dpr, 5 * dpr]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col;
    ctx.fillRect(-lw, -lw, lw * 2, lw * 2);
    ctx.restore();
  }

  function drawOverlay(dt: number) {
    ctx.clearRect(0, 0, W, H);
    if (!running && !attract) return;
    for (const u of units) {
      if (!shootable(u)) continue;
      let k = -1;
      if (u.state === "ready") k = u.ringT / u.ring;
      else if (u.state === "charge" || u.state === "cast" || u.state === "swing") k = 1;
      else if (u === boss && u.state === "windup") k = u.t / u.ring;
      if (k < 0) continue;
      const c = u === boss ? u.bones.head.getWorldPosition(new THREE.Vector3()) : u.bones.chest.getWorldPosition(new THREE.Vector3());
      const s = toScreen(c);
      if (s.z > 1) continue;
      const e = toScreen(c.clone().add(new THREE.Vector3(0.42 * u.root.scale.x, 0, 0)));
      sight(s.x, s.y, Math.max(14 * dpr, Math.abs(e.x - s.x)), k, u === boss);
    }
    for (const p of projs) {
      const s = toScreen(p.pos);
      if (s.z > 1) continue;
      sight(s.x, s.y, 12 * dpr, 1, false);
    }
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.t += dt;
      if (b.t > b.life) {
        bits.splice(i, 1);
        continue;
      }
      b.vy += 520 * dpr * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      ctx.globalAlpha = Math.min(1, (b.life - b.t) * 4);
      ctx.fillStyle = b.c;
      ctx.fillRect(Math.round(b.x), Math.round(b.y), b.s, b.s);
    }
    ctx.globalAlpha = 1;
    for (let i = marks.length - 1; i >= 0; i--) {
      const m = marks[i];
      m.t += dt;
      if (m.t > 0.25) {
        marks.splice(i, 1);
        continue;
      }
      ctx.fillStyle = m.c;
      const r = (6 + m.t * 40) * dpr;
      ctx.globalAlpha = 1 - m.t / 0.25;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y - r);
      ctx.lineTo(m.x + r * 0.35, m.y);
      ctx.lineTo(m.x, m.y + r);
      ctx.lineTo(m.x - r * 0.35, m.y);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.textAlign = "center";
    ctx.font = `${Math.round(11 * dpr)}px "Press Start 2P", monospace`;
    for (let i = pops.length - 1; i >= 0; i--) {
      const p = pops[i];
      p.t += dt;
      if (p.t > 1.1) {
        pops.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.min(1, (1.1 - p.t) * 3);
      ctx.lineWidth = 4 * dpr;
      ctx.strokeStyle = "#000";
      ctx.strokeText(p.text, p.x, p.y - p.t * 30 * dpr);
      ctx.fillStyle = p.c;
      ctx.fillText(p.text, p.x, p.y - p.t * 30 * dpr);
      ctx.globalAlpha = 1;
    }
    if (hurtT > 0.6) {
      ctx.fillStyle = `rgba(255,30,30,${(hurtT - 0.6) * 0.8})`;
      ctx.fillRect(0, 0, W, H);
    }
    if (rushT > 0) {
      ctx.fillStyle = "rgba(90,160,255,0.12)";
      ctx.fillRect(0, 0, W, H);
    }
    if (killCam > 0 && !rushT) {
      // the last one falling: the edges darken for a beat
      const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, `rgba(0,0,0,${Math.min(0.45, killCam * 0.8)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    if (flash > 0 || (phase === "portal" && moveT < 1)) {
      // the jump: the rift's light fills the screen, then fades on the other side
      const k = flash > 0 ? flash : Math.max(0, (moveT - 0.45) / 0.55);
      ctx.fillStyle = `rgba(235,215,255,${Math.min(1, k)})`;
      ctx.fillRect(0, 0, W, H);
    }
    if (!host.coarse && aim.on) {
      const { x, y } = aim;
      ctx.lineWidth = 4 * dpr;
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.arc(x, y, 11 * dpr, 0, Math.PI * 2);
      ctx.moveTo(x, y - 20 * dpr);
      ctx.lineTo(x, y - 6 * dpr);
      ctx.moveTo(x, y + 6 * dpr);
      ctx.lineTo(x, y + 20 * dpr);
      ctx.moveTo(x - 20 * dpr, y);
      ctx.lineTo(x - 6 * dpr, y);
      ctx.moveTo(x + 6 * dpr, y);
      ctx.lineTo(x + 20 * dpr, y);
      ctx.stroke();
      ctx.lineWidth = 2 * dpr;
      ctx.strokeStyle = "#fff";
      ctx.stroke();
    }
  }

  // ---------------------------------------------------------------- size and input
  const aim = { x: 0, y: 0, on: false };
  function fit() {
    const r = overlay.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(2, Math.round(r.width * dpr));
    H = Math.max(2, Math.round(r.height * dpr));
    overlay.width = W;
    overlay.height = H;
    // the 3D picture at a retro height, scaled up with sharp pixels by CSS
    lowH = r.height < 420 ? 300 : 360;
    const lw = Math.round((lowH * r.width) / Math.max(1, r.height));
    renderer.setSize(lw, lowH, false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.updateProjectionMatrix();
  }
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(overlay);

  const pos = (e: PointerEvent) => {
    const r = overlay.getBoundingClientRect();
    return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  };
  const onDown = (e: PointerEvent) => {
    if (e.button === 2) {
      reload();
      return;
    }
    const p = pos(e);
    aim.x = p.x;
    aim.y = p.y;
    shoot(p.x, p.y);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const p = pos(e);
    aim.x = p.x;
    aim.y = p.y;
    aim.on = true;
  };
  const onLeave = () => (aim.on = false);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "r" || e.key === "R") reload();
  };
  const noMenu = (e: Event) => e.preventDefault();
  overlay.addEventListener("pointerdown", onDown);
  overlay.addEventListener("pointermove", onMove);
  overlay.addEventListener("pointerleave", onLeave);
  overlay.addEventListener("contextmenu", noMenu);
  window.addEventListener("keydown", onKey);

  function reload() {
    if (!running || reloadT > 0 || ammo === MAG) return;
    reloadT = RELOAD_S * reloadMult;
    rpSfx("reload");
  }

  // test hook: what can be shot, in CSS pixels (Playwright tests play the game with it)
  if ((window as unknown as { __GL_TEST__?: boolean }).__GL_TEST__)
    (window as unknown as { __rp: unknown }).__rp = {
      /** the most urgent first: fireballs, then whoever's sight is nearest closing */
      targets: () => {
        const urgency = (u: Unit) => (u === boss ? 0.5 : u.state === "charge" ? 2 : u.state === "ready" ? 1 + u.ringT / u.ring : 0.2);
        const list = units.filter(shootable).sort((a, b) => urgency(b) - urgency(a));
        const out: { x: number; y: number; r: number }[] = projs.map((p) => ({ ...toScreen(p.pos), r: 12 * dpr }));
        for (const u of list)
          for (const s of spheres(u)) {
            const p = toScreen(s.c);
            if (p.z > 1) continue;
            const e = toScreen(tmp.copy(s.c).add(new THREE.Vector3(s.r, 0, 0)));
            out.push({ x: p.x, y: p.y, r: Math.abs(e.x - p.x) });
          }
        return out.map((t) => ({ x: t.x / dpr, y: t.y / dpr, r: t.r / dpr }));
      },
      /** Blender metres: is the straight line from a to b clear of the street? */
      clear: (a: [number, number, number], b: [number, number, number]) => {
        const A = B(...a), Bv = B(...b), d = Bv.clone().sub(A), n = d.length();
        losRay.set(A, d.normalize());
        losRay.far = n;
        return !losRay.intersectObjects(streetMeshes, false)[0];
      },
      /** a free camera, Blender metres (null gives the rail back) */
      free: (c: [number, number, number] | null, l: [number, number, number]) => (free = c ? { c, l } : null),
      /** show a map behind the start screen (harness) */
      show: (i: number) => { if (worlds[i]) { showMap(i); dress(); } },
      state: () => ({ phase, mapIx, wave, focusK, lives, score, ammo, stopIx, bossHp, units: units.filter((u) => u.alive).map((u) => [u.kind, u.state]) }),
    };

  // ---------------------------------------------------------------- api
  return {
    start(m: Mode) {
      if (!ready) return;
      mode = m;
      wave = 0;
      dmgMult = 1;
      reloadMult = 1;
      seed = 1 + Math.floor(Math.random() * 2147483000);
      flash = 0;
      focusK = 0;
      if (mapIx !== 0) showMap(0);
      clearUnits();
      boss = null;
      toBoss = false;
      attract = false;
      running = true;
      paused = false;
      lives = LIVES;
      score = 0;
      ammo = MAG;
      reloadT = 0;
      combo = 0;
      rush = 0;
      rushT = 0;
      killCam = 0;
      playT = 0;
      bits.length = 0;
      Object.assign(st, { score: 0, kills: 0, heads: 0, shots: 0, hits: 0, seals: 0, secs: 0, wave: 0, map: 1, mode: m });
      dress();
      // a short walk up the street to the first stop
      camPos.copy(B(...map().start));
      lastYaw = yawOf(tmp.copy(camLook).sub(camPos));
      goStop(0);
      report();
    },
    pause(on) {
      paused = on;
    },
    reload,
    attract() {
      clearUnits();
      boss = null;
      running = false;
      attract = true;
      flash = 0;
      if (ready) {
        if (mapIx !== 0) showMap(0);
        dress();
      }
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      overlay.removeEventListener("pointerdown", onDown);
      overlay.removeEventListener("pointermove", onMove);
      overlay.removeEventListener("pointerleave", onLeave);
      overlay.removeEventListener("contextmenu", noMenu);
      window.removeEventListener("keydown", onKey);
      clearUnits();
      clearRifts();
      releaseGL(renderer);
    },
  };
}
