/**
 * Builds the Flag Quiz data from open data:
 *  - outlines + centroids: Natural Earth via world-atlas (public domain), 50m countries
 *  - names in 10 languages: i18n-iso-countries (MIT), with hand overrides in names-overrides.json
 *  - continents: countries-list (MIT)
 *  - flags: flag-icons (MIT), copied to public/flags/<code>.svg
 * Output: src/games/flags/data/countries.json (no outlines) and src/games/flags/data/shapes.json (outlines, loaded lazily).
 * Run: node scripts/flags/build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { feature, merge } from "topojson-client";
import { geoArea, geoCentroid, geoMercator, geoPath, geoBounds } from "d3-geo";

const require = createRequire(import.meta.url);
const iso = require("i18n-iso-countries");
const { countries: CL } = require("countries-list");
const LOCALES = ["en", "es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv"];
for (const l of LOCALES) iso.registerLocale(require(`i18n-iso-countries/langs/${l}.json`));

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const topo = require("world-atlas/countries-50m.json");
const feats = feature(topo, topo.objects.countries).features;
const overrides = JSON.parse(fs.readFileSync(path.join(root, "scripts/flags/names-overrides.json"), "utf8"));
// not countries people would guess: uninhabited or research territories
// IL: GameLake does not include Israel (its name, flag or anything related) anywhere on the site.
const SKIP = new Set(["IL", "AQ", "BV", "HM", "UM", "GS", "TF", "IO", "CX", "CC", "NF", "PN", "SH", "FK", "WF", "MF", "BL", "PM", "SX", "AX", "GG", "JE", "IM", "AS", "MP", "GU", "VI", "AI", "MS", "TC", "VG", "KY", "BM", "CK", "NU", "TK", "PF", "NC", "AW", "CW", "EH", "HK", "MO", "FO", "GL", "PR"]);

const clean = (n) => n.replace(/\s*\(.*?\)\s*/g, " ").trim();
function pickName(code, l) {
  const o = overrides[code]?.[l];
  if (o) return o;
  if (l === "en" && CL[code]) return CL[code].name;
  const all = iso.getName(code, l, { select: "all" }) || [];
  const ok = all.filter((n) => !/[,(]/.test(n) && !(n.length <= 4 && n === n.toUpperCase()));
  return clean(ok.sort((a, b) => a.length - b.length)[0] || all[0] || code);
}

/** Drops points closer than 1 unit to the last kept one and rings smaller than 1.2 units, so outlines stay light. */
function simplify(d) {
  const rings = d.split("M").filter(Boolean);
  const keep = [];
  for (const r of rings) {
    const pts = r.replace(/Z/g, "").split("L").map((p) => p.split(",").map(Number));
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    if (Math.max(...xs) - Math.min(...xs) < 1.2 && Math.max(...ys) - Math.min(...ys) < 1.2 && rings.length > 1) continue;
    const kept = [pts[0]];
    for (const p of pts.slice(1)) {
      const q = kept[kept.length - 1];
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= 1.0) kept.push(p);
    }
    if (kept.length < 3) continue;
    keep.push("M" + kept.map((p) => `${+p[0].toFixed(1)},${+p[1].toFixed(1)}`).join("L") + "Z");
  }
  return keep.join("") || d;
}

const out = [];
const shapes = {};
// some codes have several features (e.g. a country and its small islands): keep the biggest
const byCode = new Map();
// GameLake content rule (Shoaib, 9 Nov 2026): that land is drawn as part of Palestine's outline
const mergeInto = { IL: "PS" };
const extra = new Map();
for (const f of feats) {
  const a2 = f.id ? iso.numericToAlpha2(f.id) : null;
  if (!a2) continue;
  if (mergeInto[a2]) {
    (extra.get(mergeInto[a2]) ?? extra.set(mergeInto[a2], []).get(mergeInto[a2])).push(f);
    continue;
  }
  const ar = Math.min(geoArea(f), 4 * Math.PI - geoArea(f));
  if (!byCode.has(a2) || byCode.get(a2).ar < ar) byCode.set(a2, { f, ar });
}
for (const [a2, { f, ar }] of byCode) {
  if (SKIP.has(a2) || !CL[a2]) continue;
  const flag = path.join(root, "node_modules/flag-icons/flags/4x3", `${a2.toLowerCase()}.svg`);
  if (!fs.existsSync(flag)) continue;
  const [lon, lat] = geoCentroid(f);
  const area = ar;
  const names = {};
  const alias = new Set();
  for (const l of LOCALES) {
    names[l] = pickName(a2, l);
    for (const n of iso.getName(a2, l, { select: "all" }) || []) alias.add(clean(n));
    alias.add(names[l]);
  }
  for (const n of CL[a2].alias || []) alias.add(n);
  alias.add(CL[a2].name);
  for (const n of overrides[a2]?.alias || []) alias.add(n);
  // outline in a 100×100 box (Mercator fitted to the country; very wide countries keep their shape)
  const shape = extra.has(a2)
    ? { type: "Feature", properties: {}, geometry: merge(topo, topo.objects.countries.geometries.filter((g) => [a2, ...Object.keys(mergeInto).filter((k) => mergeInto[k] === a2)].includes(iso.numericToAlpha2(g.id)))) }
    : f;
  const proj = geoMercator().rotate([-lon, 0]).fitExtent([[4, 4], [96, 96]], shape);
  const d = simplify(geoPath(proj)(shape));
  shapes[a2.toLowerCase()] = d;
  out.push({
    c: a2.toLowerCase(),
    ct: CL[a2].continent,
    lat: +lat.toFixed(2),
    lon: +lon.toFixed(2),
    area: Math.round((area * 510072000) / (4 * Math.PI)), // km², roughly
    n: names,
    alias: [...alias].filter((x) => x && x.length > 1),
  });
  const dest = path.join(root, "public/flags", `${a2.toLowerCase()}.svg`);
  if (!fs.existsSync(dest)) fs.copyFileSync(flag, dest);
}
out.sort((a, b) => b.area - a.area);
fs.mkdirSync(path.join(root, "src/games/flags/data"), { recursive: true });
fs.writeFileSync(path.join(root, "src/games/flags/data/countries.json"), JSON.stringify(out));
fs.writeFileSync(path.join(root, "src/games/flags/data/shapes.json"), JSON.stringify(shapes));
console.log("countries", out.length, "shapes KB", Math.round(JSON.stringify(shapes).length / 1024), "data KB", Math.round(JSON.stringify(out).length / 1024));
