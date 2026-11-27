/**
 * The valley book's finds, alive in the valley: every bird, fish, animal, plant and thing the player has found is a small
 * low-poly model built here in code (no files to load) and lives where it belongs: fish swim just under the surface, ducks
 * and swans float, gulls and kingfishers circle, deer and crabs stand on the shore. Each model is one merged mesh with
 * vertex colours (flyers add two wings), so 28 finds cost about 40 draw calls. Sizes are in lake widths, like the sights,
 * so they read at every stage and grow big enough to see when the player zooms in. Imported only by valley.ts.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** a slow looping path round (hx, hz): two waves on each axis at unrelated speeds, so it never looks like a circle */
const P0 = new THREE.Vector2(), P1 = new THREE.Vector2(), P2 = new THREE.Vector2();
function wander(t: number, sp: number, ph: number, amp: number, hx: number, hz: number, out: THREE.Vector2) {
  const u = t * sp;
  return out.set(hx + amp * (Math.sin(u + ph) * 0.7 + Math.sin(u * 1.73 + ph * 2.1) * 0.3), hz + amp * (Math.sin(u * 1.31 + ph * 1.7) * 0.7 + Math.cos(u * 2.37 + ph) * 0.3));
}
/** the size things on the shore are drawn at: they grow with the lake, then much more slowly once it is the sea */
export const thingW = (w: number) => (w <= 600 ? w : 600 + (w - 600) * 0.25);

export type V3 = [number, number, number];
export type Part = { g: THREE.BufferGeometry; c: number; p?: V3; s?: V3; r?: V3 };
type Home = "swim" | "float" | "shore" | "air" | "hover" | "deep";
type Spec = { home: Home; size: number; n: number; parts: () => Part[]; wings?: number; sea?: boolean; under?: boolean };

export const SPH = new THREE.SphereGeometry(1, 20, 14);
export const SPH_LO = new THREE.SphereGeometry(1, 8, 6);
export const CONE = new THREE.ConeGeometry(1, 1, 10);
export const CYL = new THREE.CylinderGeometry(1, 1, 1, 10);
const BOX = new THREE.BoxGeometry(1, 1, 1);
const TOR = new THREE.TorusGeometry(1, 0.32, 8, 18);
const DISC = new THREE.CylinderGeometry(1, 1, 1, 18);

export const P = (g: THREE.BufferGeometry, c: number, p: V3 = [0, 0, 0], s: V3 = [1, 1, 1], r: V3 = [0, 0, 0]): Part => ({ g, c, p, s, r });
const H = Math.PI / 2;

/** merge parts into one geometry with a colour per vertex */
export function build(parts: Part[]): THREE.BufferGeometry {
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  const list = parts.map((pt) => {
    const g = pt.g.index ? pt.g.toNonIndexed() : pt.g.clone();
    g.deleteAttribute("uv");
    m.compose(new THREE.Vector3(...(pt.p ?? [0, 0, 0])), q.setFromEuler(new THREE.Euler(...(pt.r ?? [0, 0, 0]))), new THREE.Vector3(...(pt.s ?? [1, 1, 1])));
    g.applyMatrix4(m);
    col.setHex(pt.c).convertSRGBToLinear();
    const n = g.getAttribute("position").count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([col.r, col.g, col.b], i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(a, 3));
    return g;
  });
  return mergeGeometries(list)!;
}

