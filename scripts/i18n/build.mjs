/**
 * Before next build: one small file per language for every text file in scripts/i18n/slices.json (transform.cjs slice,
 * bundled by esbuild into public/gl/<hash>.js, native ES modules outside webpack). Writes scripts/i18n/.built.json
 * (file → record names + each language's URL) for slice-loader.cjs. A file whose language bundle would pull in other code
 * (a stylesheet, another module's data) is left whole: its records keep every language.
 *
 *   node scripts/i18n/build.mjs   (run by npm run build)
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const require = createRequire(import.meta.url);
const { LOCALES, slice, sharedOf, eagerCalls, resolveSpec } = require("./transform.cjs");
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const OUT = join(ROOT, "public/gl");
const slices = JSON.parse(readFileSync(join(HERE, "slices.json"), "utf8")).slices;

// Every import of a language file comes from the page (the bridge below), so it carries no other code; this is a safety net.
const ALLOWED = [];
const MAX_EXTRA = 1000; // bytes of other modules' code a language file may bring
const MIN_SOURCE = 4000; // smaller text files stay whole: a request of their own costs more than it saves

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// a language file that calls into another cut module while it loads would find that module's text still on its way: that
// module stays whole
const out_ = new Set();
for (let changed = true; changed; ) {
  changed = false;
  for (const [rel, names] of Object.entries(slices)) {
    if (out_.has(rel)) continue;
    const abs = join(ROOT, rel);
    for (const spec of eagerCalls(slice(readFileSync(abs, "utf8"), rel, names, "en"), rel)) {
      const dep = resolveSpec(abs, spec);
      if (dep && slices[dep] && !out_.has(dep)) {
        out_.add(dep);
        changed = true;
      }
    }
  }
}

const files = {};
const skipped = [...out_].map((rel) => `${rel}: another cut module's language file calls it while loading`);
let bytes = 0;
for (const [rel, names] of Object.entries(slices)) {
  if (out_.has(rel)) continue;
  const abs = join(ROOT, rel);
  const src = readFileSync(abs, "utf8");
  const urls = {};
  const sizes = {};
  let why = null;
  for (const loc of LOCALES) {
    const r = await build({
      stdin: { contents: slice(src, rel, names, loc), resolveDir: dirname(abs), sourcefile: rel, loader: rel.endsWith("x") ? "tsx" : "ts" },
      bundle: true,
      write: false,
      format: "esm",
      target: "es2020",
      minify: true,
      charset: "utf8", // Japanese and Korean as they are, not \uXXXX escapes
      treeShaking: true,
      jsx: "automatic",
      metafile: true,
      logLevel: "silent",
      alias: { "@": join(ROOT, "src") },
      define: { "process.env.NODE_ENV": '"production"' },
      plugins: [
        {
          // the text file's imports come from the page (src/lib/localeSlices.ts __glShare): the language file carries none
          name: "bridge",
          setup(b) {
            b.onResolve({ filter: /.*/ }, (a) => {
              if (a.kind === "dynamic-import") return undefined; // a lazy load must stay webpack's (and the file stays whole: it brings code)
              if ((a.importer !== "<stdin>" && !a.importer.split("\\").join("/").endsWith(rel)) || /\.css$/.test(a.path)) return undefined; // the text file's own imports
              const key = /^(\.|@\/)/.test(a.path) ? resolveSpec(abs, a.path) : a.path;
              return key ? { path: key, namespace: "page", sideEffects: false } : undefined;
            });
            b.onLoad({ filter: /.*/, namespace: "page" }, (a) => ({ contents: `module.exports = globalThis.__glShared[${JSON.stringify(a.path)}];`, loader: "js" }));
          },
        },
        {
          // a stylesheet means the text reaches into the page's look: such a file stays whole
          name: "no-css",
          setup(b) {
            b.onResolve({ filter: /\.css$/ }, (a) => ({ path: a.path, namespace: "css", sideEffects: false }));
            b.onLoad({ filter: /.*/, namespace: "css" }, () => ({ contents: "export default new Proxy({}, { get: () => { throw 1 } });", loader: "js" }));
          },
        },
      ],
    }).catch((e) => ({ error: e }));
    if (r.error) {
      why = `build failed: ${String(r.error.message).split("\n")[0]}`;
      break;
    }
    const out = r.outputFiles[0].contents;
    const extra = Object.entries(r.metafile.outputs[Object.keys(r.metafile.outputs)[0]].inputs)
      .filter(([f]) => f !== "<stdin>" && !f.startsWith("page:") && !f.split("\\").join("/").endsWith(rel)) // itself, the page's modules
      .filter(([f]) => !ALLOWED.some((a) => a.test(relative(ROOT, resolve(ROOT, f)).split("\\").join("/"))));
    const extraBytes = extra.reduce((n, [, v]) => n + v.bytesInOutput, 0);
    if (extra.some(([f]) => f.startsWith("css:")) || extraBytes > MAX_EXTRA) {
      why = `brings ${extra.map(([f, v]) => `${f} (${v.bytesInOutput} B)`).join(", ")}`;
      break;
    }
    const name = createHash("sha256").update(out).digest("hex").slice(0, 16) + ".js";
    writeFileSync(join(OUT, name), out);
    urls[loc] = `/gl/${name}`;
    sizes[loc] = out.length;
    bytes += out.length;
  }
  // not worth a request of its own: a small file, or one whose language file is most of the whole file (shared code inside)
  if (!why && src.length < MIN_SOURCE) why = `only ${src.length} B`;
  if (!why) {
    const most = Math.max(...Object.values(sizes));
    if (most > src.length * 0.5) why = `a language file is ${most} B of ${src.length} B`;
  }
  if (why) {
    skipped.push(`${rel}: ${why}`);
    for (const u of Object.values(urls)) rmSync(join(OUT, u.slice("/gl/".length)), { force: true });
    bytes -= Object.values(sizes).reduce((a, b) => a + b, 0);
  }
  else files[rel] = { names, urls };
}
writeFileSync(join(HERE, ".built.json"), JSON.stringify({ files }));
console.log(`i18n: ${Object.keys(files).length} text files cut into ${Object.keys(files).length * LOCALES.length} language files (${Math.round(bytes / 1024)} KB); ${skipped.length} kept whole`);
if (process.argv.includes("--why")) console.log(skipped.join("\n"));
