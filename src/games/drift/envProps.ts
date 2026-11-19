/**
 * Real scenery (playtest, `?playtest=env`): CC0 Poly Haven models (scanned cliffs, boulders, rocks, quiver trees,
 * fir and blossom trees, street lamps, building fronts), slimmed down in Blender (rocks decimated to 0.7–6k
 * triangles, leafy trees baked into crossed picture cards) and given each circuit's colour so they sit with the
 * cars. Placed along the track by a seeded walk that keeps them outside the walls and out of the grandstands,
 * drawn as one InstancedMesh per model part. The drawn scenery they replace (`userData.scenery`, see
 * kit.markScenery) is hidden once they are in; if a model fails to load, the drawn scenery stays.
 *
 * Files: public/drift/scenery/<name>.glb (sources and licences in public/drift/scenery/SOURCES.md).
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { rng } from "./kit";
import type { Quality } from "./quality";
import type { Track } from "./track";

type Item = {
  file: string;
  /** How many on light / full quality. */
  n: [number, number];
  /** Metres beyond the wall: from, to. */
  d: [number, number];
  /** Scale range. */
  s: [number, number];
  /** Turn to face along the track (cliffs, building fronts) instead of a random turn. */
  along?: boolean;
  /** Colour multiplied in (the circuit's grade). */
  tint?: number;
  /** Casts a shadow (big pieces only). */
  shadow?: boolean;
  /** Night: the picture glows this much on its own (lit windows and signs of a city at night). */
  glow?: number;
};
type Set = { hide: string[]; items: Item[] };

const WARM = 0xffb07a;
const SETS: Record<string, Set> = {
  dune: {
    hide: ["rocks", "plants"],
    items: [
      { file: "dune_cliff_b", n: [14, 30], d: [24, 62], s: [3, 5], along: true, tint: WARM, shadow: true },
      { file: "dune_cliff_a", n: [14, 30], d: [20, 56], s: [3, 5], along: true, tint: WARM, shadow: true },
      { file: "dune_boulder_a", n: [16, 40], d: [3, 34], s: [0.8, 2], tint: WARM, shadow: true },
      { file: "dune_boulder_b", n: [16, 40], d: [3, 34], s: [0.8, 2], tint: WARM, shadow: true },
      { file: "dune_quiver", n: [14, 34], d: [3, 30], s: [1.6, 2.6] },
      { file: "dune_deadtree", n: [8, 20], d: [3, 26], s: [1.4, 2.4] },
      { file: "dune_bush", n: [30, 80], d: [2, 32], s: [1, 2] },
    ],
  },
  frost: {
    hide: [],
    items: [
      { file: "frost_fir", n: [30, 80], d: [4, 40], s: [1, 1.6], tint: 0xdfe8f0 },
      { file: "frost_rock_a", n: [14, 36], d: [3, 30], s: [0.6, 1.2], tint: 0xc8d4e2, shadow: true },
      { file: "frost_rockface", n: [10, 24], d: [10, 40], s: [3, 6], along: true, tint: 0xc8d4e2, shadow: true },
    ],
  },
  sakura: {
    hide: ["trees"],
    items: [
      { file: "sakura_tree", n: [24, 60], d: [2, 14], s: [0.55, 0.85] },
      { file: "city_lamp", n: [12, 28], d: [1.2, 2], s: [1.4, 1.6], along: true },
    ],
  },
  midnight: {
    hide: [],
    items: [{ file: "city_front", n: [10, 24], d: [10, 26], s: [0.9, 1.3], along: true, tint: 0xb4b8e0, glow: 0.45, shadow: true }],
  },
};

const cache = new Map<string, Promise<THREE.Object3D | null>>();
function load(file: string) {
  let p = cache.get(file);
  if (!p) {
    p = new GLTFLoader()
      .loadAsync(`/drift/scenery/${file}.glb`)
      .then((g) => g.scene)
      .catch((e: unknown) => {
        console.warn(e);
        return null;
      });
    cache.set(file, p);
  }
  return p;
}

