/**
 * Scanned surfaces: Poly Haven CC0 photo scans for the road, verges, ground and
 * barriers instead of the drawn canvas textures. The worlds tag those meshes (`userData.surf` = road / verge /
 * ground / wall, `userData.span` = metres per uv unit along u and v); once a circuit's scans have loaded,
 * `applyScans` swaps their materials in place. The drawn textures show until the scans arrive, and stay on screen
 * if a scan doesn't load.
 *
 * Files: public/drift/tex/<set>_{diff,nor,rough}.webp, 1K, made by the Blender fetch script
 * (sources and licences in public/drift/tex/SOURCES.md).
 */
import * as THREE from "three";
import type { Quality } from "./quality";
import { texPath } from "../shared/phoneTex";
import { PHONE_TEX } from "./phoneTexScan";

type Set = "asphalt" | "concrete" | "paving";
/** How many metres one copy of each scan covers: the real width from its Poly Haven page, except the road
 *  (a 30 m aerial scan of drifted asphalt, laid at 18 m so its tyre circles read from the chase camera). */
const WIDTH: Record<Set, number> = { asphalt: 18, concrete: 1.8, paving: 1.85 };

type Look = { set: Set; tint: number; rough?: number; clear?: number };
/** What each surface becomes on each circuit (absent = keep the drawn texture). */
const LOOKS: Record<string, Partial<Record<"road" | "verge" | "ground" | "wall", Look>>> = {
  midnight: {
    road: { set: "asphalt", tint: 0x7c7e94, rough: 0.7, clear: 0.22 },
    verge: { set: "asphalt", tint: 0x34343f, rough: 0.78, clear: 0.12 },
    wall: { set: "concrete", tint: 0x4a4c5a },
  },
  sakura: {
    road: { set: "asphalt", tint: 0x9d9ea4, rough: 0.92 },
    // pale grey pavement (the paving scan read as brown dirt in the sun)
    verge: { set: "concrete", tint: 0xc4c6c9 },
    wall: { set: "concrete", tint: 0xf2f0ea },
  },
};

const cache = new Map<Set, Promise<{ map: THREE.Texture; nor: THREE.Texture; rough: THREE.Texture } | null>>();
function load(set: Set) {
  let p = cache.get(set);
  if (p) return p;
  const ld = new THREE.TextureLoader();
  const one = (k: string, srgb: boolean) =>
    ld.loadAsync(texPath("/drift/tex/", `${set}_${k}.webp`, PHONE_TEX)).then((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 8;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });
  p = Promise.all([one("diff", true), one("nor", false), one("rough", false)])
    .then(([map, nor, rough]) => ({ map, nor, rough }))
    .catch((e: unknown) => {
      console.warn(e);
      return null;
    });
  cache.set(set, p);
  return p;
}

/** A texture copy (sharing the image) tiled so one scan covers its real width. */
function tiled(t: THREE.Texture, span: [number, number], w: number) {
  const c = t.clone();
  c.repeat.set(span[0] / w, span[1] / w);
  c.needsUpdate = true;
  return c;
}

/** Swap the tagged surfaces of a built circuit to the scans. `alive` says the scene is still on screen. */
export async function applyScans(sc: THREE.Scene, circuit: string, q: Quality, alive: () => boolean) {
  const looks = LOOKS[circuit];
  if (!looks) return;
  const sets = [...new Set(Object.values(looks).map((l) => l!.set))];
  const got = new Map<Set, Awaited<ReturnType<typeof load>>>();
  await Promise.all(sets.map(async (s) => got.set(s, await load(s))));
  if (!alive()) return;
  const meshes: THREE.Mesh[] = [];
  sc.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && m.userData.surf) meshes.push(m);
  });
  for (const m of meshes) {
    const look = looks[m.userData.surf as keyof typeof looks];
    const tex = look && got.get(look.set);
    const span = m.userData.span as [number, number] | undefined;
    if (!look || !tex || !span) continue;
    const w = WIDTH[look.set];
    const old = m.material as THREE.MeshStandardMaterial;
    const base = {
      color: look.tint,
      map: tiled(tex.map, span, w),
      // light quality skips the normal map (one texture fetch less per pixel on slow phones)
      normalMap: q > 0 ? tiled(tex.nor, span, w) : null,
      roughnessMap: tiled(tex.rough, span, w),
      roughness: look.rough ?? 1,
      metalness: 0,
      side: old.side,
      envMapIntensity: old.envMapIntensity,
    };
    // the wet sheen on Midnight Circuit stays a full-quality extra, as before
    m.material = look.clear && q === 2 ? new THREE.MeshPhysicalMaterial({ ...base, clearcoat: look.clear, clearcoatRoughness: 0.55 }) : new THREE.MeshStandardMaterial(base);
  }
}
