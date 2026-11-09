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
  dirDeg,
  heightAt,
  millAt,
  moverAt,
  nearest,
  spinAt,
  type Hole,
  type Spinner,
} from "./engine";

import type { Theme } from "./courses";
export type { Theme };

const RAIL_W = 0.38;
const WATER_Y = -0.9;
const S = 1000;
const SKY = "#bdeefa";
const NIGHT = "#0b1030";

export type BallView = { x: number; y: number; color: string; visible: boolean; ring?: boolean; sunk?: number; ice?: boolean; h?: number; ghost?: boolean };
export type AimView = { x: number; y: number; a: number; p: number; guide: Float32Array | null; guideLen: number; plain?: boolean } | null;

type Poly = { X: number; Y: number }[];

const W3 = (x: number, y: number, h = 0) => new THREE.Vector3(x, h, -y);

function offsetPiece(pts: [number, number, number?][], d: number): Poly[] {
  const co = new ClipperLib.ClipperOffset(2, 0.008 * S);
  co.AddPath(
    pts.map(([x, y]) => ({ X: Math.round(x * S), Y: Math.round(y * S) })),
    ClipperLib.JoinType.jtRound,
    ClipperLib.EndType.etOpenRound,
  );
  const out = new ClipperLib.Paths();
  co.Execute(out, d * S);
  return out;
}
function clip(subj: Poly[], cl: Poly[], type: number): { outer: Poly; holes: Poly[] }[] {
  const c = new ClipperLib.Clipper();
  c.AddPaths(subj, ClipperLib.PolyType.ptSubject, true);
  if (cl.length) c.AddPaths(cl, ClipperLib.PolyType.ptClip, true);
  const tree = new ClipperLib.PolyTree();
  c.Execute(type, tree, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return ClipperLib.JS.PolyTreeToExPolygons(tree);
}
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
  private movers: { m: NonNullable<Hole["movers"]>[number]; mesh: THREE.Object3D; h: number; hi: number; k: number }[] = [];
  private boxes: THREE.Mesh[][] = [];
  private spinners: { sp: Spinner; g: THREE.Group; hi: number; k: number }[] = [];
  private theme: Theme;
  /** Where the islands' sides reach down to: the water, or the grid far below on Neon City. */
  private floorY: number;
  private water: THREE.Mesh;
  private ballMeshes: { ball: THREE.Mesh; ring: THREE.Mesh; ice: THREE.Mesh }[] = [];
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

  constructor(canvas: HTMLCanvasElement, course: Hole[], opts: { low: boolean; theme?: Theme }) {
    this.course = course;
    this.theme = opts.theme ?? "lake";
    const neon = this.theme === "neon";
    this.floorY = neon ? -5 : WATER_Y;
    this.quality = 2;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !opts.low, powerPreference: "high-performance" });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.camera = new THREE.PerspectiveCamera(52, 1, 0.1, 260);
    const sc = this.scene;
    sc.background = new THREE.Color(neon ? NIGHT : SKY);
    sc.fog = neon ? new THREE.Fog(NIGHT, 45, 150) : new THREE.Fog(SKY, 34, 95);
    sc.add(neon ? new THREE.HemisphereLight("#b9c8ff", "#1a1a3a", 1.6) : new THREE.HemisphereLight("#ffffff", "#2a8fb5", 1.55));
    this.sun = neon ? new THREE.DirectionalLight("#e6eeff", 2) : new THREE.DirectionalLight("#fff4e0", 2.3);
    this.sun.castShadow = true;
    const sm = opts.low ? 1024 : 2048;
    this.sun.shadow.mapSize.set(sm, sm);
    Object.assign(this.sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 80 });
    this.sun.shadow.bias = -0.0008;
    sc.add(this.sun, this.sun.target);

    this.buildMaterials();
    // water
    const wtex = this.mats.water as THREE.MeshStandardMaterial;
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(600, 900), wtex);
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(0, this.floorY, -250);
    this.water.receiveShadow = true;
    sc.add(this.water);

    course.forEach((h, i) => this.buildHole(h, i));
    this.buildWalkways();
    if (neon) this.buildSkyline();
    else this.buildScenery();

    // balls (up to 8 for later)
    for (let i = 0; i < 8; i++) {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 24, 16), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.25 }));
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
    const felt = canvasTex(64, 64, (g) => {
      g.fillStyle = "#5fd04f";
      g.fillRect(0, 0, 64, 64);
      g.fillStyle = "#69d959";
      g.fillRect(0, 0, 64, 32);
    });
    felt.repeat.set(0.45, 0.45);
    m.felt = new THREE.MeshStandardMaterial({ map: felt, roughness: 0.92, vertexColors: true });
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

  private buildHole(h: Hole, index: number) {
    const inner: Poly[] = [];
    const outer: Poly[] = [];
    const baseP: Poly[] = [];
    for (const pc of h.pieces) {
      const hw = (pc.w ?? 3.2) / 2;
      inner.push(...offsetPiece(pc.pts, hw));
      const o = offsetPiece(pc.pts, hw + RAIL_W);
      outer.push(...o);
      if (pc.kind !== "bridge") baseP.push(...o);
    }
    const ring = clip(outer, inner, ClipperLib.ClipType.ctDifference);
    const rail = new THREE.Mesh(lifted(h, ring, RAIL_H + 0.3, -0.3), this.mats.rail);
    this.add(rail);
    if (baseP.length) {
      // the island's sides: walls from the water up to just under the green (no top, so nothing pokes through)
      for (const e of clip(baseP, [], ClipperLib.ClipType.ctUnion)) for (const ring of [e.outer, ...e.holes]) this.add(this.wall(h, dense(ring, 0.3)));
    }
    // the playing surface: a fine grid following the heights, cut to the inside of the rails
    // Neon City's fields are wide and mostly flat: a coarser grid keeps the build quick on phones
    const cell = this.theme === "neon" ? 0.45 : 0.3;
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
        if (n.d < -cell * 0.75) {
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
        for (const e of clip([sq], inner, ClipperLib.ClipType.ctIntersection)) {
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
    // planks (bridges) and wet planks (the slick dock): exact shapes on top of the grid, so their edge with the
    // green is a clean line, not grid steps. Where a green's rounded end overlaps them, the green shows.
    const feltP = h.pieces.filter((pc) => (pc.kind ?? "felt") === "felt").flatMap((pc) => offsetPiece(pc.pts, (pc.w ?? 3.2) / 2));
    for (const kind of ["bridge", "ice"] as const) {
      const ps = h.pieces.filter((pc) => pc.kind === kind).flatMap((pc) => offsetPiece(pc.pts, (pc.w ?? 3.2) / 2));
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
    // posts
    for (const p of h.posts ?? []) {
      const g = new THREE.Group();
      const a = new THREE.Mesh(new THREE.CylinderGeometry(POST_R, POST_R, 0.5, 20), this.mats.post);
      a.position.y = 0.25;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(POST_R + 0.01, POST_R + 0.01, 0.12, 20), this.mats.postRing);
      b.position.y = 0.3;
      g.add(a, b);
      g.position.copy(W3(p.x, p.y, heightAt(h, p.x, p.y)));
      this.add(g);
    }
    // sand and ponds: only the part inside the rails (a trap on a corner never spills over the rail)
    const disc = (x: number, y: number, r: number): Poly => {
      const out: Poly = [];
      for (let k = 0; k < 64; k++) out.push({ X: Math.round((x + Math.cos((k / 64) * Math.PI * 2) * r) * S), Y: Math.round((y + Math.sin((k / 64) * Math.PI * 2) * r) * S) });
      return out;
    };
    const inside = (x: number, y: number, r: number) => clip([disc(x, y, r)], inner, ClipperLib.ClipType.ctIntersection);
    for (const c of h.sand ?? []) {
      const m = new THREE.Mesh(lifted(h, inside(c.x, c.y, c.r), 0.004, 0.01), this.mats.sand);
      m.receiveShadow = true;
      this.scene.add(m);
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
      const hh = heightAt(h, mv.a.x, mv.a.y);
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
      this.movers.push({ m: mv, mesh: log, h: hh + mv.hy, hi: index, k: vk });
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
      const body = new THREE.Mesh(new THREE.BoxGeometry(bk.hx * 2, 0.55, bk.hy * 2), this.mats.block);
      body.position.y = 0.275;
      const top = new THREE.Mesh(new THREE.BoxGeometry(bk.hx * 2 + 0.02, 0.08, bk.hy * 2 + 0.02), this.mats.blockTop);
      top.position.y = 0.55;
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
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const ha = heightAt(h, a.x, a.y) - 0.28;
      const hb = heightAt(h, b.x, b.y) - 0.28;
      const lo = this.floorY - 0.25;
      pos.push(a.x, lo, -a.y, b.x, lo, -b.y, b.x, hb, -b.y, a.x, lo, -a.y, b.x, hb, -b.y, a.x, ha, -a.y);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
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
      bm.ball.position.copy(W3(b.x, b.y, h + BALL_R - (b.sunk ?? 0) * 0.4));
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
    this.boxes.forEach((list, i) => list.forEach((b) => (b.visible = !(i === hole && taken) && i >= hole)));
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
    for (const { m, mesh, h } of this.movers) {
      const p = moverAt(m, tick);
      mesh.position.copy(W3(p.x, p.y, h));
    }
    for (const { sp, g } of this.spinners) g.rotation.y = spinAt(sp, tick);
    for (const list of this.boxes)
      for (const b of list) {
        b.rotation.y = now / 700;
        b.rotation.x = 0.4 + Math.sin(now / 900) * 0.15;
      }
    const wm = (this.mats.water as THREE.MeshStandardMaterial).map!;
    wm.offset.x = (now / 90000) % 1;
    wm.offset.y = (now / 140000) % 1;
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
    if (dist !== undefined) this.cam.dist = this.camNow.dist = Math.max(4, Math.min(32, dist));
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
