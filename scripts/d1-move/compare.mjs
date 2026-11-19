#!/usr/bin/env node
/**
 * Compares two D1 databases table by table: the same tables and indexes, and the same number of rows in every table.
 * Used for the database move (scripts/d1-move.md) after the import, and in its dry run.
 *
 *   node scripts/d1-move/compare.mjs gamelake gamelake-weur            both on Cloudflare (--remote)
 *   node scripts/d1-move/compare.mjs gamelake-a gamelake-b --local     local copies (the dry run)
 *   options: --config <wrangler.toml> (default tables/wrangler.toml), --persist-to <dir> (local state folder)
 *
 * Read-only: it only runs SELECTs on sqlite_master and COUNT(*). Exit code 0 = identical counts, 1 = a difference.
 * Wrangler must know both databases: remote ones by name on the signed-in account; local ones need a [[d1_databases]]
 * entry in the config (the dry run writes its own config, see scripts/d1-move/dry-run.sh).
 */
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : dflt;
};
const names = args.filter((a, i) => !a.startsWith("--") && !["--config", "--persist-to"].includes(args[i - 1]));
const [A, B] = names;
const NAME = /^[a-z0-9][a-z0-9-]{0,62}$/;
if (!A || !B || !NAME.test(A) || !NAME.test(B)) {
  console.error("usage: node scripts/d1-move/compare.mjs <old-db> <new-db> [--local] [--config file] [--persist-to dir]");
  process.exit(2);
}
const where = flag("--local") ? "--local" : "--remote";
const config = opt("--config", "tables/wrangler.toml");
const persist = opt("--persist-to", null);
const wrangler = (process.env.WRANGLER || "npx wrangler").split(" ");

function query(db, sql) {
  const argv = [...wrangler.slice(1), "d1", "execute", db, where, "--json", "-c", config, "--command", sql];
  if (persist) argv.push("--persist-to", persist);
  const out = execFileSync(wrangler[0], argv, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20 });
  // wrangler prints a JSON array of statement results; take the first one's rows
  const json = JSON.parse(out.slice(out.indexOf("[")));
  return json[0]?.results ?? [];
}

const SKIP = (n) => n.startsWith("sqlite_") || n.startsWith("_cf_") || n === "d1_migrations";
function shape(db) {
  const rows = query(db, "SELECT type, name, tbl_name FROM sqlite_master WHERE type IN ('table', 'index') ORDER BY type, name");
  const tables = rows.filter((r) => r.type === "table" && !SKIP(r.name)).map((r) => r.name);
  const indexes = rows.filter((r) => r.type === "index" && !SKIP(r.name) && !SKIP(r.tbl_name)).map((r) => r.name);
  return { tables, indexes };
}
function counts(db, tables) {
  if (!tables.length) return {};
  // few round trips: up to 40 tables' counts as columns of one row (D1 refuses long UNION ALL chains).
  // Table names come from sqlite_master and are quoted; columns are c0, c1 … so no name needs escaping twice.
  const q = (t) => `"${t.replace(/"/g, '""')}"`;
  const out = {};
  for (let i = 0; i < tables.length; i += 40) {
    const part = tables.slice(i, i + 40);
    const row = query(db, `SELECT ${part.map((t, k) => `(SELECT COUNT(*) FROM ${q(t)}) AS c${k}`).join(", ")}`)[0] ?? {};
    part.forEach((t, k) => (out[t] = row[`c${k}`]));
  }
  return out;
}

console.log(`Comparing ${A} → ${B} (${where.slice(2)})`);
const sa = shape(A);
const sb = shape(B);
let bad = 0;
const missing = (x, y) => x.filter((n) => !y.includes(n));
for (const [what, list] of [
  [`tables only in ${A}`, missing(sa.tables, sb.tables)],
  [`tables only in ${B}`, missing(sb.tables, sa.tables)],
  [`indexes only in ${A}`, missing(sa.indexes, sb.indexes)],
  [`indexes only in ${B}`, missing(sb.indexes, sa.indexes)],
]) {
  if (list.length) {
    bad++;
    console.log(`✗ ${what}: ${list.join(", ")}`);
  }
}
const both = sa.tables.filter((t) => sb.tables.includes(t));
const ca = counts(A, both);
const cb = counts(B, both);
const w = Math.max(5, ...both.map((t) => t.length));
console.log(`\n${"table".padEnd(w)}  ${A.padStart(12)}  ${B.padStart(12)}`);
for (const t of both) {
  const same = ca[t] === cb[t];
  if (!same) bad++;
  console.log(`${t.padEnd(w)}  ${String(ca[t]).padStart(12)}  ${String(cb[t]).padStart(12)}  ${same ? "✓" : "✗ DIFFERENT"}`);
}
console.log(`\n${both.length} tables, ${sa.indexes.length} indexes in ${A}, ${sb.indexes.length} in ${B}.`);
console.log(bad ? `✗ ${bad} difference(s): do not switch (see "If a check fails" in scripts/d1-move.md).` : "✓ Same tables, indexes and row counts.");
process.exit(bad ? 1 : 0);
