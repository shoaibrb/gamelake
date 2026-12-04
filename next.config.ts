import type { NextConfig } from "next";
import { execSync } from "node:child_process";

function buildId() {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "dev";
  }
}

// The bits of webpack's module/chunk graph the split rules below read.
type Mod = { resource?: string };
type Origin = { module?: { resource?: string; context?: string } | null; request?: string };
type Chunk = { canBeInitial(): boolean; hasRuntime(): boolean; groupsIterable: Iterable<{ origins: Origin[] }> };
type ChunkGraph = { getModuleChunksIterable(m: Mod): Iterable<Chunk> };
type Lazy = { games: string[]; tag: string };

/** A file in a game's own folder, src/games/<id>/ (not the shared kits). */
const GAME_DIR = /[\\/]src[\\/]games[\\/](?!shared[\\/]|cards[\\/])([^\\/]+)[\\/]/;

/** The game folder a chunk opened by GameSwitch (next/dynamic) belongs to, or null for any other chunk. */
function switchGame(chunk: Chunk): string | null {
  if (chunk.canBeInitial()) return null;
  for (const g of chunk.groupsIterable)
    for (const o of g.origins) {
      if (!/[\\/]components[\\/]GameSwitch\.tsx$/.test(o.module?.resource ?? "")) continue;
      const m = /^@\/games\/([^/]+)\//.exec(o.request ?? "");
      if (m && m[1] !== "shared" && m[1] !== "cards") return m[1];
    }
  return null;
}

/**
 * A chunk a game's own code loads later: every game folder that loads it (the same word list can be asked for by
 * Word Guess, Word Quad and Hangman; webpack makes that one chunk) and a short tag from what was asked for.
 * Web Workers (the board games' bots) carry their own runtime and stay one self-contained file.
 */
function lazyOf(chunk: Chunk): Lazy | null {
  if (chunk.canBeInitial() || chunk.hasRuntime() || switchGame(chunk)) return null;
  const games = new Set<string>();
  let tag = "";
  for (const g of chunk.groupsIterable)
    for (const o of g.origins) {
      const m = GAME_DIR.exec(`${o.module?.resource ?? o.module?.context ?? ""}/`);
      if (!m) continue;
      games.add(m[1]);
      const t = (o.request ?? "x").replace(/^(\.\.?\/)+/, "").replace(/\.(json|tsx?|jsx?)$/, "").replace(/[^A-Za-z0-9.]+/g, "-").replace(/^-|-$/g, "");
      if (!tag || t.length < tag.length || (t.length === tag.length && t < tag)) tag = t; // the shortest: "words-en.answers"
    }
  return games.size ? { games: [...games], tag: tag.slice(0, 48) || "x" } : null;
}

/** The games (by `of`) whose chunks hold this module. */
function ownersOf(module: Mod, chunkGraph: ChunkGraph, of: (c: Chunk) => string | null): Set<string> {
  const out = new Set<string>();
  for (const c of chunkGraph.getModuleChunksIterable(module)) {
    const g = of(c);
    if (g) out.add(g);
  }
  return out;
}

/**
 * GameLake is exported as a static site (HTML, CSS, JS and game files only),
 * so it can be served from a CDN with no server to scale.
 */
