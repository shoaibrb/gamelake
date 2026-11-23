/**
 * Builds Map Quiz's home-country packs (provinces, states, regions) from Natural Earth admin-1 (10m, public domain).
 * Download ne_10m_admin_1_states_provinces.geojson from github.com/nvkelso/natural-earth-vector (geojson/) and run:
 *   node scripts/mapquiz/packs.mjs /path/to/ne_10m_admin_1_states_provinces.geojson [pack ...]   (no packs = all)
 * Output: src/games/mapquiz/data/<pack>.json, the same shape as the region maps plus
 *   names: { code: { en, es, pt, tr, fr, de, it, pl, nl, sv } } and area: { code: km² }.
 * The neighbouring countries are drawn as plain land (world-atlas 50m); GameLake's content rule applies to them too
 * (that land is part of Palestine, see build.mjs), though no pack map shows that area.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { feature, merge } from "topojson-client";
import { topology } from "topojson-server";
import { geoMercator, geoAlbersUsa, geoPath, geoArea } from "d3-geo";

const require = createRequire(import.meta.url);
const iso = require("i18n-iso-countries");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const src = process.argv[2];
if (!src) throw new Error("usage: node scripts/mapquiz/packs.mjs <ne_10m_admin_1_states_provinces.geojson>");
const adm = JSON.parse(fs.readFileSync(src, "utf8")).features;
const topo = require("world-atlas/countries-50m.json");
const world = feature(topo, topo.objects.countries).features;
const L = ["en", "es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv", "ja", "ko"];
const ONLY = process.argv.slice(3);
const ovFile = path.join(root, "scripts/mapquiz/pack-names.json");
const OVERRIDES = fs.existsSync(ovFile) ? JSON.parse(fs.readFileSync(ovFile, "utf8")) : {};

/** Italian regions (the pack merges the provinces into these), names per language. */
const IT_REGIONS = {
  "Valle d'Aosta": ["Aosta Valley", "Valle de Aosta", "Vale de Aosta", "Aosta Vadisi", "Vallée d'Aoste", "Aostatal", "Valle d'Aosta", "Dolina Aosty"],
  Piemonte: ["Piedmont", "Piamonte", "Piemonte", "Piyemonte", "Piémont", "Piemont", "Piemonte", "Piemont"],
  Lombardia: ["Lombardy", "Lombardía", "Lombardia", "Lombardiya", "Lombardie", "Lombardei", "Lombardia", "Lombardia"],
  "Trentino-Alto Adige": ["Trentino-South Tyrol", "Trentino-Alto Adigio", "Trentino-Alto Ádige", "Trentino-Güney Tirol", "Trentin-Haut-Adige", "Trentino-Südtirol", "Trentino-Alto Adige", "Trydent-Górna Adyga"],
  Veneto: ["Veneto", "Véneto", "Vêneto", "Veneto", "Vénétie", "Venetien", "Veneto", "Wenecja Euganejska"],
  "Friuli-Venezia Giulia": ["Friuli-Venezia Giulia", "Friuli-Venecia Julia", "Friul-Veneza Júlia", "Friuli-Venezia Giulia", "Frioul-Vénétie Julienne", "Friaul-Julisch Venetien", "Friuli-Venezia Giulia", "Friuli-Wenecja Julijska"],
  Liguria: ["Liguria", "Liguria", "Ligúria", "Liguria", "Ligurie", "Ligurien", "Liguria", "Liguria"],
  "Emilia-Romagna": ["Emilia-Romagna", "Emilia-Romaña", "Emília-Romanha", "Emilia-Romagna", "Émilie-Romagne", "Emilia-Romagna", "Emilia-Romagna", "Emilia-Romania"],
  Toscana: ["Tuscany", "Toscana", "Toscana", "Toskana", "Toscane", "Toskana", "Toscana", "Toskania"],
  Umbria: ["Umbria", "Umbría", "Úmbria", "Umbria", "Ombrie", "Umbrien", "Umbria", "Umbria"],
  Marche: ["Marche", "Marcas", "Marcas", "Marche", "Marches", "Marken", "Marche", "Marche"],
  Lazio: ["Lazio", "Lacio", "Lácio", "Lazio", "Latium", "Latium", "Lazio", "Lacjum"],
  Abruzzo: ["Abruzzo", "Abruzos", "Abruzos", "Abruzzo", "Abruzzes", "Abruzzen", "Abruzzo", "Abruzja"],
  Molise: ["Molise", "Molise", "Molise", "Molise", "Molise", "Molise", "Molise", "Molise"],
  Campania: ["Campania", "Campania", "Campânia", "Campania", "Campanie", "Kampanien", "Campania", "Kampania"],
  Apulia: ["Apulia", "Apulia", "Apúlia", "Puglia", "Pouilles", "Apulien", "Puglia", "Apulia"],
  Basilicata: ["Basilicata", "Basilicata", "Basilicata", "Basilicata", "Basilicate", "Basilikata", "Basilicata", "Basilicata"],
  Calabria: ["Calabria", "Calabria", "Calábria", "Calabria", "Calabre", "Kalabrien", "Calabria", "Kalabria"],
  Sicily: ["Sicily", "Sicilia", "Sicília", "Sicilya", "Sicile", "Sizilien", "Sicilia", "Sycylia"],
  Sardegna: ["Sardinia", "Cerdeña", "Sardenha", "Sardinya", "Sardaigne", "Sardinien", "Sardegna", "Sardynia"],
};

