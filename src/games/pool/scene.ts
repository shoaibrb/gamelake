/**
 * Pool: the 3D picture. Everything the balls touch is built from the engine's own numbers (cushion noses and
 * jaws from TABLE.segs, pockets from TABLE.pockets), so the table you see is the table the physics plays on.
 * World axes: x = engine x, z = engine y, y up; the cloth is at y = 0.
 *
 * Look: a walnut tournament table under a three-shade lamp in a dim lounge (Poly Haven CC0 textures, models
 * and the billiard_hall HDRI for reflections), glossy phenolic balls with clearcoat, a procedural cue.
 */
import { quietShaders, releaseGL } from "@/games/shared/gl";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import ClipperLib from "clipper-lib";
import { R, HALF_L, HALF_W, TABLE, FOOT_X, LONG_JAW, SHORT_JAW, SIDE_JAW, type Ball } from "./engine";

import { texPath } from "../shared/phoneTex";
import { PHONE_TEX } from "./phoneTex";
import { saveTier, type Tier } from "../shared/gpuTier";
import { POOL_TIER_KEY } from "./tier";

const A = "/pool/";
/** A texture's address: the half-size copy on phones (shared/phoneTex.ts). */
const tx = (file: string) => texPath(A, file, PHONE_TEX);
const RAIL_H = 0.044; // rail top above the cloth
const NOSE_H = 0.036; // cushion nose height
const CUSH_D = 0.05; // cushion depth from nose to rail
const RAIL_W = 0.15; // from the cushion nose to the outside of the rail
const APRON = 0.2; // apron depth below the rail
const FLOOR = -0.78;
/** the drawn table top: cushion depth (matches the engine's jaws), rail width from the nose, corner radius, heights */
const TOP_CUSH = 0.0368;
const TOP_RAIL = 0.21;
const TOP_CORNER = 0.1;
const TOP_NOSE = 0.04;
const TOP_RAIL_H = 0.05;

export const BALL_COLORS: Record<number, string> = {
  0: "#f6f1e3",
  1: "#f2b705",
  2: "#1647a8",
  3: "#cf1f2b",
  4: "#4a2a83",
  5: "#ee6416",
  6: "#0d6e3a",
  7: "#7c1c22",
  8: "#121212",
};
export const ballColor = (id: number) => BALL_COLORS[id > 8 ? id - 8 : id];

export type ClothColor = "green" | "blue" | "red" | "charcoal";
const CLOTH: Record<ClothColor, number> = { green: 0x0f5132, blue: 0x154a78, red: 0x6e1620, charcoal: 0x2a2e34 };
/** Table skins (rewards, src/lib/rewards.ts kind "table"): walnut & brass, tournament black & chrome, navy lacquer & gold. */
export type TableSkin = "walnut" | "tournament" | "navy";

