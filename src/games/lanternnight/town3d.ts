/**
 * Lantern Night's 3D canal town (three.js, loaded with import() after the start card is up). Built in code from the town's
 * plan (towns.ts): quays and embankments in Poly Haven scans (CC0, see public/lanternnight/SOURCE.txt), houses with lattice
 * shopfronts, shoji windows and tiled roofs (their faces drawn once on a canvas), stone bridges, piers and terraces, a dark
 * river. Lanterns are instanced paper shapes with one small shader (dull paper when dark, glowing when lit); glows, the
 * light they throw on the ground and their reflections in the water are instanced quads. No post-processing, no real lights
 * per lantern: one pass and a few dozen draw calls. Nothing here imports another game or site code.
 *
 * World axes from towns.ts (x along the water, y across, z up) map to three's (x, z, −y): the camera stands on the near bank.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { releaseGL } from "../shared/gl";
import type { Tier } from "../shared/gpuTier";
import { QUAY, spotAt, town as townOf, type Kind, type Town, type TownId } from "./towns";

export const ART = ["cobble", "stone", "roof", "plaster", "cedar", "darkwood", "hinoki", "cobble_n", "stone_n", "roof_n"];
export const ART_DESKTOP = ART.map((n) => `/lanternnight/${n}.webp`);
export const ART_PHONE = ART.map((n) => `/lanternnight/m/${n}.webp`);

export type Host = {
  tier: Tier;
  phone: boolean;
  /** the game's clock (seconds into this town), read every frame */
  clock: () => number;
  /** a tap: the lantern under it (−1 none) and where it was */
  onTap: (spot: number, x: number, y: number) => void;
  onSlow?: (t: Tier) => void;
};
export type Scene3D = {
  setTown: (id: TownId) => void;
  /** which spots the player owns (1 = owned) */
  setOwned: (owned: Uint8Array) => void;
  /** every spot's lit-until (the game's lit[]), drawn lit with no lighting-up animation */
  setLit: (lit: number[]) => void;
  /** a chain: each lantern lights `step` s after the one it caught from, and stays lit until `until` */
  fire: (order: number[], depth: number[], at: number, until: number) => void;
  /** how many sky lanterns are up (0..200) and how many windows glow (0..1) */
  setSky: (n: number, win: number) => void;
  zoom: (f: number) => void;
  /** free room at the top and bottom of the view (px), so the town sits between the HUD's bars */
  insets: (top: number, bottom: number) => void;
  /** screen position of a spot (null when off screen) */
  screenOf: (spot: number) => { x: number; y: number } | null;
  /** glide the camera so a spot is in view */
  look: (spot: number) => void;
  dispose: () => void;
};

const STEP = 0.085; // seconds between one lantern and the next in a chain
const RISE = 0.22; // a lantern takes this long to light up
const FADE = 0.9;

// paper colours per kind (linear-ish; the shader brightens them when lit)
const PAPER: Record<Kind, [number, number, number][]> = {
  paper: [[1.0, 0.22, 0.1], [1.0, 0.55, 0.16], [1.0, 0.3, 0.2], [1.0, 0.78, 0.5]],
  post: [[1.0, 0.82, 0.55]],
  bridge: [[1.0, 0.5, 0.15], [1.0, 0.25, 0.12]],
  river: [[1.0, 0.7, 0.35], [1.0, 0.45, 0.4], [1.0, 0.82, 0.6]],
  kite: [[1.0, 0.75, 0.3]],
  great: [[1.0, 0.16, 0.08]],
};

// ------------------------------------------------------------------------------------------------ small helpers
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, z, -y);
function rng(seed: number) {
  let k = seed % 2147483647 || 7;
  return () => (k = (k * 16807) % 2147483647) / 2147483647;
}
/** a box from world-space corners, its UVs in metres / `s` (so textures keep their size on every face) */
function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, s = 2): THREE.BufferGeometry {
  const w = x1 - x0, d = y1 - y0, h = z1 - z0;
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  // faces: +x, −x, +y(top), −y, +z, −z (three's axes): sizes (d,h) (d,h) (w,d) (w,d) (w,h) (w,h)
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
    const i = f * 4 + v;
    uv.setXY(i, (uv.getX(i) * dims[f][0]) / s, (uv.getY(i) * dims[f][1]) / s);
  }
  g.translate((x0 + x1) / 2, (z0 + z1) / 2, -(y0 + y1) / 2);
  return g;
}
/** a box turned about its own centre (world z axis turn `rz`, tilt about world x `rx`) */
function tbox(cx: number, cy: number, cz: number, w: number, d: number, h: number, rx = 0, rz = 0, s = 2): THREE.BufferGeometry {
  const g = box(-w / 2, w / 2, -d / 2, d / 2, -h / 2, h / 2, s);
  g.rotateX(rx);
  g.rotateY(rz);
  g.translate(cx, cz, -cy);
  return g;
}
function merge(list: THREE.BufferGeometry[]): THREE.BufferGeometry | null {
  if (!list.length) return null;
  const clean = list.map((g) => {
    const n = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(n.attributes)) if (k !== "position" && k !== "normal" && k !== "uv" && k !== "aWin") n.deleteAttribute(k);
    return n;
  });
  return mergeGeometries(clean);
}

