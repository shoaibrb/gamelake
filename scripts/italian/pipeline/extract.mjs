// Find every object literal that has the seven locale keys (en es pt tr fr de pl) and no `it`,
// and record where an `it` property must go. Writes items.json.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");

const ROOT = "/home/claude/gamelake";
const DIRS = ["src", "functions", "server", "tables/src", "scripts"];
const KEYS = ["en", "es", "pt", "tr", "fr", "de", "pl"];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

const nameOf = (p) =>
  p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name) || ts.isNumericLiteral(p.name)) ? p.name.text : null;

const items = [];
for (const d of DIRS) {
  const base = path.join(ROOT, d);
  if (!fs.existsSync(base)) continue;
  for (const file of walk(base)) {
    const text = fs.readFileSync(file, "utf8");
    if (!/\bde\b/.test(text)) continue;
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const visit = (node) => {
      if (ts.isObjectLiteralExpression(node)) {
        const props = new Map();
        for (const p of node.properties) {
          const n = nameOf(p);
          if (n && (ts.isPropertyAssignment(p))) props.set(n, p);
        }
        if (KEYS.every((k) => props.has(k)) && !props.has("it")) {
          const de = props.get("de");
          const en = props.get("en");
          // key path for context
          const pathParts = [];
          let cur = node.parent;
          while (cur) {
            if (ts.isPropertyAssignment(cur)) pathParts.unshift(nameOf(cur) ?? "?");
            else if (ts.isVariableDeclaration(cur) && ts.isIdentifier(cur.name)) {
              pathParts.unshift(cur.name.text);
              break;
            }
            cur = cur.parent;
          }
          // id of a game object, if any (for games.ts)
          let gameId = null;
          let up = node.parent;
          while (up) {
            if (ts.isObjectLiteralExpression(up)) {
              for (const p of up.properties) {
                if (ts.isPropertyAssignment(p) && nameOf(p) === "id" && ts.isStringLiteral(p.initializer)) gameId = p.initializer.text;
              }
              if (gameId) break;
            }
            up = up.parent;
          }
          const deEnd = de.getEnd();
          const hasComma = text[deEnd] === ",";
          const insertAt = hasComma ? deEnd + 1 : deEnd;
          const lineStart = text.lastIndexOf("\n", de.getStart()) + 1;
          const indent = text.slice(lineStart, de.getStart());
          const onOwnLine = /^\s*$/.test(indent);
          items.push({
            id: items.length,
            file: path.relative(ROOT, file),
            insertAt,
            hasComma,
            indent: onOwnLine ? indent : null,
            keyPath: pathParts.join("."),
            gameId,
            en: en.initializer.getText(),
            enLen: en.initializer.getText().length,
          });
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
}
fs.writeFileSync("/tmp/claude-0/it/items.json", JSON.stringify(items, null, 1));
const byFile = {};
let total = 0;
for (const i of items) {
  byFile[i.file] = (byFile[i.file] || 0) + 1;
  total += i.enLen;
}
console.log("items:", items.length, "files:", Object.keys(byFile).length, "en bytes:", total);
