// Validate each Italian expression against its English twin (same shape) and splice `it:` into the source files.
// Usage: node apply.mjs        -> applies valid items, writes failures.json for the rest
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");

const ROOT = "/home/claude/gamelake";
const items = JSON.parse(fs.readFileSync("/tmp/claude-0/it/items.json", "utf8"));
const results = JSON.parse(fs.readFileSync("/tmp/claude-0/it/results.json", "utf8"));

function parseExpr(src) {
  const sf = ts.createSourceFile("x.ts", `const x = (${src});`, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (sf.parseDiagnostics && sf.parseDiagnostics.length) return null;
  const decl = sf.statements[0]?.declarationList?.declarations?.[0];
  let e = decl?.initializer;
  while (e && ts.isParenthesizedExpression(e)) e = e.expression;
  return e ?? null;
}

const kindOf = (n) => (ts.isNoSubstitutionTemplateLiteral(n) || ts.isStringLiteral(n) ? "str" : ts.SyntaxKind[n.kind]);

// Shape check: same node kind, same array length, same object keys, same template placeholders, same function params.
const RELAX = process.env.RELAX === "1";
function sameShape(a, b, why) {
  if (RELAX) return relaxShape(a, b, why);
  const ka = kindOf(a);
  const kb = kindOf(b);
  if (ka !== kb) return why.push(`kind ${ka} vs ${kb}`), false;
  if (ts.isArrayLiteralExpression(a)) {
    if (a.elements.length !== b.elements.length) return why.push(`array length ${a.elements.length} vs ${b.elements.length}`), false;
    return a.elements.every((x, i) => sameShape(x, b.elements[i], why));
  }
  if (ts.isObjectLiteralExpression(a)) {
    const na = a.properties.map((p) => p.name?.getText().replace(/['"]/g, "")).join(",");
    const nb = b.properties.map((p) => p.name?.getText().replace(/['"]/g, "")).join(",");
    if (na !== nb) return why.push(`object keys ${na} vs ${nb}`), false;
    return a.properties.every((p, i) => {
      if (!ts.isPropertyAssignment(p)) return true;
      return sameShape(p.initializer, b.properties[i].initializer, why);
    });
  }
  if (ts.isTemplateExpression(a)) {
    const ph = (t) => t.templateSpans.map((s) => s.expression.getText()).join("|");
    if (ph(a) !== ph(b)) return why.push(`placeholders ${ph(a)} vs ${ph(b)}`), false;
    return true;
  }
  if (ts.isArrowFunction(a) || ts.isFunctionExpression(a)) {
    const pa = a.parameters.map((p) => p.getText()).join(",");
    const pb = b.parameters.map((p) => p.getText()).join(",");
    if (pa !== pb) return why.push(`params ${pa} vs ${pb}`), false;
    return sameShape(a.body, b.body, why);
  }
  return true;
}

const failures = {};
const byFile = new Map();
const SKIP = new Set(["src/components/LangFlag.tsx"]);
for (const it of items) {
  if (SKIP.has(it.file)) continue;
  const r = results[it.id];
  if (r == null) {
    failures[it.id] = "no result returned";
    continue;
  }
  const a = parseExpr(it.en);
  const b = parseExpr(r);
  const why = [];
  if (!a) {
    failures[it.id] = "source expression did not parse";
    continue;
  }
  if (!b) {
    failures[it.id] = "output is not valid TypeScript (check quotes and escapes)";
    continue;
  }
  if (!sameShape(a, b, why)) {
    failures[it.id] = why.join("; ");
    continue;
  }
  if (!byFile.has(it.file)) byFile.set(it.file, []);
  byFile.get(it.file).push({ it, r });
}

let applied = 0;
for (const [file, list] of byFile) {
  const p = `${ROOT}/${file}`;
  let text = fs.readFileSync(p, "utf8");
  list.sort((x, y) => y.it.insertAt - x.it.insertAt);
  for (const { it, r } of list) {
    let ins;
    if (it.indent !== null) ins = it.hasComma ? `\n${it.indent}it: ${r},` : `,\n${it.indent}it: ${r}`;
    else ins = it.hasComma ? ` it: ${r},` : `, it: ${r}`;
    text = text.slice(0, it.insertAt) + ins + text.slice(it.insertAt);
    applied++;
  }
  fs.writeFileSync(p, text);
}
fs.writeFileSync("/tmp/claude-0/it/failures.json", JSON.stringify(failures, null, 1));
console.log("applied:", applied, "failures:", Object.keys(failures).length);

function relaxShape(a, b, why) {
  if (ts.isArrayLiteralExpression(a) && ts.isArrayLiteralExpression(b)) {
    if (a.elements.length !== b.elements.length) return why.push("array length"), false;
    return a.elements.every((x, i) => relaxShape(x, b.elements[i], why));
  }
  if (ts.isObjectLiteralExpression(a) && ts.isObjectLiteralExpression(b)) {
    const na = a.properties.map((p) => p.name?.getText().replace(/['"]/g, "")).join(",");
    const nb = b.properties.map((p) => p.name?.getText().replace(/['"]/g, "")).join(",");
    if (na !== nb) return why.push(`object keys ${na} vs ${nb}`), false;
    return a.properties.every((p, i) => !ts.isPropertyAssignment(p) || relaxShape(p.initializer, b.properties[i].initializer, why));
  }
  if ((ts.isArrowFunction(a) || ts.isFunctionExpression(a)) && (ts.isArrowFunction(b) || ts.isFunctionExpression(b))) {
    if (a.parameters.length !== b.parameters.length) return why.push("param count"), false;
  }
  return true;
}
