/**
 * Midnight Circuit's city (playtest, `?playtest=env`): real buildings round the whole circuit instead of the drawn
 * window blocks. The facades are baked in Blender from the CC0 Poly Haven modular kits (urban apartments, factory
 * brick) and a modelled glass curtain wall: colour + window mask (alpha) and a normal map per style, 12 m × 12 m
 * frames holding two upper floors (rows tile up), the ground floor and the crown (public/drift/city/, sources in
 * SOURCES.md, packed by the city pack script). In the game every building is a few quads with
 * those textures, so a whole city is a handful of draw calls; each window lights up (or not) from a hash of its
 * module, floor and building, shops glow on the street, offices light by floor.
 *
 * Layout: a street wall of apartments and lofts facing the track on both sides (a pavement in front), a taller
 * second row behind, the infield and the blocks round it filled street by street, and a ring of office towers
 * on the skyline. Everything keeps clear of the walls, the grandstands and every other building.
 *
 * Sakura City (23 Nov 2026, Shoaib: "this map's finalized, move to sakura") uses the same city in daylight
 * (`look: "day"`): pale Tokyo walls (white tile, cream, light concrete), windows of glass that mirror the sky with
 * curtains and blinds here and there instead of lights, shops with warm interiors, Japanese shop signs instead of
 * neon, no red beacons.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rng } from "./kit";
import type { Quality } from "./quality";
import type { Track } from "./track";

/** Night (Midnight Circuit: lit windows, neon) or day (Sakura City: sunlit glass, painted signs). */
export type CityLook = "night" | "day";
/** Daylight wall colours per style: a Tokyo street's white tile, cream, light concrete and a few soft tints. */
const DAY_TINTS: Record<StyleId, number[]> = {
  apt: [0xf7f2ea, 0xece2d2, 0xdcd8d1, 0xf0ddd2, 0xd7dfe3, 0xe8e6df],
  loft: [0xf3ede4, 0xe4d6c8, 0xd2cbc2],
  office: [0xffffff, 0xe8eff6, 0xdbe4ec],
};

type StyleId = "apt" | "loft" | "office";
type Style = {
  /** Crown (parapet) height in the frame, metres. */
  crown: number;
  /** Window cells across one 12 m tile (3 m modules; offices light two 1.5 m bays together, or towers speckle). */
  cells: number;
  /** Plaster / brick / glass tints, multiplied in per building. */
  tints: number[];
  /** Share of upper windows lit. */
  lit: number;
};
const STYLES: Record<StyleId, Style> = {
  apt: { crown: 0.85, cells: 4, tints: [0xf2e6da, 0xd8c8c0, 0xc9d2dc, 0xe8d2b8, 0xb9b4c8], lit: 0.42 },
  loft: { crown: 0.35, cells: 4, tints: [0xffffff, 0xe6d6cc, 0xd0c4c0], lit: 0.38 },
  office: { crown: 0.85, cells: 4, tints: [0xffffff, 0xdfe8f2, 0xe8e4f0], lit: 0.45 },
};
/** Frame rows (metres in the 12 m frame): upper floors 0–6, ground 6.2–9.2, crown from 9.4. */
const UPPER = 0;
const GROUND = 6.2;
const CROWN = 9.4;
const FLOOR = 3;
/** Pull band edges in a little so mipmaps never reach the next band. */
const INSET = 0.04;

type Building = { style: StyleId; x: number; z: number; yaw: number; w: number; d: number; floors: number; seed: number; tint: number; far?: boolean; front?: boolean };

/** Distance from (x, z) to the track's centre line, from a coarse grid of the samples. */
function nearTrack(T: Track) {
  const C = 24;
  const grid = new Map<string, number[]>();
  T.S.forEach((p, i) => {
    const k = `${Math.floor(p.x / C)},${Math.floor(p.z / C)}`;
    const a = grid.get(k);
    if (a) a.push(i);
    else grid.set(k, [i]);
  });
  return (x: number, z: number, reach: number) => {
    let best = Infinity;
    const r = Math.ceil(reach / C);
    const cx = Math.floor(x / C);
    const cz = Math.floor(z / C);
    for (let i = -r; i <= r; i++)
      for (let j = -r; j <= r; j++) {
        const a = grid.get(`${cx + i},${cz + j}`);
        if (a) for (const k of a) best = Math.min(best, Math.hypot(T.S[k].x - x, T.S[k].z - z));
      }
    return best;
  };
}

