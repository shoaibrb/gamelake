import fs from "node:fs";
const items = JSON.parse(fs.readFileSync("/tmp/claude-0/pl/items3.json", "utf8"));
const res = JSON.parse(fs.readFileSync("/tmp/claude-0/pl/results3.json", "utf8"));
const p = "/home/claude/gamelake/" + items[0].file;
let t = fs.readFileSync(p, "utf8");
items.sort((a, b) => b.insertAt - a.insertAt);
let n = 0;
for (const it of items) {
  const r = res[it.id]?.trim();
  if (!r || !r.startsWith("[")) { console.log("skip", it.id); continue; }
  t = t.slice(0, it.insertAt) + ",\n    " + r + t.slice(it.insertAt);
  n++;
}
fs.writeFileSync(p, t);
console.log("applied", n);
