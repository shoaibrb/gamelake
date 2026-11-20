// Print the English page guide of games: node scripts/korean/show_guide.mjs <gameId> […]
import fs from "node:fs";
import { createRequire } from "node:module";
const ts = createRequire("/home/claude/gamelake/")("typescript");
const t = fs.readFileSync("/home/claude/gamelake/src/content/guides/en.ts", "utf8");
const sf = ts.createSourceFile("a.ts", t, 99, true);
const want = new Set(process.argv.slice(2).map((s) => s.replace(/"/g, "")));
const v = (n) => { if (ts.isPropertyAssignment(n) && n.name.getText() === "games") { for (const p of n.initializer.properties) if (want.has(p.name.getText().replace(/"/g, ""))) console.log(`=== ${p.name.getText()}\n${p.initializer.getText()}\n`); return; } ts.forEachChild(n, v); };
v(sf);
