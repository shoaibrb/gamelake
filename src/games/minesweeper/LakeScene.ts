import * as THREE from "three";
import { causticsTexture, digitTexture, glowTexture, lilyPadTexture, sandTexture } from "../shared/textures";
import type { Board } from "./engine";

/**
 * The 3D lake: a tilted orthographic view of lily pads floating on water.
 * One InstancedMesh draws every pad and one draws every opened slab, so the
 * whole board costs a handful of draw calls however big it is.
 */

export const ELEVATION = THREE.MathUtils.degToRad(58);
const SIN = Math.sin(ELEVATION);
const COS = Math.cos(ELEVATION);
const PAD_Y = 0.05;

type Tween = { t0: number; dur: number; delay: number; update: (k: number) => void; done?: () => void };

const easeOutBack = (k: number) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const easeOutCubic = (k: number) => 1 - Math.pow(1 - k, 3);
const easeInCubic = (k: number) => k * k * k;

type Pointer = { clientX: number; clientY: number; button: number };

export type SceneCallbacks = {
  onDown: (i: number, e: Pointer) => void;
  onMove: (e: Pointer) => void;
  onUp: (i: number, e: Pointer) => void;
  onCancel: () => void;
  onContext: (i: number) => void;
};

type PadState = { scale: number; y: number; rot: number; spin: number; press: number };

