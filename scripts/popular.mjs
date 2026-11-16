// Before every build: fetch this week's most played games from the live site into src/data/popular.json
// (see src/lib/popular.ts). If the site can't be reached the committed file stays as it is, so builds never fail here.
import { writeFileSync } from "node:fs";

const url = process.env.POPULAR_URL || "https://gamelake.com/api/popular";
try {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  const res = await fetch(url, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data.ids) || data.ids.some((x) => typeof x !== "string")) throw new Error("bad data");
  writeFileSync(new URL("../src/data/popular.json", import.meta.url), JSON.stringify({ updated: data.updated ?? null, ids: data.ids.slice(0, 300) }) + "\n");
  console.log(`popular: ${data.ids.length} games ranked`);
} catch (e) {
  console.log(`popular: kept the saved ranking (${e.message})`);
}
