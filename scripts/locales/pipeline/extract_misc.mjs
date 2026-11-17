// Odd shapes the main extractor can't see: per-card calls with one argument per locale (Mind Dial, How Well Do You
// Know Me, Compatibility), the chess opening name map, Rooftop Scramble's feed lines (no English constant: from Spanish).
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
const ROOT = "/home/claude/gamelake";
const items = [];
// Older locales before the targets: 8 for nl/sv, 10 for ja (OLD=10)
const OLD = Number(process.env.OLD || 8);
const OUT = process.env.OUT || "/home/claude/tools/lang/work/misc.json";
const src = (f) => { const t = fs.readFileSync(`${ROOT}/${f}`, "utf8"); return [t, ts.createSourceFile(f, t, ts.ScriptTarget.Latest, true)]; };
for (const [file, enIdx, fn] of [["src/games/minddial/cards.ts", 0, "c"], ["src/games/couples/decks/knowme.items.ts", 1, "c"], ["src/games/couples/decks/compatibility.items.ts", 1, "c"], ...(OLD === 10 ? [["src/games/coupleshow/questions.ts", 0, "q"]] : [])]) {
  const [, sf] = src(file);
  const visit = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === fn && n.arguments.length === enIdx + OLD) {
      const a = n.arguments;
      items.push({ id: `call${items.length}`, kind: "call", file, keyPath: "card", insertAt: a[a.length - 1].getEnd(), en: a[enIdx].getText() });
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}
{
  const [, sf] = src("src/games/chess/openings.ts");
  for (const s of sf.statements) if (ts.isVariableStatement(s)) for (const d of s.declarationList.declarations)
    if (d.name.getText() === "IT") {
      const names = d.initializer.properties.map((p) => p.name.getText());
      for (let i = 0; i < names.length; i += 50) items.push({ id: `chess${i}`, kind: "chess", file: "src/games/chess/openings.ts", keyPath: "chess opening names", en: "[" + names.slice(i, i + 50).join(", ") + "]" });
    }
}
{
  const [, sf] = src("src/games/rooftoprush/strings.ts");
  for (const s of sf.statements) if (ts.isVariableStatement(s)) for (const d of s.declarationList.declarations)
    if (d.name.getText() === "es") items.push({ id: "rooftop", kind: "rooftop", file: "src/games/rooftoprush/strings.ts", keyPath: "Lang (written from the Spanish version: write it in the target language with the same keys and function shapes)", en: d.initializer.getText() });
}
fs.writeFileSync(OUT, JSON.stringify(items, null, 1));
console.log(items.length, items.reduce((a, b) => a + b.en.length, 0));