const nextConfig: NextConfig = {
  // Types and lint are checked by scripts/release-check.mjs (tsc + eslint) before every push to main. Next's own pass repeated
  // them inside the build and, with twelve locales, pushed it past 8 GB, the memory of Cloudflare's build machines (20 Nov 2026:
  // the build was OOM-killed at "checking validity of types"; without it the build peaks at ~4.9 GB).
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  // CSS stays with the code that imports it (4 Dec 2026). Next's default (`cssChunking: true`) merged CSS files across pages into
  // ~100 KB bundles: Sudoku's page loaded 14 style files (~440 KB, ~107 KB gzip) holding the couples frame, Me, the Christmas
  // page, two card games… and none of the page can paint until every style file is in.
  experimental: { cssChunking: false },
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BUILD: buildId(), NEXT_PUBLIC_BUILD_AT: new Date().toISOString() },
  // One script file per game (src/games/<id>/), so a game page loads only its own game and not
  // every game's code. Shared code (games/shared, games/cards ...) stays in the common files.
  webpack(config, { isServer }) {
    if (!isServer) {
      const groups = config.optimization.splitChunks.cacheGroups;
      // three.js is its own file, loaded only by the 3D games (named like a lazy piece, so scripts/offline-manifest.mjs saves it
      // with each of them). It used to be named "game-minigolf": webpack glued it into Mini Golf's own file, and Pool, Rooftop
      // Scramble, Drift and Escape Room each downloaded all of Mini Golf (1.3 MB) to get it (21 Nov 2026). Keep the list in step
      // with the game folders that import "three".
      groups.three = {
        // only the core (three/build): the add-ons in three/examples (Pool's area-light tables alone are ~40 KB gzip,
        // the loaders, bloom) stay with the games that import them instead of riding along to every 3D game
        test: /[\\/]node_modules[\\/]three[\\/]build[\\/]/,
        name: "game-dirtflip_drift_escaperoom_goose_minigolf_penalty_pool_puddle_riftpatrol_rooftoprush_starseed_streetfootball_towerdefense__three",
        chunks: "all",
        enforce: true,
        priority: 60,
      };
      // clipper-lib (Mini Golf's course outlines, Pool's pocket cuts) is its own file too, for the same reason
      groups.clipper = {
        test: /[\\/]node_modules[\\/]clipper-lib[\\/]/,
        name: "game-minigolf_pool__clipper",
        chunks: "all",
        enforce: true,
        priority: 60,
      };
      // A game's own code: the modules only that game's GameSwitch chunk uses. Only those chunks take part, so a game
      // file shared code also imports (a strings file, an engine helper) stays with the shared code instead of pulling
      // the whole game onto every page, and a file two games share (Word Guess parts in Hangman) stays shared.
      groups.perGame = {
        chunks: (c: Chunk) => switchGame(c) !== null,
        test(module: Mod, { chunkGraph }: { chunkGraph: ChunkGraph }) {
          return GAME_DIR.test(module.resource ?? "") && ownersOf(module, chunkGraph, switchGame).size === 1;
        },
        name(module: Mod, chunks: Chunk[]) {
          return `game-${[...new Set(chunks.map(switchGame))].filter(Boolean)[0]}`;
        },
        enforce: true,
        priority: 50,
      };
      // What a game loads later (one language's word list, one couples deck, a 3D scene): its own file per piece,
      // named after the game that loads it, never glued into the game's main file (all 12 languages at once).
      // scripts/offline-manifest.mjs saves these with the game(s) named before "__".
      groups.gameLazy = {
        chunks: (c: Chunk) => lazyOf(c) !== null,
        test(module: Mod, { chunkGraph }: { chunkGraph: ChunkGraph }) {
          for (const c of chunkGraph.getModuleChunksIterable(module)) if (c.canBeInitial() || switchGame(c)) return false;
          return true;
        },
        name(module: Mod, chunks: Chunk[]) {
          const found = chunks.map(lazyOf).filter((x): x is Lazy => x !== null).sort((a, b) => (a.tag < b.tag ? -1 : 1));
          const owners = [...new Set(found.flatMap((x) => x.games))].sort().join("_");
          return `game-${owners}__${found[0]?.tag ?? "x"}`;
        },
        enforce: true,
        priority: 45,
      };
    }
    if (!isServer) {
      // Game text in the page's language only (src/lib/localeSlices.ts): the text files listed in scripts/i18n/slices.json are cut
      // per language in the browser build; the server build keeps every language, so the HTML is complete.
      config.module.rules.push({
        test: /\.tsx?$/,
        include: require("node:path").join(__dirname, "src"),
        enforce: "pre",
        use: [{ loader: require("node:path").join(__dirname, "scripts/i18n/slice-loader.cjs") }],
      });
      // .next/gl-slices.json: which client file holds which cut text module, for scripts/i18n/preload.mjs (names a page's
      // language files in its HTML) and scripts/offline-manifest.mjs (saves them with the game).
      config.plugins.push({
        apply(compiler: { hooks: { afterEmit: { tap(n: string, f: (c: unknown) => void): void } } }) {
          compiler.hooks.afterEmit.tap("gl-slices", (comp) => {
            const c = comp as {
              chunks: Iterable<{ files: Set<string> }>;
              chunkGraph: { getChunkModulesIterable(ch: unknown): Iterable<{ resource?: string; modules?: { resource?: string }[] }> };
            };
            const fs = require("node:fs");
            const path = require("node:path");
            const builtFile = path.join(__dirname, "scripts/i18n/.built.json");
            const built: Record<string, unknown> = fs.existsSync(builtFile) ? JSON.parse(fs.readFileSync(builtFile, "utf8")).files : {};
            const mains: Record<string, string[]> = {};
            for (const ch of c.chunks) {
              const f = [...ch.files].find((x) => x.endsWith(".js"));
              if (!f) continue;
              for (const m of c.chunkGraph.getChunkModulesIterable(ch))
                for (const r of (m.modules ?? [m]).map((x) => x.resource ?? "")) {
                  const rel = path.relative(__dirname, r).split(path.sep).join("/");
                  if (!built[rel]) continue;
                  const list = (mains[f] ??= []);
                  if (!list.includes(rel)) list.push(rel);
                }
            }
            fs.writeFileSync(path.join(__dirname, ".next/gl-slices.json"), JSON.stringify({ mains }));
          });
        },
      });
    }
    if (!isServer && process.env.CHUNK_MAP) {
      // CHUNK_MAP=<file> next build: writes which source files went into which client file, with sizes (for page weight work).
      config.plugins.push({
        apply(compiler: { hooks: { afterEmit: { tap(n: string, f: (c: unknown) => void): void } } }) {
          compiler.hooks.afterEmit.tap("chunk-map", (comp) => {
            const c = comp as {
              chunks: Iterable<{ files: Set<string> }>;
              chunkGraph: { getChunkModulesIterable(ch: unknown): Iterable<{ resource?: string; identifier(): string; size(): number; modules?: { resource?: string; size(): number }[] }> };
            };
            const out: Record<string, [string, number][]> = {};
            for (const ch of c.chunks) {
              const f = [...ch.files].find((x) => x.endsWith(".js"));
              if (!f) continue;
              const rows: [string, number][] = [];
              for (const m of c.chunkGraph.getChunkModulesIterable(ch)) {
                if (m.modules) for (const s of m.modules) rows.push([s.resource ?? "?", s.size()]);
                else rows.push([m.resource ?? m.identifier().slice(0, 120), m.size()]);
              }
              out[f] = rows;
            }
            require("node:fs").writeFileSync(process.env.CHUNK_MAP as string, JSON.stringify(out));
          });
        },
      });
    }
    return config;
  },
};

export default nextConfig;