/** The footprint's corners (x, z), counter-clockwise. */
function corners(b: { x: number; z: number; yaw: number; w: number; d: number }) {
  const c = Math.cos(b.yaw);
  const s = Math.sin(b.yaw);
  const out: [number, number][] = [];
  for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const lx = (u * b.w) / 2;
    const lz = (v * b.d) / 2;
    out.push([b.x + lx * c + lz * s, b.z - lx * s + lz * c]);
  }
  return out;
}

/** Separating-axis test for two footprints, with a gap. */
function overlaps(a: [number, number][], b: [number, number][]) {
  for (const poly of [a, b])
    for (let i = 0; i < 4; i++) {
      const [x1, z1] = poly[i];
      const [x2, z2] = poly[(i + 1) % 4];
      const nx = z2 - z1;
      const nz = x1 - x2;
      let amin = Infinity, amax = -Infinity, bmin = Infinity, bmax = -Infinity;
      for (const [x, z] of a) { const p = x * nx + z * nz; amin = Math.min(amin, p); amax = Math.max(amax, p); }
      for (const [x, z] of b) { const p = x * nx + z * nz; bmin = Math.min(bmin, p); bmax = Math.max(bmax, p); }
      if (amax < bmin || bmax < amin) return false;
    }
  return true;
}

/** Lay the city out: street walls, second rows, infill blocks and the skyline. */
function layout(T: Track, stands: THREE.Box3[], q: Quality, look: CityLook) {
  const rand = rng(2077);
  const dist = nearTrack(T);
  const placed: { b: Building; poly: [number, number][] }[] = [];
  const pick = <V>(a: V[]) => a[Math.floor(rand() * a.length)];
  const fits = (b: Building, clearance: number) => {
    const poly = corners(b);
    // corners, edge middles and the centre must all be clear of the walls
    const pts: [number, number][] = [...poly, [b.x, b.z]];
    for (let i = 0; i < 4; i++) pts.push([(poly[i][0] + poly[(i + 1) % 4][0]) / 2, (poly[i][1] + poly[(i + 1) % 4][1]) / 2]);
    for (const [x, z] of pts) if (dist(x, z, T.wall + clearance + 30) < T.wall + clearance) return null;
    for (const s of stands) if (b.x > s.min.x - b.w && b.x < s.max.x + b.w && b.z > s.min.z - b.w && b.z < s.max.z + b.w) return null;
    // a gap of ~1 m between neighbours reads as a party wall; grow the test boxes a touch for that
    const grown = corners({ ...b, w: b.w + 0.8, d: b.d + 0.8 });
    for (const o of placed) if (overlaps(grown, o.poly)) return null;
    return poly;
  };
  const add = (b: Building, clearance: number) => {
    const poly = fits(b, clearance);
    if (!poly) return false;
    placed.push({ b, poly });
    return true;
  };
  const mk = (style: StyleId, x: number, z: number, yaw: number, w: number, d: number, floors: number, extra?: Partial<Building>): Building => ({
    style, x, z, yaw, w, d, floors, seed: Math.floor(rand() * 9973), tint: pick(look === "day" ? DAY_TINTS[style] : STYLES[style].tints), ...extra,
  });
  const n = T.S.length;
  // street walls: buildings shoulder to shoulder along both sides, fronts facing the track over a pavement
  const rows: { off: number; floors: [number, number]; d: number[] }[] = [
    { off: 8, floors: [3, 7], d: [12, 15, 18] },
    { off: 34, floors: [6, 12], d: [15, 18, 21] },
  ];
  rows.forEach((row, ri) => {
    for (const side of [-1, 1]) {
      let i = Math.floor(rand() * 20);
      while (i < n) {
        const w = pick([12, 15, 18, 21, 24]);
        const d = pick(row.d);
        const p = T.S[i];
        const off = T.wall + row.off + rand() * 3 + d / 2;
        const x = p.x + p.nx * side * off;
        const z = p.z + p.nz * side * off;
        // local +z points away from the track, so the front face (-z) faces it
        const yaw = Math.atan2(p.nx * side, p.nz * side);
        // by day few factory lofts (Tokyo streets); Midnight's numbers stay exactly as approved
        const day = look === "day";
        const style: StyleId = ri === 0 ? (rand() < (day ? 0.88 : 0.62) ? "apt" : "loft") : rand() < 0.3 ? "office" : rand() < (day ? 0.9 : 0.65) ? "apt" : "loft";
        const floors = row.floors[0] + Math.floor(rand() * (row.floors[1] - row.floors[0] + 1));
        let ok = add(mk(style, x, z, yaw, w, d, style === "office" ? floors + 4 : floors, { front: ri === 0 }), row.off - 1);
        // tight bends: try a narrower one before leaving a gap
        if (!ok && w > 12) ok = add(mk(style, x, z, yaw, 12, d, floors, { front: ri === 0 }), row.off - 1);
        i += Math.round(ok ? w + 1 + rand() * 2 : 6);
      }
    }
  });
  // infill: blocks across the infield and round the outside, taller the further from the track
  const xs = T.S.map((p) => p.x);
  const zs = T.S.map((p) => p.z);
  const minX = Math.min(...xs) - 160, maxX = Math.max(...xs) + 160;
  const minZ = Math.min(...zs) - 160, maxZ = Math.max(...zs) + 160;
  const want = q === 0 ? 70 : q === 1 ? 120 : 170;
  for (let tries = 0, made = 0; tries < want * 30 && made < want; tries++) {
    const x = minX + rand() * (maxX - minX);
    const z = minZ + rand() * (maxZ - minZ);
    const dd = dist(x, z, 200);
    if (dd < T.wall + 50) continue;
    // line the block up with the nearest stretch of track, as streets would
    let bi = 0, bd = Infinity;
    for (let k = 0; k < n; k += 4) {
      const e = Math.hypot(T.S[k].x - x, T.S[k].z - z);
      if (e < bd) { bd = e; bi = k; }
    }
    const yaw = Math.atan2(T.S[bi].nx, T.S[bi].nz) + (rand() < 0.5 ? 0 : Math.PI / 2);
    const far = dd > 140;
    const style: StyleId = far ? (rand() < 0.75 ? "office" : "apt") : rand() < 0.25 ? "office" : rand() < (look === "day" ? 0.88 : 0.6) ? "apt" : "loft";
    const tall = Math.min(1, (dd - 40) / 160);
    const floors = style === "office" ? 10 + Math.floor(rand() * (14 + 26 * tall)) : 4 + Math.floor(rand() * (5 + 6 * tall));
    const w = style === "office" ? pick([18, 24, 30]) : pick([12, 15, 18, 24]);
    const d = style === "office" ? pick([18, 24, 30]) : pick([12, 15, 18]);
    if (add(mk(style, x, z, yaw, w, d, floors, { far: dd > 260 }), 40)) made++;
  }
  return placed.map((p) => p.b);
}

