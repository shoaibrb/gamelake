/**
 * Which text files a game page can load in ONE language (the page's) instead of all twelve: scripts/i18n/slice-loader.cjs
 * cuts them per language in the browser build, and the game waits for its language before it opens (GameSwitch, withSlices).
 *
 * A "record" is a top-level const whose value is an object keyed by the twelve locales ({ en: …, es: … } or { en, es, … }).
 * A file is sliced only when (1) nothing outside the games reaches it (pages, site components and lib code keep every
 * language: they render before any game gate), and (2) every read of its records is safe: inside a function (never while
 * modules load) and indexed by the page's locale (record[locale], never record.en, a loop over the languages or the whole
 * record handed on). Anything else keeps that record whole. Writes scripts/i18n/slices.json (read by the loader);
 * --check fails when the file on disk is out of date (run by scripts/release-check.mjs).
 *
 *   npx tsx scripts/i18n/analyze.ts [--check] [--why]
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "scripts/i18n/slices.json");
const LOCALES = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"];
const LOCALE_INDEX = /^(locale|loc|l|lang|lng|lc)$/;
const EXTS = [".ts", ".tsx", ".js", ".mjs", ".json"];
const check = process.argv.includes("--check");
const why = process.argv.includes("--why");

const rel = (f: string) => path.relative(ROOT, f).split(path.sep).join("/");

function resolve(from: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return null;
  base = base.split("?")[0];
  for (const c of [base, ...EXTS.map((e) => base + e), ...EXTS.map((e) => path.join(base, "index" + e))])
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  return null;
}

const parsed = new Map<string, ts.SourceFile>();
function sf(f: string): ts.SourceFile {
  let s = parsed.get(f);
  if (!s) {
    s = ts.createSourceFile(f, fs.readFileSync(f, "utf8"), ts.ScriptTarget.Latest, true, f.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    parsed.set(f, s);
  }
  return s;
}

/** gated: import() wrapped in withSlices(…) (src/lib/localeSlices.ts): what it loads waits for its language files. */
type Edge = { to: string; dynamic: boolean; gated?: boolean; names: Map<string, string> | "all" | null };
const edgeCache = new Map<string, Edge[]>();
/** Imports of a file: static ones (with the bindings they bring in) and import() calls. Type-only imports don't count. */
function edges(f: string): Edge[] {
  if (edgeCache.has(f)) return edgeCache.get(f)!;
  const out: Edge[] = [];
  if (/\.(tsx?|mjs|js)$/.test(f)) {
    const s = sf(f);
    const visit = (n: ts.Node) => {
      if (ts.isImportDeclaration(n) && ts.isStringLiteral(n.moduleSpecifier) && !n.importClause?.isTypeOnly) {
        const to = resolve(f, n.moduleSpecifier.text);
        if (to) {
          const names = new Map<string, string>();
          let all = false;
          const b = n.importClause?.namedBindings;
          if (b && ts.isNamespaceImport(b)) all = true;
          if (b && ts.isNamedImports(b))
            for (const e of b.elements) if (!e.isTypeOnly) names.set(e.name.text, (e.propertyName ?? e.name).text);
          if (n.importClause?.name) names.set(n.importClause.name.text, "default");
          out.push({ to, dynamic: false, names: all ? "all" : names });
        }
      } else if (ts.isExportDeclaration(n) && n.moduleSpecifier && ts.isStringLiteral(n.moduleSpecifier) && !n.isTypeOnly) {
        const to = resolve(f, n.moduleSpecifier.text);
        if (to) out.push({ to, dynamic: false, names: "all" }); // re-exports: treated as handing the record on
      } else if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) {
        const to = resolve(f, n.arguments[0].text);
        const p = n.parent;
        const gated = ts.isCallExpression(p) && ts.isIdentifier(p.expression) && p.expression.text === "withSlices";
        if (to) out.push({ to, dynamic: true, gated, names: "all" });
      }
      ts.forEachChild(n, visit);
    };
    visit(s);
  }
  edgeCache.set(f, out);
  return out;
}

function walk(roots: string[], followDynamic: boolean, stop: (from: string, to: string) => boolean = () => false): Set<string> {
  const seen = new Set(roots);
  const q = [...roots];
  while (q.length) {
    const f = q.pop()!;
    for (const e of edges(f)) {
      if (seen.has(e.to) || (e.dynamic && !followDynamic) || stop(f, e.to)) continue;
      seen.add(e.to);
      q.push(e.to);
    }
  }
  return seen;
}

