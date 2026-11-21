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
// A game's own code (chunks/game-<folder>...) is saved with that game only; see next.config.ts "perGame".
const isGameCode = (f) => f.startsWith("/_next/static/chunks/game-");
const gameCode = {}; // id → its own code files
for (const id of Object.keys(src.games)) {
  gameCode[id] = new Set();
  for (const paths of Object.values(src.games[id].pages)) {
    for (const p of paths)
      for (const raw of staticRefs(read(`${p}index.html`))) {
        const r = raw.replace(/[?#].*$/, "");
        (isGameCode(r) ? gameCode[id] : common).add(r);
      }
  }
}
// What a game loads later (chunks/game-<folder>[_<folder>]__<piece>, see next.config.ts "gameLazy": a word list,
// a couples deck, a 3D scene) goes with every game whose page loads that folder's own code (game-<folder>.… / -…).
const mainFolder = (f) => /\/chunks\/game-([a-z0-9]+)[.-]/.exec(f)?.[1];
const lazyFolders = (f) => /\/chunks\/game-([a-z0-9_]+)__/.exec(f)?.[1].split("_");
const byFolder = {}; // folder → game ids whose pages load its own code
for (const [id, files] of Object.entries(gameCode))
  for (const f of files) {
    const folder = mainFolder(f);
    if (folder) (byFolder[folder] ??= new Set()).add(id);
  }
for (const f of allStatic) {
  const owners = lazyFolders(f);
  if (!owners) continue;
  const ids = owners.flatMap((o) => [...(byFolder[o] ?? [])]);
  if (ids.length) for (const id of ids) gameCode[id].add(f);
  // an owner whose page doesn't name its own file (Rooftop Scramble, Drift) can't be matched: keep the piece in the shared files
  // so its offline copy still has it (three.js for those two)
  if (owners.some((o) => !byFolder[o])) common.add(f);
}
const claimed = new Set(Object.values(gameCode).flatMap((s) => [...s]));
for (const f of allStatic) {
  // chunks no game claims are loaded on demand by shared code: every game may need them
  if (isGameCode(f) && claimed.has(f)) continue;
  if (f.startsWith("/_next/static/chunks/") || f.startsWith("/_next/static/media/")) common.add(f);
}
for (const css of [...common].filter((f) => f.endsWith(".css")))
  for (const r of staticRefs(read(css))) common.add(r.replace(/[?#].*$/, ""));
// covers too (about 2 MB), so the home page and game lists still look right with no internet; fonts (self-hosted)
for (const dir of ["hop", "cards", "couples", "covers", "fonts"]) for (const f of walk(dir)) common.add(`/${f}`);
for (const f of ["/icon.svg", "/icon-192.png", "/icon-512.png", "/manifest.webmanifest", ...pageFiles("/offline/")]) common.add(f);

const known = [...common].filter((f) => exists(f.endsWith("/") ? `${f}index.html` : f));
const fileSize = (f) => size(f.endsWith("/") ? `${f}index.html` : f);
const commonBytes = known.reduce((n, f) => n + fileSize(f), 0);

const games = {};
for (const [id, g] of Object.entries(src.games)) {
  const extra = [...gameCode[id], g.cover, ...g.folders.flatMap((d) => walk(d.replace(/^\/|\/$/g, "")).map((f) => `/${f}`))].filter(Boolean);
  games[id] = {};
  for (const [locale, paths] of Object.entries(g.pages)) {
    const files = [...new Set([...paths.flatMap(pageFiles), ...extra])].filter((f) => exists(f.endsWith("/") ? `${f}index.html` : f));
    games[id][locale] = { files, bytes: files.reduce((n, f) => n + fileSize(f), 0) };
  }
}

// The browser asks for "[slug]" folders as %5Bslug%5D, and the saved copy is found by that exact address.
const enc = (f) => f.replace(/\[/g, "%5B").replace(/\]/g, "%5D");
for (const g of Object.values(games)) for (const l of Object.values(g)) l.files = l.files.map(enc);

writeFileSync(join(OUT, "offline.json"), JSON.stringify({ v: buildId, common: known.map(enc), commonBytes, games }));
unlinkSync(join(OUT, "offline-games.json"));
console.log(
  `offline.json: ${Object.keys(games).length} games, shared files ${known.length} (${(commonBytes / 1e6).toFixed(1)} MB)`,
);
