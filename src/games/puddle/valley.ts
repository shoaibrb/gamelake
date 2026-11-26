/**
 * Puddle to Sea's 3D valley (three.js, loaded with import() after the page is up). One endless valley built on a log-polar
 * grid (rings from 4 cm to 60 km), so the land always fills the screen and the camera can pull out from a puddle to a sea
 * without the edge of the world ever showing. The water is the same mesh: vertices under the water line are lifted to it,
 * and the fragment shader paints water there from the depth (one draw call for land and lake). Trees and ferns are
 * impostors baked in Blender from Poly Haven CC0 scans (8 views each, one atlas); rocks, the jetty and logs are the same
 * scans decimated (props.glb). Nothing here imports another game or site code.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { releaseGL } from "../shared/gl";
import type { Tier } from "../shared/gpuTier";
import type { SightId } from "./engine";

export const ART_DESKTOP = ["/puddle/imp.webp", "/puddle/grass.webp", "/puddle/mud.webp", "/puddle/sand.webp", "/puddle/canopy.webp", "/puddle/props.glb"];
export const ART_PHONE = ["/puddle/imp_m.webp", "/puddle/grass_m.webp", "/puddle/mud_m.webp", "/puddle/sand_m.webp", "/puddle/canopy_m.webp", "/puddle/props_m.glb"];

export type Host = {
  tier: Tier;
  touch: boolean;
  phone: boolean;
  /** a tap on the valley (not the HUD) */
  onTap: (screenX: number, screenY: number) => void;
  onSlow?: (t: Tier) => void;
};
export type Valley = {
  /** lake width (m); `jump` skips the easing (first frame, a new game) */
  setWidth: (w: number, jump?: boolean) => void;
  /** a raindrop burst where the player tapped (screen px) */
  splash: (x: number, y: number, big?: boolean) => void;
  /** drops a second, for the rain's strength */
  setRain: (perSecond: number) => void;
  setStorm: (on: boolean) => void;
  setSights: (ids: SightId[]) => void;
  /** zoom by a factor (wheel, pinch, + and −) */
  zoom: (f: number) => void;
  /** screen position of the cloud's middle (for the tap ring) */
  cloudAt: () => { x: number; y: number; r: number };
  resize: () => void;
  dispose: () => void;
};

// ---------------------------------------------------------------- the land's shape (shared by mesh, scatter and shader)
const SLOPE = 0.06;
function hash3(x: number, y: number, z: number) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  let r = 0;
  for (let dz = 0; dz < 2; dz++) for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
    const k = hash3(xi + dx, yi + dy, zi + dz);
    r += k * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w);
  }
  return r * 2 - 1;
}
const fbm = (x: number, y: number, z: number) => vnoise(x, y, z) * 0.6 + vnoise(x * 2.1, y * 2.1, z * 2.1) * 0.28 + vnoise(x * 4.3, y * 4.3, z * 4.3) * 0.12;
/** ground height at (x, z): a gentle bowl, its shore wobbling at every scale (noise on angle × log distance) */
export function ground(x: number, z: number): number {
  const r = Math.max(1e-4, Math.hypot(x, z)), dx = x / r, dz = z / r, lr = Math.log(r + 0.3);
  const n1 = fbm(dx * 1.4 + 11, dz * 1.4, lr * 0.85);
  const n2 = fbm(dx * 2.6 + 3, dz * 2.6, lr * 2.2 + 5);
  return SLOPE * r * (1 + 0.3 * n1) + 0.012 * r * n2;
}
export const waterLevel = (w: number) => SLOPE * (w / 2);

// ---------------------------------------------------------------- shaders
const NOISE_GLSL = /* glsl */ `
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fb(vec2 p){ return vn(p)*.55 + vn(p*2.07)*.28 + vn(p*4.3)*.17; }
`;
// textures tiled at two scales round the camera's distance, blended in log space, so the ground reads the same at 1 m and 1 km
const TILE_GLSL = /* glsl */ `
vec3 tile(sampler2D t, vec2 xz, float base){
  float lv = log2(max(uCamD, .5) / base) * .5;
  float a = floor(lv), f = fract(lv);
  vec2 u0 = xz / (base * exp2(a * 2.)), u1 = xz / (base * exp2(a * 2. + 2.));
  return mix(texture2D(t, u0).rgb, texture2D(t, u1).rgb, smoothstep(0.,1.,f));
}
`;

