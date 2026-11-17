// Find every object literal that has all eight older locale keys (en es pt tr fr de pl it) and lacks a
// target locale (nl, sv), and record where the new properties go (right after the last locale key).
// Usage: node extract.mjs <outfile.json>
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");

const ROOT = "/home/claude/gamelake";
const DIRS = ["src", "functions", "server", "tables/src"];
const KEYS = (process.env.KEYS || "en,es,pt,tr,fr,de,pl,it").split(",");
const TARGETS = (process.env.TARGETS || "nl,sv").split(",");
const OUT = process.argv[2] || "/home/claude/tools/lang/work/items.json";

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
    const rel = path.relative(ROOT, file);
    if (rel.startsWith("src/content/articles/")) continue;
    const text = fs.readFileSync(file, "utf8");
    if (!/\bit\b/.test(text)) continue;
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const visit = (node) => {
      if (ts.isObjectLiteralExpression(node)) {
        const props = new Map();
        for (const p of node.properties) {
          const n = nameOf(p);
          if (n && (ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p))) props.set(n, p);
        }
        const missing = TARGETS.filter((t) => !props.has(t));
        if (KEYS.every((k) => props.has(k)) && missing.length) {
          const en = props.get("en");
          const last = KEYS.map((k) => props.get(k)).sort((a, b) => b.getEnd() - a.getEnd())[0];
          // existing targets may already be there for one of the two; insert after the last locale prop present
          const anchor = [...props.values()].filter((p) => [...KEYS, ...TARGETS].includes(nameOf(p))).sort((a, b) => b.getEnd() - a.getEnd())[0];
          const pathParts = [];
          let cur = node.parent;
          while (cur) {
            if (ts.isPropertyAssignment(cur)) pathParts.unshift(nameOf(cur) ?? "?");
            else if (ts.isVariableDeclaration(cur) && ts.isIdentifier(cur.name)) { pathParts.unshift(cur.name.text); break; }
            cur = cur.parent;
          }
          let gameId = null;
          let up = node.parent;
          while (up) {
            if (ts.isObjectLiteralExpression(up)) {
              for (const p of up.properties)
                if (ts.isPropertyAssignment(p) && nameOf(p) === "id" && ts.isStringLiteral(p.initializer)) gameId = p.initializer.text;
              if (gameId) break;
            }
            up = up.parent;
          }
          const end = anchor.getEnd();
          const hasComma = text[end] === ",";
          const lineStart = text.lastIndexOf("\n", anchor.getStart()) + 1;
          const indent = text.slice(lineStart, anchor.getStart());
          const enText = ts.isShorthandPropertyAssignment(en) ? en.name.getText() : en.initializer.getText();
          const ctx = {};
          for (const k of ["de", "it"]) { const p = props.get(k); if (p && ts.isPropertyAssignment(p)) ctx[k] = p.initializer.getText(); }
          items.push({
            id: items.length, file: rel, insertAt: hasComma ? end + 1 : end, hasComma,
            indent: /^\s*$/.test(indent) ? indent : null, keyPath: pathParts.join("."), gameId,
            missing, shorthand: ts.isShorthandPropertyAssignment(en), en: enText, de: ctx.de ?? null, enLen: enText.length,
          });
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
}
fs.writeFileSync(OUT, JSON.stringify(items, null, 1));
const byFile = {};
let total = 0;
for (const i of items) { byFile[i.file] = (byFile[i.file] || 0) + 1; total += i.enLen; }
console.log("items:", items.length, "files:", Object.keys(byFile).length, "en chars:", total, "shorthand:", items.filter(i=>i.shorthand).length);
console.log(Object.entries(byFile).sort((a,b)=>b[1]-a[1]).slice(0,15).map(([f,n])=>n+" "+f).join("\n"));