function tex(url: string, srgb: boolean, repeat = 1): THREE.Texture {
  const t = new THREE.TextureLoader().load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function pbr(name: string, repeat: number, opts: Partial<THREE.MeshPhysicalMaterialParameters> = {}, base = true) {
  return new THREE.MeshPhysicalMaterial({
    map: base ? tex(tx(`${name}_base.webp`), true, repeat) : null,
    normalMap: tex(tx(`${name}_normal.webp`), false, repeat),
    // the cue's linen wrap has no roughness scan: its flat roughness is set by the caller
    roughnessMap: name === "wrap" ? null : tex(tx(`${name}_rough.webp`), false, repeat),
    ...opts,
  });
}

/** A ball's face: colour, stripe band and the number in a white disc, drawn into a sharp equirectangular canvas. */
function ballTexture(id: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const col = ballColor(id);
  const stripe = id > 8;
  const ivory = "#f8f3e7";
  g.fillStyle = stripe || id === 0 ? ivory : col;
  g.fillRect(0, 0, w, h);
  if (stripe) {
    g.fillStyle = col;
    g.fillRect(0, h * 0.27, w, h * 0.46);
  }
  // a faint mottling in the resin so a colour isn't one flat fill
  for (let i = 0; i < 900; i++) {
    const x = ((i * 7919) % 1000) / 1000;
    const y = ((i * 104729) % 997) / 997;
    g.fillStyle = `rgba(255,255,255,${0.012 + (i % 5) * 0.004})`;
    g.fillRect(x * w, y * h, 3, 3);
  }
  if (id === 0) {
    // the cue ball's red dots show its spin
    g.fillStyle = "#c8202c";
    for (const [u, v] of [[0.25, 0.5], [0.75, 0.5], [0, 0.5], [1, 0.5], [0.5, 0.5], [0.5, 0.07], [0.5, 0.93]] as const) {
      g.beginPath();
      g.ellipse(u * w, v * h, 13 / Math.max(0.25, Math.sin(v * Math.PI)), 13, 0, 0, Math.PI * 2);
      g.fill();
    }
  } else {
    for (const u of [0.25, 0.75]) {
      // the disc is drawn round where it sits, near the equator
      g.fillStyle = "#fdfaf2";
      g.beginPath();
      g.ellipse(u * w, h / 2, 66, 66, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "rgba(0,0,0,0.08)";
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = "#141414";
      g.font = `900 ${id > 9 ? 74 : 88}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(String(id), u * w, h / 2 + 4);
      if (id === 6 || id === 9) g.fillRect(u * w - 22, h / 2 + 44, 44, 6);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

type Poly = { X: number; Y: number }[];
const S = 10000;
const toP = (pts: [number, number][]): Poly => pts.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) }));
function circle(x: number, y: number, r: number, n = 40): Poly {
  const out: Poly = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push({ X: Math.round((x + Math.cos(a) * r) * S), Y: Math.round((y + Math.sin(a) * r) * S) });
  }
  return out;
}
/** A rectangle with rounded corners, centred on the table. */
function roundRect(hx: number, hy: number, r: number, n = 10): Poly {
  const pts: [number, number][] = [];
  const cs: [number, number, number][] = [[hx - r, hy - r, 0], [-(hx - r), hy - r, Math.PI / 2], [-(hx - r), -(hy - r), Math.PI], [hx - r, -(hy - r), Math.PI * 1.5]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * (Math.PI / 2);
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) }));
}
function clip(subject: Poly[], clipPolys: Poly[], type: number): Poly[] {
  const c = new ClipperLib.Clipper();
  c.AddPaths(subject, ClipperLib.PolyType.ptSubject, true);
  c.AddPaths(clipPolys, ClipperLib.PolyType.ptClip, true);
  const out = new ClipperLib.Paths();
  c.Execute(type, out, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return out;
}
/** Clipper polygons to three.js shapes: a polygon inside an odd number of others is a hole of the one around it. */
function shapes(polys: Poly[]): THREE.Shape[] {
  const inside = (p: Poly, q: Poly) => p !== q && ClipperLib.Clipper.PointInPolygon(p[0], q) === 1;
  const depth = polys.map((p) => polys.filter((q) => inside(p, q)).length);
  const v = (p: Poly) => p.map((q) => new THREE.Vector2(q.X / S, q.Y / S));
  const res: THREE.Shape[] = [];
  polys.forEach((o, i) => {
    if (depth[i] % 2 === 1) return;
    const sh = new THREE.Shape(v(o));
    polys.forEach((h, j) => {
      if (depth[j] === depth[i] + 1 && inside(h, o)) sh.holes.push(new THREE.Path(v(h)));
    });
    res.push(sh);
  });
  return res;
}

/** Lay a shape drawn in engine x/y flat in the world (x → x, y → z) at height `y`. */
function flat(geo: THREE.BufferGeometry, y: number) {
  geo.rotateX(Math.PI / 2);
  geo.translate(0, y, 0);
  // the turn leaves the faces looking down: flip their winding so they face up
  const ix = geo.getIndex();
  if (ix) {
    const a = ix.array as Uint16Array | Uint32Array;
    for (let i = 0; i < a.length; i += 3) {
      const t = a[i + 1];
      a[i + 1] = a[i + 2];
      a[i + 2] = t;
    }
    ix.needsUpdate = true;
  }
  const n = geo.getAttribute("normal");
  if (n) for (let i = 0; i < n.count; i++) n.setY(i, -n.getY(i));
  return geo;
}

/** A thin flat strip along points (for aim lines), lying just above the cloth. */
function ribbon(pts: THREE.Vector3[], width: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[Math.min(pts.length - 1, i + 1)];
    const o = pts[Math.max(0, i - 1)];
    let dx = q.x - o.x;
    let dz = q.z - o.z;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l;
    dz /= l;
    pos.push(p.x - dz * width, p.y, p.z + dx * width, p.x + dz * width, p.y, p.z - dx * width);
    if (i > 0) {
      const a = (i - 1) * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

export type AimView = {
  /** cue ball */
  x: number;
  y: number;
  /** aim (unit) */
  dx: number;
  dy: number;
  /** what the aim hits (from castAim) */
  hit: null | { gx: number; gy: number; ox?: number; oy?: number; cx?: number; cy?: number; rx?: number; ry?: number; legal: boolean };
  /** how long the object-ball guide is (metres) */
  guide: number;
  pull: number;
  side: number;
  top: number;
};

export type CamMode = "aim" | "top" | "watch";

export class PoolScene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  balls = new Map<number, { mesh: THREE.Mesh; q: THREE.Quaternion; sink: number }>();
  private clothMat!: THREE.MeshPhysicalMaterial;
  private cushMat!: THREE.MeshPhysicalMaterial;
  private clothMap!: THREE.CanvasTexture;
  private cue = new THREE.Group();
  private aimGroup = new THREE.Group();
  private ghost!: THREE.Mesh;
  private lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  private dimMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide });
  private badMat = new THREE.MeshBasicMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide });
  private ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
  private camPos = new THREE.Vector3(0, 3, 0.01);
  private camLook = new THREE.Vector3();
  private camWant = { pos: new THREE.Vector3(0, 3, 0.01), look: new THREE.Vector3() };
  mode: CamMode = "top";
  private skin: TableSkin = "walnut";
  private railMats: THREE.MeshPhysicalMaterial[] = [];
  private railMap: THREE.Texture | null = null;
  private railMapY: THREE.Texture | null = null;
  private bodyMat: THREE.MeshPhysicalMaterial | null = null;
  private bodyMap: THREE.Texture | null = null;
  private inlays: THREE.Mesh[] = [];
  private inlayMat: THREE.MeshPhysicalMaterial | null = null;
  private caps: THREE.Mesh[] = [];
  private capMat: THREE.MeshPhysicalMaterial | null = null;
  private lips: THREE.Mesh[] = [];
  private goldLip = new THREE.MeshPhysicalMaterial({ color: 0xe2b464, metalness: 1, roughness: 0.25, clearcoat: 0.6 });
  private sightMat: THREE.MeshPhysicalMaterial | null = null;
  /** the room around the table: hidden in the top view, where the page's own backdrop shows behind the table */
  private roomGroup = new THREE.Group();
  private bg = new THREE.Color(0x0b0a09);
  private fog = new THREE.Fog(0x0b0a09, 6, 14);
  /** room the HUD takes on each side of the canvas (px): the top view fits the table inside the rest */
  private insets = { t: 0, r: 0, b: 0, l: 0 };
  /** the table is drawn along the screen's height (portrait phones) */
  portrait = false;
  private aim: AimView | null = null;
  private ray = new THREE.Raycaster();
  private clothPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -R);
  private disposed = false;
  private unhook = () => {};
  phone: boolean;
  /**
   * Graphics level, picked before the table is built: 2 = everything; 1 = sharper shadows
   * and ≤ 1.5× pixels; 0 = budget phones (a Redmi Note 11's Adreno 610 drew 2 frames a second): also no panel light,
   * no room fill lights, no coat/sheen/iridescence/transmission on any material and no furniture models.
   */
  tier: Tier;
  /** The level the scene was BUILT at (materials and lights never change mid-game, only the resolution). */
  private readonly lite: boolean;
  private ratio: number;
  private orbit = 0;

  constructor(canvas: HTMLCanvasElement, opts: { phone: boolean; cloth?: ClothColor; tier?: Tier }) {
    this.phone = opts.phone;
    this.tier = opts.tier ?? 2;
    this.lite = this.tier === 0;
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    quietShaders(r);
    this.ratio = Math.min(window.devicePixelRatio, this.tier === 2 ? 2 : 1.5);
    r.setPixelRatio(this.ratio);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.95;
    r.shadowMap.enabled = true;
    r.localClippingEnabled = true;
    r.shadowMap.type = this.tier === 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.renderer = r;
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.02, 60);
    this.scene.background = this.bg;
    this.scene.fog = this.fog;

    this.lights();
    this.modelTable(opts.cloth ?? "green");
    this.lamp();
    this.scene.add(this.roomGroup);

    // the room around the table (walls, rugs, furniture: ~5 MB) and the reflections file (1.6 MB) wait until the table's own files
    // are in, so a phone on mobile data gets a playable table first (21 Nov 2026: every phone visitor in a month left early)
    let extras = false;
    const mgr = THREE.DefaultLoadingManager;
    const prev = mgr.onLoad;
    const loadExtras = () => {
      if (extras || this.disposed) return;
      extras = true;
      if (mgr.onLoad === loadExtras) mgr.onLoad = prev;
      this.room();
      new RGBELoader().load(tx(`hall.hdr`), (t) => {
        if (this.disposed) return;
        t.mapping = THREE.EquirectangularReflectionMapping;
        const pm = new THREE.PMREMGenerator(r);
        this.scene.environment = pm.fromEquirectangular(t).texture;
        this.scene.environmentIntensity = 0.45;
        t.dispose();
        pm.dispose();
      });
    };
    mgr.onLoad = loadExtras;
    this.unhook = () => {
      if (mgr.onLoad === loadExtras) mgr.onLoad = prev;
    };
    // cached files may never raise onLoad again: start anyway after a while
    setTimeout(loadExtras, 6000);
    this.makeCue();
    this.scene.add(this.cue, this.aimGroup);
    const ring = new THREE.RingGeometry(R * 0.92, R, 48);
    ring.rotateX(-Math.PI / 2);
    this.ghost = new THREE.Mesh(ring, this.ringMat);
    this.ghost.renderOrder = 5;
    this.aimGroup.add(this.ghost);
  }

  private lights() {
    const s = this.scene;
    const lite = this.lite;
    s.add(new THREE.HemisphereLight(0xffe7c4, 0x1a120c, lite ? 0.3 : 0.22));
    if (lite) {
      // the panel's light from straight above, without the area light's per-pixel cost
      // off vertical, on the other side from the shadow light: straight overhead its glare off the lacquer washes the rails out
      const top = new THREE.DirectionalLight(0xfff0d8, 1.7);
      top.position.set(-1.1, 1.6, -0.8);
      top.target.position.set(0, 0, 0);
      s.add(top, top.target);
    } else {
      RectAreaLightUniformsLib.init();
      // the lamp: one long soft panel of light over the whole bed, so the cloth is lit evenly with no bands
      const panel = new THREE.RectAreaLight(0xfff0d8, 6, 2.1, 0.55);
      panel.position.set(0, 0.98, 0);
      panel.lookAt(0, 0, 0);
      s.add(panel);
    }
    // shadows straight down from the lamp, framed to the table
    const sun = new THREE.DirectionalLight(0xfff3e0, 0.9);
    sun.position.set(0.55, 2, 0.4); // a little off vertical: overhead, its glare on the lacquer would wash the rails out in the top view
    sun.target.position.set(0, 0, 0);
    sun.castShadow = true;
    const sh = sun.shadow;
    sh.mapSize.set(this.phone ? 1024 : 2048, this.phone ? 1024 : 2048);
    sh.camera.left = -1.55;
    sh.camera.right = 1.55;
    sh.camera.top = 0.95;
    sh.camera.bottom = -0.95;
    sh.camera.near = 0.5;
    sh.camera.far = 3.2;
    sh.bias = -0.0003;
    sh.normalBias = 0.002;
    sh.radius = 3;
    s.add(sun, sun.target);
    if (lite) return;
    // the room: warm, low fills so the walls and furniture read but stay dim
    const fill = new THREE.PointLight(0xffc98a, 2.2, 9, 1.4);
    fill.position.set(-2.4, 2.2, 1.8);
    s.add(fill);
    const fill2 = new THREE.PointLight(0xffc98a, 1.6, 9, 1.4);
    fill2.position.set(2.6, 2.2, -1.9);
    s.add(fill2);
  }

  /** The cloth's colour as a texture: even tournament cloth with a soft pool of lamp light and a faint nap. */
  private clothTexture(hex: number): THREE.CanvasTexture {
    const w = 1024;
    const h = 512;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!;
    const base = new THREE.Color(hex);
    g.fillStyle = `#${base.getHexString()}`;
    g.fillRect(0, 0, w, h);
    const lit = base.clone().lerp(new THREE.Color(0xffffff), 0.04);
    const dim = base.clone().multiplyScalar(0.72);
    const rg = g.createRadialGradient(w / 2, h / 2, h * 0.15, w / 2, h / 2, w * 0.62);
    rg.addColorStop(0, `#${lit.getHexString()}`);
    rg.addColorStop(0.55, `#${base.getHexString()}`);
    rg.addColorStop(1, `#${dim.getHexString()}`);
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);
    // fine wool speckle
    const img = g.getImageData(0, 0, w, h);
    const d = img.data;
    let seed = 7;
    for (let i = 0; i < d.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const n = ((seed / 2147483647) - 0.5) * 10;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }

  /** the table model's wood/trim material and its three base colours, one per skin (loaded when first worn) */
  private bodyModel: THREE.MeshPhysicalMaterial | null = null;
  /** the model's rails and apron (Poly Haven veneer per skin, tiled in metres) and its corner caps and trim (metal per skin) */
  private woodModel: THREE.MeshPhysicalMaterial | null = null;
  private trimModel: THREE.MeshPhysicalMaterial | null = null;
  /** the soft shadow the table throws on the page in the top view (the room is hidden there) */
  private dropShadow: THREE.Mesh | null = null;
  /** the drawn rails: grain along the long rails, and turned for the short ones */
  private railTops: THREE.MeshPhysicalMaterial[] = [];
  private veneers = new Map<string, { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }>();
  private skinMaps = new Map<TableSkin, THREE.Texture>();
  /** cushion nose to the outside of the frame, for fitting the top view */
  private frameW = RAIL_W;

  private veneer(name: string, turned = false) {
    const key = name + (turned ? "|t" : "");
    let v = this.veneers.get(key);
    if (!v) {
      // UVs are metres along each rail: one tile covers 0.6 m of rail; `turned` runs the grain across (the short rails)
      const r = 1 / 0.6;
      const t = (url: string, srgb: boolean) => {
        const x = tex(url, srgb, r);
        if (turned) x.rotation = Math.PI / 2;
        return x;
      };
      v = { map: t(tx(`${name}_base.webp`), true), normalMap: t(tx(`${name}_normal.webp`), false), roughnessMap: t(tx(`${name}_rough.webp`), false) };
      this.veneers.set(key, v);
    }
    return v;
  }

  private static MODEL_LOOK: Record<TableSkin, { wood: string; tint: number; rough: number; trim: number; trimRough: number }> = {
    walnut: { wood: "rail_walnut", tint: 0xffffff, rough: 0.5, trim: 0x9a6c26, trimRough: 0.68 },
    tournament: { wood: "rail_ebony", tint: 0xb0b0b0, rough: 0.5, trim: 0x8d959e, trimRough: 0.6 },
    navy: { wood: "rail_navy", tint: 0xffffff, rough: 0.45, trim: 0xa67a2c, trimRough: 0.68 },
  };

  private skinMap(k: TableSkin): THREE.Texture {
    let t = this.skinMaps.get(k);
    if (!t) {
      t = new THREE.TextureLoader().load(tx(`table_${k}.webp`));
      t.flipY = false;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      this.skinMaps.set(k, t);
    }
    return t;
  }

  /**
   * The table: a bought low-poly model (public/pool/table.glb, prepared by tools/pool/model/prep.py: balls, rack and
   * cues taken out, scaled so its cushion noses sit on the engine's ±HALF_L × ±HALF_W, the engine's jaws and pockets
   * measured off it). Bed, cushions and the cloth-covered lips wear our cloth; the rest one textured material
   * whose base colour is swapped per skin. Falls back to the drawn table if the model can't load.
   */
  private modelTable(cloth: ClothColor) {
    const s = this.scene;
    const clothMap = this.clothTexture(CLOTH[cloth]);
    const outerX = HALF_L + CUSH_D;
    const outerY = HALF_W + CUSH_D;
    clothMap.repeat.set(1 / (2 * outerX), 1 / (2 * outerY));
    clothMap.offset.set(0.5, 0.5);
    this.clothMap = clothMap;
    this.clothMat = new THREE.MeshPhysicalMaterial({
      map: clothMap,
      roughness: 1,
      // Poly Haven velour: a fine nap under the cloth's own colour (UVs are metres: one tile every 25 cm)
      normalMap: tex(tx(`felt_normal.webp`), false, 4),
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: tex(tx(`felt_rough.webp`), false, 4),
      sheen: 0.35,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color(CLOTH[cloth]).lerp(new THREE.Color(0xffffff), 0.15),
      envMapIntensity: 0.25,
    });
    this.cushMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(CLOTH[cloth]).multiplyScalar(0.85),
      roughness: 1,
      // the same velour as the bed: its nap as a light/dark pattern under the cloth colour
      map: tex(tx(`felt_base.webp`), true, 4),
      normalMap: this.clothMat.normalMap,
      roughnessMap: this.clothMat.roughnessMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      sheen: 0.4,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color(CLOTH[cloth]).lerp(new THREE.Color(0xffffff), 0.2),
      envMapIntensity: 0.25,
    });
    const spot = new THREE.Mesh(new THREE.CircleGeometry(0.006, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }));
    spot.position.set(FOOT_X, 0.0005, 0);
    s.add(spot);
    const flatTex = (name: string) => {
      const t = new THREE.TextureLoader().load(tx(name));
      t.flipY = false;
      t.anisotropy = 8;
      return t;
    };
    const orm = flatTex("table_orm.webp");
    const body = new THREE.MeshPhysicalMaterial({
      map: this.skinMap(this.skin),
      normalMap: flatTex("table_normal.webp"),
      roughnessMap: orm,
      metalnessMap: orm,
      aoMap: orm,
      aoMapIntensity: 0.8,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
      envMapIntensity: 0.5,
    });
    this.bodyModel = body;
    // lacquered veneer: the scan's grain, a deep clear coat on top
    const wood = new THREE.MeshPhysicalMaterial({ clearcoat: 0.3, clearcoatRoughness: 0.35, envMapIntensity: 0.35, normalScale: new THREE.Vector2(0.5, 0.5) });
    this.woodModel = wood;
    const trim = new THREE.MeshPhysicalMaterial({ metalness: 1, roughness: 0.5, envMapIntensity: 0.55 });
    this.trimModel = trim;
    const ld = new GLTFLoader();
    ld.setMeshoptDecoder(MeshoptDecoder);
    ld.load(
      `${A}table.glb`,
      (g) => {
        if (this.disposed) return;
        // the bought model is only the cabinet and legs under the table: everything you play on is drawn by preciseTop()
        const drop: THREE.Object3D[] = [];
        g.scene.traverse((o) => {
          const m = o as THREE.Mesh;
          if (!m.isMesh) return;
          if (m.name.startsWith("wood")) m.material = wood;
          else if (m.name.startsWith("trim")) m.material = trim;
          else if (m.name.startsWith("body")) m.material = body;
          else {
            drop.push(m);
            return;
          }
          m.castShadow = true;
          m.receiveShadow = true;
        });
        for (const m of drop) m.removeFromParent();
        s.add(g.scene);
      },
      undefined,
      () => {},
    );
    this.preciseTop();
    this.frameW = TOP_RAIL;
    this.setSkin(this.skin);
  }

  /**
   * The playing table, drawn to the engine's own numbers so it is exactly symmetric and every cushion sits where the ball
   * bounces: the bed with the pocket holes, six cushions (nose lines and jaws from engine.ts), rounded rails with mitred
   * veneer, a metal rim round each pocket, black pocket liners and pearl diamonds. Bevels bulge out by their size, so every
   * bevelled outline is drawn that much smaller first and the finished edge lands exactly on the line.
   */
  private preciseTop() {
    const s = this.scene;
    const CD = TOP_CUSH; // cushion depth, nose to rail
    const ix = HALF_L + CD;
    const iy = HALF_W + CD;
    const rx = HALF_L + TOP_RAIL;
    const ry = HALF_W + TOP_RAIL;
    const holeR = (p: (typeof TABLE.pockets)[number]) => (p.side ? 0.075 : 0.078);
    const holes = TABLE.pockets.map((p) => circle(p.x, p.y, holeR(p), 72));
    const offset = (polys: Poly[], d: number): Poly[] => {
      const co = new ClipperLib.ClipperOffset(2, 0.25 * S);
      co.AddPaths(polys, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
      const out = new ClipperLib.Paths();
      co.Execute(out, d * S);
      return out;
    };
    const slab = (polys: Poly[], top: number, depth: number, bevel: number, curve = 64) => {
      const g = new THREE.ExtrudeGeometry(shapes(bevel ? offset(polys, -bevel) : polys), {
        depth: Math.max(0.001, depth - 2 * bevel),
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 5,
        curveSegments: curve,
      });
      g.rotateX(Math.PI / 2);
      g.translate(0, top - bevel, 0);
      g.computeVertexNormals();
      return g;
    };

    // the bed, holes the size of the drop
    const bed = clip([toP([[-ix, -iy], [ix, -iy], [ix, iy], [-ix, iy]])], TABLE.pockets.map((p) => circle(p.x, p.y, holeR(p) - 0.006, 72)), ClipperLib.ClipType.ctDifference);
    const bedMesh = new THREE.Mesh(flat(new THREE.ShapeGeometry(shapes(bed), 24), 0), this.clothMat);
    bedMesh.receiveShadow = true;
    s.add(bedMesh);

    // cushions: nose line + both jaws, out to the rail; the part inside a pocket's hole is cut away
    const quads: [number, number][] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const cush: Poly[] = [];
    const m = (pts: [number, number][], sx: number, sy: number): [number, number][] => pts.map(([x, y]) => [x * sx, y * sy]);
    for (const [sx, sy] of quads) {
      // a long cushion half: from the side pocket's jaw to the corner pocket's jaw
      const side = [...SIDE_JAW].reverse();
      const long: [number, number][] = [[side[0][0], iy], ...side, ...LONG_JAW, [LONG_JAW[LONG_JAW.length - 1][0], iy]];
      cush.push(toP(m(long, sx, sy)));
    }
    for (const sx of [1, -1]) {
      const end: [number, number][] = [[ix, -SHORT_JAW[2][1]], [SHORT_JAW[1][0], -SHORT_JAW[1][1]], [HALF_L, -SHORT_JAW[0][1]], ...SHORT_JAW, [ix, SHORT_JAW[2][1]]];
      cush.push(toP(m(end, sx, 1)));
    }
    const cushCut = clip(cush, holes, ClipperLib.ClipType.ctDifference);
    const cushMesh = new THREE.Mesh(slab(cushCut, TOP_NOSE, TOP_NOSE, 0.004, 24), this.cushMat);
    cushMesh.receiveShadow = true;
    s.add(cushMesh);

    // rails: rounded outside, cushion line and pocket holes inside; four mitred pieces so the grain runs along each rail
    const outer = roundRect(rx, ry, TOP_CORNER, 24);
    const inner = clip([toP([[-ix, -iy], [ix, -iy], [ix, iy], [-ix, iy]])], holes, ClipperLib.ClipType.ctUnion);
    const rail = clip([outer], inner, ClipperLib.ClipType.ctDifference);
    const K = 3;
    const wedges: [Poly, number][] = [
      [toP([[0, 0], [rx * K, ry * K], [-rx * K, ry * K]]), 0],
      [toP([[0, 0], [-rx * K, -ry * K], [rx * K, -ry * K]]), 0],
      [toP([[0, 0], [rx * K, -ry * K], [rx * K, ry * K]]), 1],
      [toP([[0, 0], [-rx * K, ry * K], [-rx * K, -ry * K]]), 1],
    ];
    const along = [new THREE.MeshPhysicalMaterial(), new THREE.MeshPhysicalMaterial()];
    this.railTops = along;
    for (const [w, k] of wedges) {
      const piece = clip(rail, [w], ClipperLib.ClipType.ctIntersection);
      const mesh = new THREE.Mesh(slab(piece, TOP_RAIL_H, TOP_RAIL_H + 0.07, 0.012, 48), along[k]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      s.add(mesh);
    }

    // pockets: a clean round hole in the wood, black all the way down (no rim: Shoaib, 17 Nov)
    for (const p of TABLE.pockets) {
      const r = holeR(p);
      // The hole only goes down: its wall starts at the cloth's cut edge, never above the bed.
      const hr = r - 0.006;
      const liner = new THREE.Mesh(new THREE.CylinderGeometry(hr, hr * 0.92, 0.11, 72, 1, true), new THREE.MeshBasicMaterial({ color: 0x030303, side: THREE.DoubleSide }));
      liner.position.set(p.x, -0.055, p.y);
      s.add(liner);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(hr, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x020202 }));
      floor.position.set(p.x, -0.11, p.y);
      s.add(floor);
    }

    // depth: the cushions and pockets darken the cloth next to them (a soft contact shadow painted once into a texture laid on
    // the bed), and in the top view the whole table throws a soft shadow on the page behind it
    {
      const PX = 900; // texture pixels per metre
      const cw = Math.round(2 * ix * PX);
      const ch = Math.round(2 * iy * PX);
      const c = document.createElement("canvas");
      c.width = cw;
      c.height = ch;
      const g = c.getContext("2d")!;
      const X = (x: number) => (x + ix) * PX;
      const Y = (y: number) => (y + iy) * PX;
      // everything that isn't open cloth, as one path: the nose lines with their jaws, and every pocket hole
      const frame = new Path2D();
      frame.rect(-cw, -ch, cw * 3, ch * 3);
      const nose = new Path2D();
      const pts: [number, number][] = [];
      const add = (list: [number, number][], sx: number, sy: number, rev = false) => (rev ? [...list].reverse() : list).forEach(([x, y]) => pts.push([x * sx, y * sy]));
      // walk the playing area's edge round the table: long rail top, end, long rail bottom, end
      add(LONG_JAW, -1, 1, true);
      add(SIDE_JAW, -1, 1);
      add(SIDE_JAW, 1, 1, true);
      add(LONG_JAW, 1, 1);
      add(SHORT_JAW, 1, 1, true);
      add(SHORT_JAW, 1, -1);
      add(LONG_JAW, 1, -1, true);
      add(SIDE_JAW, 1, -1);
      add(SIDE_JAW, -1, -1, true);
      add(LONG_JAW, -1, -1);
      add(SHORT_JAW, -1, -1, true);
      add(SHORT_JAW, -1, 1);
      pts.forEach(([x, y], i) => (i ? nose.lineTo(X(x), Y(y)) : nose.moveTo(X(x), Y(y))));
      nose.closePath();
      g.save();
      g.shadowColor = "rgba(0,0,0,0.9)";
      g.shadowBlur = 0.05 * PX;
      g.fillStyle = "#000";
      // even-odd: the frame minus the open cloth, so only the cloth's border throws the shadow inwards
      const both = new Path2D();
      both.addPath(frame);
      both.addPath(nose);
      g.fill(both, "evenodd");
      g.restore();
      // pockets: the cloth darkens towards each hole
      for (const p of TABLE.pockets) {
        const r = holeR(p);
        const grad = g.createRadialGradient(X(p.x), Y(p.y), r * PX * 0.9, X(p.x), Y(p.y), (r + 0.07) * PX);
        grad.addColorStop(0, "rgba(0,0,0,0.8)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.fillRect(X(p.x) - (r + 0.08) * PX, Y(p.y) - (r + 0.08) * PX, (r + 0.08) * 2 * PX, (r + 0.08) * 2 * PX);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      const ao = new THREE.Mesh(new THREE.PlaneGeometry(2 * ix, 2 * iy).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
      // canvas row 0 is engine y = −iy; with the default flipY it lands on the plane's top edge (world −z), which matches
      ao.position.y = 0.0006;
      ao.renderOrder = 1;
      s.add(ao);

      // drop shadow under the whole table for the top view
      const pad = 0.16;
      const sw = Math.round(2 * (rx + pad) * 300);
      const sh = Math.round(2 * (ry + pad) * 300);
      const d = document.createElement("canvas");
      d.width = sw;
      d.height = sh;
      const h = d.getContext("2d")!;
      h.shadowColor = "rgba(0,0,0,0.95)";
      h.shadowBlur = 0.09 * 300;
      h.shadowOffsetY = 0.035 * 300;
      h.fillStyle = "#000";
      h.beginPath();
      h.roundRect(pad * 300, pad * 300, 2 * rx * 300, 2 * ry * 300, TOP_CORNER * 300);
      h.fill();
      const dt = new THREE.CanvasTexture(d);
      dt.colorSpace = THREE.SRGBColorSpace;
      const drop = new THREE.Mesh(new THREE.PlaneGeometry(2 * (rx + pad), 2 * (ry + pad)).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: dt, transparent: true, depthWrite: false }));
      drop.position.y = -0.09;
      drop.visible = false;
      this.dropShadow = drop;
      s.add(drop);
    }

    // mother-of-pearl diamonds in the middle of each rail
    const pearl = new THREE.MeshPhysicalMaterial({ color: 0xf4efe6, roughness: 0.25, iridescence: 1, iridescenceIOR: 1.6, clearcoat: 1 });
    this.sightMat = pearl;
    const dia = new THREE.Shape([new THREE.Vector2(0, 0.013), new THREE.Vector2(0.007, 0), new THREE.Vector2(0, -0.013), new THREE.Vector2(-0.007, 0)]);
    const geo = flat(new THREE.ShapeGeometry(dia), TOP_RAIL_H + 0.0006);
    const mid = (TOP_RAIL + CD) / 2;
    const put = (x: number, z: number, rot: number) => {
      const d = new THREE.Mesh(geo, pearl);
      d.position.set(x, 0, z);
      d.rotation.y = rot;
      s.add(d);
    };
    for (const k of [1, 2, 3, 5, 6, 7]) for (const sz of [-1, 1]) put(-HALF_L + (k * HALF_L * 2) / 8, sz * (HALF_W + mid), Math.PI / 2);
    for (const k of [1, 2, 3]) for (const sx of [-1, 1]) put(sx * (HALF_L + mid), -HALF_W + (k * HALF_W * 2) / 4, 0);
  }

  private table(cloth: ClothColor) {
    const s = this.scene;
    const pockets = TABLE.pockets;
    const tieHoles = pockets.map((p) => circle(p.x, p.y, p.r + (p.side ? 0.004 : 0.006)));

    // the bed: the playing area plus under the cushions, with the pocket holes cut out
    const outerX = HALF_L + CUSH_D;
    const outerY = HALF_W + CUSH_D;
    const bed = clip([toP([[-outerX, -outerY], [outerX, -outerY], [outerX, outerY], [-outerX, outerY]])], tieHoles, ClipperLib.ClipType.ctDifference);
    const clothMap = this.clothTexture(CLOTH[cloth]);
    clothMap.repeat.set(1 / (2 * outerX), 1 / (2 * outerY));
    clothMap.offset.set(0.5, 0.5);
    this.clothMap = clothMap;
    const clothMat = new THREE.MeshPhysicalMaterial({
      map: clothMap,
      roughness: 1,
      normalMap: tex(tx(`cloth_normal.webp`), false, 22),
      normalScale: new THREE.Vector2(0.3, 0.3),
      sheen: 0.35,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color(CLOTH[cloth]).lerp(new THREE.Color(0xffffff), 0.15),
      envMapIntensity: 0.25,
    });
    this.clothMat = clothMat;
    const bedGeo = flat(new THREE.ShapeGeometry(shapes(bed), 6), 0);
    // shape geometry UVs are world metres: scale for the cloth repeat
    const bedMesh = new THREE.Mesh(bedGeo, clothMat);
    // the cushions wear the same cloth, a shade darker where the light falls off
    this.cushMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(CLOTH[cloth]).multiplyScalar(0.85),
      roughness: 1,
      normalMap: clothMat.normalMap,
      normalScale: new THREE.Vector2(0.3, 0.3),
      sheen: 0.4,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color(CLOTH[cloth]).lerp(new THREE.Color(0xffffff), 0.2),
      envMapIntensity: 0.25,
    });
    bedMesh.receiveShadow = true;
    s.add(bedMesh);

    // head string and foot spot, faint
    const spotMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
    const spot = new THREE.Mesh(new THREE.CircleGeometry(0.006, 16).rotateX(-Math.PI / 2), spotMat);
    spot.position.set(FOOT_X, 0.0005, 0);
    s.add(spot);

    // cushions: the profile swept along each cushion nose, ends cut along the jaws
    const cushions = TABLE.segs.filter((sg) => Math.abs(sg.ax) <= HALF_L + 1e-6 && Math.abs(sg.bx) <= HALF_L + 1e-6 && Math.abs(sg.ay) <= HALF_W + 1e-6 && Math.abs(sg.by) <= HALF_W + 1e-6 && (Math.abs(Math.abs(sg.ay) - HALF_W) < 1e-6 && Math.abs(Math.abs(sg.by) - HALF_W) < 1e-6 || Math.abs(Math.abs(sg.ax) - HALF_L) < 1e-6 && Math.abs(Math.abs(sg.bx) - HALF_L) < 1e-6));
    const jaws = TABLE.segs.filter((sg) => !cushions.includes(sg));
    const profile: [number, number][] = [
      [0, 0.004],
      [0.002, NOSE_H - 0.004],
      [0.006, NOSE_H],
      [0.02, NOSE_H + 0.004],
      [CUSH_D, RAIL_H],
    ];
    const cushGeo: THREE.BufferGeometry[] = [];
    for (const c of cushions) {
      const ox = -c.nx;
      const oy = -c.ny;
      const endDir = (px: number, py: number) => {
        const j = jaws.find((jw) => Math.abs(jw.ax - px) < 1e-6 && Math.abs(jw.ay - py) < 1e-6);
        if (!j) return { x: ox, y: oy };
        const jx = j.bx - j.ax;
        const jy = j.by - j.ay;
        const l = Math.hypot(jx, jy);
        return { x: jx / l, y: jy / l };
      };
      const ea = endDir(c.ax, c.ay);
      const eb = endDir(c.bx, c.by);
      const pos: number[] = [];
      const idx: number[] = [];
      const uv: number[] = [];
      const len = Math.hypot(c.bx - c.ax, c.by - c.ay);
      for (let k = 0; k < profile.length; k++) {
        const [d, h] = profile[k];
        // the end point at outward distance d along each jaw
        const ka = d / Math.max(0.3, ea.x * ox + ea.y * oy);
        const kb = d / Math.max(0.3, eb.x * ox + eb.y * oy);
        pos.push(c.ax + ea.x * ka, h, c.ay + ea.y * ka);
        pos.push(c.bx + eb.x * kb, h, c.by + eb.y * kb);
        uv.push(0, d * 20, len * 20, d * 20);
      }
      for (let k = 0; k + 1 < profile.length; k++) {
        const a = k * 2;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
      // end caps
      const capA = [0, 2, 4, 6, 8];
      const capB = [1, 3, 5, 7, 9];
      const base = pos.length / 3;
      // add floor points under the back edge for the caps
      pos.push(c.ax + ea.x * (CUSH_D / 0.7), 0, c.ay + ea.y * (CUSH_D / 0.7));
      pos.push(c.bx + eb.x * (CUSH_D / 0.7), 0, c.by + eb.y * (CUSH_D / 0.7));
      uv.push(0, 0, 0, 0);
      for (let k = 0; k + 1 < capA.length; k++) idx.push(base, capA[k + 1], capA[k]);
      for (let k = 0; k + 1 < capB.length; k++) idx.push(base + 1, capB[k], capB[k + 1]);
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      cushGeo.push(g);
    }
    for (const g of cushGeo) {
      const m = new THREE.Mesh(g, this.cushMat);
      m.castShadow = false;
      m.receiveShadow = true;
      s.add(m);
    }

    // the rail top: from behind the cushions to the outside edge, pockets cut out, bevelled walnut
    const rx = HALF_L + RAIL_W;
    const ry = HALF_W + RAIL_W;
    const inner = toP([[-(HALF_L + CUSH_D - 0.002), -(HALF_W + CUSH_D - 0.002)], [HALF_L + CUSH_D - 0.002, -(HALF_W + CUSH_D - 0.002)], [HALF_L + CUSH_D - 0.002, HALF_W + CUSH_D - 0.002], [-(HALF_L + CUSH_D - 0.002), HALF_W + CUSH_D - 0.002]]);
    // the rail's bevel bulges 0.012 into every hole it is cut with, so the pockets are cut that much wider: the wood then
    // stops right at the pocket's edge instead of showing as a lit crescent inside the rim
    const pocketCuts = pockets.map((p) => circle(p.x, p.y, p.r + 0.006 + 0.012));
    const cut = clip([inner], pocketCuts, ClipperLib.ClipType.ctUnion);
    const railPoly = clip([roundRect(rx, ry, 0.07)], cut, ClipperLib.ClipType.ctDifference);
    // the rail top as the eye sees it (the hole at the pocket's real edge), for the rims and inlays set into it
    const railTop = clip([roundRect(rx, ry, 0.07)], clip([inner], pockets.map((p) => circle(p.x, p.y, p.r + 0.006)), ClipperLib.ClipType.ctUnion), ClipperLib.ClipType.ctDifference);
    // four rails with mitred corners, each with the grain running along it (the veneer's grain runs up the picture)
    const railWood = (along: "x" | "y") => {
      const m = pbr("rose", 1, { roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.18, color: 0xb07a5e, envMapIntensity: 0.45 });
      // polished veneer under a deep lacquer: no bumps (the scan's normals also read grey when the grain runs up the screen)
      m.normalMap = null;
      m.roughnessMap = null;
      for (const t of [m.map] as THREE.Texture[]) {
        t.center.set(0.5, 0.5);
        t.rotation = along === "x" ? Math.PI / 2 : 0;
        t.repeat.set(3, 3);
      }
      return m;
    };
    const woodX = railWood("x");
    const woodY = railWood("y");
    this.railMats = [woodX, woodY];
    this.railMap = woodX.map;
    this.railMapY = woodY.map;
    const K = 3;
    const wedges: [Poly, THREE.Material][] = [
      [toP([[0, 0], [rx * K, ry * K], [-rx * K, ry * K]]), woodX],
      [toP([[0, 0], [-rx * K, -ry * K], [rx * K, -ry * K]]), woodX],
      [toP([[0, 0], [rx * K, -ry * K], [rx * K, ry * K]]), woodY],
      [toP([[0, 0], [-rx * K, ry * K], [-rx * K, -ry * K]]), woodY],
    ];
    for (const [w, mat] of wedges) {
      const piece = clip(railPoly, [w], ClipperLib.ClipType.ctIntersection);
      const geo = new THREE.ExtrudeGeometry(shapes(piece), { depth: 0.07, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 4, curveSegments: 24 });
      geo.rotateX(Math.PI / 2);
      geo.translate(0, RAIL_H - 0.012, 0);
      const rail = new THREE.Mesh(geo, mat);
      rail.castShadow = true;
      rail.receiveShadow = true;
      s.add(rail);
    }

    // pockets: a leather drop lining the hole in the rail, dark down the throat
    // the pocket's walls read as one dark hole inside the metal rim: near-black and matt, so no lit leather shows round the throat
    const leather = new THREE.MeshBasicMaterial({ color: 0x050403, side: THREE.DoubleSide });
    const dark = new THREE.MeshBasicMaterial({ color: 0x030202 });
    for (const p of pockets) {
      const rr = p.r + 0.0055;
      // only the part beyond the pocket's mouth shows: the rest would poke up through the cushions
      const cut = new THREE.Plane(new THREE.Vector3(p.dx, 0, p.dy), -(p.dx * p.mx + p.dy * p.my) - (p.side ? 0.045 : 0.038));
      const lm = leather.clone();
      lm.clippingPlanes = [cut];
      const liner = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr * 0.93, RAIL_H + 0.03, 40, 1, true), lm);
      liner.position.set(p.x, (RAIL_H - 0.03) / 2, p.y);
      s.add(liner);
      const throat = new THREE.Mesh(new THREE.CircleGeometry(rr * 1.02, 32).rotateX(-Math.PI / 2), dark);
      throat.position.set(p.x, -0.028, p.y);
      s.add(throat);
      // a rolled leather edge where the liner meets the rail top
      const lip = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.0045, 8, 40), lm);
      lip.rotation.x = Math.PI / 2;
      lip.position.set(p.x, RAIL_H, p.y);
      s.add(lip);
      this.lips.push(lip);
    }

    // diamonds (sights): mother of pearl inlays on the rail top
    const pearl = new THREE.MeshPhysicalMaterial({ color: 0xf4efe6, roughness: 0.25, iridescence: 1, iridescenceIOR: 1.6, clearcoat: 1 });
    this.sightMat = pearl;
    const dia = new THREE.Shape([new THREE.Vector2(0, 0.011), new THREE.Vector2(0.006, 0), new THREE.Vector2(0, -0.011), new THREE.Vector2(-0.006, 0)]);
    const diaGeo = flat(new THREE.ExtrudeGeometry(dia, { depth: 0.001, bevelEnabled: false }), RAIL_H + 0.0012);
    const mid = HALF_W + CUSH_D + (RAIL_W - CUSH_D) * 0.55;
    const midX = HALF_L + CUSH_D + (RAIL_W - CUSH_D) * 0.55;
    const put = (x: number, z: number, rot: number) => {
      const m = new THREE.Mesh(diaGeo, pearl);
      m.position.set(x, 0, z);
      m.rotation.y = rot;
      s.add(m);
    };
    for (const k of [1, 2, 3, 5, 6, 7]) for (const sz of [-1, 1]) put(-HALF_L + (k * HALF_L * 2) / 8, sz * mid, Math.PI / 2);
    for (const k of [1, 2, 3]) for (const sx of [-1, 1]) put(sx * midX, -HALF_W + (k * HALF_W * 2) / 4, 0);

    // apron and body
    const body = pbr("dark", 1, { roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.1, color: 0x9a6a4a });
    for (const t of [body.map, body.normalMap, body.roughnessMap] as THREE.Texture[]) t.repeat.set(2, 2);
    this.bodyMat = body;
    this.bodyMap = body.map;
    const apronGeo = new THREE.BoxGeometry(rx * 2 - 0.02, APRON, ry * 2 - 0.02);
    const apron = new THREE.Mesh(apronGeo, body);
    apron.position.y = RAIL_H - 0.07 - APRON / 2 - 0.012;
    apron.castShadow = true;
    apron.receiveShadow = true;
    s.add(apron);
    // a moulding strip between rail and apron, following the rail's rounded corners
    const mouldGeo = new THREE.ExtrudeGeometry(shapes([roundRect(rx + 0.006, ry + 0.006, 0.076)]), { depth: 0.022, bevelEnabled: false, curveSegments: 12 });
    const mould = new THREE.Mesh(flat(mouldGeo, RAIL_H - 0.07 - 0.009), pbr("ebony", 1, { roughness: 0.4, clearcoat: 0.8 }));
    s.add(mould);
    // a fine brass inlay line round the rail top, stopping short of the pockets
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xd9b56a, metalness: 1, roughness: 0.28, clearcoat: 0.6 });
    const band = clip([roundRect(rx - 0.026, ry - 0.026, 0.046)], [roundRect(rx - 0.0305, ry - 0.0305, 0.0415)], ClipperLib.ClipType.ctDifference);
    const inlay = clip(band, pockets.map((p) => circle(p.x, p.y, p.r + 0.03)), ClipperLib.ClipType.ctDifference);
    const inlayGeo = flat(new THREE.ExtrudeGeometry(shapes(inlay), { depth: 0.0008, bevelEnabled: false, curveSegments: 12 }), RAIL_H + 0.0009);
    this.inlays.push(new THREE.Mesh(inlayGeo, brass));
    // a second, inner line (the navy table has two)
    const band2 = clip([roundRect(rx - 0.04, ry - 0.04, 0.034)], [roundRect(rx - 0.0435, ry - 0.0435, 0.0305)], ClipperLib.ClipType.ctDifference);
    const inlay2 = clip(band2, pockets.map((p) => circle(p.x, p.y, p.r + 0.03)), ClipperLib.ClipType.ctDifference);
    this.inlays.push(new THREE.Mesh(flat(new THREE.ExtrudeGeometry(shapes(inlay2), { depth: 0.0008, bevelEnabled: false, curveSegments: 12 }), RAIL_H + 0.0009), brass));
    for (const m of this.inlays) s.add(m);
    this.inlayMat = brass;
    // a metal rim round every pocket, the same width all round, set into the rail top (brass, chrome or gold by skin)
    const top = [roundRect(rx - 0.013, ry - 0.013, 0.058)];
    const capMat = new THREE.MeshPhysicalMaterial({ color: 0xd9a54c, metalness: 1, roughness: 0.3, clearcoat: 0.5 });
    for (const p of pockets) {
      const rim = clip([circle(p.x, p.y, p.r + 0.006 + 0.026)], [circle(p.x, p.y, p.r + 0.006)], ClipperLib.ClipType.ctDifference);
      const area = clip(clip(rim, railTop, ClipperLib.ClipType.ctIntersection), top, ClipperLib.ClipType.ctIntersection);
      if (!area.length) continue;
      const geo = new THREE.ExtrudeGeometry(shapes(area), { depth: 0.002, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 32 });
      const m = new THREE.Mesh(flat(geo, RAIL_H + 0.0012), capMat);
      m.receiveShadow = true;
      this.caps.push(m);
      s.add(m);
    }
    // under the bed: nothing but black, so a pocket never shows the page or the floor through its throat
    const pit = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2, ry * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x020202 }));
    pit.position.y = -0.045;
    s.add(pit);
    this.capMat = capMat;
    this.setSkin(this.skin);
    // legs: heavy turned legs at the corners and the middle
    const legPts: THREE.Vector2[] = [];
    const prof: [number, number][] = [[0.0, 0], [0.11, 0], [0.11, 0.05], [0.08, 0.08], [0.075, 0.2], [0.095, 0.26], [0.06, 0.34], [0.065, 0.46], [0.09, 0.5], [0.09, 0.52], [0, 0.52]];
    for (const [rr, y] of prof) legPts.push(new THREE.Vector2(rr, y));
    const legGeo = new THREE.LatheGeometry(legPts, 32);
    const legTop = RAIL_H - 0.07 - APRON - 0.012;
    const legH = legTop - FLOOR;
    for (const lx of [-1, 0, 1]) {
      for (const lz of [-1, 1]) {
        const m = new THREE.Mesh(legGeo, body);
        m.scale.set(1, legH / 0.52, 1);
        m.position.set(lx * (rx - 0.16), FLOOR, lz * (ry - 0.14));
        m.castShadow = true;
        s.add(m);
      }
    }
  }

  private lampGroup = new THREE.Group();
  private lamp() {
    const s = this.scene;
    const g = this.lampGroup;
    const wood = pbr("ebony", 1, { roughness: 0.45, clearcoat: 0.8 });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.09), wood);
    bar.position.y = 1.22;
    g.add(bar);
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xc89b4a, metalness: 1, roughness: 0.3 });
    const shadeOut = new THREE.MeshPhysicalMaterial({ color: 0x0e4a2c, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1, side: THREE.FrontSide });
    const shadeIn = new THREE.MeshStandardMaterial({ color: 0xfff6e2, emissive: 0xfff2d6, emissiveIntensity: 1.6, side: THREE.BackSide });
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      prof.push(new THREE.Vector2(0.03 + 0.21 * Math.pow(t, 1.4), 0.16 * (1 - t)));
    }
    const shadeGeo = new THREE.LatheGeometry(prof, 48);
    for (const x of [-0.78, 0, 0.78]) {
      const sh = new THREE.Group();
      sh.add(new THREE.Mesh(shadeGeo, shadeOut));
      sh.add(new THREE.Mesh(shadeGeo, shadeIn));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.006, 8, 48), brass);
      rim.rotation.x = Math.PI / 2;
      sh.add(rim);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 20), brass);
      cap.position.y = 0.17;
      sh.add(cap);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d8, emissiveIntensity: 3 }));
      bulb.position.y = 0.05;
      sh.add(bulb);
      sh.position.set(x, 1.0, 0);
      g.add(sh);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.08, 8), brass);
      rod.position.set(x, 1.19, 0);
      g.add(rod);
    }
    for (const x of [-0.7, 0.7]) {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.6, 6), brass);
      chain.position.set(x, 2.05, 0);
      g.add(chain);
    }
    s.add(g);
  }

  private room() {
    const s = this.roomGroup;
    const floor = pbr("floor", 1, { roughness: 0.85, clearcoat: 0, envMapIntensity: 0.2 });
    floor.roughnessMap = null;
    for (const t of [floor.map, floor.normalMap]) t?.repeat.set(5, 5);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 12).rotateX(-Math.PI / 2), floor);
    fl.position.y = FLOOR;
    fl.receiveShadow = true;
    s.add(fl);
    // a rug under the table
    const rugMat = pbr("rug", 1, { roughness: 1, color: 0x8a5a52, sheen: 0.5, sheenRoughness: 0.8, sheenColor: new THREE.Color(0x7a2a30), envMapIntensity: 0.2 });
    for (const t of [rugMat.map, rugMat.normalMap, rugMat.roughnessMap] as THREE.Texture[]) t.repeat.set(4, 3);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.0).rotateX(-Math.PI / 2), rugMat);
    rug.position.y = FLOOR + 0.004;
    rug.receiveShadow = true;
    s.add(rug);
    const wall = pbr("wall", 1, { roughness: 0.9, color: 0x6b5a4a });
    for (const t of [wall.map, wall.normalMap, wall.roughnessMap]) t!.repeat.set(3, 1.2);
    const walls: [number, number, number, number][] = [
      [0, -3.2, 0, 9],
      [0, 3.2, Math.PI, 9],
      [-4.4, 0, Math.PI / 2, 6.4],
      [4.4, 0, -Math.PI / 2, 6.4],
    ];
    for (const [x, z, ry, w] of walls) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.2), wall);
      m.position.set(x, FLOOR + 1.6, z);
      m.rotation.y = ry;
      m.receiveShadow = true;
      s.add(m);
      // wainscot panel along the bottom
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.9), pbr("walnut", 1, { roughness: 0.5, clearcoat: 0.6 }));
      panel.position.set(x, FLOOR + 0.45, z);
      panel.rotation.y = ry;
      panel.translateZ(0.005);
      s.add(panel);
    }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(9, 6.4).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 1 }));
    ceil.position.y = FLOOR + 3.2;
    s.add(ceil);

    // props (Poly Haven CC0), loaded after the table so the game is playable first
    const ld = new GLTFLoader();
    ld.setMeshoptDecoder(MeshoptDecoder);
    const place = (name: string, x: number, z: number, ry: number, sc = 1, y = FLOOR) => {
      if (this.lite) return; // budget phones: the room stays, its furniture doesn't
      ld.load(`${A}m_${name}.glb`, (gl) => {
        if (this.disposed) return;
        const o = gl.scene;
        o.position.set(x, y, z);
        o.rotation.y = ry;
        o.scale.setScalar(sc);
        o.traverse((n) => {
          const mesh = n as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = false;
            mesh.receiveShadow = true;
          }
        });
        s.add(o);
      });
    };
    place("sofa_01", 0, -2.85, 0);
    place("side_table_01", 1.15, -2.8, 0);
    place("mid_century_lounge_chair", -3.6, -2.2, Math.PI / 4);
    place("potted_plant_02", -4.05, -2.85, 0);
    place("potted_plant_02", 4.05, 2.85, 2);
    place("bar_chair_round_01", 3.6, -1.0, -Math.PI / 2);
    place("bar_chair_round_01", 3.6, 0.2, -Math.PI / 2);
    place("metal_stool_01", -3.5, 1.6, 0.4);
    place("dartboard", -1.6, 3.18, Math.PI, 1, FLOOR + 1.73);
    place("wall_clock", 1.8, 3.18, Math.PI, 1, FLOOR + 2.1);
    place("hanging_picture_frame_01", 4.38, -1.9, -Math.PI / 2, 1, FLOOR + 1.6);
    place("hanging_picture_frame_01", -4.38, -0.6, Math.PI / 2, 1, FLOOR + 1.6);
    place("caged_hanging_light", -3.3, -2.2, 0, 1, FLOOR + 3.2);
    place("caged_hanging_light", 3.3, 2.2, 0, 1, FLOOR + 3.2);
    // a cue rack on the wall: a few cues standing in a walnut rack
    const rackG = new THREE.Group();
    const rackWood = pbr("walnut", 1, { roughness: 0.5, clearcoat: 0.6 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.06), rackWood);
    board.position.set(0, 1.2, 0);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.12), rackWood);
    foot.position.set(0, 0.05, 0.03);
    rackG.add(board, foot);
    for (let i = 0; i < 5; i++) {
      const c = this.buildCue(i % 3);
      c.rotation.x = -Math.PI / 2 + 0.03;
      c.position.set(-0.32 + i * 0.16, 0.06, 0.06);
      rackG.add(c);
    }
    rackG.position.set(3.4, FLOOR, 3.15);
    rackG.rotation.y = Math.PI;
    s.add(rackG);
  }

  /** A cue built from turned pieces: tip, ferrule, maple shaft, brass joint, ebony forearm, leather wrap, butt. */
  buildCue(skin = 0): THREE.Group {
    const g = new THREE.Group();
    const L = 1.47;
    const parts: { from: number; to: number; r0: number; r1: number; mat: THREE.Material }[] = [];
    // wood grain runs along the cue (the textures' grain runs up the picture = along the cylinder)
    const along = (m: THREE.MeshPhysicalMaterial, len: number) => {
      for (const t of [m.map, m.normalMap, m.roughnessMap] as (THREE.Texture | null)[]) if (t) t.repeat.set(1, len);
      return m;
    };
    const maple = along(pbr("maple", 1, { roughness: 0.35, clearcoat: 0.9, clearcoatRoughness: 0.1 }), 2.4);
    const fore = along(
      skin === 1 ? pbr("cherry", 1, { roughness: 0.35, clearcoat: 1 }) : skin === 2 ? pbr("dark", 1, { roughness: 0.35, clearcoat: 1 }) : pbr("rose", 1, { roughness: 0.35, clearcoat: 1, color: 0xc89070 }),
      1.2,
    );
    const wrap = pbr("wrap", 1, { roughness: 0.75, color: skin === 1 ? 0x2b2b2b : 0x3a2618 });
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xd2a656, metalness: 1, roughness: 0.25 });
    const white = new THREE.MeshPhysicalMaterial({ color: 0xf5f1e6, roughness: 0.3, clearcoat: 1 });
    const tipM = new THREE.MeshStandardMaterial({ color: 0x3f6ea8, roughness: 0.95 });
    const black = new THREE.MeshPhysicalMaterial({ color: 0x0c0c0c, roughness: 0.5, clearcoat: 0.5 });
    const butt = along(pbr("dark", 1, { roughness: 0.35, clearcoat: 1, color: 0x8a5a3a }), 0.5);
    parts.push({ from: 0, to: 0.012, r0: 0.0062, r1: 0.0064, mat: tipM });
    parts.push({ from: 0.012, to: 0.032, r0: 0.0064, r1: 0.0065, mat: white });
    parts.push({ from: 0.032, to: 0.72, r0: 0.0065, r1: 0.0102, mat: maple });
    parts.push({ from: 0.72, to: 0.745, r0: 0.0105, r1: 0.0108, mat: brass });
    parts.push({ from: 0.745, to: 1.08, r0: 0.0108, r1: 0.0128, mat: fore });
    parts.push({ from: 1.08, to: 1.1, r0: 0.0129, r1: 0.0129, mat: brass });
    parts.push({ from: 1.1, to: 1.33, r0: 0.0132, r1: 0.0138, mat: wrap });
    parts.push({ from: 1.33, to: 1.345, r0: 0.0139, r1: 0.0139, mat: brass });
    parts.push({ from: 1.345, to: 1.455, r0: 0.0139, r1: 0.0145, mat: butt });
    parts.push({ from: 1.455, to: L, r0: 0.0145, r1: 0.0142, mat: black });
    for (const p of parts) {
      const geo = new THREE.CylinderGeometry(p.r1, p.r0, p.to - p.from, 28, 1, false);
      // along +z from the tip
      geo.rotateX(Math.PI / 2);
      geo.translate(0, 0, (p.from + p.to) / 2);
      const m = new THREE.Mesh(geo, p.mat);
      m.castShadow = true;
      g.add(m);
    }
    return g;
  }

  private makeCue() {
    const c = this.buildCue(0);
    this.cue.add(c);
    this.cue.visible = false;
  }

  /** Swap the table's finish: the rails, apron, metal caps, inlay lines, pocket rims and sights. */
  setSkin(k: TableSkin) {
    this.skin = k;
    if (this.bodyModel) {
      this.bodyModel.map = this.skinMap(k);
      this.bodyModel.needsUpdate = true;
    }
    if (this.woodModel && this.trimModel) {
      const look = PoolScene.MODEL_LOOK[k];
      Object.assign(this.woodModel, this.veneer(look.wood));
      this.woodModel.color.setHex(look.tint);
      this.woodModel.roughness = look.rough;
      this.woodModel.needsUpdate = true;
      this.railTops.forEach((m, i) => {
        const v = this.veneer(look.wood, i === 1);
        m.map = v.map;
        m.normalMap = v.normalMap;
        m.roughnessMap = v.roughnessMap;
        m.normalScale.set(0.4, 0.4);
        m.color.setHex(look.tint);
        m.roughness = look.rough;
        // French polish: a deep, near-mirror clear coat over the veneer
        m.clearcoat = 0.85;
        m.clearcoatRoughness = 0.12;
        m.envMapIntensity = 0.5;
        m.needsUpdate = true;
      });
      this.trimModel.color.setHex(look.trim);
      this.trimModel.roughness = look.trimRough;
    }
    if (!this.railMats.length) return;
    const [mx, my] = this.railMats;
    const look = {
      walnut: { rail: 0xb07a5e, map: true, rough: 0.42, coat: 0.6, coatR: 0.18, env: 0.45, body: 0x9a6a4a, bodyMap: true, cap: 0xd9a54c, caps: true, lines: 1, gold: false, sight: 0xf4efe6, irid: 1 },
      tournament: { rail: 0x0b0c0e, map: false, rough: 0.62, coat: 0.12, coatR: 0.45, env: 0.2, body: 0x101114, bodyMap: false, cap: 0xbfcad6, caps: true, lines: 0, gold: false, sight: 0xffffff, irid: 0 },
      navy: { rail: 0x05205e, map: false, rough: 0.6, coat: 0.15, coatR: 0.3, env: 0.2, body: 0x0f1a30, bodyMap: false, cap: 0xe2b464, caps: true, lines: 2, gold: false, sight: 0xe2b464, irid: 0 },
    }[k];
    for (const [m, map] of [[mx, this.railMap], [my, this.railMapY]] as const) {
      m.map = look.map ? map : null;
      m.color.setHex(look.rail);
      m.roughness = look.rough;
      m.clearcoat = look.coat;
      m.clearcoatRoughness = look.coatR;
      m.envMapIntensity = look.env;
      m.needsUpdate = true;
    }
    if (this.bodyMat) {
      this.bodyMat.map = look.bodyMap ? this.bodyMap : null;
      this.bodyMat.color.setHex(look.body);
      this.bodyMat.needsUpdate = true;
    }
    this.inlays.forEach((m, i) => (m.visible = i < look.lines));
    for (const c of this.caps) c.visible = look.caps;
    if (this.capMat) {
      this.capMat.color.setHex(look.cap);
      this.capMat.roughness = k === "tournament" ? 0.22 : 0.3;
      // chrome reads cool: less of the warm hall in it
      this.capMat.envMapIntensity = k === "tournament" ? 0.55 : 1;
    }
    for (const l of this.lips) {
      const ud = l.userData as { leather?: THREE.Material; gold?: THREE.Material };
      if (!ud.leather) {
        ud.leather = l.material as THREE.Material;
        // the same cut as the leather, so the rim never crosses the pocket's mouth
        const gm = this.goldLip.clone();
        gm.clippingPlanes = ud.leather.clippingPlanes;
        ud.gold = gm;
      }
      l.material = look.gold ? ud.gold! : ud.leather;
    }
    if (this.sightMat) {
      this.sightMat.color.setHex(look.sight);
      this.sightMat.iridescence = look.irid;
      this.sightMat.metalness = look.gold ? 1 : 0;
    }
  }

  setCloth(c: ClothColor) {
    const t = this.clothTexture(CLOTH[c]);
    t.repeat.copy(this.clothMap.repeat);
    t.offset.copy(this.clothMap.offset);
    this.clothMap.dispose();
    this.clothMap = t;
    this.clothMat.map = t;
    this.clothMat.sheenColor.set(CLOTH[c]).lerp(new THREE.Color(0xffffff), 0.15);
    this.clothMat.needsUpdate = true;
    this.cushMat.color.set(CLOTH[c]).multiplyScalar(0.85);
    this.cushMat.sheenColor.set(CLOTH[c]).lerp(new THREE.Color(0xffffff), 0.2);
  }

  /** Add or update the balls. Rotation: integrate each ball's spin over `dt` (seconds). */
  setBalls(balls: Ball[], dt = 0) {
    for (const b of balls) {
      let e = this.balls.get(b.id);
      if (!e) {
        const mat = new THREE.MeshPhysicalMaterial({ map: ballTexture(b.id), roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.2, specularIntensity: 0.6 });
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), mat);
        mesh.castShadow = true;
        const q = new THREE.Quaternion();
        // a random turn so numbers don't all face the same way
        q.setFromEuler(new THREE.Euler(((b.id * 37) % 10) * 0.6, ((b.id * 53) % 10) * 0.6, ((b.id * 71) % 10) * 0.6));
        e = { mesh, q, sink: 0 };
        this.balls.set(b.id, e);
        this.scene.add(mesh);
      }
      if (b.pocket >= 0 && b.pocket < 99) {
        // falling into the pocket: slide to its centre and drop
        const p = TABLE.pockets[b.pocket];
        e.sink = Math.min(1, e.sink + dt * 4);
        const k = e.sink;
        e.mesh.position.set(b.x + (p.x - b.x) * k, R - k * 0.12, b.y + (p.y - b.y) * k);
        e.mesh.visible = k < 1;
        continue;
      }
      if (b.pocket === 99) {
        e.mesh.visible = false;
        continue;
      }
      e.sink = 0;
      e.mesh.visible = true;
      e.mesh.position.set(b.x, R, b.y);
      if (dt > 0) {
        // engine (x, y, up) → world (x, up, z) swaps two axes, so a spin (a pseudovector) also flips sign
        const ox = -b.wx;
        const oy = -b.wz;
        const oz = -b.wy;
        const w = Math.hypot(ox, oy, oz);
        if (w > 1e-4) {
          const axis = new THREE.Vector3(ox / w, oy / w, oz / w);
          const dq = new THREE.Quaternion().setFromAxisAngle(axis, w * dt);
          e.q.premultiply(dq);
        }
      }
      e.mesh.quaternion.copy(e.q);
    }
  }

  /** Drop a ball's mesh back into a clean state (new rack). */
  resetBalls() {
    for (const [, e] of this.balls) {
      this.scene.remove(e.mesh);
      (e.mesh.material as THREE.MeshPhysicalMaterial).map?.dispose();
      (e.mesh.material as THREE.Material).dispose();
      e.mesh.geometry.dispose();
    }
    this.balls.clear();
  }

  setAim(a: AimView | null) {
    this.aim = a;
    // rebuild the guide lines
    for (const ch of [...this.aimGroup.children]) if (ch !== this.ghost) {
      this.aimGroup.remove(ch);
      (ch as THREE.Mesh).geometry.dispose();
    }
    if (!a) {
      this.aimGroup.visible = false;
      this.cue.visible = false;
      return;
    }
    this.aimGroup.visible = true;
    const y = 0.0025;
    const w = this.mode === "top" ? 0.0028 : 0.0022;
    if (a.hit) {
      const legal = a.hit.legal;
      const line = new THREE.Mesh(ribbon([new THREE.Vector3(a.x, y, a.y), new THREE.Vector3(a.hit.gx, y, a.hit.gy)], w), legal ? this.lineMat : this.badMat);
      this.aimGroup.add(line);
      this.ghost.visible = true;
      this.ghost.position.set(a.hit.gx, 0.0015, a.hit.gy);
      this.ghost.material = legal ? this.ringMat : this.badMat;
      if (a.hit.ox !== undefined && a.hit.oy !== undefined && legal) {
        // the object ball's line from its centre
        const sx = a.hit.gx + a.hit.ox * 2 * R;
        const sy = a.hit.gy + a.hit.oy * 2 * R;
        const ln = a.guide;
        this.aimGroup.add(new THREE.Mesh(ribbon([new THREE.Vector3(sx, y, sy), new THREE.Vector3(sx + a.hit.ox * ln, y, sy + a.hit.oy * ln)], w), this.lineMat));
        if (a.hit.cx !== undefined && a.hit.cy !== undefined) {
          const cl = Math.min(0.25, ln * 0.5);
          this.aimGroup.add(new THREE.Mesh(ribbon([new THREE.Vector3(a.hit.gx, y, a.hit.gy), new THREE.Vector3(a.hit.gx + a.hit.cx * cl, y, a.hit.gy + a.hit.cy * cl)], w * 0.8), this.dimMat));
        }
      } else if (a.hit.rx !== undefined && a.hit.ry !== undefined) {
        const cl = Math.min(0.3, a.guide * 0.6);
        this.aimGroup.add(new THREE.Mesh(ribbon([new THREE.Vector3(a.hit.gx, y, a.hit.gy), new THREE.Vector3(a.hit.gx + a.hit.rx * cl, y, a.hit.gy + a.hit.ry * cl)], w * 0.8), this.dimMat));
      }
    } else this.ghost.visible = false;
    // the cue behind the ball, pulled back with the power
    this.cue.visible = true;
    const back = R + 0.01 + a.pull * 0.28;
    const ang = Math.atan2(a.dy, a.dx);
    // the tip sits where the player's english is
    const tipSide = a.side * R * 0.9;
    const tipUp = a.top * R * 0.9;
    // the cue lies on a line through the point it strikes, lifted enough to pass over the cushions and rail behind
    // (like a player jacking up near a cushion); pulling back slides the tip along that line, so it never sinks into the wood
    const px = a.x - a.dx * R - a.dy * tipSide;
    const pz = a.y - a.dy * R + a.dx * tipSide;
    const py = R + tipUp;
    this.cueAt = { px, py, pz, dx: a.dx, dy: a.dy, g: back - R };
    this.placeCue(this.mode === "top" && this.camPos.y > 1.5);
    void ang;
  }

  private cueAt: { px: number; py: number; pz: number; dx: number; dy: number; g: number } | null = null;
  private cueFlat: boolean | null = null;

  /**
   * Lay the cue on its line. From straight above (`flat`) it stays nearly level and is drawn over the rails, the way
   * a 2D pool game shows it; in 3D it is lifted to pass over the cushion and rail behind the ball.
   */
  private placeCue(flat: boolean) {
    const c = this.cueAt;
    if (!c) return;
    const lift = flat ? 0.09 : this.cueLift(c.px, c.pz, -c.dx, -c.dy, c.py);
    const k = Math.cos(lift);
    this.cue.position.set(c.px - c.dx * c.g * k, c.py + c.g * Math.sin(lift), c.pz - c.dy * c.g * k);
    this.cue.rotation.set(0, 0, 0);
    // the cue's local +z runs from the tip to the butt: point it away from the shot, raised by the lift
    this.cue.rotation.order = "YXZ";
    this.cue.rotation.y = Math.atan2(-c.dx, -c.dy);
    this.cue.rotation.x = -lift;
    if (this.cueFlat !== flat) {
      this.cueFlat = flat;
      this.cue.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        m.renderOrder = flat ? 10 : 0;
        // From above the cue goes in the transparent pass, drawn last and without the depth test: WebGL writes no depth
        // when the test is off, so as an opaque mesh the see-through shading over the bed (pocket shadows) painted over it.
        for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
          mat.depthTest = !flat;
          mat.transparent = flat;
          mat.needsUpdate = true;
        }
      });
    }
  }

  /** The cue's lift so that it passes over the cushions and rail: from the tip (x, y) running back along (bx, by). */
  private cueLift(x: number, y: number, bx: number, by: number, tipY: number): number {
    // distance from the tip to the cushion noses along the cue
    let d = Infinity;
    if (bx > 1e-6) d = Math.min(d, (HALF_L - x) / bx);
    if (bx < -1e-6) d = Math.min(d, (-HALF_L - x) / bx);
    if (by > 1e-6) d = Math.min(d, (HALF_W - y) / by);
    if (by < -1e-6) d = Math.min(d, (-HALF_W - y) / by);
    d = Math.max(0.02, d);
    // the cue's underside (radius ≈ 0.013 there) must clear the rail top with a little air
    const need = TOP_RAIL_H + 0.006 + 0.013 - tipY;
    const lift = Math.atan2(need, d);
    return Math.min(0.9, Math.max(0.09, lift));
  }

  hideCue() {
    this.cue.visible = false;
    this.aimGroup.visible = false;
  }

  /** Where on the cloth (engine x, y) a screen point lands, or null. */
  pick(nx: number, ny: number): { x: number; y: number } | null {
    this.ray.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const p = new THREE.Vector3();
    if (!this.ray.ray.intersectPlane(this.clothPlane, p)) return null;
    return { x: p.x, y: p.z };
  }

  /** Point the camera for the mode. `follow` is the cue ball while watching. */
  setCamera(mode: CamMode, focus?: { x: number; y: number; dx?: number; dy?: number }) {
    this.mode = mode;
    // straight down a long lens keeps the pockets and rails square (a wide one shows the pocket throats off to the side)
    const fov = mode === "top" || !focus ? 22 : 40;
    // the lens eases to its new angle in render() with the camera's move (it used to snap, so a view change jumped)
    this.fovWant = fov;
    const want = this.camWant;
    const w = this.renderer.domElement.clientWidth || 1;
    const h = this.renderer.domElement.clientHeight || 1;
    const aspect = w / h;
    if (mode === "top" || !focus) {
      // the whole table, long side along the screen's long side
      this.portrait = aspect < 1;
      const vfov = (fov * Math.PI) / 180;
      const tableL = (HALF_L + this.frameW + 0.035) * 2;
      const tableW = (HALF_W + this.frameW + 0.035) * 2;
      const spanV = this.portrait ? tableL : tableW;
      const spanH = this.portrait ? tableW : tableL;
      const ins = this.insets;
      const iw = Math.max(80, w - ins.l - ins.r);
      const ih = Math.max(80, h - ins.t - ins.b);
      const tan = Math.tan(vfov / 2);
      const dist = Math.max((spanV * h) / (2 * tan * ih), (spanH * w) / (2 * tan * aspect * iw));
      want.pos.set(0, dist, this.portrait ? 0 : 0.0001);
      want.look.set(0, 0, 0);
      this.camera.up.set(this.portrait ? 1 : 0, 0, this.portrait ? 0 : -1);
      return;
    }
    this.camera.up.set(0, 1, 0);
    if (mode === "aim") {
      const dx = focus.dx ?? 1;
      const dy = focus.dy ?? 0;
      const back = this.phone && aspect < 1 ? 1.15 : 1.0;
      want.pos.set(focus.x - dx * back, 0.42 + (aspect < 1 ? 0.14 : 0), focus.y - dy * back);
      want.look.set(focus.x + dx * 0.7, 0, focus.y + dy * 0.7);
    } else {
      // watching the shot: rise to a high view over the whole table from the shooter's side (the lamp hides
      // itself up there), so every ball can be followed to where it stops
      const dx = focus.dx ?? 1;
      const dy = focus.dy ?? 0;
      const back = aspect < 1 ? 1.1 : 1.75;
      want.pos.set(-dx * back, aspect < 1 ? 2.4 : 2.15, -dy * back);
      want.look.set(dx * 0.05, 0, dy * 0.05);
    }
  }

  /** Room the HUD covers on each side (px). The picture's centre moves to the middle of what's left. */
  setInsets(t: number, r: number, b: number, l: number) {
    const i = this.insets;
    if (i.t === t && i.r === r && i.b === b && i.l === l) return;
    this.insets = { t, r, b, l };
    this.offset();
    if (this.mode === "top") this.setCamera("top");
  }
  private offset() {
    const c = this.renderer.domElement;
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (!w || !h) return;
    const i = this.insets;
    this.camera.setViewOffset(w, h, (i.r - i.l) / 2, (i.b - i.t) / 2, w, h);
    this.camera.updateProjectionMatrix();
  }

  /** Swing the aim camera around (radians). */
  setOrbit(a: number) {
    this.orbit = a;
  }

  private lastSize = "";
  resize() {
    const c = this.renderer.domElement;
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (!w || !h) return;
    // only when the size really changed: re-sizing clears the canvas, which shows as a flicker
    const key = `${w}x${h}`;
    if (key === this.lastSize) return;
    this.lastSize = key;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.offset();
  }

  private fovWant = 40;
  private frames = 0;
  private slowSum = 0;
  private slowN = 0;
  private born = performance.now();
  /** Budget phones: no coat, sheen, iridescence or transmission on any material (each one is a second lighting pass, and
   * transmission draws the whole scene again every frame). Run every half second, so late-loading parts are caught too. */
  private thin() {
    this.scene.traverse((o) => {
      const m = (o as THREE.Mesh).material;
      if (!m) return;
      for (const mt of Array.isArray(m) ? m : [m]) {
        const p = mt as THREE.MeshPhysicalMaterial;
        if (!p.isMeshPhysicalMaterial || (!p.clearcoat && !p.sheen && !p.iridescence && !p.transmission)) continue;
        p.clearcoat = 0;
        p.sheen = 0;
        p.iridescence = 0;
        p.transmission = 0;
        p.needsUpdate = true;
      }
    });
  }
  /**
   * Too slow during play: only the resolution drops here (never materials or lights mid-game: every shader would
   * recompile at once), and a lower level is saved for the next visit.
   */
  private watch(dt: number) {
    this.frames++;
    // not while the files are still coming in (texture uploads stall a few frames on any phone), nor paused or hidden
    if (dt <= 0 || dt > 0.25 || performance.now() - this.born < 10000) return;
    this.slowSum += dt;
    if (++this.slowN < 120) return;
    const mean = this.slowSum / this.slowN;
    this.slowSum = 0;
    this.slowN = 0;
    if (mean < 0.045) return; // 22+ frames a second is playable
    if (this.tier > 0) {
      this.tier = (this.tier - 1) as Tier;
      saveTier(POOL_TIER_KEY, this.tier);
    }
    if (this.ratio > 1) {
      this.ratio = Math.max(1, this.ratio - 0.25);
      this.renderer.setPixelRatio(this.ratio);
      this.lastSize = "";
      this.resize();
    }
  }

  render(dt: number, snap = false) {
    if (this.lite && this.frames % 30 === 0) this.thin();
    this.watch(dt);
    const k = snap ? 1 : 1 - Math.exp(-dt * 6);
    this.camPos.lerp(this.camWant.pos, k);
    if (Math.abs(this.camera.fov - this.fovWant) > 0.01) {
      this.camera.fov += (this.fovWant - this.camera.fov) * k;
      this.camera.updateProjectionMatrix();
    }
    this.camLook.lerp(this.camWant.look, k);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
    // the lamp is only drawn while the camera is well below it
    this.lampGroup.visible = this.mode !== "top" && this.camPos.y < 0.8;
    // straight above the table the room drops away and the page's backdrop frames the table
    const bare = this.mode === "top" && this.camPos.y > 1.5;
    if (this.cue.visible && this.cueFlat !== bare) this.placeCue(bare);
    if (this.roomGroup.visible === bare) {
      this.roomGroup.visible = !bare;
      if (this.dropShadow) this.dropShadow.visible = bare;
      this.scene.background = bare ? null : this.bg;
      this.scene.fog = bare ? null : this.fog;
    }
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this.unhook();
    releaseGL(this.renderer);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const mt of mats) mt.dispose();
      }
    });
  }
}