const LAND_VS = /* glsl */ `
uniform float uL;
varying float vH;
varying vec3 vW;
varying vec3 vN;
void main(){
  vH = position.y;
  vec3 p = vec3(position.x, max(position.y, uL), position.z);
  vW = p;
  vN = normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}
`;
const LAND_FS = /* glsl */ `
precision highp float;
uniform float uL, uW, uCamD, uTime, uStorm;
uniform vec3 uCam, uSun, uSky, uHaze, uSunCol;
uniform sampler2D tGrass, tMud, tSand, tCanopy;
uniform vec4 uRip[16];
uniform vec3 uCloud; // x, z, radius
varying float vH;
varying vec3 vW;
varying vec3 vN;
${NOISE_GLSL}
${TILE_GLSL}
void main(){
  vec2 xz = vW.xz;
  // the shore bands in height (the land rises SLOPE a metre): band ≈ 1.4% of the lake's width across
  float band = max(.0006, uW * .00085);
  float above = vH - uL;
  vec3 grass = tile(tGrass, xz, 3.5) * vec3(.80, 1.12, .70);
  vec3 mud = tile(tMud, xz, 2.2);
  vec3 sand = tile(tSand, xz, 2.6);
  // meadow colour drifts a little; far away the forest floor darkens in big patches
  float big = fb(xz / max(6., uCamD * .35));
  grass *= mix(vec3(.92,1.,.86), vec3(1.08,1.04,.92), big);
  // from far away the woods are a canopy (a tile baked from the same scanned trees), with meadows round the water
  float woods = smoothstep(.38, .55, fb(xz / max(260., uCamD * .5) + 3.)) * smoothstep(uW * .0042, uW * .03, above) * smoothstep(120., 520., uCamD);
  vec2 cu = xz / 40.; vec2 cu2 = mat2(.8,.6,-.6,.8) * xz / 97.;
  vec3 canopy = mix(texture2D(tCanopy, cu).rgb, texture2D(tCanopy, cu2).rgb, .45) * vec3(.95,1.08,.9);
  grass = mix(grass, canopy, woods);
  float wet = 1. - smoothstep(0., band * 1.6, above);
  float beach = 1. - smoothstep(band * .5, band * 2.6, above + (vn(xz / max(.05, uW * .02)) - .5) * band);
  vec3 g = mix(grass, mix(mud, sand * .85, .3 * vn(xz / max(.03, uW * .01))), beach);
  g = mix(g, g * .58, wet * .85);
  vec3 n = normalize(vN);
  float lam = max(dot(n, uSun), 0.);
  vec3 lit = g * (uSunCol * lam * 1.05 + mix(vec3(.30,.33,.28), uSky * .62, n.y * .5 + .5));
  // the rain cloud's shade
  float cd = length(xz - uCloud.xy) / max(uCloud.z, .01);
  float shade = 1. - .28 * (1. - smoothstep(.55, 1.05, cd)) * (1. + uStorm * .6);
  lit *= shade;
  vec3 col = lit;
  float depth = uL - vH;
  if (depth > 0.) {
    vec3 V = normalize(uCam - vW);
    // ripples: rings from raindrops and taps, plus a slow swell
    vec2 grad = vec2(0.);
    float sc = max(.15, uW * .02);
    grad += vec2(sin(xz.x / sc * 1.7 + uTime * 1.3), cos(xz.y / sc * 1.3 - uTime * 1.1)) * .06;
    grad += vec2(cos((xz.x + xz.y) / sc * 3.1 + uTime * 2.), sin((xz.x - xz.y) / sc * 2.7 - uTime * 1.7)) * .03;
    for (int i = 0; i < 16; i++) {
      vec4 r = uRip[i];
      float age = uTime - r.z;
      if (age < 0. || age > 2.4 || r.w <= 0.) continue;
      vec2 d = xz - r.xy; float dist = length(d);
      float rad = age * r.w * 1.1;
      float ring = exp(-pow((dist - rad) / (r.w * .18), 2.)) * (1. - age / 2.4);
      grad += normalize(d + 1e-5) * ring * sin((dist - rad) / (r.w * .06)) * .9;
    }
    vec3 wn = normalize(vec3(-grad.x, 1., -grad.y));
    float k = 1. - exp(-depth / max(.004, uW * .007));
    vec3 deep = mix(vec3(.13,.36,.40), vec3(.05,.20,.30), smoothstep(.0, 1., depth / max(.2, uW * .05)));
    vec3 seen = mix(g * vec3(.62,.80,.78) * shade, deep * shade, k);
    float fres = .02 + .98 * pow(1. - max(dot(wn, V), 0.), 5.);
    vec3 R = reflect(-V, wn);
    vec3 sky = mix(uHaze, uSky, smoothstep(-.05, .6, R.y));
    float spec = pow(max(dot(R, uSun), 0.), 180.) * 3.;
    col = mix(seen, sky, clamp(fres * .85, 0., .7)) + uSunCol * spec * shade;
    // a thin bright line where water meets land
    col += vec3(.10) * (1. - smoothstep(0., band * .35, depth));
  }
  float fog = smoothstep(uCamD * 1.4, uCamD * 7.5, length(uCam - vW));
  col = mix(col, uHaze, fog);
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}
`;

