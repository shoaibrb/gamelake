import * as THREE from "three";
import { texPath } from "../shared/phoneTex";
import { PHONE_TEX } from "./phoneTex";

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
// City Rooftops (16 Nov 2026, Poly Haven CC0): stone roof slabs (large_grey_tiles, 3 m a repeat), the parapets' brick
// (red_bricks_04, 2.5 m), and three more facades (yellow_brick 1.5 m, white_sandstone_bricks_03 2.6 m, white_stucco_02 3 m)
for (const k of ["slab", "pbrick", "fac_ybrick", "fac_stone", "fac_stucco"]) FILES[k] = [`${k}_base.webp`, `${k}_normal.webp`, `${k}_rough.webp`];

/** What loadEnvTextures fetches (the menu's loading ring counts these). */
export const ENV_URLS = Object.values(FILES).flatMap((l) => l.filter((f): f is string => !!f).map((f) => texPath("/rooftop/", f, PHONE_TEX)));
const HB_KEYS = ["cside", "tread", "rpaint", "roof", "corr", "grate", "quay", "wood"] as const;
/** The harbour textures loadHarbourKit fetches. */
export const HARBOUR_URLS = HB_KEYS.flatMap((k) => ["base", "normal", "rough", ...(k === "tread" ? ["metal"] : [])].map((x) => texPath("/rooftop/", `hb_${k}_${x}.webp`, PHONE_TEX)));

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
      ? new Promise<THREE.Texture | undefined>((ok) => L.load(texPath("/rooftop/", f, PHONE_TEX), (t) => {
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

/** Harbour Docks: everything it loads (the scanned steel below), the first time the map is picked. */
let kitLoading: Promise<void> | null = null;
let kitDone = false;
export const harbourKit = () => kitDone;
export function loadHarbourKit(): Promise<void> {
  return (kitLoading ??= loadHarbourTextures().then(() => { kitDone = true; }));
}

/**
 * Harbour Docks' scanned steel (Poly Haven, CC0): a real container side (`cside`, 1.94 m square, ribs running up it;
 * its colour turned grey so each container's paint tints it) and steel tread plate (`tread`, with a metal map).
 * Loaded with the harbour kit; without them the world draws its own (steel.ts).
 */
export type HarbourTex = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture; metalnessMap?: THREE.Texture };
const hTex: Record<string, HarbourTex> = {};
export type HarbourKey = "cside" | "tread" | "rpaint" | "roof" | "corr" | "grate" | "quay" | "wood";
export const harbourTex = (k: HarbourKey) => hTex[k] ?? null;
async function loadHarbourTextures() {
  const L = new THREE.TextureLoader();
  const one = (f: string, srgb: boolean) => new Promise<THREE.Texture | null>((ok) => L.load(texPath("/rooftop/", f, PHONE_TEX), (t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    ok(t);
  }, undefined, () => ok(null)));
  // rpaint (rusty painted corrugated steel: the containers' sides) and roof (painted steel plate: their roofs) carry
  // a paint mask in their alpha, so each container's paint recolours only the paint and the rust stays rust
  await Promise.all(HB_KEYS.map(async (k) => {
    const [map, normalMap, roughnessMap, metalnessMap] = await Promise.all([one(`hb_${k}_base.webp`, true), one(`hb_${k}_normal.webp`, false), one(`hb_${k}_rough.webp`, false), k === "tread" ? one(`hb_${k}_metal.webp`, false) : Promise.resolve(null)]);
    if (map && normalMap && roughnessMap) hTex[k] = { map, normalMap, roughnessMap, ...(metalnessMap ? { metalnessMap } : {}) };
  }));
}
