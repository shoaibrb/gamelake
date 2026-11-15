/**
 * The Lake Course in 3D (three.js), built from the same numbers the physics uses (engine.ts): every rail,
 * green, bridge, mill and log is where the ball meets it. Game coordinates (x, y = forward, h = height)
 * map to three.js as (x, h, -y).
 */
import * as THREE from "three";
import ClipperLib from "clipper-lib";
import {
  LOG_LEN,
  LOG_R,
  SAIL_OFF,
  BALL_R,
  CUP_R,
  POST_R,
  RAIL_H,
  HUB_R,
  SPIN_HW,
  JUMP_H,
  dirDeg,
  heightAt,
  topAt,
  millAt,
  moverAt,
  nearest,
  nearestAt,
  spinAt,
  type Hole,
  type Piece,
  type Spinner,
} from "./engine";

import type { Theme } from "./courses";
import { chasmCuts, clip, pieceOutline, type Poly } from "./outline";
export type { Theme };

const RAIL_W = 0.38;
const WATER_Y = -0.9;
const S = 1000;
const SKY = "#bdeefa";
const NIGHT = "#0b1030";
/** Canyon Mesas: a warm, hazy late-afternoon sky. */
const DUSK = "#f3c99a";
/** Frost Peak: a cold, bright mountain sky. */
const ALPINE = "#d6e7f5";

export type BallView = {
  x: number;
  y: number;
  color: string;
  visible: boolean;
  ring?: boolean;
  sunk?: number;
  ice?: boolean;
  h?: number;
  ghost?: boolean;
  /** A glow round the ball while an item works on this putt (its colour). */
  aura?: string | null;
};
export type AimView = { x: number; y: number; a: number; p: number; guide: Float32Array | null; guideLen: number; plain?: boolean } | null;


const W3 = (x: number, y: number, h = 0) => new THREE.Vector3(x, h, -y);

/** Points every ≤ step units along a closed outline (so heights can follow slopes along long edges). */
function dense(p: Poly, step = 0.45): THREE.Vector2[] {
  const out: THREE.Vector2[] = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[i];
    const b = p[(i + 1) % p.length];
    const ax = a.X / S,
      ay = a.Y / S,
      bx = b.X / S,
      by = b.Y / S;
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) out.push(new THREE.Vector2(ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n));
  }
  return out;
}
/** Extrude shapes (game x/y) to a height, then lift every vertex by the course height under it. */
function lifted(h: Hole, polys: { outer: Poly; holes: Poly[] }[], depth: number, base: number): THREE.BufferGeometry {
  const shapes = polys.map((e) => {
    const sh = new THREE.Shape(dense(e.outer));
    for (const ho of e.holes) sh.holes.push(new THREE.Path(dense(ho)));
    return sh;
  });
  const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 4 });
  // shape (x, y) extruded along z -> world (x, z, -y)
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = -pos.getZ(i);
    pos.setY(i, pos.getY(i) + base + heightAt(h, x, y));
  }
  g.computeVertexNormals();
  return g;
}

function canvasTex(w: number, hgt: number, draw: (g: CanvasRenderingContext2D) => void, repeat = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = hgt;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/**
 * Grass: two mown stripes with blades, grain and soft clumps, and a matching bump map so it catches the light.
 * `vertical`: stripes run across the texture's x (Lily Lake) instead of its y.
 */
function grassTex(a: string, b: string, vertical = false): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const N = 512;
  const r = rnd(1234);
  const blades: [number, number, number, number, number][] = [];
  for (let k = 0; k < 9000; k++) blades.push([r() * N, r() * N, (r() - 0.5) * 0.9, 3 + r() * 6, r()]);
  const clumps: [number, number, number, number][] = [];
  for (let k = 0; k < 60; k++) clumps.push([r() * N, r() * N, 20 + r() * 60, r()]);
  const paint = (g: CanvasRenderingContext2D, bump: boolean) => {
    g.fillStyle = bump ? "#808080" : a;
    g.fillRect(0, 0, N, N);
    if (!bump) {
      g.fillStyle = b;
      if (vertical) g.fillRect(0, 0, N, N / 2);
      else g.fillRect(0, 0, N / 2, N);
    }
    // soft clumps of lighter and darker turf, wrapped so the tile repeats without a seam
    for (const [x, y, rad, v] of clumps)
      for (const [dx, dy] of [[0, 0], [N, 0], [-N, 0], [0, N], [0, -N]]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
        const c = bump ? (v < 0.5 ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.08)") : v < 0.5 ? "rgba(20,60,10,.10)" : "rgba(255,255,200,.08)";
        gr.addColorStop(0, c);
        gr.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = gr;
        g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
      }
    // blades: short strokes leaning a little, light ones and dark ones
    g.lineCap = "round";
    for (const [x, y, lean, len, v] of blades) {
      g.strokeStyle = bump ? (v < 0.5 ? "rgba(40,40,40,.5)" : "rgba(230,230,230,.6)") : v < 0.33 ? "rgba(25,70,15,.28)" : v < 0.66 ? "rgba(210,245,150,.22)" : "rgba(120,170,60,.25)";
      g.lineWidth = bump ? 1.4 : 1.1;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + lean * len, y - len);
      g.stroke();
    }
  };
  const map = canvasTex(N, N, (g) => paint(g, false));
  const bump = canvasTex(N, N, (g) => paint(g, true));
  bump.colorSpace = THREE.NoColorSpace;
  return { map, bump };
}

/** Box UVs in world units (one texture tile per `tile` units on every face), so a texture keeps its scale on any size. */
function worldUV(g: THREE.BoxGeometry, tile: number) {
  const pos = g.attributes.position;
  const nrm = g.attributes.normal;
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const ax = Math.abs(nrm.getX(i));
    const ay = Math.abs(nrm.getY(i));
    const [u, v] = ax > 0.5 ? [pos.getZ(i), pos.getY(i)] : ay > 0.5 ? [pos.getX(i), pos.getZ(i)] : [pos.getX(i), pos.getY(i)];
    uv.setXY(i, u / tile, v / tile);
  }
  uv.needsUpdate = true;
}