const IMP_VS = /* glsl */ `
attribute vec4 aP;   // x, ground y, z, yaw
attribute vec4 aK;   // row, quad size, centre height, shrink-when-wet
uniform float uL, uCamD;
uniform vec3 uCam;
varying vec2 vUv;
varying float vFog;
void main(){
  vec3 base = aP.xyz;
  float under = base.y - uL;
  float sz = aK.y * clamp(under / max(aK.w, .001), 0., 1.);
  vec3 c = base + vec3(0., aK.z * sz / aK.y, 0.);
  vec3 toCam = uCam - c;
  float az = atan(toCam.x, toCam.z) - aP.w;
  float col = mod(floor(az / 0.7853982 + .5), 8.);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 p = c + (right * position.x + up * position.y) * sz;
  vUv = vec2((col + uv.x) / 8., (2. - aK.x + uv.y) / 3.);
  vFog = smoothstep(uCamD * 1.4, uCamD * 7.5, length(toCam));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  if (sz <= 0.0001) gl_Position = vec4(2., 2., 2., 1.);
}
`;
const IMP_FS = /* glsl */ `
precision highp float;
uniform sampler2D tImp;
uniform vec3 uHaze;
varying vec2 vUv;
varying float vFog;
void main(){
  vec4 t = texture2D(tImp, vUv);
  if (t.a < .5) discard;
  gl_FragColor = vec4(mix(t.rgb * 1.04, uHaze, vFog), 1.);
  #include <colorspace_fragment>
}
`;

