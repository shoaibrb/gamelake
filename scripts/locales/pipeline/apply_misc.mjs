import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
function parseExpr(src) {
  const sf = ts.createSourceFile("x.tsx", `const x = (${src});`, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (sf.parseDiagnostics && sf.parseDiagnostics.length) return null;
  let e = sf.statements[0]?.declarationList?.declarations?.[0]?.initializer;
  while (e && ts.isParenthesizedExpression(e)) e = e.expression;
  return e ?? null;
}
const ROOT = "/home/claude/gamelake", W = "/home/claude/tools/lang/work";
const items = JSON.parse(fs.readFileSync(`${W}/misc.json`, "utf8"));
const R = { nl: JSON.parse(fs.readFileSync(`${W}/res_misc_nl.json`, "utf8")), sv: JSON.parse(fs.readFileSync(`${W}/res_misc_sv.json`, "utf8")) };
const edits = {};
const add = (f, at, text) => (edits[f] ||= []).push({ at, text });
const bad = [];
const arrLen = (s) => { const e = parseExpr(s); return e && ts.isArrayLiteralExpression(e) ? e.elements.length : -1; };
for (const it of items.filter((i) => i.kind === "call" && !process.env.SKIP_CALLS)) {
  const nl = R.nl[it.id], sv = R.sv[it.id];
  if (arrLen(nl) !== arrLen(it.en) || arrLen(sv) !== arrLen(it.en)) { bad.push(it.id); continue; }
  add(it.file, it.insertAt, `,\n    ${nl},\n    ${sv}`.replace(/\n    /g, it.file.includes("minddial") ? " " : "\n    "));
}
// chess: names -> NL / SV maps
const names = [], nlN = [], svN = [];
for (const it of items.filter((i) => i.kind === "chess")) {
  const e = parseExpr(it.en), a = parseExpr(R.nl[it.id]), b = parseExpr(R.sv[it.id]);
  if (!a || !b || a.elements.length !== e.elements.length || b.elements.length !== e.elements.length) { bad.push(it.id); continue; }
  e.elements.forEach((x, i) => { names.push(x.getText()); nlN.push(a.elements[i].getText()); svN.push(b.elements[i].getText()); });
}
{
  const f = "src/games/chess/openings.ts"; const t = fs.readFileSync(`${ROOT}/${f}`, "utf8");
  const at = t.indexOf("\nconst n = (");
  const map = (id, vals) => `const ${id}: Record<string, string> = {\n${names.map((k, i) => `  ${k}: ${vals[i]},`).join("\n")}\n};\n`;
  add(f, at, "\n" + map("NL", nlN) + "\n" + map("SV", svN));
}
// rooftop: const nl / sv after the Italian block
{
  const f = "src/games/rooftoprush/strings.ts"; const t = fs.readFileSync(`${ROOT}/${f}`, "utf8");
  const sf = ts.createSourceFile(f, t, ts.ScriptTarget.Latest, true);
  const st = sf.statements.find((s) => ts.isVariableStatement(s) && s.declarationList.declarations[0].name.getText() === "it");
  for (const l of ["nl", "sv"]) if (!parseExpr(R[l].rooftop)) bad.push("rooftop-" + l);
  add(f, st.getEnd(), `\n\nconst nl: Lang = ${R.nl.rooftop};\n\nconst sv: Lang = ${R.sv.rooftop};`);
}
if (bad.length) { console.log("BAD", bad); process.exit(1); }
for (const [f, list] of Object.entries(edits)) {
  let t = fs.readFileSync(`${ROOT}/${f}`, "utf8");
  list.sort((a, b) => b.at - a.at);
  for (const e of list) t = t.slice(0, e.at) + e.text + t.slice(e.at);
  fs.writeFileSync(`${ROOT}/${f}`, t);
}
console.log("ok", Object.keys(edits));
