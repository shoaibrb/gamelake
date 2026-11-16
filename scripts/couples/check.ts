/**
 * Checks a couples deck's files: npx tsx scripts/couples/check.ts <id> [<id> …]   (no ids: every deck found)
 * Reads decks/<id>.meta.ts, <id>.items.ts and <id>.guide.ts directly (not through the registry).
 */
import fs from "node:fs";
import path from "node:path";
import { locales } from "../../src/lib/i18n";

const dir = path.resolve(__dirname, "../../src/games/couples/decks");
const pub = path.resolve(__dirname, "../../public");
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).filter((f) => f.endsWith(".meta.ts")).map((f) => f.replace(".meta.ts", ""));
const allPacks = new Map<string, string>();
let bad = 0;
const err = (id: string, m: string) => {
  bad++;
  console.log(`  ✗ ${id}: ${m}`);
};

async function main() {
  for (const id of ids) {
    console.log(id);
    let meta: any, items: any[], guide: any;
    try {
      meta = (await import(path.join(dir, `${id}.meta.ts`)))[id];
      items = (await import(path.join(dir, `${id}.items.ts`))).ITEMS;
    } catch (e) {
      err(id, `cannot load meta/items: ${String(e).slice(0, 200)}`);
      continue;
    }
    try {
      guide = (await import(path.join(dir, `${id}.guide.ts`))).GUIDE;
    } catch {
      err(id, "no guide file yet (decks/<id>.guide.ts exporting GUIDE)");
    }
    if (!meta || meta.id !== id) err(id, "meta export must be named like the id, with id set");
    const six = (label: string, v: any, str = true) => {
      if (!v) return err(id, `${label} missing`);
      for (const l of locales) {
        const x = v[l];
        if (x === undefined || x === "" || (Array.isArray(x) && x.some((y: string) => !y))) err(id, `${label}.${l} missing or empty`);
        else if (str && typeof x === "string" && x.length > 400) err(id, `${label}.${l} very long`);
      }
    };
    six("name", meta.name);
    six("slug", meta.slug);
    six("blurb", meta.blurb);
    six("intro", meta.intro);
    six("hint", meta.hint);
    six("quickstart", meta.quickstart);
    for (const l of locales) {
      if (!/^[a-z0-9-]+$/.test(meta.slug?.[l] ?? "")) err(id, `slug.${l} must be lowercase ascii with hyphens`);
      if (meta.quickstart?.[l]?.length !== 3) err(id, `quickstart.${l} needs exactly 3 lines`);
      if (meta.blurb?.[l]?.length > 130) err(id, `blurb.${l} too long (${meta.blurb[l].length}, max 130)`);
      for (const q of meta.quickstart?.[l] ?? []) if (q.length > 80) err(id, `quickstart.${l} line over 80 chars: ${q}`);
    }
    if (meta.kind !== "guess" && meta.kind !== "talk" && meta.kind !== "match") err(id, "kind must be guess, talk or match");
    if (!meta.scene?.mark || !["heart", "flag", "thisor", "chat", "question", "spark", "plane"].includes(meta.scene.mark)) err(id, "scene.mark must be one of heart, flag, thisor, chat, question, spark, plane");
    if (!Array.isArray(meta.rounds) || !meta.rounds.length) err(id, "rounds missing");
    if (!meta.packs?.length) err(id, "needs packs");
    const packIds = new Set<string>();
    for (const p of meta.packs ?? []) {
      if (!p.id.startsWith(`${id.slice(0, 2)}_`) && !/^[a-z]{2,4}_[a-z0-9]+$/.test(p.id)) err(id, `pack id ${p.id} should look like xx_name`);
      if (allPacks.has(p.id) && allPacks.get(p.id) !== id) err(id, `pack id ${p.id} is also used by ${allPacks.get(p.id)}`);
      allPacks.set(p.id, id);
      packIds.add(p.id);
      six(`pack ${p.id} name`, p.name);
      six(`pack ${p.id} eg`, p.eg);
      for (const l of locales) if (p.name?.[l]?.length > 24) err(id, `pack ${p.id} name.${l} over 24 chars`);
    }
    if (meta.opts) {
      for (const l of locales) if (!Array.isArray(meta.opts[l]) || meta.opts[l].length !== meta.opts.en.length) err(id, `opts.${l} must have ${meta.opts.en.length} labels`);
    }
    for (const pic of meta.optPics ?? []) if (!fs.existsSync(path.join(pub, pic))) err(id, `picture missing: public${pic}`);
    // items
    const seen = new Set<string>();
    const perPack: Record<string, number> = {};
    items.forEach((it, k) => {
      const where = `item ${k} (${it.t?.en?.[0]?.slice(0, 40)})`;
      if (!packIds.has(it.p)) err(id, `${where}: unknown pack ${it.p}`);
      perPack[it.p] = (perPack[it.p] ?? 0) + 1;
      const n = it.t?.en?.length;
      const want = meta.kind === "talk" ? 1 : meta.opts ? 1 : undefined;
      if (want && n !== want) err(id, `${where}: expected ${want} line(s), has ${n}`);
      if (meta.kind !== "talk" && !meta.opts && !(n >= 3 && n <= 5)) err(id, `${where}: guess item needs prompt + 2 to 4 answers`);
      for (const l of locales) {
        const v = it.t?.[l];
        if (!v || v.length !== n || v.some((x: string) => !x || !x.trim())) err(id, `${where}: ${l} missing or wrong length`);
      }
      const key = it.t.en.join("|").toLowerCase();
      if (seen.has(key)) err(id, `${where}: duplicate`);
      seen.add(key);
      for (const pic of it.pic ?? []) if (!fs.existsSync(path.join(pub, pic))) err(id, `${where}: picture missing public${pic}`);
    });
    console.log(`  ${items.length} cards: ${Object.entries(perPack).map(([p, c]) => `${p}=${c}`).join(" ")}`);
    for (const p of packIds) if (!perPack[p]) err(id, `pack ${p} has no cards`);
    if (guide) {
      for (const l of locales) {
        const g = guide[l];
        if (!g?.intro || !g.howTo?.length || !g.tips?.length || !g.faq?.length) err(id, `guide.${l} incomplete`);
        else if (g.faq.some((q: string[]) => q.length !== 2 || !q[0] || !q[1])) err(id, `guide.${l} faq entries must be [question, answer]`);
      }
    }
    for (const f of [`scripts/covers/couples/${id}.js`]) if (!fs.existsSync(path.resolve(__dirname, "../..", f))) err(id, `missing ${f}`);
    if (!fs.existsSync(path.join(pub, "covers", `${id}.webp`))) err(id, `cover not rendered yet (public/covers/${id}.webp)`);
  }
  console.log(bad ? `\n${bad} problem(s)` : "\nall good");
  process.exit(bad ? 1 : 0);
}
void main();
