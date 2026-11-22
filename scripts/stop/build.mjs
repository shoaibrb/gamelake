// Builds Stop!'s word banks: src/games/stop/banks/<locale>.json = { w: what Hops says, x: other names that count as known }.
// Countries and capitals come from Flag Quiz's data (all 12 languages, aliases as extra known names); every other category
// (and the cities beyond the capitals) from the hand-written lists in scripts/stop/words/<locale>.json.
// Run: node scripts/stop/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const LOCALES = ["en", "es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv", "ja", "ko"];
const CATS = ["country", "city", "animal", "fruitveg", "name", "job", "food", "clothing", "home", "colour"];
const countries = JSON.parse(readFileSync("src/games/flags/data/countries.json", "utf8"));
const capitals = JSON.parse(readFileSync("src/games/flags/data/capitals.json", "utf8"));
// content rules (CLAUDE.md): no pig or pork words in any language
const PIG = /(\bpigs?\b|\bpiglet|\bpork|\bbacon|\bham\b|sausage|salami|pepperoni|chorizo|wurst|schwein|cerdo|porco|maiale|cochon|świni|wieprz|domuz|varken|\bkorv|豚|ぶた|とんかつ|돼지|햄|베이컨|소시지)/iu;

const uniq = (a) => [...new Set(a.filter(Boolean).map((s) => s.normalize("NFC").trim()))];
mkdirSync("src/games/stop/banks", { recursive: true });
for (const l of LOCALES) {
  const hand = JSON.parse(readFileSync(`scripts/stop/words/${l}.json`, "utf8"));
  const w = {};
  for (const c of CATS) w[c] = [];
  w.country = countries.map((c) => c.n[l]).filter(Boolean);
  w.city = [...Object.values(capitals).map((c) => c[l]), ...(hand.city ?? [])];
  for (const c of CATS) if (c !== "country" && c !== "city") w[c] = hand[c] ?? [];
  const x = {
    country: uniq(countries.flatMap((c) => c.alias ?? [])),
    city: uniq(Object.values(capitals).flatMap((c) => c.alias ?? [])),
  };
  for (const c of CATS) {
    const bad = w[c].filter((s) => PIG.test(s));
    if (bad.length) throw new Error(`${l}/${c}: content rule: ${bad.join(", ")}`);
    w[c] = uniq(w[c]);
    if (w[c].length < 25) throw new Error(`${l}/${c}: only ${w[c].length} words`);
  }
  writeFileSync(`src/games/stop/banks/${l}.json`, JSON.stringify({ w, x }));
  console.log(l, Object.fromEntries(CATS.map((c) => [c, w[c].length])));
}