/** One building's walls, crown and roof as quads (position, normal, uv, seed). */
function buildingGeo(b: Building, st: Style, uvs: { ground: [number, number]; crown: [number, number] }) {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], seed: number[] = [];
  const H = b.floors * FLOOR;
  const c = Math.cos(b.yaw);
  const s = Math.sin(b.yaw);
  const W = (lx: number, lz: number): [number, number] => [b.x + lx * c + lz * s, b.z - lx * s + lz * c];
  const quad = (a: [number, number], bb: [number, number], y0: number, y1: number, u0: number, u1: number, v0: number, v1: number, nx: number, nz: number) => {
    const P = [[a[0], y0, a[1]], [bb[0], y0, bb[1]], [bb[0], y1, bb[1]], [a[0], y1, a[1]]];
    const U = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
    for (const k of [0, 1, 2, 0, 2, 3]) {
      pos.push(...P[k]);
      nor.push(nx, 0, nz);
      uv.push(...U[k]);
      seed.push(b.seed);
    }
  };
  const hw = b.w / 2, hd = b.d / 2;
  // each face runs left to right as seen from outside (so windows aren't mirrored and the quads face out):
  // front (-z, the track side), left (-x), back (+z), right (+x)
  const faces: [[number, number], [number, number], number][] = [
    [[hw, -hd], [-hw, -hd], b.w],
    [[-hw, -hd], [-hw, hd], b.d],
    [[-hw, hd], [hw, hd], b.w],
    [[hw, hd], [hw, -hd], b.d],
  ];
  const r = rng(b.seed);
  for (const [la, lb, L] of faces) {
    const a = W(la[0], la[1]);
    const e = W(lb[0], lb[1]);
    const nx = -(e[1] - a[1]) / L;
    const nz = (e[0] - a[0]) / L;
    // start on a module boundary so windows never cut at a corner; every face its own offset
    const u0 = Math.floor(r() * 4) / 4;
    const u1 = u0 + L / 12;
    quad(a, e, 0, FLOOR, u0, u1, uvs.ground[0], uvs.ground[1], nx, nz);
    for (let f = 1; f < b.floors; f += 2) {
      const y0 = f * FLOOR;
      const y1 = Math.min(y0 + 2 * FLOOR, H);
      quad(a, e, y0, y1, u0, u1, (UPPER + INSET) / 12, (UPPER + (y1 - y0) - INSET) / 12, nx, nz);
    }
    quad(a, e, H, H + st.crown, u0, u1, uvs.crown[0], uvs.crown[1], nx, nz);
  }
  // roof, just under the parapet's top; uv points at the crown band's flat colour
  const ry = H + st.crown * 0.55;
  const rc = [W(-hw, -hd), W(hw, -hd), W(hw, hd), W(-hw, hd)];
  for (const k of [0, 2, 1, 0, 3, 2]) {
    pos.push(rc[k][0], ry, rc[k][1]);
    nor.push(0, 1, 0);
    uv.push(0.5, uvs.crown[1] + 0.02);
    seed.push(-1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
  const col = new THREE.Color(b.tint);
  const cols = new Float32Array(pos.length);
  for (let i = 0; i < cols.length; i += 3) col.toArray(cols, i);
  g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  return g;
}

/**
 * Daylight facades: the window mask turns into glass that mirrors the sky (low roughness, a little metal), tinted
 * per window from the same exact hash as at night: most are blue-grey glass, some show drawn curtains or white
 * blinds, a few stand open (dark). Shop fronts on the street show a warm, softly lit interior. Far away a window
 * fades to the street's average (no sparkle as the camera moves).
 */
function dayFacade(m: THREE.MeshStandardMaterial, st: Style, office: boolean, fog: boolean) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCells = { value: st.cells };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aSeed;\nflat varying float vSeed;\nvarying float vWY;\nvarying vec2 vFU;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSeed = aSeed;\nvWY = (modelMatrix * vec4(transformed, 1.0)).y;\nvFU = uv;");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uCells;
flat varying float vSeed;
varying float vWY;
varying vec2 vFU;
float h31(ivec3 c, uint salt) {
  uvec3 v = uvec3(c) * uvec3(1597334677u, 3812015801u, 2798796415u) + salt;
  uint h = (v.x ^ v.y ^ v.z) * 1664525u + 1013904223u;
  h ^= h >> 16; h *= 2246822519u; h ^= h >> 13;
  return float(h >> 8) / 16777216.0;
}
float gGlass;`,
      )
      // after the colour map and the building's tint: windows become glass, curtains or blinds
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
gGlass = 0.0;
{
  float glass = diffuseColor.a;
  diffuseColor.a = 1.0;
  // the bakes are brick: keep their light and shade (courses, sills, recesses) but carry it on the pale tint, so a
  // wall reads as the small cladding tiles and plaster of a Tokyo street instead of a red-brick tenement
  if (vSeed >= 0.0) {
    vec3 tint = max(vColor, vec3(0.05));
    float L = dot(diffuseColor.rgb / tint, vec3(0.299, 0.587, 0.114));
    diffuseColor.rgb = tint * clamp(0.74 + (L - 0.3) * 1.15, 0.3, 1.05);
  }
  if (vSeed >= 0.0 && glass > 0.02) {
    float fx = vFU.x * uCells;
    ivec3 cell = ivec3(int(floor(fx)), int(floor(vWY / 3.0)), int(vSeed + 0.5));
    float h = h31(cell, 0u);
    float h2 = h31(cell, 7919u);
    float far = smoothstep(0.35, 0.9, max(fwidth(fx), fwidth(vWY / 3.0)));
    h = mix(h, 0.5, far);
    h2 = mix(h2, 0.5, far);
    float shop = step(vWY, 3.0);
    // blue-grey glass, a little lighter or darker per window
    vec3 c = mix(vec3(0.16, 0.22, 0.29), vec3(0.24, 0.31, 0.38), h2);
    float mirror = 1.0;
    ${office
      ? "c = mix(c, vec3(0.30, 0.40, 0.48), 0.5);"
      : `if (h < 0.22) { c = mix(vec3(0.86, 0.80, 0.70), vec3(0.93, 0.74, 0.72), step(0.6, h2)); mirror = 0.25; } // curtains
    else if (h < 0.34) { c = vec3(0.90, 0.91, 0.90); mirror = 0.35; } // white blinds
    else if (h > 0.94) { c = vec3(0.05, 0.06, 0.07); mirror = 0.6; } // open, dark inside`}
    // shop fronts: a warm, lit interior behind the glass
    c = mix(c, mix(vec3(0.95, 0.82, 0.62), vec3(0.98, 0.93, 0.84), h2), shop * 0.85);
    mirror = mix(mirror, 0.45, shop);
    diffuseColor.rgb = mix(diffuseColor.rgb, c, glass);
    roughnessFactor = mix(roughnessFactor, 0.08, glass * mirror);
    gGlass = glass * mirror;
  }
}`,
      )
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0.35, gGlass);")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
// shops are lit inside even by day
if (vSeed >= 0.0) totalEmissiveRadiance += diffuseColor.rgb * 0.18 * step(vWY, 3.0) * (1.0 - gGlass);`,
      );
  };
  m.customProgramCacheKey = () => `cityday2-${office ? "o" : "r"}-${st.cells}-${fog ? 1 : 0}`;
  return m;
}

