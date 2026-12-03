// After `next build`: the index plan's merged guides (src/data/indexing/plan.json, see src/lib/indexPlan.ts) become 301s in
// out/_redirects, and their built pages are removed so nothing can serve the old copy. Cloudflare Pages allows 2,000 static
// redirects; the build stops before going past that.
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const plan = JSON.parse(readFileSync(new URL("../../src/data/indexing/plan.json", import.meta.url), "utf8"));
const out = new URL("../../out/", import.meta.url);
const file = new URL("_redirects", out);
const MARK = "# ---- index plan: merged guides (scripts/indexing/redirects.mjs) ----";
const before = existsSync(file) ? readFileSync(file, "utf8").split(MARK)[0].trimEnd() : "";
const lines = [];
let removed = 0;
for (const [from, to] of Object.entries(plan.merged ?? {})) {
  if (!/^\/[a-z0-9\-/]+\/$/.test(from) || !/^\/[a-z0-9\-/]+\/$/.test(to)) throw new Error(`index plan: bad path ${from} → ${to}`);
  lines.push(`${from} ${to} 301`, `${from.slice(0, -1)} ${to} 301`);
  const dir = new URL(`.${from}`, out);
  if (existsSync(dir)) {
    rmSync(dir, { recursive: true, force: true });
    removed++;
  }
}
// Authors whose page address changed with their name (src/lib/authorsData.ts `moved`, pulled into src/data/authors.json):
// the old address 301s to the new one.
const authors = JSON.parse(readFileSync(new URL("../../src/data/authors.json", import.meta.url), "utf8"));
const people = authors.people ?? {};
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
let movedAuthors = 0;
for (const [from, to] of Object.entries(authors.moved ?? {})) {
  if (!ID.test(from) || !ID.test(to) || !people[to] || people[from]) continue;
  lines.push(`/authors/${from}/ /authors/${to}/ 301`, `/authors/${from} /authors/${to}/ 301`);
  movedAuthors++;
}
// Cloudflare Pages counts every rule that comes AFTER a splat (*) or placeholder (:name) line as dynamic, allows only 100
// dynamic rules, and silently skips the rest of the file past that (Dec 2026: 25 splats near the top of public/_redirects cut
// it off at rule 158, so none of the merged guides' 301s ever ran and Google and Bing reported them as 404s). So every
// splat/placeholder rule moves to the very end, below all the plain ones. No splat here covers a plain rule's path, so the
// order changes nothing else.
const isDynamic = (l) => !l.startsWith("#") && /[*:]/.test(l.trim().split(/\s+/)[0] ?? "");
const DYN_MARK = "# ---- splat and placeholder rules last (scripts/indexing/redirects.mjs): Cloudflare counts every rule after one as dynamic ----";
const beforeLines = before.split("\n").filter((l) => l !== DYN_MARK);
// From the whole file, so a second run (they sit below MARK after the first) keeps them.
const dynamic = (existsSync(file) ? readFileSync(file, "utf8") : "").split("\n").filter(isDynamic);
const all = [...beforeLines.filter((l) => !isDynamic(l)), MARK, ...lines, DYN_MARK, ...dynamic].join("\n") + "\n";
const rules = all.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
const count = rules.length;
if (dynamic.length > 100) throw new Error(`_redirects: ${dynamic.length} splat/placeholder rules, Cloudflare Pages allows 100`);
if (count - dynamic.length > 2000) throw new Error(`_redirects: ${count - dynamic.length} plain rules, Cloudflare Pages allows 2,000`);
writeFileSync(file, all);
console.log(`index plan: ${lines.length / 2 - movedAuthors} merged guides and ${movedAuthors} renamed authors redirected (${removed} old pages removed), ${count} redirect rules in all (${dynamic.length} with splats, last)`);