export class LakeScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  private container: HTMLElement;
  private raf: number | null = null;
  private clock = new THREE.Clock();
  private tweens: Tween[] = [];
  private ro: ResizeObserver;
  private running = true;
  private disposed = false;

  private rows = 0;
  private cols = 0;
  private prev: Board | null = null;
  private pads!: THREE.InstancedMesh;
  private slabs!: THREE.InstancedMesh;
  private padState: PadState[] = [];
  private slabScale: number[] = [];
  private padColor = new THREE.Color();
  private numbers = new Map<number, THREE.Sprite>();
  private flags = new Map<number, THREE.Group>();
  private puffers = new Map<number, THREE.Group>();
  private lotuses: THREE.Group[] = [];
  private digitMats = new Map<number, THREE.SpriteMaterial>();
  private water!: THREE.Mesh;
  private shimmer!: THREE.Mesh;
  private hintRing: THREE.Mesh;
  private focusRing: THREE.Mesh;
  private ripples: { mesh: THREE.Mesh; t0: number; dur: number; size: number }[] = [];
  private drops: THREE.Points;
  private dropData: { pos: THREE.Vector3; vel: THREE.Vector3; life: number; max: number }[] = [];
  private shakeUntil = 0;
  private shakeAmp = 0;
  private center = new THREE.Vector3();
  private camBase = new THREE.Vector3();
  private downIndex = -1;
  private hoverIndex = -1;
  private ray = new THREE.Raycaster();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private hit = new THREE.Vector3();
  private ndc = new THREE.Vector2();
  private dummy = new THREE.Object3D();
  private padTex: THREE.Texture;
  private sandTex: THREE.Texture;
  private causticTex: THREE.Texture;
  private causticTex2: THREE.Texture;
  private glowTex: THREE.Texture;
  private padGeo: THREE.BufferGeometry;
  private padMat: THREE.MeshStandardMaterial;
  private slabGeo: THREE.BufferGeometry;
  private slabMat: THREE.MeshStandardMaterial;
  private flagTemplate: THREE.Group;
  private pufferTemplate: THREE.Group;
  private lotusTemplate: THREE.Group;
  private cb: SceneCallbacks;
  private visible = true;
  private io: IntersectionObserver | null = null;
  private onVis = () => {
    if (document.hidden) this.pause();
    else this.resume();
  };

  constructor(container: HTMLElement, cb: SceneCallbacks) {
    this.container = container;
    this.cb = cb;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    const el = this.renderer.domElement;
    el.style.display = "block";
    el.style.width = "100%";
    el.style.height = "100%";
    el.style.touchAction = "manipulation";
    container.appendChild(el);

    // textures + shared geometry/materials
    this.padTex = lilyPadTexture();
    this.sandTex = sandTexture();
    this.causticTex = causticsTexture();
    this.causticTex2 = causticsTexture(256);
    this.glowTex = glowTexture();

    this.padGeo = new THREE.CylinderGeometry(0.47, 0.44, 0.09, 36, 1, false, 0.45, Math.PI * 2 - 0.7);
    this.padMat = new THREE.MeshStandardMaterial({ map: this.padTex, roughness: 0.55, metalness: 0.0 });
    this.slabGeo = new THREE.BoxGeometry(0.9, 0.1, 0.9);
    this.slabMat = new THREE.MeshStandardMaterial({ map: this.sandTex, color: 0xcfe3d2, roughness: 0.85 });

    // lights
    const hemi = new THREE.HemisphereLight(0xbfe9ff, 0x0b3a4a, 0.9);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff1cf, 1.9);
    sun.position.set(4, 9, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 3;
    this.scene.add(sun);
    this.sun = sun;

    // water
    this.causticTex.repeat.set(4, 4);
    this.causticTex2.repeat.set(5, 5);
    const waterMat = new THREE.MeshStandardMaterial({ map: this.causticTex, color: 0xb7e8ef, roughness: 0.35, metalness: 0.05 });
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), waterMat);
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.y = -0.16;
    this.water.receiveShadow = true;
    this.scene.add(this.water);
    const shimmerMat = new THREE.MeshBasicMaterial({ map: this.causticTex2, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false });
    this.shimmer = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), shimmerMat);
    this.shimmer.rotation.x = -Math.PI / 2;
    this.shimmer.position.y = -0.14;
    this.scene.add(this.shimmer);

    // rings
    const ringGeo = new THREE.TorusGeometry(0.5, 0.035, 8, 40);
    this.hintRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xc8f53b, transparent: true, opacity: 0.95 }));
    this.hintRing.rotation.x = -Math.PI / 2;
    this.hintRing.visible = false;
    this.scene.add(this.hintRing);
    this.focusRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xeef6ee, transparent: true, opacity: 0.8 }));
    this.focusRing.rotation.x = -Math.PI / 2;
    this.focusRing.visible = false;
    this.scene.add(this.focusRing);

    // drops
    const dropGeo = new THREE.BufferGeometry();
    dropGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(300 * 3), 3));
    const dropMat = new THREE.PointsMaterial({ map: this.glowTex, color: 0xbff4ff, size: 0.22, transparent: true, depthWrite: false, sizeAttenuation: true });
    this.drops = new THREE.Points(dropGeo, dropMat);
    this.drops.frustumCulled = false;
    this.scene.add(this.drops);

    this.flagTemplate = this.makeFlag();
    this.pufferTemplate = this.makePuffer();
    this.lotusTemplate = this.makeLotus();

    // placeholder instanced meshes; real ones come with the first board
    this.pads = new THREE.InstancedMesh(this.padGeo, this.padMat, 1);
    this.slabs = new THREE.InstancedMesh(this.slabGeo, this.slabMat, 1);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.io = new IntersectionObserver((entries) => {
      this.visible = entries.some((e) => e.isIntersecting);
      if (this.visible) this.resume();
      else this.pause();
    });
    this.io.observe(container);
    document.addEventListener("visibilitychange", this.onVis);

    el.addEventListener("pointerdown", this.onPointerDown);
    el.addEventListener("pointermove", this.onPointerMove);
    el.addEventListener("pointerup", this.onPointerUp);
    el.addEventListener("pointercancel", this.onPointerCancel);
    el.addEventListener("pointerleave", this.onPointerCancel);
    el.addEventListener("contextmenu", this.onContextMenu);

    this.resize();
    this.loop();
  }

  private sun: THREE.DirectionalLight;

  /* ---------------- templates ---------------- */

  private makeFlag() {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.62, 8), new THREE.MeshStandardMaterial({ color: 0x5e3b1a, roughness: 0.8 }));
    pole.position.y = 0.31;
    pole.castShadow = true;
    g.add(pole);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22, 6, 1), new THREE.MeshStandardMaterial({ color: 0xff6b2c, side: THREE.DoubleSide, roughness: 0.7 }));
    cloth.position.set(0.19, 0.49, 0);
    cloth.castShadow = true;
    cloth.name = "cloth";
    g.add(cloth);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffc93c }));
    knob.position.y = 0.64;
    g.add(knob);
    return g;
  }

  private makePuffer() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 22, 16), new THREE.MeshStandardMaterial({ color: 0xffb23c, roughness: 0.6 }));
    body.castShadow = true;
    body.position.y = 0.3;
    g.add(body);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshStandardMaterial({ color: 0xfff1c4, roughness: 0.7 }));
    belly.position.set(0, 0.2, 0.16);
    belly.scale.set(1, 0.7, 0.8);
    g.add(belly);
    const spikeGeo = new THREE.ConeGeometry(0.035, 0.16, 6);
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0x8a4b0e, roughness: 0.8 });
    const spikes = new THREE.InstancedMesh(spikeGeo, spikeMat, 26);
    const d = new THREE.Object3D();
    for (let k = 0; k < 26; k++) {
      const phi = Math.acos(1 - (2 * (k + 0.5)) / 26);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;
      const dir = new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
      d.position.copy(dir).multiplyScalar(0.33).add(new THREE.Vector3(0, 0.3, 0));
      d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      d.updateMatrix();
      spikes.setMatrixAt(k, d.matrix);
    }
    spikes.castShadow = true;
    g.add(spikes);
    const eyeW = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const eyeB = new THREE.MeshStandardMaterial({ color: 0x06151e });
    for (const sx of [-0.11, 0.11]) {
      const w = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), eyeW);
      w.position.set(sx, 0.4, 0.25);
      g.add(w);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), eyeB);
      b.position.set(sx, 0.4, 0.31);
      g.add(b);
    }
    const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshStandardMaterial({ color: 0xb8323c }));
    mouth.position.set(0, 0.26, 0.29);
    mouth.scale.set(1.3, 0.8, 0.6);
    g.add(mouth);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 3), new THREE.MeshStandardMaterial({ color: 0xe08a1f }));
    tail.rotation.z = Math.PI / 2;
    tail.position.set(0, 0.3, -0.36);
    tail.rotation.x = Math.PI / 2;
    g.add(tail);
    return g;
  }

  private makeLotus() {
    const g = new THREE.Group();
    const petal = new THREE.ConeGeometry(0.06, 0.16, 6);
    const pink = new THREE.MeshStandardMaterial({ color: 0xff8fb4, roughness: 0.6 });
    const deep = new THREE.MeshStandardMaterial({ color: 0xe85d8e, roughness: 0.6 });
    for (let k = 0; k < 7; k++) {
      const p = new THREE.Mesh(petal, k % 2 ? pink : deep);
      const a = (k / 7) * Math.PI * 2;
      p.position.set(Math.cos(a) * 0.06, 0.12, Math.sin(a) * 0.06);
      p.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55);
      g.add(p);
    }
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffc93c }));
    core.position.y = 0.17;
    g.add(core);
    return g;
  }

  /* ---------------- board ---------------- */

  private posOf(i: number, out = new THREE.Vector3()) {
    const r = Math.floor(i / this.cols);
    const c = i % this.cols;
    return out.set(c - this.cols / 2 + 0.5, 0, r - this.rows / 2 + 0.5);
  }

  /** Projects a tile's centre to CSS pixels inside the stage (the container's parent), for 2D particles and popups. */
  project(i: number) {
    const v = this.posOf(i);
    v.y = 0.1;
    v.project(this.camera);
    const r = this.container.getBoundingClientRect();
    const parent = this.container.parentElement?.getBoundingClientRect() ?? r;
    return { x: r.left - parent.left + ((v.x + 1) / 2) * r.width, y: r.top - parent.top + ((1 - v.y) / 2) * r.height };
  }

  private rebuild(board: Board) {
    this.rows = board.rows;
    this.cols = board.cols;
    const n = board.rows * board.cols;
    this.scene.remove(this.pads, this.slabs);
    this.pads.dispose();
    this.slabs.dispose();
    this.pads = new THREE.InstancedMesh(this.padGeo, this.padMat, n);
    this.pads.castShadow = true;
    this.pads.receiveShadow = true;
    this.slabs = new THREE.InstancedMesh(this.slabGeo, this.slabMat, n);
    this.slabs.receiveShadow = true;
    this.padState = [];
    this.slabScale = [];
    for (let i = 0; i < n; i++) {
      this.padState.push({ scale: 1, y: PAD_Y, rot: ((i * 73) % 360) * (Math.PI / 180), spin: 0, press: 0 });
      this.slabScale.push(0);
      const hue = 0.26 + (((i * 13) % 9) - 4) * 0.004;
      this.padColor.setHSL(hue, 0.55, 0.52);
      this.pads.setColorAt(i, this.padColor);
    }
    this.pads.instanceColor!.needsUpdate = true;
    this.scene.add(this.pads, this.slabs);
    for (const s of this.numbers.values()) this.scene.remove(s);
    this.numbers.clear();
    for (const f of this.flags.values()) this.scene.remove(f);
    this.flags.clear();
    for (const p of this.puffers.values()) this.scene.remove(p);
    this.puffers.clear();
    for (const l of this.lotuses) this.scene.remove(l);
    this.lotuses = [];
    for (let i = 0; i < n; i++) {
      if ((i * 7) % 13 === 5) {
        const l = this.lotusTemplate.clone();
        const p = this.posOf(i);
        l.position.set(p.x + 0.16, PAD_Y + 0.04, p.z - 0.14);
        l.userData.cell = i;
        this.scene.add(l);
        this.lotuses.push(l);
      }
    }
    this.tweens = [];
    this.center.set(0, 0, 0);
    const span = Math.max(this.cols, this.rows) / 2 + 1;
    this.sun.shadow.camera.left = -span;
    this.sun.shadow.camera.right = span;
    this.sun.shadow.camera.top = span;
    this.sun.shadow.camera.bottom = -span;
    this.sun.shadow.camera.updateProjectionMatrix();
    this.resize();
    this.writeInstances();
  }

  /** Apply a new board: rebuild on a new game, otherwise animate the differences. */
  setBoard(board: Board, opts: { delays: Record<number, number>; boom: number | null; mineDelay: (i: number) => number }) {
    const fresh = !this.prev || this.prev.rows !== board.rows || this.prev.cols !== board.cols || (board.status === "ready" && this.prev.status !== "ready") || (this.prev.cells.some((c) => c.open) && !board.cells.some((c) => c.open));
    if (fresh) this.rebuild(board);
    const prev = fresh ? null : this.prev;
    const now = performance.now();
    board.cells.forEach((cell, i) => {
      const was = prev?.cells[i];
      const p = this.posOf(i);
      if (cell.open && !(was?.open)) {
        const delay = cell.mine ? opts.mineDelay(i) : opts.delays[i] ?? 0;
        const st = this.padState[i];
        this.tween(0.42, delay, (k) => {
          const e = easeInCubic(k);
          st.scale = 1 - e;
          st.y = PAD_Y - e * 0.5;
          st.spin = e * 1.4;
        });
        this.lotuses.filter((l) => l.userData.cell === i).forEach((l) => this.tween(0.3, delay, (k) => l.scale.setScalar(1 - k)));
        if (!cell.mine) {
          this.tween(0.45, delay + 120, (k) => {
            this.slabScale[i] = Math.max(0.001, easeOutBack(k));
          });
          if (cell.adj > 0) this.addNumber(i, cell.adj, delay + 200);
          this.ripple(p, 0.9, delay + 60);
          this.splash(p, 6, delay + 40);
        } else {
          this.addPuffer(i, opts.boom === i, delay + 100);
          if (opts.boom === i) {
            this.ripple(p, 3.2, 0);
            this.ripple(p, 2.2, 120);
            this.splash(p, 40, 0);
          }
        }
      }
      if (cell.flag && !(was?.flag)) this.addFlag(i);
      if (!cell.flag && was?.flag) this.removeFlag(i);
    });
    this.prev = board;
    void now;
  }

  private addNumber(i: number, n: number, delay: number) {
    let mat = this.digitMats.get(n);
    if (!mat) {
      mat = new THREE.SpriteMaterial({ map: digitTexture(n), transparent: true, depthWrite: false });
      this.digitMats.set(n, mat);
    }
    const s = new THREE.Sprite(mat);
    const p = this.posOf(i);
    s.position.set(p.x, 0.22, p.z);
    s.scale.setScalar(0.001);
    this.scene.add(s);
    this.numbers.set(i, s);
    this.tween(0.4, delay, (k) => s.scale.setScalar(0.62 * easeOutBack(k)));
  }

  private addFlag(i: number) {
    const f = this.flagTemplate.clone();
    const p = this.posOf(i);
    f.position.set(p.x - 0.1, PAD_Y + 0.04, p.z);
    f.scale.setScalar(0.001);
    this.scene.add(f);
    this.flags.set(i, f);
    this.tween(0.35, 0, (k) => f.scale.setScalar(1.3 * easeOutBack(k)));
    this.ripple(p, 0.7, 0);
  }

  private removeFlag(i: number) {
    const f = this.flags.get(i);
    if (!f) return;
    this.flags.delete(i);
    this.tween(0.2, 0, (k) => f.scale.setScalar(1 - k), () => this.scene.remove(f));
  }

  private addPuffer(i: number, angry: boolean, delay: number) {
    const g = this.pufferTemplate.clone();
    const p = this.posOf(i);
    g.position.set(p.x, -0.05, p.z);
    g.rotation.y = ((i * 37) % 360) * (Math.PI / 180);
    g.scale.setScalar(0.001);
    this.scene.add(g);
    this.puffers.set(i, g);
    const target = angry ? 1.35 : 1;
    this.tween(0.55, delay, (k) => g.scale.setScalar(target * easeOutBack(k)));
  }

  /* ---------------- effects ---------------- */

  ripple(p: THREE.Vector3, size: number, delay = 0) {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.03, 6, 48), new THREE.MeshBasicMaterial({ color: 0xc8ffff, transparent: true, opacity: 0.8, depthWrite: false }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(p.x, -0.12, p.z);
    mesh.scale.setScalar(0.001);
    mesh.visible = false;
    this.scene.add(mesh);
    this.tween(
      0.8,
      delay,
      (k) => {
        mesh.visible = true;
        mesh.scale.setScalar(0.2 + size * easeOutCubic(k));
        (mesh.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - k);
      },
      () => {
        this.scene.remove(mesh);
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      },
    );
  }

  splash(p: THREE.Vector3, count: number, delay = 0) {
    this.tween(0.001, delay, () => {
      for (let k = 0; k < count; k++) {
        if (this.dropData.length >= 300) break;
        const a = Math.random() * Math.PI * 2;
        const sp = 1.2 + Math.random() * 2.2;
        this.dropData.push({
          pos: new THREE.Vector3(p.x, 0.05, p.z),
          vel: new THREE.Vector3(Math.cos(a) * sp * 0.5, 2.5 + Math.random() * 2.5, Math.sin(a) * sp * 0.5),
          life: 0,
          max: 0.6 + Math.random() * 0.4,
        });
      }
    });
  }

  shake(amp = 0.25) {
    this.shakeUntil = performance.now() + 500;
    this.shakeAmp = amp;
  }

  setHint(i: number | null) {
    this.hintRing.visible = i !== null;
    if (i !== null) {
      const p = this.posOf(i);
      this.hintRing.position.set(p.x, PAD_Y + 0.08, p.z);
    }
  }

  setFocus(i: number | null) {
    this.focusRing.visible = i !== null;
    if (i !== null) {
      const p = this.posOf(i);
      this.focusRing.position.set(p.x, PAD_Y + 0.07, p.z);
    }
  }

  /* ---------------- input ---------------- */

  private indexAt(clientX: number, clientY: number): number {
    const r = this.container.getBoundingClientRect();
    this.ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    if (!this.ray.ray.intersectPlane(this.plane, this.hit)) return -1;
    const c = Math.floor(this.hit.x + this.cols / 2);
    const rr = Math.floor(this.hit.z + this.rows / 2);
    if (c < 0 || c >= this.cols || rr < 0 || rr >= this.rows) return -1;
    return rr * this.cols + c;
  }

  private onPointerDown = (e: PointerEvent) => {
    const i = this.indexAt(e.clientX, e.clientY);
    if (i < 0) return;
    this.downIndex = i;
    this.press(i, true);
    this.cb.onDown(i, e);
  };
  private onPointerMove = (e: PointerEvent) => {
    const i = this.indexAt(e.clientX, e.clientY);
    if (i !== this.hoverIndex) {
      this.hoverIndex = i;
      this.renderer.domElement.style.cursor = i >= 0 ? "pointer" : "default";
    }
    this.cb.onMove(e);
  };
  private onPointerUp = (e: PointerEvent) => {
    const i = this.downIndex;
    this.downIndex = -1;
    if (i >= 0) {
      this.press(i, false);
      this.cb.onUp(i, e);
    }
  };
  private onPointerCancel = () => {
    if (this.downIndex >= 0) this.press(this.downIndex, false);
    this.downIndex = -1;
    this.cb.onCancel();
  };
  private onContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    const i = this.indexAt(e.clientX, e.clientY);
    if (i >= 0) this.cb.onContext(i);
  };

  private press(i: number, down: boolean) {
    const st = this.padState[i];
    if (!st) return;
    const from = st.press;
    const to = down ? 1 : 0;
    this.tween(0.12, 0, (k) => {
      st.press = from + (to - from) * k;
    });
  }

  /* ---------------- frame ---------------- */

  private tween(dur: number, delay: number, update: (k: number) => void, done?: () => void) {
    this.tweens.push({ t0: performance.now(), dur: dur * 1000, delay, update, done });
  }

  private writeInstances() {
    const n = this.padState.length;
    for (let i = 0; i < n; i++) {
      const st = this.padState[i];
      const p = this.posOf(i, this.dummy.position);
      const s = st.scale * (1 - st.press * 0.06);
      this.dummy.position.set(p.x, st.y - st.press * 0.04, p.z);
      this.dummy.rotation.set(0, st.rot + st.spin, 0);
      this.dummy.scale.set(s, s === 0 ? 0.001 : 1, s);
      this.dummy.updateMatrix();
      this.pads.setMatrixAt(i, this.dummy.matrix);
      const ss = this.slabScale[i];
      this.dummy.position.set(p.x, -0.1, p.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(Math.max(0.001, ss), 1, Math.max(0.001, ss));
      this.dummy.updateMatrix();
      this.slabs.setMatrixAt(i, this.dummy.matrix);
    }
    this.pads.instanceMatrix.needsUpdate = true;
    this.slabs.instanceMatrix.needsUpdate = true;
  }

  private resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    const halfWw = this.cols / 2 + 0.55;
    const halfHw = (this.rows * SIN) / 2 + 0.55 + 0.6 * COS;
    let halfW: number;
    let halfH: number;
    if (halfWw / halfHw > aspect) {
      halfW = halfWw;
      halfH = halfW / aspect;
    } else {
      halfH = halfHw;
      halfW = halfH * aspect;
    }
    this.camera.left = -halfW;
    this.camera.right = halfW;
    this.camera.top = halfH;
    this.camera.bottom = -halfH;
    this.camera.updateProjectionMatrix();
    const D = 30;
    this.camBase.set(0, D * SIN, D * COS).add(this.center);
    this.camera.position.copy(this.camBase);
    this.camera.lookAt(this.center);
  }

  private pause() {
    if (this.raf !== null) cancelAnimationFrame(this.raf);
    this.raf = null;
    this.running = false;
  }

  private resume() {
    if (this.disposed || this.running || !this.visible || document.hidden) return;
    this.running = true;
    this.clock.getDelta();
    this.loop();
  }

  private loop = () => {
    if (this.disposed || !this.running) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    const now = performance.now();
    const t = now / 1000;

    // tweens
    let dirty = false;
    for (let k = this.tweens.length - 1; k >= 0; k--) {
      const tw = this.tweens[k];
      const el = now - tw.t0 - tw.delay;
      if (el < 0) continue;
      const kk = Math.min(1, el / tw.dur);
      tw.update(kk);
      dirty = true;
      if (kk >= 1) {
        this.tweens.splice(k, 1);
        tw.done?.();
      }
    }
    if (dirty || this.padState.length) this.writeInstances();

    // water
    this.causticTex.offset.set(t * 0.012, t * 0.008);
    this.causticTex2.offset.set(-t * 0.02, t * 0.015);

    // rings pulse
    if (this.hintRing.visible) {
      const s = 1 + Math.sin(t * 6) * 0.08;
      this.hintRing.scale.set(s, s, 1);
    }

    // drops
    const pos = this.drops.geometry.getAttribute("position") as THREE.BufferAttribute;
    let count = 0;
    for (let k = this.dropData.length - 1; k >= 0; k--) {
      const d = this.dropData[k];
      d.life += dt;
      if (d.life > d.max) {
        this.dropData.splice(k, 1);
        continue;
      }
      d.vel.y -= 9 * dt;
      d.pos.addScaledVector(d.vel, dt);
      pos.setXYZ(count++, d.pos.x, Math.max(-0.1, d.pos.y), d.pos.z);
    }
    this.drops.geometry.setDrawRange(0, count);
    pos.needsUpdate = true;

    // flags flutter
    for (const f of this.flags.values()) {
      const cloth = f.getObjectByName("cloth");
      if (cloth) cloth.rotation.y = Math.sin(t * 7 + f.position.x) * 0.25;
    }
    // puffers bob
    for (const p of this.puffers.values()) p.position.y = -0.05 + Math.sin(t * 3 + p.position.x) * 0.02;

    // camera shake
    if (now < this.shakeUntil) {
      const k = (this.shakeUntil - now) / 500;
      this.camera.position.set(this.camBase.x + (Math.random() - 0.5) * this.shakeAmp * k, this.camBase.y, this.camBase.z + (Math.random() - 0.5) * this.shakeAmp * k);
    } else this.camera.position.copy(this.camBase);
    this.camera.lookAt(this.center);

    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    this.disposed = true;
    this.pause();
    this.ro.disconnect();
    this.io?.disconnect();
    document.removeEventListener("visibilitychange", this.onVis);
    const el = this.renderer.domElement;
    el.removeEventListener("pointerdown", this.onPointerDown);
    el.removeEventListener("pointermove", this.onPointerMove);
    el.removeEventListener("pointerup", this.onPointerUp);
    el.removeEventListener("pointercancel", this.onPointerCancel);
    el.removeEventListener("pointerleave", this.onPointerCancel);
    el.removeEventListener("contextmenu", this.onContextMenu);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    [this.padTex, this.sandTex, this.causticTex, this.causticTex2, this.glowTex].forEach((x) => x.dispose());
    this.digitMats.forEach((m) => {
      m.map?.dispose();
      m.dispose();
    });
    this.renderer.dispose();
    el.remove();
  }
}
