/**
 * The 3D picture (three.js): Midnight Circuit built from the same track samples the physics uses (road, kerbs,
 * run-off and walls are exactly where the car meets them), the cars, tyre smoke, skid marks, sparks and the
 * chase camera. Only drawing here: the race itself lives in engine.ts.
 */
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { buildCar, type CarLook, type CarMesh } from "./car";
import { speedOf, type Race } from "./engine";
import { KERB, type Track } from "./track";

const PINK = 0xff2d6f;
const CYAN = 0x3ef0ff;

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** A strip along the track between two offsets (left of travel = +), at height y. */
function strip(T: Track, a0: number, a1: number, y: number, vScale = 8, every = 1): THREE.BufferGeometry {
  const S = T.S;
  // always from the left edge to the right edge, so the faces point up
  const o0 = Math.max(a0, a1);
  const o1 = Math.min(a0, a1);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const n = S.length;
  let k = 0;
  for (let i = 0; i <= n; i += every) {
    const p = S[i % n];
    const s = i * (T.len / n);
    for (const o of [o0, o1]) {
      pos.push(p.x + p.nx * o, y, p.z + p.nz * o);
      uv.push(o === o0 ? 0 : 1, s / vScale);
    }
    if (i + every <= n) idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    k += 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A vertical band along the track at offset o, from y0 to y1 (a wall face). */
function wallBand(T: Track, o: number, y0: number, y1: number, every = 2): THREE.BufferGeometry {
  const S = T.S;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const n = S.length;
  let k = 0;
  for (let i = 0; i <= n; i += every) {
    const p = S[i % n];
    for (const y of [y0, y1]) {
      pos.push(p.x + p.nx * o, y, p.z + p.nz * o);
      uv.push(i / 8, y === y0 ? 0 : 1);
    }
    if (i + every <= n) idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    k += 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export type SceneOpts = { phone: boolean; reduced: boolean };

export class DriftScene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  cam: THREE.PerspectiveCamera;
  comp: EffectComposer | null = null;
  bloom: UnrealBloomPass | null = null;
  T: Track;
  cars: CarMesh[] = [];
  private smoke: { s: THREE.Sprite; life: number; max: number; vx: number; vy: number; vz: number; grow: number }[] = [];
  private smokeAt = 0;
  private skids: THREE.InstancedMesh;
  private skidN = 0;
  private sparks: THREE.LineSegments;
  private sparkP = new Float32Array(220 * 3);
  private skidLast = new Map<number, { x: number; z: number }>();
  private sparkV: Float32Array;
  private sparkLife: Float32Array;
  private sparkMax: Float32Array;
  private camPos = new THREE.Vector3();
  private camLook = new THREE.Vector3();
  private shake = 0;
  private sun: THREE.DirectionalLight;
  opts: SceneOpts;

  constructor(canvas: HTMLCanvasElement, T: Track, looks: CarLook[], opts: SceneOpts) {
    this.T = T;
    this.opts = opts;
    const r = new THREE.WebGLRenderer({ canvas, antialias: !opts.phone, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.phone ? 1.6 : 1.75));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer = r;
    const sc = this.scene;
    sc.background = new THREE.Color(0x070818);
    sc.fog = new THREE.Fog(0x0a0a1e, 60, 380);
    this.cam = new THREE.PerspectiveCamera(62, 1, 0.2, 900);

    // reflections: a dark room with neon strips and soft sky panels, so paint and wet road catch city light
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x05060f);
    const glow = (c: number, x: number, y: number, z: number, w: number, h: number, d: number, k: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }));
      m.position.set(x, y, z);
      env.add(m);
    };
    glow(CYAN, -9, 2.5, 0, 0.3, 0.3, 40, 3);
    glow(PINK, 9, 2.5, 0, 0.3, 0.3, 40, 3);
    glow(0xffffff, 0, 11, 0, 14, 0.2, 2, 2.2);
    glow(0x9fb4ff, 0, 7, -16, 26, 6, 0.2, 0.35);
    glow(0x7f6bff, 0, 6, 16, 26, 5, 0.2, 0.45);
    const pm = new THREE.PMREMGenerator(r);
    sc.environment = pm.fromScene(env, 0.02).texture;
    sc.environmentIntensity = 0.9;

    sc.add(new THREE.HemisphereLight(0x8a96d8, 0x141420, 1.0));
    const sun = new THREE.DirectionalLight(0xc8d8ff, 1.6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(opts.phone ? 1024 : 2048, opts.phone ? 1024 : 2048);
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 140 });
    sun.shadow.bias = -0.0004;
    sc.add(sun, sun.target);
    this.sun = sun;
    const rim = new THREE.DirectionalLight(0xff5fa8, 0.9);
    rim.position.set(80, 25, 120);
    sc.add(rim);

    this.buildWorld();
    for (const lk of looks) {
      const m = buildCar(lk);
      sc.add(m.root);
      this.cars.push(m);
    }

    // skid marks: a pool of dark quads laid on the road where the rear tyres slide
    this.skids = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.26, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
      2400,
    );
    this.skids.count = 0;
    this.skids.frustumCulled = false;
    sc.add(this.skids);
    // tyre smoke
    // tyre smoke: a soft cloud made of many overlapping blobs, so each puff looks billowy, not like a disc
    const prand = rng(5);
    const puff = canvasTex(128, 128, (g) => {
      for (let i = 0; i < 26; i++) {
        const a = prand() * Math.PI * 2;
        const d = Math.sqrt(prand()) * 30;
        const x = 64 + Math.cos(a) * d;
        const y = 64 + Math.sin(a) * d;
        const r = 16 + prand() * 22;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, "rgba(255,255,255,.22)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = gr;
        g.fillRect(0, 0, 128, 128);
      }
    });
    const nSmoke = opts.phone ? 90 : 180;
    for (let i = 0; i < nSmoke; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, color: 0x9da3b6, transparent: true, opacity: 0, depthWrite: false, fog: true }));
      s.visible = false;
      sc.add(s);
      this.smoke.push({ s, life: 0, max: 1, vx: 0, vy: 0, vz: 0, grow: 1 });
    }
    // sparks
    // sparks: short hot streaks (a line from where the spark is to where it was), white-yellow fading to orange
    const NS = 220;
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(NS * 6), 3));
    sg.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(NS * 6), 3));
    this.sparks = new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.sparks.frustumCulled = false;
    this.sparkV = new Float32Array(NS * 3);
    this.sparkLife = new Float32Array(NS);
    this.sparkMax = new Float32Array(NS);
    sc.add(this.sparks);

    if (!opts.reduced) {
      const comp = new EffectComposer(r);
      comp.addPass(new RenderPass(sc, this.cam));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), opts.phone ? 0.24 : 0.32, 0.16, 0.94);
      comp.addPass(this.bloom);
      comp.addPass(new OutputPass());
      this.comp = comp;
    }
  }

  private buildWorld() {
    const T = this.T;
    const sc = this.scene;
    const hw = T.hw;
    const rand = rng(11);
    // ground: dark wet concrete everywhere
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshStandardMaterial({ color: 0x08080f, roughness: 0.9 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    sc.add(ground);
    // asphalt: fine grain colour + roughness, a touch of clearcoat for the wet sheen
    const grain = canvasTex(512, 512, (g) => {
      g.fillStyle = "#6e6e74";
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 60000; i++) {
        const v = 70 + Math.random() * 90;
        g.fillStyle = `rgb(${v},${v},${v + 4})`;
        g.fillRect(Math.random() * 512, Math.random() * 512, 1.4, 1.4);
      }
      // patched tar lines
      g.strokeStyle = "rgba(20,20,26,.35)";
      g.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.moveTo(Math.random() * 512, 0);
        g.bezierCurveTo(Math.random() * 512, 170, Math.random() * 512, 340, Math.random() * 512, 512);
        g.stroke();
      }
    });
    grain.repeat.set(2, 1);
    const roadMat = new THREE.MeshPhysicalMaterial({ color: 0x4a4a56, map: grain, roughnessMap: grain, roughness: 0.62, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.32, envMapIntensity: 0.6 });
    const road = new THREE.Mesh(strip(T, -hw, hw, 0, 14), roadMat);
    road.receiveShadow = true;
    sc.add(road);
    // run-off: darker, wetter
    const runMat = new THREE.MeshPhysicalMaterial({ color: 0x15151c, map: grain, roughness: 0.6, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.4 });
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(strip(T, s * (hw + KERB), s * (T.wall + 0.6), -0.01, 14), runMat);
      m.receiveShadow = true;
      sc.add(m);
    }
    // kerbs: red / white blocks
    const kerbT = canvasTex(16, 128, (g) => {
      for (let i = 0; i < 4; i++) {
        g.fillStyle = i % 2 ? "#f2f2f2" : "#e0254f";
        g.fillRect(0, i * 32, 16, 32);
      }
    });
    kerbT.repeat.set(1, 1);
    const kerbMat = new THREE.MeshStandardMaterial({ map: kerbT, roughness: 0.45 });
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(strip(T, s * hw, s * (hw + KERB), 0.025, 4), kerbMat);
      m.receiveShadow = true;
      sc.add(m);
    }
    // white edge lines and a dashed centre line
    const lineMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f8, roughness: 0.5, emissive: 0xffffff, emissiveIntensity: 0.06 });
    for (const s of [-1, 1]) sc.add(new THREE.Mesh(strip(T, s * (hw - 0.45), s * (hw - 0.25), 0.012, 8), lineMat));
    {
      const n = T.S.length;
      const dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.18, 3).rotateX(-Math.PI / 2), lineMat, Math.ceil(n / 9));
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      let k = 0;
      for (let i = 0; i < n; i += 9) {
        const p = T.S[i];
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(p.tx, p.tz));
        m4.compose(new THREE.Vector3(p.x, 0.012, p.z), q, new THREE.Vector3(1, 1, 1));
        dash.setMatrixAt(k++, m4);
      }
      dash.count = k;
      sc.add(dash);
    }
    // puddles (the slick patches): mirror-like water, exactly where the grip drops
    const water = new THREE.MeshPhysicalMaterial({ color: 0x0a0c16, roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.92 });
    for (const pa of T.def.patches) {
      const sub: Track = { ...T, S: T.S.filter((p) => p.s >= pa.s0 && p.s <= pa.s1) };
      const g = stripPart(sub, pa.o0, pa.o1, 0.018);
      sc.add(new THREE.Mesh(g, water));
    }
    // walls: concrete barriers with a neon strip on top (pink on the left, cyan on the right)
    const concrete = new THREE.MeshStandardMaterial({ color: 0x1c1d26, roughness: 0.85 });
    for (const s of [-1, 1]) {
      const o = s * (T.wall + 0.3);
      const face = new THREE.Mesh(wallBand(T, o, 0, 1.0), concrete);
      face.material.side = THREE.DoubleSide;
      sc.add(face);
      const top = new THREE.Mesh(strip(T, o - 0.3, o + 0.3, 1.0, 8, 2), concrete);
      sc.add(top);
      const neon = new THREE.Mesh(strip(T, o - 0.08, o + 0.08, 1.02, 8, 2), new THREE.MeshStandardMaterial({ color: s > 0 ? PINK : CYAN, emissive: s > 0 ? PINK : CYAN, emissiveIntensity: 2.2 }));
      sc.add(neon);
      // glow spilling onto the run-off next to the wall
      const spill = new THREE.Mesh(strip(T, o - s * 2, o, 0.005, 8, 2), new THREE.MeshBasicMaterial({ color: s > 0 ? PINK : CYAN, transparent: true, opacity: 0.035, depthWrite: false, blending: THREE.AdditiveBlending }));
      sc.add(spill);
    }
    // street lights every 40 m, alternating sides, with a soft pool of light on the road
    {
      const n = T.S.length;
      const step = Math.round(40 / (T.len / n));
      const count = Math.ceil(n / step);
      const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 9, 8), new THREE.MeshStandardMaterial({ color: 0x2a2b36, metalness: 0.6, roughness: 0.4 }), count);
      const arm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.12, 2.4), pole.material, count);
      const lamp = new THREE.InstancedMesh(new THREE.BoxGeometry(0.35, 0.12, 1.1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xd8ecff, emissiveIntensity: 1.9 }), count);
      const pool = new THREE.InstancedMesh(
        new THREE.CircleGeometry(6, 24).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ map: canvasTex(64, 64, (g) => {
          const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          gr.addColorStop(0, "rgba(190,215,255,.16)");
          gr.addColorStop(1, "rgba(190,215,255,0)");
          g.fillStyle = gr;
          g.fillRect(0, 0, 64, 64);
        }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
        count,
      );
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const one = new THREE.Vector3(1, 1, 1);
      let k = 0;
      for (let i = 0; i < n; i += step) {
        const p = T.S[i];
        const s = k % 2 ? 1 : -1;
        const bx = p.x + p.nx * s * (T.wall + 1.2);
        const bz = p.z + p.nz * s * (T.wall + 1.2);
        const yaw = Math.atan2(p.nx * -s, p.nz * -s);
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
        m4.compose(new THREE.Vector3(bx, 4.5, bz), q, one);
        pole.setMatrixAt(k, m4);
        const ax = bx - p.nx * s * 1.2;
        const az = bz - p.nz * s * 1.2;
        m4.compose(new THREE.Vector3(ax, 8.9, az), q, one);
        arm.setMatrixAt(k, m4);
        const lx = bx - p.nx * s * 2.3;
        const lz = bz - p.nz * s * 2.3;
        m4.compose(new THREE.Vector3(lx, 8.8, lz), q, one);
        lamp.setMatrixAt(k, m4);
        m4.compose(new THREE.Vector3(p.x + p.nx * s * (T.hw - 2), 0.02, p.z + p.nz * s * (T.hw - 2)), new THREE.Quaternion(), one);
        pool.setMatrixAt(k, m4);
        k++;
      }
      for (const im of [pole, arm, lamp, pool]) {
        im.count = k;
        sc.add(im);
      }
    }
    // the city: towers with lit windows, kept clear of the track
    {
      const win = (seed: number) =>
        canvasTex(128, 256, (g) => {
          const r2 = rng(seed);
          g.fillStyle = "#06070f";
          g.fillRect(0, 0, 128, 256);
          const cols = ["#ffd89a", "#9fe6ff", "#ffb0dc", "#fff4dc"];
          for (let y = 6; y < 256; y += 10)
            for (let x = 6; x < 128; x += 9)
              if (r2() < 0.42) {
                g.fillStyle = cols[Math.floor(r2() * cols.length)];
                g.globalAlpha = 0.35 + r2() * 0.65;
                g.fillRect(x, y, 5, 6);
              }
          g.globalAlpha = 1;
        });
      const xs = T.S.map((p) => p.x);
      const zs = T.S.map((p) => p.z);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const cz = (Math.min(...zs) + Math.max(...zs)) / 2;
      const kinds = [0, 1, 2, 3].map((i) => {
        const t = win(i + 3);
        return new THREE.MeshStandardMaterial({ color: 0x0b0c18, roughness: 0.6, metalness: 0.3, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.75 });
      });
      const clearOf = (x: number, z: number, r: number) => {
        for (let i = 0; i < T.S.length; i += 4) if (Math.hypot(T.S[i].x - x, T.S[i].z - z) < T.wall + r + 26) return false;
        return true;
      };
      let made = 0;
      const towers: THREE.BufferGeometry[][] = kinds.map(() => []);
      const beacons: THREE.BufferGeometry[] = [];
      for (let tries = 0; tries < 900 && made < 150; tries++) {
        const ang = rand() * Math.PI * 2;
        const rad = 60 + rand() * 420;
        const x = cx + Math.cos(ang) * rad;
        const z = cz + Math.sin(ang) * rad * 1.2;
        const w = 12 + rand() * 22;
        const d = 12 + rand() * 22;
        if (!clearOf(x, z, Math.max(w, d) * 0.75)) continue;
        const h = 18 + rand() * rand() * 150;
        const g = new THREE.BoxGeometry(w, h, d);
        // uv in metres so windows keep their size on every tower
        const uv = g.getAttribute("uv") as THREE.BufferAttribute;
        const pos = g.getAttribute("position") as THREE.BufferAttribute;
        const nor = g.getAttribute("normal") as THREE.BufferAttribute;
        for (let i = 0; i < uv.count; i++) {
          const ax = Math.abs(nor.getX(i)) > 0.5 ? pos.getZ(i) : pos.getX(i);
          uv.setXY(i, ax / 24, (pos.getY(i) + h / 2) / 44);
          if (Math.abs(nor.getY(i)) > 0.5) uv.setXY(i, 0, 0);
        }
        g.translate(x, h / 2, z);
        towers[made % kinds.length].push(g.toNonIndexed());
        // a red aircraft light on the tall ones
        if (h > 90) beacons.push(new THREE.SphereGeometry(0.6, 8, 6).translate(x, h + 1, z).toNonIndexed());
        made++;
      }
      // one mesh per window style, one for the beacons: a whole skyline in five draw calls
      towers.forEach((list, i) => {
        if (list.length) sc.add(new THREE.Mesh(mergeGeometries(list), kinds[i]));
      });
      if (beacons.length) {
        for (const b of beacons) for (const k of Object.keys(b.attributes)) if (k !== "position" && k !== "normal") b.deleteAttribute(k);
        sc.add(new THREE.Mesh(mergeGeometries(beacons), new THREE.MeshBasicMaterial({ color: 0xff2030 })));
      }
    }
    // start / finish: a lit gantry and a chequered line
    {
      const p = T.S[0];
      const yaw = Math.atan2(p.tx, p.tz);
      const chk = canvasTex(256, 32, (g) => {
        for (let x = 0; x < 16; x++)
          for (let y = 0; y < 2; y++) {
            g.fillStyle = (x + y) % 2 ? "#111" : "#eee";
            g.fillRect(x * 16, y * 16, 16, 16);
          }
      });
      const line = new THREE.Mesh(new THREE.PlaneGeometry(T.hw * 2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: chk, roughness: 0.6 }));
      line.position.set(p.x, 0.02, p.z);
      line.rotation.y = yaw + Math.PI / 2;
      line.rotation.set(0, yaw, 0);
      const lg = new THREE.Group();
      lg.position.set(p.x, 0, p.z);
      lg.rotation.y = yaw;
      line.position.set(0, 0.02, 0);
      line.rotation.set(0, 0, 0);
      line.geometry = new THREE.PlaneGeometry(T.hw * 2, 1.2).rotateX(-Math.PI / 2);
      lg.add(line);
      const steel = new THREE.MeshStandardMaterial({ color: 0x24252e, metalness: 0.7, roughness: 0.35 });
      for (const s of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 0.5), steel);
        leg.position.set(s * (T.wall + 0.3), 3.5, 0);
        lg.add(leg);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry((T.wall + 0.3) * 2 + 0.5, 1.1, 0.6), steel);
      beam.position.set(0, 7, 0);
      lg.add(beam);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(T.hw * 2, 0.18, 0.62), new THREE.MeshStandardMaterial({ color: CYAN, emissive: CYAN, emissiveIntensity: 2.4 }));
      bar.position.set(0, 6.5, 0);
      lg.add(bar);
      sc.add(lg);
    }
  }

  /** Recolour a car and show / hide it (online tables use the first n cars, one per seat). */
  setCar(k: number, paint: number, visible: boolean) {
    const m = this.cars[k];
    if (!m) return;
    m.paint.color.setHex(paint);
    m.root.visible = visible;
  }

  resize(w: number, h: number) {
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / Math.max(1, h);
    this.cam.updateProjectionMatrix();
    if (this.comp) {
      this.comp.setSize(w, h);
      this.bloom?.resolution.set(w / 2, h / 2);
    }
  }

  /** Pose the cars, emit smoke and skid marks, move the camera. `me` is the car the camera follows. */
  update(R: Race, me: number, dt: number) {
    for (const c of R.cars) {
      const m = this.cars[c.id];
      if (!m) continue;
      m.root.position.set(c.x, 0, c.z);
      m.root.rotation.y = c.h;
      // body lean into the slide, steering, spinning wheels
      m.root.rotation.z = -c.slip * 0.06;
      for (const s of m.steer) s.rotation.y = c.steer * 0.45 - c.slip * 0.4;
      const sp = speedOf(c);
      for (const w of m.wheels) w.rotation.x += (sp / m.shape.wr) * dt;
      m.brake.emissiveIntensity = c.boosting ? 1.9 : 1.05;
      // smoke and marks from the rear tyres while sliding
      const slide = c.drifting || (Math.abs(c.slip) > 0.25 && sp > 8);
      if (slide) {
        const fx = Math.sin(c.h);
        const fz = Math.cos(c.h);
        const ang = Math.min(1, Math.abs(c.slip) / 0.6);
        for (const side of [-1, 1]) {
          const wx = c.x - fx * 1.36 + fz * side * 0.82;
          const wz = c.z - fz * 1.36 - fx * side * 0.82;
          this.addSkid(c.id * 2 + (side > 0 ? 1 : 0), wx, wz);
          // thicker smoke the harder the slide and the faster the car; little on wet patches or grass
          const k = (c.surf === "slick" ? 0.45 : c.surf === "runoff" ? 0.3 : 1) * (0.5 + ang * 0.6) * Math.min(1.2, sp / 25);
          const rate = (this.opts.phone ? 0.5 : 0.85) * k;
          if (Math.random() < rate) this.puff(wx, wz, c.vx * 0.25, c.vz * 0.25, k);
        }
      } else {
        this.skidLast.delete(c.id * 2);
        this.skidLast.delete(c.id * 2 + 1);
      }
      if (c.hit > 0) {
        this.burst(c.x, c.z, c.hit);
        if (c.id === me) this.shake = Math.min(1, c.hit / 18);
        c.hit = 0;
      }
    }
    this.stepSmoke(dt);
    this.stepSparks(dt);
    // camera: behind the car, swinging toward where it's actually going so a drift shows the car side-on
    const c = R.cars[me];
    if (c) {
      const sp = speedOf(c);
      const vdir = sp > 3 ? Math.atan2(c.vx, c.vz) : c.h;
      const mix = Math.atan2(Math.sin(c.h) * 0.45 + Math.sin(vdir) * 0.55, Math.cos(c.h) * 0.45 + Math.cos(vdir) * 0.55);
      const dist = this.opts.phone ? 8.2 : 7.4;
      const hgt = this.opts.phone ? 3.3 : 2.9;
      const want = new THREE.Vector3(c.x - Math.sin(mix) * dist, hgt, c.z - Math.cos(mix) * dist);
      const look = new THREE.Vector3(c.x + Math.sin(vdir) * 6, 1.1, c.z + Math.cos(vdir) * 6);
      if (this.camPos.lengthSq() === 0) {
        this.camPos.copy(want);
        this.camLook.copy(look);
      }
      const k = 1 - Math.exp(-dt * 6);
      this.camPos.lerp(want, k);
      this.camLook.lerp(look, 1 - Math.exp(-dt * 10));
      this.cam.position.copy(this.camPos);
      if (this.shake > 0 && !this.opts.reduced) {
        this.cam.position.x += (Math.random() - 0.5) * this.shake * 0.5;
        this.cam.position.y += (Math.random() - 0.5) * this.shake * 0.4;
        this.shake = Math.max(0, this.shake - dt * 2.5);
      }
      this.cam.lookAt(this.camLook);
      const fov = 60 + Math.min(14, sp * 0.16) + (c.boosting ? 6 : 0);
      this.cam.fov += (fov - this.cam.fov) * Math.min(1, dt * 3);
      this.cam.updateProjectionMatrix();
      // the shadow camera follows the player
      this.sun.position.set(c.x - 25, 60, c.z - 18);
      this.sun.target.position.set(c.x, 0, c.z);
    }
  }

  /** Continuous rubber marks: each slide frame lays a strip from the tyre's last spot to where it is now. */
  private addSkid(key: number, x: number, z: number) {
    const last = this.skidLast.get(key);
    this.skidLast.set(key, { x, z });
    if (!last) return;
    const dx = x - last.x;
    const dz = z - last.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.05 || len > 4) return;
    const m4 = new THREE.Matrix4().compose(
      new THREE.Vector3((x + last.x) / 2, 0.03, (z + last.z) / 2),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(dx, dz)),
      new THREE.Vector3(1, 1, len + 0.04),
    );
    const max = this.skids.instanceMatrix.count;
    this.skids.setMatrixAt(this.skidN % max, m4);
    this.skidN++;
    this.skids.count = Math.min(max, this.skidN);
    this.skids.instanceMatrix.needsUpdate = true;
  }

  private puff(x: number, z: number, vx: number, vz: number, k: number) {
    const p = this.smoke[this.smokeAt++ % this.smoke.length];
    p.s.visible = true;
    p.s.position.set(x + (Math.random() - 0.5) * 0.4, 0.3, z + (Math.random() - 0.5) * 0.4);
    p.life = 0;
    p.max = 1.8 + Math.random() * 1.4;
    p.vx = vx + (Math.random() - 0.5) * 1.6;
    p.vy = 0.35 + Math.random() * 0.5;
    p.vz = vz + (Math.random() - 0.5) * 1.6;
    p.grow = 0.9 + 1.0 * k;
    p.s.scale.setScalar(0.9);
    p.s.material.rotation = Math.random() * Math.PI * 2;
    (p.s.material as THREE.SpriteMaterial).opacity = 0.0;
  }

  private stepSmoke(dt: number) {
    for (const p of this.smoke) {
      if (!p.s.visible) continue;
      p.life += dt;
      const t = p.life / p.max;
      if (t >= 1) {
        p.s.visible = false;
        continue;
      }
      p.s.position.x += p.vx * dt;
      p.s.position.y += p.vy * dt;
      p.s.position.z += p.vz * dt;
      // air drag slows the puff, it rises, spreads and thins out; it hangs low first like real tyre smoke
      const drag = Math.exp(-dt * 2.2);
      p.vx *= drag;
      p.vz *= drag;
      p.vy = p.vy * Math.exp(-dt * 0.6) + dt * 0.25;
      const sc = 0.9 + Math.sqrt(t) * 3.2 * p.grow;
      p.s.scale.setScalar(sc);
      // keep the puff's lower edge above the asphalt (a billboard cut by the road shows a hard line)
      if (p.s.position.y < sc * 0.42) p.s.position.y = sc * 0.42;
      p.s.material.rotation += dt * 0.25;
      // thin out near the camera so your own smoke never hides your car
      const dc = p.s.position.distanceTo(this.cam.position);
      const near = Math.min(1, Math.max(0, (dc - 3) / 6));
      p.s.material.opacity = (t < 0.12 ? t / 0.12 : (1 - t) ** 1.6) * 0.2 * near;
    }
  }

  private burst(x: number, z: number, power: number) {
    const n = Math.min(70, Math.round(power * 3.5));
    let made = 0;
    for (let i = 0; i < this.sparkLife.length && made < n; i++) {
      if (this.sparkLife[i] > 0) continue;
      this.sparkP[i * 3] = x + (Math.random() - 0.5) * 1.2;
      this.sparkP[i * 3 + 1] = 0.3 + Math.random() * 0.5;
      this.sparkP[i * 3 + 2] = z + (Math.random() - 0.5) * 1.2;
      const a = Math.random() * Math.PI * 2;
      const v = 4 + Math.random() * 12;
      this.sparkV[i * 3] = Math.cos(a) * v;
      this.sparkV[i * 3 + 1] = 1 + Math.random() * 5;
      this.sparkV[i * 3 + 2] = Math.sin(a) * v;
      this.sparkMax[i] = this.sparkLife[i] = 0.25 + Math.random() * 0.45;
      made++;
    }
  }

  private stepSparks(dt: number) {
    const pos = this.sparks.geometry.getAttribute("position") as THREE.BufferAttribute;
    const col = this.sparks.geometry.getAttribute("color") as THREE.BufferAttribute;
    const P = this.sparkP;
    const V = this.sparkV;
    for (let i = 0; i < this.sparkLife.length; i++) {
      if (this.sparkLife[i] <= 0) {
        pos.setXYZ(i * 2, 0, -50, 0);
        pos.setXYZ(i * 2 + 1, 0, -50, 0);
        continue;
      }
      this.sparkLife[i] -= dt;
      V[i * 3 + 1] -= 16 * dt;
      P[i * 3] += V[i * 3] * dt;
      P[i * 3 + 1] += V[i * 3 + 1] * dt;
      P[i * 3 + 2] += V[i * 3 + 2] * dt;
      if (P[i * 3 + 1] < 0.02) {
        // bounce off the asphalt, losing most of the energy
        P[i * 3 + 1] = 0.02;
        V[i * 3 + 1] *= -0.3;
        V[i * 3] *= 0.6;
        V[i * 3 + 2] *= 0.6;
      }
      const t = Math.max(0, this.sparkLife[i] / this.sparkMax[i]);
      const tl = 0.035; // streak length in seconds of travel
      pos.setXYZ(i * 2, P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
      pos.setXYZ(i * 2 + 1, P[i * 3] - V[i * 3] * tl, P[i * 3 + 1] - V[i * 3 + 1] * tl, P[i * 3 + 2] - V[i * 3 + 2] * tl);
      // white-hot, cooling to orange then dark red
      const r = 1.6 * t + 0.3;
      const gg = 1.2 * t * t + 0.1;
      const b = 0.8 * t ** 4;
      col.setXYZ(i * 2, r, gg, b);
      col.setXYZ(i * 2 + 1, r * 0.4, gg * 0.25, 0);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
  }

  render() {
    if (this.comp) this.comp.render();
    else this.renderer.render(this.scene, this.cam);
  }

  /** Where a world point lands on screen (for name tags), or null when behind the camera. */
  project(x: number, y: number, z: number, w: number, h: number) {
    const v = new THREE.Vector3(x, y, z).project(this.cam);
    if (v.z > 1) return null;
    return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h };
  }

  dispose() {
    this.renderer.dispose();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
  }
}

/** A strip over just some samples (not closed). */
function stripPart(T: Track, o0: number, o1: number, y: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  T.S.forEach((p, i) => {
    pos.push(p.x + p.nx * o0, y, p.z + p.nz * o0, p.x + p.nx * o1, y, p.z + p.nz * o1);
    if (i < T.S.length - 1) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
