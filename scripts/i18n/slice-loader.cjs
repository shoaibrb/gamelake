/**
 * Browser build only (next.config.ts): the text files whose language files scripts/i18n/build.mjs made before the build
 * (listed with their URLs in scripts/i18n/.built.json) become empty holders that load the page's language (transform.cjs main).
 * A file without built language files (next dev, or a file build.mjs couldn't cut) keeps every language, unchanged.
 */
const fs = require("node:fs");
const path = require("node:path");
const { main, sharedOf } = require("./transform.cjs");

const ROOT = path.resolve(__dirname, "../..");
const BUILT = path.join(__dirname, ".built.json");
let built = null;
function table() {
  if (built === null) built = fs.existsSync(BUILT) ? JSON.parse(fs.readFileSync(BUILT, "utf8")).files : {};
  return built;
}

module.exports = function sliceLoader(source) {
  const rel = path.relative(ROOT, this.resourcePath).split(path.sep).join("/");
  // every file depends on the list, cut or not: a plain `next build` (no list) used to leave whole-language modules in the
  // .next cache, and a later `npm run build` reused them (every page ~60 KB heavier until .next was deleted)
  this.addDependency(BUILT);
  const entry = table()[rel];
  if (!entry) return source;
  return main(source, rel, entry.names, entry.urls, sharedOf(source, rel));
};
