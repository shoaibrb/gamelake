/**
 * The one rewrite of a text file listed in scripts/i18n/slices.json, shared by the browser build (slice-loader.cjs) and the
 * language files (build.mjs). A record is a top-level const keyed by the twelve locales ({ en: …, es: … } or { en, es, … }).
 *
 * main(src, rel, names, urls, shared): every record becomes an empty holder (__glReg) and the module says where each language's
 *   file is (__glFile, native import() of /gl/<hash>.js: outside webpack, so its loader script doesn't list them; the address is
 *   absolute because a script served through a proxy (Google Translate) resolves a bare path against about:blank). It also hands
 *   the project modules it imports to its language files (__glShare), so they use the page's copy instead of carrying one.
 * slice(src, rel, names, loc): only what the language's text needs, the records cut to { <loc>: … } and handed to
 *   globalThis.__glFill (src/lib/localeSlices.ts). Its project imports are bridged to the page's copies by build.mjs.
 */
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const ROOT = path.resolve(__dirname, "../..");
const EXTS = [".ts", ".tsx", ".js", ".mjs", ".json"];

/** A project import's file, repo-relative ("src/lib/x.ts"), or null for packages. */
function resolveSpec(fromAbs, spec) {
  let base;
  if (spec.startsWith("@/")) base = path.join(ROOT, "src", spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(fromAbs), spec);
  else return null;
  for (const c of [base, ...EXTS.map((e) => base + e), ...EXTS.map((e) => path.join(base, "index" + e))])
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return path.relative(ROOT, c).split(path.sep).join("/");
  return null;
}

/** The modules a text file's language files borrow from the page: [specifier, key] for its runtime imports (not stylesheets). */
function sharedOf(src, rel) {
  const sf = parse(src, rel);
  const out = [];
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !ts.isStringLiteral(st.moduleSpecifier) || st.importClause?.isTypeOnly) continue;
    const spec = st.moduleSpecifier.text;
    if (/\.css$/.test(spec)) continue;
    if (st.importClause?.namedBindings && ts.isNamedImports(st.importClause.namedBindings) && !st.importClause.name &&
      st.importClause.namedBindings.elements.every((e) => e.isTypeOnly)) continue;
    const key = /^(\.|@\/)/.test(spec) ? resolveSpec(path.join(ROOT, rel), spec) : spec;
    if (key && !out.some(([, k]) => k === key)) out.push([spec, key]);
  }
  return out;
}

const LOCALES = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"];

function parse(src, rel) {
  return ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, rel.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
}

function unwrap(init) {
  while (init && (ts.isAsExpression(init) || ts.isSatisfiesExpression(init) || ts.isParenthesizedExpression(init))) init = init.expression;
  return init;
}

function records(sf, rel, names) {
  const out = [];
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue;
    for (const d of st.declarationList.declarations) {
      if (!ts.isIdentifier(d.name) || !names.includes(d.name.text)) continue;
      const init = unwrap(d.initializer);
      if (!init || !ts.isObjectLiteralExpression(init))
        throw new Error(`i18n slices: ${rel}#${d.name.text} is no longer a locale record; run npx tsx scripts/i18n/analyze.ts`);
      out.push({ name: d.name.text, init, st });
    }
  }
  for (const n of names)
    if (!out.some((r) => r.name === n)) throw new Error(`i18n slices: ${rel}#${n} not found; run npx tsx scripts/i18n/analyze.ts`);
  return out;
}

function apply(src, edits) {
  let out = src;
  for (const [a, b, text] of edits.sort((x, y) => y[0] - x[0] || y[1] - x[1])) out = out.slice(0, a) + text + out.slice(b);
  return out;
}

/** Where an import may go: after any directive prologue ("use client"). */
function headEnd(sf) {
  let at = 0;
  for (const st of sf.statements) {
    if (ts.isExpressionStatement(st) && ts.isStringLiteral(st.expression)) at = st.getEnd();
    else break;
  }
  return at;
}

/** Runtime imports of project modules (not types, not stylesheets, not packages). */
function projectImports(sf) {
  return sf.statements.filter(
    (st) =>
      ts.isImportDeclaration(st) &&
      ts.isStringLiteral(st.moduleSpecifier) &&
      !st.importClause?.isTypeOnly &&
      /^(\.|@\/)/.test(st.moduleSpecifier.text) &&
      !/\.css$/.test(st.moduleSpecifier.text),
  );
}

/**
 * Per-language consts built by the file's own helper (const es = from(en, { … })) and helper calls inside a language's object:
 * calls the minifier must keep unless told they're pure. Marked, so the languages the main module no longer uses drop out.
 * Only calls to functions declared in the same file, never imported or global ones, and never inside functions.
 */
function pureMarks(sf) {
  const local = new Set();
  for (const st of sf.statements) {
    if (ts.isFunctionDeclaration(st) && st.name) local.add(st.name.text);
    if (ts.isVariableStatement(st))
      for (const d of st.declarationList.declarations)
        if (ts.isIdentifier(d.name) && d.initializer && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer))) local.add(d.name.text);
  }
  const edits = [];
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue;
    for (const d of st.declarationList.declarations) {
      if (!d.initializer) continue;
      const visit = (n) => {
        if (ts.isFunctionLike(n)) return;
        if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && local.has(n.expression.text)) {
          const at = n.getStart(sf);
          edits.push([at, at, "/* @__PURE__ */ "]);
        }
        ts.forEachChild(n, visit);
      };
      visit(d.initializer);
    }
  }
  return edits;
}