/**
 * The facade material: colour × the building's tint, the baked normal map, and the windows lit from the mask in
 * the colour map's alpha. A window's light is chosen by a hash of (module across, floor, building seed).
 */
function facadeMaterial(st: Style, map: THREE.Texture, normalMap: THREE.Texture, office: boolean, fog: boolean, look: CityLook = "night") {
  const m = new THREE.MeshStandardMaterial({ map, normalMap, vertexColors: true, roughness: 0.82, metalness: 0, envMapIntensity: look === "day" ? 0.8 : 0.45, fog });
  if (look === "day") return dayFacade(m, st, office, fog);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uCells = { value: st.cells };
    sh.uniforms.uLit = { value: st.lit };
    sh.vertexShader = sh.vertexShader
      // the seed goes over flat (never interpolated): a float seed varied by rounding inside one window, and the hash
      // blew that up into per-pixel static that shimmered as the camera moved (Shoaib, 23 Nov 2026)
      .replace("#include <common>", "#include <common>\nattribute float aSeed;\nflat varying float vSeed;\nvarying float vWY;\nvarying vec2 vFU;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvSeed = aSeed;\nvWY = (modelMatrix * vec4(transformed, 1.0)).y;\nvFU = uv;");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uCells;
uniform float uLit;
flat varying float vSeed;
varying float vWY;
varying vec2 vFU;
// integer hash of (column, floor, building): exact, so a window is one light from edge to edge
float h31(ivec3 c, uint salt) {
  uvec3 v = uvec3(c) * uvec3(1597334677u, 3812015801u, 2798796415u) + salt;
  uint h = (v.x ^ v.y ^ v.z) * 1664525u + 1013904223u;
  h ^= h >> 16; h *= 2246822519u; h ^= h >> 13;
  return float(h >> 8) / 16777216.0;
}`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
{
  float glass = diffuseColor.a;
  diffuseColor.a = 1.0;
  if (vSeed >= 0.0 && glass > 0.02) {
    float fx = vFU.x * uCells;
    int cx = int(floor(fx));
    int cy = int(floor(vWY / 3.0));
    float shop = step(vWY, 3.0);
    ivec3 cell = ivec3(cx, cy, int(vSeed + 0.5));
    float h = h31(cell, 0u);
    float h2 = h31(cell, 7919u);
    ${office
      ? "float on = step(h31(ivec3(0, cy, cell.z), 104729u), uLit) * step(h, 0.72);"
      : "float on = step(h, mix(uLit, 0.85, shop));"}
    // far away a pixel spans several windows: fade each window's own on/off into the street's average glow,
    // so distant facades hold steady instead of sparkling as the car moves
    float far = smoothstep(0.35, 0.9, max(fwidth(fx), fwidth(vWY / 3.0)));
    on = mix(on, ${office ? "uLit * 0.72" : "mix(uLit, 0.85, shop)"}, far);
    h2 = mix(h2, 0.5, far);
    // warm homes, a few cool screens, shops warmer still with the odd neon tint
    vec3 warm = mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.86, 0.62), h2);
    vec3 cool = vec3(0.72, 0.84, 1.0);
    vec3 neon = h2 > 0.5 ? vec3(1.0, 0.35, 0.75) : vec3(0.35, 0.9, 1.0);
    vec3 c = ${office ? "mix(cool, vec3(1.0, 0.9, 0.7), h2 * h2)" : "h2 > 0.82 ? cool : warm"};
    c = mix(c, h > 0.7 ? neon : vec3(1.0, 0.8, 0.55), shop);
    float k = ${office ? "(0.32 + 0.4 * h2)" : "(0.55 + 0.9 * h2)"} * mix(1.0, 1.6, shop);
    // dark glass still catches a little sky
    totalEmissiveRadiance += glass * (on * c * k + vec3(0.02, 0.025, 0.04));
  }
  // the city's own light on the walls: a faint cool wash everywhere, warm shop light spilling up the ground floor
  if (vSeed >= 0.0) totalEmissiveRadiance += diffuseColor.rgb * (vec3(0.05, 0.055, 0.08) + vec3(0.34, 0.22, 0.13) * exp(-vWY / 2.2));
}`,
      );
  };
  // the program depends on the injected code, so keep one cache key per variant
  m.customProgramCacheKey = () => `city-${office ? "o" : "r"}-${st.cells}-${fog ? 1 : 0}`;
  return m;
}