// ---- the parts of each model (≈1 unit long along +x, y = 0 is the waterline or the ground)
const fish = (body: number, belly: number, len = 1): Part[] => [
  P(SPH, body, [0, 0.03, 0], [0.5 * len, 0.15, 0.11]),
  P(SPH, belly, [0.03, -0.03, 0], [0.45 * len, 0.1, 0.095]),
  P(SPH, body, [-0.38 * len, 0.03, 0], [0.2, 0.08, 0.06]),
  // forked tail, dorsal fin and two side fins
  P(CONE, body, [-0.66 * len, 0.09, 0], [0.09, 0.24, 0.02], [0, 0, -H - 0.55]),
  P(CONE, body, [-0.66 * len, -0.03, 0], [0.09, 0.24, 0.02], [0, 0, -H + 0.55]),
  P(CONE, body, [-0.02, 0.18, 0], [0.13, 0.16, 0.015], [0, 0, 0.35]),
  P(CONE, belly, [0.16 * len, -0.04, 0.11], [0.07, 0.14, 0.012], [H * 0.6, 0, 1.2]),
  P(CONE, belly, [0.16 * len, -0.04, -0.11], [0.07, 0.14, 0.012], [-H * 0.6, 0, 1.2]),
  P(SPH_LO, 0xf2f0e6, [0.38 * len, 0.06, 0.075], [0.035, 0.035, 0.02]),
  P(SPH_LO, 0xf2f0e6, [0.38 * len, 0.06, -0.075], [0.035, 0.035, 0.02]),
  P(SPH_LO, 0x0c1012, [0.395 * len, 0.06, 0.088], [0.02, 0.02, 0.012]),
  P(SPH_LO, 0x0c1012, [0.395 * len, 0.06, -0.088], [0.02, 0.02, 0.012]),
];
const floater = (body: number, head: number, beak: number, neck = 0.1, headY = 0.32): Part[] => [
  P(SPH, body, [0, 0.12, 0], [0.5, 0.24, 0.3]),
  P(CONE, body, [-0.48, 0.2, 0], [0.12, 0.25, 0.1], [0, 0, H]),
  P(CYL, head, [0.34, 0.12 + headY / 2, 0], [0.07, headY + neck, 0.07], [0, 0, -0.25]),
  P(SPH, head, [0.42, 0.18 + headY, 0], [0.14, 0.13, 0.12]),
  P(CONE, beak, [0.6, 0.16 + headY, 0], [0.05, 0.16, 0.05], [0, 0, -H]),
  P(SPH_LO, 0x0e1214, [0.48, 0.22 + headY, 0.08], [0.025, 0.025, 0.025]),
  P(SPH_LO, 0x0e1214, [0.48, 0.22 + headY, -0.08], [0.025, 0.025, 0.025]),
];
const flyer = (body: number, breast: number, beak: number): Part[] => [
  P(SPH, body, [0, 0, 0], [0.42, 0.16, 0.16]),
  P(SPH, breast, [0.1, -0.05, 0], [0.26, 0.12, 0.13]),
  P(SPH, body, [0.38, 0.06, 0], [0.14, 0.13, 0.12]),
  P(CONE, beak, [0.56, 0.05, 0], [0.04, 0.16, 0.04], [0, 0, -H]),
  P(CONE, body, [-0.48, 0.02, 0], [0.12, 0.28, 0.04], [0, 0, H]),
];
const wing = (c: number): Part[] => [P(SPH, c, [0, 0, 0.3], [0.2, 0.03, 0.32])];

