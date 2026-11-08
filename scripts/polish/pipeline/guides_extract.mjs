// Pull each game's guide (and the labels) out of en.ts as source text for translation.
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
const file = "/home/claude/gamelake/src/content/guides/en.ts";
const text = fs.readFileSync(file, "utf8");
const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
const out = { labels: null, games: [] };
const nm = (p) => p.name.text ?? p.name.getText().replace(/['"]/g, "");
sf.forEachChild((n) => {
  if (!ts.isVariableStatement(n)) return;
  const init = n.declarationList.declarations[0].initializer;
  for (const p of init.properties) {
    if (nm(p) === "labels") out.labels = p.initializer.getText();
    if (nm(p) === "games") for (const g of p.initializer.properties) out.games.push({ id: nm(g), en: g.initializer.getText() });
  }
});
fs.writeFileSync("/tmp/claude-0/pl/guides_items.json", JSON.stringify(out, null, 1));
console.log("labels:", !!out.labels, "guides:", out.games.length, "chars:", out.games.reduce((a, g) => a + g.en.length, 0));