/** A tiny deterministic random for the scenery. */
function rnd(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

export class LakeScene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  private sun: THREE.DirectionalLight;
  private course: Hole[];
  private mills: { m: Hole["millsC"][number]; sails: THREE.Group; hi: number; k: number }[] = [];
  private movers: { m: NonNullable<Hole["movers"]>[number]; mesh: THREE.Object3D; h: number; hi: number; k: number; hole: Hole; roll?: THREE.Object3D }[] = [];
  private boxes: THREE.Mesh[][] = [];
  private cups: THREE.Mesh[] = [];
  /** Party sabotage Tiny Cup: the cups drawn small while it's on for this player. */
  setCupScale(k: number) {
    for (const c of this.cups) c.scale.set(k, 1, k);
  }
  /** Effects: sparks (one Points cloud), expanding rings, bumper pulses and boost trails. */
  private fx!: {
    pts: THREE.Points;
    pos: Float32Array;
    col: Float32Array;
    p: { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; r: number; g: number; b: number }[];
    rings: { m: THREE.Mesh; t: number; max: number; r0: number; r1: number }[];
    aura: THREE.Sprite[];
    glints: { s: THREE.Sprite; t: number; max: number; vx: number; vy: number; vz: number }[];
  };
  /** Bumpers: the springy part, its cap (it flashes), where it stands, and the last hit (time since, from which side). */
  private postFx: { g: THREE.Group; cap: THREE.MeshStandardMaterial; x: number; y: number; hi: number; pulse: number; cool: number; nx: number; ny: number }[] = [];
  /** Bumper cap colour, and the colours of a bumper's sparks, per course look. */
  private get bumperCap() {
    return this.theme === "neon" ? "#25e6ff" : this.theme === "frost" ? "#7fd0ff" : this.theme === "canyon" ? "#ffb347" : "#ffd23c";
  }
  private get bumperSparks() {
    return this.theme === "neon" ? ["#25e6ff", "#ffffff", "#ff3db8"] : this.theme === "frost" ? ["#ffffff", "#9fe0ff", "#2f8fd6"] : this.theme === "canyon" ? ["#ffe14d", "#ff8a3d", "#ffffff"] : ["#ffe14d", "#ff6b5c", "#ffffff"];
  }
  private ballFx: { x: number; y: number; z: number; pads: Set<number>; trail: number; col: THREE.Color }[] = [];
  private fxHole: Hole | null = null;
  private boxSeen: boolean[][] = [];
  private spinners: { sp: Spinner; g: THREE.Group; hi: number; k: number }[] = [];
  private theme: Theme;
  /** Where the islands' sides reach down to: the water, or the grid far below on Neon City. */
  private floorY: number;
  private water: THREE.Mesh;
  private ballMeshes: { ball: THREE.Mesh; ring: THREE.Mesh; ice: THREE.Mesh }[] = [];
  /** Per ball: where it was drawn last frame (to roll it) and how it was moving up/down (to squash it on a landing). */
  private ballRoll: { x: number; y: number; h: number; dh: number; squash: number; t: number }[] = [];
  private trail: THREE.Line;
  private trailPts: THREE.Vector3[] = [];
  private aimDots: THREE.InstancedMesh;
  private arrow: THREE.Mesh;
  private arrowHead: THREE.Mesh;
  private lessonLine: THREE.Line;
  private lessonEnd: THREE.Mesh;
  private billboard: THREE.Group;
  private billboardMat: THREE.MeshBasicMaterial;
  private mats: Record<string, THREE.Material> = {};
  private disposables: { dispose(): void }[] = [];
  /** Camera state: where it looks (game x, y), its heading, pitch and distance. */
  cam = { tx: 0, ty: 0, th: 0, yaw: Math.PI / 2, pitch: 0.72, dist: 10 };
  private camNow = { tx: 0, ty: 0, th: 0, yaw: Math.PI / 2, pitch: 0.72, dist: 10 };
  private quality: number;
  /** Canyon Mesas' sky dome: it moves with the camera so it never comes close. */
  private skyDome: THREE.Mesh | null = null;
  /** Frost Peak's falling snow: a cloud of flakes that follows the camera. */
  private snow: { pts: THREE.Points; v: Float32Array } | null = null;
  /** How far the camera may pull back (big fields get more), and the area it may slide over. */
  maxDist = 32;
  private bounds = { x0: -40, x1: 40, y0: -20, y1: 400 };

  constructor(canvas: HTMLCanvasElement, course: Hole[], opts: { low: boolean; theme?: Theme }) {
    this.course = course;
    this.theme = opts.theme ?? "lake";
    this.maxDist = this.theme === "canyon" || this.theme === "frost" ? 64 : this.theme === "neon" || this.theme === "garden" ? 40 : 32;
    this.bounds = {
      x0: Math.min(...course.map((h) => h.minX)) - 6,
      x1: Math.max(...course.map((h) => h.maxX)) + 6,
      y0: Math.min(...course.map((h) => h.minY)) - 6,
      y1: Math.max(...course.map((h) => h.maxY)) + 6,
    };
    const neon = this.theme === "neon";
    const frost = this.theme === "frost";
    // Canyon Mesas and Frost Peak share the big-field set-up (a floor far below, long views); their looks differ
    const canyon = this.theme === "canyon" || frost;
    // Hedgerow Park: raised lawns over a wide meadow
    const garden = this.theme === "garden";
    this.floorY = neon ? -5 : canyon ? -9 : garden ? -3 : WATER_Y;
    this.quality = 2;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.low, powerPreference: "high-performance" });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.camera = new THREE.PerspectiveCamera(52, 1, 0.1, canyon ? 480 : 260);
    const sc = this.scene;
    sc.background = new THREE.Color(neon ? NIGHT : frost ? ALPINE : canyon ? DUSK : SKY);
    sc.fog = neon ? new THREE.Fog(NIGHT, 45, 150) : frost ? new THREE.Fog(ALPINE, 70, 280) : canyon ? new THREE.Fog(DUSK, 80, 300) : garden ? new THREE.Fog(SKY, 70, 230) : new THREE.Fog(SKY, 34, 95);
    sc.add(
      neon
        ? new THREE.HemisphereLight("#b9c8ff", "#1a1a3a", 1.6)
        : frost
          ? new THREE.HemisphereLight("#ffffff", "#7a9cc0", 1.45)
          : canyon
            ? new THREE.HemisphereLight("#fff1dc", "#a0583a", 1.35)
            : garden
              ? new THREE.HemisphereLight("#ffffff", "#4f7f2c", 1.5)
              : new THREE.HemisphereLight("#ffffff", "#2a8fb5", 1.55),
    );
    this.sun = neon ? new THREE.DirectionalLight("#e6eeff", 2) : frost ? new THREE.DirectionalLight("#fff6ee", 2.1) : canyon ? new THREE.DirectionalLight("#ffe2b8", 2.4) : new THREE.DirectionalLight("#fff4e0", 2.3);
    this.sun.castShadow = true;
    const sm = opts.low ? 1024 : 2048;
    this.sun.shadow.mapSize.set(sm, sm);
    Object.assign(this.sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 80 });
    this.sun.shadow.bias = -0.0008;
    sc.add(this.sun, this.sun.target);

    this.buildMaterials();
    // water
    const wtex = this.mats.water as THREE.MeshStandardMaterial;
    // the floor reaches well past both ends of the course (Canyon Mesas is long)
    const span = Math.max(900, this.bounds.y1 - this.bounds.y0 + 700);
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(canyon ? 1000 : 600, span), wtex);
    if (canyon) (wtex.map as THREE.Texture).repeat.set(1000 / 12, span / 12);
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(0, this.floorY, -((this.bounds.y0 + this.bounds.y1) / 2));
    this.water.receiveShadow = true;
    sc.add(this.water);

    course.forEach((h, i) => this.buildHole(h, i));
    // plank walkways between holes only over Lily Lake's water (on the mesas and peaks they led nowhere useful)
    if (!canyon && !garden && this.theme !== "neon") this.buildWalkways();
    if (neon) this.buildSkyline();
    else if (garden) this.buildGardenScenery();
    else if (frost) this.buildFrostScenery();
    else if (canyon) this.buildCanyonScenery();
    else this.buildScenery();

    // balls (up to 8): dimpled, with a seam line so you can see them roll
    const dimples = canvasTex(256, 128, (c) => {
      c.fillStyle = "#ffffff";
      c.fillRect(0, 0, 256, 128);
      const r = rnd(77);
      for (let k = 0; k < 900; k++) {
        const x = r() * 256;
        const y = 6 + r() * 116;
        c.fillStyle = `rgba(150,160,175,${0.18 + r() * 0.16})`;
        c.beginPath();
        c.arc(x, y, 1.6 + r() * 1.2, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = "rgba(60,70,90,.55)";
      c.fillRect(0, 62, 256, 4);
    });
    this.disposables.push(dimples);
    for (let i = 0; i < 8; i++) {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 28, 18), new THREE.MeshStandardMaterial({ color: "#ffffff", map: dimples, roughness: 0.3 }));
      ball.castShadow = true;
      ball.visible = false;
      const ring = new THREE.Mesh(new THREE.RingGeometry(BALL_R + 0.06, BALL_R + 0.17, 32), new THREE.MeshBasicMaterial({ color: "#ff4f7b", transparent: true, opacity: 0.9, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2;
      ring.visible = false;
      // a Freeze in the party: the ball sits in a cube of ice
      const ice = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.55, 0.62), new THREE.MeshStandardMaterial({ color: "#bfefff", transparent: true, opacity: 0.55, roughness: 0.1, metalness: 0.1 }));
      ice.visible = false;
      sc.add(ball, ring, ice);
      this.ballMeshes.push({ ball, ring, ice });
    }
    this.trail = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 }));
    this.trail.frustumCulled = false;
    sc.add(this.trail);
    this.buildFx();
    this.aimDots = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.1, 10, 8),
      new THREE.MeshBasicMaterial({ color: "#ffffff", depthTest: false, transparent: true, opacity: 0.9 }),
      60,
    );
    this.aimDots.renderOrder = 19;
    this.aimDots.count = 0;
    this.aimDots.frustumCulled = false;
    sc.add(this.aimDots);
    // the aim arrow: a shaft (stretched to the power) and a head at its tip, both flat and drawn on top
    const arrowMat = () => new THREE.MeshBasicMaterial({ color: "#3ddc5a", depthTest: false, transparent: true, opacity: 0.95 });
    const sg = new THREE.PlaneGeometry(1, 0.17);
    sg.rotateX(-Math.PI / 2);
    this.arrow = new THREE.Mesh(sg, arrowMat());
    const head = new THREE.Shape();
    head.moveTo(0, -0.26);
    head.lineTo(0.5, 0);
    head.lineTo(0, 0.26);
    head.closePath();
    const hg = new THREE.ShapeGeometry(head);
    hg.rotateX(-Math.PI / 2);
    this.arrowHead = new THREE.Mesh(hg, arrowMat());
    for (const m of [this.arrow, this.arrowHead]) {
      m.renderOrder = 20;
      m.visible = false;
      m.frustumCulled = false;
      sc.add(m);
    }
    this.lessonLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: "#c8f53b", dashSize: 0.18, gapSize: 0.14 }));
    this.lessonLine.frustumCulled = false;
    this.lessonLine.visible = false;
    sc.add(this.lessonLine);
    this.lessonEnd = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 32), new THREE.MeshBasicMaterial({ color: "#c8f53b", depthWrite: false, transparent: true }));
    this.lessonEnd.rotation.x = -Math.PI / 2;
    this.lessonEnd.visible = false;
    sc.add(this.lessonEnd);
    // sponsor billboard (moves to the hole being played)
    this.billboard = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), this.mats.wood);
    post.position.y = 0.2;
    this.billboardMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 0.08), [this.mats.cream, this.mats.cream, this.mats.cream, this.mats.cream, this.billboardMat, this.mats.cream]);
    board.position.y = 1.7;
    board.castShadow = true;
    const isl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.25, 0.5, 20), this.mats.sandIsle);
    isl.position.y = -0.85;
    this.billboard.add(post, board, isl);
    this.billboard.visible = false;
    sc.add(this.billboard);
  }

  private buildMaterials() {
    const m = this.mats;
    const water = canvasTex(256, 256, (g) => {
      g.fillStyle = "#2bb3d6";
      g.fillRect(0, 0, 256, 256);
      g.strokeStyle = "rgba(255,255,255,.32)";
      g.lineWidth = 3;
      g.lineCap = "round";
      for (let i = 0; i < 14; i++) {
        const x = (i * 71) % 256,
          y = (i * 113) % 256;
        g.beginPath();
        g.moveTo(x, y);
        g.quadraticCurveTo(x + 10, y - 4, x + 22, y);
        g.stroke();
      }
    });
    water.repeat.set(70, 105);
    m.water = new THREE.MeshStandardMaterial({ map: water, roughness: 0.35, metalness: 0.05 });
    const felt = grassTex("#5fd04f", "#69d959", true);
    felt.map.repeat.set(0.45, 0.45);
    felt.bump.repeat.copy(felt.map.repeat);
    this.disposables.push(felt.map, felt.bump);
    m.felt = new THREE.MeshStandardMaterial({ map: felt.map, bumpMap: felt.bump, bumpScale: 1.2, roughness: 0.92, vertexColors: true });
    const plank = canvasTex(64, 64, (g) => {
      g.fillStyle = "#c98a4f";
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = "#a96d38";
      for (let y = 0; y < 64; y += 16) g.fillRect(0, y + 14, 64, 2);
      g.fillStyle = "rgba(255,255,255,.08)";
      g.fillRect(0, 2, 64, 4);
    });
    plank.repeat.set(0.6, 1.2);
    m.bridge = new THREE.MeshStandardMaterial({ map: plank, roughness: 0.8 });
    const ice = canvasTex(64, 64, (g) => {
      g.fillStyle = "#8fd3e6";
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = "#7cc3d8";
      for (let y = 0; y < 64; y += 16) g.fillRect(0, y + 14, 64, 2);
      g.fillStyle = "rgba(255,255,255,.35)";
      g.fillRect(6, 4, 30, 3);
      g.fillRect(30, 36, 24, 3);
    });
    ice.repeat.set(0.6, 1.2);
    m.ice = new THREE.MeshStandardMaterial({ map: ice, roughness: 0.15, metalness: 0.1 });
    m.rail = new THREE.MeshStandardMaterial({ color: "#fff1d6", roughness: 0.6 });
    m.base = new THREE.MeshStandardMaterial({ color: "#d9a46b", roughness: 0.85 });
    m.wood = new THREE.MeshStandardMaterial({ color: "#8f5a2c", roughness: 0.85 });
    m.cream = new THREE.MeshStandardMaterial({ color: "#fff1d6", roughness: 0.6 });
    m.red = new THREE.MeshStandardMaterial({ color: "#e8414f", roughness: 0.5 });
    m.white = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 });
    m.sand = new THREE.MeshStandardMaterial({ color: "#f3d899", roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    m.sandIsle = new THREE.MeshStandardMaterial({ color: "#f6dea1", roughness: 1 });
    m.cup = new THREE.MeshStandardMaterial({ color: "#0f2a1d", polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 });
    m.pond = new THREE.MeshStandardMaterial({ color: "#2fb6da", roughness: 0.2, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
    m.pondRim = new THREE.MeshStandardMaterial({ color: "#c9b48a", roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    m.leaf = new THREE.MeshStandardMaterial({ color: "#3fb24a", roughness: 0.8 });
    m.trunk = new THREE.MeshStandardMaterial({ color: "#8a5a2b", roughness: 0.9 });
    m.lily = new THREE.MeshStandardMaterial({ color: "#4cbf55", roughness: 0.8, side: THREE.DoubleSide });
    m.log = new THREE.MeshStandardMaterial({ color: "#9a6232", roughness: 0.9 });
    m.logEnd = new THREE.MeshStandardMaterial({ color: "#3b2414", roughness: 1 });
    m.logInside = new THREE.MeshStandardMaterial({ color: "#2a190d", roughness: 1, side: THREE.BackSide });
    m.logSide = new THREE.MeshStandardMaterial({ color: "#9a6232", roughness: 0.9 });
    m.logRim = new THREE.MeshStandardMaterial({ color: "#d9a46b", roughness: 0.8, side: THREE.DoubleSide });
    m.tee = new THREE.MeshStandardMaterial({ color: "#3fa83a", roughness: 0.95 });
    m.rock = new THREE.MeshStandardMaterial({ color: "#9aa7a8", roughness: 0.9, flatShading: true });
    const pad = canvasTex(
      128,
      128,
      (g) => {
        g.fillStyle = "#ffb020";
        g.beginPath();
        g.arc(64, 64, 62, 0, 7);
        g.fill();
        g.fillStyle = "#fff";
        // the two chevrons together are centred on the pad
        g.translate(11, 0);
        for (const o of [-26, 6]) {
          g.beginPath();
          g.moveTo(34 + o + 20, 34);
          g.lineTo(64 + o + 20, 64);
          g.lineTo(34 + o + 20, 94);
          g.lineTo(22 + o + 20, 94);
          g.lineTo(52 + o + 20, 64);
          g.lineTo(22 + o + 20, 34);
          g.closePath();
          g.fill();
        }
      },
      false,
    );
    m.pad = new THREE.MeshStandardMaterial({ map: pad, transparent: true, roughness: 0.5, emissive: "#ff9a3d", emissiveIntensity: 0.25, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const q = canvasTex(
      128,
      128,
      (g) => {
        const gr = g.createLinearGradient(0, 0, 128, 128);
        gr.addColorStop(0, "#ffe14d");
        gr.addColorStop(1, "#ff7a3d");
        g.fillStyle = gr;
        g.fillRect(0, 0, 128, 128);
        g.strokeStyle = "rgba(255,255,255,.7)";
        g.lineWidth = 8;
        g.strokeRect(4, 4, 120, 120);
        g.fillStyle = "#fff";
        g.font = "900 88px system-ui, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("?", 64, 70);
      },
      false,
    );
    m.box = new THREE.MeshStandardMaterial({ map: q, emissive: "#ff9a3d", emissiveIntensity: 0.35 });
    m.post = m.red;
    m.postRing = m.white;
    m.block = new THREE.MeshStandardMaterial({ color: "#fff1d6", roughness: 0.6 });
    m.blockTop = m.red;
    m.spin = m.red;
    m.hub = m.white;
    if (this.theme === "neon") this.neonMaterials();
    if (this.theme === "canyon") this.canyonMaterials();
    if (this.theme === "frost") this.frostMaterials();
    if (this.theme === "garden") this.gardenMaterials();
  }

  /** Neon City: dark surfaces with quiet grid lines, soft-glowing edges (no bloom: easy on the eyes). */
  private neonMaterials() {
    const m = this.mats;
    const glow = (color: string, k = 1) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.75 * k, roughness: 0.5 });
    const dark = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.35 });
    const floor = canvasTex(128, 128, (g) => {
      g.fillStyle = "#070a22";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#3a2c9a";
      g.lineWidth = 3;
      g.strokeRect(0, 0, 128, 128);
    });
    floor.repeat.set(120, 180);
    m.water = new THREE.MeshStandardMaterial({ map: floor, emissive: "#ffffff", emissiveMap: floor, emissiveIntensity: 0.5, roughness: 0.9 });
    const felt = canvasTex(128, 128, (g) => {
      g.fillStyle = "#2a4a7c";
      g.fillRect(0, 0, 128, 128);
      g.strokeStyle = "#3a66a0";
      g.lineWidth = 3;
      g.strokeRect(0, 0, 128, 128);
    });
    felt.repeat.set(0.5, 0.5);
    m.felt = new THREE.MeshStandardMaterial({ map: felt, roughness: 0.85, vertexColors: true });
    m.bridge = new THREE.MeshStandardMaterial({ color: "#4f7dff", emissive: "#2b4bd6", emissiveIntensity: 0.5, transparent: true, opacity: 0.8, roughness: 0.2 });
    m.ice = new THREE.MeshStandardMaterial({ color: "#8fe6ff", emissive: "#3aa8d0", emissiveIntensity: 0.3, roughness: 0.1 });
    m.rail = new THREE.MeshStandardMaterial({ color: "#7c2a8c", emissive: "#c0309f", emissiveIntensity: 0.55, roughness: 0.5 });
    m.base = dark("#120f2e");
    m.wood = dark("#1d1840");
    m.cream = dark("#2a2350");
    m.red = glow("#25e6ff");
    m.sand = new THREE.MeshStandardMaterial({ color: "#8a4dff", emissive: "#6a2cff", emissiveIntensity: 0.45, roughness: 0.3, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    m.sandIsle = dark("#1a1638");
    m.pond = new THREE.MeshStandardMaterial({ color: "#05040e", roughness: 1, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
    m.pondRim = new THREE.MeshStandardMaterial({ color: "#ff3b5c", emissive: "#ff3b5c", emissiveIntensity: 0.6, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    m.tee = glow("#3dffb0", 0.5);
    m.log = glow("#ff3b5c");
    m.logEnd = glow("#ff8aa0");
    m.logSide = dark("#2a2350");
    m.logRim = glow("#25e6ff", 0.7);
    m.post = new THREE.MeshStandardMaterial({ color: "#5a46c8", emissive: "#4a32c8", emissiveIntensity: 0.45, roughness: 0.4 });
    m.postRing = glow("#25e6ff");
    m.block = dark("#3a3170");
    m.blockTop = glow("#25e6ff", 0.7);
    m.spin = glow("#ffd23c", 0.8);
    m.hub = dark("#1b1640");
    m.cup = new THREE.MeshStandardMaterial({ color: "#000000", polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 });
    const pad = canvasTex(
      128,
      128,
      (g) => {
        g.fillStyle = "#0d0a26";
        g.beginPath();
        g.arc(64, 64, 62, 0, 7);
        g.fill();
        g.strokeStyle = "#ffd23c";
        g.lineWidth = 6;
        g.beginPath();
        g.arc(64, 64, 58, 0, 7);
        g.stroke();
        g.fillStyle = "#ffd23c";
        // the two chevrons together are centred on the pad
        g.translate(11, 0);
        for (const o of [-26, 6]) {
          g.beginPath();
          g.moveTo(54 + o, 34);
          g.lineTo(84 + o, 64);
          g.lineTo(54 + o, 94);
          g.lineTo(42 + o, 94);
          g.lineTo(72 + o, 64);
          g.lineTo(42 + o, 34);
          g.closePath();
          g.fill();
        }
      },
      false,
    );
    m.pad = new THREE.MeshStandardMaterial({ map: pad, transparent: true, emissive: "#ffffff", emissiveMap: pad, emissiveIntensity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const q = canvasTex(
      128,
      128,
      (g) => {
        g.fillStyle = "#120a2a";
        g.fillRect(0, 0, 128, 128);
        g.strokeStyle = "#25e6ff";
        g.lineWidth = 10;
        g.strokeRect(6, 6, 116, 116);
        g.fillStyle = "#25e6ff";
        g.font = "900 88px system-ui, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("?", 64, 70);
      },
      false,
    );
    m.box = new THREE.MeshStandardMaterial({ map: q, emissive: "#ffffff", emissiveMap: q, emissiveIntensity: 0.8 });
  }

  private add<T extends THREE.Object3D>(o: T, shadow = true): T {
    o.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        c.castShadow = shadow;
        c.receiveShadow = true;
      }
    });
    this.scene.add(o);
    return o;
  }

  /**
   * A sand trap (a raked bunker with a raised lip and a shaded rim) or, on Frost Peak, a snowdrift (a soft mound that
   * sparkles). A fan of rings round its centre, each vertex lifted by the course under it, cut to the rails.
   */
  private addTrap(h: Hole, cx: number, cy: number, r: number, inner: Poly[]) {
    const snow = this.theme === "frost";
    const R = 7;
    const A = 56;
    const pos: number[] = [];
    const uv: number[] = [];
    const col: number[] = [];
    const idx: number[] = [];
    const base = heightAt(h, cx, cy);
    // keep only the part inside the rails: a vertex outside is pulled in to the edge
    const inside = (x: number, y: number) => {
      const n = nearest(h, x, y);
      return n.d < -0.05 && Math.abs(heightAt(h, x, y) - base) < 0.3;
    };
    for (let i = 0; i <= R; i++) {
      const u = i / R;
      for (let k = 0; k <= A; k++) {
        const a = (k / A) * Math.PI * 2;
        let rr = u * r;
        let x = cx + Math.cos(a) * rr;
        let y = cy + Math.sin(a) * rr;
        for (let g = 0; g < 8 && !inside(x, y); g++) {
          rr *= 0.85;
          x = cx + Math.cos(a) * rr;
          y = cy + Math.sin(a) * rr;
        }
        // a drift rises in a soft dome; a bunker has a little lip at its rim and dips inside it
        const lift = this.theme === "garden" ? 0.1 * Math.pow(Math.max(0, 1 - u * u), 0.6) + 0.015 : snow ? 0.22 * Math.pow(Math.max(0, 1 - u * u), 0.8) + 0.012 : u > 0.86 ? 0.035 * Math.sin(((u - 0.86) / 0.14) * Math.PI) + 0.012 : 0.012 - 0.03 * (1 - u) * (1 - u) + 0.02;
        pos.push(x, heightAt(h, x, y) + lift, -y);
        uv.push(k / A, u);
        // shade: a bunker is darker just inside its lip (its shadow), a drift is brighter on top
        const v = snow ? 0.88 + 0.12 * (1 - u) : u > 0.86 ? 0.82 : u > 0.7 ? 0.86 + (0.86 - u) * 0.5 : 1;
        col.push(v, v, v);
      }
    }
    for (let i = 0; i < R; i++)
      for (let k = 0; k < A; k++) {
        const a = i * (A + 1) + k;
        const b = a + A + 1;
        idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, snow ? this.trapMats().snow : this.theme === "garden" ? this.flowerBed() : this.trapMats().sand);
    m.receiveShadow = true;
    m.castShadow = snow;
    this.scene.add(m);
    void inner;
  }
  /** Hedgerow Park's flower beds (sand in the engine: slow going): dark soil thick with blooms. */
  private flowerM: THREE.Material | null = null;
  private flowerBed() {
    if (this.flowerM) return this.flowerM;
    const tex = canvasTex(512, 64, (c) => {
      c.fillStyle = "#5a3d24";
      c.fillRect(0, 0, 512, 64);
      const r = rnd(41);
      const cols = ["#f4c0d1", "#fac775", "#ffffff", "#ed93b1", "#c9b3ff", "#e24b4a"];
      for (let k = 0; k < 900; k++) {
        const x = r() * 512;
        const y = r() * 64;
        c.fillStyle = r() < 0.35 ? "#3c7d2c" : cols[Math.floor(r() * cols.length)];
        c.beginPath();
        c.arc(x, y, 1.2 + r() * 1.8, 0, Math.PI * 2);
        c.fill();
      }
    });
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.set(4, 1);
    this.flowerM = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    this.disposables.push(tex, this.flowerM);
    return this.flowerM;
  }
  /** The ice glint texture: it slides along each frame. */
  private iceSheen: THREE.Texture | null = null;
  private trapCache: { sand: THREE.Material; snow: THREE.Material } | null = null;
  private trapMats() {
    if (this.trapCache) return this.trapCache;
    // rake lines round the bunker (the texture's u runs round it), with grain
    const rake = canvasTex(512, 64, (c) => {
      const base = this.theme === "canyon" ? "#efcf96" : "#f3d899";
      c.fillStyle = base;
      c.fillRect(0, 0, 512, 64);
      const r = rnd(5);
      for (let k = 0; k < 2600; k++) {
        c.fillStyle = r() < 0.5 ? "rgba(255,255,255,.22)" : "rgba(150,110,60,.18)";
        c.fillRect(r() * 512, r() * 64, 1.4, 1.4);
      }
      c.strokeStyle = "rgba(160,120,70,.28)";
      c.lineWidth = 1.6;
      for (let y = 5; y < 50; y += 5.5) {
        c.beginPath();
        for (let x = 0; x <= 512; x += 8) c.lineTo(x, y + Math.sin(x / 31 + y) * 0.9);
        c.stroke();
      }
    });
    rake.wrapS = THREE.RepeatWrapping;
    rake.repeat.set(4, 1);
    const sparkle = canvasTex(256, 64, (c) => {
      c.fillStyle = "#ffffff";
      c.fillRect(0, 0, 256, 64);
      const r = rnd(9);
      for (let k = 0; k < 700; k++) {
        c.fillStyle = r() < 0.7 ? "rgba(170,205,235,.35)" : "rgba(120,190,255,.8)";
        c.fillRect(r() * 256, r() * 64, 1.2, 1.2);
      }
    });
    sparkle.repeat.set(5, 2);
    this.disposables.push(rake, sparkle);
    this.trapCache = {
      sand: new THREE.MeshStandardMaterial({ map: rake, roughness: 1, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
      snow: new THREE.MeshStandardMaterial({ map: sparkle, roughness: 0.75, vertexColors: true, emissive: "#ffffff", emissiveIntensity: 0.06, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
    };
    this.disposables.push(this.trapCache.sand, this.trapCache.snow);
    return this.trapCache;
  }

  /** Gravel you can see: a scatter of pebbles over a strip (deterministic, one instanced mesh per strip). */
  private addPebbles(h: Hole, gv: { x: number; y: number; hx: number; hy: number; deg?: number }) {
    const [ux, uy] = dirDeg(gv.deg ?? 0);
    const n = Math.min(700, Math.round(gv.hx * gv.hy * 4 * 14));
    const geo = new THREE.IcosahedronGeometry(0.055, 0);
    const mesh = new THREE.InstancedMesh(geo, this.pebbleMat(), n);
    const r = rnd(Math.round(gv.x * 131 + gv.y * 977) + 3);
    const base = heightAt(h, gv.x, gv.y);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const tones = this.theme === "frost" ? ["#8c97a6", "#a9b3c0", "#6f7a88", "#c7ced8"] : ["#a8957a", "#c6b498", "#8a7660", "#d8c8ac"];
    const c = new THREE.Color();
    let k = 0;
    for (let i = 0; i < n * 2 && k < n; i++) {
      const lu = (r() * 2 - 1) * (gv.hx - 0.05);
      const ln = (r() * 2 - 1) * (gv.hy - 0.05);
      const x = gv.x + ux * lu - uy * ln;
      const y = gv.y + uy * lu + ux * ln;
      if (nearest(h, x, y).d > -0.06 || Math.abs(heightAt(h, x, y) - base) > 0.3) continue;
      const sc = 0.6 + r() * 0.9;
      e.set(r() * 3, r() * 6, r() * 3);
      q.setFromEuler(e);
      m4.compose(W3(x, y, heightAt(h, x, y) + 0.018), q, new THREE.Vector3(sc, sc * 0.55, sc * (0.8 + r() * 0.4)));
      mesh.setMatrixAt(k, m4);
      mesh.setColorAt(k, c.set(tones[Math.floor(r() * tones.length)]));
      k++;
    }
    mesh.count = k;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
  }
  private railLvCache: THREE.Material | null = null;
  /** The rail material for rails built edge by edge (seen from both sides). */
  private railLv() {
    if (!this.railLvCache) {
      const m = (this.mats.rail as THREE.MeshStandardMaterial).clone();
      m.side = THREE.DoubleSide;
      this.railLvCache = m;
      this.disposables.push(m);
    }
    return this.railLvCache;
  }
  private rampCache: { turf: THREE.Material } | null = null;
  private kerbM?: THREE.Material;
  private kerbTheme?: string;
  private kerbMat() {
    if (this.kerbM && this.kerbTheme === this.theme) return this.kerbM;
    this.kerbTheme = this.theme;
    const cv = document.createElement("canvas");
    cv.width = 64;
    cv.height = 8;
    const cx = cv.getContext("2d")!;
    // Hedgerow Park: the border is a clipped box hedge
    if (this.theme === "garden") {
      const hd = this.hedge();
      const map = hd.map.clone();
      const bump = hd.bump.clone();
      for (const t of [map, bump]) {
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(1.2, 0.75);
        t.needsUpdate = true;
      }
      this.kerbM = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 2, roughness: 0.95, side: THREE.DoubleSide });
      this.disposables.push(map, bump, this.kerbM);
      return this.kerbM;
    }
    // Neon City: hot pink and cyan light strips; elsewhere red and white
    const neon = this.theme === "neon";
    // (Frost Peak: icy blue and white)
    const frost = this.theme === "frost";
    cx.fillStyle = neon ? "#2be4ff" : frost ? "#ffffff" : "#f4efe6";
    cx.fillRect(0, 0, 64, 8);
    cx.fillStyle = neon ? "#ff3fb4" : frost ? "#3d8fd6" : "#d8452f";
    cx.fillRect(0, 0, 32, 8);
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    this.kerbM = new THREE.MeshStandardMaterial(
      neon ? { map: tex, emissiveMap: tex, emissive: "#ffffff", emissiveIntensity: 0.85, roughness: 0.4, side: THREE.DoubleSide } : { map: tex, roughness: 0.55, side: THREE.DoubleSide },
    );
    this.disposables.push(tex, this.kerbM);
    return this.kerbM;
  }
  private rampParts() {
    if (!this.rampCache) {
      // ramps: a warmer, lighter turf than the levels round them
      const t = grassTex(this.theme === "frost" ? "#eef5fb" : "#9cc85c", this.theme === "frost" ? "#dfeaf4" : "#a9d36a");
      t.map.repeat.set(0.25, 0.25);
      t.bump.repeat.copy(t.map.repeat);
      const turf = new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 1.2, roughness: 0.9, vertexColors: true });
      this.disposables.push(t.map, t.bump, turf);
      this.rampCache = { turf };
    }
    return this.rampCache;
  }
  private rampMat() {
    // Frost Peak: the hills are the same groomed snow as the flats
    if (this.theme === "frost") return this.mats.felt;
    return this.rampParts().turf;
  }
  private pebbleCache: THREE.Material | null = null;
  private pebbleMat() {
    if (!this.pebbleCache) {
      this.pebbleCache = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.85, flatShading: true });
      this.disposables.push(this.pebbleCache);
    }
    return this.pebbleCache;
  }

  /**
   * A hole with levels: each level (the flat pieces at one height) is its own mesa with a rail round it (none on its
   * drop edges) and cliffs down to the floor; each ramp is a sloped strip with rails up its sides. Returns the
   * outlines of all the pieces (for patches that must stay inside the rails).
   */
  private buildLevels(h: Hole): Poly[] {
    const D = 0.28;
    type Grp = { z: number; pcs: Piece[] };
    const flat: Grp[] = [];
    const ramps: Piece[] = [];
    for (const pc of h.pieces) {
      const zs = pc.pts.map((q) => q[2] ?? 0);
      if (zs.every((z) => z === zs[0])) {
        const g = flat.find((f) => f.z === zs[0]);
        if (g) g.pcs.push(pc);
        else flat.push({ z: zs[0], pcs: [pc] });
      } else ramps.push(pc);
    }
    const inn = (pcs: Piece[], grow = 0) => pcs.flatMap((pc) => pieceOutline(pc, (pc.w ?? 3.2) / 2 + grow));
    const uni = (ps: Poly[]) => clip(ps, [], ClipperLib.ClipType.ctUnion);
    const cuts = chasmCuts(h);
    const allInner = inn(h.pieces);
    const hs = h.segs.flatMap((q) => [q.ha, q.hb]);
    const lo = Math.min(...hs);
    const span = Math.max(...hs) - lo || 1;
    const shade = (z: number) => 0.8 + 0.24 * ((z - lo) / span);
    // the height of a ramp at a point: along its own centre line
    const rampH = (pc: Piece) => (x: number, y: number) => {
      let best = Infinity;
      let hz = 0;
      for (let i = 0; i + 1 < pc.pts.length; i++) {
        const [ax, ay, ha = 0] = pc.pts[i];
        const [bx, by, hb = 0] = pc.pts[i + 1];
        const L = Math.hypot(bx - ax, by - ay) || 1;
        let t = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (L * L);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const d = Math.hypot(ax + (bx - ax) * t - x, ay + (by - ay) * t - y);
        if (d < best) {
          best = d;
          hz = ha + (hb - ha) * t;
        }
      }
      return hz;
    };
    const extrude = (polys: { outer: Poly; holes: Poly[] }[], depth: number, base: number, hf: (x: number, y: number) => number) => {
      const shapes = polys.map((e) => {
        const sh = new THREE.Shape(dense(e.outer));
        for (const ho of e.holes) sh.holes.push(new THREE.Path(dense(ho)));
        return sh;
      });
      const g = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 4 });
      g.rotateX(-Math.PI / 2);
      const pos = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) pos.setY(i, pos.getY(i) + base + hf(pos.getX(i), -pos.getZ(i)));
      g.computeVertexNormals();
      return g;
    };
    const cliff = (ring: Poly, hf: (x: number, y: number) => number) => {
      const pts = dense(ring, 0.3);
      const pos: number[] = [];
      const uv: number[] = [];
      const bot = this.floorY - 0.25;
      let run = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const ha = hf(a.x, a.y) - D;
        const hb = hf(b.x, b.y) - D;
        pos.push(a.x, bot, -a.y, b.x, bot, -b.y, b.x, hb, -b.y, a.x, bot, -a.y, b.x, hb, -b.y, a.x, ha, -a.y);
        const u0 = run / 6;
        run += Math.hypot(b.x - a.x, b.y - a.y);
        const u1 = run / 6;
        uv.push(u0, bot / 6, u1, bot / 6, u1, hb / 6, u0, bot / 6, u1, hb / 6, u0, ha / 6);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      (this.mats.base as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
      this.add(new THREE.Mesh(g, this.mats.base));
    };
    const feltMesh = (polys: { outer: Poly; holes: Poly[] }[], hf: (x: number, y: number) => number, step: number, mat: THREE.Material = this.mats.felt) => {
      // triangulate, then split long triangles so a ramp's surface can bend with its height
      const pos: number[] = [];
      for (const e of polys) {
        const outer = dense(e.outer, step);
        const holes = e.holes.map((ho) => dense(ho, step));
        const all = [...outer, ...holes.flat()];
        for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(outer, holes)) {
          const [a, b, c] = [all[i], all[j], all[k]];
          const ccw = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0;
          const tri = ccw ? [a, b, c] : [a, c, b];
          for (const q of tri) pos.push(q.x, hf(q.x, q.y), -q.y);
        }
      }
      const g = new THREE.BufferGeometry();
      const P = new Float32Array(pos);
      g.setAttribute("position", new THREE.BufferAttribute(P, 3));
      const uv = new Float32Array((P.length / 3) * 2);
      const col = new Float32Array(P.length);
      for (let i = 0; i < P.length / 3; i++) {
        uv[i * 2] = P[i * 3];
        uv[i * 2 + 1] = -P[i * 3 + 2];
        const v = shade(P[i * 3 + 1]);
        col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = v;
      }
      g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.receiveShadow = true;
      this.scene.add(m);
    };
    // where a ramp's height is between lo and hi: strips across its sloped stretches (and whole flat stretches)
    const TOL = 0.15;
    const band = (pc: Piece, lo: number, hi: number): Poly[] => {
      const out: Poly[] = [];
      const hw = (pc.w ?? 3.2) / 2 + RAIL_W + 0.2;
      for (let i = 0; i + 1 < pc.pts.length; i++) {
        const [ax, ay, ha = 0] = pc.pts[i];
        const [bx, by, hb = 0] = pc.pts[i + 1];
        const L = Math.hypot(bx - ax, by - ay) || 1;
        let t0: number, t1: number;
        if (Math.abs(hb - ha) < 1e-9) {
          if (ha < lo - TOL || ha > hi + TOL) continue;
          t0 = -0.6;
          t1 = L + 0.6;
        } else {
          const ta = ((lo - TOL - ha) / (hb - ha)) * L;
          const tb = ((hi + TOL - ha) / (hb - ha)) * L;
          t0 = Math.max(-0.6, Math.min(ta, tb));
          t1 = Math.min(L + 0.6, Math.max(ta, tb));
          if (t1 <= t0) continue;
        }
        const ux = (bx - ax) / L;
        const uy = (by - ay) / L;
        const at = (u: number, v: number) => ({ X: Math.round((ax + ux * u - uy * v) * S), Y: Math.round((ay + uy * u + ux * v) * S) });
        out.push([at(t0, -hw), at(t1, -hw), at(t1, hw), at(t0, hw)]);
      }
      return out;
    };
    const zr = (pc: Piece) => {
      const zs = pc.pts.map((q) => q[2] ?? 0);
      return [Math.min(...zs), Math.max(...zs)];
    };
    // what a level or ramp joins without a rail: the parts of its neighbours at the same height there
    const joinsOf = (self: Piece[], z: [number, number], selfBand: (lo: number, hi: number) => Poly[]): Poly[] => {
      const out: Poly[] = [];
      for (const g of flat) {
        if (g.pcs === self) continue;
        if (g.z < z[0] - TOL || g.z > z[1] + TOL) continue;
        out.push(...clip(inn(g.pcs), selfBand(g.z, g.z), ClipperLib.ClipType.ctIntersection).map((e) => e.outer));
      }
      for (const q of ramps) {
        if (self.length === 1 && self[0] === q) continue;
        const [qlo, qhi] = zr(q);
        if (qhi < z[0] - TOL || qlo > z[1] + TOL) continue;
        const zone = clip(band(q, z[0], z[1]), selfBand(qlo, qhi), ClipperLib.ClipType.ctIntersection).map((e) => e.outer);
        if (zone.length) out.push(...clip(pieceOutline(q, (q.w ?? 3.2) / 2), zone, ClipperLib.ClipType.ctIntersection).map((e) => e.outer));
      }
      return out;
    };
    // Rails and rock walls come from the physics itself: walk round the edge of every surface (each level, each
    // ramp) and at each spot look at what's just beyond it. The same height there: no edge (a join). Higher: the
    // other surface's rock wall is the boundary (no rail here). Lower or nothing: a rail (unless it's a drop line)
    // and a rock wall down to the floor. Spots of this surface hidden under a higher one draw nothing.
    type Sheet = { polys: { outer: Poly; holes: Poly[] }[]; hf: (x: number, y: number) => number; flat: boolean; band?: number; lo?: number; hi?: number };
    const sheets: Sheet[] = [];
    for (const g of flat) {
      const hf = () => g.z;
      const inner = inn(g.pcs);
      // the green, less its chasms
      feltMesh(clip(inner, cuts, ClipperLib.ClipType.ctDifference), hf, 4);
      sheets.push({ polys: uni(inner), hf, flat: true });
      // a chasm's rock walls (no rail round a chasm)
      for (const e of clip(clip(inner, [], ClipperLib.ClipType.ctUnion).map((q) => q.outer), cuts, ClipperLib.ClipType.ctIntersection))
        for (const r of [e.outer, ...e.holes]) cliff(r, hf);
    }
    for (const pc of ramps) {
      const hf = rampH(pc);
      const hw = (pc.w ?? 3.2) / 2;
      const inner = pieceOutline(pc, hw);
      // where it lies inside a level or ramp it joins, that surface is drawn (no two greens fighting there)
      const mouths = joinsOf([pc], zr(pc) as [number, number], (lo, hi) => band(pc, lo, hi));
      feltMesh(clip(inner, mouths, ClipperLib.ClipType.ctDifference), hf, 0.5, this.rampMat());
      sheets.push({ polys: uni(inner), hf, flat: false });
    }
    // Kerbs come from one outline per level: the level plus every part of a ramp near its height, merged, so a kerb
    // running past a ramp's foot, a turn or a mesa corner is one continuous line, never two pieces meeting with a
    // step. (Each surface's own outline only adds the thin seam rails where two of them merely touch.)
    const lvz = [...new Set(flat.map((g) => g.z))].sort((a, b) => a - b);
    lvz.forEach((zf, i) => {
      const lo = i ? (lvz[i - 1] + zf) / 2 : -1e3;
      const hi = i + 1 < lvz.length ? (zf + lvz[i + 1]) / 2 : 1e3;
      const parts: Poly[] = inn(flat.filter((g) => g.z === zf).flatMap((g) => g.pcs));
      for (const pc of ramps) {
        const [a, b] = zr(pc);
        if (b < lo - TOL || a > hi + TOL) continue;
        parts.push(...clip(pieceOutline(pc, (pc.w ?? 3.2) / 2), band(pc, lo, hi), ClipperLib.ClipType.ctIntersection).map((e) => e.outer));
      }
      sheets.push({ polys: uni(parts), hf: () => zf, flat: true, band: hi + TOL + 0.01, lo, hi });
    });
    const nearDrop = (x: number, y: number) =>
      (h.drops ?? []).some((d) => {
        const ex = d.b.x - d.a.x;
        const ey = d.b.y - d.a.y;
        const l2 = ex * ex + ey * ey || 1;
        let t = ((x - d.a.x) * ex + (y - d.a.y) * ey) / l2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        return (d.a.x + ex * t - x) ** 2 + (d.a.y + ey * t - y) ** 2 < 0.35 * 0.35;
      });
    const railPos: number[] = [];
    const railUv: number[] = [];
    let railRun = 0;
    // levels holes have low red-and-white striped kerbs for borders (Shoaib, 14 Nov 2026), not tall rails
    const KERB = true;
    // (Hedgerow Park's hedges stand a little taller and thicker)
    const RH = this.theme === "garden" ? 0.32 : KERB ? 0.15 : RAIL_H;
    const wallPos: number[] = [];
    const wallUv: number[] = [];
    const bot = this.floorY - 0.25;
    const LT = 0.2;
    const kerbPos: number[] = [];
    const kerbUv: number[] = [];
    let kerbRun = 0;
    const inPolys = (polys: { outer: Poly; holes: Poly[] }[], x: number, y: number) =>
      polys.some((e) => ClipperLib.Clipper.PointInPolygon({ X: Math.round(x * S), Y: Math.round(y * S) }, e.outer) !== 0 && !e.holes.some((ho) => ClipperLib.Clipper.PointInPolygon({ X: Math.round(x * S), Y: Math.round(y * S) }, ho) === 1));
    const inLevel = (z: number, x: number, y: number) => sheets.some((q) => q.band !== undefined && z >= q.lo! && z < q.hi! && inPolys(q.polys, x, y));
    for (const sh of sheets) {
      const inside = (x: number, y: number) =>
        sh.polys.some((e) => ClipperLib.Clipper.PointInPolygon({ X: Math.round(x * S), Y: Math.round(y * S) }, e.outer) !== 0 && !e.holes.some((ho) => ClipperLib.Clipper.PointInPolygon({ X: Math.round(x * S), Y: Math.round(y * S) }, ho) === 1));
      for (const e of sh.polys)
        for (const ring1 of [e.outer, ...e.holes]) {
          const isHole = ring1 !== e.outer;
          // the ring's own corners (straight sides stay straight), tiny sides and near-straight kinks cleaned away
          const ring0 = ClipperLib.Clipper.CleanPolygon(ring1, 0.012 * S) as Poly;
          const ring: { x: number; y: number }[] = [];
          for (const q of ring0) {
            const v = { x: q.X / S, y: q.Y / S };
            const l = ring[ring.length - 1];
            if (!l || Math.hypot(v.x - l.x, v.y - l.y) > 0.03) ring.push(v);
          }
          if (ring.length > 2 && Math.hypot(ring[0].x - ring[ring.length - 1].x, ring[0].y - ring[ring.length - 1].y) < 0.03) ring.pop();
          const m = ring.length;
          if (m < 3) continue;
          // one outward normal per side, from the ring's turning direction (never a guess per side, so a short side
          // in a tight corner can't flip and throw a spike)
          let area = 0;
          for (let k = 0; k < m; k++) {
            const p = ring[k];
            const q = ring[(k + 1) % m];
            area += p.x * q.y - q.x * p.y;
          }
          // right of travel is outside for an anticlockwise outline (a hole's ring has the surface outside it);
          // checked once on the ring's longest side
          let sgn = (area > 0) !== isHole ? 1 : -1;
          {
            let kl = 0;
            let ll = 0;
            for (let k = 0; k < m; k++) {
              const l = Math.hypot(ring[(k + 1) % m].x - ring[k].x, ring[(k + 1) % m].y - ring[k].y);
              if (l > ll) {
                ll = l;
                kl = k;
              }
            }
            const p = ring[kl];
            const q = ring[(kl + 1) % m];
            const nx = (sgn * (q.y - p.y)) / ll;
            const ny = (-sgn * (q.x - p.x)) / ll;
            // well clear of the edge (the cleaned ring can sit a hair inside the true outline)
            if (ll > 0.8 && inside((p.x + q.x) / 2 + nx * 0.3, (p.y + q.y) / 2 + ny * 0.3) && !inside((p.x + q.x) / 2 - nx * 0.3, (p.y + q.y) / 2 - ny * 0.3)) sgn = -sgn;
          }
          const sideN = ring.map((p, k) => {
            const q = ring[(k + 1) % m];
            const L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
            return [(sgn * (q.y - p.y)) / L, (-sgn * (q.x - p.x)) / L];
          });
          // spots along the edge, about every 0.1, each knowing its side
          type Spot = { x: number; y: number; z: number; w: number; side: number; corner: boolean; kind: number };
          const spots: Spot[] = [];
          for (let k = 0; k < m; k++) {
            const p = ring[k];
            const q = ring[(k + 1) % m];
            const L = Math.hypot(q.x - p.x, q.y - p.y);
            const n = Math.max(1, Math.ceil(L / 0.1));
            for (let j = 0; j < n; j++) spots.push({ x: p.x + ((q.x - p.x) * j) / n, y: p.y + ((q.y - p.y) * j) / n, z: 0, w: 0.3, side: k, corner: j === 0, kind: 0 });
          }
          const N = spots.length;
          // what each spot is: 0 nothing, 1 rail + wall, 2 wall only (a drop line)
          for (const sp of spots) {
            const [nx, ny] = sideN[sp.side];
            // judged a little along the side, never right on a corner
            const lvl = sh.band !== undefined;
            const zi = topAt(h, sp.x - nx * 0.06, sp.y - ny * 0.06);
            const z = lvl ? topAt(h, sp.x - nx * 0.06, sp.y - ny * 0.06, sh.band) : sh.hf(sp.x, sp.y);
            sp.z = z;
            if (z === -Infinity || zi > z + 0.02) continue;
            const zo = topAt(h, sp.x + nx * 0.25, sp.y + ny * 0.25);
            if (zo > z - LT) {
              // (seams are the surfaces' own outlines' job; the level outlines draw everything else)
              if (lvl) continue;
              if (zo > z + LT) continue;
              // about the same height beyond: open only where the next surface overlaps this one (a real join).
              // Two surfaces that merely touch side by side are a wall to the ball: one thin rail on the line
              // (drawn by the lower one, or the level when they're level)
              if (nearestAt(h, sp.x + nx * 0.05, sp.y + ny * 0.05, zo).d < -BALL_R) continue;
              if (zo > z + 1e-3 || (Math.abs(zo - z) <= 1e-3 && !sh.flat)) continue;
              sp.kind = 3;
              continue;
            }
            // a surface's own edge over a lower one inside its level's outline (a ramp hugging a mesa, merged into
            // one outline there): the level outline has no edge here, so this surface draws it
            if (!lvl && !inLevel(z, sp.x + nx * 0.25, sp.y + ny * 0.25)) continue;
            sp.kind = nearDrop(sp.x, sp.y) ? 2 : 1;
            // another surface close beyond a narrow gap (a mesa corner beside a ramp): the kerb only reaches halfway,
            // so the two kerbs meet without running through each other
            for (let d = 0.3; d <= 0.62; d += 0.08)
              if (topAt(h, sp.x + nx * d, sp.y + ny * d) > z - LT) {
                sp.w = Math.max(0.08, d / 2 - 0.02);
                break;
              }
          }
          // no flicker: a run shorter than about half a unit takes its neighbours' kind
          for (let pass = 0; pass < 3; pass++) {
            let i0 = 0;
            while (i0 < N && spots[i0].kind === spots[(i0 - 1 + N) % N].kind) i0++;
            if (i0 >= N) break;
            const runs: [number, number][] = [];
            let st = i0;
            for (let c = 1; c <= N; c++) {
              const i = (i0 + c) % N;
              if (c === N || spots[i].kind !== spots[st % N].kind) {
                runs.push([st, c - (st - i0)]);
                st = i0 + c;
              }
            }
            let changed = false;
            for (let r = 0; r < runs.length; r++) {
              const [s0, len] = runs[r];
              if (len >= 12 || runs.length < 2) continue;
              const before = spots[(s0 - 1 + N) % N].kind;
              const after = spots[(s0 + len) % N].kind;
              // a stub shorter than about a unit takes the kind of its longer neighbour (no hooks round corners)
              const lb = runs[(r - 1 + runs.length) % runs.length][1];
              const la = runs[(r + 1) % runs.length][1];
              const to = before === after ? before : lb >= la ? before : after;
              if (to === spots[s0 % N].kind) continue;
              for (let c = 0; c < len; c++) spots[(s0 + c) % N].kind = to;
              changed = true;
            }
            if (!changed) break;
          }
          // kerb widths change gently along the edge (no twisted pieces where a gap narrows)
          {
            const w0 = spots.map((q) => q.w);
            for (let i = 0; i < N; i++) {
              let w = w0[i];
              for (let d = -4; d <= 4; d++) w = Math.min(w, w0[(i + d + N) % N] + Math.abs(d) * 0.03);
              spots[i].w = w;
            }
          }
          // the offset direction at each spot: the side's normal, mitred at corners
          const dirAt = (i: number): [number, number, number] => {
            const sp = spots[i];
            const b = sideN[sp.side];
            if (!sp.corner) return [b[0], b[1], 1];
            const a = sideN[(sp.side - 1 + m) % m];
            let x = a[0] + b[0];
            let y = a[1] + b[1];
            const l = Math.hypot(x, y);
            if (l < 1e-3) return [b[0], b[1], 1];
            x /= l;
            y /= l;
            const c = Math.max(0.7, x * b[0] + y * b[1]);
            return [x, y, 1 / c];
          };
          // walk each run of edge: straight pieces between corners (and every unit along long sides, for the height)
          let i0 = 0;
          while (i0 < N && spots[i0].kind === spots[(i0 - 1 + N) % N].kind) i0++;
          if (i0 >= N) i0 = 0;
          let c = 0;
          while (c < N) {
            const k0 = spots[(i0 + c) % N].kind;
            let len = 1;
            while (c + len < N && spots[(i0 + c + len) % N].kind === k0) len++;
            if (k0) {
              const idx: number[] = [];
              let lastPick = -99;
              for (let j = 0; j <= len; j++) {
                const ii = (i0 + c + j) % N;
                if (j === 0 || j === len || spots[ii].corner || j - lastPick >= 10) {
                  idx.push(ii);
                  lastPick = j;
                }
              }
              const rail = k0 === 1 || k0 === 3;
              const seam = k0 === 3;
              const off = rail ? (this.theme === "garden" ? 0.4 : KERB ? 0.3 : RAIL_W) : 0;
              // a seam's rail is thin and sits on the line itself (the ball meets it there from either side)
              const rIn = seam ? -0.07 : 0;
              const rOut = seam ? 0.07 : off;
              const pts = idx.map((ii, j) => {
                const sp = spots[ii];
                // a run's ends sit square on their own side, corners inside it are mitred
                const [dx, dy, sc] = j === 0 || j === idx.length - 1 ? [...sideN[j === 0 ? sp.side : spots[(ii - 1 + N) % N].side], 1] : dirAt(ii);
                // a run's far end is the next run's first spot: it keeps this run's height
                const zz = j === idx.length - 1 && len < N ? spots[(ii - 1 + N) % N].z : Number.isFinite(sp.z) ? sp.z : spots[(ii - 1 + N) % N].z;
                return { x: sp.x, y: sp.y, z: zz, w: sp.w, dx: dx * sc, dy: dy * sc };
              });
              for (let j = 0; j + 1 < pts.length; j++) {
                const pa = pts[j];
                const pb = pts[j + 1];
                const ta = pa.z - (rail ? 0.3 : 0.02);
                const tb = pb.z - (rail ? 0.3 : 0.02);
                if (k0 === 2) {
                  // a drop line gets a striped kerb along its lip, so the open edge reads as meant
                  const ka = [pa.x - pa.dx * 0.2, pa.y - pa.dy * 0.2];
                  const kb = [pb.x - pb.dx * 0.2, pb.y - pb.dy * 0.2];
                  const v0 = kerbRun / 0.9;
                  kerbRun += Math.hypot(pb.x - pa.x, pb.y - pa.y);
                  const v1 = kerbRun / 0.9;
                  const za2 = pa.z + 0.02;
                  const zb2 = pb.z + 0.02;
                  kerbPos.push(pa.x, za2, -pa.y, pb.x, zb2, -pb.y, kb[0], zb2, -kb[1], pa.x, za2, -pa.y, kb[0], zb2, -kb[1], ka[0], za2, -ka[1]);
                  kerbUv.push(v0, 0, v1, 0, v1, 1, v0, 0, v1, 1, v0, 1);
                }
                if (!seam) {
                // the rock wall stands right on the edge, where a ball below meets it (the kerb overhangs it)
                const wa = [pa.x, pa.y];
                const wb = [pb.x, pb.y];
                wallPos.push(wa[0], bot, -wa[1], wb[0], bot, -wb[1], wb[0], tb, -wb[1], wa[0], bot, -wa[1], wb[0], tb, -wb[1], wa[0], ta, -wa[1]);
                const u0 = (pa.x + pa.y) / 6;
                const u1 = u0 + Math.hypot(pb.x - pa.x, pb.y - pa.y) / 6;
                wallUv.push(u0, bot / 6, u1, bot / 6, u1, tb / 6, u0, bot / 6, u1, tb / 6, u0, ta / 6);
                }
                if (!rail) continue;
                const A = [pa.x + pa.dx * rIn, pa.z - 0.3, -(pa.y + pa.dy * rIn)];
                const B = [pa.x + pa.dx * rIn, pa.z + RH, -(pa.y + pa.dy * rIn)];
                const ra = seam ? rOut : Math.min(rOut, pa.w);
                const rb = seam ? rOut : Math.min(rOut, pb.w);
                const C = [pa.x + pa.dx * ra, pa.z + RH, -(pa.y + pa.dy * ra)];
                const Dd = [pa.x + pa.dx * ra, pa.z - 0.3, -(pa.y + pa.dy * ra)];
                const A2 = [pb.x + pb.dx * rIn, pb.z - 0.3, -(pb.y + pb.dy * rIn)];
                const B2 = [pb.x + pb.dx * rIn, pb.z + RH, -(pb.y + pb.dy * rIn)];
                const C2 = [pb.x + pb.dx * rb, pb.z + RH, -(pb.y + pb.dy * rb)];
                const D2 = [pb.x + pb.dx * rb, pb.z - 0.3, -(pb.y + pb.dy * rb)];
                for (const [p1, p2, p3, p4] of [
                  [A, A2, B2, B],
                  [B, B2, C2, C],
                  [C, C2, D2, Dd],
                  [Dd, D2, A2, A],
                ])
                  railPos.push(...p1, ...p2, ...p3, ...p1, ...p3, ...p4);
                const ru0 = railRun / 0.9;
                railRun += Math.hypot(pb.x - pa.x, pb.y - pa.y);
                const ru1 = railRun / 0.9;
                for (let f = 0; f < 4; f++) railUv.push(ru0, 0, ru1, 0, ru1, 1, ru0, 0, ru1, 1, ru0, 1);
                // end caps where the rail stops
                if (j === 0 && len < N) {
                  railPos.push(...A, ...B, ...C, ...A, ...C, ...Dd);
                  railUv.push(ru0, 0, ru0, 1, ru0, 1, ru0, 0, ru0, 1, ru0, 0);
                }
                if (j + 2 === pts.length && len < N) {
                  railPos.push(...A2, ...D2, ...C2, ...A2, ...C2, ...B2);
                  railUv.push(ru1, 0, ru1, 0, ru1, 1, ru1, 0, ru1, 1, ru1, 1);
                }
              }
            }
            c += len;
          }
        }
    }
    if (railPos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(railPos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(railUv, 2));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, KERB ? this.kerbMat() : this.railLv());
      m.castShadow = true;
      m.receiveShadow = true;
      this.scene.add(m);
    }
    if (kerbPos.length) {
      const cv = document.createElement("canvas");
      cv.width = 64;
      cv.height = 8;
      const cx = cv.getContext("2d")!;
      const garden = this.theme === "garden";
      cx.fillStyle = this.theme === "neon" ? "#2be4ff" : garden ? "#d6cfbd" : "#f4efe6";
      cx.fillRect(0, 0, 64, 8);
      cx.fillStyle = this.theme === "neon" ? "#ff3fb4" : garden ? "#bdb5a1" : this.theme === "frost" ? "#3d8fd6" : "#d8452f";
      cx.fillRect(0, 0, garden ? 30 : 32, 8);
      const tex = new THREE.CanvasTexture(cv);
      tex.wrapS = THREE.RepeatWrapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(kerbPos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(kerbUv, 2));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
      m.receiveShadow = true;
      this.scene.add(m);
    }
    if (wallPos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(wallPos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(wallUv, 2));
      g.computeVertexNormals();
      (this.mats.base as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
      const m = new THREE.Mesh(g, this.mats.base);
      m.receiveShadow = true;
      this.scene.add(m);
    }
    void cliff;
    void extrude;
    return allInner;
  }

  private buildHole(h: Hole, index: number) {
    const inner: Poly[] = [];
    if (h.levels) inner.push(...this.buildLevels(h));
    else this.buildFlat(h, inner);
    this.buildHoleRest(h, index, inner);
  }

  private buildFlat(h: Hole, inner: Poly[]) {
    const outer: Poly[] = [];
    const baseP: Poly[] = [];
    for (const pc of h.pieces) {
      const hw = (pc.w ?? 3.2) / 2;
      inner.push(...pieceOutline(pc, hw));
      const o = pieceOutline(pc, hw + RAIL_W);
      outer.push(...o);
      if (pc.kind !== "bridge") baseP.push(...o);
    }
    // chasms are cut out of the felt, the rail and the island (their bridges are left, under the planks)
    const cuts = chasmCuts(h);
    const ring = clip(outer, [...inner, ...cuts], ClipperLib.ClipType.ctDifference);
    const rail = new THREE.Mesh(lifted(h, ring, RAIL_H + 0.3, -0.3), this.mats.rail);
    this.add(rail);
    if (baseP.length) {
      // the island's sides: walls from the water up to just under the green (no top, so nothing pokes through);
      // round a chasm they are its rock walls going down
      for (const e of clip(baseP, cuts, cuts.length ? ClipperLib.ClipType.ctDifference : ClipperLib.ClipType.ctUnion))
        for (const ring of [e.outer, ...e.holes]) this.add(this.wall(h, dense(ring, 0.3)));
    }
    // the playing surface: a fine grid following the heights, cut to the inside of the rails
    // the wide fields of Neon City and Canyon Mesas are mostly flat: a coarser grid keeps the build quick on phones
    const cell = this.theme === "neon" ? 0.45 : this.theme === "canyon" || this.theme === "frost" ? 0.5 : 0.3;
    const nearCut = (cx: number, cy: number) =>
      (h.chasms ?? []).some((ch) => {
        const [ux, uy] = dirDeg(ch.deg ?? 0);
        const lu = (cx - ch.x) * ux + (cy - ch.y) * uy;
        const ln = -(cx - ch.x) * uy + (cy - ch.y) * ux;
        return Math.abs(lu) < ch.hx + cell && Math.abs(ln) < ch.hy + cell;
      });
    const groups: Record<string, number[]> = { felt: [], bridge: [], ice: [] };
    const nx = Math.ceil((h.maxX - h.minX) / cell) + 1;
    const ny = Math.ceil((h.maxY - h.minY) / cell) + 1;
    for (let r = 0; r < ny; r++)
      for (let c = 0; c < nx; c++) {
        const x0 = h.minX + c * cell;
        const y0 = h.minY + r * cell;
        const cx = x0 + cell / 2;
        const cy = y0 + cell / 2;
        const n = nearest(h, cx, cy);
        if (n.d > cell * 0.75) continue;
        const arr = groups.felt;
        const lift = (x: number, y: number) => [x, heightAt(h, x, y), -y];
        const cut = cuts.length > 0 && nearCut(cx, cy);
        if (n.d < -cell * 0.75 && !cut) {
          // wholly inside: one square
          const [a, b, cc, d] = [
            [x0, y0],
            [x0 + cell, y0],
            [x0 + cell, y0 + cell],
            [x0, y0 + cell],
          ].map(([x, y]) => lift(x, y));
          arr.push(...a, ...b, ...cc, ...a, ...cc, ...d);
          continue;
        }
        // on the edge: the square cut exactly to the inside of the rails (no grass pokes through a rail)
        const sq: Poly = [
          { X: Math.round(x0 * S), Y: Math.round(y0 * S) },
          { X: Math.round((x0 + cell) * S), Y: Math.round(y0 * S) },
          { X: Math.round((x0 + cell) * S), Y: Math.round((y0 + cell) * S) },
          { X: Math.round(x0 * S), Y: Math.round((y0 + cell) * S) },
        ];
        let pieces = clip([sq], inner, ClipperLib.ClipType.ctIntersection);
        if (cut) pieces = clip(pieces.map((e) => e.outer), cuts, ClipperLib.ClipType.ctDifference);
        for (const e of pieces) {
          const pts = e.outer.map((q) => new THREE.Vector2(q.X / S, q.Y / S));
          if (pts.length < 3) continue;
          for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(pts, [])) {
            // keep every triangle facing up (counter-clockwise in game x/y, like the squares)
            const [a, b, c] = [pts[i], pts[j], pts[k]];
            const ccw = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0;
            const [p1, p2, p3] = ccw ? [a, b, c] : [a, c, b];
            arr.push(...lift(p1.x, p1.y), ...lift(p2.x, p2.y), ...lift(p3.x, p3.y));
          }
        }
      }
    for (const k of Object.keys(groups)) {
      if (!groups[k].length) continue;
      const g = new THREE.BufferGeometry();
      const pos = new Float32Array(groups[k]);
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const uv = new Float32Array((pos.length / 3) * 2);
      for (let i = 0; i < pos.length / 3; i++) {
        uv[i * 2] = pos[i * 3];
        uv[i * 2 + 1] = -pos[i * 3 + 2];
      }
      g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      // shade by height so hills and dips show: lower is a little darker, higher a little lighter
      const hs = h.segs.flatMap((sg) => [sg.ha, sg.hb]);
      const lo = Math.min(...hs);
      const span = Math.max(...hs) - lo;
      const col = new Float32Array(pos.length);
      for (let i = 0; i < pos.length / 3; i++) {
        const t = span > 0 ? (pos[i * 3 + 1] - lo) / span : 1;
        const v = 0.74 + 0.3 * t;
        col[i * 3] = v;
        col[i * 3 + 1] = v;
        col[i * 3 + 2] = v;
      }
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, this.mats[k]);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }
  }

  private buildHoleRest(h: Hole, index: number, inner: Poly[]) {
    // planks (bridges) and wet planks (the slick dock): exact shapes on top of the grid, so their edge with the
    // green is a clean line, not grid steps. Where a green's rounded end overlaps them, the green shows.
    const feltP = h.pieces.filter((pc) => (pc.kind ?? "felt") === "felt").flatMap((pc) => pieceOutline(pc, (pc.w ?? 3.2) / 2));
    for (const kind of ["bridge", "ice"] as const) {
      const ps = h.pieces.filter((pc) => pc.kind === kind).flatMap((pc) => pieceOutline(pc, (pc.w ?? 3.2) / 2));
      if (!ps.length) continue;
      const m = new THREE.Mesh(lifted(h, clip(ps, feltP, ClipperLib.ClipType.ctDifference), 0.004, 0.004), this.mats[kind]);
      m.receiveShadow = true;
      this.scene.add(m);
      if (kind === "bridge") {
        // stilts under the planks, below the deck and the greens
        for (const sg of h.segs.filter((q) => q.kind === "bridge"))
          for (let t = 0.6; t < sg.len; t += 2.2)
            for (const side of [-1, 1]) {
              const px = sg.ax + sg.ux * t - sg.uy * side * (sg.hw + 0.1);
              const py = sg.ay + sg.uy * t + sg.ux * side * (sg.hw + 0.1);
              const st = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.2, 6), this.mats.wood);
              st.position.copy(W3(px, py, -0.92));
              this.add(st);
            }
      }
    }
    // tee mat, cup and flag
    const tee = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.8), this.mats.tee);
    tee.position.copy(W3(h.tee.x, h.tee.y, heightAt(h, h.tee.x, h.tee.y) + 0.005));
    this.add(tee, false);
    const ch = heightAt(h, h.cup.x, h.cup.y);
    // the cup follows the ground under it, so a cup at the bottom of a bowl isn't buried by the felt around it
    const cg = new THREE.CircleGeometry(CUP_R, 28);
    cg.rotateX(-Math.PI / 2);
    const cp = cg.attributes.position;
    for (let k = 0; k < cp.count; k++) {
      const x = h.cup.x + cp.getX(k);
      const y = h.cup.y - cp.getZ(k);
      cp.setY(k, heightAt(h, x, y) - ch + 0.03);
    }
    cg.computeVertexNormals();
    const cup = new THREE.Mesh(cg, this.mats.cup);
    cup.position.copy(W3(h.cup.x, h.cup.y, ch));
    this.add(cup, false);
    this.cups.push(cup);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.2, 8), this.mats.white);
    pole.position.copy(W3(h.cup.x, h.cup.y, ch + 1.1));
    this.add(pole);
    const flagT = canvasTex(
      128,
      80,
      (g) => {
        g.fillStyle = "#ff4f5e";
        g.fillRect(0, 0, 128, 80);
        g.fillStyle = "#fff";
        g.font = "900 54px system-ui, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(String(index + 1), 64, 44);
      },
      false,
    );
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.6), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide }));
    flag.position.copy(W3(h.cup.x + 0.48, h.cup.y, ch + 1.9));
    this.add(flag);
    // bumpers: a dark foot, a glossy body with a rubber band round it where the ball strikes, and a domed cap
    // that lights up when hit (its own material, so each one flashes on its own)
    for (const p of h.posts ?? []) {
      const g = new THREE.Group();
      const body = new THREE.Group();
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(POST_R * 1.08, POST_R * 1.22, 0.07, 24), this.mats.bumperFoot ?? this.mats.wood);
      foot.position.y = 0.035;
      const a = new THREE.Mesh(new THREE.CylinderGeometry(POST_R * 0.96, POST_R, 0.34, 24), this.mats.post);
      a.position.y = 0.24;
      const band = new THREE.Mesh(new THREE.TorusGeometry(POST_R + 0.012, 0.045, 10, 28), this.mats.postRing);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.2;
      const capMat = new THREE.MeshStandardMaterial({ color: this.bumperCap, emissive: this.bumperCap, emissiveIntensity: 0.25, roughness: 0.25, metalness: 0.1 });
      this.disposables.push(capMat);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(POST_R * 0.98, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
      cap.scale.y = 0.5;
      cap.position.y = 0.41;
      const pip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), this.mats.white);
      pip.position.y = 0.55;
      body.add(a, band, cap, pip);
      g.add(foot, body);
      g.position.copy(W3(p.x, p.y, heightAt(h, p.x, p.y)));
      this.add(g);
      this.postFx.push({ g: body, cap: capMat, x: p.x, y: p.y, hi: index, pulse: 0, cool: 0, nx: 0, ny: 0 });
    }
    // sand and ponds: only the part inside the rails (a trap on a corner never spills over the rail)
    const disc = (x: number, y: number, r: number): Poly => {
      const out: Poly = [];
      for (let k = 0; k < 64; k++) out.push({ X: Math.round((x + Math.cos((k / 64) * Math.PI * 2) * r) * S), Y: Math.round((y + Math.sin((k / 64) * Math.PI * 2) * r) * S) });
      return out;
    };
    const inside = (x: number, y: number, r: number) => clip([disc(x, y, r)], inner, ClipperLib.ClipType.ctIntersection);
    for (const c of h.sand ?? []) {
      if (this.theme === "neon") {
        const m = new THREE.Mesh(lifted(h, inside(c.x, c.y, c.r), 0.004, 0.01), this.mats.sand);
        m.receiveShadow = true;
        this.scene.add(m);
      } else this.addTrap(h, c.x, c.y, c.r, inner);
    }
    for (const c of h.ponds ?? []) {
      const rim = new THREE.Mesh(lifted(h, inside(c.x, c.y, c.r + 0.12), 0.004, 0.011), this.mats.pondRim);
      const w = new THREE.Mesh(lifted(h, inside(c.x, c.y, c.r), 0.004, 0.014), this.mats.pond);
      rim.receiveShadow = w.receiveShadow = true;
      this.scene.add(rim, w);
    }
    for (const p of h.padsC) {
      // a fan of points, each at the height of the green under it, so a pad on a slope lies flat on it
      const seg = 40;
      const pos: number[] = [];
      const uv: number[] = [];
      const ang = Math.atan2(p.uy, p.ux);
      const at = (k: number) => {
        const a = (k / seg) * Math.PI * 2;
        const x = p.x + Math.cos(a) * p.r;
        const y = p.y + Math.sin(a) * p.r;
        // texture: arrows point along the pad's direction
        const u = 0.5 + 0.5 * Math.cos(a - ang);
        const v = 0.5 + 0.5 * Math.sin(a - ang);
        return { x, y, u, v };
      };
      const ch = heightAt(h, p.x, p.y) + 0.016;
      for (let k = 0; k < seg; k++) {
        const a = at(k);
        const b = at(k + 1);
        pos.push(p.x, ch, -p.y, a.x, heightAt(h, a.x, a.y) + 0.016, -a.y, b.x, heightAt(h, b.x, b.y) + 0.016, -b.y);
        uv.push(0.5, 0.5, a.u, a.v, b.u, b.v);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, this.mats.pad);
      m.receiveShadow = true;
      this.scene.add(m);
    }
    // windmills: a mill house over the lane. Its walls either side of the tunnel are the physics' two blocks;
    // a beam over the tunnel, a gabled roof, and four sails on the tee side that sweep down across the tunnel
    // mouth (a sail is down exactly when the physics closes the gap).
    for (const [mk, m] of h.millsC.entries()) {
      const g = new THREE.Group();
      const hh = heightAt(h, m.x, m.y);
      const width = m.gap + m.side * 2;
      const D = 1.1;
      const wallH = 1.45;
      for (const sgn of [-1, 1]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(D, wallH, m.side), this.mats.cream);
        side.position.set(0, wallH / 2, sgn * (m.gap / 2 + m.side / 2));
        g.add(side);
        // dark wood corner posts
        const post = new THREE.Mesh(new THREE.BoxGeometry(D + 0.04, wallH, 0.1), this.mats.wood);
        post.position.set(0, wallH / 2, sgn * (width / 2 - 0.05));
        g.add(post);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(D, wallH - 0.75, m.gap), this.mats.cream);
      beam.position.set(0, 0.75 + (wallH - 0.75) / 2, 0);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(D + 0.04, 0.1, m.gap + 0.1), this.mats.wood);
      lintel.position.set(0, 0.78, 0);
      g.add(beam, lintel);
      // gabled roof: a triangle extruded across the lane
      const tri = new THREE.Shape();
      tri.moveTo(-D / 2 - 0.15, 0);
      tri.lineTo(D / 2 + 0.15, 0);
      tri.lineTo(0, 0.85);
      tri.closePath();
      const rg = new THREE.ExtrudeGeometry(tri, { depth: width + 0.24, bevelEnabled: false });
      rg.translate(0, 0, -(width + 0.24) / 2);
      const roof = new THREE.Mesh(rg, this.mats.red);
      roof.position.y = wallH;
      g.add(roof);
      // a little round window in the gable
      const win = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), new THREE.MeshStandardMaterial({ color: "#2f6fae" }));
      win.rotation.y = -Math.PI / 2;
      win.position.set(-D / 2 - 0.16, wallH + 0.3, 0);
      g.add(win);
      // the sails on the tee-side face
      const sails = new THREE.Group();
      sails.position.set(-SAIL_OFF, 1.62, 0);
      const sailLen = 1.45;
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Group();
        const spar = new THREE.Mesh(new THREE.BoxGeometry(0.06, sailLen + 0.1, 0.07), this.mats.wood);
        spar.position.y = -(sailLen + 0.1) / 2;
        const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.03, sailLen * 0.85, m.gap * 0.85), this.mats.white);
        cloth.position.set(-0.02, -sailLen * 0.62, 0);
        arm.add(spar, cloth);
        arm.rotation.x = (i * Math.PI) / 2;
        sails.add(arm);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 14), this.mats.red);
      hub.rotation.z = Math.PI / 2;
      sails.add(hub);
      g.add(sails);
      // local x runs along the fairway (towards the cup): turn the group so it matches (ux, uy)
      g.rotation.y = Math.atan2(m.uy, m.ux);
      g.position.copy(W3(m.x, m.y, hh));
      this.add(g);
      this.mills.push({ m, sails, hi: index, k: mk });
    }
    for (const [vk, mv] of (h.movers ?? []).entries()) {
      if (mv.skin && mv.skin !== "log") {
        this.canyonMover(h, index, vk, mv);
        continue;
      }
      const log = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(mv.hy, mv.hy, mv.hx * 2, 16), this.mats.log);
      body.rotation.z = Math.PI / 2;
      log.add(body);
      for (const sgn of [-1, 1]) {
        const end = new THREE.Mesh(new THREE.CircleGeometry(mv.hy * 0.96, 16), this.mats.logEnd);
        end.rotation.y = (sgn * Math.PI) / 2;
        end.position.x = sgn * (mv.hx + 0.002);
        log.add(end);
      }
      this.add(log);
      this.movers.push({ m: mv, mesh: log, h: mv.hy, hi: index, k: vk, hole: h });
    }
    for (const tb of h.tubesC) {
      // the two hollow logs, exactly where the physics has them (solid, open at one end): the way in lies beyond
      // its opening at a; the way out lies behind its opening at b. Local +x of each group points from the
      // opening into the log.
      for (const [p, dx, dy] of [
        [tb.a, tb.vx, tb.vy],
        [tb.b, -tb.ux, -tb.uy],
      ] as [{ x: number; y: number }, number, number][]) {
        const hh = heightAt(h, p.x, p.y);
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(LOG_R, LOG_R, LOG_LEN, 20, 1, true), this.mats.logSide);
        body.rotation.z = Math.PI / 2;
        // the dark inside, seen through the opening
        const inside = new THREE.Mesh(new THREE.CylinderGeometry(LOG_R - 0.07, LOG_R - 0.07, LOG_LEN, 20, 1, true), this.mats.logInside);
        inside.rotation.z = Math.PI / 2;
        const back = new THREE.Mesh(new THREE.CircleGeometry(LOG_R, 20), this.mats.log);
        back.rotation.y = Math.PI / 2;
        back.position.x = LOG_LEN / 2;
        const rim = new THREE.Mesh(new THREE.RingGeometry(LOG_R - 0.08, LOG_R, 24), this.mats.logRim);
        rim.rotation.y = -Math.PI / 2;
        rim.position.x = -LOG_LEN / 2 - 0.001;
        g.add(body, inside, back, rim);
        g.rotation.y = Math.atan2(dy, dx);
        g.position.copy(W3(p.x + dx * (LOG_LEN / 2 + 0.02), p.y + dy * (LOG_LEN / 2 + 0.02), hh + LOG_R));
        this.add(g);
      }
    }
    // blocks: solid, exactly the physics' boxes, with a lit top edge
    for (const bk of h.blocks ?? []) {
      const [ux, uy] = dirDeg(bk.deg ?? 0);
      const hh = heightAt(h, bk.x, bk.y);
      const g = new THREE.Group();
      // Hedgerow Park's maze walls are clipped hedges, taller than a block
      const bh = this.theme === "garden" ? 0.75 : 0.55;
      const bg = new THREE.BoxGeometry(bk.hx * 2, bh, bk.hy * 2);
      // texture by size (a long hedge repeats its leaves, never stretches them)
      if (this.theme === "garden") worldUV(bg, 0.9);
      const body = new THREE.Mesh(bg, this.mats.block);
      body.position.y = bh / 2;
      body.castShadow = this.theme === "garden";
      const tg = new THREE.BoxGeometry(bk.hx * 2 + 0.02, 0.08, bk.hy * 2 + 0.02);
      if (this.theme === "garden") worldUV(tg, 0.9);
      const top = new THREE.Mesh(tg, this.mats.blockTop);
      top.position.y = bh;
      g.add(body, top);
      g.rotation.y = Math.atan2(uy, ux);
      g.position.copy(W3(bk.x, bk.y, hh));
      this.add(g);
    }
    // spinners: a hub and its arms (local +x = arm 0), turned each frame by spinAt
    for (const [sk, sp] of (h.spinners ?? []).entries()) {
      const hh = heightAt(h, sp.x, sp.y);
      const g = new THREE.Group();
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(HUB_R, HUB_R, 0.5, 20), this.mats.hub);
      hub.position.y = 0.25;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(HUB_R * 0.7, HUB_R * 0.7, 0.08, 20), this.mats.spin);
      cap.position.y = 0.52;
      g.add(hub, cap);
      const arms = sp.arms ?? 2;
      for (let k = 0; k < arms; k++) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(sp.len, 0.24, SPIN_HW * 2), this.mats.spin);
        const a = (k * Math.PI * 2) / arms;
        arm.position.set((Math.cos(a) * sp.len) / 2, 0.22, (-Math.sin(a) * sp.len) / 2);
        arm.rotation.y = a;
        g.add(arm);
      }
      g.position.copy(W3(sp.x, sp.y, hh));
      this.add(g);
      this.spinners.push({ sp, g, hi: index, k: sk });
    }
    if (this.theme === "canyon" || this.theme === "frost") this.canyonHole(h, inner);
    // Neon City: a soft beam of light up from each cup, to find it across the big fields
    if (this.theme === "neon") {
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.22, 7, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: "#ffd23c", transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, alphaMap: this.beamFade() }),
      );
      beam.position.copy(W3(h.cup.x, h.cup.y, heightAt(h, h.cup.x, h.cup.y) + 3.5));
      this.scene.add(beam);
    }
    const bx: THREE.Mesh[] = [];
    for (const q of h.boxes ?? []) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), this.mats.box);
      m.position.copy(W3(q.x, q.y, heightAt(h, q.x, q.y) + 0.7));
      m.castShadow = true;
      this.scene.add(m);
      bx.push(m);
    }
    this.boxes.push(bx);
  }

  private fade: THREE.Texture | null = null;
  private beamFade() {
    if (!this.fade)
      this.fade = canvasTex(
        4,
        64,
        (g) => {
          const gr = g.createLinearGradient(0, 0, 0, 64);
          gr.addColorStop(0, "#000");
          gr.addColorStop(1, "#fff");
          g.fillStyle = gr;
          g.fillRect(0, 0, 4, 64);
        },
        false,
      );
    return this.fade;
  }

  /** Neon City's surroundings: stars, a pale moon and a lit skyline far off on both sides (never near the course). */
  private buildSkyline() {
    const r = rnd(11);
    const top = this.course[this.course.length - 1].maxY + 40;
    const minX = Math.min(...this.course.map((h) => h.minX));
    const maxX = Math.max(...this.course.map((h) => h.maxX));
    const win = (hue: number) =>
      canvasTex(64, 128, (g) => {
        g.fillStyle = "#0a0a20";
        g.fillRect(0, 0, 64, 128);
        for (let y = 4; y < 128; y += 10)
          for (let x = 4; x < 64; x += 9)
            if (r() < 0.22) {
              g.fillStyle = r() < 0.15 ? `hsl(${hue},90%,65%)` : "#ffdcb0";
              g.globalAlpha = 0.5 + r() * 0.5;
              g.fillRect(x, y, 4, 6);
            }
        g.globalAlpha = 1;
      });
    const mats = [300, 190, 260].map((hue) => {
      const t = win(hue);
      t.repeat.set(2, 3);
      return new THREE.MeshStandardMaterial({ color: "#0c0a22", map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.45, roughness: 0.9 });
    });
    const box = new THREE.BoxGeometry(1, 1, 1);
    this.disposables.push(box);
    for (let y = -40; y < top; y += 7)
      for (const side of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          const w = 5 + r() * 7;
          const d = 5 + r() * 7;
          const hgt = 14 + r() * 34;
          const x = side < 0 ? minX - 26 - r() * 40 : maxX + 26 + r() * 40;
          const t = new THREE.Mesh(box, mats[Math.floor(r() * 3)]);
          t.scale.set(w, hgt, d);
          t.position.copy(W3(x, y + r() * 6, this.floorY + hgt / 2));
          this.scene.add(t);
        }
      }
    const sn = 500;
    const pos = new Float32Array(sn * 3);
    for (let i = 0; i < sn; i++) {
      const th = r() * Math.PI * 2;
      const ph = 0.08 + r() * 0.5 * Math.PI;
      pos.set([Math.cos(th) * Math.cos(ph) * 220, Math.sin(ph) * 200, Math.sin(th) * Math.cos(ph) * 220 - top / 2], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: "#dfe6ff", size: 1.4, sizeAttenuation: false, fog: false }));
    this.scene.add(stars);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ color: "#c9d6f5", fog: false }));
    moon.position.copy(W3(40, top + 160, 55));
    moon.lookAt(W3(0, top / 2, 0));
    this.scene.add(moon);
  }

  private wall(h: Hole, pts: THREE.Vector2[]): THREE.Mesh {
    const pos: number[] = [];
    const uv: number[] = [];
    const n = pts.length;
    let run = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const ha = heightAt(h, a.x, a.y) - 0.28;
      const hb = heightAt(h, b.x, b.y) - 0.28;
      const lo = this.floorY - 0.25;
      pos.push(a.x, lo, -a.y, b.x, lo, -b.y, b.x, hb, -b.y, a.x, lo, -a.y, b.x, hb, -b.y, a.x, ha, -a.y);
      // the cliff's rock bands run level round the mesa
      const u0 = run / 6;
      run += Math.hypot(b.x - a.x, b.y - a.y);
      const u1 = run / 6;
      uv.push(u0, lo / 6, u1, lo / 6, u1, hb / 6, u0, lo / 6, u1, hb / 6, u0, ha / 6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.mats.base);
    (this.mats.base as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
    return m;
  }

  private buildWalkways() {
    for (let i = 0; i + 1 < this.course.length; i++) {
      const a = this.course[i];
      const b = this.course[i + 1];
      // from the end of this hole past its cup to the next tee, planks only over open water
      const ax = a.cup.x,
        ay = a.cup.y,
        bx = b.tee.x,
        by = b.tee.y;
      const L = Math.hypot(bx - ax, by - ay);
      const n = Math.floor(L / 0.48);
      const yaw = Math.atan2(by - ay, bx - ax);
      for (let k = 0; k < n; k++) {
        const x = ax + ((bx - ax) * (k + 0.5)) / n;
        const y = ay + ((by - ay) * (k + 0.5)) / n;
        if (nearest(a, x, y).d < 0.55 || nearest(b, x, y).d < 0.55) continue;
        const pl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 1.3), this.mats.bridge);
        pl.position.copy(W3(x, y, -0.48));
        pl.rotation.y = yaw;
        this.add(pl);
      }
    }
  }

  /** Canyon Mesas: sunny turf on red-rock mesas, sandstone rails, a sandy canyon floor far below. */
  /** A clipped hedge: dense leaves in a few greens (and a bump map), for borders and maze walls. */
  private hedgeTex: { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } | null = null;
  private hedge() {
    if (this.hedgeTex) return this.hedgeTex;
    const N = 256;
    const leaves: [number, number, number, number][] = [];
    const r = rnd(31);
    for (let k = 0; k < 9000; k++) leaves.push([r() * N, r() * N, 1 + r() * 2.2, r()]);
    const paint = (g: CanvasRenderingContext2D, bump: boolean) => {
      g.fillStyle = bump ? "#404040" : "#1f4d18";
      g.fillRect(0, 0, N, N);
      for (const [x, y, rr, v] of leaves) {
        g.fillStyle = bump ? `rgba(255,255,255,${0.25 + v * 0.5})` : v < 0.3 ? "#245a1c" : v < 0.6 ? "#3c7d2c" : v < 0.85 ? "#4f9436" : "#6aab47";
        g.beginPath();
        g.ellipse(x, y, rr, rr * 0.7, v * 6, 0, Math.PI * 2);
        g.fill();
      }
    };
    const map = canvasTex(N, N, (g) => paint(g, false));
    const bump = canvasTex(N, N, (g) => paint(g, true));
    bump.colorSpace = THREE.NoColorSpace;
    this.disposables.push(map, bump);
    this.hedgeTex = { map, bump };
    return this.hedgeTex;
  }
  /** Hedgerow Park: lawns on stone terraces over a wide meadow, clipped hedges, blue sprinklers. */
  private gardenMaterials() {
    const m = this.mats;
    const meadow = grassTex("#5e9a3b", "#649f40");
    meadow.map.repeat.set(140, 200);
    meadow.bump.repeat.copy(meadow.map.repeat);
    this.disposables.push(meadow.map, meadow.bump);
    m.water = new THREE.MeshStandardMaterial({ map: meadow.map, bumpMap: meadow.bump, bumpScale: 1, roughness: 0.95 });
    const felt = grassTex("#62c24a", "#6fcd55", true);
    felt.map.repeat.set(0.45, 0.45);
    felt.bump.repeat.copy(felt.map.repeat);
    this.disposables.push(felt.map, felt.bump);
    m.felt = new THREE.MeshStandardMaterial({ map: felt.map, bumpMap: felt.bump, bumpScale: 1.2, roughness: 0.92, vertexColors: true });
    // the terraces: dry-stone walls
    const stone = canvasTex(128, 128, (g) => {
      g.fillStyle = "#9b927f";
      g.fillRect(0, 0, 128, 128);
      const r = rnd(17);
      for (let y = 0; y < 128; y += 16) {
        let x = (y / 16) % 2 ? -12 : 0;
        while (x < 128) {
          const w = 18 + r() * 16;
          const v = 0.82 + r() * 0.3;
          g.fillStyle = `rgb(${Math.round(176 * v)},${Math.round(166 * v)},${Math.round(146 * v)})`;
          g.fillRect(x + 1, y + 1, w - 2, 14);
          x += w;
        }
      }
    });
    stone.repeat.set(1, 1);
    m.base = new THREE.MeshStandardMaterial({ map: stone, roughness: 0.9 });
    const hd = this.hedge();
    m.block = new THREE.MeshStandardMaterial({ map: hd.map, bumpMap: hd.bump, bumpScale: 2, roughness: 0.95 });
    m.blockTop = new THREE.MeshStandardMaterial({ map: hd.map, bumpMap: hd.bump, bumpScale: 2, roughness: 0.95, color: "#cfe8b8" });
    m.spin = new THREE.MeshStandardMaterial({ color: "#2f8fe0", roughness: 0.35, metalness: 0.2 });
    m.hub = new THREE.MeshStandardMaterial({ color: "#d9dde0", roughness: 0.4, metalness: 0.5 });
    m.leaf = new THREE.MeshStandardMaterial({ color: "#3f8f35", roughness: 0.85, flatShading: true });
    m.trunk = new THREE.MeshStandardMaterial({ color: "#7a5230", roughness: 0.9 });
  }
  /** Hedgerow Park's meadow: round trees, clipped bushes and flower clumps, never on the course. */
  private buildGardenScenery() {
    const r = rnd(21);
    const m = this.mats;
    const b = this.bounds;
    const free = (x: number, y: number, mg: number) => this.course.every((h) => x < h.minX - mg || x > h.maxX + mg || y < h.minY - mg || y > h.maxY + mg);
    const leaf2 = new THREE.MeshStandardMaterial({ color: "#56a83f", roughness: 0.85, flatShading: true });
    const petals = ["#f4c0d1", "#fac775", "#ffffff", "#ed93b1", "#c9b3ff"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));
    const bloom = new THREE.SphereGeometry(0.12, 6, 4);
    for (let k = 0; k < 260; k++) {
      const x = b.x0 - 40 + r() * (b.x1 - b.x0 + 80);
      const y = b.y0 - 40 + r() * (b.y1 - b.y0 + 80);
      const kind = r();
      if (!free(x, y, kind < 0.35 ? 3 : 1.2)) continue;
      const g = new THREE.Group();
      if (kind < 0.35) {
        // a round tree
        const hgt = 2.2 + r() * 1.8;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, hgt, 7), m.trunk);
        trunk.position.y = hgt / 2;
        g.add(trunk);
        for (let i = 0; i < 3; i++) {
          const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 + r() * 0.7, 1), i % 2 ? leaf2 : m.leaf);
          c.position.set((r() - 0.5) * 1.2, hgt + 0.4 + r() * 0.8, (r() - 0.5) * 1.2);
          c.castShadow = true;
          g.add(c);
        }
      } else if (kind < 0.6) {
        // a clipped bush
        const s = 0.6 + r() * 0.6;
        const bush = new THREE.Mesh(new THREE.SphereGeometry(s, 10, 8), m.block);
        bush.scale.y = 0.75;
        bush.position.y = s * 0.6;
        g.add(bush);
      } else {
        // a clump of flowers
        const pm = petals[Math.floor(r() * petals.length)];
        for (let i = 0; i < 9; i++) {
          const f = new THREE.Mesh(bloom, pm);
          f.position.set((r() - 0.5) * 1.4, 0.18 + r() * 0.12, (r() - 0.5) * 1.4);
          g.add(f);
        }
      }
      g.position.copy(W3(x, y, this.floorY));
      g.rotation.y = r() * 6;
      this.scene.add(g);
    }
  }
  private canyonMaterials() {
    const m = this.mats;
    const floor = canvasTex(256, 256, (g) => {
      g.fillStyle = "#d39a62";
      g.fillRect(0, 0, 256, 256);
      const r = rnd(5);
      for (let i = 0; i < 70; i++) {
        g.fillStyle = r() < 0.5 ? "rgba(150,80,40,.18)" : "rgba(255,220,170,.16)";
        g.beginPath();
        g.ellipse(r() * 256, r() * 256, 10 + r() * 34, 4 + r() * 12, r() * 3, 0, 7);
        g.fill();
      }
      for (let i = 0; i < 160; i++) {
        g.fillStyle = r() < 0.5 ? "rgba(110,60,30,.35)" : "rgba(255,240,210,.3)";
        g.fillRect(r() * 256, r() * 256, 2, 2);
      }
    });
    m.water = new THREE.MeshStandardMaterial({ map: floor, roughness: 1 });
    const turf = grassTex("#79ad4f", "#86ba5a");
    turf.map.repeat.set(0.25, 0.25);
    turf.bump.repeat.copy(turf.map.repeat);
    this.disposables.push(turf.map, turf.bump);
    m.felt = new THREE.MeshStandardMaterial({ map: turf.map, bumpMap: turf.bump, bumpScale: 1.2, roughness: 0.92, vertexColors: true });
    // cliffs: level bands of red rock
    const strata = canvasTex(64, 256, (g) => {
      const bands = ["#b5532f", "#c4623a", "#a94a2a", "#cf7444", "#b85a33", "#9c4426", "#c86b3f", "#b0502e"];
      let y = 0;
      const r = rnd(9);
      while (y < 256) {
        const hgt = 10 + r() * 30;
        g.fillStyle = bands[Math.floor(r() * bands.length)];
        g.fillRect(0, y, 64, hgt);
        g.fillStyle = "rgba(255,210,170,.12)";
        g.fillRect(0, y, 64, 2);
        y += hgt;
      }
    });
    m.base = new THREE.MeshStandardMaterial({ map: strata, roughness: 0.95 });
    const strataPillar = strata.clone();
    strataPillar.repeat.set(2, 0.25);
    strataPillar.needsUpdate = true;
    m.pillar = new THREE.MeshStandardMaterial({ map: strataPillar, roughness: 0.95, flatShading: true });
    m.pillarTop = new THREE.MeshStandardMaterial({ color: "#d98a55", roughness: 0.95, flatShading: true });
    m.rail = new THREE.MeshStandardMaterial({ color: "#f0d2ab", roughness: 0.7 });
    m.sand = new THREE.MeshStandardMaterial({ color: "#f0d29a", roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const gravel = canvasTex(128, 128, (g) => {
      g.fillStyle = "#8a6a48";
      g.fillRect(0, 0, 128, 128);
      const r = rnd(3);
      for (let i = 0; i < 220; i++) {
        g.fillStyle = ["#a88660", "#6e5236", "#c2a27a", "#5c4430"][i % 4];
        g.beginPath();
        g.ellipse(r() * 128, r() * 128, 1.5 + r() * 2.5, 1 + r() * 2, r() * 3, 0, 7);
        g.fill();
      }
    });
    gravel.repeat.set(0.5, 0.5);
    m.gravel = new THREE.MeshStandardMaterial({ map: gravel, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    m.tee = new THREE.MeshStandardMaterial({ color: "#5d9a3c", roughness: 0.95 });
    m.post = new THREE.MeshStandardMaterial({ color: "#d4572b", roughness: 0.55 });
    m.postRing = new THREE.MeshStandardMaterial({ color: "#f6e2c0", roughness: 0.5 });
    m.block = new THREE.MeshStandardMaterial({ color: "#c96a3e", roughness: 0.9 });
    m.blockTop = new THREE.MeshStandardMaterial({ color: "#f0d2ab", roughness: 0.7 });
    m.spin = new THREE.MeshStandardMaterial({ color: "#8a5a2b", roughness: 0.85 });
    m.hub = new THREE.MeshStandardMaterial({ color: "#4a3f38", roughness: 0.5, metalness: 0.4 });
    m.cactus = new THREE.MeshStandardMaterial({ color: "#3f7d3a", roughness: 0.8 });
    m.weed = new THREE.MeshStandardMaterial({ color: "#b48a52", roughness: 1, wireframe: true });
    m.boulder = new THREE.MeshStandardMaterial({ color: "#9a4a2c", roughness: 0.95, flatShading: true });
    m.iron = new THREE.MeshStandardMaterial({ color: "#5a5f66", roughness: 0.45, metalness: 0.6 });
    m.ore = new THREE.MeshStandardMaterial({ color: "#d9b25a", roughness: 0.6, metalness: 0.3, flatShading: true });
    m.lime = new THREE.MeshStandardMaterial({ color: "#c8f53b", roughness: 0.5, emissive: "#6a8a10", emissiveIntensity: 0.3 });
  }

  /** Canyon Mesas' own pieces on a hole: rocks and cacti, chasm bridges, jump ramps, gravel and stone arches. */
  private canyonHole(h: Hole, inner: Poly[]) {
    const m = this.mats;
    // gravel strips: only the part inside the rails
    for (const gv of h.gravel ?? []) {
      const [ux, uy] = dirDeg(gv.deg ?? 0);
      const at = (u: number, n: number) => ({ X: Math.round((gv.x + ux * u - uy * n) * S), Y: Math.round((gv.y + uy * u + ux * n) * S) });
      const rect = [at(-gv.hx, -gv.hy), at(gv.hx, -gv.hy), at(gv.hx, gv.hy), at(-gv.hx, gv.hy)];
      const mesh = new THREE.Mesh(lifted(h, clip([rect], inner, ClipperLib.ClipType.ctIntersection), 0.004, 0.012), m.gravel);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      this.addPebbles(h, gv);
    }
    // ice patches: glossy sheets, only the part inside the rails
    for (const gv of h.ice ?? []) {
      const [ux, uy] = dirDeg(gv.deg ?? 0);
      const at = (u: number, n: number) => ({ X: Math.round((gv.x + ux * u - uy * n) * S), Y: Math.round((gv.y + uy * u + ux * n) * S) });
      const rect = [at(-gv.hx, -gv.hy), at(gv.hx, -gv.hy), at(gv.hx, gv.hy), at(-gv.hx, gv.hy)];
      const iceP = clip([rect], inner, ClipperLib.ClipType.ctIntersection);
      // a frosted rim round the sheet, so it reads as ice set into the snow
      const rimMat = m.iceRim ?? (m.iceRim = new THREE.MeshStandardMaterial({ color: "#f4fbff", roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
      const grownRect = [at(-gv.hx - 0.12, -gv.hy - 0.12), at(gv.hx + 0.12, -gv.hy - 0.12), at(gv.hx + 0.12, gv.hy + 0.12), at(-gv.hx - 0.12, gv.hy + 0.12)];
      this.scene.add(new THREE.Mesh(lifted(h, clip(clip([grownRect], inner, ClipperLib.ClipType.ctIntersection).map((e) => e.outer), [rect], ClipperLib.ClipType.ctDifference), 0.004, 0.016), rimMat));
      const mesh = new THREE.Mesh(lifted(h, iceP, 0.004, 0.012), m.icePatch ?? m.gravel);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }
    // rope-plank bridges over the chasms: exactly the strips the physics leaves open
    for (const ch of h.chasms ?? []) {
      const [ux, uy] = dirDeg(ch.deg ?? 0);
      for (const b of ch.bridges ?? []) {
        const cx = ch.x + ux * b.at;
        const cy = ch.y + uy * b.at;
        const g = new THREE.Group();
        const len = ch.hy * 2 + 0.6;
        const deck = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.1, len), m.bridge);
        deck.position.y = -0.03;
        g.add(deck);
        // planks: dark gaps across the deck
        for (let k = -len / 2 + 0.25; k < len / 2; k += 0.5) {
          const gap = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.01, 0.102, 0.05), m.wood);
          gap.position.set(0, -0.03, k);
          g.add(gap);
        }
        // the beams under it
        for (const side of [-1, 1]) {
          const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, len + 0.4), m.wood);
          beam.position.set(side * (b.w / 2 - 0.12), -0.2, 0);
          g.add(beam);
        }
        g.rotation.y = Math.atan2(uy, ux);
        g.position.copy(W3(cx, cy, heightAt(h, cx, cy)));
        this.add(g);
      }
    }
    // jump ramps: a wooden wedge rising to its lip, with a lime edge on the lip
    for (const j of h.jumps ?? []) {
      const [ux, uy] = dirDeg(j.deg);
      const tri = new THREE.Shape();
      tri.moveTo(-j.hx, 0);
      tri.lineTo(j.hx, 0);
      tri.lineTo(j.hx, JUMP_H);
      tri.closePath();
      const geo = new THREE.ExtrudeGeometry(tri, { depth: j.hy * 2, bevelEnabled: false });
      geo.translate(0, 0, -j.hy);
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, m.bridge));
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, j.hy * 2), m.lime);
      lip.position.set(j.hx - 0.04, JUMP_H + 0.02, 0);
      g.add(lip);
      // chevrons up the ramp
      for (let k = 0; k < 2; k++) {
        const u = -j.hx * 0.55 + k * j.hx * 0.7;
        const chev = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, j.hy * 1.2), m.lime);
        chev.position.set(u, ((u + j.hx) / (2 * j.hx)) * JUMP_H + 0.012, 0);
        chev.rotation.z = Math.atan2(JUMP_H, 2 * j.hx);
        g.add(chev);
      }
      g.rotation.y = Math.atan2(uy, ux);
      g.position.copy(W3(j.x, j.y, heightAt(h, j.x, j.y)));
      this.add(g);
    }
    // rock pillars (flat-topped little mesas) and cacti: their foot is exactly the physics' circle
    for (const rk of h.rocks ?? []) {
      const hh = heightAt(h, rk.x, rk.y);
      if (rk.cactus) {
        this.add(this.cactus(rk.x, rk.y, hh, rk.r / 0.42));
        continue;
      }
      if (rk.skin === "pine" || rk.skin === "snowman") {
        this.add(rk.skin === "pine" ? this.pine(rk.x, rk.y, hh, rk.r) : this.snowman(rk.x, rk.y, hh, rk.r));
        continue;
      }
      const tall = 1.1 + rk.r * 0.5;
      const geo = new THREE.CylinderGeometry(rk.r * 0.82, rk.r, tall, 9, 3);
      const pos = geo.attributes.position;
      const rr = rnd(Math.round(rk.x * 31 + rk.y * 17));
      // rough the sides above the foot (the foot stays the exact circle the ball bounces off)
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y < -tall / 2 + 0.01) continue;
        const k = 1 - rr() * 0.12;
        pos.setX(i, pos.getX(i) * k);
        pos.setZ(i, pos.getZ(i) * k);
      }
      geo.computeVertexNormals();
      const pillar = new THREE.Mesh(geo, [m.pillar, m.pillarTop, m.pillarTop]);
      pillar.position.copy(W3(rk.x, rk.y, hh + tall / 2));
      this.add(pillar);
    }
    // stone arches: high over the gap between two pillars (the ball rolls under them)
    for (const a of h.arches ?? []) {
      const [ux, uy] = dirDeg(a.deg ?? 0);
      const hh = heightAt(h, a.x, a.y);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(a.span / 2, 0.55, 8, 28, Math.PI), m.pillar);
      const g = new THREE.Group();
      arc.position.y = a.rise ?? 1.4;
      g.add(arc);
      g.rotation.y = Math.atan2(uy, ux);
      g.position.copy(W3(a.x, a.y, hh));
      this.add(g);
    }
  }

  /** A saguaro: a trunk as wide as the physics' circle, arms high above the ball. */
  private cactus(x: number, y: number, hh: number, s = 1): THREE.Group {
    const g = new THREE.Group();
    const mat = this.mats.cactus;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.4 * s, 1.5 * s, 6, 12), mat);
    body.position.y = 1.15 * s;
    g.add(body);
    for (const sd of [-1, 1]) {
      const up = new THREE.Mesh(new THREE.CapsuleGeometry(0.18 * s, 0.55 * s, 5, 10), mat);
      up.position.set(sd * 0.62 * s, (1.45 + (sd > 0 ? 0.2 : 0)) * s, 0);
      const out = new THREE.Mesh(new THREE.CapsuleGeometry(0.18 * s, 0.32 * s, 5, 10), mat);
      out.rotation.z = Math.PI / 2;
      out.position.set(sd * 0.42 * s, (1.08 + (sd > 0 ? 0.2 : 0)) * s, 0);
      g.add(up, out);
    }
    g.rotation.y = (x * 7 + y * 3) % 6;
    g.position.copy(W3(x, y, hh));
    return g;
  }

  /** Canyon Mesas' moving things: tumbleweeds and boulders roll across, mine carts run on their rails. */
  private canyonMover(h: Hole, index: number, k: number, mv: NonNullable<Hole["movers"]>[number]) {
    const m = this.mats;
    const g = new THREE.Group();
    const spin = new THREE.Group();
    // the physics box is square to the map: its half length along the run and half width across it
    const alongX = Math.abs(mv.b.x - mv.a.x) >= Math.abs(mv.b.y - mv.a.y);
    const orig = mv;
    mv = { ...mv, hx: alongX ? mv.hx : mv.hy, hy: alongX ? mv.hy : mv.hx };
    let lift = mv.hy;
    if (mv.skin === "weed") {
      const r = Math.max(mv.hx, mv.hy) * 1.05;
      for (let i = 0; i < 3; i++) {
        const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(r * (1 - i * 0.18), 1), m.weed);
        shell.rotation.set(i, i * 2, i * 3);
        spin.add(shell);
      }
      lift = r;
    } else if (mv.skin === "boulder" || mv.skin === "snowball") {
      const r = Math.max(mv.hx, mv.hy);
      const rock = new THREE.Mesh(mv.skin === "snowball" ? new THREE.IcosahedronGeometry(r, 2) : new THREE.DodecahedronGeometry(r, 1), mv.skin === "snowball" ? m.snowball : m.boulder);
      spin.add(rock);
      lift = r;
    } else if (mv.skin === "snowman") {
      // a snowman that walks to and fro on its run (it waddles as it goes: see the movers' update)
      const r = Math.max(mv.hx, mv.hy) * 0.95;
      const sm = this.snowman(0, 0, 0, r);
      sm.position.set(0, 0, 0);
      sm.rotation.y = 0;
      sm.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) o.castShadow = true;
      });
      g.add(sm);
      lift = 0;
    } else if (mv.skin === "mower") {
      // a push mower: a red deck exactly the physics' box, a grass box at the back, wheels and a handle
      const red = new THREE.MeshStandardMaterial({ color: "#d8452f", roughness: 0.45, metalness: 0.2 });
      const dark = new THREE.MeshStandardMaterial({ color: "#2c2c2a", roughness: 0.6 });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(mv.hx * 2, 0.28, mv.hy * 2), red);
      deck.position.y = 0.24;
      deck.castShadow = true;
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(mv.hy * 0.45, mv.hy * 0.5, 0.26, 14), dark);
      motor.position.set(mv.hx * 0.15, 0.5, 0);
      const bag = new THREE.Mesh(new THREE.BoxGeometry(mv.hx * 0.7, 0.34, mv.hy * 1.3), new THREE.MeshStandardMaterial({ color: "#3c7d2c", roughness: 0.9 }));
      bag.position.set(-mv.hx * 0.9, 0.36, 0);
      g.add(deck, motor, bag);
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 12), dark);
          wh.rotation.x = Math.PI / 2;
          wh.position.set(sx * (mv.hx - 0.14), 0.12, sz * (mv.hy + 0.02));
          g.add(wh);
        }
      for (const sz of [-1, 1]) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 6), dark);
        bar.position.set(-mv.hx - 0.25, 0.75, sz * mv.hy * 0.6);
        bar.rotation.z = 0.9;
        g.add(bar);
      }
      lift = 0;
      // the strip it has mown: a lighter stripe along its run
      const dx = mv.b.x - mv.a.x;
      const dy = mv.b.y - mv.a.y;
      const L = Math.hypot(dx, dy) + mv.hx * 2;
      const mx = (mv.a.x + mv.b.x) / 2;
      const my = (mv.a.y + mv.b.y) / 2;
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(L, mv.hy * 2), new THREE.MeshStandardMaterial({ color: "#a5e07a", transparent: true, opacity: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
      strip.rotation.x = -Math.PI / 2;
      const sg = new THREE.Group();
      sg.add(strip);
      sg.rotation.y = Math.atan2(dy, dx);
      sg.position.copy(W3(mx, my, heightAt(h, mx, my) + 0.01));
      this.add(sg, false);
    } else if (mv.skin === "sled") {
      // a wooden sled: its deck is exactly the physics' box, on two curled runners
      const deck = new THREE.Mesh(new THREE.BoxGeometry(mv.hx * 2, 0.1, mv.hy * 2), m.wood);
      deck.position.y = 0.3;
      g.add(deck);
      for (let k = -2; k <= 2; k++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.102, mv.hy * 2 + 0.01), m.sledRed);
        slat.position.set((k * mv.hx) / 2.6, 0.3, 0);
        g.add(slat);
      }
      for (const sz of [-1, 1]) {
        const run = new THREE.Mesh(new THREE.BoxGeometry(mv.hx * 2 + 0.1, 0.05, 0.06), m.iron);
        run.position.set(0, 0.04, sz * (mv.hy - 0.08));
        const curl = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 12, Math.PI), m.iron);
        curl.position.set(mv.hx + 0.05, 0.2, sz * (mv.hy - 0.08));
        curl.rotation.z = -Math.PI / 2;
        for (const sx of [-0.6, 0.6]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.05), m.iron);
          leg.position.set(sx * mv.hx, 0.17, sz * (mv.hy - 0.08));
          g.add(leg);
        }
        g.add(run, curl);
      }
      lift = 0;
    } else {
      // a mine cart: body exactly the physics' box, on four little wheels, with ore heaped on top
      const body = new THREE.Mesh(new THREE.BoxGeometry(mv.hx * 2, 0.5, mv.hy * 2), m.wood);
      body.position.y = 0.33;
      const band = new THREE.Mesh(new THREE.BoxGeometry(mv.hx * 2 + 0.02, 0.08, mv.hy * 2 + 0.02), m.iron);
      band.position.y = 0.55;
      const ore = new THREE.Mesh(new THREE.DodecahedronGeometry(mv.hx * 0.55, 0), m.ore);
      ore.scale.set(1, 0.45, mv.hy / mv.hx);
      ore.position.y = 0.62;
      g.add(body, band, ore);
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12), m.iron);
          wh.rotation.x = Math.PI / 2;
          wh.position.set(sx * (mv.hx - 0.25), 0.11, sz * (mv.hy - 0.02));
          g.add(wh);
        }
      lift = 0;
      // the rails it runs on: flat on the turf from end to end of its run
      const dx = mv.b.x - mv.a.x;
      const dy = mv.b.y - mv.a.y;
      const L = Math.hypot(dx, dy) + mv.hx * 2;
      const mx = (mv.a.x + mv.b.x) / 2;
      const my = (mv.a.y + mv.b.y) / 2;
      const track = new THREE.Group();
      for (const side of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(L, 0.02, 0.06), m.iron);
        rail.position.set(0, 0.012, side * (mv.hy - 0.05));
        track.add(rail);
      }
      for (let u = -L / 2 + 0.3; u < L / 2; u += 0.7) {
        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, mv.hy * 2 + 0.2), m.wood);
        tie.position.set(u, 0.006, 0);
        track.add(tie);
      }
      track.rotation.y = Math.atan2(dy, dx);
      track.position.copy(W3(mx, my, heightAt(h, mx, my)));
      this.add(track, false);
    }
    g.add(spin);
    // turn it to its run (x along the run), so a rolling skin spins the right way
    const holder = new THREE.Group();
    holder.add(g);
    g.rotation.y = Math.atan2(mv.b.y - mv.a.y, mv.b.x - mv.a.x);
    this.add(holder);
    this.movers.push({ m: orig, mesh: holder, h: lift, hi: index, k, hole: h, roll: mv.skin === "cart" || mv.skin === "sled" || mv.skin === "mower" || mv.skin === "snowman" ? undefined : spin });
  }

  /** Canyon Mesas' surroundings: a sandy canyon floor, big mesas far off on both sides, cacti and boulders below. */
  private buildCanyonScenery() {
    const r = rnd(13);
    const minX = Math.min(...this.course.map((h) => h.minX));
    const maxX = Math.max(...this.course.map((h) => h.maxX));
    const y0 = this.course[0].minY - 60;
    const y1 = this.course[this.course.length - 1].maxY + 120;
    const mats = this.mats;
    const free = (x: number, y: number, rad: number) =>
      this.course.every((h) => x < h.minX - rad || x > h.maxX + rad || y < h.minY - rad || y > h.maxY + rad || nearest(h, x, y).d > rad);
    // big mesas far off, never near the course
    for (let y = y0; y < y1; y += 34 + r() * 26)
      for (const side of [-1, 1]) {
        const rad = 10 + r() * 16;
        const x = side < 0 ? minX - 40 - rad - r() * 70 : maxX + 40 + rad + r() * 70;
        const tall = 14 + r() * 26;
        const geo = new THREE.CylinderGeometry(rad * (0.78 + r() * 0.1), rad, tall, 9 + Math.floor(r() * 4), 4);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const k = 1 - r() * 0.1;
          pos.setX(i, pos.getX(i) * k);
          pos.setZ(i, pos.getZ(i) * k);
        }
        geo.computeVertexNormals();
        const mesa = new THREE.Mesh(geo, [mats.pillar, mats.pillarTop, mats.pillarTop]);
        mesa.position.copy(W3(x, y + r() * 20, this.floorY + tall / 2));
        mesa.scale.z = 0.6 + r() * 0.9;
        mesa.rotation.y = r() * 3;
        this.scene.add(mesa);
      }
    // cacti and boulders on the canyon floor between the mesas
    for (let y = y0 + 20; y < y1 - 40; y += 7) {
      for (let k = 0; k < 2; k++) {
        const x = minX - 30 + r() * (maxX - minX + 60);
        const yy = y + r() * 5;
        if (!free(x, yy, 4)) continue;
        if (r() < 0.4) this.scene.add(this.cactus(x, yy, this.floorY, 1.2 + r() * 1.4));
        else {
          const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + r() * 1.4, 0), mats.boulder);
          b.position.copy(W3(x, yy, this.floorY + 0.3));
          b.rotation.set(r() * 3, r() * 3, r() * 3);
          this.scene.add(b);
        }
      }
    }
    // a low warm sun and a pale sky above the haze
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(440, 24, 12),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: { top: { value: new THREE.Color("#6aa6d8") }, bottom: { value: new THREE.Color(DUSK) } },
        vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: "uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float t = clamp(vP.y * 2.2, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, t), 1.0); }",
      }),
    );
    sky.renderOrder = -1;
    this.skyDome = sky;
    this.scene.add(sky);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({ color: "#fff2c8", fog: false }));
    sun.position.copy(W3(160, (y0 + y1) / 2 + 300, 60));
    sun.lookAt(W3(0, (y0 + y1) / 2, 0));
    this.scene.add(sun);
  }

  /** Frost Peak: groomed snow fairways with a corduroy stripe, icy rails, blue-grey rock cliffs, snowy valley below. */
  private frostMaterials() {
    this.canyonMaterials();
    const m = this.mats;
    const floor = canvasTex(256, 256, (g) => {
      // the valley far below lies in blue shade, so the sunlit fairways stand out against it
      g.fillStyle = "#a9bfd6";
      g.fillRect(0, 0, 256, 256);
      const r = rnd(7);
      for (let i = 0; i < 60; i++) {
        g.fillStyle = r() < 0.6 ? "rgba(80,110,150,.18)" : "rgba(235,243,252,.35)";
        g.beginPath();
        g.ellipse(r() * 256, r() * 256, 12 + r() * 40, 4 + r() * 12, r() * 3, 0, 7);
        g.fill();
      }
    });
    m.water = new THREE.MeshStandardMaterial({ map: floor, roughness: 1 });
    const corduroy = canvasTex(64, 64, (g) => {
      g.fillStyle = "#e6f0f9";
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = "#d6e5f2";
      g.fillRect(0, 0, 32, 64);
      g.fillStyle = "rgba(255,255,255,.55)";
      for (let x = 0; x < 64; x += 4) g.fillRect(x, 0, 1, 64);
    });
    corduroy.repeat.set(0.25, 0.25);
    m.felt = new THREE.MeshStandardMaterial({ map: corduroy, roughness: 0.85, vertexColors: true });
    const strata = canvasTex(64, 256, (g) => {
      const bands = ["#6b7c8f", "#7d8ea1", "#5d6d80", "#8a9bad", "#71839a", "#566476"];
      let y = 0;
      const r = rnd(4);
      while (y < 256) {
        const hgt = 10 + r() * 30;
        g.fillStyle = bands[Math.floor(r() * bands.length)];
        g.fillRect(0, y, 64, hgt);
        g.fillStyle = "rgba(255,255,255,.35)";
        g.fillRect(0, y, 64, 3);
        y += hgt;
      }
    });
    m.base = new THREE.MeshStandardMaterial({ map: strata, roughness: 0.95 });
    m.rail = new THREE.MeshStandardMaterial({ color: "#f7fbff", roughness: 0.55 });
    m.sand = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: "#ffffff", emissiveIntensity: 0.08, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    // ice: clear blue with white cracks and frost at the edges, a clear-coat shine and a glint that slides across it
    const cracks = canvasTex(256, 256, (c) => {
      const gr = c.createLinearGradient(0, 0, 256, 256);
      gr.addColorStop(0, "#a9dcf3");
      gr.addColorStop(0.5, "#8fcdec");
      gr.addColorStop(1, "#b6e3f6");
      c.fillStyle = gr;
      c.fillRect(0, 0, 256, 256);
      const r = rnd(41);
      for (let k = 0; k < 14; k++) {
        let x = r() * 256;
        let y = r() * 256;
        c.strokeStyle = `rgba(255,255,255,${0.35 + r() * 0.4})`;
        c.lineWidth = 0.8 + r() * 1.2;
        c.beginPath();
        c.moveTo(x, y);
        let a = r() * Math.PI * 2;
        for (let j = 0; j < 6; j++) {
          a += (r() - 0.5) * 1.4;
          x += Math.cos(a) * (10 + r() * 22);
          y += Math.sin(a) * (10 + r() * 22);
          c.lineTo(x, y);
        }
        c.stroke();
      }
      for (let k = 0; k < 500; k++) {
        c.fillStyle = `rgba(255,255,255,${r() * 0.25})`;
        c.fillRect(r() * 256, r() * 256, 1.5, 1.5);
      }
    });
    cracks.repeat.set(0.25, 0.25);
    const sheen = canvasTex(256, 16, (c) => {
      const gr = c.createLinearGradient(0, 0, 256, 0);
      gr.addColorStop(0, "#000000");
      gr.addColorStop(0.44, "#000000");
      gr.addColorStop(0.5, "#5f7f90");
      gr.addColorStop(0.56, "#000000");
      gr.addColorStop(1, "#000000");
      c.fillStyle = gr;
      c.fillRect(0, 0, 256, 16);
    });
    sheen.repeat.set(0.08, 0.08);
    sheen.rotation = 0.7;
    this.disposables.push(cracks, sheen);
    this.iceSheen = sheen;
    m.icePatch = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      map: cracks,
      emissive: "#ffffff",
      emissiveMap: sheen,
      emissiveIntensity: 1,
      roughness: 0.06,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    m.pillar = new THREE.MeshStandardMaterial({ color: "#a8dcf5", roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88, flatShading: true });
    m.pillarTop = new THREE.MeshStandardMaterial({ color: "#e6f6ff", roughness: 0.2, flatShading: true });
    m.post = new THREE.MeshStandardMaterial({ color: "#f4f8ff", roughness: 0.6 });
    m.postRing = new THREE.MeshStandardMaterial({ color: "#2f8fd6", roughness: 0.4 });
    m.block = new THREE.MeshStandardMaterial({ color: "#f2f7fc", roughness: 0.9 });
    m.blockTop = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8 });
    m.spin = new THREE.MeshStandardMaterial({ color: "#7cc8f0", roughness: 0.2, metalness: 0.2, emissive: "#2a6f9a", emissiveIntensity: 0.25 });
    m.hub = new THREE.MeshStandardMaterial({ color: "#e6f6ff", roughness: 0.3 });
    m.tee = new THREE.MeshStandardMaterial({ color: "#2f8fd6", roughness: 0.8 });
    m.snowball = new THREE.MeshStandardMaterial({ color: "#f7fbff", roughness: 0.9 });
    m.sledRed = new THREE.MeshStandardMaterial({ color: "#d9483b", roughness: 0.6 });
    m.pine = new THREE.MeshStandardMaterial({ color: "#2f6a4f", roughness: 0.85, flatShading: true });
    m.pineSnow = new THREE.MeshStandardMaterial({ color: "#f4f9ff", roughness: 0.9, flatShading: true });
    m.trunk = new THREE.MeshStandardMaterial({ color: "#6b4a2e", roughness: 0.9 });
    m.carrot = new THREE.MeshStandardMaterial({ color: "#ff8a2c", roughness: 0.6 });
    m.coal = new THREE.MeshStandardMaterial({ color: "#26303a", roughness: 0.6 });
  }

  /** A snowy pine: its trunk is the physics' circle at the foot; the branches spread above the ball. */
  private pine(x: number, y: number, hh: number, r: number, s = 1): THREE.Group {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.75, r, 0.7 * s, 10), this.mats.trunk);
    trunk.position.y = 0.35 * s;
    g.add(trunk);
    for (let k = 0; k < 3; k++) {
      const rad = (1.25 - k * 0.32) * s;
      const tier = new THREE.Mesh(new THREE.ConeGeometry(rad, 1.1 * s, 8), this.mats.pine);
      tier.position.y = (1.05 + k * 0.62) * s;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.62, 0.45 * s, 8), this.mats.pineSnow);
      cap.position.y = tier.position.y + 0.38 * s;
      g.add(tier, cap);
    }
    g.rotation.y = (x * 5 + y * 3) % 6;
    g.position.copy(W3(x, y, hh));
    return g;
  }

  /** A snowman: the bottom ball is the physics' circle. */
  private snowman(x: number, y: number, hh: number, r: number): THREE.Group {
    const g = new THREE.Group();
    const m = this.mats;
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m.snowball);
    b1.position.y = r * 0.85;
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(r * 0.7, 16, 10), m.snowball);
    b2.position.y = r * 1.95;
    const b3 = new THREE.Mesh(new THREE.SphereGeometry(r * 0.5, 16, 10), m.snowball);
    b3.position.y = r * 2.75;
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 8), m.carrot);
    nose.rotation.z = -Math.PI / 2;
    nose.position.set(r * 0.55, r * 2.75, 0);
    g.add(b1, b2, b3, nose);
    for (const sz of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), m.coal);
      eye.position.set(r * 0.42, r * 2.9, sz * r * 0.18);
      g.add(eye);
    }
    for (let k = 0; k < 3; k++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), m.coal);
      btn.position.set(r * 0.68, r * (1.75 + k * 0.22), 0);
      g.add(btn);
    }
    g.rotation.y = -Math.PI / 2 + ((x * 3) % 1.2) - 0.6;
    g.position.copy(W3(x, y, hh));
    return g;
  }

  /** Frost Peak's surroundings: a snowy valley far below, big white peaks all round, pines, and falling snow. */
  private buildFrostScenery() {
    const r = rnd(21);
    const minX = Math.min(...this.course.map((h) => h.minX));
    const maxX = Math.max(...this.course.map((h) => h.maxX));
    const y0 = this.course[0].minY - 60;
    const y1 = this.course[this.course.length - 1].maxY + 120;
    const rockMat = new THREE.MeshStandardMaterial({ color: "#7d8ea1", roughness: 0.95, flatShading: true });
    const capMat = new THREE.MeshStandardMaterial({ color: "#f8fbff", roughness: 0.9, flatShading: true });
    const free = (x: number, y: number, rad: number) =>
      this.course.every((h) => x < h.minX - rad || x > h.maxX + rad || y < h.minY - rad || y > h.maxY + rad || nearest(h, x, y).d > rad);
    // peaks far off, never near the course: a rock cone with a snow cap
    for (let y = y0; y < y1; y += 40 + r() * 30)
      for (const side of [-1, 1]) {
        const rad = 18 + r() * 22;
        const x = side < 0 ? minX - 50 - rad - r() * 80 : maxX + 50 + rad + r() * 80;
        const tall = 35 + r() * 45;
        const g = new THREE.Group();
        const cone = new THREE.Mesh(new THREE.ConeGeometry(rad, tall, 7 + Math.floor(r() * 3), 3), rockMat);
        cone.position.y = tall / 2;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.42, tall * 0.42, 7), capMat);
        cap.position.y = tall - tall * 0.21 + 0.2;
        g.add(cone, cap);
        g.rotation.y = r() * 3;
        g.position.copy(W3(x, y + r() * 20, this.floorY));
        this.scene.add(g);
      }
    // pines on the valley floor
    for (let y = y0 + 20; y < y1 - 40; y += 8)
      for (let k = 0; k < 2; k++) {
        const x = minX - 30 + r() * (maxX - minX + 60);
        const yy = y + r() * 5;
        if (!free(x, yy, 4)) continue;
        this.scene.add(this.pine(x, yy, this.floorY, 0.5, 1.2 + r() * 1.2));
      }
    // the sky: deep blue overhead to pale at the horizon
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(440, 24, 12),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: { top: { value: new THREE.Color("#3f86c9") }, bottom: { value: new THREE.Color(ALPINE) } },
        vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: "uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float t = clamp(vP.y * 2.0, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, t), 1.0); }",
      }),
    );
    sky.renderOrder = -1;
    this.skyDome = sky;
    this.scene.add(sky);
    // falling snow round the camera
    const N = this.quality > 0 ? 700 : 300;
    const pos = new Float32Array(N * 3);
    const v = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (r() - 0.5) * 60;
      pos[i * 3 + 1] = r() * 30;
      pos[i * 3 + 2] = (r() - 0.5) * 60;
      v[i] = 0.6 + r() * 0.8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const flake = canvasTex(
      32,
      32,
      (c) => {
        const gr = c.createRadialGradient(16, 16, 0, 16, 16, 16);
        gr.addColorStop(0, "rgba(255,255,255,1)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = gr;
        c.fillRect(0, 0, 32, 32);
      },
      false,
    );
    this.disposables.push(flake);
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.16, map: flake, transparent: true, depthWrite: false, opacity: 0.9 }));
    pts.frustumCulled = false;
    this.scene.add(pts);
    this.snow = { pts, v };
  }

  private stepSnow(dt: number) {
    const sn = this.snow!;
    const pos = sn.pts.geometry.attributes.position as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    const t = performance.now() / 1000;
    for (let i = 0; i < sn.v.length; i++) {
      a[i * 3 + 1] -= sn.v[i] * dt;
      a[i * 3] += Math.sin(t * 0.7 + i) * 0.15 * dt;
      if (a[i * 3 + 1] < -2) a[i * 3 + 1] += 32;
    }
    pos.needsUpdate = true;
    // the cloud stays round where the camera looks
    sn.pts.position.set(this.camNow.tx, 0, -this.camNow.ty);
  }

  private buildScenery() {
    const r = rnd(7);
    const free = (x: number, y: number, m: number) => this.course.every((h) => x < h.minX - m || x > h.maxX + m || y < h.minY - m || y > h.maxY + m || nearest(h, x, y).d > m);
    const top = this.course[this.course.length - 1].maxY + 30;
    for (let y = -20; y < top; y += 6) {
      for (let k = 0; k < 3; k++) {
        const x = (r() - 0.5) * 70;
        const yy = y + r() * 6;
        const kind = r();
        if (!free(x, yy, kind < 0.25 ? 3.4 : 1.4)) continue;
        if (kind < 0.12) this.palm(x, yy, r);
        else if (kind < 0.22) this.rocks(x, yy, r);
        else this.lily(x, yy, 0.4 + r() * 0.6, r);
      }
    }
  }
  private palm(x: number, y: number, r: () => number) {
    const g = new THREE.Group();
    const isl = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.2, 0.6, 22), this.mats.sandIsle);
    isl.position.y = WATER_Y + 0.1;
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 2.8, 8), this.mats.trunk);
    tr.position.y = 0.6;
    tr.rotation.z = 0.15;
    g.add(isl, tr);
    for (let i = 0; i < 6; i++) {
      const l = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.9, 4), this.mats.leaf);
      l.position.set(Math.cos(i) * 0.75 + 0.2, 2.0, Math.sin(i) * 0.75);
      l.rotation.set(Math.sin(i) * 1.2, 0, -Math.cos(i) * 1.2);
      g.add(l);
    }
    g.position.copy(W3(x, y));
    g.rotation.y = r() * 6;
    this.add(g);
  }
  private rocks(x: number, y: number, r: () => number) {
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35 + r() * 0.4), this.mats.rock);
      m.position.copy(W3(x + (r() - 0.5) * 1.4, y + (r() - 0.5) * 1.4, WATER_Y + 0.1));
      this.add(m);
    }
  }
  private lily(x: number, y: number, rad: number, r: () => number) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(rad, 18, 0.35, Math.PI * 2 - 0.5), this.mats.lily);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = r() * 6;
    m.position.copy(W3(x, y, WATER_Y + 0.02));
    this.scene.add(m);
  }

  /* ---------------- per frame ---------------- */

  /* ---------------- effects ---------------- */
  private buildFx() {
    const N = 360;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const dot = canvasTex(
      64,
      64,
      (c) => {
        const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(255,255,255,1)");
        gr.addColorStop(0.35, "rgba(255,255,255,.8)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = gr;
        c.fillRect(0, 0, 64, 64);
      },
      false,
    );
    this.disposables.push(dot);
    const mat = new THREE.PointsMaterial({ size: 0.36, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false });
    const pts = new THREE.Points(g, mat);
    pts.frustumCulled = false;
    pts.renderOrder = 15;
    this.scene.add(pts);
    const rings: { m: THREE.Mesh; t: number; max: number; r0: number; r1: number }[] = [];
    // a shockwave: a soft band that's brightest at its leading edge and fades inwards
    const wave = canvasTex(
      128,
      128,
      (c) => {
        const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64);
        gr.addColorStop(0, "rgba(255,255,255,0)");
        gr.addColorStop(0.55, "rgba(255,255,255,0.05)");
        gr.addColorStop(0.86, "rgba(255,255,255,0.55)");
        gr.addColorStop(0.94, "rgba(255,255,255,1)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = gr;
        c.fillRect(0, 0, 128, 128);
      },
      false,
    );
    this.disposables.push(wave);
    for (let i = 0; i < 10; i++) {
      const rg = new THREE.PlaneGeometry(2, 2);
      rg.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: wave, color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.visible = false;
      m.renderOrder = 14;
      this.scene.add(m);
      rings.push({ m, t: 0, max: 0, r0: 0, r1: 0 });
    }
    const glints: { s: THREE.Sprite; t: number; max: number; vx: number; vy: number; vz: number }[] = [];
    const star = canvasTex(
      64,
      64,
      (c) => {
        const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(255,255,255,1)");
        gr.addColorStop(0.2, "rgba(255,255,255,.55)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = gr;
        c.fillRect(0, 0, 64, 64);
        c.fillStyle = "rgba(255,255,255,.9)";
        c.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          const r = k % 2 ? 6 : 31;
          c.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r);
        }
        c.fill();
      },
      false,
    );
    this.disposables.push(star);
    for (let i = 0; i < 14; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: star, color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      sp.visible = false;
      sp.renderOrder = 16;
      this.scene.add(sp);
      glints.push({ s: sp, t: 0, max: 0, vx: 0, vy: 0, vz: 0 });
    }
    const aura: THREE.Sprite[] = [];
    for (let i = 0; i < 8; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: "#ffffff", transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.scale.set(0.9, 0.9, 0.9);
      sp.visible = false;
      this.scene.add(sp);
      aura.push(sp);
    }
    this.fx = { pts, pos, col, p: [], rings, aura, glints };
  }

  /** A burst of sparks at a spot on the course (game x, y and a height), in the given colours. */
  /** Every ball plain white except yours (`mine`), which gets your look from Me → Rewards. */
  skinBalls(mine: number, look: { color: string; glow?: string } | undefined) {
    for (let i = 0; i < this.ballMeshes.length; i++) this.setBallSkin(i, i === mine ? look : { color: "#ffffff" });
  }

  /** A player's ball look (Me → Rewards, src/lib/rewards.ts BALL_LOOK): colour and an optional glow. */
  setBallSkin(i: number, look: { color: string; glow?: string } | undefined) {
    const bm = this.ballMeshes[i];
    if (!bm || !look) return;
    const mat = bm.ball.material as THREE.MeshStandardMaterial;
    mat.color.set(look.color);
    mat.emissive.set(look.glow ?? "#000000");
    mat.emissiveIntensity = look.glow ? 0.9 : 1;
  }

  burst(x: number, y: number, h: number, colors: string[], n = 16, speed = 2.6) {
    if (!this.fx) return;
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      if (this.fx.p.length >= 360) this.fx.p.shift();
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
      const v = speed * (0.55 + Math.random() * 0.6);
      c.set(colors[i % colors.length]);
      const life = 0.45 + Math.random() * 0.35;
      this.fx.p.push({ x, y, z: h + 0.12, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 1.2 + Math.random() * 2.2, life, max: life, r: c.r, g: c.g, b: c.b });
    }
  }
  /** Sparks thrown mostly one way (nx, ny), spread over ±`spread` radians, rising as they go. */
  spray(x: number, y: number, h: number, nx: number, ny: number, colors: string[], n: number, speed: number, spread: number) {
    if (!this.fx) return;
    const c = new THREE.Color();
    const a0 = Math.atan2(ny, nx);
    for (let i = 0; i < n; i++) {
      if (this.fx.p.length >= 360) this.fx.p.shift();
      const a = a0 + (Math.random() * 2 - 1) * spread;
      const v = speed * (0.45 + Math.random() * 0.75);
      c.set(colors[i % colors.length]);
      const life = 0.35 + Math.random() * 0.45;
      this.fx.p.push({ x, y, z: h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 0.8 + Math.random() * 2.6, life, max: life, r: c.r, g: c.g, b: c.b });
    }
  }
  /** A few big star glints that pop out of a spot and fade. */
  glints(x: number, y: number, h: number, color: string, n: number) {
    if (!this.fx) return;
    for (let i = 0; i < n; i++) {
      const g = this.fx.glints.reduce((a, b) => (a.t <= 0 ? a : b.t <= 0 ? b : a.t < b.t ? a : b));
      const a = Math.random() * Math.PI * 2;
      g.t = g.max = 0.35 + Math.random() * 0.25;
      g.vx = Math.cos(a) * 1.4;
      g.vy = Math.sin(a) * 1.4;
      g.vz = 1.5 + Math.random();
      g.s.position.copy(W3(x, y, h));
      (g.s.material as THREE.SpriteMaterial).color.set(color);
      g.s.visible = true;
    }
  }
  /** Holed: a fountain of confetti out of the cup and a few star glints (more for a good score). */
  celebrate(x: number, y: number, h: number, big: boolean) {
    const cols = ["#ffe14d", "#ff5c8a", "#c8f53b", "#25e6ff", "#ffffff", "#ff8a3d"];
    for (let k = 0; k < (big ? 3 : 1); k++) this.burst(x, y, h + 0.1, cols, big ? 34 : 20, 2.2 + k * 0.8);
    this.glints(x, y, h + 0.4, "#fff3b0", big ? 7 : 3);
    this.ringAt(x, y, h, "#ffe14d", 0.25, big ? 2.4 : 1.4, 0.55);
  }
  /** A ring on the ground that grows and fades. */
  ringAt(x: number, y: number, h: number, color: string, r0: number, r1: number, secs = 0.4) {
    if (!this.fx) return;
    const r = this.fx.rings.reduce((a, b) => (a.t <= 0 ? a : b.t <= 0 ? b : a.t < b.t ? b : a));
    r.t = r.max = secs;
    r.r0 = r0;
    r.r1 = r1;
    r.m.position.copy(W3(x, y, h + 0.03));
    (r.m.material as THREE.MeshBasicMaterial).color.set(color);
    r.m.visible = true;
  }

  /** Per ball each frame: an item's glow, a burst and a trail off speed pads, and a flash off bumpers. */
  private ballEffects(hole: Hole, i: number, b: BallView, h: number) {
    if (!this.fx) return;
    if (this.fxHole !== hole) {
      this.fxHole = hole;
      this.ballFx = [];
    }
    const au = this.fx.aura[i];
    if (au) {
      au.visible = !!b.aura && !b.sunk;
      if (au.visible) {
        (au.material as THREE.SpriteMaterial).color.set(b.aura!);
        au.position.copy(W3(b.x, b.y, h + BALL_R));
        const k = 0.75 + Math.sin(performance.now() / 120) * 0.08;
        au.scale.set(k, k, k);
      }
    }
    let st = this.ballFx[i];
    if (!st) st = this.ballFx[i] = { x: b.x, y: b.y, z: h, pads: new Set(), trail: 0, col: new THREE.Color("#ffb020") };
    const moved = Math.hypot(b.x - st.x, b.y - st.y);
    // speed pads: entering one fires a burst, a ring and a trail behind the ball
    hole.padsC.forEach((p, k) => {
      const inside = (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < p.r * p.r;
      if (inside && !st.pads.has(k) && moved > 0.001) {
        const pc = this.theme === "neon" ? "#ffd23c" : "#ffb020";
        this.burst(b.x, b.y, h, [pc, "#ffffff", "#c8f53b"], 24, 2.8);
        this.ringAt(p.x, p.y, heightAt(hole, p.x, p.y), pc, p.r * 0.6, p.r * 2.4, 0.6);
        st.trail = 0.9;
        st.col.set(pc);
      }
      if (inside) st.pads.add(k);
      else st.pads.delete(k);
    });
    // a fast ball leaves sparks behind it while the boost lasts
    if (st.trail > 0 && moved > 0.02 && this.fx.p.length < 360) {
      const life = 0.45;
      this.fx.p.push({ x: b.x, y: b.y, z: h + 0.12, vx: (st.x - b.x) * 20, vy: (st.y - b.y) * 20, vz: 0.4, life, max: life, r: st.col.r, g: st.col.g, b: st.col.b });
    }
    // bumpers on this hole: a ball touching one makes it pulse and flash
    for (const pf of this.postFx) {
      if (this.course[pf.hi] !== hole || pf.cool > 0 || moved < 0.004) continue;
      const dd = Math.hypot(b.x - pf.x, b.y - pf.y);
      if (dd < POST_R + BALL_R + 0.06 && Math.abs(h - heightAt(hole, pf.x, pf.y)) < 0.5) {
        pf.pulse = 1;
        pf.cool = 0.25;
        pf.nx = (b.x - pf.x) / (dd || 1);
        pf.ny = (b.y - pf.y) / (dd || 1);
        const ph = heightAt(hole, pf.x, pf.y);
        // sparks fly out of the side the ball struck, a few big glints, and a soft shockwave in the bumper's colour
        const sx = pf.x + pf.nx * POST_R;
        const sy = pf.y + pf.ny * POST_R;
        this.spray(sx, sy, ph + 0.22, pf.nx, pf.ny, this.bumperSparks, 26, 4.2, 1.1);
        this.glints(sx, sy, ph + 0.3, this.bumperCap, 4);
        this.ringAt(pf.x, pf.y, ph, this.bumperCap, POST_R * 0.9, POST_R * 5, 0.5);
      }
    }
    st.x = b.x;
    st.y = b.y;
    st.z = h;
  }

  private stepFx(dt: number) {
    if (!this.fx) return;
    dt = Math.min(0.05, Math.max(0, dt));
    const f = this.fx;
    if (this.snow) this.stepSnow(dt);
    if (this.iceSheen) this.iceSheen.offset.x = (this.iceSheen.offset.x + dt * 0.035) % 1;
    for (const st of this.ballFx) if (st) st.trail = Math.max(0, st.trail - dt);
    for (const pf of this.postFx) {
      pf.cool = Math.max(0, pf.cool - dt);
      if (pf.pulse > 0) {
        pf.pulse = Math.max(0, pf.pulse - dt * 1.6);
        // a damped spring: squashes, overshoots and settles, leaning away from where it was struck
        const t = (1 - pf.pulse) / 1.6;
        const w = Math.exp(-7 * t) * Math.sin(t * 30);
        pf.g.scale.set(1 + 0.22 * w, 1 - 0.3 * w, 1 + 0.22 * w);
        pf.g.rotation.set(pf.ny * 0.22 * w, 0, pf.nx * 0.22 * w);
        pf.cap.emissiveIntensity = 0.25 + 3.2 * Math.max(0, pf.pulse - 0.45) * 1.8;
        if (pf.pulse === 0) {
          pf.g.scale.set(1, 1, 1);
          pf.g.rotation.set(0, 0, 0);
          pf.cap.emissiveIntensity = 0.25;
        }
      }
    }
    // big glints: shrink and fade
    for (const gl of f.glints) {
      if (gl.t <= 0) continue;
      gl.t -= dt;
      const u = Math.max(0, gl.t) / gl.max;
      gl.s.position.x += gl.vx * dt;
      gl.s.position.y += gl.vz * dt;
      gl.s.position.z -= gl.vy * dt;
      gl.vz -= 4 * dt;
      const k = 0.15 + 0.5 * u;
      gl.s.scale.set(k, k, k);
      (gl.s.material as THREE.SpriteMaterial).opacity = u;
      if (gl.t <= 0) gl.s.visible = false;
    }
    for (const r of f.rings) {
      if (r.t <= 0) continue;
      r.t -= dt;
      const u = 1 - Math.max(0, r.t) / r.max;
      const s = r.r0 + (r.r1 - r.r0) * (1 - (1 - u) * (1 - u));
      r.m.scale.set(s, 1, s);
      (r.m.material as THREE.MeshBasicMaterial).opacity = 0.95 * (1 - u) * (1 - u * 0.3);
      if (r.t <= 0) r.m.visible = false;
    }
    let n = 0;
    const keep: typeof f.p = [];
    for (const q of f.p) {
      q.life -= dt;
      if (q.life <= 0) continue;
      q.vz -= 7 * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.z = Math.max(q.z + q.vz * dt, -20);
      q.vx *= 1 - 2.5 * dt;
      q.vy *= 1 - 2.5 * dt;
      keep.push(q);
      const k = q.life / q.max;
      f.pos[n * 3] = q.x;
      f.pos[n * 3 + 1] = q.z;
      f.pos[n * 3 + 2] = -q.y;
      f.col[n * 3] = q.r * k;
      f.col[n * 3 + 1] = q.g * k;
      f.col[n * 3 + 2] = q.b * k;
      n++;
    }
    f.p = keep;
    const g = f.pts.geometry;
    g.setDrawRange(0, n);
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  setSize(w: number, h: number, dpr: number) {
    this.renderer.setPixelRatio(Math.min(dpr, this.quality));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setBalls(hole: Hole, balls: BallView[]) {
    this.ballMeshes.forEach((bm, i) => {
      const b = balls[i];
      if (!b || !b.visible) {
        bm.ball.visible = bm.ring.visible = bm.ice.visible = false;
        if (this.fx?.aura[i]) this.fx.aura[i].visible = false;
        return;
      }
      const h = b.h ?? heightAt(hole, b.x, b.y);
      bm.ice.visible = !!b.ice;
      if (b.ice) {
        bm.ice.position.copy(W3(b.x, b.y, h + 0.27));
        bm.ice.rotation.y = 0.5;
      }
      bm.ball.visible = true;
      // a Ghost ball is see-through while it rolls
      const mat = bm.ball.material as THREE.MeshStandardMaterial;
      const op = b.ghost ? 0.38 : 1;
      if (mat.opacity !== op) {
        mat.transparent = op < 1;
        mat.opacity = op;
        mat.needsUpdate = true;
      }
      bm.ball.castShadow = !b.ghost;
      // roll it: turn about the axis across its way by the distance it went; squash it when it lands hard
      let rs = this.ballRoll[i];
      if (!rs) rs = this.ballRoll[i] = { x: b.x, y: b.y, h, dh: 0, squash: 0, t: performance.now() };
      const dx = b.x - rs.x;
      const dy = b.y - rs.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1e-5 && dist < 2) bm.ball.rotateOnWorldAxis(new THREE.Vector3(-dy / dist, 0, -dx / dist), dist / BALL_R);
      const dh = h - rs.h;
      const now = performance.now();
      const fdt = Math.min(0.1, (now - rs.t) / 1000);
      if (rs.dh < -0.035 && dh >= -0.002 && !b.sunk) {
        rs.squash = Math.min(1, -rs.dh * 9);
        this.burst(b.x, b.y, h, this.theme === "frost" ? ["#ffffff", "#dbeefb"] : this.theme === "neon" ? ["#25e6ff", "#ffffff"] : ["#e8c39e", "#f6e2c0", "#c9a77a"], 10, 1.4);
      }
      rs.squash = Math.max(0, rs.squash - fdt * 5);
      const sq = rs.squash * Math.cos((1 - rs.squash) * 6);
      bm.ball.scale.set(1 + 0.22 * sq, 1 - 0.3 * sq, 1 + 0.22 * sq);
      rs.x = b.x;
      rs.y = b.y;
      rs.dh = dh;
      rs.h = h;
      rs.t = now;
      // into the cup: it drops in, faster as it goes
      const sk = b.sunk ?? 0;
      bm.ball.position.copy(W3(b.x, b.y, h + BALL_R * (1 - 0.3 * sq) - sk * sk * 0.5));
      this.ballEffects(hole, i, b, h);
      bm.ring.visible = !!b.ring && !b.sunk;
      (bm.ring.material as THREE.MeshBasicMaterial).color.set(b.color);
      bm.ring.position.copy(W3(b.x, b.y, h + 0.035));
    });
  }

  /** The rolling ball's trail (null clears it). */
  trailTo(hole: Hole | null, x?: number, y?: number) {
    if (!hole) {
      this.trailPts = [];
    } else {
      this.trailPts.push(W3(x!, y!, heightAt(hole, x!, y!) + 0.05));
      if (this.trailPts.length > 70) this.trailPts.shift();
    }
    this.trail.geometry.setFromPoints(this.trailPts);
  }

  /**
   * The aim: one arrow from the ball the way the putt goes. Its length is the power, and so is its colour:
   * green soft, yellow medium, red full. Drawn on top of everything, so it never sinks into a slope.
   */
  setAim(hole: Hole, aim: AimView) {
    this.aimDots.count = 0;
    if (!aim) {
      this.arrow.visible = false;
      this.arrowHead.visible = false;
      return;
    }
    const h = heightAt(hole, aim.x, aim.y) + 0.1;
    const dx = Math.cos(aim.a);
    const dy = Math.sin(aim.a);
    const len = 0.6 + aim.p * 3.4;
    const col = aim.p < 0.4 ? "#3ddc5a" : aim.p < 0.75 ? "#ffd23c" : "#ff3b3b";
    const yaw = Math.atan2(dy, dx);
    const start = BALL_R + 0.12;
    const shaft = Math.max(0.05, len - 0.5);
    this.arrow.visible = this.arrowHead.visible = true;
    this.arrow.scale.set(shaft, 1, 1);
    this.arrow.position.copy(W3(aim.x + dx * (start + shaft / 2), aim.y + dy * (start + shaft / 2), h));
    this.arrow.rotation.set(0, yaw, 0);
    this.arrowHead.position.copy(W3(aim.x + dx * (start + shaft), aim.y + dy * (start + shaft), h));
    this.arrowHead.rotation.set(0, yaw, 0);
    (this.arrow.material as THREE.MeshBasicMaterial).color.set(aim.plain ? "#ffffff" : col);
    (this.arrowHead.material as THREE.MeshBasicMaterial).color.set(aim.plain ? "#ffffff" : col);
    // Easy: dots along where the ball really rolls (bounces included), carrying on from the arrow's tip
    const g = aim.guide;
    if (g && g.length >= 4) {
      const m4 = new THREE.Matrix4();
      const step = 0.46;
      let walked = 0;
      // from just past the arrow's tip, for guideLen more
      let next = start + shaft + 0.75;
      const until = next + aim.guideLen;
      let n = 0;
      for (let k = 1; k < g.length / 2 && n < 60; k++) {
        const x0 = g[k * 2 - 2],
          y0 = g[k * 2 - 1],
          x1 = g[k * 2],
          y1 = g[k * 2 + 1];
        const sl = Math.hypot(x1 - x0, y1 - y0);
        while (sl > 0 && next <= walked + sl && next <= until && n < 60) {
          const f = (next - walked) / sl;
          const px = x0 + (x1 - x0) * f,
            py = y0 + (y1 - y0) * f;
          const sz = 1 - ((next - (until - aim.guideLen)) / aim.guideLen) * 0.5;
          m4.makeScale(sz, sz, sz).setPosition(W3(px, py, heightAt(hole, px, py) + 0.09));
          this.aimDots.setMatrixAt(n++, m4);
          next += step;
        }
        walked += sl;
        if (walked > until) break;
      }
      this.aimDots.count = n;
      this.aimDots.instanceMatrix.needsUpdate = true;
    }
  }

  /** Swap in the same course with other timings (Hard: faster windmills and logs). Same holes, same order. */
  setCourse(course: Hole[]) {
    for (const e of this.mills) e.m = course[e.hi].millsC[e.k];
    for (const e of this.movers) e.m = course[e.hi].movers![e.k];
    for (const e of this.spinners) e.sp = course[e.hi].spinners![e.k];
  }

  setLesson(hole: Hole, path: Float32Array | null) {
    if (!path) {
      this.lessonLine.visible = this.lessonEnd.visible = false;
      return;
    }
    const pts: THREE.Vector3[] = [];
    const n = path.length / 2;
    for (let k = 0; k < n; k += 3) pts.push(W3(path[k * 2], path[k * 2 + 1], heightAt(hole, path[k * 2], path[k * 2 + 1]) + 0.06));
    const ex = path[(n - 1) * 2],
      ey = path[(n - 1) * 2 + 1];
    pts.push(W3(ex, ey, heightAt(hole, ex, ey) + 0.06));
    this.lessonLine.geometry.setFromPoints(pts);
    this.lessonLine.computeLineDistances();
    this.lessonLine.visible = true;
    this.lessonEnd.position.copy(W3(ex, ey, heightAt(hole, ex, ey) + 0.03));
    this.lessonEnd.visible = true;
  }

  setBoxes(hole: number, taken: boolean) {
    this.boxes.forEach((list, i) =>
      list.forEach((b, k) => {
        const vis = !(i === hole && taken) && i >= hole;
        // a ? box taken on the hole being played pops in a burst of colour
        if (b.visible && !vis && i === hole && taken) {
          this.burst(b.position.x, -b.position.z, b.position.y, ["#ffe14d", "#ff7a3d", "#c8f53b", "#25e6ff"], 26, 3.2);
          this.ringAt(b.position.x, -b.position.z, b.position.y - 0.6, "#ffd23c", 0.3, 1.6, 0.5);
        }
        b.visible = vis;
        (this.boxSeen[i] ??= [])[k] = vis;
      }),
    );
  }

  setBillboard(hole: Hole | null, img: HTMLImageElement | HTMLCanvasElement | null) {
    if (!hole || !img) {
      this.billboard.visible = false;
      return;
    }
    if ((this.billboardMat.map?.image as unknown) !== img) {
      this.billboardMat.map?.dispose();
      const t = new THREE.Texture(img);
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      this.billboardMat.map = t;
      this.billboardMat.needsUpdate = true;
    }
    const x = hole.maxX + 3.2;
    const y = (hole.minY + hole.maxY) / 2;
    this.billboard.position.copy(W3(x, y, 0));
    this.billboard.rotation.y = -Math.PI / 2 + 0.35;
    this.billboard.visible = true;
  }

  /** Game point under a screen point (CSS px), on the level of height h. */
  pick(px: number, py: number, w: number, hgt: number, h: number): { x: number; y: number } | null {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2((px / w) * 2 - 1, -(py / hgt) * 2 + 1), this.camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -h);
    const out = new THREE.Vector3();
    if (!ray.ray.intersectPlane(plane, out)) return null;
    return { x: out.x, y: -out.z };
  }
  /** Screen point (CSS px) of a game point. */
  project(x: number, y: number, h: number, w: number, hgt: number) {
    const v = W3(x, y, h).project(this.camera);
    return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * hgt, behind: v.z > 1 };
  }

  render(tick: number, now: number, dtMs: number) {
    for (const { m, sails } of this.mills) sails.rotation.x = millAt(m, tick).a;
    for (const mv of this.movers) {
      const p = moverAt(mv.m, tick);
      // the ground under it (a boulder rolls down a slope), and a rolling skin turns as it goes
      mv.mesh.position.copy(W3(p.x, p.y, heightAt(mv.hole, p.x, p.y) + mv.h));
      if (mv.m.skin === "snowman") {
        // waddle, bob, and face the way it's walking
        const q = moverAt(mv.m, tick + 2);
        const dx = mv.m.b.x - mv.m.a.x;
        const dy = mv.m.b.y - mv.m.a.y;
        const fwd = (q.x - p.x) * dx + (q.y - p.y) * dy >= 0;
        const g0 = mv.mesh.children[0];
        g0.rotation.y = Math.atan2(dy, dx) + (fwd ? 0 : Math.PI);
        g0.rotation.x = Math.sin(tick * 0.16) * 0.13;
        mv.mesh.position.y += Math.abs(Math.sin(tick * 0.16)) * 0.06;
      }
      if (mv.roll) {
        const r = Math.max(0.3, mv.m.hx);
        const dx = mv.m.b.x - mv.m.a.x;
        const dy = mv.m.b.y - mv.m.a.y;
        const along = ((p.x - mv.m.a.x) * dx + (p.y - mv.m.a.y) * dy) / Math.max(1e-6, Math.hypot(dx, dy));
        mv.roll.rotation.z = -along / r;
      }
    }
    for (const { sp, g } of this.spinners) g.rotation.y = spinAt(sp, tick);
    this.stepFx(dtMs / 1000);
    for (const list of this.boxes)
      for (const b of list) {
        b.rotation.y = now / 700;
        b.rotation.x = 0.4 + Math.sin(now / 900) * 0.15;
      }
    if (this.theme !== "canyon" && this.theme !== "frost" && this.theme !== "garden") {
      const wm = (this.mats.water as THREE.MeshStandardMaterial).map!;
      wm.offset.x = (now / 90000) % 1;
      wm.offset.y = (now / 140000) % 1;
    }
    // camera: ease towards the wanted view
    const k = 1 - Math.exp(-dtMs / 170);
    const c = this.camNow;
    const w = this.cam;
    let dy = w.yaw - c.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    c.yaw += dy * k;
    c.tx += (w.tx - c.tx) * k;
    c.ty += (w.ty - c.ty) * k;
    c.th += (w.th - c.th) * k;
    c.pitch += (w.pitch - c.pitch) * k;
    c.dist += (w.dist - c.dist) * k;
    this.place();
    if (this.skyDome) this.skyDome.position.copy(this.camera.position);
    this.sun.position.copy(W3(c.tx + 12, c.ty + 6, 26));
    this.sun.target.position.copy(W3(c.tx, c.ty, 0));
    this.renderer.render(this.scene, this.camera);
  }
  /** Jump the camera straight to the wanted view (no easing). */
  snap() {
    Object.assign(this.camNow, this.cam);
    this.place();
  }
  /** Turn / tilt / zoom straight away (a finger on the course): no easing, so the view sticks to the finger. */
  turn(dYaw: number, dPitch: number, dist?: number) {
    this.cam.yaw += dYaw;
    this.camNow.yaw += dYaw;
    this.cam.pitch = Math.max(0.22, Math.min(1.4, this.cam.pitch + dPitch));
    this.camNow.pitch = this.cam.pitch;
    if (dist !== undefined) this.cam.dist = this.camNow.dist = Math.max(4, Math.min(this.maxDist, dist));
    this.place();
  }
  /** Slide the view across the course with a finger (screen pixels; `hPx` = the view's height), staying near the course. */
  pan(dx: number, dy: number, hPx: number) {
    const k = (this.camNow.dist * 1.15) / Math.max(200, hPx);
    const fx = Math.cos(this.camNow.yaw);
    const fy = Math.sin(this.camNow.yaw);
    // screen right is (fy, -fx) on the course; dragging moves the course with the finger
    const mx = (-fy * dx + fx * dy) * k;
    const my = (fx * dx + fy * dy) * k;
    const b = this.bounds;
    this.cam.tx = this.camNow.tx = Math.max(b.x0, Math.min(b.x1, this.camNow.tx + mx));
    this.cam.ty = this.camNow.ty = Math.max(b.y0, Math.min(b.y1, this.camNow.ty + my));
    this.place();
  }
  private place() {
    const c = this.camNow;
    const fx = Math.cos(c.yaw),
      fy = Math.sin(c.yaw);
    const back = c.dist * Math.cos(c.pitch);
    this.camera.position.copy(W3(c.tx - fx * back, c.ty - fy * back, c.th + c.dist * Math.sin(c.pitch)));
    this.camera.lookAt(W3(c.tx, c.ty, c.th));
    this.camera.updateMatrixWorld();
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    Object.values(this.mats).forEach((m) => {
      const map = (m as THREE.MeshStandardMaterial).map;
      map?.dispose();
      m.dispose();
    });
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
  }
}