/** Neon shop signs on the street walls (made-up shop words, no brands). */
const SIGN_WORDS = ["RAMEN", "NOODLES", "24H", "ARCADE", "KARAOKE", "CAFE", "PIZZA", "HOTEL", "BAR", "SUSHI", "BOOKS", "TAXI"];
const SIGN_COLS = ["#ff3d8a", "#38e8ff", "#ffd23f", "#b388ff", "#5dff9a", "#ff7a3d"];
function signAtlas() {
  return canvasTex(1024, 768, (g) => {
    g.fillStyle = "#000";
    g.fillRect(0, 0, 1024, 768);
    SIGN_WORDS.forEach((w, i) => {
      const x = (i % 3) * 341;
      const y = Math.floor(i / 3) * 192;
      const col = SIGN_COLS[i % SIGN_COLS.length];
      g.strokeStyle = col;
      g.lineWidth = 6;
      g.shadowColor = col;
      g.shadowBlur = 18;
      g.strokeRect(x + 14, y + 22, 313, 148);
      g.fillStyle = col;
      g.font = "bold 78px system-ui, sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(w, x + 170, y + 100, 290);
    });
  });
}

/** Load the bakes, lay the city out and add it. Resolves false (drawn towers stay) if a texture fails. */
export async function buildCity(sc: THREE.Scene, T: Track, q: Quality, alive: () => boolean, look: CityLook = "night"): Promise<boolean> {
  const ld = new THREE.TextureLoader();
  const ids: StyleId[] = ["apt", "loft", "office"];
  let tex: [THREE.Texture, THREE.Texture][];
  try {
    tex = await Promise.all(ids.map((id) => Promise.all([ld.loadAsync(`/drift/city/${id}_a.webp`), ld.loadAsync(`/drift/city/${id}_n.webp`)])));
  } catch (e) {
    console.warn(e);
    return false;
  }
  if (!alive()) return false;
  const stands: THREE.Box3[] = [];
  sc.traverse((o) => {
    if (o.userData.stand) stands.push(new THREE.Box3().setFromObject(o));
  });
  const list = layout(T, stands, q, look);
  ids.forEach((id, k) => {
    const st = STYLES[id];
    const [map, nrm] = tex[k];
    map.colorSpace = THREE.SRGBColorSpace;
    for (const t of [map, nrm]) {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.anisotropy = q === 2 ? 8 : 2;
    }
    const uvs = {
      ground: [(GROUND + INSET) / 12, (GROUND + FLOOR - INSET) / 12] as [number, number],
      crown: [(CROWN + INSET) / 12, (CROWN + st.crown - INSET) / 12] as [number, number],
    };
    for (const far of [false, true]) {
      const geos = list.filter((b) => b.style === id && !!b.far === far).map((b) => buildingGeo(b, st, uvs));
      if (!geos.length) continue;
      // far towers keep their lights through the night haze: no fog, slightly dimmer instead; by day they sit in the haze
      const day = look === "day";
      const mesh = new THREE.Mesh(mergeGeometries(geos), facadeMaterial(st, map, nrm, id === "office", day || !far, look));
      if (far && !day) (mesh.material as THREE.MeshStandardMaterial).color.setScalar(0.55);
      mesh.receiveShadow = q > 0;
      mesh.castShadow = q > 0 && !far;
      mesh.userData.city = true;
      sc.add(mesh);
    }
  });
  rooftops(sc, list, q, look);
  if (look === "day") daySigns(sc, list);
  else signs(sc, list);
  return true;
}

