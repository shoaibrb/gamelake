import * as THREE from "three";

/**
 * The artist's environment textures (PBR sets in /rooftop), loaded once while the menu is up so the course can be
 * built with them straight away. A set the browser can't load is simply missing, and the world falls back to its
 * drawn textures.
 */
type Set = { map: THREE.Texture; normal?: THREE.Texture; rough?: THREE.Texture };
const FILES: Record<string, [string, string | null, string | null]> = {
  roof: ["roof_base.webp", "roof_normal.webp", "roof_rough.webp"],
  crack: ["crack_base.webp", "crack_normal.webp", "crack_rough.webp"],
};
// Poly Haven sets (CC0), AO baked into the colour
for (const k of ["brick", "precast", "tie", "ymetal", "rust", "dark", "gravel", "fabric", "wood", "shutter", "denim", "barrier", "plastic", "paint"]) FILES[k] = [`${k}_base.webp`, `${k}_normal.webp`, `${k}_rough.webp`];
const sets: Record<string, Set> = {};
let loading: Promise<void> | null = null;

export function envTex(name: string): Set | null {
  return sets[name] ?? null;
}

export function loadEnvTextures(): Promise<void> {
  if (loading) return loading;
  const L = new THREE.TextureLoader();
  const one = (f: string | null, srgb: boolean) =>
    f
      ? new Promise<THREE.Texture | undefined>((ok) => L.load(`/rooftop/${f}`, (t) => {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.anisotropy = 8;
          if (srgb) t.colorSpace = THREE.SRGBColorSpace;
          ok(t);
        }, undefined, () => ok(undefined)))
      : Promise.resolve(undefined);
  loading = Promise.all(Object.entries(FILES).map(async ([k, [b, n, r]]) => {
    const [map, normal, rough] = await Promise.all([one(b, true), one(n, false), one(r, false)]);
    if (map) sets[k] = { map, normal, rough };
  })).then(() => undefined);
  return loading;
}

/**
 * Harbour Docks' models (Kenney's City Kit Industrial and Watercraft Kit, both CC0): warehouses, chimneys, tanks, a
 * water tower, containers, cargo ships, tugs and a fishing boat, packed into one meshopt-compressed file
 * (public/rooftop/harbour.glb, ~430 KB). Loaded only when the harbour map is picked. Each model comes back as a
 * group standing on y = 0, centred on x/z, with its size in metres before scaling.
 */
export type KitModel = { obj: THREE.Object3D; size: THREE.Vector3 };
let kit: Record<string, KitModel> | null = null;
let kitLoading: Promise<Record<string, KitModel> | null> | null = null;
export const harbourKit = () => kit;
export function loadHarbourKit(): Promise<Record<string, KitModel> | null> {
  if (kitLoading) return kitLoading;
  kitLoading = (async () => {
    try {
      const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([import("three/examples/jsm/loaders/GLTFLoader.js"), import("three/examples/jsm/libs/meshopt_decoder.module.js")]);
      const L = new GLTFLoader();
      L.setMeshoptDecoder(MeshoptDecoder);
      const [g] = await Promise.all([L.loadAsync("/rooftop/harbour.glb"), loadHarbourTextures()]);
      const out: Record<string, KitModel> = {};
      for (const c of [...g.scene.children]) {
        c.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(c), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
        const holder = new THREE.Group();
        c.position.sub(new THREE.Vector3(mid.x, box.min.y, mid.z));
        c.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; const mt = m.material as THREE.MeshStandardMaterial; if (mt.map) mt.map.anisotropy = 4; mt.roughness = 0.75; mt.metalness = 0; }
        });
        holder.add(c);
        out[c.name] = { obj: holder, size };
      }
      kit = out;
      return out;
    } catch {
      return null; // the harbour is drawn without them
    }
  })();
  return kitLoading;
}

/**
 * Harbour Docks' scanned steel (Poly Haven, CC0): a real container side (`cside`, 1.94 m square, ribs running up it;
 * its colour turned grey so each container's paint tints it) and steel tread plate (`tread`, with a metal map).
 * Loaded with the harbour kit; without them the world draws its own (steel.ts).
 */
export type HarbourTex = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture; metalnessMap?: THREE.Texture };
const hTex: Record<string, HarbourTex> = {};
export const harbourTex = (k: "cside" | "tread") => hTex[k] ?? null;
async function loadHarbourTextures() {
  const L = new THREE.TextureLoader();
  const one = (f: string, srgb: boolean) => new Promise<THREE.Texture | null>((ok) => L.load(`/rooftop/${f}`, (t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    ok(t);
  }, undefined, () => ok(null)));
  for (const k of ["cside", "tread"] as const) {
    const [map, normalMap, roughnessMap, metalnessMap] = await Promise.all([one(`hb_${k}_base.webp`, true), one(`hb_${k}_normal.webp`, false), one(`hb_${k}_rough.webp`, false), k === "tread" ? one(`hb_${k}_metal.webp`, false) : Promise.resolve(null)]);
    if (map && normalMap && roughnessMap) hTex[k] = { map, normalMap, roughnessMap, ...(metalnessMap ? { metalnessMap } : {}) };
  }
}