function glowTex(): THREE.Texture {
  // a soft round glow, grey on black in the red channel
  const n = 64, data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const d = Math.min(1, Math.hypot(x + 0.5 - n / 2, y + 0.5 - n / 2) / (n / 2));
    const v = Math.max(0, Math.exp(-d * d * 5.5) - Math.exp(-5.5)) / (1 - Math.exp(-5.5));
    const i = (y * n + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = Math.round(v * 255);
    data[i + 3] = 255;
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

/**
 * The house faces, drawn once: three floor kinds side by side (a shopfront with its lattice and a cloth over the door, a
 * plastered floor with two shoji windows, a board floor with one), each in colour and as a glow mask for the windows.
 */
function facadeTex(): { map: THREE.Texture; glow: THREE.Texture } {
  const W = 1536, H = 512;
  const c = document.createElement("canvas"), e = document.createElement("canvas");
  c.width = e.width = W;
  c.height = e.height = H;
  const g = c.getContext("2d")!, m = e.getContext("2d")!;
  m.fillStyle = "#000";
  m.fillRect(0, 0, W, H);
  const wood = (x: number, y: number, w: number, h: number, col = "#3a2618") => {
    g.fillStyle = col;
    g.fillRect(x, y, w, h);
  };
  // tile 0: shopfront
  g.fillStyle = "#2b1c13";
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffcf8a";
  g.fillRect(40, 140, 432, 300);
  m.fillStyle = "#fff";
  m.fillRect(40, 140, 432, 300);
  for (let x = 40; x < 472; x += 16) wood(x, 140, 7, 300, "#24160d"); // the lattice
  wood(40, 135, 432, 14);
  wood(40, 436, 432, 18);
  wood(0, 0, 24, 512, "#1f140c");
  wood(488, 0, 24, 512, "#1f140c");
  wood(0, 0, 512, 40, "#1f140c");
  // a cloth over the door
  const noren = ["#1f3d7a", "#8a2a1e", "#e7dcc5"][0];
  g.fillStyle = noren;
  for (let i = 0; i < 4; i++) g.fillRect(250 + i * 50, 120, 46, 150);
  g.fillStyle = "rgba(255,255,255,.65)";
  g.beginPath();
  g.arc(350, 185, 22, 0, Math.PI * 2);
  g.fill();
  // tile 1: plaster with two shoji windows
  g.fillStyle = "#cdbfa6";
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 2000; i++) {
    g.fillStyle = `rgba(${60 + Math.random() * 40},${50 + Math.random() * 30},40,${Math.random() * 0.06})`;
    g.fillRect(512 + Math.random() * 512, Math.random() * 512, 3, 3);
  }
  for (const wx of [512 + 70, 512 + 290]) {
    g.fillStyle = "#ffd59a";
    g.fillRect(wx, 170, 150, 180);
    m.fillStyle = "#fff";
    m.fillRect(wx, 170, 150, 180);
    for (let x = wx; x <= wx + 150; x += 37) wood(x - 3, 170, 6, 180, "#3b2a1c");
    for (let y = 170; y <= 350; y += 45) wood(wx, y - 3, 150, 6, "#3b2a1c");
    wood(wx - 10, 160, 170, 12, "#2c1d12");
    wood(wx - 10, 348, 170, 12, "#2c1d12");
  }
  wood(512, 0, 512, 22, "#2a1c12");
  wood(512, 490, 512, 22, "#2a1c12");
  wood(512, 0, 18, 512, "#2a1c12");
  wood(1006, 0, 18, 512, "#2a1c12");
  // tile 2: boards with one wide window
  for (let x = 1024; x < 1536; x += 32) {
    g.fillStyle = x % 64 ? "#6a4630" : "#5d3d29";
    g.fillRect(x, 0, 32, 512);
    g.fillStyle = "rgba(0,0,0,.25)";
    g.fillRect(x + 30, 0, 2, 512);
  }
  g.fillStyle = "#ffcd8e";
  g.fillRect(1024 + 110, 175, 290, 170);
  m.fillStyle = "#fff";
  m.fillRect(1024 + 110, 175, 290, 170);
  for (let x = 1024 + 110; x <= 1024 + 400; x += 29) wood(x - 3, 175, 6, 170, "#2e1f14");
  wood(1024 + 100, 165, 310, 12, "#24170e");
  wood(1024 + 100, 343, 310, 12, "#24170e");
  const map = new THREE.CanvasTexture(c), glow = new THREE.CanvasTexture(e);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return { map, glow };
}

// ------------------------------------------------------------------------------------------------ shaders
const LANTERN_VS = /* glsl */ `
attribute vec3 aCol; attribute float aLit;
varying vec3 vCol; varying float vLit; varying vec3 vN; varying vec3 vLocal; varying vec3 vV;
void main(){
  vCol = aCol; vLit = aLit; vLocal = position;
  vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.);
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const LANTERN_FS = /* glsl */ `
uniform float uRibs;
varying vec3 vCol; varying float vLit; varying vec3 vN; varying vec3 vLocal; varying vec3 vV;
void main(){
  vec3 N = normalize(vN);
  float up = N.y * .5 + .5;
  // dark: dull paper under the night sky
  vec3 dark = vCol * (0.08 + 0.16 * up) + vec3(0.02, 0.025, 0.05);
  // lit: glowing from inside, brightest where you look straight through the paper
  float face = pow(max(dot(N, normalize(vV)), 0.), 0.6);
  vec3 hot = mix(vCol, vec3(1., .9, .66), .3);
  vec3 lit = mix(vCol * .75, hot * 1.3, face);
  float rib = uRibs > .5 ? smoothstep(.0, .16, abs(fract(vLocal.y * 7.) - .5) * 2.) : 1.;
  vec3 col = mix(dark, lit, vLit) * mix(.55, 1., rib);
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}`;
// glows (billboards at the lantern), ground pools (flat on the ground) and reflections (on the water, where the mirror image is)
const GLOW_VS = /* glsl */ `
attribute vec3 aPos; attribute vec3 aCol; attribute float aSize; attribute float aLit;
uniform float uMode; // 0 glow, 1 pool, 2 reflection
varying vec2 vUv; varying vec3 vCol; varying float vA; varying vec2 vXZ;
void main(){
  vUv = position.xy + .5; vCol = aCol; vA = aLit;
  vec3 p = aPos;
  if (uMode > 1.5) {
    // where the camera sees the lantern's mirror image on the water (y = 0)
    vec3 m = vec3(p.x, -p.y, p.z);
    float t = cameraPosition.y / max(cameraPosition.y - m.y, 1e-3);
    p = cameraPosition + (m - cameraPosition) * t;
    p.y = .02;
  }
  vXZ = p.xz;
  if (uMode > .5 && uMode < 1.5) {
    vec3 wp = p + vec3(position.x, 0., position.y) * aSize;
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.);
  } else {
    vec4 mv = viewMatrix * vec4(p, 1.);
    vec2 sz = uMode > 1.5 ? vec2(aSize * .55, aSize * 2.2) : vec2(aSize);
    mv.xy += position.xy * sz;
    gl_Position = projectionMatrix * mv;
  }
}`;
const GLOW_FS = /* glsl */ `
uniform sampler2D map; uniform float uMode; uniform float uTime; uniform vec4 uWater[4]; uniform float uWaterN;
varying vec2 vUv; varying vec3 vCol; varying float vA; varying vec2 vXZ;
void main(){
  float a = texture2D(map, vUv).r * vA;
  if (uMode > 1.5) {
    bool wet = false;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uWaterN) break;
      vec4 r = uWater[i];
      if (vXZ.x > r.x && vXZ.x < r.y && vXZ.y > r.z && vXZ.y < r.w) wet = true;
    }
    if (!wet) discard;
    // the reflection shivers on the ripples
    a *= .45 * (.75 + .25 * sin(vUv.y * 40. + uTime * 3.));
  } else if (uMode > .5) a *= .22;
  if (a < .003) discard;
  gl_FragColor = vec4(vCol * a, 1.);
}`;
const WATER_VS = /* glsl */ `
varying vec3 vW;
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const WATER_FS = /* glsl */ `
uniform float uTime; varying vec3 vW;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1.)), f.x), f.y); }
void main(){
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1. - max(V.y, 0.), 3.);
  float rip = n(vec2(vW.x * .35 + uTime * .15, vW.z * 1.6)) * .6 + n(vec2(vW.x * 1.1 - uTime * .2, vW.z * 4.)) * .4;
  vec3 deep = vec3(.006, .014, .03), sky = vec3(.05, .08, .16);
  vec3 col = mix(deep, sky, fres * .8 + rip * .08);
  col += vec3(.04, .05, .09) * smoothstep(.72, .95, rip) * (.3 + fres);
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}`;
const SKY_VS = /* glsl */ `
varying vec3 vD;
void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }`;
const SKY_FS = /* glsl */ `
varying vec3 vD;
float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main(){
  float y = vD.y;
  vec3 top = vec3(.012, .02, .06), mid = vec3(.05, .07, .17), low = vec3(.2, .15, .22);
  vec3 col = mix(low, mid, smoothstep(-.02, .12, y));
  col = mix(col, top, smoothstep(.1, .6, y));
  // stars
  vec3 c = floor(vD * 260.);
  float s = h(c);
  col += vec3(.8, .85, 1.) * step(.9965, s) * smoothstep(.05, .3, y) * (.5 + .5 * h(c + 3.));
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}`;