/** Water tanks, plant boxes and aerials on the roofs; red lights on the tall ones. */
function rooftops(sc: THREE.Scene, list: Building[], q: Quality, look: CityLook) {
  const r = rng(404);
  const boxes: THREE.Matrix4[] = [];
  const tanks: THREE.Matrix4[] = [];
  const masts: THREE.Matrix4[] = [];
  const beacons: THREE.Matrix4[] = [];
  const m4 = new THREE.Matrix4();
  const qq = new THREE.Quaternion();
  for (const b of list) {
    const H = b.floors * FLOOR + STYLES[b.style].crown * 0.55;
    const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
    const at = (lx: number, lz: number, y: number, sx: number, sy: number, sz: number) => {
      qq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.yaw);
      return m4.clone().compose(new THREE.Vector3(b.x + lx * c + lz * s, y, b.z - lx * s + lz * c), qq, new THREE.Vector3(sx, sy, sz));
    };
    const n = q === 0 ? 1 : 2 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const lx = (r() - 0.5) * (b.w - 5);
      const lz = (r() - 0.5) * (b.d - 5);
      boxes.push(at(lx, lz, H + 0.7, 1.6 + r() * 2.4, 1.4, 1.4 + r() * 1.6));
    }
    if (b.style !== "office" && r() < 0.55) tanks.push(at((r() - 0.5) * (b.w - 6), (r() - 0.5) * (b.d - 6), H + 1.6, 1, 1, 1));
    const top = H;
    if (b.style === "office" && b.floors > 16) {
      masts.push(at(b.w * 0.2, 0, top + 6, 1, 1, 1));
      beacons.push(at(b.w * 0.2, 0, top + 12.3, 1, 1, 1));
    } else if (b.floors * FLOOR > 30) beacons.push(at(b.w / 2 - 1, b.d / 2 - 1, top + 0.6, 1, 1, 1));
  }
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, ms: THREE.Matrix4[]) => {
    if (!ms.length) return;
    const im = new THREE.InstancedMesh(geo, mat, ms.length);
    ms.forEach((m, i) => im.setMatrixAt(i, m));
    im.computeBoundingSphere();
    sc.add(im);
  };
  const plant = new THREE.MeshStandardMaterial({ color: 0x3a3d46, roughness: 0.7, metalness: 0.3 });
  add(new THREE.BoxGeometry(1, 1, 1), plant, boxes);
  // a water tank on legs
  const tank = mergeGeometries([
    new THREE.CylinderGeometry(1.4, 1.4, 2.6, 14).translate(0, 1.2, 0),
    new THREE.ConeGeometry(1.5, 0.8, 14).translate(0, 2.9, 0),
    ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => new THREE.BoxGeometry(0.14, 1.6, 0.14).translate(x * 0.9, -0.8, z * 0.9)),
  ]);
  add(tank, new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: 0.9 }), tanks);
  add(new THREE.CylinderGeometry(0.12, 0.2, 12, 6), plant, masts);
  if (look === "night") add(new THREE.SphereGeometry(0.45, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2030, fog: false }), beacons);
}

