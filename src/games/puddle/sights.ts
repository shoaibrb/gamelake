/**
 * The bought sights that are built in code (stepping stones, reeds, ducks, heron, island): each one merged mesh with
 * vertex colours, about 1 unit across. Local axes as placeSights lays them: +x along the shore, +z inland, -z out into
 * the lake, y = 0 the waterline. Imported only by valley.ts.
 */
import * as THREE from "three";
import { build, P, SPH, SPH_LO, CONE, CYL, type Part, type V3 } from "./creatures";

const H = Math.PI / 2;
const ROCK = (() => {
  // a lumpy stone: an icosahedron pushed in and out by a fixed noise of its own position (the same on every visit)
  const g = new THREE.IcosahedronGeometry(1, 2);
  const p = g.getAttribute("position");
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = Math.sin(v.x * 3.1 + 1.3) * Math.sin(v.y * 2.7 + 0.4) * Math.sin(v.z * 3.7 + 2.1);
    v.multiplyScalar(1 + 0.16 * n + 0.05 * Math.sin(v.x * 9 + v.z * 7));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
})();
const BLOB = new THREE.IcosahedronGeometry(1, 1);

/** a thin rod from a to b (in the x-y plane of z) */
function rod(a: V3, b: V3, r: number, c: number): Part {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz).normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return P(CYL, c, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [r, len, r], [e.x, e.y, e.z]);
}
/** a cone from its foot a to its tip b */
function spike(a: V3, b: V3, r: number, c: number, flat = 1): Part {
  const pt = rod(a, b, r, c);
  return { ...pt, g: CONE, s: [r, pt.s![1], r * flat] };
}

let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

function stones(): Part[] {
  // a path of flat stones from the bank out into the water, each with a dark wet rim at the waterline
  const out: Part[] = [];
  const greys = [0x8f918a, 0x9c978a, 0x83877f, 0xa39d8e, 0x8a8c84, 0x969486];
  for (let i = 0; i < 6; i++) {
    const z = 0.12 - i * 0.19, x = (i % 2 ? 0.08 : -0.07) + (i === 3 ? 0.03 : 0);
    const s = 0.11 - i * 0.005;
    out.push(P(ROCK, greys[i], [x, 0.012, z], [s * 1.15, 0.055, s], [0, i * 1.3, 0]));
    out.push(P(SPH_LO, 0x4f4d45, [x, -0.004, z], [s * 1.22, 0.014, s * 1.07], [0, i * 1.3, 0]));
  }
  return out;
}

function reeds(): Part[] {
  // a reed bed along the bank: green and straw-coloured blades, leaves and a few cattails, standing in the shallows
  seed = 7;
  const out: Part[] = [];
  const greens = [0x6f8a3a, 0x5d7a33, 0x7d9442, 0x8a9a4a, 0xa89c60, 0x5a7230];
  for (let i = 0; i < 56; i++) {
    const x = (rnd() + rnd() - 1) * 0.55, z = -0.22 + rnd() * 0.3, h = 0.45 + rnd() * 0.55;
    const lx = (rnd() - 0.5) * 0.18, lz = (rnd() - 0.5) * 0.12;
    out.push(spike([x, -0.04, z], [x + lx, h, z + lz], 0.011 + rnd() * 0.006, greens[i % greens.length]));
  }
  for (let i = 0; i < 18; i++) {
    // leaves: long flat blades bending out
    const x = (rnd() - 0.5) * 0.9, z = -0.15 + rnd() * 0.22, a = rnd() * 6.28, r = 0.22 + rnd() * 0.2;
    out.push(spike([x, -0.02, z], [x + Math.cos(a) * r * 0.6, 0.25 + rnd() * 0.25, z + Math.sin(a) * r * 0.4], 0.03, greens[(i + 2) % greens.length], 0.12));
  }
  for (let i = 0; i < 9; i++) {
    const x = (rnd() - 0.5) * 0.8, z = -0.18 + rnd() * 0.2, h = 0.7 + rnd() * 0.35, lx = (rnd() - 0.5) * 0.08;
    out.push(rod([x, -0.04, z], [x + lx, h, z], 0.007, 0x6c8a3a));
    out.push(P(CYL, 0x5a3520, [x + lx * 0.92, h - 0.12, z], [0.026, 0.15, 0.026]));
    out.push(P(SPH_LO, 0x5a3520, [x + lx * 0.92, h - 0.045, z], [0.026, 0.02, 0.026]));
    out.push(P(SPH_LO, 0x5a3520, [x + lx * 0.92, h - 0.195, z], [0.026, 0.02, 0.026]));
    out.push(spike([x + lx * 0.92, h - 0.04, z], [x + lx, h + 0.06, z], 0.005, 0x8a7a50));
  }
  return out;
}

