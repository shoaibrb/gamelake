/**
 * Builds the Map Quiz maps from Natural Earth (world-atlas 50m, public domain).
 * One file per region in src/games/mapquiz/data/<region>.json:
 *   { w, h, countries: { code: { d, x, y, r? } }, land: [d, ...] }
 * "countries" are the ones you can be asked and tap (codes from the Flag Quiz country list); "land" is the rest of the
 * land in view, drawn plain and never named. Tiny countries get r = a tap circle at their centre.
 * GameLake content rule (Shoaib, 9 Nov 2026): Israel is never named or asked; that land is drawn as part of Palestine.
 * Run: node scripts/mapquiz/build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { feature, merge } from "topojson-client";
import { geoMercator, geoNaturalEarth1, geoPath, geoCentroid, geoArea } from "d3-geo";

const require = createRequire(import.meta.url);
const iso = require("i18n-iso-countries");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const topo = require("world-atlas/countries-50m.json");
const feats = feature(topo, topo.objects.countries).features;
const countries = JSON.parse(fs.readFileSync(path.join(root, "src/games/flags/data/countries.json"), "utf8"));
const known = new Map(countries.map((c) => [c.c, c]));

const NEVER = new Set(["il"]);
const ME = ["bh", "cy", "eg", "ir", "iq", "jo", "kw", "lb", "om", "ps", "qa", "sa", "sy", "tr", "ae", "ye"];
const CAM = ["bz", "cr", "sv", "gt", "hn", "ni", "pa", "cu", "jm", "ht", "do", "bs", "tt", "bb", "lc", "vc", "gd", "ag", "dm", "kn"];
const inCt = (ct) => countries.filter((c) => c.ct === ct).map((c) => c.c);
const EU = [...inCt("EU"), "tr", "cy", "ru"].filter((c) => !["kz", "ge", "am", "az"].includes(c));

// view: [lonMin, latMin, lonMax, latMax] fitted with Mercator (rotated to the middle longitude)
export const REGIONS = {
  europe: { ask: EU, view: [-25, 34, 45, 71.5] },
  africa: { ask: inCt("AF"), view: [-26, -36, 58, 38] },
  asia: { ask: [...inCt("AS"), "tl"], view: [25, -11, 150, 56] },
  "middle-east": { ask: ME, view: [24, 11, 64, 43] },
  "north-america": { ask: inCt("NA"), view: [-170, 6, -50, 74] },
  "central-america": { ask: CAM, view: [-93, 6.5, -59, 27.5] },
  "south-america": { ask: inCt("SA"), view: [-83, -56, -33, 13.5] },
  oceania: { ask: inCt("OC").filter((c) => c !== "tl"), view: [110, -48, 200, 15] },
  world: { ask: countries.map((c) => c.c), view: null },
};

/** Rounds and thins a path: drops points closer than `min` to the last kept one and rings smaller than `tiny`. */
function thin(d, min, tiny) {
  if (!d) return "";
  const keep = [];
  for (const r of d.split("M").filter(Boolean)) {
    const pts = r.replace(/Z/g, "").split("L").map((p) => p.split(",").map(Number));
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    if (Math.max(...xs) - Math.min(...xs) < tiny && Math.max(...ys) - Math.min(...ys) < tiny) continue;
    const kept = [pts[0]];
    for (const p of pts.slice(1)) {
      const q = kept[kept.length - 1];
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= min) kept.push(p);
    }
    if (kept.length < 3) continue;
    keep.push("M" + kept.map((p) => `${Math.round(p[0] * 10) / 10},${Math.round(p[1] * 10) / 10}`).join("L") + "Z");
  }
  return keep.join("");
}

