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