function files(dir: string): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...files(p));
    else if (/\.(tsx?)$/.test(e.name)) out.push(p);
  }
  return out;
}

// What withSlices(import(…)) opens (every game GameSwitch loads, the table notices): it renders only once its language files are
// in. Everything else the pages, components and lib reach is the site, which keeps every language.
const siteRoots = files(path.join(SRC, "app")); // pages, layouts and routes: what the site really starts from
const gated = new Set<string>();
for (const f of walk(siteRoots, true)) for (const e of edges(f)) if (e.gated) gated.add(e.to);
const gameRoots = gated;
const site = walk(siteRoots, true, (from, to) => edges(from).some((e) => e.to === to && e.gated));
// --path <file>: how the site reaches a file (why its text stays whole)
const pathArg = process.argv.indexOf("--path");
if (pathArg > 0) {
  const target = path.join(ROOT, process.argv[pathArg + 1]);
  const prev = new Map<string, string | null>(siteRoots.map((r) => [r, null]));
  const q = [...siteRoots];
  while (q.length && !prev.has(target)) {
    const f = q.shift()!;
    for (const e of edges(f)) if (!e.gated && !prev.has(e.to)) (prev.set(e.to, f), q.push(e.to));
  }
  const chain: string[] = [];
  for (let c: string | null | undefined = target; c; c = prev.get(c)) chain.unshift(rel(c));
  console.log(prev.has(target) ? chain.join("\n  → ") : "not reached by the site");
  process.exit(0);
}
const gameReach = walk([...gameRoots], false);
// what game code loads later with import() (a 3D scene, a deck, a game's inner screen): it registers after the game's wait for its
// language has passed, so its text stays whole
const lateRoots = [...walk([...gameRoots], true)].flatMap((f) => edges(f).filter((e) => e.dynamic && !e.gated).map((e) => e.to));
const late = walk(lateRoots, true);

/** Top-level records of a file: name → the object literal. */
function recordsOf(f: string): Map<string, ts.ObjectLiteralExpression> {
  const out = new Map<string, ts.ObjectLiteralExpression>();
  for (const st of sf(f).statements) {
    if (!ts.isVariableStatement(st)) continue;
    for (const d of st.declarationList.declarations) {
      let init = d.initializer;
      while (init && (ts.isAsExpression(init) || ts.isSatisfiesExpression(init) || ts.isParenthesizedExpression(init))) init = init.expression;
      if (!init || !ts.isObjectLiteralExpression(init) || !ts.isIdentifier(d.name)) continue;
      const keys: string[] = [];
      let ok = true;
      for (const p of init.properties) {
        if ((ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p)) && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name))) keys.push(p.name.text);
        else ok = false;
      }
      // a record of lazy loaders (en: () => import("./words/en.json")) is already per language, and webpack must see its imports
      const lazy = /\bimport\s*\(|\brequire\s*\(/.test(init.getText());
      if (ok && !lazy && keys.length >= 11 && keys.every((k) => LOCALES.includes(k)) && new Set(keys).size === keys.length) out.set(d.name.text, init);
    }
  }
  return out;
}

function insideFunction(n: ts.Node): boolean {
  for (let p = n.parent; p; p = p.parent)
    if (ts.isFunctionLike(p) || ts.isClassStaticBlockDeclaration(p)) return true;
  return false;
}

/** The locale index is a for-of variable or a callback parameter (locales.map((l) => …)): every language is read. */
function loopVar(id: ts.Identifier): boolean {
  for (let p: ts.Node | undefined = id.parent; p; p = p.parent) {
    if (ts.isForOfStatement(p) || ts.isForInStatement(p)) {
      const d = p.initializer;
      if (ts.isVariableDeclarationList(d) && d.declarations.some((x) => ts.isIdentifier(x.name) && x.name.text === id.text)) return true;
    }
    if ((ts.isArrowFunction(p) || ts.isFunctionExpression(p)) && p.parameters.some((x) => ts.isIdentifier(x.name) && x.name.text === id.text))
      return ts.isCallExpression(p.parent) && p.parent.arguments.includes(p as ts.Expression);
  }
  return false;
}

