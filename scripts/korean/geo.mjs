// Korean place names for the Flag Quiz and Map Quiz data (like scripts/locales/geo_names.mjs did for nl/sv):
// countries from i18n-iso-countries (ko), capitals and home-pack places from Natural Earth's NAME_KO / name_ko
// (public domain). Usage: node scripts/korean/geo.mjs <ne_10m_populated_places.geojson> <ne_10m_admin_1_states_provinces.geojson>
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const iso = require("i18n-iso-countries");
iso.registerLocale(require("i18n-iso-countries/langs/ko.json"));
const ROOT = "/home/claude/gamelake";
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const S = (p, d) => fs.writeFileSync(path.join(ROOT, p), JSON.stringify(d));
const [ppFile, admFile] = process.argv.slice(2);
const clean = (n) => n.replace(/\s*\(.*?\)\s*/g, " ").trim();
const pickName = (code) => {
  const all = iso.getName(code.toUpperCase(), "ko", { select: "all" }) || [];
  return clean(all.filter((n) => !/[,(]/.test(n)).sort((a, b) => a.length - b.length)[0] || all[0] || "");
};
const countries = J("src/games/flags/data/countries.json");
let miss = 0;
for (const c of countries) {
  const n = pickName(c.c) || ((miss++), c.n.en);
  c.n.ko = n;
  if (!c.alias.includes(n)) c.alias.push(n);
}
S("src/games/flags/data/countries.json", countries);
// capitals: Natural Earth's Korean name for the place with that English name
const pp = JSON.parse(fs.readFileSync(ppFile, "utf8")).features.map((f) => f.properties);
const by = new Map();
for (const p of pp) if (p.NAME_KO) for (const k of ["NAME", "NAMEASCII", "NAME_EN", "NAMEALT"]) if (p[k] && !by.has(p[k])) by.set(p[k], p.NAME_KO);
const EXTRA = { "Sana'a": "사나", Ngerulmud: "응게룰무드", Yaren: "야렌" };
const caps = J("src/games/flags/data/capitals.json");
for (const v of Object.values(caps)) {
  const n = EXTRA[v.en] ?? by.get(v.en) ?? v.en;
  v.ko = n;
  if (!v.alias.includes(n)) v.alias.push(n);
}
S("src/games/flags/data/capitals.json", caps);
// home packs: Korean names from admin-1 by code (kr-provinces is built by packs.mjs with its own names)
const adm = new Map(JSON.parse(fs.readFileSync(admFile, "utf8")).features.map((f) => [String(f.properties.iso_3166_2).toLowerCase(), f.properties.name_ko]));
const dir = "src/games/mapquiz/data";
let packMiss = 0;
for (const f of fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".json") && /-/.test(f) && f !== "kr-provinces.json")) {
  const d = J(`${dir}/${f}`);
  if (!d.names) continue;
  for (const [code, n] of Object.entries(d.names)) {
    if (n.ko) continue;
    const k = adm.get(code);
    n.ko = k ? k.replace(/\s*\(.*?\)\s*/g, "").trim() : ((packMiss++), n.en);
  }
  S(`${dir}/${f}`, d);
}
console.log({ countryMiss: miss, packMiss });
