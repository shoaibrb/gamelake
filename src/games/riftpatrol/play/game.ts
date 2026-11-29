// Rift Patrol's 3D game: a pixel-sized render of the street, the rail camera, the monsters, the people they grab, the rifts and
// the Brute King. The page (RiftPatrol.tsx) draws the HUD from `hud` reports and the cards; everything that moves is here.
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { releaseGL } from "../../shared/gl";
import { MAP1, type Area, type Kind, type Look, type Spawn } from "./level";
import { Rift } from "./rift";
import { rpSfx } from "../audio";

/** Blender metres → three: x stays, Blender's y runs into the screen (−z), z is up. */
const B = (x: number, y: number, z = 0) => new THREE.Vector3(x, z, -y);

export const LIVES = 5;
export const MAG = 6;
const RELOAD_S = 0.7;
const RUSH_S = 5;
const RUSH_SLOW = 0.35;
/** how long a crack window stays open between waves */
const CRACK_S = 5.5;
const CRACKS = 3;

export type Hud = {
  lives: number; score: number; ammo: number; reloading: boolean; mult: number; rush: number; rushOn: boolean;
  area: string; wave: number; boss: number | null; sealing: boolean; cracksLeft: number; crackT: number;
};
export type Say = "reload" | "seal" | "sealed" | "saved" | "taken" | "dontShoot" | "rush" | "boss" | "weak" | "stagger" | "hurt" | "go";
export type Stats = { score: number; kills: number; heads: number; shots: number; hits: number; rescues: number; lost: number; seals: number[]; secs: number };
export type RpHost = {
  hud: (h: Hud) => void;
  say: (s: Say, n?: number) => void;
  over: (won: boolean, st: Stats) => void;
  ready: () => void;
  fail: () => void;
  coarse: boolean;
  words: { head: string; saved: string; sealed: string; weak: string; king: string; stagger: string };
};
export type RpApi = {
  start: () => void;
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
function retro(m: THREE.Material, map?: THREE.Texture | null, emissive = 0): THREE.MeshLambertMaterial {
  const s = m as THREE.MeshStandardMaterial;
  const tex = map ?? s.map;
  if (tex) {
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestMipmapLinearFilter;
  }
  const out = new THREE.MeshLambertMaterial({ map: tex ?? null, color: tex ? 0xffffff : s.color, side: THREE.FrontSide });
  if (emissive && tex) {
    out.emissiveMap = tex;
    out.emissive = new THREE.Color(0xffffff);
    out.emissiveIntensity = emissive;
  }
  return out;
}

// ------------------------------------------------------------------ one character (monster or person)
type Unit = {
  id: number;
  kind: Kind | "boss" | "civ";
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
  /** total time of the attack ring, and where it is */
  ring: number;
  ringT: number;
  mark: THREE.Vector3;
  from: THREE.Vector3;
  shadow: THREE.Mesh;
  alive: boolean;
  /** a person: dragged by which imp, and how they stand */
  drag?: Unit | null;
  victim?: Unit | null;
  pose?: string;
  gone?: boolean;
  fade?: number;
};

type Proj = { pos: THREE.Vector3; vel: THREE.Vector3; mesh: THREE.Mesh; t: number; life: number };

export function mountRiftPatrol(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, host: RpHost): RpApi {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const FOG = new THREE.Color(0x3a2a55);
  scene.fog = new THREE.Fog(FOG, 22, 70);
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
  // dusk sky: a gradient behind everything
  {
    const c = document.createElement("canvas");
    c.width = 4;
    c.height = 128;
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#241a48");
    g.addColorStop(0.55, "#6b3f78");
    g.addColorStop(0.78, "#e3746a");
    g.addColorStop(1, "#f2a26a");
    x.fillStyle = g;
    x.fillRect(0, 0, 4, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    scene.background = t;
  }
  scene.add(new THREE.HemisphereLight(0xc4b8ff, 0x4a3a30, 1.6));
  const sun = new THREE.DirectionalLight(0xffc59a, 2.0);
  sun.position.set(-6, 10, 4);
  scene.add(sun);

  const ctx = overlay.getContext("2d")!;
  let W = 1, H = 1, dpr = 1, lowH = 360;

  // ---------------------------------------------------------------- loading
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  let impG: GLTF | null = null;
  let womanG: GLTF | null = null;
  let manG: GLTF | null = null;
  let street: THREE.Object3D | null = null;
  const streetMeshes: THREE.Mesh[] = [];
  const impTex: Partial<Record<Look, THREE.Texture[]>> = {};
  let alive = true;

  Promise.all(["/riftpatrol/street.glb", "/riftpatrol/imp.glb", "/riftpatrol/woman.glb", "/riftpatrol/man.glb"].map((u) => loader.loadAsync(u)))
    .then(([st, imp, woman, man]) => {
      if (!alive) return;
      street = st.scene;
      street.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) {
          // the packed street keeps no normals on its flat-shaded walls (smaller file): rebuild them, one per face
          if (!m.geometry.getAttribute("normal")) {
            const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
            g.computeVertexNormals();
            m.geometry = g;
          }
          m.material = Array.isArray(m.material) ? m.material.map((x) => retro(x)) : retro(m.material);
          streetMeshes.push(m);
        }
      });
      scene.add(street);
      impG = imp;
      womanG = woman;
      manG = man;
      for (const g of [woman, man])
        g.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) m.material = retro(m.material as THREE.Material);
        });
      // warm up: compile everything once behind the start screen
      setArea(0, true);
      renderer.compile(scene, camera);
      host.ready();
      ready = true;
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

  function makeUnit(kind: Unit["kind"], look: Look, size: number, who?: "woman" | "man"): Unit {
    const g = kind === "civ" ? (who === "woman" ? womanG! : manG!) : impG!;
    const root = cloneSkinned(g.scene);
    root.scale.setScalar(size);
    const tex = kind === "civ" ? [] : impMats(look);
    root.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isMesh) return;
      m.frustumCulled = false;
      if (kind !== "civ") {
        const src = (m.material as THREE.MeshStandardMaterial).map;
        const key = `${look}:${src?.uuid}`;
        let mat = matCache.get(key);
        if (!mat) {
          const t = tex.find((x) => x.userData.src === src) ?? null;
          mat = retro(m.material as THREE.Material, t, LOOKS[look].glow);
          matCache.set(key, mat);
        }
        m.material = mat;
        if (/Mace/.test(m.name) && (kind === "claw" || kind === "caster" || kind === "dragger")) m.visible = false;
      }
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
  }

  const face = (u: Unit, to: THREE.Vector3) => {
    const dx = to.x - u.root.position.x, dz = to.z - u.root.position.z;
    if (Math.abs(dx) + Math.abs(dz) > 0.001) u.root.rotation.y = Math.atan2(dx, dz);
  };

  // ---------------------------------------------------------------- the run
  let ready = false;
  let running = false;
  let paused = false;
  let attract = true;
  let areaIx = 0;
  let area: Area = MAP1.areas[0];
  let rift: Rift | null = null;
  let phase: "move" | "wave" | "cracks" | "sealed" | "boss" | "win" | "over" = "move";
  let waveIx = 0;
  /** crack sets shot in this area, and sets missed (each makes the next wave bigger) */
  let sets = 0;
  let extra = 0;
  /** a breath between a crack set and the next wave */
  let restT = 0;
  let waveT = 0;
  let waveSpawns: Spawn[] = [];
  let crackT = 0;
  let areaT = 0;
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
  const st: Stats = { score: 0, kills: 0, heads: 0, shots: 0, hits: 0, rescues: 0, lost: 0, seals: [], secs: 0 };
  // rail camera
  const camFrom = new THREE.Vector3(), camTo = new THREE.Vector3(), lookFrom = new THREE.Vector3(), lookTo = new THREE.Vector3();
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tmpLook = new THREE.Vector3();
  let moveT = 1, moveS = 3.2, onArrive: (() => void) | null = null;
  // boss
  let boss: Unit | null = null;
  let bossHp = 0;
  const BOSS_HP = 120;
  let bossEyes = 0;
  let bossCycle = 0;
  let weakT = 0;
  const marks: { x: number; y: number; t: number; c: string }[] = [];
  const pops: { x: number; y: number; t: number; text: string; c: string }[] = [];

  const mult = () => Math.min(5, 1 + Math.floor(combo / 5));

  function clearUnits() {
    for (const u of [...units]) removeUnit(u);
    units.length = 0;
    for (const p of projs) scene.remove(p.mesh);
    projs.length = 0;
  }

  /** Put the camera at an area and dress it (its rift and its people). */
  function setArea(i: number, snap: boolean) {
    areaIx = i;
    area = MAP1.areas[i];
    rift?.dispose();
    rift = new Rift(B(...area.rift.at), area.rift.r, new THREE.Color(area.rift.color), 7 + i * 13);
    scene.add(rift.group);
    for (const c of area.civs) {
      const u = makeUnit("civ", "red", 1, c.who);
      u.root.position.copy(B(c.at[0], c.at[1]));
      u.root.rotation.y = ((c.turn ?? 0) * Math.PI) / 180;
      u.pose = c.pose;
      u.state = "stand";
      play(u, c.pose);
    }
    if (snap) {
      camPos.copy(B(...area.cam));
      camLook.copy(B(...area.look));
      moveT = 1;
    }
  }

  /** The way the camera walks (Blender corners in between, at eye height). */
  let path: THREE.Vector3[] = [];
  let pathLen: number[] = [];
  function moveTo(cam: THREE.Vector3, look: THREE.Vector3, secs: number, then: () => void, via: [number, number][] = []) {
    path = [camPos.clone(), ...via.map(([x, y]) => B(x, y, cam.y)), cam.clone()];
    pathLen = [0];
    for (let i = 1; i < path.length; i++) pathLen.push(pathLen[i - 1] + path[i].distanceTo(path[i - 1]));
    camFrom.copy(camPos);
    lookFrom.copy(camLook);
    camTo.copy(cam);
    lookTo.copy(look);
    moveT = 0;
    moveS = secs;
    onArrive = then;
    phase = "move";
  }

  function startWave() {
    phase = "wave";
    waveT = 0;
    const list = area.waves[Math.min(sets, area.waves.length - 1)];
    waveSpawns = list.map((s) => ({ ...s }));
    // every crack set missed in this area makes the next wave bigger
    for (let k = 0; k < extra; k++)
      waveSpawns.push({ at: 2.6 + k * 0.7, kind: k % 2 ? "claw" : "imp", look: k % 2 ? "ash" : "red", mark: [((k * 7) % 5) - 2.2, area.cam[1] + 6.5 + (k % 3) * 1.5] });
    if (area.drag && area.drag.wave === waveIx) spawnDrag();
    if (waveIx > 0) host.say("go");
  }

  /** The ground just in front of whichever rift is open now. */
  function riftFoot(): THREE.Vector3 {
    const p = rift ? rift.at.clone() : B(area.rift.at[0], area.rift.at[1]);
    p.y = 0;
    p.z += 0.8;
    return p;
  }

  function spawn(s: Spawn) {
    const size = s.kind === "brute" ? 1.45 : s.kind === "claw" ? 0.88 : 1.0;
    const u = makeUnit(s.kind, s.look ?? "red", size);
    u.hp = s.kind === "brute" ? 6 : 2;
    u.from.copy(riftFoot());
    u.from.x += (Math.random() - 0.5) * 1.2;
    u.root.position.copy(u.from);
    u.mark.copy(B(s.mark[0], s.mark[1]));
    u.state = "emerge";
    u.t = 0;
    u.root.scale.setScalar(0.01);
    play(u, s.kind === "brute" ? "Walk_Loop" : "Sprint_Loop");
    rpSfx("spawn");
  }

  function spawnDrag() {
    const at = area.drag!.at;
    const v = makeUnit("civ", "red", 1, area.name === "fourth" ? "man" : "woman");
    v.root.position.copy(B(at[0], at[1]));
    v.state = "stand";
    play(v, "Idle_Loop");
    const u = makeUnit("dragger", "ash", 0.95);
    u.hp = 2;
    u.from.copy(riftFoot());
    u.root.position.copy(u.from);
    u.mark.copy(B(at[0], at[1] + 0.7));
    u.state = "emerge";
    u.t = 0;
    u.root.scale.setScalar(0.01);
    u.victim = v;
    v.drag = u;
    play(u, "Sprint_Loop");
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
    shake = 0.35;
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
    if (!running || paused || phase === "move") return;
    if (reloadT > 0) return;
    if (ammo <= 0) {
      rpSfx("empty");
      host.say("reload");
      return;
    }
    ammo--;
    st.shots++;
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
    let crackHit: number = -1;
    let projHit = -1;
    for (const u of units) {
      if (!u.alive || u.state === "dead" || u.state === "taken") continue;
      for (const s of spheres(u)) {
        const t = rayHit(r, s.c, s.r);
        if (t < bestT) {
          bestT = t;
          hitU = u;
          part = s.part;
          crackHit = -1;
          projHit = -1;
        }
      }
    }
    if (rift) rift.cracks.forEach((c, i) => {
      if (!c.alive) return;
      const t = rayHit(r, c.pos, 0.55 * (rift!.r / 1.9));
      if (t < bestT) {
        bestT = t;
        hitU = null;
        crackHit = i;
        projHit = -1;
      }
    });
    projs.forEach((p, i) => {
      const t = rayHit(r, p.pos, 0.42);
      if (t < bestT) {
        bestT = t;
        hitU = null;
        crackHit = -1;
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
      scene.remove(p.mesh);
      projs.splice(projHit, 1);
      combo++;
      addScore(50, p.pos);
      rpSfx("pop");
      return;
    }
    if (crackHit >= 0 && rift) {
      const c = rift.cracks[crackHit];
      rift.hitCrack(c);
      combo++;
      addScore(150, c.pos);
      rpSfx("crack");
      if (!rift.cracks.some((k) => k.alive)) {
        if (phase === "boss") bossWeak();
        else cracksShut();
      }
      return;
    }
    if (hitU) hitUnit(hitU, part);
  }

  function hitUnit(u: Unit, part: "head" | "body") {
    if (u.kind === "civ") {
      rpSfx("civ");
      host.say("dontShoot");
      combo = 0;
      if (u.state === "stand") play(u, "Hit_Chest", { once: true });
      u.t = 0;
      score = Math.max(0, score - 300);
      hurt();
      return;
    }
    if (u.kind === "boss") {
      combo++;
      const eyes = part === "head" && boss && bossWindup();
      let dmg = eyes ? 4 : part === "head" ? 2 : 1;
      if (weakT > 0) dmg *= 2;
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
        addScore(5000, u.bones.chest.getWorldPosition(new THREE.Vector3()), host.words.king);
        for (const x of units) if (x !== u && x.alive && x.kind !== "civ") kill(x, false);
        if (rift) rift.sealing = true;
        rift?.clearCracks();
        rpSfx("seal");
        end(true);
      }
      return;
    }
    combo++;
    const head = part === "head";
    u.hp -= head ? 2 : 1;
    rpSfx(head ? "head" : "hit");
    if (head) {
      rush = Math.min(1, rush + 0.26);
    }
    if (u.hp <= 0) {
      kill(u, head);
    } else {
      play(u, head ? "Hit_Head" : "Hit_Chest", { once: true, fade: 0.05 });
      u.state = u.state === "ready" || u.state === "charge" ? u.state : u.state;
      (u as Unit & { stun?: number }).stun = 0.35;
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
    addScore(u.kind === "brute" ? 400 : head ? 200 : 100, at, head ? host.words.head : undefined);
    if (u.victim && u.victim.alive && u.victim.state !== "taken") {
      // the person runs free: one life back
      const v = u.victim;
      v.drag = null;
      v.state = "free";
      v.t = 0;
      play(v, "Sprint_Loop");
      lives = Math.min(LIVES, lives + 1);
      st.rescues++;
      addScore(500, v.bones.chest.getWorldPosition(new THREE.Vector3()), host.words.saved);
      host.say("saved");
      rpSfx("saved");
    }
  }

  function targetsOnScreen() {
    const out: { x: number; y: number; r: number }[] = [];
    for (const u of units) {
      if (!u.alive || u.state === "dead" || u.kind === "civ") continue;
      for (const s of spheres(u)) {
        const p = toScreen(s.c);
        if (p.z > 1) continue;
        const e = toScreen(tmp.copy(s.c).add(new THREE.Vector3(s.r, 0, 0)));
        out.push({ x: p.x, y: p.y, r: Math.abs(e.x - p.x) });
      }
    }
    if (rift) for (const c of rift.cracks) if (c.alive) {
      const p = toScreen(c.pos);
      out.push({ x: p.x, y: p.y, r: 14 * dpr });
    }
    for (const p of projs) {
      const s = toScreen(p.pos);
      out.push({ x: s.x, y: s.y, r: 12 * dpr });
    }
    return out;
  }

  // ---------------------------------------------------------------- rifts
  function openCracks() {
    phase = "cracks";
    crackT = CRACK_S;
    rift?.openCracks(CRACKS, clock);
    host.say("seal");
    rpSfx("cracks");
  }

  /** Every crack of a set shot: the rift closes a step; after the last written wave it seals. */
  function cracksShut() {
    if (!rift) return;
    sets++;
    const total = area.waves.length;
    if (sets >= total) {
      sealRift();
      return;
    }
    rift.goal = Math.max(0.35, 1 - sets / total);
    combo++;
    addScore(300);
    rpSfx("seal");
    waveIx++;
    phase = "sealed";
    restT = 1.1;
  }

  function sealRift() {
    if (!rift) return;
    rift.sealing = true;
    phase = "sealed";
    const secs = Math.round(areaT);
    st.seals.push(secs);
    const bonus = Math.max(500, 4000 - secs * 40);
    score += bonus;
    pops.push({ x: W / 2, y: H * 0.42, t: 0, text: `${host.words.sealed} +${bonus}`, c: "#9ff5ff" });
    host.say("sealed", bonus);
    rpSfx("seal");
    for (const u of units) {
      if (u.kind === "civ" && u.alive) {
        u.state = "free";
        u.t = 0;
        play(u, "Sprint_Loop");
      } else if (u.alive && u.state !== "dead") kill(u, false);
    }
    setTimeout(() => {
      if (!running) return;
      clearUnits();
      if (areaIx + 1 < MAP1.areas.length) {
        const next = MAP1.areas[areaIx + 1];
        moveTo(B(...next.cam), B(...next.look), 3.6, () => {
          setArea(areaIx + 1, false);
          waveIx = 0;
          sets = 0;
          extra = 0;
          areaT = 0;
          startWave();
        });
      } else {
        const b = MAP1.boss;
        moveTo(B(...b.cam), B(...b.look), 6, startBoss, b.via);
      }
    }, 1500);
  }

  // ---------------------------------------------------------------- the Brute King
  function startBoss() {
    rift?.dispose();
    const b = MAP1.boss;
    rift = new Rift(B(...b.rift.at), b.rift.r, new THREE.Color(b.rift.color), 99);
    scene.add(rift.group);
    boss = makeUnit("boss", "red", 1.85);
    hornsOn(boss);
    boss.from.copy(B(b.rift.at[0], b.rift.at[1] - 0.6));
    boss.root.position.copy(boss.from);
    boss.mark.copy(B(...b.mark));
    boss.state = "emerge";
    boss.t = 0;
    boss.root.scale.setScalar(0.01);
    play(boss, "Walk_Loop", { speed: 0.8 });
    bossHp = BOSS_HP;
    bossCycle = 0;
    phase = "boss";
    host.say("boss");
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
      // taper by scaling: good enough at this size
      tube.position.set(0, 0, 0);
      attachHead(head, tube);
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), eye);
      e.position.set(side * 0.045, 0.07, 0.115);
      attachHead(head, e);
      e.name = "eye";
    }
  }
  /** Bones in these rigs point along +y with their own roll: place a part in the head's rest frame. */
  function attachHead(head: THREE.Object3D, part: THREE.Object3D) {
    head.updateWorldMatrix(true, false);
    const inv = new THREE.Matrix4().copy(head.matrixWorld).invert();
    const rootM = boss!.root.matrixWorld.clone();
    // build in the character's space at the head's position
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

  function bossWeak() {
    weakT = 8;
    host.say("weak");
    rpSfx("seal");
    pops.push({ x: W / 2, y: H * 0.4, t: 0, text: host.words.weak, c: "#9ff5ff" });
  }

  function bossStep(dt: number) {
    const u = boss!;
    u.t += dt;
    if (u.state === "emerge") {
      const k = Math.min(1, u.t / 2.6);
      u.root.scale.setScalar(u.size * Math.min(1, u.t * 2));
      u.root.position.lerpVectors(u.from, u.mark, k);
      face(u, camPos);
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
        // calls two imps through
        spawn({ at: 0, kind: "imp", mark: [-2.2, 50.0] });
        spawn({ at: 0, kind: "claw", mark: [2.3, 49.8], look: "ash" });
      }
      if (bossCycle % 3 === 0 && rift && !rift.cracks.some((c) => c.alive)) {
        rift.openCracks(CRACKS, clock);
        crackT = CRACK_S;
      }
      u.state = "windup";
      u.t = 0;
      u.ring = 3.0;
      bossEyes = 0;
      play(u, "Sword_Attack", { once: true, speed: 0.001, at: 0.18 });
    } else if (u.state === "windup" && u.t > u.ring) {
      u.state = "slam";
      u.t = 0;
      u.acts["Sword_Attack"].timeScale = 1;
    } else if (u.state === "slam" && u.t > 0.45) {
      if (u.t - dt <= 0.45) {
        hurt();
        shake = 0.6;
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
    if (rift && crackT > 0) {
      crackT -= dt;
      if (crackT <= 0) rift.clearCracks();
    }
  }

  // ---------------------------------------------------------------- one unit a frame
  function stepUnit(u: Unit, dt: number) {
    u.t += dt;
    const p = u.root.position;
    if (u.kind === "civ") {
      if (u.state === "stand" && u.cur === "Hit_Chest" && u.t > 0.7) play(u, u.pose ?? "Idle_Loop");
      if (u.state === "dragged" && u.drag) {
        const d = u.drag;
        p.lerp(tmp.copy(d.root.position).add(new THREE.Vector3(0, 0, 0.55)), Math.min(1, dt * 8));
        face(u, camPos);
      }
      if (u.state === "free") {
        // run off to the nearest pavement, towards the camera
        const side = p.x < camPos.x ? -1 : 1;
        tmp.set(camPos.x + side * 4.5, 0, camPos.z - 3);
        const dir = tmp.sub(p).setY(0);
        if (dir.length() < 0.5 || u.t > 3) {
          removeUnit(u);
          return;
        }
        dir.normalize();
        p.addScaledVector(dir, dt * 4.2);
        face(u, tmp.copy(p).add(dir));
      }
      if (u.state === "taken") {
        const s = Math.max(0, 1 - u.t * 1.6);
        u.root.scale.setScalar(s * u.size);
        if (s <= 0) removeUnit(u);
      }
      return;
    }
    const stun = (u as Unit & { stun?: number }).stun ?? 0;
    if (stun > 0) {
      (u as Unit & { stun?: number }).stun = stun - dt;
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
      case "run": {
        const dir = tmp.copy(u.mark).sub(p).setY(0);
        const d = dir.length();
        if (d < 0.15 && u.kind !== "dragger" && hidden(u) && ((u as Unit & { moves?: number }).moves ?? 0) < 4) {
          // behind a car or a wall: step out towards the middle of the street so it can be shot
          (u as Unit & { moves?: number }).moves = ((u as Unit & { moves?: number }).moves ?? 0) + 1;
          u.mark.x += (camPos.x - u.mark.x) * 0.5;
        } else if (d < 0.15) {
          u.state = u.kind === "dragger" ? "grab" : "ready";
          u.t = 0;
          u.ring = u.kind === "caster" ? 2.6 : u.kind === "brute" ? 3.4 : 2.9;
          u.ringT = 0;
          play(u, u.kind === "caster" ? "Idle_Loop" : u.kind === "brute" ? "Sword_Idle" : "Idle_Loop");
        } else {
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
          } else {
            // leap at you
            u.state = "charge";
            u.t = 0;
            u.from.copy(p);
            play(u, "Sprint_Loop", { speed: 1.4 });
          }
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
        const target = tmp.copy(camPos).setY(0).add(new THREE.Vector3(0, 0, -1.6));
        const k = Math.min(1, u.t / 0.9);
        p.lerpVectors(u.from, target, k * k);
        face(u, camPos);
        if (k >= 1 && u.state === "charge") {
          play(u, u.kind === "claw" ? "Punch_Cross" : "Sword_Attack", { once: true, speed: 1.4 });
          u.state = "strike";
          u.t = 0;
        }
        break;
      }
      case "strike": {
        if (u.t > 0.3 && u.t - dt <= 0.3) hurt();
        if (u.t > 0.8) {
          // back to where it stood
          u.state = "run";
          u.t = 0;
          play(u, "Sprint_Loop");
        }
        break;
      }
      case "grab": {
        const v = u.victim;
        if (!v || !v.alive) {
          u.state = "ready";
          break;
        }
        v.state = "dragged";
        play(v, "Hit_Chest", { speed: 0.6 });
        u.state = "dragging";
        u.t = 0;
        u.ring = 7;
        u.ringT = 0;
        play(u, "Walk_Loop", { speed: -1 });
        u.from.copy(p);
        break;
      }
      case "dragging": {
        u.ringT += dt;
        const k = Math.min(1, u.ringT / u.ring);
        p.lerpVectors(u.from, riftFoot(), k);
        face(u, camPos);
        if (k >= 1) {
          const v = u.victim;
          if (v) {
            v.state = "taken";
            v.t = 0;
            st.lost++;
          }
          host.say("taken");
          rpSfx("taken");
          removeUnit(u);
        }
        break;
      }
      case "dead": {
        if (u.t > 1.2) {
          p.y -= dt * 0.8;
          if (u.t > 2.2) removeUnit(u);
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
  function fireball(u: Unit) {
    const from = u.bones.chest.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.2, 0));
    const to = tmp.copy(camPos).add(new THREE.Vector3((Math.random() - 0.5) * 0.6, -0.15, 0));
    const life = Math.max(1.2, from.distanceTo(to) / 9);
    const vel = to.clone().sub(from).divideScalar(life);
    const mesh = new THREE.Mesh(ballGeo, ballMat);
    mesh.position.copy(from);
    scene.add(mesh);
    projs.push({ pos: from, vel, mesh, t: 0, life });
    rpSfx("cast");
  }

  // ---------------------------------------------------------------- the frame
  let last = performance.now();
  let raf = 0;
  let hudT = 0;

  function frame(now: number) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    let dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (paused) dt = 0;
    clock += dt;
    const rushing = rushT > 0;
    const gdt = rushing ? dt * RUSH_SLOW : dt;
    if (running) {
      playT += dt;
      areaT += dt;
    }
    if (reloadT > 0) {
      reloadT -= dt;
      if (reloadT <= 0) ammo = MAG;
    }
    if (rushT > 0) rushT -= dt;
    if (hurtT > 0) hurtT -= dt;
    if (weakT > 0) weakT -= dt;
    if (shake > 0) shake = Math.max(0, shake - dt);

    // camera
    if (moveT < 1) {
      moveT = Math.min(1, moveT + dt / moveS);
      const k = moveT * moveT * (3 - 2 * moveT);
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
      camPos.y += Math.abs(Math.sin(moveT * Math.PI * 6)) * 0.05; // footsteps
      if (moveT >= 1) camLook.copy(lookTo);
      if (moveT >= 1 && onArrive) {
        const f = onArrive;
        onArrive = null;
        f();
      }
    }
    camera.position.copy(camPos);
    if (attract) camera.position.x += Math.sin(clock * 0.3) * 0.4;
    if (shake > 0) camera.position.add(new THREE.Vector3((Math.random() - 0.5) * shake * 0.3, (Math.random() - 0.5) * shake * 0.3, 0));
    camera.lookAt(camLook);

    // the game
    if (running && phase === "wave") {
      waveT += gdt;
      for (const s of waveSpawns) if (s.at >= 0 && waveT >= s.at) {
        spawn(s);
        s.at = -1;
      }
      const left = waveSpawns.some((s) => s.at >= 0) || units.some((u) => u.kind !== "civ" && u.alive && u.state !== "dead");
      if (!left) openCracks();
    } else if (running && phase === "cracks") {
      crackT -= gdt;
      if (crackT <= 0) {
        // too slow: the rift stays as open and sends a bigger wave
        rift?.clearCracks();
        extra++;
        startWave();
      }
    } else if (running && phase === "sealed" && restT > 0) {
      restT -= gdt;
      if (restT <= 0) startWave();
    } else if (running && phase === "boss" && boss) bossStep(gdt);
    for (const u of [...units]) if (u.alive && u !== boss) stepUnit(u, gdt);
    for (const u of units) {
      if (!u.alive) continue;
      u.mixer.update(u === boss || u.kind !== "civ" ? gdt : dt);
      u.shadow.position.set(u.root.position.x, 0.03, u.root.position.z);
      u.shadow.visible = u.root.scale.x > 0.2;
    }
    for (let i = units.length - 1; i >= 0; i--) if (units[i].gone) units.splice(i, 1);
    for (let i = projs.length - 1; i >= 0; i--) {
      const p = projs[i];
      p.t += gdt;
      p.pos.addScaledVector(p.vel, gdt);
      p.mesh.position.copy(p.pos);
      p.mesh.rotation.x += gdt * 6;
      if (p.t >= p.life) {
        scene.remove(p.mesh);
        projs.splice(i, 1);
        hurt();
      }
    }
    rift?.update(clock, dt);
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
      lives, score, ammo, reloading: reloadT > 0, mult: mult(), rush, rushOn: rushT > 0, area: phase === "boss" ? "boss" : area.name,
      wave: waveIx, boss: boss && phase === "boss" ? bossHp / BOSS_HP : null, sealing: phase === "cracks" || (phase === "boss" && !!rift?.cracks.some((c) => c.alive)),
      cracksLeft: rift ? rift.cracks.filter((c) => c.alive).length : 0, crackT: Math.max(0, crackT / CRACK_S),
    });
  }

  // ---------------------------------------------------------------- the 2D layer: rings, cracks, hits
  function drawOverlay(dt: number) {
    ctx.clearRect(0, 0, W, H);
    if (!running && !attract) return;
    const lw = Math.max(2, 3 * dpr);
    for (const u of units) {
      if (!u.alive || u.kind === "civ" || u.state === "dead") continue;
      let k = -1;
      if (u.state === "ready" || u.state === "dragging") k = u.ringT / u.ring;
      else if (u.state === "charge") k = 1;
      else if (u === boss && u.state === "windup") k = u.t / u.ring;
      if (k < 0) continue;
      const c = u === boss ? u.bones.head.getWorldPosition(new THREE.Vector3()) : u.bones.chest.getWorldPosition(new THREE.Vector3());
      const s = toScreen(c);
      if (s.z > 1) continue;
      const e = toScreen(c.clone().add(new THREE.Vector3(0.5 * u.root.scale.x, 0, 0)));
      const base = Math.max(16 * dpr, Math.abs(e.x - s.x));
      const r = base * (1 + 1.1 * (1 - Math.min(1, k)));
      const col = u.kind === "dragger" ? "#7fd1ff" : k > 0.75 ? "#ff3b30" : k > 0.45 ? "#ffd23f" : "#4cd964";
      ctx.lineWidth = lw * 2;
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = lw;
      ctx.strokeStyle = col;
      if (u === boss) ctx.setLineDash([8 * dpr, 6 * dpr]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (rift) for (const c of rift.cracks) {
      if (!c.alive) continue;
      const s = toScreen(c.pos);
      const r = (14 + 4 * Math.sin(clock * 9)) * dpr;
      ctx.lineWidth = lw * 2;
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = lw;
      ctx.strokeStyle = "#9ff5ff";
      ctx.stroke();
    }
    for (const p of projs) {
      const s = toScreen(p.pos);
      ctx.lineWidth = lw;
      ctx.strokeStyle = "#ff3b30";
      ctx.beginPath();
      ctx.arc(s.x, s.y, 14 * dpr, 0, Math.PI * 2);
      ctx.stroke();
    }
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
    reloadT = RELOAD_S;
    rpSfx("reload");
  }

  // test hook: what can be shot, in CSS pixels (Playwright tests play the game with it)
  if ((window as unknown as { __GL_TEST__?: boolean }).__GL_TEST__)
    (window as unknown as { __rp: unknown }).__rp = {
      targets: () =>
        targetsOnScreen().map((t) => ({ x: t.x / dpr, y: t.y / dpr, r: t.r / dpr })),
      /** Blender metres: is the straight line from a to b clear of the street? */
      clear: (a: [number, number, number], b: [number, number, number]) => {
        const A = B(...a), Bv = B(...b), d = Bv.clone().sub(A), n = d.length();
        losRay.set(A, d.normalize());
        losRay.far = n;
        return !losRay.intersectObjects(streetMeshes, false)[0];
      },
      state: () => ({ phase, lives, score, ammo, areaIx, waveIx, bossHp, units: units.filter((u) => u.alive).map((u) => [u.kind, u.state]) }),
    };

  // ---------------------------------------------------------------- api
  return {
    start() {
      if (!ready) return;
      clearUnits();
      boss = null;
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
      weakT = 0;
      playT = 0;
      areaT = 0;
      waveIx = 0;
      sets = 0;
      extra = 0;
      Object.assign(st, { score: 0, kills: 0, heads: 0, shots: 0, hits: 0, rescues: 0, lost: 0, seals: [], secs: 0 });
      setArea(0, true);
      // a short walk up to the first rift
      camPos.copy(B(0.6, -4, 1.62));
      camLook.copy(B(...area.look));
      moveTo(B(...area.cam), B(...area.look), 2.2, startWave);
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
      if (ready) setArea(0, true);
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
      rift?.dispose();
      releaseGL(renderer);
    },
  };
}
