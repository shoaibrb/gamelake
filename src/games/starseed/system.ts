/**
 * Starseed's 3D star system (three.js, loaded with import() after the start card is up). Earth is NASA's Blue Marble
 * and Black Marble (public domain); every other map was built in Blender for GameLake (see public/starseed/SOURCE.txt),
 * lit by the game's own star with one small shader. The star is its map tinted by its stage with two additive glows; no post-processing (one pass, a few dozen draw calls).
 * Planets go round at whole-number turns per alignment period, so worlds in tune really do line up every 90 s.
 * Nothing here imports another game or site code.
 */
import * as THREE from "three";
import { quietShaders, releaseGL } from "../shared/gl";
import type { Tier } from "../shared/gpuTier";
import { ALIGN_S, COMET_LIFE, R_MAX, WORLDS, hash, type WorldId } from "./engine";

export const ART_DESKTOP = ["sun", "rocky", "ocean", "night", "clouds", "ice", "gas", "ring", "giant", "deep", "moon", "sky"].map((n) => `/starseed/${n}.webp`);
export const ART_PHONE = ART_DESKTOP.map((p) => p.replace("/starseed/", "/starseed/m/"));

export type Host = {
  tier: Tier;
  phone: boolean;
  /** a tap that isn't on a planet or a comet: the star pulls in stardust */
  onTap: (x: number, y: number) => void;
  onComet: (x: number, y: number) => void;
  /** a world dragged in or out: `r` while dragging, `done` on release */
  onDrag: (id: WorldId, r: number, done: boolean) => void;
  onPick: (id: WorldId) => void;
  onSlow?: (t: Tier) => void;
};
export type Look = {
  stage: number;
  lv: Record<WorldId, number>;
  r: Record<WorldId, number>;
  moon: WorldId[];
  /** worlds in a tuned pair (gold orbits, they join the beam) */
  tuned: WorldId[];
  /** worlds whose every neighbour is in tune with them: full gold orbits (an orbit with an out-of-tune neighbour is pale) */
  full?: WorldId[];
  systems: number;
};
export type System = {
  setLook: (l: Look, jump?: boolean) => void;
  /** seconds into this system, the comet's start (−1 none), the flare's time left */
  setClock: (st: number, comet: number, align: number, flare: number) => void;
  /** a pulse on the star and stardust flying in from where the player tapped */
  pulse: (x: number, y: number, big?: boolean) => void;
  /** the beam through the aligned worlds */
  beam: (perfect: boolean) => void;
  /** where a dragged world would go (gold ghost orbit), or null */
  ghost: (id: WorldId | null, r?: number, tunedNow?: boolean) => void;
  /** Teach me's orbit: a dashed ring at the radius to drag a world to */
  hint: (id: WorldId | null, r?: number) => void;
  /** the star explodes (the page swaps the look after) */
  nova: () => void;
  /** a world just levelled up: its orbit lights up and the world swells for a moment */
  lightUp: (id: WorldId) => void;
  zoom: (f: number) => void;
  /** free room at the top and bottom of the view (px), so the system centres between the HUD's bars */
  insets: (top: number, bottom: number, right?: number) => void;
  /** screen position of the star, a planet or the comet (null when not on screen) */
  screenOf: (what: WorldId | "star" | "comet") => { x: number; y: number; r: number } | null;
  dispose: () => void;
};

// ---------------------------------------------------------------- looks
const STAR_TINT = [new THREE.Color(1, 0.36, 0.12), new THREE.Color(1, 0.72, 0.34), new THREE.Color(1, 0.95, 0.86), new THREE.Color(0.5, 0.68, 1)];
const STAR_R = [0.9, 1.15, 1.4, 1.75];
const SIZE: Record<WorldId, number> = { rocky: 0.3, ocean: 0.36, ice: 0.28, gas: 0.66, giant: 0.86, deep: 0.48 };
const ATMO: Partial<Record<WorldId, [number, number, number]>> = { ocean: [0.35, 0.6, 1], ice: [0.55, 0.8, 1], deep: [0.4, 0.6, 1], giant: [0.9, 0.75, 0.55] };
const TINT: Partial<Record<WorldId, [number, number, number]>> = { ice: [0.82, 0.92, 1.05] };
const SPIN: Record<WorldId, number> = { rocky: 0.12, ocean: 0.1, ice: 0.08, gas: 0.22, giant: 0.25, deep: 0.16 };
// camera above the plane (radians); upright phones look down more steeply, so the system fills more of the tall screen
const PITCH_WIDE = 0.5, PITCH_TALL = 0.82;

