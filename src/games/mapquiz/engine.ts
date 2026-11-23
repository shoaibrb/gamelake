/**
 * Map Quiz: regions, levels and the Daily. Maps are built by scripts/mapquiz/build.mjs into data/<region>.json and loaded
 * one region at a time. Country names and sizes come from the Flag Quiz list (../flags/data/countries.json).
 */
import type { Country } from "../flags/engine";
import type { Locale } from "@/lib/i18n";

export type Region =
  | Pack
  | "world"
  | "europe"
  | "africa"
  | "asia"
  | "middle-east"
  | "north-america"
  | "central-america"
  | "south-america"
  | "oceania";
export const REGIONS: Region[] = ["world", "europe", "africa", "asia", "middle-east", "north-america", "central-america", "south-america", "oceania"];

/** Home-country packs: the provinces, states or regions of one country (scripts/mapquiz/packs.mjs). */
export type Pack = "es-provinces" | "tr-provinces" | "de-states" | "pl-voivodeships" | "it-regions" | "us-states" | "br-states" | "fr-departments" | "nl-provinces" | "se-counties" | "jp-prefectures" | "kr-provinces";
export const PACKS: Pack[] = ["us-states", "es-provinces", "tr-provinces", "br-states", "fr-departments", "de-states", "it-regions", "pl-voivodeships", "nl-provinces", "se-counties", "jp-prefectures", "kr-provinces"];
/** Each language's own country comes right after World in the map chips. */
const HOME: Record<Locale, Pack> = { en: "us-states", es: "es-provinces", pt: "br-states", tr: "tr-provinces", fr: "fr-departments", de: "de-states", it: "it-regions", pl: "pl-voivodeships", nl: "nl-provinces", sv: "se-counties", ja: "jp-prefectures", ko: "kr-provinces" };
export const ALL_MAPS: Region[] = [...REGIONS, ...PACKS];
export function chipOrder(l: Locale): Region[] {
  const home = HOME[l];
  return ["world", home, ...REGIONS.slice(1), ...PACKS.filter((p) => p !== home)];
}

export type MapData = {
  w: number;
  h: number;
  /** d = outline, x/y = where its name and tap circle go, r = tiny: drawn with a tap circle */
  countries: Record<string, { d: string; x: number; y: number; r?: number }>;
  /** land in view that is never asked or named */
  land: string[];
  /** packs: each place's name in every language, and its size in km² (big places come in the early levels) */
  names?: Record<string, Record<Locale, string>>;
  area?: Record<string, number>;
  /** packs: a box drawn around an inset (Spain's Canary Islands): x, y, width, height */
  inset?: [number, number, number, number];
};

export const loadMap = (r: Region): Promise<MapData> =>
  import(`./data/${r}.json`).then((m) => (m.default ?? m) as MapData);

export const PER_LEVEL = 10;
export const PASS = 8;
/** Taps per country before it is shown (Easy and Medium). */
export const TRIES = 3;

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const seeded = (s: string) => rng(hash(s));
export function shuffle<T>(xs: T[], r: () => number): T[] {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * The countries of level n (1, 2, …) in a region: the same for everyone. Early levels use the biggest countries
 * (easy to find), later ones slide down to the small ones; small regions just mix all their countries.
 */
export function levelCountries(codes: string[], byCode: Map<string, Country>, region: Region, mode: string, n: number): string[] {
  const all = codes.filter((c) => byCode.has(c)).sort((a, b) => byCode.get(b)!.area - byCode.get(a)!.area || a.localeCompare(b));
  const r = seeded(`mapquiz-${region}-${mode}-${n}`);
  if (all.length <= 16) return shuffle(all, r).slice(0, Math.min(PER_LEVEL, all.length));
  const lo = (n - 1) * 7;
  const win = lo + PER_LEVEL > all.length ? all : all.slice(Math.max(0, lo - 4), lo + 20);
  return shuffle(win, r).slice(0, PER_LEVEL);
}
/** Countries needed to clear a level of this size. */
export const passFor = (n: number) => Math.max(1, Math.round(n * (PASS / PER_LEVEL)));

/**
 * The Daily: 10 countries on the world map, the same for everyone. Each day takes the next 10 of a fixed shuffle
 * (each country comes up once before any repeats; 194 countries ≈ 19 days per round, then a new shuffle).
 */
export function dailyCountries(codes: string[], day: number): string[] {
  const sorted = [...codes].sort();
  const per = Math.floor(sorted.length / PER_LEVEL);
  const round = Math.floor(day / per);
  const order = shuffle(sorted, seeded(`mapquiz-daily-${round}`));
  const at = (((day % per) + per) % per) * PER_LEVEL;
  return order.slice(at, at + PER_LEVEL);
}
