// Validate Dutch/Swedish expressions against the English (same shape) and splice them into the sources.
// Inline items: `nl: …, sv: …` right after the last locale property. Blocks: `const nl…`/`const sv…` after the
// Italian constant, plus `nl, sv` in the locale map. Writes failures_<lang>.json for anything rejected.
// Usage: node apply.mjs            (reads /home/claude/tools/lang/work/*.json)
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire("/home/claude/gamelake/");
const ts = require("typescript");
const ROOT = "/home/claude/gamelake";
const W = "/home/claude/tools/lang/work";
const J = (f, d = {}) => (fs.existsSync(`${W}/${f}`) ? JSON.parse(fs.readFileSync(`${W}/${f}`, "utf8")) : d);
const LANGS = (process.env.LANGS || "nl,sv").split(",");

export function parseExpr(src) {
  const sf = ts.createSourceFile("x.tsx", `const x = (${src});`, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (sf.parseDiagnostics && sf.parseDiagnostics.length) return null;
  let e = sf.statements[0]?.declarationList?.declarations?.[0]?.initializer;
  while (e && ts.isParenthesizedExpression(e)) e = e.expression;
  return e ?? null;
}
const kindOf = (n) => (ts.isNoSubstitutionTemplateLiteral(n) || ts.isStringLiteral(n) ? "str" : ts.SyntaxKind[n.kind]);
export function sameShape(a, b, why) {
  const ka = kindOf(a), kb = kindOf(b);
  if (ka !== kb) {
    // a template literal may become a plain string only if it had no placeholders (handled by kind str)
    return why.push(`kind ${ka} vs ${kb}`), false;
  }
  if (ts.isArrayLiteralExpression(a)) {
    if (a.elements.length !== b.elements.length) return why.push(`array length ${a.elements.length} vs ${b.elements.length}`), false;
    return a.elements.every((x, i) => sameShape(x, b.elements[i], why));
  }
  if (ts.isObjectLiteralExpression(a)) {
    const nm = (o) => o.properties.map((p) => (p.name ? p.name.getText().replace(/['"]/g, "") : "...")).join(",");
    if (nm(a) !== nm(b)) return why.push(`object keys ${nm(a)} vs ${nm(b)}`), false;
    return a.properties.every((p, i) => !ts.isPropertyAssignment(p) || sameShape(p.initializer, b.properties[i].initializer, why));
  }
  if (ts.isTemplateExpression(a)) {
    // the translation may reword strings inside placeholders (plurals, joins) but must not use names the English doesn't
    const ids = (t) => { const out = new Set(); const v = (n) => { if (ts.isIdentifier(n)) out.add(n.text); if (ts.isPropertyAccessExpression(n)) { v(n.expression); return; } ts.forEachChild(n, v); }; t.templateSpans.forEach((s) => v(s.expression)); return out; };
    const ia = ids(a), ib = ids(b);
    const extra = [...ib].filter((x) => !ia.has(x) && !["nl", "sv", "en", "it", "Math", "String", "Number"].includes(x));
    if (extra.length) return why.push(`placeholders use ${extra.join(",")}`), false;
    return true;
  }
  if (ts.isArrowFunction(a) || ts.isFunctionExpression(a)) {
    const pa = a.parameters.map((p) => p.getText()).join(","), pb = b.parameters.map((p) => p.getText()).join(",");
    if (pa !== pb) return why.push(`params ${pa} vs ${pb}`), false;
    return sameShape(a.body, b.body, why);
  }
  if (ts.isCallExpression(a)) {
    const callee = (c) => (ts.isPropertyAccessExpression(c.expression) ? c.expression.name.text : c.expression.getText());
    if (callee(a) !== callee(b)) return why.push(`call ${callee(a)} vs ${callee(b)}`), false;
    if (a.arguments.length !== b.arguments.length) return why.push("call arg count"), false;
    return a.arguments.every((x, i) => sameShape(x, b.arguments[i], why));
  }
  if (ts.isIdentifier(a) || ts.isNumericLiteral(a) || a.kind === ts.SyntaxKind.TrueKeyword || a.kind === ts.SyntaxKind.FalseKeyword) {
    if (a.getText() !== b.getText()) return why.push(`code ${a.getText()} vs ${b.getText()}`), false;
  }
  return true;
}
const OI = process.env.ONLY_INLINE ? new Set(process.env.ONLY_INLINE.split(",").map(Number)) : null;
const OB = process.env.ONLY_BLOCKS ? new Set(process.env.ONLY_BLOCKS.split(",").map(Number)) : null;
const inline = J(process.env.INLINE || "inline.json", []).filter((i) => !OI || OI.has(i.id));
const blocks = J(process.env.BLOCKS || "blocks.json", []).filter((b) => !OB || OB.has(b.id));
const maps = J(process.env.MAPS || "maps.json", []);
// a block's new constant name, from the Italian one (itFoo → jaFoo, FOO_IT → FOO_JA)
const idFor = (m, l) => (m[`${l}Id`] ? m[`${l}Id`] : m.itId === "it" ? l : m.itId.replace(/^it/, l).replace(/It$/, l[0].toUpperCase() + l[1]).replace(/IT$/, l.toUpperCase()));
const res = Object.fromEntries(LANGS.map((l) => [l, { inline: J(`${process.env.RES || "res_inline"}_${l}.json`), blocks: J(`res_blocks_${l}.json`) }]));
const edits = {}; // file -> [{at, text, order}]
const add = (file, at, text, order = 0) => (edits[file] ||= []).push({ at, text, order });
const fails = Object.fromEntries(LANGS.map((l) => [l, { inline: {}, blocks: {} }]));
function check(kind, id, enSrc, lang) {
  const r = res[lang][kind][String(id)];
  if (r == null) return (fails[lang][kind][id] = "no result returned"), null;
  const a = parseExpr(enSrc), b = parseExpr(r), why = [];
  if (!a) return (fails[lang][kind][id] = "source did not parse"), null;
  if (!b) return (fails[lang][kind][id] = "output is not valid TypeScript (check quotes and escapes)"), null;
  // FORCE=inline:12,blocks:3 takes a reviewed result whose shape differs (TypeScript still checks it)
  const forced = (process.env.FORCE || "").split(",").includes(`${kind}:${id}`);
  if (!forced && !sameShape(a, b, why)) return (fails[lang][kind][id] = why.slice(0, 3).join("; ")), null;
  return r;
}
let okInline = 0, okBlocks = 0;
for (const it of inline) {
  const got = LANGS.map((l) => [l, it.missing.includes(l) ? check("inline", it.id, it.en, l) : undefined]);
  if (got.some(([, v]) => v === null)) continue; // both languages or none, to keep files consistent
  const parts = got.filter(([, v]) => v != null).map(([l, v]) => `${l}: ${v}`);
  if (!parts.length) continue;
  let text;
  if (it.indent != null) text = (it.hasComma ? "" : ",") + parts.map((p) => `\n${it.indent}${p},`).join("").replace(/,$/, it.hasComma ? "," : "");
  else text = (it.hasComma ? " " : ", ") + parts.join(", ") + (it.hasComma ? "," : "");
  add(it.file, it.insertAt, text);
  okInline++;
}
const blockOk = new Set();
for (const b of blocks) {
  const got = LANGS.map((l) => [l, check("blocks", b.id, b.en, l)]);
  if (got.some(([, v]) => v === null)) continue;
  const decl = (id, v) => `\n\n${b.exported ? "export " : ""}${b.kw} ${id}${b.typeText ? `: ${b.typeText}` : ""} = ${v};`;
  add(b.file, b.insertAt, LANGS.map((l, i) => decl(b[`${l}Id`] ?? idFor(b, l), got[i][1])).join(""), 1);
  blockOk.add(`${b.file}|${b.nlId}`);
  okBlocks++;
}
let okMaps = 0;
for (const m of maps) {
  if (!blockOk.has(`${m.file}|${m.nlId}`)) continue;
  const text = process.env.FROM_DISK ? fs.readFileSync(`${ROOT}/${m.file}`, "utf8") : execFileSync("git", ["show", `HEAD:${m.file}`], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  const hasComma = text[m.insertAt - 1] === ",";
  const parts = LANGS.map((l) => (m.shorthand && idFor(m, l) === l ? l : `${l}: ${idFor(m, l)}`)).join(", ");
  add(m.file, m.insertAt, hasComma ? ` ${parts},` : `, ${parts}`, 2);
  okMaps++;
}
const DRY = process.argv.includes("--dry");
const i18nBase = (t) => t.replace('"pl", "it"] as const;', '"pl", "it", "nl", "sv"] as const;')
  .replace('  it: "Italiano",\n};', '  it: "Italiano",\n  nl: "Nederlands",\n  sv: "Svenska",\n};')
  .replace('  it: "it",\n};', '  it: "it",\n  nl: "nl",\n  sv: "sv",\n};');
const git = (file) => execFileSync("git", ["show", `HEAD:${file}`], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const base0 = (file) => (process.env.FROM_DISK ? fs.readFileSync(`${ROOT}/${file}`, "utf8") : execFileSync("git", ["show", `HEAD:${file}`], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 }));
for (const [file, list] of Object.entries(edits)) {
  let text = file === "src/lib/i18n.ts" && LANGS.includes("nl") ? i18nBase(git(file)) : base0(file);
  list.sort((a, b) => b.at - a.at || b.order - a.order);
  for (const e of list) text = text.slice(0, e.at) + e.text + text.slice(e.at);
  if (!DRY) fs.writeFileSync(`${ROOT}/${file}`, text);
}
for (const l of LANGS) fs.writeFileSync(`${W}/failures_${l}.json`, JSON.stringify(fails[l], null, 1));
console.log({ okInline, okBlocks, okMaps, files: Object.keys(edits).length,
  fails: Object.fromEntries(LANGS.map((l) => [l, [Object.keys(fails[l].inline).length, Object.keys(fails[l].blocks).length]])) });
