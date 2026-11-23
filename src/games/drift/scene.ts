/**
 * The 3D picture (three.js): Midnight Circuit built from the same track samples the physics uses (road, kerbs,
 * run-off and walls are exactly where the car meets them), the cars, tyre smoke, skid marks, sparks and the
 * chase camera. Only drawing here: the race itself lives in engine.ts.
 */
import { releaseGL } from "@/games/shared/gl";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { buildCar, type CarLook, type CarMesh } from "./car";
import { speedOf, type Race } from "./engine";
import { canvasTex, CYAN, PINK, rng } from "./kit";
import type { Track } from "./track";
import { buildNight } from "./worldNight";
import type { Quality } from "./quality";
import { playtests } from "./playtest";
import { buildSakura, Petals } from "./worldSakura";

/** `q`: graphics quality, 0 = light (slower phones) … 2 = full (see quality.ts). */
export type SceneOpts = { phone: boolean; reduced: boolean; q: Quality };

export class DriftScene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  cam: THREE.PerspectiveCamera;
  comp: EffectComposer | null = null;
  bloom: UnrealBloomPass | null = null;
  private sky: THREE.Object3D | null = null;
  T: Track;
  cars: CarMesh[] = [];
  private smoke: { s: THREE.Sprite; life: number; max: number; vx: number; vy: number; vz: number; grow: number }[] = [];
  private smokeAt = 0;
  private fire: { s: THREE.Sprite; life: number; max: number; vy: number; size: number }[] = [];
  private fireAt = 0;
  private glows: THREE.Sprite[][] = [];
  /** Where each burning tyre last dropped a flame (key: car * 2 + side). */
  private flameLast = new Map<number, { x: number; z: number }>();
  private skids: THREE.InstancedMesh;
  private skidN = 0;
  private burn: THREE.InstancedMesh;
  private burnN = 0;
  private burnHeat = new Float32Array(900);
  private burnCol = new THREE.Color();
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
  private day = false;
  private sunOff: [number, number, number] = [-50, 70, 38];
  private petals: { update(dt: number, x: number, z: number, t: number): void } | null = null;
  private clock = 0;
  opts: SceneOpts;
  /** Device pixels per CSS pixel now, and the most this quality allows (the game lowers it when frames drag). */
  ratio = 1;
  maxRatio = 1;
  /** The lowest the frame watch may go: close to the screen's own pixels, so the car never turns soft at speed. */
  minRatio = 0.9;

  constructor(canvas: HTMLCanvasElement, T: Track, looks: CarLook[], opts: SceneOpts) {
    this.T = T;
    this.opts = opts;
    const q = opts.q;
    const r = new THREE.WebGLRenderer({ canvas, antialias: q === 2 && !opts.phone, powerPreference: "high-performance" });
    // light quality draws fewer pixels (the browser scales the picture up)
    this.maxRatio = q === 2 ? (opts.phone ? 1.6 : 1.75) : q === 1 ? 1.25 : 1;
    this.ratio = Math.min(window.devicePixelRatio || 1, this.maxRatio);
    // dropping under the screen's own pixels is what blurred the car at speed: at most a little under 1×
    this.minRatio = Math.min(this.ratio, Math.min(1, window.devicePixelRatio || 1) * (opts.phone ? 0.85 : 0.9));
    r.setPixelRatio(this.ratio);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    const id = T.def.id;
    const day = id !== "midnight";
    const LOOK: Record<string, { bg: number; fog: [number, number, number]; env: number; hemi: [number, number, number]; sun: [number, number]; sunOff: [number, number, number]; exp: number }> = {
      sakura: { bg: 0x9cc4ec, fog: [0xc3d6e8, 130, 720], env: 0x7fa9d6, hemi: [0xc4dcff, 0x5b5146, 0.78], sun: [0xffeed6, 3.7], sunOff: [-50, 62, 38], exp: 0.95 },
    };
    const look = LOOK[id] ?? LOOK.sakura;
    this.sunOff = look.sunOff;
    r.toneMappingExposure = day ? look.exp : 1.05;
    // shadows: soft at full quality, plain at medium, none at light (cars still get a contact shadow)
    r.shadowMap.enabled = q > 0;
    r.shadowMap.type = q === 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.renderer = r;
    const sc = this.scene;
    this.day = day;
    sc.background = new THREE.Color(day ? look.bg : 0x070818);
    sc.fog = day ? new THREE.Fog(look.fog[0], look.fog[1], look.fog[2]) : new THREE.Fog(0x0a0a1e, 60, 380);
    this.cam = new THREE.PerspectiveCamera(62, 1, 0.2, 1600);

    // reflections: a room the paint and road reflect. Night: dark with neon strips and soft sky panels.
    // Day: a bright sky above, a warm sun panel and pale ground, so cars read as glossy in sunlight.
    const env = new THREE.Scene();
    env.background = new THREE.Color(day ? look.env : 0x05060f);
    const glow = (c: number, x: number, y: number, z: number, w: number, h: number, d: number, k: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }));
      m.position.set(x, y, z);
      env.add(m);
    };
    if (day) {
      // a sky dome (deep blue overhead, hazy at the horizon), a band of far city round it and the sun: glass
      // towers and paint mirror a real sky with a skyline in it instead of one flat blue
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(50, 32, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          depthWrite: false,
          vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
          fragmentShader: `varying vec3 vP;
float hh(float x){ return fract(sin(x * 91.7) * 43758.5); }
void main(){
  vec3 d = normalize(vP);
  float up = clamp(d.y, -1.0, 1.0);
  vec3 sky = mix(vec3(0.80, 0.88, 0.95), vec3(0.26, 0.47, 0.80), pow(max(up, 0.0), 0.55));
  // far city: blocks of uneven height round the horizon, darker below
  float a = atan(d.z, d.x) * 22.0;
  float top = 0.03 + 0.13 * hh(floor(a)) * hh(floor(a * 0.37) + 3.0);
  vec3 city = mix(vec3(0.33, 0.37, 0.42), vec3(0.55, 0.60, 0.66), smoothstep(-0.05, top, up));
  vec3 c = up < top ? city : sky;
  if (up < -0.02) c = mix(vec3(0.30, 0.29, 0.28), vec3(0.18, 0.18, 0.19), clamp(-up * 3.0, 0.0, 1.0));
  // the sun
  vec3 sd = normalize(vec3(-0.55, 0.62, 0.42));
  float s = max(dot(d, sd), 0.0);
  c += vec3(1.0, 0.93, 0.8) * (pow(s, 400.0) * 30.0 + pow(s, 12.0) * 0.35);
  gl_FragColor = vec4(c, 1.0);
}`,
        }),
      );
      env.add(dome);
    } else {
      glow(CYAN, -9, 2.5, 0, 0.3, 0.3, 40, 3);
      glow(PINK, 9, 2.5, 0, 0.3, 0.3, 40, 3);
      glow(0xffffff, 0, 11, 0, 14, 0.2, 2, 2.2);
      glow(0x9fb4ff, 0, 7, -16, 26, 6, 0.2, 0.35);
      glow(0x7f6bff, 0, 6, 16, 26, 5, 0.2, 0.45);
    }
    const pm = new THREE.PMREMGenerator(r);
    sc.environment = pm.fromScene(env, 0.02).texture;
    sc.environmentIntensity = day ? 0.85 : 0.9;

    sc.add(day ? new THREE.HemisphereLight(look.hemi[0], look.hemi[1], look.hemi[2]) : new THREE.HemisphereLight(0x8a96d8, 0x141420, 1.0));
    const sun = new THREE.DirectionalLight(day ? look.sun[0] : 0xc8d8ff, day ? look.sun[1] : 1.6);
    sun.castShadow = q > 0;
    const sm = q === 2 && !opts.phone ? 2048 : 1024;
    sun.shadow.mapSize.set(sm, sm);
    // by day the shadows are what give the street its shape: a wider box (buildings' shadows across the road)
    const sb = day && q === 2 && !opts.phone ? 48 : 30;
    Object.assign(sun.shadow.camera, { left: -sb, right: sb, top: sb, bottom: -sb, near: 1, far: 200 });
    if (day) sun.shadow.normalBias = 0.03;
    sun.shadow.bias = -0.0004;
    sc.add(sun, sun.target);
    this.sun = sun;
    if (!day) {
      const rim = new THREE.DirectionalLight(0xff5fa8, 0.35);
      rim.position.set(80, 25, 120);
      sc.add(rim);
    }

    if (day) {
      buildSakura(sc, T, q);
      this.sky = sc.children.find((o) => o.userData.sky) ?? null;
      if (!opts.reduced && q > 0) this.petals = new Petals(sc, q === 1 ? 90 : 170);
    } else buildNight(sc, T, q);
    // playtest of the scanned surfaces (?playtest=env): swapped in once they load; everyone else never fetches them
    if (playtests().has("env")) {
      void import("./envTex").then((m) => m.applyScans(sc, id, q, () => !this.dead));
      void import("./envProps").then((m) => m.applyProps(sc, T, id, q, () => !this.dead));
    }
    // a soft red glow at each brake lamp, so braking reads at any distance (even without bloom)
    const glowTex = canvasTex(64, 64, (g) => {
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, "rgba(255,90,90,1)");
      gr.addColorStop(0.3, "rgba(255,30,40,.55)");
      gr.addColorStop(1, "rgba(255,0,20,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
    });
    this.glowTex = glowTex;
    for (const lk of looks) {
      const { m, glows } = this.makeCar(lk);
      this.cars.push(m);
      this.glows.push(glows);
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
    this.burn = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.22, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3 }),
      900,
    );
    this.burn.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.burn.setColorAt(0, new THREE.Color(0, 0, 0));
    this.burn.count = 0;
    this.burn.frustumCulled = false;
    sc.add(this.burn);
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
    const nSmoke = q === 0 ? 50 : q === 1 ? 90 : 180;
    for (let i = 0; i < nSmoke; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, color: day ? 0xe4e4e6 : 0x9da3b6, transparent: true, opacity: 0, depthWrite: false, fog: true }));
      s.visible = false;
      sc.add(s);
      this.smoke.push({ s, life: 0, max: 1, vx: 0, vy: 0, vz: 0, grow: 1 });
    }
    // sparks
    // fire trail: small additive flames dropped behind the exhausts on a long combo; they burn on the road
    // for a moment, licking upward and cooling from yellow to deep red
    const flame = canvasTex(64, 128, (g) => {
      // a flame tongue: wide, hot base narrowing to a flickering tip, soft edges (blurred layers)
      const tongue = (w: number, h: number, a: number, col: string) => {
        g.globalAlpha = a;
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(32, 124 - h);
        g.bezierCurveTo(32 + w * 0.35, 124 - h * 0.62, 32 + w, 124 - h * 0.3, 32 + w * 0.75, 118);
        g.quadraticCurveTo(32, 128, 32 - w * 0.75, 118);
        g.bezierCurveTo(32 - w, 124 - h * 0.3, 32 - w * 0.35, 124 - h * 0.62, 32, 124 - h);
        g.fill();
      };
      g.filter = "blur(4px)";
      tongue(26, 118, 0.55, "#ff4a10");
      g.filter = "blur(3px)";
      tongue(19, 92, 0.8, "#ff9a22");
      g.filter = "blur(2px)";
      tongue(11, 58, 0.95, "#ffe27a");
      tongue(6, 30, 1, "#fff8e0");
      g.filter = "none";
      g.globalAlpha = 1;
    });
    for (let i = 0; i < (q === 0 ? 80 : q === 1 ? 150 : 260); i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flame, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.visible = false;
      sc.add(sp);
      this.fire.push({ s: sp, life: 0, max: 1, vy: 0, size: 1 });
    }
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

    if (!opts.reduced && q === 2) {
      // the composer draws into its own buffers, where the canvas's antialias does nothing: give them MSAA
      // (WebGL2) so edges stay clean instead of crawling as the car moves
      const sz = r.getDrawingBufferSize(new THREE.Vector2());
      const rt = new THREE.WebGLRenderTarget(Math.max(1, sz.x), Math.max(1, sz.y), { type: THREE.HalfFloatType, samples: opts.phone ? 2 : 4 });
      const comp = new EffectComposer(r, rt);
      comp.addPass(new RenderPass(sc, this.cam));
      this.bloom = day
        ? new UnrealBloomPass(new THREE.Vector2(256, 256), 0.12, 0.2, 0.985)
        : new UnrealBloomPass(new THREE.Vector2(256, 256), opts.phone ? 0.24 : 0.32, 0.16, 0.94);
      comp.addPass(this.bloom);
      comp.addPass(new OutputPass());
      this.comp = comp;
    }
  }

  private glowTex: THREE.Texture | null = null;
  private makeCar(lk: CarLook) {
    const m = buildCar(lk);
    this.scene.add(m.root);
    const glows: THREE.Sprite[] = [];
    for (const at of m.lamps) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      sp.position.copy(at);
      sp.scale.setScalar(0.9);
      m.root.add(sp);
      glows.push(sp);
    }
    return { m, glows };
  }
  /** Swap a car for another body / paint (the garage pick, or an online driver's pick). */
  setCarLook(k: number, lk: CarLook, visible = true) {
    const old = this.cars[k];
    if (!old) return;
    const { m, glows } = this.makeCar(lk);
    m.root.position.copy(old.root.position);
    m.root.rotation.copy(old.root.rotation);
    m.root.visible = visible;
    this.scene.remove(old.root);
    old.root.traverse((o) => {
      const mm = o as THREE.Mesh;
      mm.geometry?.dispose();
    });
    this.cars[k] = m;
    this.glows[k] = glows;
  }

  /** Recolour a car and show / hide it (online tables use the first n cars, one per seat). */
  setCar(k: number, paint: number, visible: boolean) {
    const m = this.cars[k];
    if (!m) return;
    m.paint.color.setHex(paint);
    m.root.visible = visible;
  }

  /** Draw at a different resolution (dynamic resolution: the game lowers it when frames run slow). */
  setRatio(k: number) {
    const r = Math.max(this.minRatio, Math.min(this.maxRatio, Math.min(window.devicePixelRatio || 1, k)));
    if (Math.abs(r - this.ratio) < 0.04) return;
    this.ratio = r;
    this.renderer.setPixelRatio(r);
    this.comp?.setPixelRatio(r);
    const c = this.renderer.domElement;
    this.resize(c.clientWidth, c.clientHeight);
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
      // brake lamps: dim tail lights normally, bright when braking or sliding (drivers trail the brake into a
      // drift), with a soft glow around them
      const lit = c.braking || c.drifting ? 1 : 0;
      const want = 0.6 + lit * 2.6 + (c.boosting ? 0.6 : 0);
      m.brake.emissiveIntensity += (want - m.brake.emissiveIntensity) * Math.min(1, dt * 16);
      const gl = this.glows[c.id];
      if (gl) for (const sp of gl) sp.material.opacity = Math.max(0, (m.brake.emissiveIntensity - 0.6) / 2.6) * (this.day ? 0.55 : 0.8);
      // on a long combo the rubber the rear tyres lay down catches fire: flames dropped along the skid marks
      // that burn where they fell for a moment, so a long drift leaves a burning trail
      if (c.fire) {
        const fx = Math.sin(c.h);
        const fz = Math.cos(c.h);
        const gap = this.opts.q === 0 ? 1.3 : this.opts.q === 1 ? 0.8 : 0.5;
        for (const side of [-1, 1]) {
          const wx = c.x - fx * 1.36 + fz * side * 0.82;
          const wz = c.z - fz * 1.36 - fx * side * 0.82;
          const key = c.id * 2 + (side > 0 ? 1 : 0);
          const last = this.flameLast.get(key);
          if (!last || Math.hypot(wx - last.x, wz - last.z) >= gap) {
            this.flame(wx, wz);
            this.flameLast.set(key, { x: wx, z: wz });
          }
        }
      } else {
        this.flameLast.delete(c.id * 2);
        this.flameLast.delete(c.id * 2 + 1);
      }
      // rubbing against another car: a few sparks where they touch
      if (c.rub > 0.08 && Math.random() < 0.6) this.scrape(c.rubX, c.rubZ, c.vx, c.vz);
      // smoke and marks from the rear tyres while sliding
      const slide = c.drifting || (Math.abs(c.slip) > 0.25 && sp > 8);
      if (slide) {
        const fx = Math.sin(c.h);
        const fz = Math.cos(c.h);
        const ang = Math.min(1, Math.abs(c.slip) / 0.6);
        for (const side of [-1, 1]) {
          const wx = c.x - fx * 1.36 + fz * side * 0.82;
          const wz = c.z - fz * 1.36 - fx * side * 0.82;
          this.addSkid(c.id * 2 + (side > 0 ? 1 : 0), wx, wz, c.fire);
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
    this.stepFire(dt);
    // embers cool: glowing orange fading to nothing over a couple of seconds
    if (this.burn.count) {
      const fade = Math.exp(-dt * 1.3);
      let any = false;
      for (let k = 0; k < this.burn.count; k++) {
        const h = this.burnHeat[k];
        if (h <= 0.01) continue;
        const v = h * fade;
        this.burnHeat[k] = v;
        this.burn.setColorAt(k, this.burnCol.setRGB(0.6 * v, 0.2 * v * v, 0.03 * v * v * v));
        any = true;
      }
      if (any && this.burn.instanceColor) this.burn.instanceColor.needsUpdate = true;
    }
    this.stepSparks(dt);
    // camera: behind the car, swinging toward where it's actually going so a drift shows the car side-on
    const c = R.cars[me];
    if (c) {
      const sp = speedOf(c);
      const vdir = sp > 3 ? Math.atan2(c.vx, c.vz) : c.h;
      const mix = Math.atan2(Math.sin(c.h) * 0.45 + Math.sin(vdir) * 0.55, Math.cos(c.h) * 0.45 + Math.cos(vdir) * 0.55);
      // a very wide, short view (a phone on its side): sit a little higher and look lower, so the car stays in frame
      const wide = this.cam.aspect > 2;
      const dist = this.opts.phone ? 8.2 : 7.4;
      const hgt = (this.opts.phone ? 3.3 : 2.9) + (wide ? 0.5 : 0);
      const want = new THREE.Vector3(c.x - Math.sin(mix) * dist, hgt, c.z - Math.cos(mix) * dist);
      const look = new THREE.Vector3(c.x + Math.sin(vdir) * 6, wide ? 0.2 : 1.1, c.z + Math.cos(vdir) * 6);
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
      this.sky?.position.copy(this.cam.position);
      this.clock += dt;
      this.petals?.update(dt, this.cam.position.x, this.cam.position.z, this.clock);
      const fov = 60 + Math.min(14, sp * 0.16) + (c.boosting ? 6 : 0);
      this.cam.fov += (fov - this.cam.fov) * Math.min(1, dt * 3);
      this.cam.updateProjectionMatrix();
      // the shadow camera follows the player, in whole shadow-map texels across the light: a box sliding by
      // fractions of a texel makes every shadow edge crawl as the car moves
      const off = this.day ? this.sunOff : [-25, 60, -18];
      const sh = this.sun.shadow;
      const tx = (sh.camera.right - sh.camera.left) / sh.mapSize.x;
      const L = Math.hypot(off[0], off[1], off[2]);
      const dx = off[0] / L, dy = off[1] / L, dz = off[2] / L;
      // the light's own right (horizontal) and up axes
      const rl = Math.hypot(dz, dx) || 1;
      const rx = dz / rl, rz = -dx / rl;
      const ux = dy * rz, uy = dz * rx - dx * rz, uz = -dy * rx;
      const a = Math.round((c.x * rx + c.z * rz) / tx) * tx;
      const b = Math.round((c.x * ux + c.z * uz) / tx) * tx;
      // back to the ground plane (y = 0) along the light
      const px = a * rx + b * ux, py = b * uy, pz = a * rz + b * uz;
      const kd = -py / dy;
      const gx = px + dx * kd, gz = pz + dz * kd;
      this.sun.target.position.set(gx, 0, gz);
      this.sun.position.set(gx + off[0], off[1], gz + off[2]);
    }
  }

  /** Continuous rubber marks: each slide frame lays a strip from the tyre's last spot to where it is now. */
  private addSkid(key: number, x: number, z: number, burn = false) {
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
    // burning rubber: a glowing ember streak over the fresh mark, fading as it cools
    if (burn) {
      const bm = this.burn.instanceMatrix.count;
      const k = this.burnN % bm;
      this.burn.setMatrixAt(k, m4);
      this.burnHeat[k] = 1;
      this.burn.setColorAt(k, this.burnCol.setRGB(0.6, 0.17, 0.02));
      this.burnN++;
      this.burn.count = Math.min(bm, this.burnN);
      this.burn.instanceMatrix.needsUpdate = true;
      if (this.burn.instanceColor) this.burn.instanceColor.needsUpdate = true;
    }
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

  private flame(x: number, z: number) {
    const f = this.fire[this.fireAt++ % this.fire.length];
    f.s.visible = true;
    f.life = 0;
    f.max = 1.0 + Math.random() * 0.6;
    f.vy = 0;
    f.size = 0.4 + Math.random() * 0.55;
    f.s.position.set(x + (Math.random() - 0.5) * 0.15, 0.3, z + (Math.random() - 0.5) * 0.15);
  }

  private stepFire(dt: number) {
    for (const f of this.fire) {
      if (!f.s.visible) continue;
      f.life += dt;
      const t = f.life / f.max;
      if (t >= 1) {
        f.s.visible = false;
        continue;
      }
      // a flame licking up from the burning rubber: it flares, flickers and dies down where it fell;
      // the sprite sits on the road (its bottom at the surface) and the colour cools from yellow to red
      const flick = 0.85 + Math.sin(f.life * 31 + f.size * 50) * 0.15;
      const hgt = f.size * (t < 0.15 ? 0.6 + t * 4 : 1.2 - t * 0.9) * flick;
      f.s.scale.set(f.size * (0.55 + (f.size % 0.1) * 4), hgt * 1.7, 1);
      f.s.position.y = hgt * 0.85 + 0.02;
      f.s.material.color.setRGB(1, 0.95 - t * 0.6, 0.6 - t * 0.6);
      f.s.material.opacity = (t < 0.08 ? t / 0.08 : (1 - t) ** 0.8) * 0.8;
    }
  }

  /** Grinding sparks from two cars rubbing: low, fast, mostly backwards. */
  private scrape(x: number, z: number, vx: number, vz: number) {
    let made = 0;
    for (let i = 0; i < this.sparkLife.length && made < 3; i++) {
      if (this.sparkLife[i] > 0) continue;
      this.sparkP[i * 3] = x;
      this.sparkP[i * 3 + 1] = 0.45 + Math.random() * 0.2;
      this.sparkP[i * 3 + 2] = z;
      this.sparkV[i * 3] = vx * 0.6 + (Math.random() - 0.5) * 5;
      this.sparkV[i * 3 + 1] = 0.5 + Math.random() * 2.5;
      this.sparkV[i * 3 + 2] = vz * 0.6 + (Math.random() - 0.5) * 5;
      this.sparkMax[i] = this.sparkLife[i] = 0.15 + Math.random() * 0.25;
      made++;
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

  private dead = false;
  dispose() {
    this.dead = true;
    releaseGL(this.renderer);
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
