// Builds out/offline.json, the list of files the "Download for offline" feature saves.
// Runs after `next build` (see package.json). Input: out/offline-games.json (written by
// src/app/offline-games.json/route.ts), deleted here once read.
//
// offline.json = {
//   v:      build id; a phone whose saved games are from another build refreshes them,
//   common: files every game needs (the site's built code, fonts, Hops, icons, the offline page),
//   commonBytes,
//   games:  { <id>: { <locale>: { files: [...], bytes } } }  each game's own pages and pictures,
// }
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const read = (p) => readFileSync(join(OUT, p), "utf8");
const size = (p) => statSync(join(OUT, p)).size;
const exists = (p) => existsSync(join(OUT, p));

function walk(dir) {
  const full = join(OUT, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(`${dir}/${d.name}`) : [`${dir}/${d.name}`],
  );
}

/** /_next/static/... paths named in a page or a stylesheet. */
const staticRefs = (text) => new Set(text.match(/\/_next\/static\/[^"'\s\\)]+/g) ?? []);

/** A page path ("/games/chess/") → its exported HTML and RSC payload. */
const pageFiles = (path) => [path, `${path}index.txt`].filter((p) => exists(p.endsWith("/") ? `${p}index.html` : p));

const src = JSON.parse(read("offline-games.json"));
const buildId = readFileSync(".next/BUILD_ID", "utf8").trim();

// Every built file: the ones a page names directly, plus the ones loaded later (word lists, decks...).
const allStatic = walk("_next/static").map((p) => `/${p}`);
const common = new Set();
for (const id of Object.keys(src.games)) {
  for (const paths of Object.values(src.games[id].pages)) {
    for (const p of paths) for (const r of staticRefs(read(`${p}index.html`))) common.add(r.replace(/[?#].*$/, ""));
  }
}
for (const f of allStatic) {
  // chunks no page names are loaded on demand (a game's word list, a couples deck): every game may need them
  if (f.startsWith("/_next/static/chunks/") || f.startsWith("/_next/static/media/")) common.add(f);
}
for (const css of [...common].filter((f) => f.endsWith(".css")))
  for (const r of staticRefs(read(css))) common.add(r.replace(/[?#].*$/, ""));
// covers too (about 2 MB), so the home page and game lists still look right with no internet
for (const dir of ["hop", "cards", "couples", "covers"]) for (const f of walk(dir)) common.add(`/${f}`);
for (const f of ["/icon.svg", "/icon-192.png", "/icon-512.png", "/manifest.webmanifest", ...pageFiles("/offline/")]) common.add(f);

const known = [...common].filter((f) => exists(f.endsWith("/") ? `${f}index.html` : f));
const fileSize = (f) => size(f.endsWith("/") ? `${f}index.html` : f);
const commonBytes = known.reduce((n, f) => n + fileSize(f), 0);

const games = {};
for (const [id, g] of Object.entries(src.games)) {
  const extra = [g.cover, ...g.folders.flatMap((d) => walk(d.replace(/^\/|\/$/g, "")).map((f) => `/${f}`))].filter(Boolean);
  games[id] = {};
  for (const [locale, paths] of Object.entries(g.pages)) {
    const files = [...new Set([...paths.flatMap(pageFiles), ...extra])].filter((f) => exists(f.endsWith("/") ? `${f}index.html` : f));
    games[id][locale] = { files, bytes: files.reduce((n, f) => n + fileSize(f), 0) };
  }
}

writeFileSync(join(OUT, "offline.json"), JSON.stringify({ v: buildId, common: known, commonBytes, games }));
unlinkSync(join(OUT, "offline-games.json"));
console.log(
  `offline.json: ${Object.keys(games).length} games, shared files ${known.length} (${(commonBytes / 1e6).toFixed(1)} MB)`,
);