const SPECS: Record<string, Spec> = {
  // stage 0
  snail: { home: "shore", size: 0.03, n: 1, parts: () => [P(TOR, 0x9a6a3c, [0, 0.18, 0], [0.16, 0.16, 0.22]), P(SPH, 0xc6b79a, [0.1, 0.04, 0], [0.34, 0.06, 0.09]), P(CYL, 0xc6b79a, [0.38, 0.12, 0.04], [0.015, 0.14, 0.015], [0, 0, -0.4]), P(CYL, 0xc6b79a, [0.38, 0.12, -0.04], [0.015, 0.14, 0.015], [0, 0, -0.4])] },
  dragonfly: { home: "hover", size: 0.03, n: 2, wings: 0xdff3ff, parts: () => [P(CYL, 0x1d7fc7, [-0.15, 0, 0], [0.03, 0.75, 0.03], [0, 0, H]), P(SPH, 0x1a5aa0, [0.28, 0, 0], [0.1, 0.08, 0.08]), P(SPH_LO, 0x2a9a6a, [0.38, 0.02, 0.05], [0.05, 0.05, 0.05]), P(SPH_LO, 0x2a9a6a, [0.38, 0.02, -0.05], [0.05, 0.05, 0.05])] },
  pebble: { home: "shore", size: 0.03, n: 3, parts: () => [P(SPH, 0xb9c0c4, [0, 0.06, 0], [0.3, 0.12, 0.22]), P(SPH, 0xe9eef0, [0.06, 0.13, 0.04], [0.08, 0.03, 0.06])] },
  moss: { home: "shore", size: 0.06, n: 2, parts: () => [P(SPH, 0x6b8a3a, [0, 0.03, 0], [0.5, 0.12, 0.42]), P(SPH, 0x88a84a, [0.15, 0.08, 0.1], [0.25, 0.08, 0.2]), P(SPH, 0x557430, [-0.15, 0.06, -0.12], [0.25, 0.08, 0.2])] },
  robin: { home: "shore", size: 0.018, n: 1, parts: () => [...flyer(0x6b4f3a, 0xe2672e, 0x3a2a20), P(CYL, 0x5a3e2a, [0.02, -0.2, 0.05], [0.015, 0.2, 0.015]), P(CYL, 0x5a3e2a, [0.02, -0.2, -0.05], [0.015, 0.2, 0.015])] },
  // stage 1
  tadpole: { under: true, home: "swim", size: 0.02, n: 4, parts: () => [P(SPH, 0x2b2a24, [0.15, 0, 0], [0.22, 0.16, 0.16]), P(SPH, 0x3a382f, [-0.25, 0, 0], [0.32, 0.03, 0.08])] },
  minnow: { under: true, home: "swim", size: 0.03, n: 4, parts: () => fish(0x9fb0a8, 0xeef2ea, 0.9) },
  waterlily: { home: "float", size: 0.05, n: 1, parts: () => [P(DISC, 0x3f7f3a, [0, 0.005, 0], [0.32, 0.01, 0.32]), P(DISC, 0x4d8f44, [0.42, 0.005, 0.2], [0.24, 0.01, 0.24]), P(DISC, 0x3a7334, [-0.35, 0.005, -0.25], [0.26, 0.01, 0.26]), P(SPH, 0xf3b7cf, [0.02, 0.08, 0.02], [0.13, 0.08, 0.13]), P(SPH, 0xffe28a, [0.02, 0.12, 0.02], [0.05, 0.03, 0.05])] },
  kingfisher: { home: "air", size: 0.022, n: 1, wings: 0x1b8fc4, parts: () => flyer(0x1576b0, 0xe48a3a, 0x1a1a1a) },
  newt: { home: "shore", size: 0.02, n: 1, parts: () => [P(SPH, 0x5a4a2e, [0, 0.05, 0], [0.4, 0.07, 0.09]), P(SPH, 0xe26a26, [0, 0.02, 0], [0.36, 0.04, 0.08]), P(CONE, 0x5a4a2e, [-0.55, 0.05, 0], [0.06, 0.4, 0.03], [0, 0, H]), P(SPH, 0x5a4a2e, [0.42, 0.06, 0], [0.1, 0.06, 0.08])] },
  cattail: { home: "shore", size: 0.06, n: 2, parts: () => [-0.2, 0, 0.18, -0.08, 0.1].flatMap((x, i) => [P(CYL, 0x6c8a3a, [x, 0.5 + i * 0.05, (i % 2) * 0.1 - 0.05], [0.015, 1 + i * 0.1, 0.015]), P(CYL, 0x6a3f22, [x, 0.9 + i * 0.1, (i % 2) * 0.1 - 0.05], [0.05, 0.22, 0.05])]) },
  // stage 2
  trout: { under: true, home: "swim", size: 0.03, n: 2, parts: () => fish(0x7c8350, 0xe9c9a2) },
  mallard: { home: "float", size: 0.022, n: 2, parts: () => floater(0x8a6a48, 0x1f6b3a, 0xe2b23a, 0, 0.2) },
  otter: { home: "swim", size: 0.032, n: 1, parts: () => [P(SPH, 0x5a3e28, [0, 0.03, 0], [0.5, 0.1, 0.14]), P(SPH, 0x6a4a30, [0.48, 0.12, 0], [0.13, 0.12, 0.12]), P(SPH, 0xbfa88a, [0.58, 0.1, 0], [0.06, 0.05, 0.07]), P(CONE, 0x5a3e28, [-0.6, 0.03, 0], [0.06, 0.3, 0.06], [0, 0, H])] },
  bottle: { home: "float", size: 0.03, n: 1, parts: () => [P(CYL, 0x3f8a52, [0, 0.06, 0], [0.12, 0.5, 0.12], [0, 0, H]), P(CYL, 0x3f8a52, [0.34, 0.06, 0], [0.05, 0.18, 0.05], [0, 0, H]), P(CYL, 0x7a5a3a, [0.45, 0.06, 0], [0.05, 0.05, 0.05], [0, 0, H])] },
  willow: { home: "shore", size: 0.13, n: 1, parts: () => [
    P(CYL, 0x6a5440, [0, 0.32, 0], [0.045, 0.64, 0.045]), P(CYL, 0x6a5440, [0.09, 0.62, 0.02], [0.022, 0.3, 0.022], [0, 0, -0.7]), P(CYL, 0x6a5440, [-0.08, 0.64, -0.03], [0.022, 0.28, 0.022], [0.3, 0, 0.7]),
    // a crown of small leaf clumps, lighter on top
    ...Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, d = i < 4 ? 0.06 : 0.2 + (i % 3) * 0.04, y = i < 4 ? 0.9 : 0.78 - (i % 2) * 0.05, r = 0.13 + (i % 3) * 0.02; return P(SPH, [0xa9cf6c, 0x9bc461, 0xb5d77c, 0x8fba58][i % 4], [Math.cos(a) * d, y, Math.sin(a) * d], [r, r * 0.7, r]); }),
    // the hanging curtain: thin leaf ribbons falling from the crown's rim, turned along it
    ...Array.from({ length: 40 }, (_, i) => { const a = i * 0.157 + (i % 2) * 0.08, d = 0.3 + (i % 3) * 0.03, l = 0.34 + (i % 5) * 0.06; return P(BOX, [0xa4cb66, 0x92bf58, 0xbad97f][i % 3], [Math.cos(a) * d, 0.76 - l / 2, Math.sin(a) * d], [0.05, l, 0.006], [0, -a + Math.PI / 2, 0]); }),
  ] },
  beaver: { home: "shore", size: 0.032, n: 1, parts: () => [P(SPH, 0x6a4a2e, [0, 0.16, 0], [0.42, 0.18, 0.2]), P(SPH, 0x6a4a2e, [0.4, 0.2, 0], [0.13, 0.12, 0.12]), P(BOX, 0xf0e6c8, [0.52, 0.14, 0], [0.04, 0.06, 0.06]), P(BOX, 0x3a2a1e, [-0.55, 0.06, 0], [0.32, 0.03, 0.16])] },
  // stage 3
  pike: { under: true, home: "swim", size: 0.045, n: 1, parts: () => fish(0x5c7438, 0xd8d6a6, 1.25) },
  swan: { home: "float", size: 0.034, n: 2, parts: () => floater(0xf6f4ee, 0xf6f4ee, 0xe2782a, 0.25, 0.42) },
  deer: { home: "shore", size: 0.036, n: 1, parts: () => [P(SPH, 0xa07048, [0, 0.62, 0], [0.4, 0.18, 0.16]), ...[[0.28, 0.08], [0.28, -0.08], [-0.28, 0.08], [-0.28, -0.08]].map(([x, z]) => P(CYL, 0x8a5e3c, [x, 0.3, z], [0.03, 0.6, 0.03])), P(CYL, 0xa07048, [0.38, 0.82, 0], [0.06, 0.34, 0.06], [0, 0, -0.5]), P(SPH, 0xa07048, [0.5, 0.98, 0], [0.13, 0.08, 0.08]), P(SPH, 0xf2ece0, [-0.4, 0.66, 0], [0.06, 0.06, 0.06]), P(CYL, 0x6a5038, [0.46, 1.12, 0.05], [0.012, 0.22, 0.012], [0.3, 0, 0.2]), P(CYL, 0x6a5038, [0.46, 1.12, -0.05], [0.012, 0.22, 0.012], [-0.3, 0, 0.2])] },
  anchor: { home: "shore", size: 0.05, n: 1, parts: () => [P(BOX, 0x4a5258, [0, 0.4, 0], [0.06, 0.8, 0.06]), P(TOR, 0x4a5258, [0, 0.86, 0], [0.08, 0.08, 0.08]), P(BOX, 0x4a5258, [0, 0.7, 0], [0.3, 0.05, 0.05]), P(TOR, 0x4a5258, [0, 0.16, 0], [0.26, 0.26, 0.26], [0, 0, Math.PI])] },
  salmon: { under: true, home: "swim", size: 0.035, n: 2, parts: () => fish(0x9a7a72, 0xe4936f) },
  // stage 4: the sea
  gull: { home: "air", size: 0.05, n: 2, wings: 0x9aa4ac, sea: true, parts: () => flyer(0xf4f4f0, 0xffffff, 0xe0a63a) },
  seal: { home: "swim", size: 0.06, n: 1, sea: true, parts: () => [P(SPH, 0x6f7a82, [0, 0.04, 0], [0.5, 0.13, 0.16]), P(SPH, 0x7d8890, [0.48, 0.12, 0], [0.13, 0.12, 0.12]), P(CONE, 0x5c666e, [-0.56, 0.03, 0], [0.12, 0.2, 0.03], [0, 0, H])] },
  crab: { home: "shore", size: 0.035, n: 2, sea: true, parts: () => [P(SPH, 0xc8402a, [0, 0.12, 0], [0.3, 0.1, 0.24]), ...[-0.15, 0, 0.15].flatMap((x) => [P(CYL, 0xa8331f, [x, 0.06, 0.28], [0.02, 0.22, 0.02], [H * 0.8, 0, 0]), P(CYL, 0xa8331f, [x, 0.06, -0.28], [0.02, 0.22, 0.02], [-H * 0.8, 0, 0])]), P(SPH, 0xd84c32, [0.32, 0.14, 0.2], [0.1, 0.06, 0.07]), P(SPH, 0xd84c32, [0.32, 0.14, -0.2], [0.1, 0.06, 0.07])] },
  kelp: { home: "float", size: 0.08, n: 2, sea: true, parts: () => [
    ...Array.from({ length: 9 }, (_, i) => { const a = i * 0.7, d = 0.08 + (i % 3) * 0.1; return P(SPH, [0x6b6a26, 0x7a7a2e, 0x5e5c22][i % 3], [Math.cos(a) * d, 0.006, Math.sin(a) * d], [0.3, 0.012, 0.1], [0, -a, 0]); }),
    ...Array.from({ length: 6 }, (_, i) => P(SPH_LO, 0x8a7a34, [Math.cos(i * 1.1) * 0.2, 0.02, Math.sin(i * 1.1) * 0.2], [0.035, 0.03, 0.035])),
  ] },
  message: { home: "float", size: 0.03, n: 1, sea: true, parts: () => [P(CYL, 0xb9e2d6, [0, 0.06, 0], [0.12, 0.5, 0.12], [0, 0, H]), P(CYL, 0xf4ead0, [0, 0.06, 0], [0.07, 0.4, 0.07], [0, 0, H]), P(CYL, 0x7a5a3a, [0.3, 0.06, 0], [0.05, 0.08, 0.05], [0, 0, H])] },
  whale: { under: true, home: "deep", size: 0.22, n: 1, sea: true, parts: () => [P(SPH, 0x3a4a5c, [0, 0, 0], [0.5, 0.15, 0.17]), P(SPH, 0xc9d2d6, [0.05, -0.06, 0], [0.42, 0.09, 0.14]), P(BOX, 0x34424f, [-0.55, 0.02, 0.1], [0.14, 0.02, 0.2], [0, 0.5, 0]), P(BOX, 0x34424f, [-0.55, 0.02, -0.1], [0.14, 0.02, 0.2], [0, -0.5, 0])] },
};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 100000) / 100000;
}

