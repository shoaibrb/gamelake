// Before every build: fetch this week's most played games from the live site into src/data/popular.json
// (see src/lib/popular.ts). If the site can't be reached the committed file stays as it is, so builds never fail here.
import { writeFileSync } from "node:fs";

const cleanPlays = (p) =>
  Object.fromEntries(Object.entries(p && typeof p === "object" ? p : {}).filter(([k, v]) => /^[a-z0-9-]{1,40}$/.test(k) && Number.isFinite(v) && v > 0));
const url = process.env.POPULAR_URL || "https://gamelake.com/api/popular";
try {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  const res = await fetch(url, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data.ids) || data.ids.some((x) => typeof x !== "string")) throw new Error("bad data");
  writeFileSync(new URL("../src/data/popular.json", import.meta.url), JSON.stringify({ updated: data.updated ?? null, ids: data.ids.slice(0, 300), plays: cleanPlays(data.plays) }) + "\n");
  console.log(`popular: ${data.ids.length} games ranked`);
} catch (e) {
  console.log(`popular: kept the saved ranking (${e.message})`);
}

// The category pages' featured games picked in Admin › Home spotlight (src/lib/featured.ts), baked into the pages so they are
// right without a request; the page checks /api/config again in the browser for picks made after this build.
const confUrl = process.env.CONFIG_URL || "https://gamelake.com/api/config";
try {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  const res = await fetch(confUrl, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const f = (await res.json()).featured;
  if (!f || typeof f.cats !== "object" || Array.isArray(f.cats)) throw new Error("no featured picks");
  const cats = {};
  for (const [k, v] of Object.entries(f.cats)) {
    if (!v || typeof v.game !== "string" || typeof v.tag !== "string") continue;
    cats[k] = { game: v.game, tag: v.tag, ...(typeof v.from === "string" ? { from: v.from } : {}), ...(typeof v.to === "string" ? { to: v.to } : {}) };
  }
  writeFileSync(new URL("../src/data/featured.json", import.meta.url), JSON.stringify({ v: 1, cats }) + "\n");
  console.log(`featured: ${Object.keys(cats).length} category picks`);
} catch (e) {
  console.log(`featured: kept the saved picks (${e.message})`);
}

// The home wall's pins from Admin › Home spotlight › Game wall (src/lib/homeWall.ts), baked in so the built page already shows
// them; the page checks /api/config again for pins made after this build. The API sends only clean settings.
try {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  const res = await fetch(confUrl, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const w = (await res.json()).wall;
  if (!w || typeof w.rules !== "object" || Array.isArray(w.rules)) throw new Error("no wall pins");
  writeFileSync(new URL("../src/data/wall.json", import.meta.url), JSON.stringify({ v: 1, rules: w.rules }) + "\n");
  console.log(`wall: pins for ${Object.keys(w.rules).length} languages`);
} catch (e) {
  console.log(`wall: kept the saved pins (${e.message})`);
}

// The home rows' pins from Admin › Home spotlight › Home rows (src/lib/homeWall.ts), baked in the same way.
try {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  const res = await fetch(confUrl, { signal: ctrl.signal });
  clearTimeout(timer);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const r = (await res.json()).rows;
  if (!r || typeof r.rules !== "object" || Array.isArray(r.rules)) throw new Error("no row pins");
  writeFileSync(new URL("../src/data/rows.json", import.meta.url), JSON.stringify({ v: 1, rules: r.rules }) + "\n");
  console.log(`rows: pins for ${Object.keys(r.rules).length} languages`);
} catch (e) {
  console.log(`rows: kept the saved pins (${e.message})`);
}
