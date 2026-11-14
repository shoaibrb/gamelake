import * as THREE from "three";
import { edgeTable as ET, triTable as TT } from "three/examples/jsm/objects/MarchingCubes.js";

const edgeTable = ET as unknown as Int32Array, triTable = TT as unknown as Int32Array;

/**
 * The runners' bodies: one smooth, seamless skinned mesh per runner instead of separate limbs.
 * The shape is a signed-distance "clay" model (capsules and spheres for the pelvis, torso, shoulders, neck,
 * head, arms and legs, blended where they join so elbows, knees, shoulders and the neck flow into each
 * other), turned into triangles once with marching cubes and shared by every runner. Each vertex is
 * weighted to the joints nearest to it, so the existing joints (hips, torso, head, shoulders, elbows,
 * hips, knees) bend it like a single body. Each vertex also records whether it is skin, shirt or trousers,
 * so a runner's colours are just a colour attribute.
 */

export type Joints = {
  hips: THREE.Vector3; shoulderL: THREE.Vector3; shoulderR: THREE.Vector3; elbowL: THREE.Vector3; elbowR: THREE.Vector3;
  handL: THREE.Vector3; handR: THREE.Vector3; hipL: THREE.Vector3; hipR: THREE.Vector3; kneeL: THREE.Vector3; kneeR: THREE.Vector3;
  ankleL: THREE.Vector3; ankleR: THREE.Vector3; head: THREE.Vector3;
};
/** Bone order used by skinIndex: hips, torso, head, upper arm L, forearm L, upper arm R, forearm R, thigh L, shin L, thigh R, shin R. */
export const BONES = ["hips", "torso", "head", "aL", "eL", "aR", "eR", "lL", "kL", "lR", "kR"] as const;
const BONE_UPPER_L = 3, BONE_UPPER_R = 5;
/** Regions: 0 skin, 1 shirt, 2 trousers. */
type Part = { a: THREE.Vector3; b: THREE.Vector3; r: number; r2: number; m: number; ix: number; iy: number; iz: number; bx: number; by: number; bz: number; l2: number; bone: number; region: number };

const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
/** Distance to a (possibly tapered, possibly squashed) capsule; plain numbers, it runs a few million times. */
function capsule(px: number, py: number, pz: number, q: Part) {
  const tx = (px - q.a.x) * q.ix, ty = (py - q.a.y) * q.iy, tz = (pz - q.a.z) * q.iz;
  const h = q.l2 > 0 ? Math.max(0, Math.min(1, (tx * q.bx + ty * q.by + tz * q.bz) / q.l2)) : 0;
  const dx = tx - q.bx * h, dy = ty - q.by * h, dz = tz - q.bz * h;
  return (Math.sqrt(dx * dx + dy * dy + dz * dz) - (q.r + (q.r2 - q.r) * h)) * q.m;
}

let cache: { geo: THREE.BufferGeometry; key: string } | null = null;