function duck(x: number, z: number, turn: number, drake: boolean): Part[] {
  // a mallard on the water, facing +x before `turn`
  const body = drake ? 0xbab4a8 : 0xa07c56, back = drake ? 0x8a8072 : 0x7e5e3e, head = drake ? 0x1d5a36 : 0x7a5a3c;
  const c = Math.cos(turn), s = Math.sin(turn);
  const at = (px: number, py: number, pz: number): V3 => [x + px * c - pz * s, py, z + px * s + pz * c];
  const parts: Part[] = [
    P(SPH, body, at(0, 0.05, 0), [0.24, 0.1, 0.13], [0, -turn, 0]),
    P(SPH, back, at(-0.05, 0.1, 0), [0.17, 0.05, 0.11], [0, -turn, 0]),
    P(SPH, drake ? 0x6b3a26 : body, at(0.15, 0.07, 0), [0.1, 0.085, 0.1], [0, -turn, 0]),
    P(CONE, drake ? 0x1c1c1c : back, at(-0.25, 0.1, 0), [0.05, 0.12, 0.05], [0, -turn, H + 0.4]),
    P(SPH, head, at(0.2, 0.2, 0), [0.075, 0.068, 0.062], [0, -turn, 0]),
    P(CYL, head, at(0.18, 0.13, 0), [0.04, 0.1, 0.04], [0, -turn, -0.2]),
    P(SPH_LO, drake ? 0xd9b23a : 0xc48a3a, at(0.29, 0.19, 0), [0.06, 0.015, 0.03], [0, -turn, 0]),
    P(SPH_LO, 0x111111, at(0.24, 0.22, 0.05), [0.012, 0.012, 0.012]),
    P(SPH_LO, 0x111111, at(0.24, 0.22, -0.05), [0.012, 0.012, 0.012]),
  ];
  if (drake) parts.push(P(CYL, 0xf2f0ea, at(0.18, 0.135, 0), [0.043, 0.012, 0.043]));
  return parts;
}

function heron(): Part[] {
  // a grey heron wading in the shallows: long legs, grey back, white S-neck, black crest and a dagger beak
  const leg = 0xb59a5a, grey = 0xa9b1b5, dark = 0x737c80, white = 0xeeeeea, black = 0x1b1d1f;
  const z = -0.12;
  const n: V3[] = [[0.16, 0.6, z], [0.24, 0.74, z], [0.2, 0.86, z], [0.27, 0.95, z]];
  return [
    rod([-0.01, -0.06, z + 0.035], [0.0, 0.42, z + 0.03], 0.011, leg),
    rod([0.03, -0.06, z - 0.04], [0.02, 0.42, z - 0.03], 0.011, leg),
    P(SPH, grey, [0, 0.5, z], [0.24, 0.12, 0.115], [0, 0, 0.42]),
    P(SPH, dark, [-0.05, 0.53, z], [0.19, 0.07, 0.122], [0, 0, 0.42]),
    P(CONE, dark, [-0.22, 0.42, z], [0.05, 0.16, 0.05], [0, 0, H + 0.42]),
    P(SPH, white, [0.12, 0.56, z], [0.09, 0.09, 0.085]),
    rod(n[0], n[1], 0.036, white),
    rod(n[1], n[2], 0.034, white),
    rod(n[2], n[3], 0.032, white),
    P(SPH_LO, white, n[1], [0.036, 0.036, 0.036]),
    P(SPH_LO, white, n[2], [0.034, 0.034, 0.034]),
    rod([0.25, 0.73, z + 0.03], [0.21, 0.85, z + 0.025], 0.008, black),
    P(SPH, white, [0.3, 0.965, z], [0.062, 0.046, 0.042]),
    P(SPH, black, [0.29, 0.99, z], [0.055, 0.016, 0.044]),
    spike([0.26, 0.985, z], [0.11, 0.995, z], 0.012, black),
    spike([0.34, 0.96, z], [0.53, 0.945, z], 0.016, 0xe0a52a),
    P(SPH_LO, 0xf2c23a, [0.33, 0.975, z + 0.036], [0.01, 0.01, 0.008]),
    P(SPH_LO, 0xf2c23a, [0.33, 0.975, z - 0.036], [0.01, 0.01, 0.008]),
  ];
}