/** shared: [import specifier, file it resolves to (repo-relative)] for each project import, from the loader. */
function main(src, rel, names, urls, shared) {
  const sf = parse(src, rel);
  const recs = records(sf, rel, names);
  const ranges = recs.map((r) => [r.init.getStart(sf), r.init.getEnd()]);
  const marks = pureMarks(sf).filter(([a]) => !ranges.some(([x, y]) => a > x && a < y));
  let out = apply(src, [...recs.map((r) => [r.init.getStart(sf), r.init.getEnd(), `__glReg(${JSON.stringify(`${rel}#${r.name}`)}) as any`]), ...marks]);
  const at = headEnd(sf);
  const share = shared.map(([spec], i) => `import * as __glS${i} from ${JSON.stringify(spec)};\n`).join("");
  out = out.slice(0, at) + `\nimport { __glReg as __glReg, __glFile as __glFile, __glShare as __glShare } from "@/lib/localeSlices";\n${share}` + out.slice(at);
  const loads = LOCALES.map((l) => `  ${l}: () => import(/* webpackIgnore: true */ location.origin + ${JSON.stringify(urls[l])})`).join(",\n");
  const shares = shared.map(([, file], i) => `__glShare(${JSON.stringify(file)}, __glS${i});\n`).join("");
  return out + `\n${shares}__glFile(${JSON.stringify(rel)}, {\n${loads}\n});\n`;
}

/** Names a node refers to (over-approximated: every identifier in it). */
function idsIn(node, into) {
  const visit = (n) => {
    if (ts.isIdentifier(n)) into.add(n.text);
    ts.forEachChild(n, visit);
  };
  visit(node);
}

/**
 * The language's text and only what it needs: the records (cut to the language) and, following the names they use, the
 * file's own declarations they reach. Everything else (other languages, exports built at load time, Proxies) goes, so the
 * language file never runs code it doesn't need. Imports stay; build.mjs bridges them to the page's copies.
 */
function slice(src, rel, names, loc) {
  if (!LOCALES.includes(loc)) throw new Error(`i18n slices: unknown locale ${loc}`);
  const sf = parse(src, rel);
  const recs = records(sf, rel, names);
  const valueOf = (r) => {
    const p = r.init.properties.find((x) => x.name && (ts.isIdentifier(x.name) || ts.isStringLiteral(x.name)) && x.name.text === loc);
    return p ? (ts.isShorthandPropertyAssignment(p) ? p.name : p.initializer) : null;
  };
  const byName = new Map();
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) byName.set(d.name.text, st);
    if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st) || ts.isEnumDeclaration(st)) && st.name) byName.set(st.name.text, st);
  }
  const recSt = new Set(recs.map((r) => r.st));
  const keep = new Set(recSt);
  const queue = [];
  for (const r of recs) {
    const v = valueOf(r);
    if (v) {
      const ids = new Set();
      idsIn(v, ids);
      queue.push(...ids);
    }
  }
  const seen = new Set();
  while (queue.length) {
    const n = queue.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    const st = byName.get(n);
    if (!st || keep.has(st)) continue;
    keep.add(st);
    const more = new Set();
    idsIn(st, more);
    queue.push(...more);
  }
  const edits = [];
  for (const st of sf.statements) {
    if (ts.isImportDeclaration(st) || ts.isTypeAliasDeclaration(st) || ts.isInterfaceDeclaration(st)) continue;
    if (ts.isExpressionStatement(st) && ts.isStringLiteral(st.expression)) continue; // directives
    if (!keep.has(st)) edits.push([st.getFullStart(), st.getEnd(), ""]);
  }
  for (const r of recs) {
    const v = valueOf(r);
    edits.push([r.init.getStart(sf), r.init.getEnd(), `{ ${loc}: ${v ? v.getText(sf) : "undefined"} } as any`]);
  }
  const out = apply(src, edits);
  const fills = recs.map((r) => `(globalThis as any).__glFill(${JSON.stringify(`${rel}#${r.name}`)}, ${r.name});`).join("\n");
  return out + `\n${fills}\n`;
}

/**
 * Project modules a language file calls into while it loads (not inside a function): such a module must not be cut itself,
 * or its own text could still be on its way. Returns the import specifiers called that way.
 */
function eagerCalls(src, rel) {
  const sf = parse(src, rel);
  const from = new Map();
  for (const st of projectImports(sf)) {
    const c = st.importClause;
    if (c?.name) from.set(c.name.text, st.moduleSpecifier.text);
    const b = c?.namedBindings;
    if (b && ts.isNamespaceImport(b)) from.set(b.name.text, st.moduleSpecifier.text);
    if (b && ts.isNamedImports(b)) for (const e of b.elements) from.set(e.name.text, st.moduleSpecifier.text);
  }
  const out = new Set();
  const visit = (n) => {
    if (ts.isFunctionLike(n)) return;
    if (ts.isCallExpression(n) || ts.isNewExpression(n)) {
      let c = n.expression;
      while (ts.isPropertyAccessExpression(c)) c = c.expression;
      if (ts.isIdentifier(c) && from.has(c.text)) out.add(from.get(c.text));
    }
    ts.forEachChild(n, visit);
  };
  for (const st of sf.statements) if (!ts.isImportDeclaration(st)) visit(st);
  return [...out];
}

module.exports = { LOCALES, ROOT, main, slice, eagerCalls, sharedOf, resolveSpec, parse };
