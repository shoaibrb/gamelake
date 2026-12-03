/**
 * The garage's car on a turntable (playtest `cars`, 23 Nov 2026, Shoaib: "show a 3D of the one model we have,
 * the player only changes colours"). The model car (modelCars.ts + its detail kit) turns slowly under two neon
 * lights on a transparent canvas, so the garage's own floor glow shows under it; a drag spins it, with a little
 * coast. It draws only while something moves and only while the garage is on screen, and frees its WebGL
 * context when the garage closes (releaseGL).
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { releaseGL } from "../shared/gl";
import { buildCar, type CarLook, type CarMesh } from "./car";
import { loadCarModels } from "./modelCars";

export class Turntable {
  private r: THREE.WebGLRenderer;
  private sc = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(26, 1, 0.1, 40);
  private spin = new THREE.Group();
  private car: CarMesh | null = null;
  private env: THREE.Texture;
  private raf = 0;
  private last = 0;
  private yaw = -0.7;
  private vel = 0;
  private drag: { x: number; t: number } | null = null;
  private idleAt = 0;
  private dead = false;
  /** The car's shaders compiling in the background; dispose waits for it (three.js checks the materials until then). */
  private compiling: Promise<unknown> | null = null;
  private shown = true;
  private io: IntersectionObserver;
  private ro: ResizeObserver;
  private reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  constructor(
    private canvas: HTMLCanvasElement,
    look: CarLook,
    private onReady: (ok: boolean) => void,
  ) {
    this.r = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    this.r.setClearColor(0x000000, 0);
    this.r.toneMapping = THREE.ACESFilmicToneMapping;
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2));
    const pm = new THREE.PMREMGenerator(this.r);
    this.env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    this.sc.environment = this.env;
    this.sc.environmentIntensity = 0.55;
    // a white key from above the front, and the garage's neon (magenta and cyan) raking the flanks
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 6, 5);
    const pink = new THREE.PointLight(0xff3da5, 18, 12, 1.6);
    pink.position.set(-3.2, 1.6, -1.5);
    const cyan = new THREE.PointLight(0x3de8ff, 16, 12, 1.6);
    cyan.position.set(3.2, 1.4, -2);
    this.sc.add(key, pink, cyan, new THREE.HemisphereLight(0x9fb6ff, 0x120a18, 0.35), this.spin);
    this.cam.position.set(0, 1.25, 5.8);
    this.cam.lookAt(0, 0.48, 0);

    this.ro = new ResizeObserver(() => this.size());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([e]) => {
      this.shown = e.isIntersecting;
      if (this.shown) this.kick();
    });
    this.io.observe(canvas);
    canvas.addEventListener("pointerdown", this.down);
    window.addEventListener("pointermove", this.move);
    window.addEventListener("pointerup", this.up);
    window.addEventListener("pointercancel", this.up);
    this.size();

    void loadCarModels().then((ok) => {
      if (this.dead) return;
      if (ok) {
        this.car = buildCar(look);
        this.spin.add(this.car.root);
        // compile behind the first frame, so the first turn doesn't stall
        this.compiling = this.r
          .compileAsync(this.sc, this.cam)
          .catch(() => {})
          .finally(() => {
            this.compiling = null;
            this.kick();
          });
      }
      this.onReady(ok);
    });
  }

  /** New paint (the garage's swatches). */
  setPaint(hex: number) {
    this.car?.paint.color.setHex(hex);
    this.kick();
  }

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.io.disconnect();
    this.ro.disconnect();
    this.canvas.removeEventListener("pointerdown", this.down);
    window.removeEventListener("pointermove", this.move);
    window.removeEventListener("pointerup", this.up);
    window.removeEventListener("pointercancel", this.up);
    this.env.dispose();
    // this car's own paint and brake lamps; its geometry and other materials are shared with the race's cars
    const car = this.car;
    const free = () => {
      car?.paint.dispose();
      car?.brake.dispose();
      // geometry and materials of the car are shared with the race's cars (one model, one kit): leave them
      releaseGL(this.r);
    };
    // freeing them mid-compile made three.js read a program that was gone ("reading 'isReady'")
    if (this.compiling) void this.compiling.then(free);
    else free();
  }

  private size() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    // keep the whole car in frame however wide or tall the box is (it's ~5 m long, seen from 5.9 m)
    this.cam.fov = THREE.MathUtils.clamp(26 * Math.max(1, 1.9 / this.cam.aspect), 22, 52);
    this.cam.updateProjectionMatrix();
    this.kick();
  }

  private down = (e: PointerEvent) => {
    this.drag = { x: e.clientX, t: performance.now() };
    this.vel = 0;
    this.canvas.setPointerCapture?.(e.pointerId);
  };
  private move = (e: PointerEvent) => {
    if (!this.drag) return;
    const now = performance.now();
    const dx = e.clientX - this.drag.x;
    const d = (dx / Math.max(200, this.canvas.clientWidth)) * Math.PI * 1.6;
    this.yaw += d;
    this.vel = d / Math.max(0.008, (now - this.drag.t) / 1000);
    this.drag = { x: e.clientX, t: now };
    this.kick();
  };
  private up = () => {
    if (!this.drag) return;
    this.drag = null;
    this.idleAt = performance.now();
    this.kick();
  };

  private kick() {
    if (this.dead || this.raf || !this.shown) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    if (this.dead || !this.shown) return;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.drag) {
      // coast after a flick, then settle back into the slow turn a moment after the hand lets go
      this.vel *= Math.exp(-dt * 3);
      const auto = this.reduced ? 0 : now - this.idleAt > 1200 ? 0.32 : 0;
      this.yaw += (this.vel + auto) * dt;
    }
    this.spin.rotation.y = this.yaw;
    this.r.render(this.sc, this.cam);
    const moving = this.drag || Math.abs(this.vel) > 0.01 || !this.reduced;
    if (moving) this.kick();
  };
}