const W = 1000;
const outDir = path.join(root, "src/games/mapquiz/data");
fs.mkdirSync(outDir, { recursive: true });
const byCode = new Map();
for (const f of feats) {
  const raw = f.id ? iso.numericToAlpha2(f.id)?.toLowerCase() : null;
  const a2 = raw === "il" ? "ps" : raw; // drawn as part of Palestine
  const key = a2 && known.has(a2) && !NEVER.has(a2) ? a2 : null;
  if (key) (byCode.get(key) ?? byCode.set(key, []).get(key)).push(f);
  else (byCode.get("_land") ?? byCode.set("_land", []).get("_land")).push(f);
}
// Palestine as one shape (no inner lines): merge its geometries in the topology
{
  const geoms = topo.objects.countries.geometries.filter((g) => ["il", "ps"].includes(iso.numericToAlpha2(g.id)?.toLowerCase()));
  byCode.set("ps", [{ type: "Feature", id: "275", properties: {}, geometry: merge(topo, geoms) }]);
}
const sizes = {};
for (const [id, reg] of Object.entries(REGIONS)) {
  let proj;
  if (reg.view) {
    const [x0, y0, x1, y1] = reg.view;
    const mid = (x0 + x1) / 2;
    const box = { type: "Feature", geometry: { type: "MultiPoint", coordinates: [[x0, y0], [x1, y0], [x0, y1], [x1, y1], [mid, y0], [mid, y1]] } };
    proj = geoMercator().rotate([-mid, 0]);
    proj.fitWidth(W, box);
    const p = geoPath(proj).bounds(box);
    proj.translate([proj.translate()[0] - p[0][0], proj.translate()[1] - p[0][1]]);
    reg.h = Math.round(p[1][1] - p[0][1]);
    proj.clipExtent([[-5, -5], [W + 5, reg.h + 5]]);
  } else {
    proj = geoNaturalEarth1().rotate([-10, 0]);
    proj.fitWidth(W, { type: "Sphere" });
    reg.h = Math.round(geoPath(proj).bounds({ type: "Sphere" })[1][1]);
  }
  const gp = geoPath(proj);
  const ask = new Set(reg.ask.filter((c) => !NEVER.has(c)));
  const out = { w: W, h: reg.h, countries: {}, land: [] };
  const min = id === "world" ? 0.9 : 0.7;
  for (const [code, fs_] of byCode) {
    for (const f of fs_) {
      const d = thin(gp(f), min, 0.6);
      if (code !== "_land" && ask.has(code)) {
        const c = (out.countries[code] ??= { d: "" });
        c.d += d;
      } else if (d) out.land.push(d);
    }
  }
  for (const code of ask) {
    const c = (out.countries[code] ??= { d: "" });
    const k = known.get(code);
    // the tap target sits on the country's biggest piece as drawn on this map (so France's centre isn't pulled
    // toward French Guiana), or the data's centre for countries too small to draw
    let big = null, bigA = 0;
    for (const f of byCode.get(code) ?? []) {
      const polys = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates];
      for (const coords of polys) {
        const g = { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: coords } };
        const a = gp.area(g);
        const [cx, cy] = gp.centroid(g);
        const inside = cx > 4 && cy > 4 && cx < W - 4 && cy < reg.h - 4;
        if (inside && a > bigA && a < W * reg.h) {
          bigA = a;
          big = g;
        }
      }
    }
    const [x, y] = big ? gp.centroid(big) : (proj([k.lon, k.lat]) ?? [-1, -1]);
    c.x = Math.round(x * 10) / 10;
    c.y = Math.round(y * 10) / 10;
    let bw = 0, bh = 0;
    if (big) {
      const b = gp.bounds(big);
      bw = b[1][0] - b[0][0];
      bh = b[1][1] - b[0][1];
    }
    const px = big ? gp.area(big) : 0;
    const [tb, ta] = id === "world" ? [5, 22] : [14, 140];
    if (Math.max(bw, bh) < tb || px < ta) c.r = 1;
    if (x < 0 || y < 0 || x > W || y > reg.h) delete out.countries[code];
  }
  fs.writeFileSync(path.join(outDir, `${id}.json`), JSON.stringify(out));
  // a lighter copy for the guides' map diagrams (drawn into the page's HTML): half scale, whole numbers, fewer points
  const half = (d) => {
    const keep = [];
    for (const r of d.split("M").filter(Boolean)) {
      const pts = r.replace(/Z/g, "").split("L").map((q) => q.split(",").map((v) => Math.round(Number(v) / 2)));
      const kept = [pts[0]];
      for (const q of pts.slice(1)) {
        const l = kept[kept.length - 1];
        if (Math.hypot(q[0] - l[0], q[1] - l[1]) >= 1.5) kept.push(q);
      }
      if (kept.length >= 3) keep.push("M" + kept.map((q) => q.join(",")).join("L") + "Z");
    }
    return keep.join("");
  };
  const lite = { w: W / 2, h: Math.round(reg.h / 2), countries: {}, land: out.land.map(half).filter(Boolean) };
  for (const [code, c] of Object.entries(out.countries))
    lite.countries[code] = { d: half(c.d), x: Math.round(c.x / 2), y: Math.round(c.y / 2), ...(c.r ? { r: 1 } : {}) };
  fs.mkdirSync(path.join(outDir, "lite"), { recursive: true });
  fs.writeFileSync(path.join(outDir, "lite", `${id}.json`), JSON.stringify(lite));
  // the guides' base map as one cached picture (public/maps/<region>.svg); the diagrams draw only the marked countries on top
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lite.w} ${lite.h}" width="${lite.w}" height="${lite.h}">` +
    `<rect width="${lite.w}" height="${lite.h}" fill="#0b2530"/>` +
    `<path d="${lite.land.join("")}" fill="#213c46"/>` +
    `<path d="${Object.values(lite.countries).map((c) => c.d).join("")}" fill="#1d5470" stroke="#0b2530" stroke-width="0.9" stroke-linejoin="round"/>` +
    `</svg>`;
  fs.mkdirSync(path.join(root, "public/maps"), { recursive: true });
  fs.writeFileSync(path.join(root, "public/maps", `${id}.svg`), svg);
  sizes[id] = `${Object.keys(out.countries).length} countries, ${Math.round(JSON.stringify(out).length / 1024)} KB`;
}
console.log(sizes);