// ---------------------------------------------------------------- helpers
function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}
function loadTex(url: string, srgb = true): Promise<THREE.Texture> {
  return new Promise((res, rej) => new THREE.TextureLoader().load(url, (t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    res(t);
  }, undefined, rej));
}
/** shore distance from the middle along angle `a` for water level L (bisection on the ground height) */
function shoreAt(a: number, L: number): number {
  const cx = Math.cos(a), cz = Math.sin(a);
  let lo = 0, hi = Math.max(1, (L / SLOPE) * 4);
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (ground(cx * m, cz * m) < L) lo = m; else hi = m; }
  return lo;
}
function cloudTexture(): THREE.Texture {
  // one soft cumulus puff: many small lit blobs inside a round mask, brighter at the top
  const S = 128, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d")!;
  const r = rng(5);
  for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 34, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d * 0.85;
    const s2 = 10 + r() * 16, lit = Math.round(200 + (64 - y) * 0.9 + r() * 25);
    const gr = g.createRadialGradient(x - s2 * 0.25, y - s2 * 0.3, 1, x, y, s2);
    gr.addColorStop(0, `rgba(${Math.min(255, lit + 25)},${Math.min(255, lit + 25)},${Math.min(255, lit + 28)},0.5)`);
    gr.addColorStop(1, `rgba(${lit - 30},${lit - 24},${lit - 14},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, s2, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------------------------------------------------------- the valley
export async function mountValley(root: HTMLElement, host: Host, onProgress?: (p: number) => void): Promise<Valley> {
  const tier = host.tier;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none";
  root.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: tier > 0, powerPreference: "high-performance" });
  let ratio = Math.min(window.devicePixelRatio || 1, tier === 2 ? 2 : host.phone ? 1.5 : 1.5);
  renderer.setPixelRatio(ratio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.01, 1000);
  const SKY = new THREE.Color("#7fb0d8"), HAZE = new THREE.Color("#c9dbe0"), SUNC = new THREE.Color("#fff1dc");
  const sunDir = new THREE.Vector3(-0.45, 0.78, 0.42).normalize();

  // sky dome: a gradient that follows the camera
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uSky: { value: SKY }, uHaze: { value: HAZE } },
    vertexShader: "varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }",
    fragmentShader: "uniform vec3 uSky, uHaze; varying vec3 vD; void main(){ float y = normalize(vD).y; gl_FragColor = vec4(mix(uHaze, uSky, smoothstep(-.02,.55,y)),1.);\n#include <colorspace_fragment>\n}",
  }));
  sky.renderOrder = -1;
  scene.add(sky);

  const suf = host.phone ? "_m" : "";
  let got = 0;
  const tick = () => onProgress?.(++got / 6);
  const [tImp, tGrass, tMud, tSand, tCanopy, props] = await Promise.all([
    loadTex(`/puddle/imp${suf}.webp`).then((t) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 1; tick(); return t; }),
    loadTex(`/puddle/grass${suf}.webp`).then((t) => { tick(); return t; }),
    loadTex(`/puddle/mud${suf}.webp`).then((t) => { tick(); return t; }),
    loadTex(`/puddle/sand${suf}.webp`).then((t) => { tick(); return t; }),
    loadTex(`/puddle/canopy${suf}.webp`).then((t) => { tick(); return t; }),
    new Promise<THREE.Group>((res, rej) => {
      const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder);
      l.load(`/puddle/props${suf}.glb`, (g) => { tick(); res(g.scene); }, undefined, rej);
    }),
  ]);

  // ---- land + water: one mesh on a log-polar grid
  const RINGS = tier === 0 ? 150 : 210, SEG = tier === 0 ? 128 : 192, R0 = 0.04, RMAX = 60000;
  const kR = Math.pow(RMAX / R0, 1 / (RINGS - 1));
  const pos = new Float32Array((1 + RINGS * SEG) * 3);
  pos[0] = 0; pos[1] = ground(0, 0); pos[2] = 0;
  for (let i = 0; i < RINGS; i++) {
    const r = R0 * Math.pow(kR, i);
    for (let j = 0; j < SEG; j++) {
      const a = (j / SEG) * Math.PI * 2 + (i % 2) * (Math.PI / SEG);
      const x = Math.cos(a) * r, z = Math.sin(a) * r, o = (1 + i * SEG + j) * 3;
      pos[o] = x; pos[o + 1] = ground(x, z); pos[o + 2] = z;
    }
  }
  const idx: number[] = [];
  for (let j = 0; j < SEG; j++) idx.push(0, 1 + ((j + 1) % SEG), 1 + j);
  for (let i = 0; i < RINGS - 1; i++) for (let j = 0; j < SEG; j++) {
    const a = 1 + i * SEG + j, b = 1 + i * SEG + ((j + 1) % SEG), c = 1 + (i + 1) * SEG + j, d = 1 + (i + 1) * SEG + ((j + 1) % SEG);
    if (i % 2 === 0) idx.push(a, b, c, b, d, c); else idx.push(a, b, d, a, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), RMAX);
  const rip = Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, -99, 0));
  const U = {
    uL: { value: 0 }, uW: { value: 0.6 }, uCamD: { value: 2 }, uTime: { value: 0 }, uStorm: { value: 0 },
    uCam: { value: new THREE.Vector3() }, uSun: { value: sunDir }, uSky: { value: SKY }, uHaze: { value: HAZE }, uSunCol: { value: SUNC },
    tGrass: { value: tGrass }, tMud: { value: tMud }, tSand: { value: tSand }, tCanopy: { value: tCanopy }, uRip: { value: rip }, uCloud: { value: new THREE.Vector3(0, 0, 1) },
  };
  const land = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: LAND_VS, fragmentShader: LAND_FS }));
  land.frustumCulled = false;
  scene.add(land);

  // ---- impostors: trees and ferns, log-distributed so every zoom level has about the same number on screen
  type Imp = { r: number; x: number; z: number; y: number; yaw: number; row: number; size: number; half: number; wet: number };
  const KIND = [
    { row: 0, size: 19.315, H: 18.925 }, // fir
    { row: 1, size: 5.38, H: 3.407 }, // broadleaf
    { row: 2, size: 1.01, H: 0.428 }, // fern
  ];
  const items: Imp[] = [];
  const rand = rng(77);
  const NT = tier === 0 ? 14000 : 30000, NF = tier === 0 ? 2500 : 5000;
  for (let i = 0; i < NT + NF; i++) {
    const fern = i >= NT;
    const r = fern ? 0.45 * Math.pow(900 / 0.45, rand()) : 7 * Math.pow(30000 / 7, Math.pow(rand(), 0.8));
    const a = rand() * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const k = fern ? KIND[2] : rand() < 0.45 ? KIND[0] : KIND[1];
    const height = fern ? 0.25 + rand() * 0.3 : k === KIND[0] ? 8 + rand() * 7 : 4 + rand() * 3.5;
    const s = height / k.H;
    items.push({ r, x, z, y: ground(x, z) - 0.05 * height, yaw: rand() * Math.PI * 2, row: k.row, size: k.size * s, half: (k.H / 2) * s + 0.02 * height, wet: Math.max(0.05, height * 0.12) });
  }
  items.sort((p, q) => p.r - q.r);
  const quad = new THREE.PlaneGeometry(1, 1);
  const ig = new THREE.InstancedBufferGeometry();
  ig.index = quad.index; ig.setAttribute("position", quad.getAttribute("position")); ig.setAttribute("uv", quad.getAttribute("uv"));
  const aP = new Float32Array(items.length * 4), aK = new Float32Array(items.length * 4);
  items.forEach((t, i) => {
    aP.set([t.x, t.y, t.z, t.yaw], i * 4);
    // shrink-when-wet: a plant goes under as the water reaches its foot
    aK.set([t.row, t.size, t.half, t.wet], i * 4);
  });
  ig.setAttribute("aP", new THREE.InstancedBufferAttribute(aP, 4));
  ig.setAttribute("aK", new THREE.InstancedBufferAttribute(aK, 4));
  ig.instanceCount = items.length;
  const impMat = new THREE.ShaderMaterial({ uniforms: { tImp: { value: tImp }, uL: U.uL, uCamD: U.uCamD, uCam: U.uCam, uHaze: U.uHaze }, vertexShader: IMP_VS, fragmentShader: IMP_FS });
  const imps = new THREE.Mesh(ig, impMat);
  imps.frustumCulled = false;
  scene.add(imps);
  const radii = items.map((t) => t.r);
  const countWithin = (R: number) => { let lo = 0, hi = radii.length; while (lo < hi) { const m = (lo + hi) >> 1; if (radii[m] < R) lo = m + 1; else hi = m; } return lo; };

  // ---- rocks: scale-free pebbles to boulders round the valley (InstancedMesh per kind)
  const meshes: Record<string, THREE.Mesh> = {};
  props.traverse((o) => { if ((o as THREE.Mesh).isMesh) meshes[o.parent && o.parent !== props && o.parent.name ? o.parent.name : o.name] = o as THREE.Mesh; });
  props.updateMatrixWorld(true);
  const lamb = (m: THREE.Mesh) => {
    const src = m.material as THREE.MeshStandardMaterial;
    return new THREE.MeshLambertMaterial({ map: src.map ?? null, color: src.map ? 0xffffff : src.color });
  };
  const light = new THREE.DirectionalLight(SUNC, 2.2); light.position.copy(sunDir); scene.add(light);
  scene.add(new THREE.HemisphereLight(SKY, new THREE.Color("#4d5a3c"), 1.1));
  const rockKinds = ["rock_a", "rock_b", "boulder"].filter((k) => meshes[k]);
  const NR = tier === 0 ? 500 : 1100;
  const rocks: { mesh: THREE.InstancedMesh; r: number[]; base: { p: THREE.Vector3; s: number; q: THREE.Quaternion }[] }[] = [];
  for (const k of rockKinds) {
    const src = meshes[k];
    const g = src.geometry.clone(); g.applyMatrix4(src.matrixWorld);
    g.computeBoundingBox(); const bb = g.boundingBox!; const span = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
    g.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); g.scale(1 / span, 1 / span, 1 / span);
    const im = new THREE.InstancedMesh(g, lamb(src), NR); im.frustumCulled = false;
    const list: { p: THREE.Vector3; s: number; q: THREE.Quaternion; r: number }[] = [];
    for (let i = 0; i < NR; i++) {
      const r = 0.2 * Math.pow(8000 / 0.2, rand());
      const a = rand() * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r;
      const s = r * (0.008 + rand() * 0.02);
      list.push({ p: new THREE.Vector3(x, ground(x, z) - s * 0.25, z), s, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * 6.3, 0)), r });
    }
    list.sort((p, q) => p.r - q.r);
    const m4 = new THREE.Matrix4();
    list.forEach((it, i) => { m4.compose(it.p, it.q, new THREE.Vector3(it.s, it.s, it.s)); im.setMatrixAt(i, m4); });
    scene.add(im);
    rocks.push({ mesh: im, r: list.map((l) => l.r), base: list });
  }
  // a rock the water covers sinks out of sight (its top would poke through the flat water otherwise)
  let rockL = -1;
  const m4r = new THREE.Matrix4(), sv = new THREE.Vector3(), zero = new THREE.Vector3();
  function layRocks() {
    for (const k of rocks) {
      k.base.forEach((it, i) => {
        const under = it.p.y + it.s * 0.4 < rockL;
        m4r.compose(it.p, it.q, under ? zero : sv.setScalar(it.s));
        k.mesh.setMatrixAt(i, m4r);
      });
      k.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  // ---- sights (scale with the lake and sit on its shore)
  const sightGroup = new THREE.Group(); scene.add(sightGroup);
  const sights = new Map<SightId, THREE.Object3D>();
  const wood = new THREE.MeshLambertMaterial({ color: 0x8a6440 }), white = new THREE.MeshLambertMaterial({ color: 0xf4f1ea });
  const red = new THREE.MeshLambertMaterial({ color: 0xb8402f }), dark = new THREE.MeshLambertMaterial({ color: 0x2f3a3c });
  function makeSight(id: SightId): THREE.Object3D {
    const g = new THREE.Group();
    if (id === "jetty" && meshes.pier) {
      const src = meshes.pier; const m = new THREE.Mesh(src.geometry.clone().applyMatrix4(src.matrixWorld), lamb(src));
      m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox!;
      m.geometry.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y - (bb.max.y - bb.min.y) * 0.8, -(bb.min.z + bb.max.z) / 2);
      const len = bb.max.z - bb.min.z; m.scale.setScalar(1 / len); g.add(m);
      g.userData = { size: 0.16, out: 0.5, kind: "pier" };
    } else if (id === "stones") {
      for (let i = 0; i < 7; i++) {
        const k = rocks[i % rocks.length]; if (!k) break;
        const m = new THREE.Mesh(k.mesh.geometry, k.mesh.material); const s = 0.25 + (i % 3) * 0.12;
        m.scale.setScalar(s * 0.35); m.position.set((i - 3) * 0.13, -s * 0.07, Math.sin(i * 2.1) * 0.08); g.add(m);
      }
      g.userData = { size: 0.09, out: 0.0, kind: "shore" };
    } else if (id === "reeds") {
      g.userData = { size: 0.1, out: -0.1, kind: "reeds" };
    } else if (id === "ducks" || id === "heron") {
      const n = id === "ducks" ? 3 : 1;
      for (let i = 0; i < n; i++) {
        const b = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), id === "heron" ? new THREE.MeshLambertMaterial({ color: 0x9aa4aa }) : new THREE.MeshLambertMaterial({ color: 0x6b5a44 }));
        body.scale.set(1, 0.55, 0.7);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), id === "heron" ? white : new THREE.MeshLambertMaterial({ color: 0x2d6b3e }));
        head.position.set(0.42, id === "heron" ? 0.75 : 0.32, 0);
        b.add(body, head); b.position.set(i * 1.3, 0.1, (i % 2) * 0.9); b.scale.setScalar(0.5); g.add(b);
      }
      g.userData = { size: id === "heron" ? 0.012 : 0.011, out: id === "heron" ? 0 : 0.6, kind: id === "heron" ? "shore" : "float" };
    } else if (id === "rowboat" || id === "sailboat") {
      const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), id === "rowboat" ? wood : white);
      hull.scale.set(0.5, 0.13, 0.2); hull.position.y = 0.07; g.add(hull);
      if (id === "sailboat") {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1), wood); mast.position.y = 0.55; g.add(mast);
        const sail = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.012, 0.15, 0), new THREE.Vector3(0.012, 1.0, 0), new THREE.Vector3(0.45, 0.17, 0)]), new THREE.MeshLambertMaterial({ color: 0xfaf6ee, side: THREE.DoubleSide }));
        sail.geometry.computeVertexNormals(); g.add(sail);
      }
      g.userData = { size: id === "rowboat" ? 0.01 : 0.004, out: 0.12, kind: "float" };
    } else if (id === "lighthouse") {
      for (let i = 0; i < 5; i++) {
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.1 - i * 0.012, 0.106 - i * 0.012, 0.16, 16), i % 2 ? red : white);
        seg.position.y = 0.08 + i * 0.16; g.add(seg);
      }
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.09, 12), new THREE.MeshBasicMaterial({ color: 0xfff1b0 })); top.position.y = 0.84; g.add(top);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.09, 12), dark); roof.position.y = 0.93; g.add(roof);
      g.userData = { size: 0.003, out: -0.03, kind: "shore" };
    } else if (id === "island") {
      const mound = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x5d7b3c }));
      mound.scale.set(0.5, 0.08, 0.5); g.add(mound);
      g.userData = { size: 0.08, out: 0.35, kind: "float" };
    }
    return g;
  }

  // ---- cloud and rain
  const cloud = new THREE.Group(); scene.add(cloud);
  const ctex = cloudTexture();
  // a cumulus: puffs in a flattened dome, the lower ones greyer
  const PUFFS: [number, number, number, number][] = [[0, 0.05, 0, 1.05], [-0.42, -0.02, 0.1, 0.8], [0.44, -0.03, -0.05, 0.85], [-0.2, 0.22, -0.08, 0.75], [0.22, 0.2, 0.05, 0.7],
    [-0.7, -0.1, -0.05, 0.6], [0.72, -0.1, 0.08, 0.62], [0.02, -0.16, 0.18, 0.9], [-0.05, 0.36, 0, 0.55]];
  for (const [x, y, z, k] of PUFFS) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ctex, transparent: true, depthWrite: false, fog: false }));
    sp.scale.set(k, k, 1); sp.position.set(x, y, z); sp.userData.base = 0.82 + (y + 0.2) * 0.4; cloud.add(sp);
  }
  const RAIN = 260;
  const rg = new THREE.InstancedBufferGeometry();
  const rq = new THREE.PlaneGeometry(1, 1);
  rg.index = rq.index; rg.setAttribute("position", rq.getAttribute("position"));
  const rs = new Float32Array(RAIN * 4);
  for (let i = 0; i < RAIN; i++) { const a = rand() * Math.PI * 2, d = Math.sqrt(rand()); rs.set([Math.cos(a) * d, Math.sin(a) * d, rand(), 0.7 + rand() * 0.6], i * 4); }
  rg.setAttribute("aR", new THREE.InstancedBufferAttribute(rs, 4)); rg.instanceCount = RAIN;
  const RU = { uTime: U.uTime, uCloud: { value: new THREE.Vector4() }, uFall: { value: 1 }, uOn: { value: 0.3 }, uL: U.uL };
  const rain = new THREE.Mesh(rg, new THREE.ShaderMaterial({
    uniforms: RU, transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec4 aR; uniform float uTime, uFall, uOn, uL; uniform vec4 uCloud; varying float vA;
      void main(){
        float k = fract(aR.z + uTime * aR.w * .9);
        vec3 c = vec3(uCloud.x + aR.x * uCloud.w * .55, mix(uCloud.y, uL, k), uCloud.z + aR.y * uCloud.w * .35);
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 p = c + right * position.x * uFall * .005 + vec3(0., position.y * uFall * .16, 0.);
        vA = step(aR.w - .7, uOn * .6) * .32;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,
    fragmentShader: "varying float vA; void main(){ if (vA <= 0.) discard; gl_FragColor = vec4(.86,.93,1.,vA); }",
  }));
  rain.frustumCulled = false; scene.add(rain);

  // ---------------------------------------------------------------- state and loop
  let W = 0.6, Wto = 0.6, zoomK = 1, zoomTo = 1, yaw = 0, rainRate = 0.3, stormOn = false, stormK = 0;
  let w = 0, h = 0;
  const raycaster = new THREE.Raycaster();
  let ripI = 0;
  const now = () => performance.now() / 1000;
  const t0 = now();
  function addRipple(x: number, z: number, big: boolean) {
    rip[ripI].set(x, z, now() - t0, (big ? 0.07 : 0.035) * Math.max(0.6, W) * (0.7 + Math.random() * 0.6));
    ripI = (ripI + 1) % 16;
  }
  // where each sight sits and how big it is, in lake widths
  const SIGHT: Record<SightId, { at: number; size: number; r: number; float?: boolean }> = {
    stones: { at: 2.4, size: 0.05, r: 1.0 }, reeds: { at: 0.9, size: 0.1, r: 1.0 }, jetty: { at: 1.35, size: 0.11, r: 1.0 },
    ducks: { at: 1.9, size: 0.022, r: 0.72, float: true }, rowboat: { at: 1.05, size: 0.03, r: 0.6, float: true },
    heron: { at: 2.95, size: 0.03, r: 1.0 }, island: { at: 3.7, size: 0.09, r: 0.42, float: true },
    sailboat: { at: 4.4, size: 0.018, r: 0.55, float: true }, lighthouse: { at: 5.3, size: 0.012, r: 1.02 },
  };
  function placeSights() {
    const L = waterLevel(W);
    for (const [id, o] of sights) {
      const d = SIGHT[id], a = d.at, sr = shoreAt(a, L), size = d.size * W;
      let rr = sr * d.r;
      if (id === "jetty") rr = sr - size * 0.42;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      o.position.set(x, d.float || id === "jetty" ? L : Math.max(L, ground(x, z)), z);
      o.scale.setScalar(size);
      o.rotation.y = -a + Math.PI / 2;
      o.visible = id !== "reeds";
    }
  }
  function setSights(ids: SightId[]) {
    for (const id of ids) if (!sights.has(id)) { const o = makeSight(id); sights.set(id, o); sightGroup.add(o); }
    for (const [id, o] of sights) if (!ids.includes(id)) { sightGroup.remove(o); sights.delete(id); }
    placeSights();
  }

  function frame() {
    const t = now() - t0;
    const dtW = Math.min(1, 0.05);
    W += (Wto - W) * dtW;
    zoomK += (zoomTo - zoomK) * 0.12;
    stormK += ((stormOn ? 1 : 0) - stormK) * 0.04;
    const L = waterLevel(W);
    const D = Math.max(1.6, W * 1.9 + 0.8) * zoomK;
    const pitch = 0.92 - Math.min(0.12, Math.log10(1 + W) * 0.03);
    const tgt = new THREE.Vector3(0, L, -W * 0.06);
    camera.position.set(tgt.x + Math.sin(yaw) * Math.cos(pitch) * D, tgt.y + Math.sin(pitch) * D, tgt.z + Math.cos(yaw) * Math.cos(pitch) * D);
    camera.lookAt(tgt);
    camera.near = D * 0.02; camera.far = D * 40; camera.updateProjectionMatrix();
    sky.position.copy(camera.position); sky.scale.setScalar(D * 30);
    U.uL.value = L; U.uW.value = W; U.uCamD.value = D; U.uTime.value = t; U.uStorm.value = stormK; U.uCam.value.copy(camera.position);
    const sky0 = new THREE.Color("#7fb0d8").lerp(new THREE.Color("#5a6f86"), stormK * 0.6);
    SKY.copy(sky0); HAZE.copy(new THREE.Color("#c9dbe0").lerp(new THREE.Color("#a8b6c0"), stormK * 0.6));
    renderer.setClearColor(HAZE);
    // cloud over the lake, a little towards the back, growing with it
    const cs = Math.max(0.8, W * 0.34) * (1 + stormK * 0.3);
    cloud.position.set(-W * 0.05, L + cs * 0.75 + 0.3, -W * 0.1);
    cloud.scale.set(cs, cs, cs);
    cloud.children.forEach((c, i) => { (c as THREE.Sprite).material.color.setScalar(Math.min(1, c.userData.base) * (1 - stormK * 0.45)); c.position.x = PUFFS[i][0] + Math.sin(t * 0.3 + i) * 0.02; });
    U.uCloud.value.set(cloud.position.x, cloud.position.z, cs * 0.75);
    RU.uCloud.value.set(cloud.position.x, cloud.position.y - cs * 0.2, cloud.position.z, cs);
    RU.uFall.value = cs; RU.uOn.value = Math.min(1, 0.25 + Math.log10(1 + rainRate) * 0.12 + stormK * 0.6);
    // raindrop rings on the water under the cloud
    if (Math.random() < 0.12 + stormK * 0.5) {
      const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * cs * 0.5;
      addRipple(cloud.position.x + Math.cos(a) * d, cloud.position.z + Math.sin(a) * d * 0.7, false);
    }
    // impostors and rocks: draw only what reaches the screen's distance
    const far = D * 7.5;
    ig.instanceCount = countWithin(far);
    for (const k of rocks) { let n = 0; while (n < k.r.length && k.r[n] < far) n++; k.mesh.count = n; }
    if (Math.abs(L - rockL) > Math.max(0.002, L * 0.02)) { rockL = L; layRocks(); }
    // sights drift with the shore; bob on the water
    if (sights.size) {
      placeSights();
      for (const [id, o] of sights) if (SIGHT[id].float) o.position.y += Math.sin(t * 1.6 + o.position.x) * 0.002 * W;
    }
    renderer.render(scene, camera);
  }

  // frame-time watch: only ever lowers the resolution (never a material swap mid-game)
  let raf = 0, last = 0, slowSince = 0;
  const loop = (ms: number) => {
    raf = requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = last ? ms - last : 16; last = ms;
    if (dt > 40 && dt < 400) {
      if (!slowSince) slowSince = ms;
      else if (ms - slowSince > 3000 && ratio > 0.8) { ratio = Math.max(0.8, ratio - 0.25); renderer.setPixelRatio(ratio); slowSince = 0; host.onSlow?.(tier > 0 ? ((tier - 1) as Tier) : 0); }
    } else slowSince = 0;
    frame();
  };

  function resize() {
    w = root.clientWidth || 1; h = root.clientHeight || 1;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(root);

  // input: tap = rain; drag turns the valley; wheel and pinch zoom
  const ptrs = new Map<number, { x: number; y: number; sx: number; sy: number; t: number }>();
  let pinch0 = 0, zoom0 = 1;
  const onDown = (e: PointerEvent) => {
    canvas.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoomTo; }
  };
  const onMove = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) zoomTo = clampZoom(zoom0 * (pinch0 / d)); return; }
    if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 10) yaw -= dx * 0.005;
  };
  const onUp = (e: PointerEvent) => {
    const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId);
    if (!p || ptrs.size) { if (ptrs.size < 2) pinch0 = 0; return; }
    if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < 10 && performance.now() - p.t < 600) host.onTap(e.clientX, e.clientY);
  };
  const clampZoom = (z: number) => Math.min(2.6, Math.max(0.45, z));
  const onWheel = (e: WheelEvent) => { e.preventDefault(); zoomTo = clampZoom(zoomTo * Math.exp(e.deltaY * 0.0012)); };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", (e) => { ptrs.delete(e.pointerId); pinch0 = 0; });
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // warm the shaders before the first visible frame
  frame();
  await renderer.compileAsync(scene, camera).catch(() => undefined);
  raf = requestAnimationFrame(loop);

  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const v2 = new THREE.Vector2(), hit = new THREE.Vector3();
  return {
    setWidth(w2, jump) { Wto = w2; if (jump) W = w2; },
    splash(x, y, big) {
      const r = canvas.getBoundingClientRect();
      v2.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(v2, camera);
      plane.constant = -waterLevel(W);
      if (raycaster.ray.intersectPlane(plane, hit) && ground(hit.x, hit.z) < waterLevel(W)) addRipple(hit.x, hit.z, !!big);
      else { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * W * 0.25; addRipple(cloud.position.x + Math.cos(a) * d, cloud.position.z + Math.sin(a) * d, !!big); }
    },
    setRain(n) { rainRate = n; },
    setStorm(on) { stormOn = on; },
    setSights,
    zoom(f) { zoomTo = clampZoom(zoomTo * f); },
    cloudAt() {
      const p = cloud.position.clone().project(camera);
      const e = cloud.position.clone().add(new THREE.Vector3(cloud.scale.x * 0.8, 0, 0)).project(camera);
      return { x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h, r: Math.abs(e.x - p.x) * 0.5 * w };
    },
    resize,
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect();
      scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); const mt = m.material as THREE.Material | THREE.Material[] | undefined; if (Array.isArray(mt)) mt.forEach((x) => x.dispose()); else mt?.dispose(); });
      [tImp, tGrass, tMud, tSand, tCanopy, ctex].forEach((t) => t.dispose());
      releaseGL(renderer);
      canvas.remove();
    },
  };
}