type One = { id: string; o: THREE.Object3D; spec: Spec; a: number; k: number; ph: number; wl?: THREE.Object3D; wr?: THREE.Object3D };

export type Field = {
  /** shore distance along angle a at water level L */
  shoreAt: (a: number, L: number) => number;
  ground: (x: number, z: number) => number;
  /** the angle that looks out to sea */
  seaAngle: number;
};

export function makeCreatures(scene: THREE.Scene, field: Field) {
  const group = new THREE.Group();
  scene.add(group);
  const solid = new THREE.MeshLambertMaterial({ vertexColors: true });
  // fish live under the water's surface, which is an opaque mesh: they are painted over the water (no depth test, drawn
  // right after the land) and tinted towards the water's colour the deeper they swim, with light dancing over them
  const uWater = { value: new THREE.Color(0.13, 0.36, 0.4) }, uNear = { value: 0 }, uT = { value: 0 };
  const under = new THREE.ShaderMaterial({
    uniforms: { uWater, uNear, uT },
    vertexColors: true, depthTest: false, depthWrite: false, transparent: false,
    blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `varying vec3 vC; varying vec3 vN; varying vec3 vP;
      void main(){ vC = color; vN = normalize(normalMatrix * normal); vec4 w = modelMatrix * vec4(position, 1.); vP = position + modelMatrix[3].xyz / max(length(modelMatrix[0].xyz), 1e-4);
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uWater; uniform float uNear, uT; varying vec3 vC; varying vec3 vN; varying vec3 vP;
      void main(){
        float lam = .55 + .45 * max(dot(normalize(vN), normalize(vec3(.3, 1., .2))), 0.);
        vec3 c = vC * lam;
        // caustics: thin bright lines of light moving across the fish
        float k = sin(vP.x * 9. + uT * 1.7) * sin(vP.z * 8. - uT * 1.3) + sin((vP.x + vP.z) * 13. + uT * 2.1) * .5;
        c += vec3(.16, .2, .18) * smoothstep(.9, 1.4, k);
        c = mix(c, uWater, .38);
        gl_FragColor = vec4(c, .86 * uNear);
        #include <colorspace_fragment>
      }`,
  });

  const geos = new Map<string, THREE.BufferGeometry>();
  const wingGeo = new Map<number, THREE.BufferGeometry>();
  const live: One[] = [];
  const have = new Set<string>();
  const shoreCache = new Map<string, { L: number; r: number }>();

  function add(id: string) {
    const spec = SPECS[id];
    if (!spec || have.has(id)) return;
    have.add(id);
    if (!geos.has(id)) geos.set(id, build(spec.parts()));
    const wet = !!spec.under;
    for (let i = 0; i < spec.n; i++) {
      const g = new THREE.Group();
      const m = new THREE.Mesh(geos.get(id)!, wet ? under : solid);
      m.renderOrder = wet ? -0.5 : 0;
      g.add(m);
      const one: One = { id, o: g, spec, a: 0, k: 0, ph: hash(id + i) * Math.PI * 2 };
      if (spec.wings !== undefined) {
        if (!wingGeo.has(spec.wings)) wingGeo.set(spec.wings, build(wing(spec.wings)));
        const wg = wingGeo.get(spec.wings)!;
        one.wl = new THREE.Mesh(wg, solid); one.wr = new THREE.Mesh(wg, solid); one.wr.scale.z = -1;
        one.wl.position.set(0.05, 0.08, 0.08); one.wr.position.set(0.05, 0.08, -0.08);
        g.add(one.wl, one.wr);
      }
      // a home angle per find (sea ones face the open sea), and a distance factor
      const h = hash(id + "#" + i);
      one.a = spec.sea ? field.seaAngle + (h - 0.5) * 1.4 : h * Math.PI * 2;
      one.k = 0.35 + hash(id + "k" + i) * 0.4;
      group.add(g);
      live.push(one);
    }
  }

  function shore(one: One, L: number, a = one.a) {
    const key = one.id + a;
    const c = shoreCache.get(key);
    if (c && Math.abs(c.L - L) <= Math.max(1e-4, L * 0.01)) return c.r;
    const r = field.shoreAt(a, L);
    shoreCache.set(key, { L, r });
    return r;
  }

  return {
    set(ids: string[]) { for (const id of ids) add(id); },
    update(t: number, W: number, L: number, sea: number, near = 1) {
      uNear.value = near; uT.value = t;
      uWater.value.setRGB(0.13 + (0.04 - 0.13) * sea, 0.36 + (0.22 - 0.36) * sea, 0.4 + (0.34 - 0.4) * sea);
      for (const one of live) {
        const { spec, o } = one;
        o.visible = !spec.under || near > 0.01;
        const s = spec.size * (spec.sea ? W : thingW(W));
        o.scale.setScalar(s);
        const ph = one.ph, home = spec.home;
        // the open sea has no shore to measure: sea things keep to a ring round the middle there
        const sr = spec.sea && sea > 0.5 ? W * 0.5 : shore(one, L);
        if (home === "swim" || home === "float" || home === "deep") {
          // each wanders round its own spot in the water on a slow looping path (no orbit round the middle), facing where it goes
          const hr = sr * (home === "deep" ? 0.5 : one.k), amp = sr * (home === "float" ? 0.03 : home === "deep" ? 0.22 : 0.2);
          const sp = (home === "float" ? 0.05 : home === "deep" ? 0.07 : 0.22) * (0.7 + one.k * 0.6);
          const hx = Math.cos(one.a) * hr, hz = Math.sin(one.a) * hr;
          wander(t, sp, ph, amp, hx, hz, P0); wander(t + 0.05, sp, ph, amp, hx, hz, P1);
          o.position.set(P0.x, L, P0.y);
          o.rotation.y = Math.atan2(-(P1.y - P0.y), P1.x - P0.x) + (home === "swim" ? Math.sin(t * 5 + ph) * 0.12 : 0);
          if (home === "float") o.position.y = L + Math.sin(t * 1.7 + ph) * 0.004 * s;
          else if (home === "deep") {
            // the whale comes up to breathe now and then
            const up = Math.max(0, Math.sin(t * 0.25 + ph));
            o.position.y = L - s * 0.18 + up * s * 0.16;
          } else o.position.y = spec.under ? L - s * (0.16 + one.k * 0.25) : L + 0.004 * s;
        } else if (home === "shore") {
          // once the lake is the sea, the open water has no shore: everything on land moves round to the coast
          const a = sea > 0.5 ? field.seaAngle + Math.PI + (one.a / (Math.PI * 2) - 0.5) * 2.4 : one.a;
          const r = (sea > 0.5 ? Math.min(shore(one, L, a), W * 0.62) : sr) + s * (0.25 + one.k * 0.5);
          const x = Math.cos(a) * r, z = Math.sin(a) * r;
          o.position.set(x, Math.max(L, field.ground(x, z)) - s * 0.02, z);
          o.rotation.y = -a + Math.PI + Math.sin(t * 0.4 + ph) * 0.3;
          if (one.id === "crab") { o.position.x += Math.sin(t * 1.3 + ph) * s * 0.4; o.rotation.y = -a; }
          if (one.id === "robin") o.position.y += Math.max(0, Math.sin(t * 5 + ph)) * s * 0.15;
        } else if (home === "air") {
          // birds loop over their stretch of water and shore, banking into the turns
          const hr = sr * (0.35 + one.k * 0.4), hx = Math.cos(one.a) * hr, hz = Math.sin(one.a) * hr;
          const sp = 0.16 * (0.7 + one.k * 0.6), amp = sr * 0.35;
          wander(t, sp, ph, amp, hx, hz, P0); wander(t + 0.05, sp, ph, amp, hx, hz, P1); wander(t + 0.1, sp, ph, amp, hx, hz, P2);
          o.position.set(P0.x, L + W * (one.id === "kingfisher" ? 0.05 : 0.14) + Math.sin(t + ph) * s * 0.4, P0.y);
          const h1 = Math.atan2(-(P1.y - P0.y), P1.x - P0.x), h2 = Math.atan2(-(P2.y - P1.y), P2.x - P1.x);
          let turn = h2 - h1; turn -= Math.round(turn / (Math.PI * 2)) * Math.PI * 2;
          o.rotation.set(0, h1, Math.max(-0.6, Math.min(0.6, -turn * 6)));
          const f = Math.sin(t * 9 + ph) * 0.7;
          if (one.wl && one.wr) { one.wl.rotation.x = f; one.wr.rotation.x = -f; }
        } else if (home === "hover") {
          // dragonflies dart about near their reed bed and hang still between darts
          const hr = sr * 0.95, hx = Math.cos(one.a) * hr, hz = Math.sin(one.a) * hr;
          const step = Math.floor(t * 0.7 + ph), f = t * 0.7 + ph - step, k = f < 0.25 ? f / 0.25 : 1;
          const r0 = hash(one.id + step), r1 = hash(one.id + (step + 1)), q0 = hash(one.id + "q" + step), q1 = hash(one.id + "q" + (step + 1));
          const ax = (r0 - 0.5) * s * 4, az = (q0 - 0.5) * s * 4, bx = (r1 - 0.5) * s * 4, bz = (q1 - 0.5) * s * 4;
          const e = k * k * (3 - 2 * k);
          o.position.set(hx + ax + (bx - ax) * e, L + s * (1.2 + Math.sin(t * 3 + ph) * 0.15), hz + az + (bz - az) * e);
          o.rotation.y = Math.atan2(-(bz - az), bx - ax);
          const fl = Math.sin(t * 40 + ph) * 0.35;
          if (one.wl && one.wr) { one.wl.rotation.x = fl; one.wr.rotation.x = -fl; }
        }
      }
    },
    dispose() {
      geos.forEach((g) => g.dispose()); wingGeo.forEach((g) => g.dispose());
      solid.dispose(); under.dispose();
    },
  };
}
