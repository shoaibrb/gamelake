import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
const file = "src/games/couples/decks/knowme.items.ts";
const text = fs.readFileSync("/home/claude/gamelake/" + file, "utf8");
const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
const items = [];
const visit = (n) => {
  if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === "c" && n.arguments.length === 7 - 1 + 1 - 1) { }
  if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === "c" && n.arguments.length === 7) {
    const a = n.arguments;
    const last = a[6];
    items.push({ id: items.length, file, keyPath: a[0].getText(), gameId: null, insertAt: last.getEnd(), en: a[1].getText(), enLen: a[1].getText().length });
  }
  ts.forEachChild(n, visit);
};
visit(sf);
fs.writeFileSync("/tmp/claude-0/pl/items3.json", JSON.stringify(items, null, 1));
console.log(items.length);
