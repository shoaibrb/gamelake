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
// LANGS=ja MISC=misc_ja.json: one or more target languages, results in res_misc_<lang>.json
const LANGS = (process.env.LANGS || "nl,sv").split(",");
const items = JSON.parse(fs.readFileSync(`${W}/${process.env.MISC || "misc.json"}`, "utf8"));
const R = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(fs.readFileSync(`${W}/res_misc_${l}.json`, "utf8"))]));
const edits = {};
const add = (f, at, text) => (edits[f] ||= []).push({ at, text });
const bad = [];
const arrLen = (s) => { const e = parseExpr(s); return e && ts.isArrayLiteralExpression(e) ? e.elements.length : -1; };
for (const it of items.filter((i) => i.kind === "call" && !process.env.SKIP_CALLS)) {
  const vals = LANGS.map((l) => R[l][it.id]);
  if (vals.some((v) => arrLen(v) !== arrLen(it.en))) { bad.push(it.id); continue; }
  add(it.file, it.insertAt, vals.map((v) => `,\n    ${v}`).join("").replace(/\n    /g, it.file.includes("minddial") || it.file.includes("coupleshow") ? " " : "\n    "));
}
// chess: names -> NL / SV maps
const names = [], byLang = Object.fromEntries(LANGS.map((l) => [l, []]));
for (const it of items.filter((i) => i.kind === "chess")) {
  const e = parseExpr(it.en), got = LANGS.map((l) => parseExpr(R[l][it.id]));
  if (got.some((a) => !a || a.elements.length !== e.elements.length)) { bad.push(it.id); continue; }
  e.elements.forEach((x, i) => { names.push(x.getText()); LANGS.forEach((l, k) => byLang[l].push(got[k].elements[i].getText())); });
}
{
  const f = "src/games/chess/openings.ts"; const t = fs.readFileSync(`${ROOT}/${f}`, "utf8");
  const at = t.indexOf("\nconst n = (");
  const map = (id, vals) => `const ${id}: Record<string, string> = {\n${names.map((k, i) => `  ${k}: ${vals[i]},`).join("\n")}\n};\n`;
  add(f, at, LANGS.map((l) => "\n" + map(l.toUpperCase(), byLang[l])).join(""));
}
// rooftop: const nl / sv after the Italian block
{
  const f = "src/games/rooftoprush/strings.ts"; const t = fs.readFileSync(`${ROOT}/${f}`, "utf8");
  const sf = ts.createSourceFile(f, t, ts.ScriptTarget.Latest, true);
  const st = sf.statements.find((s) => ts.isVariableStatement(s) && s.declarationList.declarations[0].name.getText() === "it");
  for (const l of LANGS) if (!parseExpr(R[l].rooftop)) bad.push("rooftop-" + l);
  add(f, st.getEnd(), LANGS.map((l) => `\n\nconst ${l}: Lang = ${R[l].rooftop};`).join(""));
}
if (bad.length) { console.log("BAD", bad); process.exit(1); }
for (const [f, list] of Object.entries(edits)) {
  let t = fs.readFileSync(`${ROOT}/${f}`, "utf8");
  list.sort((a, b) => b.at - a.at);
  for (const e of list) t = t.slice(0, e.at) + e.text + t.slice(e.at);
  fs.writeFileSync(`${ROOT}/${f}`, t);
}
console.log("ok", Object.keys(edits));