/** Neon signs over the shops of the front row, facing the track; some as blade signs off the wall. */
function signs(sc: THREE.Scene, list: Building[]) {
  const r = rng(808);
  const flat: THREE.BufferGeometry[] = [];
  for (const b of list) {
    if (!b.front) continue;
    const n = b.w >= 18 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const word = Math.floor(r() * SIGN_WORDS.length);
      const u0 = (word % 3) / 3, v1 = 1 - Math.floor(word / 3) / 4;
      const blade = r() < 0.35;
      const w = blade ? 3.2 : 3 + r() * 2;
      const h = w * (148 / 313);
      const g = new THREE.PlaneGeometry(w, h);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + (14 + uv.getX(k) * 313) / 1024, v1 - (22 + (1 - uv.getY(k)) * 148) / 768);
      const lx = (r() - 0.5) * (b.w - w - 2);
      const m4 = new THREE.Matrix4();
      if (blade) {
        // sticks out from the wall: two faces back to back, each reading the right way from its side
        const g2 = g.clone().rotateY(Math.PI);
        const both = mergeGeometries([g, g2]);
        m4.makeRotationY(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(lx, 5.2 + r() * 1.5, -b.d / 2 - w / 2 - 0.3));
        both.applyMatrix4(m4);
        both.rotateY(b.yaw).translate(b.x, 0, b.z);
        flat.push(both);
      } else {
        // over the shop front, just off the wall, facing the track (-z of the building)
        g.rotateY(Math.PI).translate(lx, 3.65 + h / 2, -b.d / 2 - 0.12);
        g.rotateY(b.yaw).translate(b.x, 0, b.z);
        flat.push(g);
      }
    }
  }
  if (!flat.length) return;
  const mat = new THREE.MeshBasicMaterial({ map: signAtlas(), toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  sc.add(new THREE.Mesh(mergeGeometries(flat), mat));
}

/** Sakura's painted shop signs (made-up shop words, no brands): vertical blades in katakana/kanji, banners over shops. */
const DAY_WORDS = ["ラーメン", "カラオケ", "寿司", "喫茶", "本屋", "居酒屋", "ホテル", "うどん", "薬局", "花屋", "焼肉", "そば", "ゲーム", "文具", "和菓子", "パン"];
const DAY_COLS: [string, string][] = [
  ["#e8283c", "#ffffff"],
  ["#ffd21f", "#1b1b1b"],
  ["#1f6fe0", "#ffffff"],
  ["#ffffff", "#d81b2c"],
  ["#13a36b", "#ffffff"],
  ["#ff7a1a", "#ffffff"],
  ["#1b1b1b", "#ffd21f"],
  ["#f6e7c8", "#7a2416"],
];
/** 16 words, each as a vertical blade (left half of a 64 × 256 cell) and a horizontal banner (an 512 × 96 strip). */
function dayAtlas() {
  return canvasTex(1024, 1024, (g) => {
    g.textAlign = "center";
    g.textBaseline = "middle";
    DAY_WORDS.forEach((w, i) => {
      const [bg, fg] = DAY_COLS[i % DAY_COLS.length];
      // blades: 16 columns of 64 × 512 across the top half
      const x = i * 64;
      g.fillStyle = bg;
      g.fillRect(x, 0, 64, 512);
      g.strokeStyle = fg;
      g.lineWidth = 3;
      g.strokeRect(x + 4, 4, 56, 504);
      g.fillStyle = fg;
      g.font = "bold 44px sans-serif";
      const chars = [...w];
      const step = 470 / Math.max(chars.length, 2);
      chars.forEach((ch, k) => g.fillText(ch, x + 32, 26 + step * (k + 0.5)));
      // banners: two columns of 512 × 64 down the bottom half
      const bx = (i % 2) * 512;
      const by = 512 + Math.floor(i / 2) * 64;
      g.fillStyle = bg;
      g.fillRect(bx, by, 512, 64);
      g.fillStyle = fg;
      g.fillRect(bx, by + 56, 512, 4);
      g.font = "bold 40px sans-serif";
      g.fillText(chars.join(" "), bx + 256, by + 30, 480);
    });
  });
}

function daySigns(sc: THREE.Scene, list: Building[]) {
  const r = rng(909);
  const parts: THREE.BufferGeometry[] = [];
  const setUv = (g: THREE.BufferGeometry, u0: number, u1: number, v0: number, v1: number) => {
    const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + uv.getX(k) * (u1 - u0), 1 - (v0 + (1 - uv.getY(k)) * (v1 - v0)));
  };
  for (const b of list) {
    if (!b.front) continue;
    // a banner over the shop front, facing the track
    const n = b.w >= 18 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const word = Math.floor(r() * DAY_WORDS.length);
      const w = 4.5 + r() * 2.5;
      const g = new THREE.PlaneGeometry(w, w / 8);
      setUv(g, ((word % 2) * 512) / 1024, ((word % 2) * 512 + 512) / 1024, (512 + Math.floor(word / 2) * 64) / 1024, (512 + Math.floor(word / 2) * 64 + 64) / 1024);
      const lx = (r() - 0.5) * (b.w - w - 2);
      g.rotateY(Math.PI).translate(lx, 3.2 + w / 16, -b.d / 2 - 0.12);
      g.rotateY(b.yaw).translate(b.x, 0, b.z);
      parts.push(g);
    }
    // a vertical blade sign off the wall on most shops, readable from both ways along the street
    if (r() < 0.8 && b.floors >= 3) {
      const word = Math.floor(r() * DAY_WORDS.length);
      const h = 6 + r() * 4;
      const g = new THREE.PlaneGeometry(h / 6.5, h);
      setUv(g, (word * 64) / 1024, (word * 64 + 64) / 1024, 0, 512 / 1024);
      const both = mergeGeometries([g, g.clone().rotateY(Math.PI)]);
      const lx = (r() < 0.5 ? -1 : 1) * (b.w / 2 - 1.2);
      both.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(lx, 4.4 + h / 2, -b.d / 2 - h / 13 - 0.2)));
      both.rotateY(b.yaw).translate(b.x, 0, b.z);
      parts.push(both);
    }
  }
  if (!parts.length) return;
  const mat = new THREE.MeshStandardMaterial({ map: dayAtlas(), roughness: 0.55, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.06 });
  mat.emissiveMap = mat.map;
  const mesh = new THREE.Mesh(mergeGeometries(parts), mat);
  mesh.castShadow = true;
  sc.add(mesh);
}
