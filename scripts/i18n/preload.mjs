/**
 * After next build: each page names the language files its game will ask for (src/lib/localeSlices.ts), so they download
 * alongside the game's own code instead of after it. Reads .next/gl-slices.json (written by next.config.ts: which client
 * file holds which cut text module) and scripts/i18n/.built.json (each module's file per language, by build.mjs). A page's
 * language is its <html lang>.
 *
 *   node scripts/i18n/preload.mjs   (run by npm run build, before offline-manifest.mjs, which then saves them with the game)
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const { mains } = JSON.parse(readFileSync(".next/gl-slices.json", "utf8"));
const { files: built } = JSON.parse(readFileSync("scripts/i18n/.built.json", "utf8"));
const LANG = { en: "en", es: "es", "pt-BR": "pt", tr: "tr", fr: "fr", de: "de", pl: "pl", it: "it", nl: "nl", sv: "sv", ja: "ja", ko: "ko" };

function* pages(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) yield* pages(p);
    else if (e.endsWith(".html")) yield p;
  }
}

let touched = 0;
let links = 0;
for (const p of pages(OUT)) {
  let html = readFileSync(p, "utf8");
  if (html.includes('data-gl-slice')) continue; // already done (the script ran twice)
  const lang = LANG[/<html[^>]*\slang="([^"]+)"/.exec(html)?.[1] ?? ""];
  if (!lang) continue;
  const named = new Set([...html.matchAll(/\/_next\/(static\/chunks\/[^"'\s?]+\.js)/g)].map((m) => decodeURIComponent(m[1])));
  const want = new Set();
  for (const f of named) for (const mod of mains[f] ?? []) if (built[mod]?.urls[lang]) want.add(built[mod].urls[lang]);
  if (!want.size) continue;
  const tags = [...want].sort().map((f) => `<link rel="modulepreload" href="${f}" data-gl-slice=""/>`).join("");
  const at = html.indexOf("</head>");
  if (at < 0) continue;
  html = html.slice(0, at) + tags + html.slice(at);
  writeFileSync(p, html);
  touched++;
  links += want.size;
}
console.log(`language files named in ${touched} pages (${links} links)`);
