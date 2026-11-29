/**
 * How each category looks on the grid. Clubs are badges in their own kit colours with the name in big type (no crests:
 * kit colours belong to no one); feats are dark badges with a trophy; countries are round flags. Every name/ink pair
 * passes WCAG AA on its badge.
 */
import type { Locale } from "@/lib/i18n";
import type { T } from "./strings";

export type Kit = { bg: string; ink: string; band: string; shirt: string };

const solid = (c: string) => `linear-gradient(90deg,${c},${c})`;
const stripes = (a: string, b: string) => `repeating-linear-gradient(90deg,${a} 0 10px,${b} 10px 20px)`;

export const KITS: Record<string, Kit> = {
  rma: { bg: "#ffffff", ink: "#1b2a5c", band: solid("#d4af37"), shirt: "#ffffff" },
  bar: { bg: "#004d98", ink: "#ffffff", band: stripes("#a50044", "#004d98"), shirt: "#a50044" },
  atm: { bg: "#c0272d", ink: "#ffffff", band: stripes("#ffffff", "#c0272d"), shirt: "#c0272d" },
  sev: { bg: "#ffffff", ink: "#b0101f", band: solid("#c8102e"), shirt: "#ffffff" },
  val: { bg: "#ffffff", ink: "#1a1a1a", band: solid("#ee7f1a"), shirt: "#ffffff" },
  vil: { bg: "#ffe25a", ink: "#14284b", band: solid("#005187"), shirt: "#ffe25a" },
  mun: { bg: "#da291c", ink: "#ffffff", band: solid("#111111"), shirt: "#da291c" },
  liv: { bg: "#c8102e", ink: "#ffffff", band: solid("#ffffff"), shirt: "#c8102e" },
  ars: { bg: "#db0007", ink: "#ffffff", band: solid("#ffffff"), shirt: "#db0007" },
  che: { bg: "#034694", ink: "#ffffff", band: solid("#ffffff"), shirt: "#034694" },
  mci: { bg: "#6cabdd", ink: "#0b1f3a", band: solid("#ffffff"), shirt: "#6cabdd" },
  tot: { bg: "#ffffff", ink: "#132257", band: solid("#132257"), shirt: "#ffffff" },
  eve: { bg: "#003399", ink: "#ffffff", band: solid("#ffffff"), shirt: "#003399" },
  new: { bg: "#141414", ink: "#ffffff", band: stripes("#ffffff", "#141414"), shirt: "#141414" },
  avl: { bg: "#670e36", ink: "#ffffff", band: solid("#95bfe5"), shirt: "#670e36" },
  whu: { bg: "#7a263a", ink: "#ffffff", band: solid("#1bb1e7"), shirt: "#7a263a" },
  juv: { bg: "#141414", ink: "#ffffff", band: stripes("#ffffff", "#141414"), shirt: "#141414" },
  mil: { bg: "#c8102e", ink: "#ffffff", band: stripes("#111111", "#c8102e"), shirt: "#c8102e" },
  int: { bg: "#0068a8", ink: "#ffffff", band: stripes("#111111", "#0068a8"), shirt: "#0068a8" },
  nap: { bg: "#4fb3e6", ink: "#0b1f3a", band: solid("#ffffff"), shirt: "#4fb3e6" },
  rom: { bg: "#8e1f2f", ink: "#ffffff", band: solid("#f0bc42"), shirt: "#8e1f2f" },
  laz: { bg: "#87d8f7", ink: "#0b1f3a", band: solid("#ffffff"), shirt: "#87d8f7" },
  bay: { bg: "#dc052d", ink: "#ffffff", band: solid("#0a2a66"), shirt: "#dc052d" },
  bvb: { bg: "#fde100", ink: "#111111", band: solid("#111111"), shirt: "#fde100" },
  b04: { bg: "#e32221", ink: "#ffffff", band: solid("#111111"), shirt: "#e32221" },
  s04: { bg: "#004d9d", ink: "#ffffff", band: solid("#ffffff"), shirt: "#004d9d" },
  psg: { bg: "#004170", ink: "#ffffff", band: solid("#da291c"), shirt: "#004170" },
  om: { bg: "#ffffff", ink: "#0b5a86", band: solid("#2faee0"), shirt: "#ffffff" },
  ol: { bg: "#ffffff", ink: "#1a3d8f", band: solid("#da0812"), shirt: "#ffffff" },
  mon: { bg: "#d81920", ink: "#ffffff", band: solid("#ffffff"), shirt: "#d81920" },
  por: { bg: "#003da5", ink: "#ffffff", band: stripes("#ffffff", "#003da5"), shirt: "#003da5" },
  ben: { bg: "#d6000f", ink: "#ffffff", band: solid("#ffffff"), shirt: "#d6000f" },
  scp: { bg: "#007a52", ink: "#ffffff", band: stripes("#ffffff", "#007a52"), shirt: "#007a52" },
  aja: { bg: "#ffffff", ink: "#b0101f", band: solid("#d2122e"), shirt: "#ffffff" },
  psv: { bg: "#d6000f", ink: "#ffffff", band: solid("#ffffff"), shirt: "#d6000f" },
  fey: { bg: "#d6000f", ink: "#ffffff", band: solid("#ffffff"), shirt: "#d6000f" },
  gs: { bg: "#a90432", ink: "#fdb912", band: solid("#fdb912"), shirt: "#a90432" },
  fb: { bg: "#163962", ink: "#ffed00", band: solid("#ffed00"), shirt: "#163962" },
  bjk: { bg: "#141414", ink: "#ffffff", band: solid("#ffffff"), shirt: "#141414" },
  cel: { bg: "#018749", ink: "#ffffff", band: stripes("#ffffff", "#018749"), shirt: "#018749" },
  fla: { bg: "#c52613", ink: "#ffffff", band: stripes("#111111", "#c52613"), shirt: "#c52613" },
  san: { bg: "#ffffff", ink: "#111111", band: solid("#111111"), shirt: "#ffffff" },
  cor: { bg: "#ffffff", ink: "#111111", band: solid("#111111"), shirt: "#ffffff" },
  spf: { bg: "#ffffff", ink: "#b0101f", band: stripes("#d31b28", "#111111"), shirt: "#ffffff" },
  pal: { bg: "#006437", ink: "#ffffff", band: solid("#ffffff"), shirt: "#006437" },
  riv: { bg: "#ffffff", ink: "#b5121b", band: solid("#e30613"), shirt: "#ffffff" },
  boc: { bg: "#103f79", ink: "#fcd116", band: solid("#fcd116"), shirt: "#103f79" },
  nas: { bg: "#fcd116", ink: "#0b2a6b", band: solid("#0b2a6b"), shirt: "#fcd116" },
};
const FEAT_KIT: Kit = { bg: "#1c2433", ink: "#ffffff", band: solid("#e9c46a"), shirt: "#e9c46a" };

