/**
 * Flag Quiz: data helpers. Countries come from data/countries.json (built by scripts/flags/build.mjs from open data):
 * code, continent, centroid, rough area, names in 8 languages and aliases people type.
 */
import type { Locale } from "@/lib/i18n";
import { toHiragana } from "../shared/kana";

export type Country = {
  c: string;
  ct: "AF" | "AN" | "AS" | "EU" | "NA" | "OC" | "SA";
  lat: number;
  lon: number;
  area: number;
  n: Record<Locale, string>;
  alias: string[];
};

/**
 * Lower case, no accents, letters and digits only (so "Côte d'Ivoire" = "cotedivoire"). Japanese names keep their
 * kana and kanji: katakana is read as hiragana and ゛ ゜ are dropped like accents, so フランス, ふらんす and ふらんず all match.
 */
export function norm(s: string): string {
  return toHiragana(s)
    .toLocaleLowerCase("en")
    .replace(/ı/g, "i")
    .replace(/ł/g, "l")
    .replace(/ß/g, "ss")
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    // Korean names: put the syllables back together (NFD split them) and keep them
    .normalize("NFC")
    .replace(/[^a-z0-9\u3041-\u3096\u30fc\u4e00-\u9fff\uac00-\ud7a3]/g, "");
}

export type Index = { byKey: Map<string, Country>; list: { key: string; name: string; c: Country }[] };

/** Every name and alias (this language first, then English and the rest) → country. */
export function buildIndex(all: Country[], locale: Locale): Index {
  const byKey = new Map<string, Country>();
  const list: Index["list"] = [];
  for (const c of all) {
    for (const n of [c.n[locale], c.n.en, ...c.alias]) {
      const k = norm(n);
      if (k && !byKey.has(k)) byKey.set(k, c);
    }
    list.push({ key: norm(c.n[locale]), name: c.n[locale], c });
  }
  list.sort((a, b) => a.name.localeCompare(b.name, locale));
  return { byKey, list };
}

/** The country a typed answer names, if any. */
export function lookup(ix: Index, text: string): Country | null {
  return ix.byKey.get(norm(text)) ?? null;
}

/** Up to `n` suggestions for what's typed: names that start with it first, then names that contain it. */
export function suggest(ix: Index, text: string, n = 6, skip: Set<string> = new Set()): Country[] {
  const q = norm(text);
  if (!q) return [];
  const starts: Country[] = [];
  const has: Country[] = [];
  for (const x of ix.list) {
    if (skip.has(x.c.c)) continue;
    if (x.key.startsWith(q)) starts.push(x.c);
    else if (x.key.includes(q)) has.push(x.c);
  }
  // an alias typed in full (e.g. "USA") should also be offered
  const al = ix.byKey.get(q);
  const out = [...(al && !skip.has(al.c) ? [al] : []), ...starts, ...has];
  return [...new Map(out.map((c) => [c.c, c])).values()].slice(0, n);
}

const R = 6371;
const rad = (d: number) => (d * Math.PI) / 180;
/** Great-circle distance between two countries' centres, km. */
export function distance(a: Country, b: Country): number {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}
/** Compass bearing from a to b, degrees (0 = north, 90 = east). */
export function bearing(a: Country, b: Country): number {
  const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat));
  const x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}
/** 0–100: how close a guess is (100 = the answer, 0 = the other side of the world). */
export const proximity = (km: number) => Math.max(0, Math.round(100 - (km / 20000) * 100));
/** Arrow pointing from the guess toward the answer. */
export const ARROWS = ["⬆️", "↗️", "➡️", "↘️", "⬇️", "↙️", "⬅️", "↖️"];
export const arrowOf = (deg: number) => ARROWS[Math.round(deg / 45) % 8];

