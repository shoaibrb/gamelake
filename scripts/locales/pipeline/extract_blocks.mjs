// Locale maps that point at per-locale constants ({ en, es, ..., it } or { en: enX, ..., it: itX }).
// For each, find the English constant's declaration in the same file -> a block item (translate the initializer,
// insert `const nl…`/`const sv…` after the Italian declaration). Constants imported from other files are listed as
// imports (their files are translated whole elsewhere).
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
const ROOT = "/home/claude/gamelake";
const items = JSON.parse(fs.readFileSync("/home/claude/tools/lang/work/items.json", "utf8"));
const IDENT = /^[A-Za-z_$][\w$]*$/;
const blocks = [], imports = [], maps = [];
for (const it of items) {
  if (!it.shorthand && !IDENT.test(it.en)) continue;
  const text = fs.readFileSync(`${ROOT}/${it.file}`, "utf8");
  const sf = ts.createSourceFile(it.file, text, ts.ScriptTarget.Latest, true, it.file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  // find the map object again to read en/it identifiers
  let map = null;
  const visit = (n) => { if (!map && ts.isObjectLiteralExpression(n) && n.getStart() < it.insertAt && n.getEnd() >= it.insertAt - 1) {
      const names = n.properties.map((p) => p.name && p.name.getText());
      if (names.includes("en") && names.includes("it")) map = n; }
    ts.forEachChild(n, visit); };
  visit(sf);
  const prop = (k) => map.properties.find((p) => p.name && p.name.getText() === k);
  const idOf = (p) => (ts.isShorthandPropertyAssignment(p) ? p.name.getText() : p.initializer.getText());
  const enId = idOf(prop("en")), itId = idOf(prop("it"));
  const nlId = itId === "it" ? "nl" : itId.replace(/^it/, "nl").replace(/It$/, "Nl").replace(/IT$/, "NL");
  const svId = itId === "it" ? "sv" : itId.replace(/^it/, "sv").replace(/It$/, "Sv").replace(/IT$/, "SV");
  const decls = {};
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) decls[d.name.text] = { st, d };
  }
  maps.push({ file: it.file, insertAt: it.insertAt, shorthand: it.shorthand, nlId, svId, itId });
  if (!decls[enId]) { imports.push({ file: it.file, enId, itId }); continue; }
  const en = decls[enId], itd = decls[itId];
  if (!itd) { console.log("no it decl", it.file, itId); continue; }
  blocks.push({ id: blocks.length, file: it.file, keyPath: `const ${enId}`, en: en.d.initializer.getText(), enLen: en.d.initializer.getText().length,
    insertAt: itd.st.getEnd(), typeText: itd.d.type ? itd.d.type.getText() : null,
    exported: !!(itd.st.modifiers || []).some((m) => m.kind === ts.SyntaxKind.ExportKeyword),
    kw: itd.st.declarationList.flags & ts.NodeFlags.Const ? "const" : "let", nlId, svId });
}
fs.writeFileSync("/home/claude/tools/lang/work/blocks.json", JSON.stringify(blocks, null, 1));
fs.writeFileSync("/home/claude/tools/lang/work/maps.json", JSON.stringify(maps, null, 1));
console.log("blocks", blocks.length, "chars", blocks.reduce((a, b) => a + b.enLen, 0), "maps", maps.length);
console.log("imports", JSON.stringify(imports));