// ------------------------------------------------------------------------------------------------ the scene
export async function mountTown(root: HTMLElement, host: Host, first: TownId, onProgress?: (p: number) => void): Promise<Scene3D> {
  const tier = host.tier;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  root.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: tier > 0, powerPreference: "high-performance" });
  let ratio = Math.min(window.devicePixelRatio || 1, tier === 2 ? 2 : host.phone ? 1.5 : 1.25);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x05070f);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b1024, 70, 190);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.3, 600);

  // ---- textures
  const dir = host.phone ? "/lanternnight/m/" : "/lanternnight/";
  const loader = new THREE.TextureLoader();
  let got = 0;
  const load = (n: string, srgb = true) =>
    loader.loadAsync(`${dir}${n}.webp`).then((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = tier === 2 ? 8 : 4;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      onProgress?.(++got / ART.length);
      return t;
    });
  const [tCobble, tStone, tRoof, tPlaster, tCedar, tDark, tHinoki, nCobble, nStone, nRoof] = await Promise.all([
    load("cobble"), load("stone"), load("roof"), load("plaster"), load("cedar"), load("darkwood"), load("hinoki"),
    load("cobble_n", false), load("stone_n", false), load("roof_n", false),
  ]);
  const lam = (map: THREE.Texture, tint: number, normalMap?: THREE.Texture) =>
    new THREE.MeshLambertMaterial({ map, color: tint, ...(normalMap && tier > 0 ? { normalMap, normalScale: new THREE.Vector2(0.8, 0.8) } : {}) });
  const M = {
    cobble: lam(tCobble, 0x8a8790, nCobble),
    stone: lam(tStone, 0x9a98a6, nStone),
    roof: lam(tRoof, 0x7f8794, nRoof),
    plaster: lam(tPlaster, 0xd8ccb8),
    cedar: lam(tCedar, 0x9a7766),
    dark: lam(tDark, 0x6a5850),
    hinoki: lam(tHinoki, 0xd6c3a6),
    iron: new THREE.MeshLambertMaterial({ color: 0x15161a }),
  };
  const fac = facadeTex();
  const facade = new THREE.MeshLambertMaterial({ map: fac.map, emissive: 0xffb466, emissiveMap: fac.glow, emissiveIntensity: 0.75 });
  const winU = { value: 0.3 };
  facade.onBeforeCompile = (sh) => {
    sh.uniforms.uWin = winU;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aWin; varying float vWin;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWin = aWin;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uWin; varying float vWin;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vWin < uWin ? 1. : .04;");
  };

  scene.add(new THREE.HemisphereLight(0x5a6fb0, 0x2a1a12, 1.1));
  const moon = new THREE.DirectionalLight(0x9fb4ff, 0.55);
  moon.position.set(-30, 60, -40);
  scene.add(moon);
  // the festival's warm light on everything once many lanterns burn (raised with the share lit)
  const warm = new THREE.AmbientLight(0xff9a50, 0);
  scene.add(warm);

  // sky dome and far hills
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false }));
  sky.scale.setScalar(500);
  sky.renderOrder = -10;
  scene.add(sky);

  const glowT = glowTex();
  const waterU = { uTime: { value: 0 } };
  const water = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.ShaderMaterial({ vertexShader: WATER_VS, fragmentShader: WATER_FS, uniforms: waterU }));
  water.rotation.x = -Math.PI / 2;
  scene.add(water);

  // ---- the town's static meshes (rebuilt when the festival moves on)
  const statics = new THREE.Group();
  scene.add(statics);
  let tw: Town = townOf(first);

  // ---- lanterns: shader meshes per shape, dark parts (caps, poles, roofs) and the quads
  const N = 720;
  const lanternMat = (ribs: boolean) => new THREE.ShaderMaterial({ vertexShader: LANTERN_VS, fragmentShader: LANTERN_FS, uniforms: { uRibs: { value: ribs ? 1 : 0 } } });
  const inst = (geo: THREE.BufferGeometry, mat: THREE.Material, n = N) => {
    const m = new THREE.InstancedMesh(geo, mat, n);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.count = 0;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const withAttrs = (g: THREE.BufferGeometry, n = N) => {
    g.setAttribute("aCol", new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("aLit", new THREE.InstancedBufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage));
    return g;
  };
  const sphereG = withAttrs(new THREE.SphereGeometry(1, tier === 0 ? 14 : 22, tier === 0 ? 10 : 14));
  const boxG = withAttrs(new THREE.BoxGeometry(1, 1, 1));
  const kiteG = withAttrs(new THREE.OctahedronGeometry(1, 0));
  const balls = inst(sphereG, lanternMat(true));
  const boxes = inst(boxG, lanternMat(false));
  const kites = inst(kiteG, lanternMat(false));
  const caps = inst(new THREE.CylinderGeometry(1, 1, 1, 12), M.iron, N * 2);
  const poles = inst(new THREE.CylinderGeometry(1, 1, 1, 8), M.dark);
  const roofs = inst(new THREE.ConeGeometry(1, 1, 4), M.iron);
  const bases = inst(new THREE.BoxGeometry(1, 1, 1), M.dark);
  const quadG = () => {
    const g = new THREE.InstancedBufferGeometry();
    const q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index;
    g.setAttribute("position", q.getAttribute("position"));
    g.setAttribute("aPos", new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aCol", new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute("aSize", new THREE.InstancedBufferAttribute(new Float32Array(N), 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aLit", new THREE.InstancedBufferAttribute(new Float32Array(N), 1).setUsage(THREE.DynamicDrawUsage));
    g.instanceCount = 0;
    return g;
  };
  const waterRects = { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] };
  const waterN = { value: 0 };
  const quadMat = (mode: number) =>
    new THREE.ShaderMaterial({
      vertexShader: GLOW_VS, fragmentShader: GLOW_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { map: { value: glowT }, uMode: { value: mode }, uTime: waterU.uTime, uWater: waterRects, uWaterN: waterN },
    });
  const mkQuads = (mode: number, order: number) => {
    const m = new THREE.Mesh(quadG(), quadMat(mode));
    m.frustumCulled = false;
    m.renderOrder = order;
    scene.add(m);
    return m;
  };
  const pools = mkQuads(1, 1);
  const refl = mkQuads(2, 2);
  const glows = mkQuads(0, 3);
  // sky lanterns: their own quads (warm paper bags rising)
  const SKYN = 220;
  const skyG = new THREE.InstancedBufferGeometry();
  {
    const q = new THREE.PlaneGeometry(1, 1);
    skyG.index = q.index;
    skyG.setAttribute("position", q.getAttribute("position"));
    const a = new Float32Array(SKYN * 3), col = new Float32Array(SKYN * 3), sz = new Float32Array(SKYN), lit = new Float32Array(SKYN);
    skyG.setAttribute("aPos", new THREE.InstancedBufferAttribute(a, 3).setUsage(THREE.DynamicDrawUsage));
    skyG.setAttribute("aCol", new THREE.InstancedBufferAttribute(col, 3));
    skyG.setAttribute("aSize", new THREE.InstancedBufferAttribute(sz, 1));
    skyG.setAttribute("aLit", new THREE.InstancedBufferAttribute(lit, 1).setUsage(THREE.DynamicDrawUsage));
    skyG.instanceCount = 0;
  }
  const skyQ = new THREE.Mesh(skyG, quadMat(0));
  skyQ.frustumCulled = false;
  skyQ.renderOrder = 4;
  scene.add(skyQ);
  const skyBags = inst(withAttrs(new THREE.CylinderGeometry(0.5, 0.36, 1, 10), SKYN), lanternMat(false), SKYN);

  // per spot: what it is, where, how it looks, when it lights and goes out (in the game's seconds)
  type S = { k: Kind; col: [number, number, number]; size: number; ground: number; on: number; off: number };
  let S: S[] = [];
  let owned = new Uint8Array(0);
  let skyN = 0, skyShown = 0;

  function groundAt(x: number, y: number): number {
    for (const r of tw.water) if (x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1) {
      let onPier = false;
      for (const p of tw.piers) if (x > p.x0 && x < p.x1 && y > p.y0 && y < p.y1) onPier = true;
      if (!onPier) return -1;
    }
    let z = QUAY;
    for (const t of tw.terraces) if (y >= t.y0 && y < t.y1) z = t.z;
    for (const p of tw.piers) if (x > p.x0 && x < p.x1 && y > p.y0 && y < p.y1) z = QUAY - 0.25;
    return z;
  }

  function buildStatic() {
    statics.clear();
    const rnd = rng(tw.id.length * 977 + 13);
    const G: Record<string, THREE.BufferGeometry[]> = { cobble: [], stone: [], roof: [], plaster: [], cedar: [], dark: [], hinoki: [], iron: [], facade: [] };
    // land: the area outside the water, cut into strips between the water's edges, with stone sides
    const X0 = -90, X1 = 90, Y0 = -60, Y1 = 130;
    const ys = new Set<number>([Y0, Y1]);
    for (const r of tw.water) [r.y0, r.y1].forEach((y) => ys.add(Math.min(Y1, Math.max(Y0, y))));
    const yl = [...ys].sort((a, b) => a - b);
    for (let i = 0; i + 1 < yl.length; i++) {
      const a = yl[i], b = yl[i + 1], mid = (a + b) / 2;
      const cuts = tw.water.filter((r) => mid > r.y0 && mid < r.y1).map((r) => [r.x0, r.x1] as [number, number]).sort((p, q) => p[0] - q[0]);
      let x = X0;
      for (const [c0, c1] of cuts) {
        if (c0 > x) G.cobble.push(box(x, c0, a, b, -1.6, QUAY, 3));
        x = Math.max(x, c1);
      }
      if (x < X1) G.cobble.push(box(x, X1, a, b, -1.6, QUAY, 3));
    }
    // embankment walls along every water edge (stone), a little proud of the quay
    for (const r of tw.water) {
      const edges: [number, number, number, number][] = [
        [r.x0, r.x1, r.y0 - 0.35, r.y0],
        [r.x0, r.x1, r.y1, r.y1 + 0.35],
      ];
      for (const [x0, x1, y0, y1] of edges) G.stone.push(box(Math.max(-90, x0), Math.min(90, x1), y0, y1, -1.6, QUAY + 0.12, 2.2));
      if (r.x0 > -90) G.stone.push(box(r.x0 - 0.35, r.x0, r.y0, r.y1, -1.6, QUAY + 0.12, 2.2));
      if (r.x1 < 90) G.stone.push(box(r.x1, r.x1 + 0.35, r.y0, r.y1, -1.6, QUAY + 0.12, 2.2));
    }
    // terraces (a raised block of quay with a stone face), stairs between them
    for (const t of tw.terraces) {
      if (t.z <= QUAY + 0.01) continue;
      G.cobble.push(box(-90, 90, t.y0, 130, QUAY, t.z, 3));
      G.stone.push(box(-90, 90, t.y0 - 0.02, t.y0 + 0.4, QUAY, t.z + 0.1, 2.2));
    }
    if (tw.id === "steps") {
      for (const sx of [-12, 12]) {
        for (let i = 0; i + 1 < tw.terraces.length; i++) {
          const a = tw.terraces[i], b = tw.terraces[i + 1];
          const n = 10;
          for (let j = 0; j < n; j++) {
            const y = a.y0 + 2.5 + ((b.y0 + 0.5 - (a.y0 + 2.5)) * j) / n;
            G.stone.push(box(sx - 1.1, sx + 1.1, y, y + (b.y0 + 0.5 - (a.y0 + 2.5)) / n + 0.05, a.z, a.z + ((b.z - a.z) * (j + 1)) / n, 1.5));
          }
        }
      }
    }
    // piers: plank decks on posts
    for (const p of tw.piers) {
      G.hinoki.push(box(p.x0, p.x1, p.y0, p.y1, QUAY - 0.45, QUAY - 0.25, 1.6));
      for (let y = p.y0 + 0.8; y < p.y1; y += 3) for (const x of [p.x0 + 0.2, p.x1 - 0.2]) G.dark.push(box(x - 0.12, x + 0.12, y - 0.12, y + 0.12, -2, QUAY - 0.4, 1));
    }
    // boats moored in the harbour
    if (tw.id === "harbour") {
      for (const bx of [-9.6, 9.6, -28.8, 28.8]) {
        G.dark.push(box(bx - 3.4, bx + 3.4, 18.1, 19.9, -0.4, 0.6, 2));
        G.hinoki.push(box(bx - 3.1, bx + 3.1, 18.3, 19.7, 0.55, 0.65, 2));
        for (const mx of [bx - 3, bx + 3]) G.dark.push(box(mx - 0.06, mx + 0.06, 18.95, 19.05, 0.6, 4.2, 1));
      }
    }
    // bridges: an arched stone deck, rail posts and rails in dark wood
    for (const br of tw.bridges) {
      const n = 16;
      const at = (t: number) => {
        const along = br.a + (br.b - br.a) * t;
        const z = QUAY + br.rise * Math.sin(Math.PI * t);
        return br.ax === "y" ? { x: br.at, y: along, z } : { x: along, y: br.at, z };
      };
      for (let i = 0; i < n; i++) {
        const p = at(i / n), q = at((i + 1) / n);
        const len = Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z) + 0.06;
        const ang = Math.atan2(q.z - p.z, br.ax === "y" ? q.y - p.y : q.x - p.x);
        const cx = (p.x + q.x) / 2, cy = (p.y + q.y) / 2, cz = (p.z + q.z) / 2;
        if (br.ax === "y") {
          G.stone.push(tbox(cx, cy, cz - 0.28, br.w, len, 0.56, ang, 0, 1.8));
          for (const s of [-1, 1]) G.dark.push(tbox(cx + s * (br.w / 2 - 0.12), cy, cz + 0.95, 0.1, len, 0.09, ang, 0, 1));
        } else {
          G.stone.push(tboxX(cx, cy, cz - 0.28, len, br.w, 0.56, ang));
          for (const s of [-1, 1]) G.dark.push(tboxX(cx, cy + s * (br.w / 2 - 0.12), cz + 0.95, len, 0.1, 0.09, ang));
        }
      }
    }
    // houses: rows of fronts facing the water, each a body, a face per floor from the atlas, a gable roof with deep eaves
    const aWin: number[] = [];
    const facadeQuads: THREE.BufferGeometry[] = [];
    for (const row of tw.rows) {
      let x = row.x0;
      while (x < row.x1 - 2) {
        const w = Math.min(row.x1 - x, 4 + rnd() * 2.6);
        const floors = row.floors[0] + Math.floor(rnd() * (row.floors[1] - row.floors[0] + 1));
        const depth = 6.5, fh = 3;
        const h = floors * fh;
        const x0 = x + 0.06, x1 = x + w - 0.06;
        const yF = row.y, yB = row.y + row.face * depth;
        const ya = Math.min(yF, yB), yb = Math.max(yF, yB);
        const wall = rnd() < 0.55 ? G.plaster : G.cedar;
        wall.push(box(x0, x1, ya + 0.05, yb, row.z, row.z + h, 2.5));
        // faces, one per floor, a hair in front of the body
        for (let f = 0; f < floors; f++) {
          const kind = f === 0 ? 0 : wall === G.plaster ? 1 : 2;
          const z0 = row.z + f * fh, z1 = z0 + fh;
          const g = new THREE.PlaneGeometry(x1 - x0, fh);
          const uv = g.getAttribute("uv") as THREE.BufferAttribute;
          for (let i = 0; i < uv.count; i++) uv.setX(i, (kind + uv.getX(i)) / 3);
          if (row.face === -1) g.rotateY(Math.PI);
          g.translate((x0 + x1) / 2, (z0 + z1) / 2, -(yF - row.face * 0.03));
          const r = rnd();
          g.setAttribute("aWin", new THREE.BufferAttribute(new Float32Array(g.getAttribute("position").count).fill(r), 1));
          facadeQuads.push(g);
          aWin.push(r);
          // a small roof over each floor's face, and a dark beam between floors
          if (f >= 1) G.dark.push(box(x0, x1, yF - row.face * 0.16, yF, z0 - 0.1, z0 + 0.06, 1));
        }
        G.roof.push(tbox((x0 + x1) / 2, yF - row.face * 0.5, row.z + fh + 0.05, x1 - x0 + 0.2, 1.2, 0.12, row.face * -0.38, 0, 1.6));
        // corner posts
        for (const cx of [x0 + 0.08, x1 - 0.08]) G.dark.push(box(cx - 0.09, cx + 0.09, yF - row.face * 0.1, yF + row.face * 0.05, row.z, row.z + h, 1));
        // gable roof (ridge along x)
        const pitch = 0.42 + rnd() * 0.12;
        const half = depth / 2 + 0.7;
        const cy = (yF + yB) / 2;
        for (const s of [-1, 1]) {
          G.roof.push(tbox((x0 + x1) / 2, cy + s * (half / 2) * Math.cos(pitch), row.z + h + (half / 2) * Math.sin(pitch), x1 - x0 + 0.6, half + 0.1, 0.16, s * pitch, 0, 1.6));
        }
        // the gable's end walls (triangles) are hidden by the neighbours; the row's two ends get a wall
        x += w;
      }
    }
    const add = (geos: THREE.BufferGeometry[], mat: THREE.Material) => {
      const g = merge(geos);
      if (g) statics.add(new THREE.Mesh(g, mat));
    };
    add(G.cobble, M.cobble);
    add(G.stone, M.stone);
    add(G.roof, M.roof);
    add(G.plaster, M.plaster);
    add(G.cedar, M.cedar);
    add(G.dark, M.dark);
    add(G.hinoki, M.hinoki);
    add(facadeQuads, facade);
    // ropes the paper lanterns hang from
    const pts: number[] = [];
    for (const [ax, ay, az, bx, by, bz] of tw.ropes) {
      const n = 10, sag = Math.min(0.5, Math.hypot(bx - ax, by - ay) * 0.06);
      let prev = V(ax, ay, az);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const p = V(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t - sag * Math.sin(Math.PI * t));
        pts.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
        prev = p;
      }
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    statics.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x120c0a })));
    // far hills
    const hills = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: 0x080b18, fog: false }));
      m.scale.set(30 + rnd() * 20, 14 + rnd() * 16, 14);
      m.position.set(-120 + i * 30 + rnd() * 10, -4, -150 - rnd() * 20);
      hills.add(m);
    }
    statics.add(hills);
    // which water the reflections may show on
    tw.water.slice(0, 4).forEach((r, i) => waterRects.value[i].set(r.x0, r.x1, -r.y1, -r.y0));
    waterN.value = Math.min(4, tw.water.length);
  }
  // a bridge piece turned along x
  function tboxX(cx: number, cy: number, cz: number, len: number, w: number, h: number, ang: number) {
    const g = box(-len / 2, len / 2, -w / 2, w / 2, -h / 2, h / 2, 1.8);
    g.rotateZ(ang);
    g.translate(cx, cz, -cy);
    return g;
  }

  function buildSpots() {
    const rnd = rng(tw.spots.length * 131 + tw.id.length);
    S = tw.spots.map((sp) => {
      const pal = PAPER[sp.k];
      const size = sp.k === "paper" ? 0.3 : sp.k === "bridge" ? 0.22 : sp.k === "post" ? 0.42 : sp.k === "river" ? 0.34 : sp.k === "kite" ? 0.55 : 0.75;
      return { k: sp.k, col: pal[Math.floor(rnd() * pal.length)], size, ground: groundAt(sp.x, sp.y), on: -1e9, off: -1e9 };
    });
    owned = new Uint8Array(S.length);
    // colours into the instance attributes (index by spot)
    for (const g of [sphereG, boxG, kiteG]) (g.getAttribute("aCol") as THREE.InstancedBufferAttribute).array.fill(0);
    layout(host.clock());
  }

  // instance slots: every spot has a slot in each mesh it uses; unowned spots are scaled to nothing
  const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), zero = new THREE.Vector3(0, 0, 0), one = new THREE.Vector3();
  const place = (mesh: THREE.InstancedMesh, i: number, p: THREE.Vector3, s: THREE.Vector3 | null, q = q0) => {
    m4.compose(p, q, s ?? zero);
    mesh.setMatrixAt(i, m4);
  };
  const tmp = new THREE.Vector3();
  function layout(st: number) {
    const n = S.length;
    balls.count = boxes.count = kites.count = poles.count = roofs.count = bases.count = n;
    caps.count = n * 2;
    for (let i = 0; i < n; i++) {
      const s = S[i], own = owned[i] === 1;
      const [x, y, z] = spotAt(tw.spots[i], st);
      const p = V(x, y, z);
      const sz = s.size;
      const ball = s.k === "paper" || s.k === "bridge" || s.k === "great";
      place(balls, i, p, own && ball ? one.set(sz, sz * 1.2, sz) : null);
      place(caps, i * 2, tmp.set(p.x, p.y + sz * 1.17, p.z), own && ball ? one.set(sz * 0.42, sz * 0.2, sz * 0.42) : null);
      place(caps, i * 2 + 1, tmp.set(p.x, p.y - sz * 1.17, p.z), own && ball ? one.set(sz * 0.42, sz * 0.2, sz * 0.42) : null);
      const bx = s.k === "post" || s.k === "river";
      place(boxes, i, p, own && bx ? one.set(sz, sz * 1.3, sz) : null);
      place(kites, i, p, own && s.k === "kite" ? one.set(sz * 0.8, sz * 1.2, sz * 0.25) : null);
      // posts and kites stand on poles down to the ground; posts wear a little roof
      const gz = s.ground < 0 ? 0 : s.ground;
      const pole = s.k === "post" || s.k === "kite" || s.k === "great";
      const ph = z - sz * (s.k === "post" ? 0.65 : 1.1) - gz;
      place(poles, i, tmp.set(p.x, gz + ph / 2, p.z), own && pole && ph > 0.1 ? one.set(s.k === "post" ? 0.07 : 0.06, ph, s.k === "post" ? 0.07 : 0.06) : null);
      place(roofs, i, tmp.set(p.x, p.y + sz * 0.9, p.z), own && s.k === "post" ? one.set(sz * 0.95, sz * 0.4, sz * 0.95) : null, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 4));
      place(bases, i, tmp.set(p.x, 0.05, p.z), own && s.k === "river" ? one.set(sz * 1.35, 0.1, sz * 1.35) : null);
      const c = s.col;
      for (const g of [sphereG, boxG, kiteG]) (g.getAttribute("aCol") as THREE.InstancedBufferAttribute).setXYZ(i, c[0], c[1], c[2]);
    }
    for (const m of [balls, boxes, kites, poles, roofs, bases, caps]) m.instanceMatrix.needsUpdate = true;
    for (const g of [sphereG, boxG, kiteG]) (g.getAttribute("aCol") as THREE.InstancedBufferAttribute).needsUpdate = true;
    const qs = [pools, refl, glows];
    for (const m of qs) {
      const g = m.geometry as THREE.InstancedBufferGeometry;
      g.instanceCount = n;
      const col = g.getAttribute("aCol") as THREE.InstancedBufferAttribute;
      for (let i = 0; i < n; i++) col.setXYZ(i, S[i].col[0] * 1.0, S[i].col[1] * 0.85, S[i].col[2] * 0.7);
      col.needsUpdate = true;
    }
  }

  // river lanterns drift: their instances move every frame
  const riverIdx: number[] = [];
  function moveRivers(st: number) {
    for (const i of riverIdx) {
      if (!owned[i]) continue;
      const [x, y, z] = spotAt(tw.spots[i], st);
      const p = V(x, y, z + Math.sin(st * 1.3 + i) * 0.04);
      const sz = S[i].size;
      place(boxes, i, p, one.set(sz, sz * 1.3, sz));
      place(bases, i, tmp.set(p.x, 0.05, p.z), one.set(sz * 1.35, 0.1, sz * 1.35));
    }
    if (riverIdx.length) {
      boxes.instanceMatrix.needsUpdate = true;
      bases.instanceMatrix.needsUpdate = true;
    }
  }

  // ---- camera: looks at the owned part of the town from the near bank; drag pans along the water, wheel/pinch zooms
  let w = 1, h = 1, insetT = 0, insetB = 0;
  let zoomK = 1, zoomTo = 1, panX = 0, panTo = 0;
  const target = new THREE.Vector3(), targetTo = new THREE.Vector3();
  let fitTo = 20, fitNow = 20;
  function fitOwned() {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, n = 0;
    for (let i = 0; i < S.length; i++) {
      if (!owned[i] || tw.spots[i].lane) continue;
      const sp = tw.spots[i];
      x0 = Math.min(x0, sp.x);
      x1 = Math.max(x1, sp.x);
      y0 = Math.min(y0, sp.y);
      y1 = Math.max(y1, sp.y);
      n++;
    }
    if (!n) {
      x0 = x1 = tw.start[0];
      y0 = y1 = tw.start[1];
    }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const span = Math.max(12, x1 - x0 + 8, (y1 - y0 + 10) * 1.6);
    fitTo = span;
    targetTo.copy(V(cx, cy + 2.5, QUAY + 1.5));
  }
  const PITCH = host.phone ? 0.72 : 0.5;
  function placeCamera(dt: number) {
    const k = 1 - Math.exp(-dt * 3);
    zoomK += (zoomTo - zoomK) * k;
    panX += (panTo - panX) * k;
    fitNow += (fitTo - fitNow) * k;
    target.lerp(targetTo, k);
    const aspect = w / Math.max(1, h - insetT - insetB);
    const fovH = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.min(aspect, 2.2));
    const D = Math.min(170, ((fitNow / 2) / Math.tan(fovH / 2)) * zoomK + 4);
    const t = target.clone();
    t.x += panX;
    camera.position.set(t.x, t.y + Math.sin(PITCH) * D, t.z + Math.cos(PITCH) * D);
    camera.lookAt(t);
    camera.near = Math.max(0.3, D * 0.02);
    camera.far = 900;
    camera.setViewOffset(w, h, 0, (insetB - insetT) / 2, w, h);
    camera.updateProjectionMatrix();
    sky.position.copy(camera.position);
  }

  // ---- sky lanterns
  const skyRnd = rng(91);
  const skyPts: { x: number; y: number; z: number; v: number; s: number; ph: number; col: [number, number, number] }[] = [];
  for (let i = 0; i < SKYN; i++) {
    const b = tw.bounds;
    skyPts.push({
      x: (b.x0 - 10) + skyRnd() * (b.x1 - b.x0 + 20), y: b.y0 + skyRnd() * (b.y1 - b.y0 + 40), z: 0, v: 0.35 + skyRnd() * 0.5, s: 0.5 + skyRnd() * 0.6, ph: skyRnd() * 100,
      col: skyRnd() < 0.25 ? [1, 0.35, 0.15] : skyRnd() < 0.5 ? [1, 0.8, 0.5] : [1, 0.6, 0.22],
    });
  }

  // ---- the frame
  const clock = new THREE.Clock();
  let lastSt = host.clock();
  function frame() {
    const dt = Math.min(0.1, clock.getDelta());
    const st = host.clock();
    const t = clock.elapsedTime;
    waterU.uTime.value = t;
    placeCamera(dt);
    moveRivers(st);
    // lit amount per spot
    const n = S.length;
    const lb = sphereG.getAttribute("aLit") as THREE.InstancedBufferAttribute;
    const lx = boxG.getAttribute("aLit") as THREE.InstancedBufferAttribute;
    const lk = kiteG.getAttribute("aLit") as THREE.InstancedBufferAttribute;
    const qp = (m: THREE.Mesh) => (m.geometry as THREE.InstancedBufferGeometry);
    const gP = qp(glows).getAttribute("aPos") as THREE.InstancedBufferAttribute, gS = qp(glows).getAttribute("aSize") as THREE.InstancedBufferAttribute, gL = qp(glows).getAttribute("aLit") as THREE.InstancedBufferAttribute;
    const pP = qp(pools).getAttribute("aPos") as THREE.InstancedBufferAttribute, pS = qp(pools).getAttribute("aSize") as THREE.InstancedBufferAttribute, pL = qp(pools).getAttribute("aLit") as THREE.InstancedBufferAttribute;
    const rP = qp(refl).getAttribute("aPos") as THREE.InstancedBufferAttribute, rS = qp(refl).getAttribute("aSize") as THREE.InstancedBufferAttribute, rL = qp(refl).getAttribute("aLit") as THREE.InstancedBufferAttribute;
    let litN = 0;
    for (let i = 0; i < n; i++) {
      const s = S[i];
      let k = 0;
      if (owned[i]) {
        const up = Math.min(1, Math.max(0, (st - s.on) / RISE));
        const down = st < s.off ? 1 : Math.max(0, 1 - (st - s.off) / FADE);
        k = up * down;
      }
      if (k > 0.5) litN++;
      lb.setX(i, k);
      lx.setX(i, k);
      lk.setX(i, k);
      const [x, y, z] = spotAt(tw.spots[i], st);
      const p = V(x, y, z);
      // a flare as it catches
      const flare = owned[i] && st >= s.on && st - s.on < 0.6 ? 1 + 1.4 * (1 - (st - s.on) / 0.6) : 1;
      gP.setXYZ(i, p.x, p.y, p.z);
      gS.setX(i, s.size * 9 * flare * (s.k === "great" ? 1.5 : 1));
      gL.setX(i, k * (0.62 + 0.05 * Math.sin(t * 7 + i)));
      const gz = s.ground;
      pP.setXYZ(i, p.x, gz < 0 ? -50 : gz + 0.03, p.z);
      pS.setX(i, s.size * 10 * (s.k === "great" ? 1.5 : 1));
      pL.setX(i, gz < 0 ? 0 : k);
      rP.setXYZ(i, p.x, p.y, p.z);
      rS.setX(i, s.size * 4);
      rL.setX(i, k);
    }
    for (const a of [lb, lx, lk, gP, gS, gL, pP, pS, pL, rP, rS, rL]) a.needsUpdate = true;
    warm.intensity = Math.min(0.55, litN / 260);
    // sky lanterns rise and drift; more go up as the festival fills
    skyShown += (skyN - skyShown) * Math.min(1, dt * 0.8);
    const sn = Math.min(SKYN, Math.round(skyShown));
    const sg = skyQ.geometry as THREE.InstancedBufferGeometry;
    const sP = sg.getAttribute("aPos") as THREE.InstancedBufferAttribute, sS = sg.getAttribute("aSize") as THREE.InstancedBufferAttribute, sL = sg.getAttribute("aLit") as THREE.InstancedBufferAttribute, sC = sg.getAttribute("aCol") as THREE.InstancedBufferAttribute;
    skyBags.count = sn;
    const bl = skyBags.geometry.getAttribute("aLit") as THREE.InstancedBufferAttribute;
    const bc = skyBags.geometry.getAttribute("aCol") as THREE.InstancedBufferAttribute;
    for (let i = 0; i < sn; i++) {
      const s = skyPts[i];
      const life = ((t * s.v + s.ph) % 60) / 60;
      const z = 8 + life * 55;
      const x = s.x + Math.sin(t * 0.2 + s.ph) * 2 * life;
      const p = V(x, s.y, z);
      sP.setXYZ(i, p.x, p.y, p.z);
      sS.setX(i, s.s * 3.2);
      sL.setX(i, Math.min(1, life * 8) * (1 - Math.max(0, life - 0.85) / 0.15) * 0.85);
      sC.setXYZ(i, s.col[0], s.col[1] * 0.9, s.col[2] * 0.7);
      place(skyBags, i, p, one.set(s.s * 0.5, s.s * 0.75, s.s * 0.5));
      bl.setX(i, 1);
      bc.setXYZ(i, s.col[0], s.col[1], s.col[2]);
    }
    sg.instanceCount = sn;
    for (const a of [sP, sS, sL, sC, bl, bc]) a.needsUpdate = true;
    skyBags.instanceMatrix.needsUpdate = true;
    lastSt = st;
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
      else if (ms - slowSince > 3000 && ratio > 0.75) {
        ratio = Math.max(0.75, ratio - 0.25);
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

  // ---- picking and input
  const proj = new THREE.Vector3();
  function screenOf(i: number) {
    if (i < 0 || i >= S.length) return null;
    const [x, y, z] = spotAt(tw.spots[i], host.clock());
    proj.copy(V(x, y, z)).project(camera);
    if (proj.z > 1 || Math.abs(proj.x) > 1.1 || Math.abs(proj.y) > 1.1) return null;
    const b = canvas.getBoundingClientRect();
    return { x: b.left + ((proj.x + 1) / 2) * b.width, y: b.top + ((1 - proj.y) / 2) * b.height };
  }
  function pick(cx: number, cy: number): number {
    let best = -1, bestD = (host.phone ? 34 : 24) ** 2;
    const st = host.clock();
    const b = canvas.getBoundingClientRect();
    for (let i = 0; i < S.length; i++) {
      if (!owned[i]) continue;
      const [x, y, z] = spotAt(tw.spots[i], st);
      proj.copy(V(x, y, z)).project(camera);
      if (proj.z > 1) continue;
      const sx = b.left + ((proj.x + 1) / 2) * b.width, sy = b.top + ((1 - proj.y) / 2) * b.height;
      const d = (sx - cx) ** 2 + (sy - cy) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }
  const ptrs = new Map<number, { x: number; y: number; x0: number; y0: number; moved: boolean }>();
  let pinch0 = 0, zoom0 = 1;
  const panPerPx = () => (fitNow * zoomK) / Math.max(1, w);
  const onDown = (e: PointerEvent) => {
    canvas.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false });
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      pinch0 = Math.hypot(a.x - b.x, a.y - b.y);
      zoom0 = zoomTo;
    }
  };
  const onMove = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x;
    p.x = e.clientX;
    p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 8) p.moved = true;
    if (ptrs.size === 2 && pinch0 > 0) {
      const [a, b] = [...ptrs.values()];
      zoomTo = clampZoom(zoom0 * (pinch0 / Math.max(10, Math.hypot(a.x - b.x, a.y - b.y))));
    } else if (p.moved) {
      panTo = clampPan(panTo - dx * panPerPx());
      panX = panTo;
    }
  };
  const onUp = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId);
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch0 = 0;
    if (p && !p.moved && ptrs.size === 0) host.onTap(pick(e.clientX, e.clientY), e.clientX, e.clientY);
  };
  const clampZoom = (z: number) => Math.min(2.4, Math.max(0.35, z));
  const clampPan = (x: number) => Math.min(45, Math.max(-45, x));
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
  });
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  function setTown(id: TownId) {
    tw = townOf(id);
    buildStatic();
    buildSpots();
    riverIdx.length = 0;
    tw.spots.forEach((s, i) => s.lane && riverIdx.push(i));
    fitOwned();
    target.copy(targetTo);
    fitNow = fitTo;
    panTo = panX = 0;
  }
  setTown(first);
  placeCamera(1);
  frame();
  await renderer.compileAsync(scene, camera).catch(() => undefined);
  raf = requestAnimationFrame(loop);
  void lastSt;

  return {
    setTown,
    setOwned(o) {
      const grew = o.some((v, i) => v && !owned[i]);
      owned = o.slice();
      layout(host.clock());
      if (grew || !S.some((_, i) => owned[i])) fitOwned();
    },
    setLit(lit) {
      for (let i = 0; i < S.length; i++) {
        S[i].on = -1e9;
        S[i].off = lit[i] ?? -1e9;
      }
    },
    fire(order, depth, at, until) {
      order.forEach((j, n) => {
        const s = S[j];
        if (!s) return;
        const on = at + depth[n] * STEP;
        // a lantern still lit just stays lit (no new flare), a dark one lights when the flame reaches it
        if (!(s.on <= at && s.off > at)) s.on = on;
        s.off = until + depth[n] * STEP;
      });
    },
    setSky(n, win) {
      skyN = n;
      winU.value = 0.15 + 0.8 * win;
    },
    zoom(f) {
      zoomTo = clampZoom(zoomTo * f);
    },
    insets(t, b) {
      insetT = t;
      insetB = b;
    },
    screenOf,
    look(i) {
      const sp = tw.spots[i];
      if (!sp) return;
      const want = sp.x - target.x;
      panTo = clampPan(want);
    },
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
      [tCobble, tStone, tRoof, tPlaster, tCedar, tDark, tHinoki, nCobble, nStone, nRoof, glowT, fac.map, fac.glow].forEach((t) => t.dispose());
      releaseGL(renderer);
      canvas.remove();
    },
  };
}
