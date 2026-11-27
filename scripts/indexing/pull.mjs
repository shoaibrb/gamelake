// Before every build: what was decided in the admin since the last commit (src/lib/indexPlan.ts, src/content/authors.ts).
// - index plan steps released in Admin › Search indexing → src/data/indexing/released.json
// - authors and their guides from Admin › Authors → src/data/authors.json
// A 404 (a live site older than this script) keeps the committed files. Any other failure on Cloudflare's build machine stops
// the build: building with stale data could put released pages back to noindex or drop an author, and a failed build leaves
// the live site as it was. Locally the committed files are used.
import { writeFileSync } from "node:fs";

const url = process.env.SITEDATA_URL || "https://gamelake.com/api/sitedata";
const onCloudflare = !!process.env.CF_PAGES;
let data = null;
for (let i = 0; i < 3 && !data; i++) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    const res = await fetch(`${url}?b=${Date.now()}`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (res.status === 404) {
      console.log("sitedata: not on the live site yet, kept the committed files");
      process.exit(0);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (e) {
    console.log(`sitedata: try ${i + 1} failed (${e.message})`);
    if (i < 2) await new Promise((r) => setTimeout(r, 3000));
  }
}
if (!data) {
  if (onCloudflare) {
    console.error("sitedata: the live site could not be reached; stopping so released pages and authors aren't lost");
    process.exit(1);
  }
  console.log("sitedata: kept the committed files");
  process.exit(0);
}
const okId = (x) => typeof x === "string" && /^[a-z0-9-]{1,24}$/.test(x);
const rel = data.indexing ?? {};
const steps = Array.isArray(rel.steps) ? rel.steps.filter(okId) : [];
const at = rel.at && typeof rel.at === "object" ? Object.fromEntries(Object.entries(rel.at).filter(([k, v]) => okId(k) && typeof v === "number")) : {};
writeFileSync(new URL("../../src/data/indexing/released.json", import.meta.url), JSON.stringify({ v: 1, steps, at }) + "\n");
console.log(`sitedata: ${steps.length} index plan steps released`);
if (data.authors && typeof data.authors === "object") {
  writeFileSync(new URL("../../src/data/authors.json", import.meta.url), JSON.stringify(data.authors, null, 1) + "\n");
  console.log(`sitedata: ${Object.keys(data.authors.people ?? {}).length} authors`);
}
