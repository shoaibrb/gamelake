// Dutch and Swedish place names for the Flag Quiz and Map Quiz data (countries from i18n-iso-countries like
// scripts/flags/build.mjs; capitals and region-pack names from /home/claude/tools/lang/work/geo_<lang>.json).
// Usage: node scripts/locales/geo_names.mjs dump   -> geo_src.json (English capitals and pack names to translate)
//        node scripts/locales/geo_names.mjs apply  -> writes nl/sv into the JSON data files
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const iso = require("i18n-iso-countries");
const ROOT = "/home/claude/gamelake", W = "/home/claude/tools/lang/work";
const NEW = (process.env.LANGS || "nl,sv").split(",");
for (const l of NEW) iso.registerLocale(require(`i18n-iso-countries/langs/${l}.json`));
const clean = (n) => n.replace(/\s*\(.*?\)\s*/g, " ").trim();
const pickName = (code, l) => {
  const all = iso.getName(code.toUpperCase(), l, { select: "all" }) || [];
  const ok = all.filter((n) => !/[,(]/.test(n) && !(n.length <= 4 && n === n.toUpperCase()));
  return clean(ok.sort((a, b) => a.length - b.length)[0] || all[0] || "");
};
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const S = (p, d) => fs.writeFileSync(path.join(ROOT, p), JSON.stringify(d));
const PACKS = fs.readdirSync(path.join(ROOT, "src/games/mapquiz/data")).filter((f) => f.endsWith(".json") && !["world.json", "europe.json", ...(process.env.SKIP_PACKS || "").split(",")].includes(f) && /-/.test(f));
const mode = process.argv[2];
if (mode === "dump") {
  const caps = J("src/games/flags/data/capitals.json");
  const src = { capitals: Object.fromEntries(Object.entries(caps).map(([k, v]) => [k, v.en])), packs: {} };
  for (const f of PACKS) { const d = J(`src/games/mapquiz/data/${f}`); src.packs[f] = Object.fromEntries(Object.entries(d.names || {}).map(([k, v]) => [k, v.en])); }
  fs.writeFileSync(`${W}/geo_src.json`, JSON.stringify(src, null, 1));
  console.log(Object.keys(src.capitals).length, Object.values(src.packs).reduce((a, p) => a + Object.keys(p).length, 0));
} else {
  const tr = Object.fromEntries(NEW.map((l) => [l, JSON.parse(fs.readFileSync(`${W}/geo_${l}.json`, "utf8"))]));
  const countries = J("src/games/flags/data/countries.json");
  let miss = 0;
  for (const c of countries) for (const l of NEW) {
    const n = pickName(c.c, l) || c.n.en; if (!pickName(c.c, l)) miss++;
    c.n[l] = n; if (!c.alias.includes(n)) c.alias.push(n);
  }
  S("src/games/flags/data/countries.json", countries);
  const caps = J("src/games/flags/data/capitals.json");
  for (const [k, v] of Object.entries(caps)) for (const l of NEW) { const n = tr[l].capitals?.[k] || v.en; v[l] = n; if (!v.alias.includes(n)) v.alias.push(n); }
  S("src/games/flags/data/capitals.json", caps);
  for (const f of PACKS) {
    const d = J(`src/games/mapquiz/data/${f}`);
    for (const [k, v] of Object.entries(d.names || {})) for (const l of NEW) v[l] = tr[l].packs?.[f]?.[k] || v.en;
    S(`src/games/mapquiz/data/${f}`, d);
  }
  console.log("countries without a local name:", miss);
}