export function bodyGeometry(j: Joints): THREE.BufferGeometry {
  const key = JSON.stringify(j);
  if (cache && cache.key === key) return cache.geo;
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const one = V(1, 1, 1);
  const P = (a: THREE.Vector3, b: THREE.Vector3, r: number, bone: number, region: number, s = one, r2 = r): Part => {
    const bx = (b.x - a.x) / s.x, by = (b.y - a.y) / s.y, bz = (b.z - a.z) / s.z;
    return { a, b, r, r2, m: Math.min(s.x, s.y, s.z), ix: 1 / s.x, iy: 1 / s.y, iz: 1 / s.z, bx, by, bz, l2: bx * bx + by * by + bz * bz, bone, region };
  };
  const lerp = (a: THREE.Vector3, b: THREE.Vector3, t: number) => a.clone().lerp(b, t);
  const hy = j.hips.y, sy = j.shoulderL.y;
  const parts: Part[] = [
    /* 0 pelvis */ P(V(-0.12, hy - 0.02, 0), V(0.12, hy - 0.02, 0), 0.15, 0, 2, V(1, 1, 0.84)),
    /* 1 waist */ P(V(0, hy + 0.06, 0), V(0, hy + 0.3, 0), 0.19, 1, 1, V(1.1, 1, 0.8)),
    /* 2 chest */ P(V(0, hy + 0.3, 0), V(0, sy - 0.15, 0), 0.21, 1, 1, V(1.14, 1, 0.8)),
    /* 3 shoulders */ P(V(-0.19, sy - 0.05, 0), V(0.19, sy - 0.05, 0), 0.12, 1, 1, V(1, 1, 0.86)),
    /* 4 neck */ P(V(0, sy, 0.01), V(0, j.head.y - 0.17, 0.01), 0.07, 2, 0),
    /* 5 head */ P(j.head, j.head, 0.245, 2, 0, V(0.97, 1.04, 1)),
    /* 6 nose */ P(V(0, j.head.y - 0.03, -0.235), V(0, j.head.y - 0.03, -0.235), 0.035, 2, 0),
  ];
  const groups: { ids: number[]; k: number }[] = [{ ids: [0, 1, 2, 3, 4], k: 0.08 }, { ids: [4, 5, 6], k: 0.04 }];
  for (const [S, E, H, ba, be] of [[j.shoulderL, j.elbowL, j.handL, 3, 4], [j.shoulderR, j.elbowR, j.handR, 5, 6]] as const) {
    const i = parts.length;
    const dir = H.clone().sub(E).normalize();
    parts.push(
      P(S, lerp(S, E, 0.55), 0.088, ba, 1, one, 0.082), // short sleeve
      P(lerp(S, E, 0.5), E, 0.066, ba, 0, one, 0.06), // upper arm
      P(E, H, 0.058, be, 0, one, 0.05), // forearm
      P(H.clone().addScaledVector(dir, 0.04), H.clone().addScaledVector(dir, 0.06), 0.062, be, 0, V(1, 1, 0.75)), // hand
    );
    groups.push({ ids: [3, i, i + 1, i + 2, i + 3], k: 0.05 });
  }
  for (const [Hp, K, A, bl, bk] of [[j.hipL, j.kneeL, j.ankleL, 7, 8], [j.hipR, j.kneeR, j.ankleR, 9, 10]] as const) {
    const i = parts.length;
    parts.push(
      P(Hp.clone().add(V(0, 0.04, 0)), K, 0.105, bl, 2, one, 0.085), // thigh
      P(K, A, 0.083, bk, 2, one, 0.072), // shin (trousers to the ankle)
    );
    groups.push({ ids: [0, i, i + 1], k: 0.05 });
  }
  const dist = new Float32Array(parts.length);
  const sdf = (x: number, y: number, z: number) => {
    for (let i = 0; i < parts.length; i++) dist[i] = capsule(x, y, z, parts[i]);
    let d = Infinity;
    for (const g of groups) {
      let v = dist[g.ids[0]];
      for (let k = 1; k < g.ids.length; k++) v = smin(v, dist[g.ids[k]], g.k);
      d = Math.min(d, v);
    }
    return d;
  };

  // sample the field on a grid
  const step = 0.02, x0 = -0.8, y0 = -0.05, z0 = -0.4;
  const nx = Math.ceil(1.6 / step) + 1, ny = Math.ceil((j.head.y + 0.4 - y0) / step) + 1, nz = Math.ceil(0.8 / step) + 1;
  const field = new Float32Array(nx * ny * nz);
  // a coarse pass first: far from the surface the coarse value is good enough (only its sign matters there)
  const C = 4, cx = Math.ceil(nx / C) + 1, cy = Math.ceil(ny / C) + 1, cz = Math.ceil(nz / C) + 1;
  const coarse = new Float32Array(cx * cy * cz);
  for (let z = 0; z < cz; z++) for (let y = 0; y < cy; y++) for (let x = 0; x < cx; x++) coarse[x + cx * (y + cy * z)] = sdf(x0 + x * C * step, y0 + y * C * step, z0 + z * C * step);
  const far = C * step * 1.2;
  for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const c = coarse[Math.round(x / C) + cx * (Math.round(y / C) + cy * Math.round(z / C))];
    field[x + nx * (y + ny * z)] = Math.abs(c) > far ? c : sdf(x0 + x * step, y0 + y * step, z0 + z * step);
  }

  // marching cubes (welded: one vertex per crossed grid edge)
  const verts: number[] = [], idx: number[] = [];
  const edgeVert = new Map<number, number>();
  const corner = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  const edges = [[0, 1], [1, 2], [3, 2], [0, 3], [4, 5], [5, 6], [7, 6], [4, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const gi = (x: number, y: number, z: number) => x + nx * (y + ny * z);
  const ev: number[] = new Array(12);
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    let ci = 0;
    for (let c = 0; c < 8; c++) if (field[gi(x + corner[c][0], y + corner[c][1], z + corner[c][2])] > 0) ci |= 1 << c;
    const bits = edgeTable[ci];
    if (!bits) continue;
    for (let e = 0; e < 12; e++) {
      if (!(bits & (1 << e))) continue;
      const [ca, cb] = edges[e];
      const ax = x + corner[ca][0], ay = y + corner[ca][1], az = z + corner[ca][2];
      const bx = x + corner[cb][0], by = y + corner[cb][1], bz = z + corner[cb][2];
      const ia = gi(ax, ay, az), ib = gi(bx, by, bz);
      const k = Math.min(ia, ib) * 3 + (ax !== bx ? 0 : ay !== by ? 1 : 2);
      let vi = edgeVert.get(k);
      if (vi === undefined) {
        const fa = field[ia], fb = field[ib], t = fa / (fa - fb);
        vi = verts.length / 3;
        verts.push(x0 + (ax + (bx - ax) * t) * step, y0 + (ay + (by - ay) * t) * step, z0 + (az + (bz - az) * t) * step);
        edgeVert.set(k, vi);
      }
      ev[e] = vi;
    }
    const o = ci << 4;
    for (let i = 0; triTable[o + i] !== -1; i += 3) idx.push(ev[triTable[o + i]], ev[triTable[o + i + 1]], ev[triTable[o + i + 2]]);
  }

  // per vertex: normal from the field, skin weights from the nearest parts, region from the nearest part
  const n = verts.length / 3;
  const normals = new Float32Array(n * 3), sIdx = new Uint16Array(n * 4), sW = new Float32Array(n * 4), region = new Float32Array(n);
  const e = 0.004;
  for (let i = 0; i < n; i++) {
    const vx = verts[i * 3], vy = verts[i * 3 + 1], vz = verts[i * 3 + 2];
    // the field's gradient, from the vertex and three neighbours (it points outwards: used for the winding)
    const d0 = sdf(vx, vy, vz);
    const gx = sdf(vx + e, vy, vz) - d0, gy = sdf(vx, vy + e, vz) - d0, gz = sdf(vx, vy, vz + e) - d0;
    const gl = Math.hypot(gx, gy, gz) || 1;
    normals[i * 3] = gx / gl; normals[i * 3 + 1] = gy / gl; normals[i * 3 + 2] = gz / gl;
    sdf(vx, vy, vz);
    let best = 0;
    for (let k = 1; k < parts.length; k++) if (dist[k] < dist[best]) best = k;
    // clean lines between clothes and skin: the shirt ends at the waist line and halfway down the upper arm
    const pb = parts[best];
    if (best <= 3) region[i] = vy > hy + 0.065 ? 1 : 2;
    else if (pb.region !== 2 && pb.bone !== 2 && (pb.bone === BONE_UPPER_L || pb.bone === BONE_UPPER_R)) {
      const S = pb.bone === BONE_UPPER_L ? j.shoulderL : j.shoulderR, E = pb.bone === BONE_UPPER_L ? j.elbowL : j.elbowR;
      const ex = E.x - S.x, ey = E.y - S.y, ez = E.z - S.z;
      const t = ((vx - S.x) * ex + (vy - S.y) * ey + (vz - S.z) * ez) / (ex * ex + ey * ey + ez * ez);
      region[i] = t < 0.5 ? 1 : 0;
    } else region[i] = pb.region;
    const w = new Array(BONES.length).fill(0);
    for (let k = 0; k < parts.length; k++) w[parts[k].bone] += Math.exp(-(dist[k] - dist[best]) / 0.03);
    const top = w.map((v, b) => [v, b]).sort((a, b) => b[0] - a[0]).slice(0, 4);
    const sum = top.reduce((s, t) => s + t[0], 0);
    top.forEach(([v, b], k) => { sIdx[i * 4 + k] = b; sW[i * 4 + k] = v / sum; });
  }
  // keep every triangle facing outwards (the field's gradient)
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
    const ux = verts[b] - verts[a], uy = verts[b + 1] - verts[a + 1], uz = verts[b + 2] - verts[a + 2];
    const wx = verts[c] - verts[a], wy = verts[c + 1] - verts[a + 1], wz = verts[c + 2] - verts[a + 2];
    const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx;
    if (cx * normals[a] + cy * normals[a + 1] + cz * normals[a + 2] < 0) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geo.setAttribute("skinIndex", new THREE.BufferAttribute(sIdx, 4));
  geo.setAttribute("skinWeight", new THREE.BufferAttribute(sW, 4));
  geo.setAttribute("region", new THREE.BufferAttribute(region, 1));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  cache = { geo, key };
  return geo;
}

/** A runner's copy of the body with its own colours (skin, shirt, trousers). */
export function coloredBody(base: THREE.BufferGeometry, skin: string, shirt: string, pants: string) {
  const g = base.clone();
  const reg = base.getAttribute("region") as THREE.BufferAttribute;
  const cols = [new THREE.Color(skin), new THREE.Color(shirt), new THREE.Color(pants)];
  const c = new Float32Array(reg.count * 3);
  for (let i = 0; i < reg.count; i++) { const k = cols[reg.getX(i)]; c[i * 3] = k.r; c[i * 3 + 1] = k.g; c[i * 3 + 2] = k.b; }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return g;
}