/** Problems with the reads of `name` in file f (empty = safe). `decl` is the record's own declaration, skipped. */
function badReads(f: string, name: string, decl?: ts.Node): string[] {
  const s = sf(f);
  const bad: string[] = [];
  const at = (n: ts.Node, msg: string) => bad.push(`${rel(f)}:${s.getLineAndCharacterOfPosition(n.getStart()).line + 1} ${msg}`);
  const visit = (n: ts.Node) => {
    if (n === decl) return;
    if (ts.isIdentifier(n) && n.text === name) {
      const p = n.parent;
      // not a read: declarations, property names, import/export specifiers, type positions
      if ((ts.isPropertyAccessExpression(p) && p.name === n) || (ts.isPropertyAssignment(p) && p.name === n) || ts.isImportSpecifier(p) || ts.isImportClause(p) ||
        (ts.isVariableDeclaration(p) && p.name === n) || ts.isTypeQueryNode(p) || ts.isQualifiedName(p) || ts.isTypeReferenceNode(p) || ts.isPropertySignature(p) ||
        ts.isParameter(p) || ts.isBindingElement(p) || ts.isMethodDeclaration(p) || ts.isPropertyDeclaration(p) || ts.isShorthandPropertyAssignment(p) && false) {
        ts.forEachChild(n, visit);
        return;
      }
      if (ts.isExportSpecifier(p)) { at(n, "re-exported"); return; }
      if (!insideFunction(n)) at(n, "read while the module loads");
      else if (ts.isElementAccessExpression(p) && p.expression === n) {
        const a = p.argumentExpression;
        const okIdx = (ts.isIdentifier(a) && LOCALE_INDEX.test(a.text)) || (ts.isPropertyAccessExpression(a) && /^(locale|lang)$/.test(a.name.text)) ||
          (ts.isAsExpression(a) && ts.isIdentifier(a.expression) && LOCALE_INDEX.test(a.expression.text));
        if (!okIdx) at(n, `indexed by ${a.getText()}`);
        else if (ts.isPropertyAccessExpression(a) && !/^(props|this|p)$/.test(a.expression.getText())) at(n, `indexed by ${a.getText()} (someone else's language?)`);
        else if (ts.isIdentifier(a) && loopVar(a)) at(n, `indexed by ${a.text}, a loop over the languages`);
      } else if (ts.isPropertyAccessExpression(p) && p.expression === n) at(n, `.${p.name.text}`);
      else at(n, `used as a whole (${p.getText().slice(0, 60)})`);
      return;
    }
    ts.forEachChild(n, visit);
  };
  visit(s);
  return bad;
}

// importers of every file, with the local names they gave each export
const importers = new Map<string, { file: string; names: Map<string, string> | "all" }[]>();
for (const f of new Set([...site, ...gameReach])) {
  for (const e of edges(f)) {
    if (!importers.has(e.to)) importers.set(e.to, []);
    importers.get(e.to)!.push({ file: f, names: e.dynamic ? "all" : (e.names ?? "all") });
  }
}

const slices: Record<string, string[]> = {};
const notes: string[] = [];
for (const f of [...gameReach].sort()) {
  if (site.has(f) || late.has(f) || !/\.tsx?$/.test(f)) continue;
  const recs = recordsOf(f);
  if (!recs.size) continue;
  const keep: string[] = [];
  for (const [name, obj] of recs) {
    const decl = obj.parent;
    const bad = badReads(f, name, decl);
    const exported = (obj.parent.parent.parent as ts.VariableStatement).modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (exported)
      for (const imp of importers.get(f) ?? []) {
        if (imp.names === "all") { bad.push(`${rel(imp.file)} imports the whole module`); continue; }
        for (const [local, orig] of imp.names) if (orig === name) bad.push(...badReads(imp.file, local));
      }
    if (bad.length) notes.push(`${rel(f)}#${name} stays whole:\n    ${bad.slice(0, 6).join("\n    ")}`);
    else keep.push(name);
  }
  if (keep.length) slices[rel(f)] = keep;
}

const text = JSON.stringify({ note: "GENERATED by scripts/i18n/analyze.ts: text records each game page loads in its own language only", slices }, null, 1) + "\n";
const size = Object.keys(slices).reduce((a, f) => a + fs.statSync(path.join(ROOT, f)).size, 0);
if (why) console.log(notes.join("\n"));
console.log(`${Object.keys(slices).length} files, ${Object.values(slices).flat().length} records sliced (${Math.round(size / 1024)} KB of source); ${notes.length} records kept whole`);
if (check) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (now !== text) {
    console.error("scripts/i18n/slices.json is out of date: run npx tsx scripts/i18n/analyze.ts");
    process.exit(1);
  }
} else fs.writeFileSync(OUT, text);
