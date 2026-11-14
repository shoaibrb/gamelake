/**
 * Rooftop Rush: the 3D picture (three.js). Built from the same numbers as the engine: every roof, gap,
 * plank, girder and obstacle drawn here is one the runners can hit. Sections are built as runners reach them
 * and removed behind the last runner.
 */
import * as THREE from "three";
import { CORNER, LANE_W, ROOF_W, Race, Runner, Section, headingYaw } from "./engine";

const rndOf = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

/** Brick facade with a grid of windows; one texture tile = 6.4 m wide, 5.2 m high (4 × 2 windows). */
function facadeTex(wall: string, seed: number) {
  const r = rndOf(seed);
  return canvasTex(512, 416, (g) => {
    g.fillStyle = wall;
    g.fillRect(0, 0, 512, 416);
    // bricks
    for (let y = 0; y < 416; y += 8)
      for (let x = (y / 8) % 2 ? -12 : 0; x < 512; x += 24) {
        g.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.07})`;
        g.fillRect(x + 1, y + 1, 22, 6);
      }
    g.fillStyle = "rgba(255,255,255,.18)";
    for (let y = 0; y < 416; y += 8) g.fillRect(0, y, 512, 1);
    for (let row = 0; row < 2; row++)
      for (let col = 0; col < 4; col++) {
        const x = col * 128 + 34, y = row * 208 + 46;
        g.fillStyle = "#efe6d6";
        g.fillRect(x - 6, y - 6, 72, 122);
        const lit = r();
        g.fillStyle = lit > 0.82 ? "#d9cdb4" : lit > 0.5 ? "#5d7c99" : "#3e5875";
        g.fillRect(x, y, 60, 110);
        g.fillStyle = "rgba(255,255,255,.22)";
        g.fillRect(x, y, 60, 8);
        g.fillStyle = "#efe6d6";
        g.fillRect(x + 28, y, 4, 110);
        g.fillRect(x, y + 52, 60, 4);
        g.fillStyle = "#d9cbb8";
        g.fillRect(x - 10, y + 116, 80, 8);
      }
  }, [1, 1]);
}

function tarTex() {
  const r = rndOf(5);
  return canvasTex(512, 512, (g) => {
    g.fillStyle = "#8d837b";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4000; i++) {
      g.fillStyle = `rgba(${r() > 0.5 ? "255,255,255" : "0,0,0"},${r() * 0.06})`;
      g.fillRect(r() * 512, r() * 512, 2 + r() * 6, 2 + r() * 6);
    }
    for (let i = 0; i < 6; i++) {
      g.fillStyle = `rgba(40,30,25,${0.05 + r() * 0.06})`;
      g.beginPath();
      g.ellipse(r() * 512, r() * 512, 30 + r() * 80, 20 + r() * 50, r() * 3, 0, 7);
      g.fill();
    }
    g.strokeStyle = "rgba(50,44,40,.55)";
    g.lineWidth = 3;
    for (let k = 0; k <= 512; k += 128) {
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 512); g.stroke();
      g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.stroke();
    }
  }, [1, 1]);
}

const WALLS = ["#b45f45", "#c9876a", "#a97f6b", "#d8b79a", "#9c7366", "#c4a48a", "#9aa3a8", "#b8664b"];

export class World {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  private sun: THREE.DirectionalLight;
  private built = new Map<number, THREE.Group>();
  private mats: Record<string, THREE.Material> = {};
  private geo: Record<string, THREE.BufferGeometry> = {};
  private facades: THREE.Texture[];
  private tar: THREE.Texture;
  runnerMeshes: RunnerMesh[] = [];
  private flock: THREE.InstancedMesh;
  private camYaw = 0;
  private camPos = new THREE.Vector3();
  private coinMeshes = new Map<string, THREE.Object3D>();
  t = 0;

  constructor(public canvas: HTMLCanvasElement, public race: Race, public you: number, quality: number) {
    const r = new THREE.WebGLRenderer({ canvas, antialias: quality > 0, alpha: true, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.shadowMap.enabled = quality > 0;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    this.renderer = r;
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.1, 420);
    this.scene.fog = new THREE.Fog("#cfe0ee", 70, 260);
    this.scene.add(new THREE.HemisphereLight("#eaf3ff", "#7a6a5e", 1.25));
    const sun = new THREE.DirectionalLight("#fff0d8", 2.6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    this.facades = WALLS.map((w, i) => facadeTex(w, i + 3));
    this.tar = tarTex();
    // the pigeon flock that chases everyone
    const bird = new THREE.BufferGeometry();
    bird.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, -0.35, -0.55, 0.05, 0.1, 0, 0, 0.25, 0, 0, -0.35, 0.55, 0.05, 0.1, 0, 0, 0.25, 0, 0.12, -0.1, 0, -0.05, -0.1, 0, 0, 0.25], 3));
    bird.computeVertexNormals();
    this.flock = new THREE.InstancedMesh(bird, new THREE.MeshStandardMaterial({ color: "#7d8796", side: THREE.DoubleSide, flatShading: true }), 70);
    this.scene.add(this.flock);
    race.runners.forEach((rn) => {
      const m = makeRunnerMesh(rn, this);
      this.scene.add(m.root);
      this.runnerMeshes.push(m);
    });
  }

  mat(key: string, make: () => THREE.Material) {
    return this.mats[key] ?? (this.mats[key] = make());
  }
  std(c: string, rough = 0.8, metal = 0, emissive?: string, ei = 0) {
    return this.mat(`s${c}${rough}${metal}${emissive}${ei}`, () => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal, ...(emissive ? { emissive, emissiveIntensity: ei } : {}) }));
  }
  box(p: THREE.Object3D, w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, shadow = true) {
    const k = `b${w}|${h}|${d}`;
    const g = this.geo[k] ?? (this.geo[k] = new THREE.BoxGeometry(w, h, d));
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = shadow;
    o.receiveShadow = true;
    p.add(o);
    return o;
  }
  cyl(p: THREE.Object3D, r1: number, r2: number, h: number, seg: number, m: THREE.Material, x: number, y: number, z: number) {
    const k = `c${r1}|${r2}|${h}|${seg}`;
    const g = this.geo[k] ?? (this.geo[k] = new THREE.CylinderGeometry(r1, r2, h, seg));
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    p.add(o);
    return o;
  }

  /** Is this ground point on (or within `pad` m of) any roof the runners use near section i? */
  private onTrack(i: number, wx: number, wz: number, pad: number) {
    const secs = this.race.course.sections;
    for (let k = Math.max(0, i - 2); k <= Math.min(secs.length - 1, i + 3); k++) {
      const s = secs[k];
      const [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][s.h], [rx, rz] = [[1, 0], [0, 1], [-1, 0], [0, -1]][s.h];
      const vx = wx - s.x, vz = wz - s.z;
      const d = vx * dx + vz * dz, x = vx * rx + vz * rz;
      if (d > -pad - 1 && d < s.len + CORNER + pad && Math.abs(x) < ROOF_W / 2 + pad) return true;
    }
    return false;
  }
  /** Section-local point (x across, d along) to world. */
  private toWorld(s: Section, x: number, d: number): [number, number] {
    const [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][s.h], [rx, rz] = [[1, 0], [0, 1], [-1, 0], [0, -1]][s.h];
    return [s.x + rx * x + dx * d, s.z + rz * x + dz * d];
  }

  // ---- building the course ----
  private slab(G: THREE.Group, x0: number, x1: number, d0: number, d1: number, wall: number) {
    // roof surface (tar tiles) on top of a brick building that goes down to the street
    const w = x1 - x0, l = d1 - d0;
    const tex = this.tar.clone();
    tex.needsUpdate = true;
    tex.repeat.set(w / 4, l / 4);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, l), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
    roof.position.set((x0 + x1) / 2, -0.15, -(d0 + d1) / 2);
    roof.receiveShadow = true;
    G.add(roof);
    const ft = this.facades[wall % this.facades.length].clone();
    ft.needsUpdate = true;
    ft.repeat.set(Math.max(1, l / 6.4), 32 / 5.2);
    const fm = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.85 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 32, l), [fm, fm, this.std("#6b5048"), this.std("#6b5048"), fm, fm]);
    body.position.set((x0 + x1) / 2, -16.3, -(d0 + d1) / 2);
    body.receiveShadow = true;
    G.add(body);
    // cornice
    this.box(G, w + 0.3, 0.35, l + 0.02, this.std("#d9cbb8", 0.8), (x0 + x1) / 2, -0.9, -(d0 + d1) / 2, false);
  }
  private parapet(G: THREE.Group, x: number, d0: number, d1: number) {
    const l = d1 - d0;
    this.box(G, 0.32, 0.7, l, this.std("#a5523c", 0.9), x, 0.35, -(d0 + d1) / 2);
    this.box(G, 0.44, 0.1, l + 0.1, this.std("#d9cbb8", 0.8), x, 0.75, -(d0 + d1) / 2);
  }
  private parapetX(G: THREE.Group, x0: number, x1: number, d: number) {
    this.box(G, x1 - x0, 0.7, 0.32, this.std("#a5523c", 0.9), (x0 + x1) / 2, 0.35, -d);
    this.box(G, x1 - x0 + 0.1, 0.1, 0.44, this.std("#d9cbb8", 0.8), (x0 + x1) / 2, 0.75, -d);
  }

  buildSection(s: Section) {
    const G = new THREE.Group();
    G.position.set(s.x, 0, s.z);
    G.rotation.y = headingYaw(s.h);
    const half = ROOF_W / 2;
    const rnd = rndOf(s.i * 97 + 11);
    const gaps = s.obs.filter((o) => o.kind === "gap");
    // roof pieces between gaps, and the fork's girder
    const cuts: [number, number][] = [];
    let d = 0;
    for (const g of gaps) { cuts.push([d, g.d]); d = g.d + (g.len ?? 4); }
    cuts.push([d, s.len]);
    for (const [a, b] of cuts) {
      const wall = Math.floor(rnd() * 8);
      if (s.forkA !== undefined && a < s.forkB! && b > s.forkA) {
        // roof splits: right part continues, left lane becomes a girder over the drop
        if (s.forkA > a) this.slab(G, -half, half, a, s.forkA, wall);
        this.slab(G, -LANE_W / 2 - 0.15, half, Math.max(a, s.forkA), Math.min(b, s.forkB!), wall + 1);
        if (s.forkB! < b) this.slab(G, -half, half, s.forkB!, b, wall + 2);
        this.parapet(G, -LANE_W / 2 - 0.05, Math.max(a, s.forkA) + 0.4, Math.min(b, s.forkB!) - 0.4);
        const gl = s.forkB! - s.forkA;
        const steel = this.std("#c8402c", 0.55, 0.35);
        this.box(G, 1.15, 0.14, gl, steel, -LANE_W, -0.07, -(s.forkA + s.forkB!) / 2);
        this.box(G, 0.12, 0.7, gl, steel, -LANE_W, -0.5, -(s.forkA + s.forkB!) / 2);
        this.box(G, 0.8, 0.1, gl, steel, -LANE_W, -0.88, -(s.forkA + s.forkB!) / 2);
        // little city block under the girder so the drop reads
        this.slab(G, -half - 6, -half - 1, s.forkA + 3, s.forkB! - 3, wall + 3);
        G.children[G.children.length - 2].position.y -= 9;
        G.children[G.children.length - 3].position.y -= 9;
        G.children[G.children.length - 1].position.y -= 9;
        // signs at the fork
        this.gantry(G, s.forkA - 5);
      } else {
        this.slab(G, -half, half, a, b, wall);
      }
      this.parapet(G, -half + 0.16, a, b);
      this.parapet(G, half - 0.16, a, b);
    }
    // gaps: street far below, planks
    for (const g of gaps) {
      const l = g.len ?? 4;
      this.box(G, ROOF_W + 8, 0.2, l, this.std("#4a4648", 0.95), 0, -30, -(g.d + l / 2), false);
      if (g.plank) {
        this.box(G, 0.8, 0.12, l + 1.2, this.std("#a8743f", 0.75), (g.skin ?? 0) * LANE_W, 0.02, -(g.d + l / 2));
      }
    }
    // corner square with walls on the outside and an arrow sign
    const cm = this.slab(G, -half, half, s.len, s.len + CORNER, 4);
    void cm;
    this.parapetX(G, -half, half, s.len + CORNER - 0.16);
    this.parapet(G, s.turn === "L" ? half - 0.16 : -half + 0.16, s.len, s.len + CORNER);
    this.arrow(G, s.turn, s.len + CORNER - 0.6);
    // props and obstacles
    for (const ob of s.obs) this.obstacle(G, s, ob);
    // scenery: lower neighbour buildings either side
    for (let dd = -4; dd < s.len + CORNER; dd += 9 + rnd() * 6) {
      for (const side of [-1, 1]) {
        if (s.forkA !== undefined && side < 0 && dd > s.forkA - 4 && dd < s.forkB!) continue;
        const w = 6 + rnd() * 6, l = 7 + rnd() * 5, drop = 2 + rnd() * 9;
        const x = side * (half + 1.5 + w / 2 + rnd() * 3);
        // keep every neighbour (and its water tank) off every roof the runners use, this one or the next
        const pts: [number, number][] = [];
        for (const fx of [-0.5, 0, 0.5]) for (const fd of [0, 0.5, 1]) pts.push([x + fx * (w + 3.4), dd + fd * l]);
        if (pts.some(([px, pd]) => this.onTrack(s.i, ...this.toWorld(s, px, pd), 0.6))) continue;
        const N = new THREE.Group();
        N.position.y = -drop;
        G.add(N);
        this.slab(N, x - w / 2, x + w / 2, dd, dd + l, Math.floor(rnd() * 8));
        if (rnd() < 0.35) this.tank(N, x, -(dd + l / 2));
        else if (rnd() < 0.5) this.ac(N, x + (rnd() - 0.5) * 2, -(dd + l / 2), 0);
      }
    }
    this.scene.add(G);
    this.built.set(s.i, G);
  }

  private sign(G: THREE.Group, x: number, d: number, text: string, color: string) {
    const t = canvasTex(256, 96, (g) => {
      g.fillStyle = color; g.fillRect(0, 0, 256, 96);
      g.strokeStyle = "#fff"; g.lineWidth = 6; g.strokeRect(6, 6, 244, 84);
      g.fillStyle = "#fff"; g.font = "800 40px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 128, 50);
    });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.82), new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.25 }));
    p.position.set(x, 2.5, -d);
    G.add(p);
    for (const o of [-0.95, 0.95]) this.cyl(G, 0.05, 0.05, 2.5, 6, this.std("#3d434b", 0.5, 0.5), x + o, 1.25, -d - 0.02);
  }
  /** Overhead gantry before a fork: posts on the walls, signs high over the lanes (you run under them). */
  private gantry(G: THREE.Group, d: number) {
    const half = ROOF_W / 2, steel = this.std("#3d434b", 0.45, 0.6);
    for (const x of [-half + 0.16, half - 0.16]) this.cyl(G, 0.09, 0.09, 3.9, 8, steel, x, 1.95, -d);
    this.box(G, ROOF_W, 0.16, 0.16, steel, 0, 3.85, -d);
    const board = (x: number, text: string, color: string, arrow: string) => {
      const t = canvasTex(320, 112, (g) => {
        g.fillStyle = color; g.fillRect(0, 0, 320, 112);
        g.strokeStyle = "#fff"; g.lineWidth = 6; g.strokeRect(6, 6, 308, 100);
        g.fillStyle = "#fff"; g.font = "800 38px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText(`${arrow}  ${text}`, 160, 58);
      });
      const p = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.95, 0.08), [this.std("#222"), this.std("#222"), this.std("#222"), this.std("#222"), new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.25 }), this.std("#222")]);
      p.position.set(x, 3.3, -d + 0.1);
      p.castShadow = true;
      G.add(p);
    };
    board(-LANE_W, "SHORTCUT", "#d9452f", "↖");
    board(LANE_W * 0.55, "SAFE", "#1d8f7a", "↑");
  }
  private arrow(G: THREE.Group, turn: "L" | "R", d: number) {
    const t = canvasTex(256, 128, (g) => {
      g.fillStyle = "#ffcf3a"; g.fillRect(0, 0, 256, 128);
      g.fillStyle = "#1b1b1b";
      for (let i = 0; i < 3; i++) {
        const x = turn === "R" ? 40 + i * 70 : 216 - i * 70;
        g.beginPath();
        g.moveTo(x, 20); g.lineTo(x + (turn === "R" ? 50 : -50), 64); g.lineTo(x, 108); g.lineTo(x + (turn === "R" ? 18 : -18), 64); g.closePath(); g.fill();
      }
    });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.3 }));
    p.position.set(0, 2.1, -d);
    G.add(p);
  }
  private tank(G: THREE.Object3D, x: number, z: number) {
    const T = new THREE.Group();
    T.position.set(x, 0, z);
    G.add(T);
    this.cyl(T, 1.4, 1.4, 2.6, 18, this.std("#8a5a3a", 0.8), 0, 4, 0);
    for (const y of [2.9, 3.7, 4.6]) this.cyl(T, 1.43, 1.43, 0.08, 18, this.std("#3d434b", 0.5, 0.5), 0, y, 0);
    this.cyl(T, 1.6, 0.05, 1.1, 18, this.std("#5d3b30", 0.7), 0, 5.85, 0);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) this.cyl(T, 0.09, 0.09, 2.7, 6, this.std("#3d434b", 0.5, 0.5), a * 0.8, 1.35, b * 0.8);
  }
  private ac(G: THREE.Object3D, x: number, z: number, y: number) {
    const A = new THREE.Group();
    A.position.set(x, y, z);
    G.add(A);
    this.box(A, 1.7, 1.05, 1.3, this.std("#b9c0c7", 0.35, 0.7), 0, 0.6, 0);
    this.box(A, 1.9, 0.1, 1.5, this.std("#3d434b", 0.5, 0.5), 0, 0.05, 0);
    this.cyl(A, 0.45, 0.45, 0.06, 20, this.std("#3d434b", 0.5, 0.5), -0.35, 1.15, 0);
    for (let i = 0; i < 5; i++) this.box(A, 0.9, 0.03, 0.03, this.std("#b9c0c7", 0.35, 0.7), -0.35, 1.2, -0.3 + i * 0.15, false);
    return A;
  }
  private obstacle(G: THREE.Group, s: Section, ob: Section["obs"][number]) {
    const x = ob.lane * LANE_W, z = -ob.d;
    if (ob.kind === "block") {
      if (ob.skin === 1) {
        const C = new THREE.Group(); C.position.set(x, 0, z); G.add(C);
        this.box(C, 1.15, 2.4, 1.15, this.std("#9c3f2c", 0.9), 0, 1.2, 0);
        this.box(C, 1.4, 0.22, 1.4, this.std("#d9cbb8", 0.8), 0, 2.5, 0);
        this.cyl(C, 0.2, 0.2, 0.5, 10, this.std("#b3593b", 0.8), -0.2, 2.85, 0);
      } else if (ob.skin === 2) {
        // stair hut
        const H = new THREE.Group(); H.position.set(x, 0, z); G.add(H);
        this.box(H, 1.9, 2.4, 1.9, this.std("#b8664b", 0.9), 0, 1.2, 0);
        this.box(H, 2.15, 0.16, 2.15, this.std("#3d434b", 0.5, 0.5), 0, 2.5, 0);
        this.box(H, 0.9, 1.8, 0.05, this.std("#2f6f73", 0.5), 0, 0.9, 0.97);
      } else this.ac(G, x, z, 0);
    } else if (ob.kind === "low") {
      const L = new THREE.Group(); L.position.set(x, 0, z); G.add(L);
      for (let k = -1; k <= 1; k++) this.cyl(L, 0.09, 0.09, 1.9, 10, this.std("#b9c0c7", 0.35, 0.8), 0, 0.22 + (k + 1) * 0.0, 0).rotation.z = Math.PI / 2;
      this.box(L, 1.9, 0.18, 0.18, this.std("#ffcf3a", 0.6), 0, 0.42, 0);
      for (const o of [-0.85, 0.85]) this.box(L, 0.12, 0.5, 0.4, this.std("#3d434b", 0.5, 0.5), o, 0.25, 0);
    } else if (ob.kind === "high") {
      const H = new THREE.Group(); H.position.set(x, 0, z); G.add(H);
      const t = this.mat("stripe", () => new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvasTex(256, 32, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 32); g.fillStyle = "#e8392e"; for (let i = -1; i < 10; i++) { g.beginPath(); g.moveTo(i * 32, 32); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 30, 0); g.lineTo(i * 32 + 14, 32); g.fill(); } }) }));
      this.box(H, 2.2, 0.4, 0.12, t, 0, 1.35, 0);
      for (const o of [-1.0, 1.0]) this.cyl(H, 0.06, 0.06, 1.6, 8, this.std("#3d434b", 0.5, 0.5), o, 0.8, 0);
    } else if (ob.kind === "net") {
      const N = new THREE.Group(); N.position.set(x, 0, z); G.add(N);
      for (const o of [-1.05, 1.05]) this.cyl(N, 0.05, 0.05, 2.1, 6, this.std("#3d434b", 0.5, 0.5), o, 1.05, 0);
      const cols = ["#ff7aa8", "#ffd166", "#1fd1c1", "#ffffff"];
      for (let i = 0; i < 3; i++) {
        const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.0 + (i % 2) * 0.2), this.mat("cloth" + i, () => new THREE.MeshStandardMaterial({ color: cols[i], side: THREE.DoubleSide, roughness: 0.9 })));
        sheet.position.set(-0.65 + i * 0.65, 1.45 - (i % 2) * 0.1, 0);
        sheet.rotation.y = (i - 1) * 0.2;
        sheet.castShadow = true;
        N.add(sheet);
      }
      const net = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(2.1, 1.3, 7, 5)), new THREE.LineBasicMaterial({ color: "#efe3c8" }));
      net.position.set(0, 1.25, 0.05);
      N.add(net);
    } else if (ob.kind === "coin") {
      const c = new THREE.Mesh(this.geo.coin ?? (this.geo.coin = new THREE.CylinderGeometry(0.27, 0.27, 0.07, 16)), this.std("#ffc43a", 0.3, 0.35, "#b87a00", 0.55));
      c.rotation.x = Math.PI / 2;
      c.position.set(x, 0.85, z);
      c.castShadow = true;
      G.add(c);
      this.coinMeshes.set(`${s.i}:${ob.d}:${ob.lane}`, c);
    } else if (ob.kind === "box") {
      const b = new THREE.Mesh(this.geo.pbox ?? (this.geo.pbox = new THREE.BoxGeometry(0.75, 0.75, 0.75)), this.std("#c8f53b", 0.35, 0, "#8fbf00", 0.6));
      b.position.set(x, 1.1, z);
      b.userData.spin = true;
      G.add(b);
      this.coinMeshes.set(`${s.i}:${ob.d}:${ob.lane}`, b);
    } else if (ob.kind === "boost") {
      for (let dd = 0; dd < (ob.len ?? 10); dd += 2.4) {
        const a = new THREE.Mesh(this.geo.chev ?? (this.geo.chev = new THREE.PlaneGeometry(0.7, 0.5)), this.mat("chev", () => new THREE.MeshStandardMaterial({ color: "#ffef5a", emissive: "#ffb000", emissiveIntensity: 0.8, transparent: true, opacity: 0.85 })));
        a.rotation.x = -Math.PI / 2;
        a.position.set(-LANE_W, 0.02, -(ob.d + dd));
        G.add(a);
      }
    }
  }

  // ---- per frame ----
  update(dt: number, w: number, h: number) {
    this.t += dt;
    const race = this.race, c = race.course;
    const live = race.runners.filter((r) => !r.out);
    const minSec = Math.min(...live.map((r) => r.sec), ...race.runners.map((r) => (r.id === this.you ? r.sec : 999)));
    const maxSec = Math.max(...live.map((r) => r.sec));
    for (let i = Math.max(0, minSec - 1); i <= Math.min(c.sections.length - 1, maxSec + 2); i++) if (!this.built.has(i)) this.buildSection(c.sections[i]);
    for (const [i, G] of this.built) if (i < minSec - 1) { this.scene.remove(G); this.built.delete(i); }
    // coins and boxes picked up by the player disappear
    const me = race.runners[this.you];
    for (const s of c.sections.slice(Math.max(0, me.sec - 1), me.sec + 3))
      for (const ob of s.obs) {
        if (ob.kind !== "coin" && ob.kind !== "box") continue;
        const m = this.coinMeshes.get(`${s.i}:${ob.d}:${ob.lane}`);
        if (!m) continue;
        m.visible = !ob.taken?.[this.you];
        if (ob.kind === "coin") m.rotation.z = this.t * 3; else m.rotation.y = this.t * 2;
      }
    for (const m of this.runnerMeshes) m.update(dt, this);
    // camera behind the followed runner
    const follow = me.out ? live.sort((a, b) => race.S(b) - race.S(a))[0] ?? me : me;
    const p0 = drawPos(race, follow);
    const pc = c.pos(follow.sec, follow.d, follow.x * 0.5, follow.straight);
    const p = follow.fall > 0 ? { ...p0, yaw: this.camYaw } : pc;
    let dy = p.yaw - this.camYaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    this.camYaw += dy * Math.min(1, dt * 3.2);
    const fx = -Math.sin(this.camYaw), fz = -Math.cos(this.camYaw);
    const target = new THREE.Vector3(p.x - fx * 7.2, 6.4 + follow.y * 0.3, p.z - fz * 7.2);
    if (this.camPos.lengthSq() === 0) this.camPos.copy(target);
    this.camPos.lerp(target, Math.min(1, dt * 5));
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(p.x + fx * 13, 0, p.z + fz * 13);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 0.7 ? 66 : 55;
    this.camera.updateProjectionMatrix();
    this.sun.position.set(p.x - 18, 34, p.z + 14);
    this.sun.target.position.set(p.x, 0, p.z);
    // flock
    const ch = race.chase;
    const sec = c.sections.findIndex((s) => ch >= s.start && ch < s.start + s.len + CORNER);
    const o = new THREE.Object3D();
    for (let i = 0; i < 70; i++) {
      if (sec < 0) { o.position.set(0, -999, 0); }
      else {
        const s = c.sections[sec];
        const k = Math.sin(i * 12.9898) * 43758.5453 % 1;
        const fp = c.pos(sec, ch - s.start - Math.abs(k) * 7, ((i % 7) - 3) * 1.1);
        o.position.set(fp.x, 1.2 + Math.abs(Math.sin(i * 3.1)) * 2.6 + Math.sin(this.t * 9 + i) * 0.25, fp.z);
        o.rotation.set(0, fp.yaw, Math.sin(this.t * 14 + i) * 0.5);
      }
      o.scale.setScalar(1.3);
      o.updateMatrix();
      this.flock.setMatrixAt(i, o.matrix);
    }
    this.flock.instanceMatrix.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.renderer.render(this.scene, this.camera);
  }
  /** Screen position of a runner's head, for its name tag. */
  project(r: Runner, w: number, h: number): [number, number, boolean] {
    const p = drawPos(this.race, r);
    const v = new THREE.Vector3(p.x, 2.5 + r.y, p.z).project(this.camera);
    return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h, v.z < 1 && v.z > -1];
  }
  dispose() {
    this.renderer.dispose();
  }
}

/** Where a runner is drawn: falling ones stay where they fell until they climb back up. */
export function drawPos(race: Race, r: Runner) {
  if (r.fall > 0 && r.fallFrom && 2.0 - r.fall < 1.0) return race.course.pos(r.fallFrom.sec, r.fallFrom.d + (2.0 - r.fall) * 3, r.fallFrom.x);
  return race.course.pos(r.sec, r.d, r.x, r.straight);
}

export type RunnerMesh = { root: THREE.Group; update: (dt: number, w: World) => void };

const SKINS = ["#f0c29b", "#c98d63", "#8d5a3b", "#e8b48f", "#b97a55", "#f2d0b0", "#a8714d", "#d9a07a"];
const HATS = ["cap", "beanie", "band", "buns"] as const;

function makeRunnerMesh(r: Runner, w: World): RunnerMesh {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shirt = w.std(r.color, 0.65), pants = w.std("#2f3b52", 0.7), skin = w.std(SKINS[r.id % SKINS.length], 0.55);
  const hair = w.std(["#3b2a22", "#1c1410", "#5a3220", "#2a1a12"][r.id % 4], 0.6);
  const hips = new THREE.Group(); hips.position.y = 0.95; body.add(hips);
  w.box(hips, 0.44, 0.24, 0.26, pants, 0, 0, 0);
  const torso = new THREE.Group(); hips.add(torso);
  const tm = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.21, 0.62, 10), shirt); tm.position.y = 0.36; tm.scale.z = 0.8; tm.castShadow = true; torso.add(tm);
  w.box(torso, 0.52, 0.14, 0.26, shirt, 0, 0.66, 0);
  const packc = w.std(["#1d5470", "#ffd166", "#ffcf5a", "#0e6f78", "#ffffff", "#ef476f", "#ff6b2c", "#7fe7ff"][r.id % 8], 0.5);
  w.box(torso, 0.38, 0.44, 0.2, packc, 0, 0.42, 0.24);
  const head = new THREE.Group(); head.position.y = 1.0; torso.add(head);
  const hm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 2), skin); hm.castShadow = true; head.add(hm);
  const hr = new THREE.Mesh(new THREE.IcosahedronGeometry(0.232, 2), hair); hr.position.set(0, 0.05, 0.03); hr.scale.set(1, 0.95, 1); head.add(hr);
  const hat = HATS[r.id % 4];
  const hatm = w.std(["#1d5470", "#ffd166", "#ffcf5a", "#ffffff", "#ef476f"][r.id % 5], 0.55);
  if (hat === "cap") { const c = new THREE.Mesh(new THREE.SphereGeometry(0.245, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), hatm); c.position.y = 0.05; head.add(c); w.box(head, 0.3, 0.04, 0.26, hatm, 0, 0.06, 0.26); }
  if (hat === "beanie") { const c = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), hatm); c.position.y = 0.03; head.add(c); const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 1), w.std("#ffffff")); p.position.y = 0.32; head.add(p); }
  if (hat === "band") { const b = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.035, 6, 16), hatm); b.rotation.x = Math.PI / 2; b.position.y = 0.08; head.add(b); }
  if (hat === "buns") for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 1), hair); b.position.set(s * 0.16, 0.24, 0.02); head.add(b); }
  const limb = (parent: THREE.Object3D, x: number, y: number, len: number, th: number, m1: THREE.Material, m2: THREE.Material, foot: boolean) => {
    const a = new THREE.Group(); a.position.set(x, y, 0); parent.add(a);
    w.box(a, th, len, th, m1, 0, -len / 2, 0);
    const b = new THREE.Group(); b.position.y = -len; a.add(b);
    w.box(b, th * 0.9, len * 0.95, th * 0.9, m2, 0, -len * 0.47, 0);
    if (foot) { w.box(b, 0.18, 0.12, 0.34, w.std("#f4f4f4", 0.6), 0, -len * 0.98, -0.06); }
    else { const hnd = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), skin); hnd.position.y = -len; b.add(hnd); }
    return [a, b] as const;
  };
  const [aL, eL] = limb(torso, -0.31, 0.62, 0.32, 0.13, shirt, skin, false);
  const [aR, eR] = limb(torso, 0.31, 0.62, 0.32, 0.13, shirt, skin, false);
  const [lL, kL] = limb(hips, -0.12, -0.06, 0.44, 0.17, pants, pants, true);
  const [lR, kR] = limb(hips, 0.12, -0.06, 0.44, 0.17, pants, pants, true);
  // shield bubble and trap net
  const bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), new THREE.MeshStandardMaterial({ color: "#7fe7ff", emissive: "#33c9ff", emissiveIntensity: 0.5, transparent: true, opacity: 0.22, flatShading: true, depthWrite: false }));
  bubble.position.y = 1.05;
  root.add(bubble);
  const net = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.0, 1)), new THREE.LineBasicMaterial({ color: "#efe3c8" }));
  net.position.y = 1.0;
  net.scale.set(0.85, 1.05, 0.85);
  root.add(net);
  let phase = r.id * 0.7;
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
  // every joint eases toward its target pose, so poses blend instead of snapping
  const J = { bx: 0, bz: 0, by: 0, tx: -0.18, lL: 0, lR: 0, kL: 0, kR: 0, aL: 0, aR: 0, eL: 1, eR: 1, azL: -0.1, azR: 0.1 };
  const T = { ...J };
  let yaw = 0, lastX = r.x, fallY = 0, fallV = 0, wasFall = false;
  return {
    root,
    update(dt, W) {
      const race = W.race;
      const falling = r.fall > 0;
      if (falling && !wasFall) { fallV = 2.5; fallY = r.y; }
      wasFall = falling;
      const fallT = falling ? 2.0 - r.fall : 0;
      // falling: drop out of sight (0–1 s), then climb back up over the edge (1.35–2 s)
      const climbing = falling && fallT >= 1.35;
      root.visible = !r.out && (!falling || fallT < 1.0 || climbing);
      if (!root.visible) return;
      const p = drawPos(race, r);
      if (falling && !climbing) { fallV -= 22 * dt; fallY += fallV * dt; }
      else if (climbing) { const q = (fallT - 1.35) / 0.65; fallY = -1.9 * (1 - q) * (1 - q) + Math.sin(q * Math.PI) * 0.5; }
      else fallY = r.y;
      root.position.set(p.x, fallY, p.z);
      let dy = p.yaw - yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      yaw += dy * Math.min(1, dt * 14);
      root.rotation.y = yaw;
      bubble.visible = r.shield > 0;
      net.visible = r.trapped > 0;
      const tAnim = r.anim ? race.t - r.anim.t : 99;
      const k = r.anim?.k;
      const moving = r.trapped <= 0 && r.speed > 0.5 && r.hold <= 0;
      phase += dt * (moving ? r.speed * 0.95 : 0);
      const sn = Math.sin(phase);
      const sliding = r.slide > 0 && r.y <= 0.01;
      const sideV = (r.x - lastX) / Math.max(dt, 1e-3);
      lastX = r.x;
      // defaults: running
      Object.assign(T, {
        bx: 0, by: 0, bz: Math.max(-0.25, Math.min(0.25, -sideV * 0.04)), tx: -0.2,
        lL: sn * 0.9, lR: -sn * 0.9, kL: -(Math.max(0, -sn) * 1.4 + 0.15), kR: -(Math.max(0, sn) * 1.4 + 0.15),
        aL: -sn * 0.9, aR: sn * 0.9, eL: 1.0, eR: 1.0, azL: -0.1, azR: 0.1,
      });
      if (r.trapped > 0) {
        const w = Math.sin(W.t * 18);
        Object.assign(T, { bx: 0, bz: w * 0.08, tx: -0.1, lL: 0.25 + w * 0.2, lR: -0.2 - w * 0.2, kL: -0.4, kR: -0.4, aL: -2.6 + w * 0.4, aR: -2.6 - w * 0.4, eL: 0.3, eR: 0.3, azL: -0.3, azR: 0.3 });
      } else if (climbing) {
        // hauling back up over the edge: arms up and over, one knee up
        const q = (fallT - 1.35) / 0.65;
        Object.assign(T, { bx: -0.5 * (1 - q), lL: 1.4 * (1 - q), lR: 0.2, kL: -1.6 * (1 - q), kR: -0.6, aL: 2.4 * (1 - q) - 0.3, aR: 2.4 * (1 - q) - 0.3, eL: 0.6, eR: 0.6 });
      } else if (falling) {
        // tumbling down: arms and legs flailing
        const w = Math.sin(W.t * 16);
        Object.assign(T, { bx: -0.3 - fallT * 1.4, bz: 0.25 * w, tx: 0, lL: 0.9 + w * 0.5, lR: -0.5 - w * 0.5, kL: -0.9, kR: -0.5, aL: -2.7 + w * 0.6, aR: -2.4 - w * 0.6, eL: 0.2, eR: 0.2, azL: -0.7, azR: 0.7 });
      } else if (k === "down" && tAnim < (r.anim?.dur ?? 1.2)) {
        // knocked flat on the back, lies there a moment, then gets up
        const dur = r.anim?.dur ?? 1.2;
        const fallQ = Math.min(1, tAnim / 0.32), upQ = Math.max(0, (tAnim - (dur - 0.55)) / 0.55);
        const q = fallQ * (1 - upQ);
        const kneel = upQ > 0 && upQ < 1 ? Math.sin(upQ * Math.PI) : 0;
        Object.assign(T, {
          bx: 1.45 * q - 0.5 * kneel, by: -0.78 * q - 0.3 * kneel, bz: 0, tx: 0.1 * q,
          lL: 0.35 * q + 1.2 * kneel, lR: 0.15 * q + 0.2 * kneel, kL: -0.3 * q - 1.6 * kneel, kR: -0.2 * q - 0.6 * kneel,
          aL: -1.9 * q + 1.0 * kneel, aR: -1.6 * q + 0.8 * kneel, eL: 0.3, eR: 0.3, azL: -0.9 * q, azR: 0.9 * q,
        });
      } else if (r.grabbing >= 0) {
        // holding someone's backpack: arms straight out, leaning back and dragging the feet
        Object.assign(T, { bx: 0.28, tx: 0.1, lL: 0.55 + sn * 0.2, lR: -0.15 - sn * 0.2, kL: -0.5, kR: -0.3, aL: 1.55, aR: 1.45, eL: 0.15, eR: 0.15, azL: 0.1, azR: -0.1 });
      } else if (r.grabbedBy >= 0) {
        // being held back: straining forward, arms swinging back to shake free
        const w = Math.sin(W.t * 20);
        Object.assign(T, { bx: -0.38, tx: -0.35, lL: sn * 1.1, lR: -sn * 1.1, aL: -1.1 + w * 0.5, aR: -1.1 - w * 0.5, eL: 0.6, eR: 0.6, bz: w * 0.08 });
      } else if (k === "trip" && tAnim < 0.5) {
        const q = Math.sin((tAnim / 0.5) * Math.PI);
        Object.assign(T, { bx: -0.55 * q, tx: -0.4 * q, aL: 1.6 * q, aR: 1.4 * q, eL: 0.4, eR: 0.4 });
      } else if (k === "bumped" && tAnim < 0.55) {
        const q = Math.sin((tAnim / 0.55) * Math.PI);
        T.bz = -r.push * 0.45 * q;
        T.azL = -0.2 - (r.push > 0 ? 0.9 : 0.3) * q;
        T.azR = 0.2 + (r.push < 0 ? 0.9 : 0.3) * q;
        T.aL -= 0.8 * q; T.aR -= 0.8 * q;
      } else if (sliding) {
        // feet first slide: body leans back low, legs out straight, no running legs
        Object.assign(T, { bx: 1.15, by: -0.5, bz: 0, tx: 0.15, lL: 1.35, lR: 1.15, kL: -0.15, kR: -0.35, aL: 0.6, aR: -0.4, eL: 0.4, eR: 0.4, azL: -0.5, azR: 0.5 });
      } else if (r.y > 0.05) {
        const up = r.vy > 0;
        Object.assign(T, { bx: up ? -0.1 : 0.05, lL: 1.1, lR: 0.4, kL: -1.5, kR: -1.1, aL: up ? -2.6 : -1.6, aR: up ? -2.2 : -1.4, eL: 0.4, eR: 0.4, azL: -0.35, azR: 0.35 });
      } else if (r.hold > 0) {
        Object.assign(T, { lL: 0.1, lR: -0.1, kL: -0.2, kR: -0.2, aL: 0, aR: 0 });
      }
      const rate = Math.min(1, dt * (r.trapped > 0 || sliding || r.y > 0.05 ? 16 : 22));
      for (const key of Object.keys(J) as (keyof typeof J)[]) J[key] += (T[key] - J[key]) * rate;
      body.rotation.set(J.bx, 0, J.bz);
      body.position.y = J.by;
      torso.rotation.x = J.tx;
      lL.rotation.x = J.lL; lR.rotation.x = J.lR; kL.rotation.x = J.kL; kR.rotation.x = J.kR;
      aL.rotation.set(J.aL, 0, J.azL); aR.rotation.set(J.aR, 0, J.azR);
      eL.rotation.x = J.eL; eR.rotation.x = J.eR;
    },

  };
}