/** The main colour of a country's shirt (the shirt icon in a feat column). */
const COUNTRY_SHIRT: Record<string, string> = {
  BR: "#f4d03f", EN: "#ffffff", DE: "#ffffff", FR: "#1f3f99", ES: "#c60b1e", IT: "#1f5fbf", SC: "#1d2c5c", AR: "#75aadb", NL: "#ff7f00",
  PT: "#b5121b", TR: "#e30a17", WA: "#c8102e", IE: "#169b62", BE: "#c8102e", UY: "#5cbfeb", DK: "#c8102e", US: "#ffffff", SE: "#fecc00",
  NG: "#008751", HR: "#ffffff", CH: "#d52b1e", CO: "#fcd116", NO: "#ba0c2f", AU: "#ffcd00", PL: "#ffffff", PY: "#d52b1e", CI: "#f77f00",
  MA: "#c1272d", RS: "#c6363c", SN: "#ffffff", AT: "#ed2939", CM: "#007a5e", MX: "#006847", GH: "#ffffff", CZ: "#d7141a", GR: "#0d5eaf",
  DZ: "#ffffff", CL: "#d52b1e", JP: "#1f3f99", KR: "#c60c30", EG: "#c8102e", CA: "#d52b1e", UA: "#ffd700", RU: "#ffffff", SK: "#ffffff",
  FI: "#ffffff", IS: "#02529c", EC: "#ffd100", PE: "#ffffff", HU: "#cd2a3e", RO: "#fcd116",
};

export type CatView = { kind: "c" | "n" | "f"; id: string; name: string; full: string; kit: Kit; feat?: "wc" | "cl"; cc?: string };

/** What a category key shows, in the page's language. */
export function catView(k: string, clubs: string[], clubNames: Record<string, string>, countries: string[], feats: string[], locale: Locale, t: T): CatView {
  const i = +k.slice(1);
  if (k[0] === "c") {
    const id = clubs[i];
    const name = id === "bay" ? t.bayern : clubNames[id];
    return { kind: "c", id, name, full: name, kit: KITS[id] ?? FEAT_KIT };
  }
  if (k[0] === "f") {
    const id = feats[i] as "wc" | "cl";
    return { kind: "f", id, name: id === "wc" ? t.wc : t.cl, full: id === "wc" ? t.wcChip : t.clChip, kit: id === "cl" ? { ...FEAT_KIT, band: solid("#c9d3e0") } : FEAT_KIT, feat: id };
  }
  const cc = countries[i];
  const name = countryName(cc, locale, t);
  return { kind: "n", id: cc, name, full: name, kit: { ...FEAT_KIT, shirt: COUNTRY_SHIRT[cc] ?? "#ffffff" }, cc };
}

const regionNames = new Map<string, Intl.DisplayNames>();
export function countryName(cc: string, locale: Locale, t: T): string {
  if (cc === "EN" || cc === "SC" || cc === "WA") return t.home[cc];
  try {
    let d = regionNames.get(locale);
    if (!d) regionNames.set(locale, (d = new Intl.DisplayNames([locale], { type: "region" })));
    return d.of(cc) ?? cc;
  } catch {
    return cc;
  }
}