// ---- seeded order -----------------------------------------------------------------------------------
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
const shuffle = <T,>(xs: T[], r: () => number) => {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Countries big enough to recognise by their outline. */
export const dailyPool = (all: Country[]) => all.filter((c) => c.area >= 2500).sort((a, b) => a.c.localeCompare(b.c));

/**
 * The Daily order: a fixed list walked one country a day, the same for everyone in every language. It was the shuffle of
 * dailyPool with the seed "flags-daily-v1", frozen here so changing the country data never moves a day's answer.
 */
const DAILY_ORDER = ["sa", "jm", "er", "sv", "lu", "al", "dj", "me", "et", "am", "ee", "ru", "ng", "ht", "la", "ls", "kp", "fi", "mg", "kg", "om", "cy", "bt", "bw", "ao", "sl", "ke", "bf", "np", "zw", "ye", "jo", "uz", "gq", "pl", "co", "ba", "ec", "sb", "tn", "mw", "cz", "mx", "is", "bz", "lr", "bi", "fj", "mm", "ma", "at", "kr", "ch", "dk", "bn", "my", "lb", "cl", "cv", "id", "tz", "be", "si", "gm", "tt", "no", "nz", "bo", "ml", "gt", "th", "qa", "by", "zm", "dz", "bg", "hn", "in", "pe", "sy", "ar", "uy", "tm", "sr", "ci", "gn", "cm", "ro", "pa", "ws", "td", "mk", "de", "pg", "sd", "tr", "br", "it", "vu", "hu", "nl", "kz", "af", "rw", "kh", "mr", "do", "tl", "us", "cd", "gr", "gh", "py", "ir", "rs", "gy", "gb", "cr", "cn", "eg", "ga", "na", "ps", "za", "pk", "tg", "kw", "ug", "ss", "sk", "cu", "vn", "jp", "bs", "se", "bj", "iq", "tj", "ae", "ua", "lk", "ph", "pt", "ca", "sz", "ve", "mz", "md", "ne", "lv", "es", "mn", "gw", "hr", "lt", "ly", "tw", "ge", "so", "fr", "az", "au", "ni", "bd", "sn", "cg", "ie", "cf"];
const byCode = new Map<string, Country>();
/** Today's country. */
export function dailyCountry(all: Country[], day: number): Country {
  if (!byCode.size) for (const c of all) byCode.set(c.c, c);
  const order = DAILY_ORDER.filter((c) => byCode.has(c));
  return byCode.get(order[((day % order.length) + order.length) % order.length])!;
}

// ---- the flag quiz ----------------------------------------------------------------------------------
export type Level = "easy" | "medium" | "hard";
/** Small countries most people know the flag of, kept in Easy despite their size. */
const FAMOUS_SMALL = new Set(["sg", "ch", "nl", "be", "dk", "qa", "lb", "jm", "kw", "pt", "ie", "at", "cz", "gr", "hr", "kr", "jp", "gb", "lu", "mt", "va", "mc", "cy", "ae", "tw", "lk", "cu", "do", "ht", "pa", "cr", "uy", "ec", "nz", "ph", "vn", "my", "bd", "np", "is", "rs", "hu", "sk", "si", "ba"]);

export function quizPool(all: Country[], level: Level): Country[] {
  if (level !== "easy") return all;
  const bySize = [...all].sort((a, b) => b.area - a.area).slice(0, 90);
  const set = new Map(bySize.map((c) => [c.c, c]));
  for (const c of all) if (FAMOUS_SMALL.has(c.c)) set.set(c.c, c);
  return [...set.values()];
}

/** Levels: 10 flags each, 8 right to clear. Early levels use the best-known flags, later ones less familiar ones. */
export const PER_LEVEL = 10;
export const PASS = 8;
/** Best-known first: by size, with the famous small countries counted as big ones. */
function byFame(pool: Country[]): Country[] {
  const score = (c: Country) => (FAMOUS_SMALL.has(c.c) ? Math.max(c.area, 400000) : c.area);
  return [...pool].sort((a, b) => score(b) - score(a) || a.c.localeCompare(b.c));
}
/** The 10 flags of level n (1, 2, …): the same for everyone. Each level slides a window down the fame list. */
export function levelFlags(all: Country[], level: Level, n: number, salt = "flags"): Country[] {
  const pool = byFame(quizPool(all, level));
  const step = 7;
  const lo = (n - 1) * step;
  const win = lo + PER_LEVEL > pool.length ? pool : pool.slice(Math.max(0, lo - 4), lo + 20);
  return shuffle(win, rng(hash(`${salt === "flags" ? "flags" : `flags-${salt}`}-${level}-${n}`))).slice(0, PER_LEVEL);
}

/** A shuffled run through the pool: each flag comes up once before any repeats. */
export function deck(pool: Country[], seed: number): Country[] {
  return shuffle(pool, rng(seed));
}

/** The answer plus 3 wrong options. Medium picks the wrong ones from the same continent, so the flags look more alike. */
export function options(all: Country[], pool: Country[], answer: Country, level: Level, r: () => number): Country[] {
  const near = level === "medium" ? all.filter((c) => c.ct === answer.ct && c.c !== answer.c) : pool.filter((c) => c.c !== answer.c);
  const from = near.length >= 3 ? near : all.filter((c) => c.c !== answer.c);
  return shuffle([answer, ...shuffle(from, r).slice(0, 3)], r);
}
