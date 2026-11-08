// Files that define one `const en: T = {...}` block per locale (instead of inline objects): find en and de statements.
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
const ROOT = "/home/claude/gamelake";
const files = process.argv.slice(2);
const items = [];
for (const file of files) {
  const text = fs.readFileSync(`${ROOT}/${file}`, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let en, de, hasPl = false;
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue;
    for (const d of st.declarationList.declarations) {
      if (!ts.isIdentifier(d.name)) continue;
      if (d.name.text === "en") en = { st, d };
      if (d.name.text === "pl") de = { st, d };
      if (d.name.text === "it") hasPl = true;
    }
  }
  if (!en || !de || hasPl) { console.log("skip", file, !!en, !!de, hasPl); continue; }
  items.push({
    id: items.length, file, keyPath: "const en", gameId: null,
    insertAt: de.st.getEnd(),
    typeText: de.d.type ? de.d.type.getText() : null,
    exported: !!(de.st.modifiers && de.st.modifiers.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)),
    en: en.d.initializer.getText(), enLen: en.d.initializer.getText().length,
  });
}
fs.writeFileSync("/tmp/claude-0/it/items2.json", JSON.stringify(items, null, 1));
console.log(items.length, items.reduce((a, b) => a + b.enLen, 0));
