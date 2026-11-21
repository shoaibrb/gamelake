/**
 * Page weight and 3D asset budgets (the hard rule "Speed budgets" in CLAUDE.md). Runs on the built site (out/) and public/:
 *   node scripts/weight-check.mjs            check (scripts/release-check.mjs runs it after the production build)
 *   node scripts/weight-check.mjs --update   write today's page weights into scripts/weight-baseline.json; it refuses to RAISE
 *                                            a page unless --allow-raise is given too (only with Shoaib's OK)
 * Prints one line per problem: "FAIL …" or "WARN …"; exits 1 on any FAIL.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const OUT = "out";
const BASE_FILE = "scripts/weight-baseline.json";
/** A new game page's first scripts, gzip KB (shell + its own game file). Existing pages are held to their baseline instead. */
const NEW_PAGE_KB = 480;
/** How much a known page may grow in one release before it fails (shared code moves a little). */
const GROW_KB = 15;
/** A game's code after its start card (its lazy files + three.js), gzip KB, before the release check warns. */
const LAZY_WARN_KB = 500;
/** Textures and pictures: longest side, file size. 360° panoramas (Escape Room) are the only larger pictures. */
const TEX_MAX_PX = 2048;
const BIG_FILE_KB = 3072;
const PNG_JPG_KB = 200;
const HDR_KB = 2048;
const PANORAMA_DIRS = ["public/escape/"];

const args = process.argv.slice(2);
const update = args.includes("--update");
const allowRaise = args.includes("--allow-raise");
const problems = [];
const fail = (m) => problems.push(`FAIL ${m}`);
const warn = (m) => problems.push(`WARN ${m}`);