function island(): Part[] {
  // a wooded island: a sand beach round a grassy rise, rocks on the shore, pines and two round trees
  seed = 11;
  const out: Part[] = [
    P(SPH, 0xb8a77c, [0, -0.02, 0], [0.54, 0.05, 0.5]),
    P(SPH, 0xd8c79a, [0, 0.0, 0], [0.5, 0.045, 0.46]),
    P(ROCK, 0x6e8c3e, [0, 0.02, 0.01], [0.42, 0.12, 0.38]),
    P(ROCK, 0x6a8740, [0.1, 0.07, -0.06], [0.24, 0.1, 0.22], [0, 1, 0]),
    P(ROCK, 0x557030, [-0.14, 0.06, 0.08], [0.2, 0.08, 0.18], [0, 2, 0]),
  ];
  for (const [x, z, s] of [[0.42, 0.18, 0.06], [0.36, 0.26, 0.04], [-0.44, -0.12, 0.05], [-0.1, -0.44, 0.045]] as const)
    out.push(P(ROCK, 0x8d8b82, [x, 0.01, z], [s * 1.3, s * 0.7, s], [0, x * 7, 0]));
  const pine = (x: number, z: number, k: number, y0: number) => {
    out.push(P(CYL, 0x5a4030, [x, y0 + 0.05 * k, z], [0.012 * k, 0.1 * k, 0.012 * k]));
    [[0.1, 0.17, 0.08, 0x3a5a33], [0.08, 0.15, 0.17, 0x42653a], [0.055, 0.12, 0.25, 0x4a6e3f]].forEach(([r, h, y, c]) =>
      out.push(P(CONE, c, [x, y0 + y * k + (h * k) / 2, z], [r * k, h * k, r * k])));
  };
  pine(0.05, -0.08, 1.25, 0.12); pine(-0.12, 0.05, 1.05, 0.1); pine(0.2, 0.08, 0.9, 0.08); pine(-0.02, 0.2, 0.8, 0.07); pine(0.24, -0.18, 0.75, 0.06);
  for (const [x, z, k] of [[-0.25, -0.12, 1], [0.12, 0.25, 0.8]] as const) {
    out.push(P(CYL, 0x5a4030, [x, 0.1 + 0.05 * k, z], [0.014 * k, 0.12 * k, 0.014 * k]));
    for (let i = 0; i < 4; i++)
      out.push(P(BLOB, i % 2 ? 0x5a7a36 : 0x66893c, [x + (rnd() - 0.5) * 0.08 * k, 0.24 * k + rnd() * 0.05 * k, z + (rnd() - 0.5) * 0.08 * k], [0.07 * k, 0.06 * k, 0.07 * k]));
  }
  return out;
}

export function sightGeometry(id: "stones" | "reeds" | "ducks" | "heron" | "island"): THREE.BufferGeometry {
  if (id === "stones") return build(stones());
  if (id === "reeds") return build(reeds());
  if (id === "heron") return build(heron());
  if (id === "island") return build(island());
  return build([...duck(0, 0, 0.3, true), ...duck(0.55, 0.35, -0.2, false), ...duck(-0.5, 0.42, 0.6, true)]);
}