function glowTex(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.18, "rgba(255,255,255,0.55)");
  gr.addColorStop(0.45, "rgba(255,255,255,0.14)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function nebulaTex(seed: number): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  let k = seed || 7;
  const r = () => (k = (k * 16807) % 2147483647) / 2147483647;
  g.globalCompositeOperation = "lighter";
  const cols = ["120,70,170", "70,110,200", "200,90,110", "90,160,200"];
  for (let i = 0; i < 70; i++) {
    const x = 256 + (r() - 0.5) * 380, y = 256 + (r() - 0.5) * 300, rad = 40 + r() * 120;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(${cols[i % 4]},0.09)`);
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 512);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const PLANET_VS = `
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.); vP = mv.xyz; gl_Position = projectionMatrix * mv; }`;
const PLANET_FS = `
uniform sampler2D map; uniform sampler2D nightMap; uniform float uNight; uniform vec3 uTint; uniform vec3 uAtmo; uniform vec3 uStar; uniform vec3 uStarCol; uniform float uAlpha; uniform float uCloud;
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){
  vec3 N = normalize(vN), L = normalize(uStar - vP), V = normalize(-vP);
  float d = dot(N, L);
  vec4 tx = texture2D(map, vUv);
  vec3 base = uCloud > .5 ? vec3(1.) : tx.rgb * uTint;
  float a = uCloud > .5 ? tx.r * uAlpha : 1.;
  vec3 col = base * (0.035 + uStarCol * max(d, 0.) * 1.15);
  if (uNight > .5) col += texture2D(nightMap, vUv).rgb * vec3(1., .78, .5) * 1.3 * smoothstep(.12, -.2, d);
  float f = pow(1. - max(dot(N, V), 0.), 2.6);
  col += uAtmo * f * clamp(d + .45, 0., 1.) * 1.1;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`;

export async function mountSystem(root: HTMLElement, host: Host, onProgress?: (p: number) => void): Promise<System> {
  const tier = host.tier;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  root.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: tier > 0, powerPreference: "high-performance" });
  quietShaders(renderer);
  let ratio = Math.min(window.devicePixelRatio || 1, tier === 2 ? 2 : 1.5);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x020309);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 900);

  const dir = host.phone ? "/starseed/m/" : "/starseed/";
  const loader = new THREE.TextureLoader();
  let got = 0;
  const load = (n: string, srgb = true) =>
    loader.loadAsync(`${dir}${n}.webp`).then((t) => {
      onProgress?.(++got / 12);
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = tier === 2 ? 4 : 1;
      return t;
    });
  const [tSun, tRocky, tOcean, tNight, tClouds, tIce, tGas, tRing, tGiant, tDeep, tMoon, tSky] = await Promise.all(
    ["sun", "rocky", "ocean", "night", "clouds", "ice", "gas", "ring", "giant", "deep", "moon", "sky"].map((n) => load(n, n !== "clouds")),
  );
  const MAP: Record<WorldId, THREE.Texture> = { rocky: tRocky, ocean: tOcean, ice: tIce, gas: tGas, giant: tGiant, deep: tDeep };
  const glow = glowTex();

  // ---- the sky: the Milky Way on a sphere that follows the camera, extra sharp stars on top
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: tSky, side: THREE.BackSide, depthWrite: false, color: 0xb8c0d8 }));
  sky.rotation.set(0.6, 0, 0.35);
  sky.renderOrder = -2;
  scene.add(sky);
  {
    const n = tier === 0 ? 500 : 1400, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = hash(91, i) * 2 - 1, th = hash(92, i) * Math.PI * 2, rr = Math.sqrt(1 - u * u);
      pos.set([rr * Math.cos(th) * 380, u * 380, rr * Math.sin(th) * 380], i * 3);
      const k = 0.5 + hash(93, i) * 0.5, warm = hash(94, i);
      col.set([k * (warm > 0.7 ? 1 : 0.85), k * 0.9, k * (warm < 0.3 ? 1 : 0.85)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const stars = new THREE.Points(g, new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, vertexColors: true, depthWrite: false, transparent: true, opacity: 0.9 }));
    stars.renderOrder = -1;
    sky.add(stars);
  }
  // a nebula behind the system from the second star on (born from the last one's nebula)
  const nebula = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: nebulaTex(3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
  nebula.renderOrder = -1;
  scene.add(nebula);

  // ---- the star
  const starU = { map: { value: tSun }, uTint: { value: STAR_TINT[0].clone() }, uT: { value: 0 }, uHeat: { value: 1 } };
  const star = new THREE.Mesh(
    new THREE.SphereGeometry(1, 64, 32),
    new THREE.ShaderMaterial({
      uniforms: starU,
      vertexShader: "varying vec2 vUv; varying vec3 vN; varying vec3 vP; void main(){ vUv = uv; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vP = mv.xyz; gl_Position = projectionMatrix*mv; }",
      fragmentShader: `uniform sampler2D map; uniform vec3 uTint; uniform float uT; uniform float uHeat; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
        void main(){ float l = dot(texture2D(map, vUv + vec2(uT*.004, 0.)).rgb, vec3(.3,.55,.15)); l = mix(.55, 1.3, smoothstep(.2,.85,l));
        float rim = pow(1. - max(dot(normalize(vN), normalize(-vP)), 0.), 1.6);
        vec3 c = uTint * l * uHeat + uTint * rim * .5 + vec3(rim*.15);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        }`,
    }),
  );
  scene.add(star);
  const spriteMat = (op: number) => new THREE.SpriteMaterial({ map: glow, color: 0xffffff, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
  const corona = new THREE.Sprite(spriteMat(0.95));
  const halo = new THREE.Sprite(spriteMat(0.28));
  scene.add(corona, halo);
  const light = new THREE.Vector3();
  const starCol = new THREE.Color();

  // ---- planets, their rings, moons and orbits
  type P = { id: WorldId; g: THREE.Group; body: THREE.Mesh; mat: THREE.ShaderMaterial; clouds?: THREE.Mesh; moon: THREE.Mesh; orbit: THREE.LineLoop; ang: number; r: number; on: boolean; lit: number; baseOp: number; baseCol: THREE.Color };
  const sphere = new THREE.SphereGeometry(1, tier === 0 ? 32 : 56, tier === 0 ? 20 : 36);
  const planetMat = (map: THREE.Texture, id: WorldId | "moon", cloud = false) =>
    new THREE.ShaderMaterial({
      uniforms: {
        map: { value: map }, nightMap: { value: tNight }, uNight: { value: id === "ocean" && !cloud ? 1 : 0 },
        uTint: { value: new THREE.Vector3(...((id !== "moon" && TINT[id]) || [1, 1, 1])) },
        uAtmo: { value: new THREE.Vector3(...((id !== "moon" && !cloud && ATMO[id]) || [0, 0, 0])) },
        uStar: { value: light }, uStarCol: { value: starCol }, uAlpha: { value: 0.85 }, uCloud: { value: cloud ? 1 : 0 },
      },
      vertexShader: PLANET_VS,
      fragmentShader: PLANET_FS,
      transparent: cloud,
      depthWrite: !cloud,
    });
  const moonMat = planetMat(tMoon, "moon");
  const orbitGeo = (() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 160; i++) pts.push(new THREE.Vector3(Math.cos((i / 160) * Math.PI * 2), 0, Math.sin((i / 160) * Math.PI * 2)));
    return new THREE.BufferGeometry().setFromPoints(pts);
  })();
  const planets = new Map<WorldId, P>();
  const LIT = new THREE.Color(0xfff1c8);
  for (const w of WORLDS) {
    const g = new THREE.Group();
    const mat = planetMat(MAP[w.id], w.id);
    const body = new THREE.Mesh(sphere, mat);
    body.scale.setScalar(SIZE[w.id]);
    body.rotation.z = 0.25 + hash(3, w.r0 * 10) * 0.3;
    g.add(body);
    let clouds: THREE.Mesh | undefined;
    if (w.id === "ocean" && tier > 0) {
      clouds = new THREE.Mesh(sphere, planetMat(tClouds, "ocean", true));
      clouds.scale.setScalar(SIZE.ocean * 1.015);
      g.add(clouds);
    }
    if (w.id === "gas") {
      const rg = new THREE.RingGeometry(1.25, 2.3, 96, 1);
      const pos = rg.attributes.position, uv = rg.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const rr = Math.hypot(pos.getX(i), pos.getY(i));
        uv.setXY(i, (rr - 1.25) / 1.05, 0.5);
      }
      tRing.colorSpace = THREE.SRGBColorSpace;
      const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: tRing, transparent: true, side: THREE.DoubleSide, depthWrite: false, color: 0xd8cbb0 }));
      ring.scale.setScalar(SIZE.gas);
      ring.rotation.set(-Math.PI / 2 + 0.35, 0.15, 0);
      g.add(ring);
    }
    const moon = new THREE.Mesh(sphere, moonMat);
    moon.scale.setScalar(SIZE[w.id] * 0.27 + 0.05);
    moon.visible = false;
    g.add(moon);
    const orbit = new THREE.LineLoop(orbitGeo, new THREE.LineBasicMaterial({ color: 0x9fb4e0, transparent: true, opacity: 0.22, depthWrite: false }));
    g.visible = orbit.visible = false;
    scene.add(g, orbit);
    planets.set(w.id, { id: w.id, g, body, mat, clouds, moon, orbit, ang: hash(5, w.r0 * 7) * Math.PI * 2, r: w.r0, on: false, lit: 0, baseOp: 0.22, baseCol: new THREE.Color(0x9fb4e0) });
  }

  // ghost orbit (dragging) and Teach me's dashed orbit
  const ghostLine = new THREE.LineLoop(orbitGeo, new THREE.LineBasicMaterial({ color: 0xffd58a, transparent: true, opacity: 0.85, depthWrite: false }));
  ghostLine.visible = false;
  const hintGeo = (() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 120; i++) {
      const a0 = (i / 120) * Math.PI * 2, a1 = ((i + 0.5) / 120) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a0), 0, Math.sin(a0)), new THREE.Vector3(Math.cos(a1), 0, Math.sin(a1)));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  })();
  const hintLine = new THREE.LineSegments(hintGeo, new THREE.LineBasicMaterial({ color: 0xffe3a6, transparent: true, opacity: 0.9, depthWrite: false }));
  hintLine.visible = false;
  scene.add(ghostLine, hintLine);

  // ---- the asteroid belt (white star on), just outside the outermost orbit anyone can reach
  const beltN = tier === 0 ? 260 : host.phone ? 500 : 900;
  const belt = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0x6d6458 }), beltN);
  {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i < beltN; i++) {
      const a = hash(41, i) * Math.PI * 2, rr = R_MAX + 0.9 + (hash(42, i) + hash(43, i) - 1) * 0.9, y = (hash(44, i) - 0.5) * 0.25;
      p.set(Math.cos(a) * rr, y, Math.sin(a) * rr);
      e.set(hash(45, i) * 6, hash(46, i) * 6, 0);
      q.setFromEuler(e);
      const s = 0.03 + Math.pow(hash(47, i), 3) * 0.11;
      sc.set(s, s * (0.6 + hash(48, i) * 0.5), s * (0.7 + hash(49, i) * 0.4));
      belt.setMatrixAt(i, m.compose(p, q, sc));
    }
  }
  belt.visible = false;
  const beltLight = new THREE.PointLight(0xffffff, 2.2, 0, 0);
  scene.add(belt, beltLight, new THREE.AmbientLight(0x404858, 0.35));

  // ---- the comet: a bright head and a tail that always points away from the star
  const comet = new THREE.Group();
  const cometHead = new THREE.Sprite(spriteMat(1));
  cometHead.material.color.set(0xd9f3ff);
  // flat on the plane, pointing +x from its root (tail and beam)
  const tailGeo = new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0).rotateX(-Math.PI / 2);
  const tailTex = (() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const g = c.getContext("2d")!;
    const gr = g.createLinearGradient(0, 0, 256, 0);
    gr.addColorStop(0, "rgba(220,245,255,0.95)");
    gr.addColorStop(1, "rgba(120,190,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(0, 30);
    g.quadraticCurveTo(128, 2, 256, 0);
    g.lineTo(256, 64);
    g.quadraticCurveTo(128, 62, 0, 34);
    g.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const tail = new THREE.Mesh(tailGeo, new THREE.MeshBasicMaterial({ map: tailTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  comet.add(tail, cometHead);
  comet.visible = false;
  scene.add(comet);

  // ---- the beam (alignment) and the flash (taps, supernova)
  // worlds in tune meet at −90° (straight away from the camera's start), so the beam runs from the star along −z
  const beamMesh = new THREE.Mesh(tailGeo, new THREE.MeshBasicMaterial({ map: tailTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, side: THREE.DoubleSide }));
  beamMesh.rotation.y = Math.PI / 2;
  scene.add(beamMesh);
  const flash = new THREE.Sprite(spriteMat(0));
  scene.add(flash);
  const shock = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 128), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  shock.rotation.x = -Math.PI / 2;
  scene.add(shock);
  // stardust flying into the star after a tap
  const DUST = 48;
  const dustPos = new Float32Array(DUST * 3), dustV: { x: number; y: number; z: number; life: number }[] = [];
  for (let i = 0; i < DUST; i++) dustV.push({ x: 0, y: 0, z: 0, life: 0 });
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ map: glow, size: 0.35, color: 0xffe0a8, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  dust.frustumCulled = false;
  scene.add(dust);
  let dustI = 0;

  // ---- state from the page
  let look: Look | null = null;
  let stage = 0, starR = STAR_R[0], starRTo = STAR_R[0];
  const tint = STAR_TINT[0].clone(), tintTo = STAR_TINT[0].clone();
  let clockSt = 0, clockAt = performance.now(), cometAt = -1, alignLeft = 0;
  let fit = 6, fitTo = 6, zoomK = 1, zoomTo = 1, insetT = 0, insetB = 0, insetR = 0;
  let pulseK = 0, beamK = 0, beamWhite = false, novaK = 0;
  let drag: { id: WorldId; ptr: number } | null = null;

  function setLook(l: Look, jump?: boolean) {
    look = l;
    stage = Math.min(3, l.stage);
    starRTo = STAR_R[stage];
    tintTo.copy(STAR_TINT[stage]);
    let outer = 4.5;
    for (const w of WORLDS) {
      const p = planets.get(w.id)!;
      const on = l.lv[w.id] > 0;
      p.on = on;
      p.g.visible = p.orbit.visible = on;
      p.moon.visible = on && l.moon.includes(w.id);
      if (on) outer = Math.max(outer, l.r[w.id] + SIZE[w.id] * 2.6 * 1.6);
      const some = l.tuned.includes(w.id), all = some && (l.full ?? l.tuned).includes(w.id);
      const om = p.orbit.material as THREE.LineBasicMaterial;
      p.baseCol.set(all ? 0xffd58a : some ? 0xd9c8a8 : 0x9fb4e0);
      p.baseOp = all ? 0.55 : some ? 0.32 : 0.22;
      om.color.copy(p.baseCol);
      om.opacity = p.baseOp;
    }
    belt.visible = l.stage >= 2;
    // the belt may run off the edges: the worlds are what must fit
    fitTo = outer;
    (nebula.material as THREE.MeshBasicMaterial).opacity = l.systems > 0 ? 0.85 : 0;
    if (jump) {
      starR = starRTo;
      tint.copy(tintTo);
      fit = fitTo;
      for (const w of WORLDS) planets.get(w.id)!.r = l.r[w.id];
    }
  }

  // planets grow with the view so they stay readable as the system spreads out
  const planetK = () => Math.min(1.6, Math.max(0.9, fit / 9)) * (w / h < 0.8 ? 1.3 : 1);

  // ---- the frame
  let w = 1, h = 1;
  const v = new THREE.Vector3();
  let lastT = performance.now();
  function frame() {
    const nowMs = performance.now();
    const dt = Math.min(0.1, (nowMs - lastT) / 1000);
    lastT = nowMs;
    const st = clockSt + (nowMs - clockAt) / 1000;
    const ease = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, dt * k);
    starR = ease(starR, starRTo, 1.5);
    tint.lerp(tintTo, Math.min(1, dt * 1.5));
    fit = ease(fit, fitTo, 1.2);
    zoomK = ease(zoomK, zoomTo, 6);
    pulseK = Math.max(0, pulseK - dt * 3.2);
    beamK = Math.max(0, beamK - dt * 0.7);
    novaK = Math.max(0, novaK - dt * 0.45);

    // camera: fit the outermost orbit, the system centred between the HUD's bars
    const R = fit * zoomK;
    const PITCH = w / h < 0.8 ? PITCH_TALL : PITCH_WIDE;
    const room = Math.max(0.3, (h - insetT - insetB) / h);
    const vf = (camera.fov * Math.PI) / 180;
    const wr = Math.max(0.35, (w - insetR) / w);
    const needW = (R * 1.04) / Math.tan(vf / 2) / Math.max(0.3, (w * wr) / h);
    const needH = (R * Math.sin(PITCH) * 1.25 + 1.5) / Math.tan(vf / 2) / room;
    const dist = Math.max(needW, needH) * 1.04 + R * Math.cos(PITCH) * 0.35;
    const yaw = st * 0.004;
    camera.position.set(Math.sin(yaw) * Math.cos(PITCH) * dist, Math.sin(PITCH) * dist, Math.cos(yaw) * Math.cos(PITCH) * dist);
    camera.lookAt(0, 0, 0);
    camera.far = dist + 500;
    camera.updateProjectionMatrix();
    if (insetT || insetB || insetR) camera.setViewOffset(w, h, insetR / 2, (insetB - insetT) / 2, w, h);
    else camera.clearViewOffset();
    sky.position.copy(camera.position);
    nebula.position.set(-camera.position.x * 0.6, -camera.position.y * 0.6, -camera.position.z * 0.6);
    nebula.quaternion.copy(camera.quaternion);
    nebula.scale.setScalar(dist * 1.9);

    // star
    const s = starR * (1 + pulseK * 0.05) * (1 + novaK * 4);
    star.scale.setScalar(s);
    starU.uTint.value.copy(tint);
    starU.uT.value = st;
    starU.uHeat.value = 1 + novaK * 3;
    star.rotation.y = st * 0.03;
    corona.scale.setScalar(s * (6.5 + pulseK * 0.8));
    halo.scale.setScalar(s * 18);
    corona.material.color.copy(tint);
    halo.material.color.copy(tint);
    starCol.copy(tint).lerp(new THREE.Color(1, 1, 1), 0.45);
    beltLight.color.copy(starCol);
    light.set(0, 0, 0).applyMatrix4(camera.matrixWorldInverse);

    // planets: whole-number turns each alignment period for worlds in tune (they line up at every multiple of ALIGN_S)
    if (look) {
      const own = WORLDS.filter((x) => look!.lv[x.id] > 0).map((x) => x.id);
      const inner = Math.min(...own.map((id) => planets.get(id)!.r), 3);
      for (const id of own) {
        const p = planets.get(id)!;
        if (!drag || drag.id !== id) p.r = ease(p.r, look.r[id], 4);
        const n = Math.max(1, Math.round(5 * Math.pow(p.r / inner, -1.5)));
        const turns = look.tuned.includes(id) ? n : n + 0.37;
        const target = -Math.PI / 2 + (Math.PI * 2 * turns * st) / ALIGN_S + (look.tuned.includes(id) ? 0 : hash(9, n) * 6.28);
        let d = target - p.ang;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        p.ang += Math.abs(d) > 0.8 ? d * Math.min(1, dt * 3) : d;
        p.g.position.set(Math.cos(p.ang) * p.r, 0, Math.sin(p.ang) * p.r);
        p.body.rotation.y += dt * SPIN[id];
        if (p.clouds) p.clouds.rotation.y += dt * SPIN[id] * 1.25;
        const ma = st * 0.9 + n;
        p.moon.position.set(Math.cos(ma) * SIZE[id] * 2, Math.sin(ma) * SIZE[id] * 0.3, Math.sin(ma) * SIZE[id] * 2);
        p.orbit.scale.setScalar(p.r);
        if (p.lit > 0) {
          p.lit = Math.max(0, p.lit - dt * 1.1);
          const om = p.orbit.material as THREE.LineBasicMaterial;
          om.opacity = p.baseOp + (1 - p.baseOp) * p.lit;
          om.color.copy(p.baseCol).lerp(LIT, p.lit);
        }
        p.g.scale.setScalar(planetK() * (1 + 0.3 * p.lit * p.lit));
      }
    }
    belt.rotation.y = st * 0.01;

    // comet: crosses the view along a chord over COMET_LIFE seconds
    comet.visible = cometAt >= 0;
    if (comet.visible) {
      const k = Math.min(1, (st - cometAt) / COMET_LIFE);
      const a = hash(71, Math.floor(cometAt)) * Math.PI * 2, R2 = Math.max(6, fit * 0.95);
      const p0 = new THREE.Vector3(Math.cos(a) * R2 * 1.25, 0.6, Math.sin(a) * R2 * 1.25);
      const p1 = new THREE.Vector3(Math.cos(a + 2.1) * R2 * 1.25, 0.6, Math.sin(a + 2.1) * R2 * 1.25);
      comet.position.lerpVectors(p0, p1, 0.08 + k * 0.84);
      const away = comet.position.clone().setY(0).normalize();
      tail.rotation.set(0, Math.atan2(-away.z, away.x), 0);
      const L = 1.6 + 2.4 * (1 - Math.min(1, comet.position.length() / (R2 * 1.25)));
      tail.scale.set(L * (R2 / 8), 1, 0.42 * (R2 / 8));
      cometHead.scale.setScalar(0.9 * (R2 / 8));
      (tail.material as THREE.MeshBasicMaterial).opacity = Math.min(1, k * 8, (1 - k) * 8);
    }

    // beam through the aligned worlds; it also glows faintly while an alignment is a second away
    if (look && look.tuned.length) {
      const tAlign = Math.round(st / ALIGN_S) * ALIGN_S;
      const near = alignLeft <= 0 ? Math.max(0, 1 - Math.abs(st - tAlign) / 1.2) : 0;
      const op = Math.max(beamK, near * 0.25);
      const bm = beamMesh.material as THREE.MeshBasicMaterial;
      bm.opacity = op;
      bm.color.set(beamWhite ? 0xffffff : 0xffe2a8);
      beamMesh.visible = op > 0.01;
      beamMesh.position.set(0, 0.02, 0);
      beamMesh.scale.set(fit * 1.3, 1, 0.25 + beamK * 0.5);
    } else beamMesh.visible = false;

    flash.visible = novaK > 0.01;
    flash.scale.setScalar(starR * (6 + (1 - novaK) * 40));
    flash.material.opacity = novaK;
    shock.visible = novaK > 0.01;
    shock.scale.setScalar(starR * (2 + (1 - novaK) * 22));
    (shock.material as THREE.MeshBasicMaterial).opacity = novaK * 0.8;

    // stardust
    for (let i = 0; i < DUST; i++) {
      const d = dustV[i];
      if (d.life > 0) {
        d.life -= dt;
        const k = Math.max(0, d.life) / 0.7;
        dustPos.set([d.x * k, d.y * k, d.z * k], i * 3);
      } else dustPos.set([0, -999, 0], i * 3);
    }
    dustGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }

  // frame-time watch: only ever lowers the resolution
  let raf = 0, last = 0, slowSince = 0;
  const loop = (ms: number) => {
    raf = requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = last ? ms - last : 16;
    last = ms;
    if (dt > 40 && dt < 400) {
      if (!slowSince) slowSince = ms;
      else if (ms - slowSince > 3000 && ratio > 0.8) {
        ratio = Math.max(0.8, ratio - 0.25);
        renderer.setPixelRatio(ratio);
        slowSince = 0;
        host.onSlow?.(tier > 0 ? ((tier - 1) as Tier) : 0);
      }
    } else slowSince = 0;
    frame();
  };
  function resize() {
    w = root.clientWidth || 1;
    h = root.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(root);

  // ---- screen helpers and input
  function screenOf(what: WorldId | "star" | "comet") {
    let p: THREE.Vector3, rad: number;
    if (what === "star") {
      p = new THREE.Vector3();
      rad = starR;
    } else if (what === "comet") {
      if (!comet.visible) return null;
      p = comet.position.clone();
      rad = cometHead.scale.x * 0.5;
    } else {
      const pl = planets.get(what)!;
      if (!pl.on) return null;
      p = pl.g.position.clone();
      rad = SIZE[what] * pl.g.scale.x;
    }
    const e = p.clone().add(new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(rad));
    v.copy(p).project(camera);
    e.project(camera);
    if (v.z > 1) return null;
    const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
    return { x, y, r: Math.abs(e.x - v.x) * 0.5 * w };
  }
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ray = new THREE.Raycaster();
  const hit = new THREE.Vector3();
  const radiusAt = (cx: number, cy: number) => {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((cx - b.left) / b.width) * 2 - 1, -((cy - b.top) / b.height) * 2 + 1), camera);
    return ray.ray.intersectPlane(plane, hit) ? Math.hypot(hit.x, hit.z) : null;
  };
  const ptrs = new Map<number, { x: number; y: number; sx: number; sy: number; t: number }>();
  let pinch0 = 0, zoom0 = 1;
  const clampZoom = (z: number) => Math.min(1.6, Math.max(0.35, z));
  const onDown = (e: PointerEvent) => {
    canvas.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
    if (ptrs.size === 2) {
      drag = null;
      const [a, b] = [...ptrs.values()];
      pinch0 = Math.hypot(a.x - b.x, a.y - b.y);
      zoom0 = zoomTo;
      return;
    }
    // a press on a planet starts dragging its orbit
    const b = canvas.getBoundingClientRect();
    let best: WorldId | null = null, bd = Infinity;
    for (const [id, p] of planets) {
      if (!p.on) continue;
      const s2 = screenOf(id);
      if (!s2) continue;
      const d = Math.hypot(s2.x + b.left - e.clientX, s2.y + b.top - e.clientY);
      if (d < Math.max(s2.r + 16, host.phone ? 30 : 22) && d < bd) {
        bd = d;
        best = id;
      }
    }
    if (best) drag = { id: best, ptr: e.pointerId };
  };
  const onMove = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    if (!p) return;
    p.x = e.clientX;
    p.y = e.clientY;
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch0 > 0) zoomTo = clampZoom(zoom0 * (pinch0 / d));
      return;
    }
    if (drag && drag.ptr === e.pointerId && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 6) {
      const r = radiusAt(e.clientX, e.clientY);
      if (r !== null) {
        planets.get(drag.id)!.r = r;
        host.onDrag(drag.id, r, false);
      }
    }
  };
  const onUp = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch0 = 0;
    if (!p) return;
    const moved = Math.hypot(e.clientX - p.sx, e.clientY - p.sy);
    if (drag && drag.ptr === e.pointerId) {
      const id = drag.id;
      drag = null;
      if (moved > 6) {
        const r = radiusAt(e.clientX, e.clientY);
        host.onDrag(id, r ?? planets.get(id)!.r, true);
        return;
      }
      if (performance.now() - p.t < 600) {
        host.onPick(id);
        return;
      }
    }
    if (ptrs.size || moved > 12 || performance.now() - p.t > 600) return;
    const c = screenOf("comet"), b = canvas.getBoundingClientRect();
    if (c && Math.hypot(c.x + b.left - e.clientX, c.y + b.top - e.clientY) < Math.max(56, c.r * 3)) host.onComet(e.clientX, e.clientY);
    else host.onTap(e.clientX, e.clientY);
  };
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    zoomTo = clampZoom(zoomTo * Math.exp(e.deltaY * 0.0012));
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", (e) => {
    ptrs.delete(e.pointerId);
    pinch0 = 0;
    if (drag?.ptr === e.pointerId) {
      host.onDrag(drag.id, look?.r[drag.id] ?? 0, true);
      drag = null;
    }
  });
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  frame();
  await renderer.compileAsync(scene, camera).catch(() => undefined);
  raf = requestAnimationFrame(loop);

  return {
    setLook,
    setClock(st, c, align) {
      clockSt = st;
      clockAt = performance.now();
      cometAt = c;
      alignLeft = align;
    },
    pulse(x, y, big) {
      pulseK = big ? 1 : Math.max(pulseK, 0.6);
      const b = canvas.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, -((y - b.top) / b.height) * 2 + 1), camera);
      const from = ray.ray.intersectPlane(plane, hit) ? hit.clone() : new THREE.Vector3(fit * 0.6, 0, 0);
      if (from.length() < starR * 1.4) from.setLength(starR * 2.6 + Math.random() * starR);
      for (let i = 0; i < (big ? 10 : 5); i++) {
        const d = dustV[dustI++ % DUST];
        d.x = from.x + (Math.random() - 0.5) * 0.8;
        d.y = (Math.random() - 0.5) * 0.4;
        d.z = from.z + (Math.random() - 0.5) * 0.8;
        d.life = 0.7;
      }
    },
    beam(perfect) {
      beamK = 1;
      beamWhite = perfect;
      pulseK = 1;
    },
    ghost(id, r, tunedNow) {
      ghostLine.visible = !!id && r !== undefined;
      if (id && r !== undefined) {
        ghostLine.scale.setScalar(r);
        (ghostLine.material as THREE.LineBasicMaterial).color.set(tunedNow ? 0xffd58a : 0xcfe0ff);
        (ghostLine.material as THREE.LineBasicMaterial).opacity = tunedNow ? 0.95 : 0.5;
      }
    },
    hint(id, r) {
      hintLine.visible = !!id && r !== undefined;
      if (r !== undefined) hintLine.scale.setScalar(r);
    },
    nova() {
      novaK = 1;
    },
    lightUp(id) {
      const p = planets.get(id);
      if (p) p.lit = 1;
    },
    zoom(f) {
      zoomTo = clampZoom(zoomTo * f);
    },
    insets(t, b, r = 0) {
      insetT = t;
      insetB = b;
      insetR = r;
    },
    screenOf,
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mt = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mt)) mt.forEach((x) => x.dispose());
        else mt?.dispose();
      });
      [tSun, tRocky, tOcean, tNight, tClouds, tIce, tGas, tRing, tGiant, tDeep, tMoon, tSky, glow, tailTex].forEach((t) => t.dispose());
      releaseGL(renderer);
      canvas.remove();
    },
  };
}
