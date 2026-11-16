/**
 * Adds every article file under src/content/articles/<locale>/ that isn't imported yet to its index
 * (en: articles/index.ts, others: <locale>/index.ts):  npx tsx scripts/couples/register-articles.ts [slug …]
 * With slugs, only those English slugs (and their translations by `source`) are registered.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "../../src/content/articles");
const only = process.argv.slice(2);
const ident = (slug: string, p: string) => p + slug.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()).replace(/[^A-Za-z0-9_]/g, "");

function add(indexFile: string, dir: string, prefix: string, files: string[], importPath: (f: string) => string) {
  let s = fs.readFileSync(indexFile, "utf8");
  let n = 0;
  for (const f of files) {
    if (s.includes(`"${importPath(f)}"`)) continue;
    const id = ident(f, prefix);
    const lastImport = [...s.matchAll(/^import .*;$/gm)].pop()!;
    const at = lastImport.index! + lastImport[0].length;
    s = s.slice(0, at) + `\nimport ${id} from "${importPath(f)}";` + s.slice(at);
    const close = s.lastIndexOf("\n];");
    s = s.slice(0, close) + `\n  ${id},` + s.slice(close);
    n++;
  }
  fs.writeFileSync(indexFile, s);
  console.log(`${path.relative(root, indexFile)}: +${n}`);
}

const en = fs.readdirSync(path.join(root, "en")).filter((f) => f.endsWith(".ts") && f !== "index.ts").map((f) => f.replace(".ts", ""));
add(path.join(root, "index.ts"), path.join(root, "en"), "a_", en.filter((s) => !only.length || only.includes(s)), (f) => `./en/${f}`);
for (const l of ["es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv"]) {
  const d = path.join(root, l);
  const files = fs
    .readdirSync(d)
    .filter((f) => f.endsWith(".ts") && f !== "index.ts")
    .map((f) => f.replace(".ts", ""))
    .filter((f) => !only.length || only.includes(f));
  add(path.join(d, "index.ts"), d, "t_", files, (f) => `./${f}`);
}
