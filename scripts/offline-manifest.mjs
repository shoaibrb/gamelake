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

/** A page's game text in its own language (/gl/<hash>.js, named by scripts/i18n/preload.mjs). */
const glRefs = (page) => (exists(`${page}index.html`) ? [...read(`${page}index.html`).matchAll(/href="(\/gl\/[0-9a-f]+\.js)"/g)].map((m) => m[1]) : []);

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
// games still on a hidden playtest page (not in games.ts, so not downloadable): their own files never ride along with
// every downloaded game; files they share with real games (three.js) still do, through those games
const PLAYTEST_ONLY = [];
const playtestOnly = (f) => {
  const owners = lazyFolders(f) ?? (mainFolder(f) ? [mainFolder(f)] : null);
  return !!owners && owners.every((o) => PLAYTEST_ONLY.includes(o));
};
for (const f of [...common]) if (playtestOnly(f) || f.includes("/playtest/")) common.delete(f);
for (const f of allStatic) {
  // chunks no game claims are loaded on demand by shared code: every game may need them
  if (isGameCode(f) && claimed.has(f)) continue;
  if (playtestOnly(f) || f.includes("/playtest/")) continue;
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
    const files = [...new Set([...paths.flatMap(pageFiles), ...paths.flatMap(glRefs), ...extra])].filter((f) => exists(f.endsWith("/") ? `${f}index.html` : f));
    games[id][locale] = { files, bytes: files.reduce((n, f) => n + fileSize(f), 0) };
  }
}

// The browser asks for "[slug]" folders as %5Bslug%5D, and the saved copy is found by that exact address.
const enc = (f) => f.replace(/\[/g, "%5B").replace(/\]/g, "%5D");
for (const g of Object.values(games)) for (const l of Object.values(g)) l.files = l.files.map(enc);

// nav-warm.json: what a tap on a game needs beyond the page it's on (src/lib/navWarm.ts). `shared` per language = the code every game
// page names and that language's home page doesn't (the game page's frame, ~280 KB gz), warmed once the page is idle; `games` = each game's
// own extra files, warmed when a finger or pointer lands on its card. Without them a tap waited ~2 s on a phone with nothing moving.
const refsOf = (p) => [...staticRefs(read(`${p}index.html`))].map((r) => r.replace(/[?#].*$/, "")).filter((r) => /\.(js|css)$/.test(r));
const short = (f) => f.replace("/_next/static/", "");
const warmShared = {};
const warmGames = {};
const locales = [...new Set(Object.values(src.games).flatMap((g) => Object.keys(g.pages)))];
for (const locale of locales) {
  const home = new Set(refsOf(locale === "en" ? "/" : `/${locale}/`));
  const pages = Object.values(src.games).map((g) => g.pages[locale]?.[0]).filter(Boolean);
  const count = new Map();
  for (const p of pages) for (const r of new Set(refsOf(p))) if (!home.has(r)) count.set(r, (count.get(r) ?? 0) + 1);
  warmShared[locale] = [...count].filter(([, n]) => n >= pages.length * 0.9).map(([r]) => short(r));
}
const sharedEn = new Set([...Object.values(warmShared)].flat());
const homeEn = new Set(refsOf("/").map(short));
for (const [id, g] of Object.entries(src.games)) {
  const p = g.pages.en?.[0];
  if (!p) continue;
  // plus the 3D games' big lazy code (three.js, the scene), so it is on its way before the page even asks for it
  // (Rooftop and Drift load with ssr: false, so their pages name none of their own code: found by folder instead)
  const folder = { rooftop: "rooftoprush" }[id] ?? id;
  const heavy = allStatic
    .filter((f) => gameCode[id].has(f) || mainFolder(f) === folder || lazyFolders(f)?.includes(folder))
    .filter((f) => mainFolder(f) === folder || /__(three|clipper|scene|RooftopRush)\.[0-9a-f]+\.js$/.test(f))
    .map(short);
  warmGames[id] = [...new Set([...refsOf(p).map(short).filter((r) => !sharedEn.has(r) && !homeEn.has(r)), ...heavy])];
}
const shared = {};
for (const [l, list] of Object.entries(warmShared)) {
  const k = JSON.stringify(list);
  shared[l] = Object.entries(shared).find(([, v]) => JSON.stringify(v) === k)?.[0] ?? list; // same list → name the first language
}
// sizes for the loading bars of the 3D games (src/games/shared/loadProgress.ts): their big code and their art folders
const sizes = {};
for (const list of Object.values(warmGames)) for (const f of list) if (f.includes("__")) sizes[f] = size(`_next/static/${f}`);
for (const dir of ["pool", "rooftop", "penalty"]) for (const f of walk(dir)) sizes[`/${f}`] = size(f);
writeFileSync(join(OUT, "nav-warm.json"), JSON.stringify({ v: buildId, shared, games: warmGames, sizes }));
// nav-warm-<locale>.json: each game's text in that language (/gl/…), warmed with the game's own files (src/lib/navWarm.ts)
for (const locale of locales) {
  const text = {};
  for (const [id, g] of Object.entries(src.games)) {
    const p = g.pages[locale]?.[0];
    const list = p ? glRefs(p) : [];
    if (list.length) text[id] = list.map((u) => u.slice("/gl/".length, -".js".length));
  }
  writeFileSync(join(OUT, `nav-warm-${locale}.json`), JSON.stringify({ v: buildId, text }));
}

writeFileSync(join(OUT, "offline.json"), JSON.stringify({ v: buildId, common: known.map(enc), commonBytes, games }));
unlinkSync(join(OUT, "offline-games.json"));
console.log(
  `offline.json: ${Object.keys(games).length} games, shared files ${known.length} (${(commonBytes / 1e6).toFixed(1)} MB)`,
);