/** Drops "Voivodeship", "Province of", "ili" and the like, so names read as they are said. */
function clean(n, l) {
  return n
    .replace(/^(Département |Departamento de |Voivodato de |Woiwodschaft |voïvodie (de |des |du |d')|voivodato (della |di |del |dell')|województwo |Prowincja |prowincja |Provincia de |Provincia di |Província de |Province de |Provinz )/i, "")
    .replace(/( Voivodeship| Voyvodalığı| ili| Province| Eyaleti| provincie| County|s län| län)$/i, "")
    .replace(/^(Provincie |Provincia de |Comté de |Provinz |Prowincja |Landskap )/i, "")
    .replace(/^./, (c) => (l === "pl" || l === "fr" ? c : c.toLocaleUpperCase(l)))
    .trim();
}

const PACKS = {
  "es-provinces": { cc: "ES", skip: ["ES-CE", "ES-ML"], inset: ["ES-GC", "ES-TF"], view: [-9.6, 33.6, 4.6, 44] },
  "tr-provinces": { cc: "TR", view: [25.6, 35.7, 44.9, 42.2] },
  "de-states": { cc: "DE", view: [5.6, 47.2, 15.2, 55.1] },
  "pl-voivodeships": { cc: "PL", view: [13.9, 48.9, 24.3, 55] },
  "it-regions": { cc: "IT", byRegion: true, view: [6.4, 36.5, 18.7, 47.2] },
  "us-states": { cc: "US", skip: ["US-DC"], albersUsa: true },
  "br-states": { cc: "BR", view: [-74.5, -34, -34.5, 5.5] },
  "fr-departments": { cc: "FR", skip: ["FR-GF", "FR-RE", "FR-GP", "FR-MQ", "FR-YT"], view: [-5.2, 41.2, 9.8, 51.2] },
  "nl-provinces": { cc: "NL", skip: ["NL-BQ1", "NL-BQ2", "NL-BQ3"], view: [3.2, 50.7, 7.3, 53.6] },
  "se-counties": { cc: "SE", view: [5.5, 55, 29.5, 69.3] },
  // Okinawa sits far to the south-west: drawn in a box at the bottom right over the Pacific, at the same scale (like Spain's Canaries)
  "jp-prefectures": { cc: "JP", inset: ["JP-47"], insetCorner: "br", view: [129.3, 30.9, 146, 45.6] },
  // Korea's 17 provinces and metropolitan cities (시·도); Jeju sits inside the view, no box needed
  "kr-provinces": { cc: "KR", view: [124.5, 33, 131, 38.7] },
};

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
const sizes = {};
for (const [id, pk] of Object.entries(PACKS)) {
  if (ONLY.length && !ONLY.includes(id)) continue;
  let feats = adm.filter((f) => f.properties.iso_a2 === pk.cc && !(pk.skip ?? []).includes(f.properties.iso_3166_2));
  // the places: code, names, geometry
  let places;
  if (pk.byRegion) {
    const groups = {};
    for (const f of feats) (groups[f.properties.region] ??= []).push(f);
    const t = topology(Object.fromEntries(Object.entries(groups).map(([r, fs_], i) => [`r${i}`, { type: "FeatureCollection", features: fs_ }])));
    places = Object.entries(groups).map(([r, fs_], i) => {
      const geom = merge(t, t.objects[`r${i}`].geometries);
      const nm = IT_REGIONS[r];
      if (!nm) throw new Error(`no names for ${r}`);
      return { code: `it-${r.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-+$/, "")}`, names: Object.fromEntries(L.map((l, k) => [l, nm[k]])), f: { type: "Feature", properties: {}, geometry: geom } };
    });
  } else {
    places = feats.map((f) => {
      const p = f.properties;
      const local = p.name;
      const names = {};
      for (const l of L) names[l] = clean(p[`name_${l}`] || p.name_en || local, l);
      // the country's own language uses the local, official name
      const own = { ES: "es", TR: "tr", DE: "de", PL: "pl", IT: "it", BR: "pt", FR: "fr", US: "en", NL: "nl", SE: "sv", JP: "ja", KR: "ko" }[pk.cc];
      if (own === "pl" || own === "tr") names[own] = clean(p[`name_${own}`] || local, own);
      // Swedish counties: "Norrbottens län" -> Norrbotten, "Örebro län" -> Örebro (the local name drops the dots)
      else if (own === "sv") names[own] = (p.name_sv || local).replace(/s? län$/, "");
      // Japan: the official names with 都/道/府/県 (東京都, 北海道, 大阪府, 青森県); other languages drop "Prefecture"
      else if (own === "ja") {
        names.ja = p.name_ja;
        for (const l of L) if (l !== "ja") names[l] = names[l].replace(/^(Prefectura de |Prefeitura de |Préfecture de |Préfecture d'|Prefettura di |Prefektura |Provincia de |Präfektur )/i, "").replace(/( Prefecture| Prefektörlüğü| ili| prefectuur| prefektur| Präfektur| prefecture)$/i, "").trim();
      }
      // Korea: names as people say them (서울, 경기도, 제주도), set in pack-names.json; other languages from Natural Earth
      else if (own === "ko") names.ko = p.name_ko;
      else if (own !== "en") names[own] = clean(local, own);
      // hand-checked names (scripts/mapquiz/pack-names.json): { code: { locale: name } }
      Object.assign(names, OVERRIDES[p.iso_3166_2.toLowerCase()] ?? {});
      return { code: p.iso_3166_2.toLowerCase(), names, f };
    });
  }
  // projection
  let proj, h;
  if (pk.albersUsa) {
    proj = geoAlbersUsa();
    proj.fitWidth(W, { type: "FeatureCollection", features: places.map((x) => x.f) });
    const b = geoPath(proj).bounds({ type: "FeatureCollection", features: places.map((x) => x.f) });
    proj.translate([proj.translate()[0] - b[0][0] + 10, proj.translate()[1] - b[0][1] + 10]);
    h = Math.round(b[1][1] - b[0][1] + 20);
    proj.scale(proj.scale() * ((W - 20) / W));
  } else {
    const [x0, y0, x1, y1] = pk.view;
    const mid = (x0 + x1) / 2;
    const box = { type: "Feature", geometry: { type: "MultiPoint", coordinates: [[x0, y0], [x1, y0], [x0, y1], [x1, y1], [mid, y0], [mid, y1]] } };
    proj = geoMercator().rotate([-mid, 0]);
    proj.fitWidth(W, box);
    const b = geoPath(proj).bounds(box);
    proj.translate([proj.translate()[0] - b[0][0], proj.translate()[1] - b[0][1]]);
    h = Math.round(b[1][1] - b[0][1]);
    proj.clipExtent([[-5, -5], [W + 5, h + 5]]);
  }
  const gp = geoPath(proj);
  // Spain: the Canary Islands drawn in a box at the bottom left, at the same scale
  let insetPath = null;
  if (pk.inset) {
    const can = places.filter((x) => pk.inset.includes(x.code.toUpperCase()));
    const ip = geoMercator().rotate([-((pk.view[0] + pk.view[2]) / 2), 0]).scale(proj.scale());
    const b = geoPath(ip).bounds({ type: "FeatureCollection", features: can.map((x) => x.f) });
    // Japan: the box sits at the bottom right over the Pacific (Okinawa itself lands in its left half, clear of the zoom buttons)
    if (pk.insetCorner === "br") ip.translate([ip.translate()[0] - b[1][0] + W - 30, ip.translate()[1] - b[1][1] + h - 30]);
    else ip.translate([ip.translate()[0] - b[0][0] + 30, ip.translate()[1] - b[1][1] + h - 30]);
    insetPath = geoPath(ip);
    for (const x of can) x.inset = true;
  }
  const out = { w: W, h, countries: {}, land: [], names: {}, area: {} };
  for (const x of places) {
    const g = x.inset ? insetPath : gp;
    const d = thin(g(x.f), 0.6, 0.6);
    // tap point: centroid of the biggest piece on the map
    const polys = x.f.geometry.type === "MultiPolygon" ? x.f.geometry.coordinates : [x.f.geometry.coordinates];
    let big = null, bigA = 0;
    for (const c of polys) {
      const pf = { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: c } };
      const a = g.area(pf);
      if (a > bigA) {
        bigA = a;
        big = pf;
      }
    }
    if (!big || !d) continue;
    const [cx, cy] = g.centroid(big);
    const bb = g.bounds(big);
    const c = { d, x: Math.round(cx * 10) / 10, y: Math.round(cy * 10) / 10 };
    if (Math.max(bb[1][0] - bb[0][0], bb[1][1] - bb[0][1]) < 12 || bigA < 110) c.r = 1;
    out.countries[x.code] = c;
    out.names[x.code] = x.names;
    out.area[x.code] = Math.round((geoArea(x.f) * 510072000) / (4 * Math.PI));
  }
  if (insetPath) {
    const b = insetPath.bounds({ type: "FeatureCollection", features: places.filter((x) => x.inset).map((x) => x.f) });
    out.inset = [Math.round(b[0][0] - 12), Math.round(b[0][1] - 12), Math.round(b[1][0] - b[0][0] + 24), Math.round(b[1][1] - b[0][1] + 24)];
  }
  // neighbours as plain land
  if (!pk.albersUsa) {
    const own = iso.alpha2ToNumeric(pk.cc);
    for (const f of world) {
      if (f.id === own) continue;
      const d = thin(gp(f), 0.8, 1);
      if (d) out.land.push(d);
    }
  }
  fs.writeFileSync(path.join(outDir, `${id}.json`), JSON.stringify(out));
  sizes[id] = `${Object.keys(out.countries).length} places, ${Math.round(JSON.stringify(out).length / 1024)} KB`;
}
console.log(sizes);
