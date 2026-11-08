// Insert `const it: <Type> = <Italian>;` after the `pl` block of each const-block locale file, and add `it` to the map.
import fs from "node:fs";
const ROOT = "/home/claude/gamelake";
const items = JSON.parse(fs.readFileSync("/tmp/claude-0/it/items2.json", "utf8"));
const res = JSON.parse(fs.readFileSync("/tmp/claude-0/it/results2.json", "utf8"));
for (const it of items) {
  const r = res[it.id]?.trim();
  if (!r || !r.startsWith("{")) { console.log("skip", it.file); continue; }
  const p = `${ROOT}/${it.file}`;
  let t = fs.readFileSync(p, "utf8");
  const decl = `\n\nconst it${it.typeText ? ": " + it.typeText : ""} = ${r};`;
  t = t.slice(0, it.insertAt) + decl + t.slice(it.insertAt);
  const before = t;
  t = t.replace(/(\{ en, es, pt, tr, fr, de, pl) \}/g, "$1, it }").replace(/(\n  pl,)(\n\};)/, "$1\n  it,$2");
  if (t === before) console.log("map not updated", it.file);
  fs.writeFileSync(p, t);
}