/** Is (x, z) at least r metres clear of the walls and out of every grandstand? */
function clear(T: Track, stands: THREE.Box3[], x: number, z: number, r: number) {
  for (let i = 0; i < T.S.length; i += 2) if (Math.hypot(T.S[i].x - x, T.S[i].z - z) < T.wall + r) return false;
  for (const b of stands) if (x > b.min.x - r && x < b.max.x + r && z > b.min.z - r && z < b.max.z + r) return false;
  return true;
}

/** Put the circuit's real scenery in, then hide what it replaces. `alive` says the scene is still on screen. */
export async function applyProps(sc: THREE.Scene, T: Track, circuit: string, q: Quality, alive: () => boolean) {
  const set = SETS[circuit];
  if (!set) return;
  const models = await Promise.all(set.items.map((it) => load(it.file)));
  if (!alive()) return;
  const stands: THREE.Box3[] = [];
  sc.traverse((o) => {
    if (o.userData.stand) stands.push(new THREE.Box3().setFromObject(o));
  });
  const rand = rng(97 + circuit.length);
  const n = T.S.length;
  set.items.forEach((it, k) => {
    const src = models[k];
    // a model that didn't load is skipped (the others still go in)
    if (!src) return;
    src.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(src).getSize(new THREE.Vector3());
    const foot = Math.max(size.x, size.z) / 2;
    const want = q === 0 ? it.n[0] : q === 1 ? Math.round((it.n[0] + it.n[1]) / 2) : it.n[1];
    const mats: THREE.Matrix4[] = [];
    const m4 = new THREE.Matrix4();
    const qq = new THREE.Quaternion();
    for (let tries = 0; mats.length < want && tries < want * 12; tries++) {
      const p = T.S[Math.floor(rand() * n)];
      const side = rand() < 0.5 ? -1 : 1;
      const s = it.s[0] + rand() * (it.s[1] - it.s[0]);
      const d = T.wall + it.d[0] + rand() * (it.d[1] - it.d[0]) + foot * s * 0.5;
      const x = p.x + p.nx * side * d;
      const z = p.z + p.nz * side * d;
      if (!clear(T, stands, x, z, Math.max(1, foot * s * 0.8))) continue;
      const rot = it.along ? Math.atan2(p.tx, p.tz) + (side > 0 ? Math.PI : 0) + (rand() - 0.5) * 0.5 : rand() * Math.PI * 2;
      qq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
      mats.push(m4.clone().compose(new THREE.Vector3(x, -0.05, z), qq, new THREE.Vector3(s, s * (0.85 + rand() * 0.3), s)));
    }
    if (!mats.length) return;
    src.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
      if (it.tint !== undefined) mat.color.multiply(new THREE.Color(it.tint));
      // the circuit's look: soft, matte surfaces (the scans' fine shine reads as noise from the chase camera)
      mat.roughness = Math.max(mat.roughness, 0.85);
      mat.envMapIntensity = 0.7;
      if (mat.map && mat.alphaTest === 0 && mat.transparent) {
        // picture cards: cut out, both sides, no sorting
        mat.transparent = false;
        mat.alphaTest = 0.5;
      }
      if (mat.alphaTest > 0) mat.side = THREE.DoubleSide;
      if (it.glow && mat.map) {
        mat.emissive.set(0xffffff);
        mat.emissiveMap = mat.map;
        mat.emissiveIntensity = it.glow;
      }
      const im = new THREE.InstancedMesh(mesh.geometry, mat, mats.length);
      mats.forEach((m, i) => im.setMatrixAt(i, m.clone().multiply(mesh.matrixWorld)));
      im.castShadow = !!it.shadow && q > 0;
      im.receiveShadow = q > 0;
      im.computeBoundingSphere();
      sc.add(im);
    });
  });
  // hide the drawn scenery only when everything meant to replace it came in
  if (models.every(Boolean))
    sc.traverse((o) => {
      if (set.hide.includes(o.userData.scenery)) o.visible = false;
    });
}