const gzCache = new Map();
const gzKB = (file) => {
  if (!gzCache.has(file)) gzCache.set(file, fs.existsSync(file) ? zlib.gzipSync(fs.readFileSync(file), { level: 6 }).length / 1024 : 0);
  return gzCache.get(file);
};
// the page's built code, plus its game text in the page's language (/gl/…, named by scripts/i18n/preload.mjs)
const scriptsOf = (html) => [
  ...new Set([...html.matchAll(/\/_next\/static\/chunks\/[^"'\s\\]+?\.js|\/gl\/[0-9a-f]+\.js/g)].map((m) => decodeURIComponent(m[0]))),
];

const base = fs.existsSync(BASE_FILE) ? JSON.parse(fs.readFileSync(BASE_FILE, "utf8")) : { pages: {}, threeOk: [] };

// ---- built pages ------------------------------------------------------------------------------------------
if (!fs.existsSync(path.join(OUT, "index.html"))) {
  console.error("weight-check: no out/ (build first)");
  process.exit(1);
}
const home = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
if (/chunks\/game-/.test(home)) fail("the home page loads a game's own file (chunks/game-…): a shared file imports from a game folder");

const now = {};
for (const slug of fs.readdirSync(path.join(OUT, "games")).sort()) {
  const file = path.join(OUT, "games", slug, "index.html");
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  const files = scriptsOf(html);
  const kb = Math.round(files.reduce((s, f) => s + gzKB(path.join(OUT, f)), 0));
  now[slug] = kb;
  const was = base.pages[slug];
  if (was == null) {
    if (kb > NEW_PAGE_KB) fail(`/games/${slug}/ loads ${kb} KB of scripts before anything shows (new pages: ≤ ${NEW_PAGE_KB} KB gzip)`);
  } else if (kb > was + GROW_KB) fail(`/games/${slug}/ grew from ${was} to ${kb} KB of first scripts (≤ +${GROW_KB} KB a release)`);
  if (files.some((f) => /__three\./.test(f)) && !base.threeOk.includes(slug))
    fail(`/games/${slug}/ loads three.js with the page: load the 3D scene with import() after the start card shows`);
}

// what each game downloads once its start card is up (its lazy files and three.js), from nav-warm.json
const warmFile = path.join(OUT, "nav-warm.json");
if (fs.existsSync(warmFile)) {
  const warm = JSON.parse(fs.readFileSync(warmFile, "utf8"));
  for (const [id, files] of Object.entries(warm.games ?? {})) {
    const kb = Math.round(files.filter((f) => f.endsWith(".js")).reduce((s, f) => s + gzKB(path.join(OUT, "_next/static", f)), 0));
    if (kb > LAZY_WARN_KB) warn(`${id}: ${kb} KB of game code after the start card (aim ≤ ${LAZY_WARN_KB} KB gzip)`);
  }
}

// ---- public assets -----------------------------------------------------------------------------------------
function webpSize(b) {
  const kind = b.toString("ascii", 12, 16);
  if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === "VP8L") {
    const v = b.readUInt32LE(21);
    return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1];
  }
  if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  return null;
}
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else check(p);
  }
}
function check(p) {
  const kb = fs.statSync(p).size / 1024;
  const low = p.toLowerCase();
  const pano = PANORAMA_DIRS.some((d) => p.startsWith(d));
  if (kb > BIG_FILE_KB && !pano) fail(`${p} is ${Math.round(kb)} KB (one file ≤ ${BIG_FILE_KB} KB: split it, compress it or make it smaller)`);
  if (low.endsWith(".glb")) {
    const b = fs.readFileSync(p);
    const json = JSON.parse(b.toString("utf8", 20, 20 + b.readUInt32LE(12)));
    const used = json.extensionsUsed ?? [];
    if (!used.includes("EXT_meshopt_compression")) fail(`${p} is not meshopt-compressed (gltf-transform meshopt)`);
    if ((json.images ?? []).length && !used.includes("EXT_texture_webp") && !used.includes("KHR_texture_basisu"))
      fail(`${p} carries PNG/JPEG textures (gltf-transform webp)`);
  } else if (/\.(png|jpe?g)$/.test(low) && kb > PNG_JPG_KB) fail(`${p} is a ${Math.round(kb)} KB PNG/JPEG: use webp`);
  else if (low.endsWith(".webp") && !pano) {
    const head = Buffer.alloc(30);
    const fd = fs.openSync(p, "r");
    fs.readSync(fd, head, 0, 30, 0);
    fs.closeSync(fd);
    const d = webpSize(head);
    if (d && Math.max(...d) > TEX_MAX_PX) fail(`${p} is ${d[0]}×${d[1]} (≤ ${TEX_MAX_PX} px, phones get a half-size copy)`);
  } else if (/\.(hdr|exr)$/.test(low) && kb > HDR_KB) fail(`${p} is ${Math.round(kb)} KB (environment maps ≤ ${HDR_KB} KB, 1k is plenty)`);
}
walk("public");

// ---- result ------------------------------------------------------------------------------------------------
if (update) {
  const raised = Object.entries(now).filter(([s, kb]) => base.pages[s] != null && kb > base.pages[s]);
  if (raised.length && !allowRaise) {
    console.error(`weight-check: these pages got heavier; not raising them without --allow-raise (Shoaib's OK):\n  ${raised.map(([s, kb]) => `${s} ${base.pages[s]} → ${kb}`).join("\n  ")}`);
    process.exit(1);
  }
  const pages = Object.fromEntries(Object.entries(now).map(([s, kb]) => [s, base.pages[s] != null && !allowRaise ? Math.min(kb, base.pages[s]) : kb]));
  fs.writeFileSync(BASE_FILE, JSON.stringify({ note: "First-load scripts (gzip KB) per English game page; written by node scripts/weight-check.mjs --update. Lower only, never raise to pass.", threeOk: base.threeOk, pages }, null, 1) + "\n");
  console.log(`weight-check: baseline written (${Object.keys(pages).length} pages)`);
} else {
  for (const p of problems) console.log(p);
  const mid = Object.values(now).sort((a, b) => a - b)[Object.keys(now).length >> 1];
  console.log(`weight-check: ${Object.keys(now).length} game pages, median ${mid} KB, ${problems.filter((p) => p.startsWith("FAIL")).length} fail, ${problems.filter((p) => p.startsWith("WARN")).length} warn`);
  process.exit(problems.some((p) => p.startsWith("FAIL")) ? 1 : 0);
}
