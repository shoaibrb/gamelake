#!/usr/bin/env node
/**
 * Release check: run before every push to `main` (and before asking Shoaib to look at a preview).
 *
 *   node scripts/release-check.mjs            full check, including the production build (~5 min)
 *   node scripts/release-check.mjs --quick    everything except the build (while working)
 *
 * It checks what this release changes against origin/main: types (site and tables Worker), lint errors in changed files,
 * secrets, unsafe code, the content rules, privacy-page upkeep, dependency advisories that reach the live site, the
 * commit identity, and finally that the site builds. FAIL stops the release; WARN must be read and either fixed or
 * explained in the commit message. Browser tests (390×844 phone + desktop, a full game, two browsers for online play)
 * are still done by hand with Playwright: this script can't play the games.
 */
import { execSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";

const quick = process.argv.includes("--quick");
const results = [];
const add = (level, name, detail = "") => results.push({ level, name, detail });
const sh = (cmd, opts = {}) => execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20, ...opts });
const run = (cmd) => spawnSync(cmd, { shell: true, encoding: "utf8", maxBuffer: 64 << 20 });

// ---- what changes in this release -----------------------------------------------------------
let base = process.env.RC_BASE || "origin/main";
try {
  if (!process.env.RC_BASE) sh("git fetch -q --depth=50 origin main");
} catch {
  /* offline: compare with the last fetched origin/main */
}
try {
  if (!process.env.RC_BASE) base = sh("git merge-base HEAD origin/main").trim();
} catch {
  /* shallow history: fall back to origin/main itself */
}
const changed = sh(`git diff --name-only --diff-filter=ACMR ${base}`).split("\n").filter(Boolean);
const untracked = sh("git ls-files --others --exclude-standard").split("\n").filter(Boolean);
const files = [...new Set([...changed, ...untracked])].filter((f) => existsSync(f));
/** Added lines per file (committed + uncommitted + new files). */
const added = new Map();
for (const f of files) {
  let lines = [];
  if (untracked.includes(f)) lines = readFileSync(f, "utf8").split("\n");
  else {
    const d = run(`git diff -U0 ${base} -- "${f}"`).stdout ?? "";
    lines = d.split("\n").filter((l) => l.startsWith("+") && !l.startsWith("+++")).map((l) => l.slice(1));
  }
  added.set(f, lines);
}
const codeFile = (f) => /\.(m?[jt]sx?|css|json|html|txt|xml)$/.test(f) && !f.endsWith(".md");
const shipped = (f) => /^(src|functions|server|tables\/src|public)\//.test(f);
const grepAdded = (re, pick = () => true) => {
  const hits = [];
  for (const [f, lines] of added) {
    if (!pick(f)) continue;
    lines.forEach((l) => re.test(l) && hits.push(`${f}: ${l.trim().slice(0, 140)}`));
  }
  return hits;
};
add("INFO", "Changes", `${files.length} files since ${base.slice(0, 7)}`);

// ---- commit identity --------------------------------------------------------------------------
{
  const name = sh("git config user.name").trim();
  const bad = sh(`git log --format=%an%x09%cn ${base}..HEAD`).split("\n").filter(Boolean).filter((l) => l.split("\t").some((n) => n !== "Shoaib Anjum"));
  if (name !== "Shoaib Anjum") add("FAIL", "Git identity", `git config user.name is "${name}" (see CLAUDE.md, Commits)`);
  else if (bad.length) add("FAIL", "Git identity", `${bad.length} commit(s) not authored/committed by Shoaib Anjum`);
  else add("PASS", "Git identity");
  const trailers = sh(`git log --format=%B ${base}..HEAD`).match(/^(Co-Authored-By|Claude-Session|Signed-off-by):.*$/gim);
  if (trailers) add("FAIL", "Commit trailers", trailers.join(" | "));
}

// ---- release pace (4 Dec 2026) ---------------------------------------------------------------
// Every release renames the site's shared files, so every visitor downloads them again and Cloudflare's copies start
// cold: 27 releases in a day (3 Dec 2026) made the site feel slow for everyone. Batch work into fewer releases.
{
  let n = 0;
  try {
    n = sh(`git log origin/main --since="24 hours ago" --format=%s`).split("\n").filter((l) => l && !l.includes("[skip ci]")).length;
  } catch {
    /* no origin/main here */
  }
  if (n >= 6) add("WARN", "Release pace", `${n} releases reached main in the last 24 h: each one makes every visitor download the site's files again. Batch this with other work unless it can't wait.`);
  else add("PASS", "Release pace", `${n} in the last 24 h`);
}

// ---- types ----------------------------------------------------------------------------------------
{
  const r = run("npx tsc --noEmit -p .");
  add(r.status === 0 ? "PASS" : "FAIL", "Types (site)", r.status === 0 ? "" : (r.stdout || r.stderr).split("\n").slice(0, 12).join("\n"));
  const ct = run("npx tsx scripts/couples/check-table.ts");
  add(ct.status === 0 ? "PASS" : "FAIL", "Couples table packs match the decks", ct.status === 0 ? "" : (ct.stdout || ct.stderr).trim());
  // light copies browser code reads instead of the big files (page weight): game names, online option names
  for (const [cmd, label] of [
    ["npx tsx scripts/games/index.ts --check", "Game name index matches games.ts"],
    ["npx tsx scripts/couples/packnames.ts --check", "Online option names match the games' strings"],
    // Scribble Scuffle's online table runs the page's own fight code, copied by this script
    ["node scripts/scribble/sim.mjs --check", "Scribble Scuffle's table fight matches the page's"],
    // game text cut per language (src/lib/localeSlices.ts): which records are safe to cut follows the code that reads them
    ["npx tsx scripts/i18n/analyze.ts --check", "Game text cut per language matches who reads it"],
    // HARD RULE: every game owns its full screen (own bar/HUD and button, no shell row, nothing squashed)
    ["node scripts/games/fullscreen.mjs", "Every game owns its full screen"],
  ]) {
    const r2 = run(cmd);
    add(r2.status === 0 ? "PASS" : "FAIL", label, r2.status === 0 ? "" : (r2.stdout || r2.stderr).trim());
  }
  // hub pages (io, parkour) that should become categories once they hold enough games (scripts/hubs/check.ts)
  const hb = run("npx tsx scripts/hubs/check.ts");
  const hw = (hb.stdout || "").split("\n").filter((l) => l.startsWith("WARN"));
  add(hb.status !== 0 ? "FAIL" : hw.length ? "WARN" : "PASS", "Hub pages vs categories", hb.status !== 0 ? (hb.stdout || hb.stderr).trim() : hw.join("\n") || (hb.stdout || "").trim());
  const t = run("cd tables && npx tsc --noEmit");
  const errs = (t.stdout || "").split("\n").filter((l) => /error TS/.test(l));
  add(errs.length ? "FAIL" : "PASS", "Types (tables Worker)", errs.slice(0, 10).join("\n"));
}

// ---- lint (errors only, changed files) ------------------------------------------------------------
{
  const lintable = files.filter((f) => /^(src|functions|server)\/.*\.(tsx?|jsx?)$/.test(f));
  if (lintable.length) {
    const r = run(`npx eslint --quiet ${lintable.map((f) => `"${f}"`).join(" ")}`);
    add(r.status === 0 ? "PASS" : "FAIL", "Lint", r.status === 0 ? `${lintable.length} files` : (r.stdout || r.stderr).split("\n").slice(0, 15).join("\n"));
  } else add("PASS", "Lint", "no code files changed");
}

// ---- security --------------------------------------------------------------------------------------
{
  const secret = grepAdded(
    /(sk-ant-[A-Za-z0-9_-]{10,}|\bsk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|\bghp_[A-Za-z0-9]{20,}|\bxox[bpa]-[A-Za-z0-9-]{10,}|\bAIza[0-9A-Za-z_-]{30,}|(api[_-]?key|secret|password|token)\s*[:=]\s*["'][A-Za-z0-9_\-]{16,}["'])/i,
    (f) => !/^public\/[0-9a-f]{32}\.txt$/.test(f),
  );
  add(secret.length ? "FAIL" : "PASS", "Secrets in code", secret.slice(0, 8).join("\n"));
  const envFiles = files.filter((f) => /(^|\/)\.env|\.dev\.vars|credentials|\.pem$|\.key$/.test(f));
  if (envFiles.length) add("FAIL", "Secret files", envFiles.join(", "));
  const evalHits = grepAdded(/\beval\s*\(|new Function\s*\(/, (f) => shipped(f) && codeFile(f));
  add(evalHits.length ? "FAIL" : "PASS", "eval / new Function", evalHits.slice(0, 6).join("\n"));
  const html = grepAdded(/dangerouslySetInnerHTML|\.innerHTML\s*=|insertAdjacentHTML|document\.write\s*\(/, (f) => shipped(f) && codeFile(f)).filter(
    (h) => !/application\/ld\+json.*replace\(\/<\/g/.test(h), // structured data, "<" escaped
  );
  if (html.length) add("WARN", "Raw HTML injection points (only with trusted, escaped content)", html.slice(0, 8).join("\n"));
  // \${…} inside a prepared query is fine for fixed fragments: CONSTANTS, "?" placeholder lists, known local fragments
  const safeFrag = /^\s*([A-Z][A-Z0-9_]*|ownerMarks|marks|where|col|notStaff|rv|cols|placeholders|[a-z]+\.map\(\(\) => "\?"\)\.join\(","\))\s*$/;
  const sql = grepAdded(/prepare\(\s*`/, (f) => /^(functions|server|tables\/src)\//.test(f)).filter((h) =>
    [...h.matchAll(/\$\{([^}]*\}?[^}]*)\}/g)].some((m) => !safeFrag.test(m[1])),
  );
  if (sql.length) add("WARN", "SQL built with ${…}: only fixed fragments, never request values (use bind)", sql.slice(0, 8).join("\n"));
  const http = grepAdded(/["'`]http:\/\/(?!localhost|127\.0\.0\.1|www\.w3\.org)/, (f) => shipped(f) && codeFile(f));
  if (http.length) add("WARN", "Plain http:// links (use https)", http.slice(0, 6).join("\n"));
  const target = grepAdded(/target=["']_blank["'](?![^>]*rel=)/, (f) => shipped(f) && codeFile(f));
  if (target.length) add("WARN", 'target="_blank" without rel', target.slice(0, 6).join("\n"));
  // new admin API paths must be mapped to a permission
  const api = (added.get("functions/api/[[path]].ts") ?? []).join("\n");
  const staff = readFileSync("server/staff.ts", "utf8");
  if (/async function admin\(/.test(readFileSync("functions/api/[[path]].ts", "utf8"))) {
    const newAdmin = [...api.matchAll(/path(?:\.startsWith\(|\s*===\s*)"([a-z-]+)/g)].map((m) => m[1]);
    const inAdmin = newAdmin.filter((p) => !staff.includes(`"${p}"`) && readFileSync("functions/api/[[path]].ts", "utf8").indexOf(`"${p}"`) > readFileSync("functions/api/[[path]].ts", "utf8").indexOf("async function admin("));
    if (inAdmin.length) add("WARN", "Admin routes not named in permFor (server/staff.ts)", inAdmin.join(", "));
  }
}

// ---- dependencies that reach the live site -------------------------------------------------------
{
  const r = run("npm audit --omit=dev --json");
  try {
    const v = JSON.parse(r.stdout).vulnerabilities ?? {};
    const crit = Object.entries(v).filter(([, x]) => x.severity === "critical").map(([k]) => k);
    const high = Object.entries(v).filter(([, x]) => x.severity === "high").map(([k]) => k);
    if (crit.length) add("FAIL", "npm audit (production): critical", crit.join(", "));
    else if (high.length) add("WARN", "npm audit (production): high", `${high.join(", ")}: check whether it reaches visitors (static export: build-time tools don't)`);
    else add("PASS", "npm audit (production)");
  } catch {
    add("WARN", "npm audit", "could not run (offline?)");
  }
}

// ---- third parties: fonts and files come from GameLake itself (privacy; and the content policy) ----
{
  const third = grepAdded(/fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/i, (f) => shipped(f) && codeFile(f));
  add(third.length ? "FAIL" : "PASS", "No third-party fonts or CDN files (self-host them in public/)", third.slice(0, 6).join("\n"));
}

// ---- content and legal rules ---------------------------------------------------------------------
{
  // the admin's traffic-source names (chatgpt.com → "AI assistants") are data, not a footprint
  // Football Grid's player list is data: real footballers are called Claude (Makélélé, Puel …)
  const ai = grepAdded(/\b(claude|anthropic|chatgpt|openai|generated by ai|ai-generated)\b/i, (f) => shipped(f) && codeFile(f) && !f.startsWith("src/components/admin/") && !f.startsWith("public/footballgrid/") && !f.startsWith("public/guessfootballer/") && !f.startsWith("public/footballbingo/"));
  add(ai.length ? "FAIL" : "PASS", "No AI/Claude footprint in the site", ai.slice(0, 6).join("\n"));
  // the name and chat filters have to spell out the words they block
  const notFilter = (f) => f !== "server/names.ts" && f !== "server/chatFilter.ts" && f !== "server/chatWords.ts";
  const il = grepAdded(/\b(israel|israeli|israelis|hebrew)\b|🇮🇱/i, (f) => shipped(f) && codeFile(f) && notFilter(f));
  add(il.length ? "FAIL" : "PASS", "Content rule: Israel", il.slice(0, 6).join("\n"));
  const pig = grepAdded(/\b(pigs?|piglets?|piggy|pork|bacon|salami|pepperoni|chorizo|cotechino|prosciutto|schwein\w*|cerdos?|porcos?|maiale|cochons?|świni\w*|wieprz\w*|domuz\w*)\b|[🐷🐖🐽🐗🥓]/iu, (f) => shipped(f) && codeFile(f) && notFilter(f));
  if (pig.length) add("WARN", "Content rule: pigs/pork (check each hit; Turkish 'ham' = raw is fine)", pig.slice(0, 8).join("\n"));
  const tm = grepAdded(/\b(battleship|connect ?4|connect four|candy crush|8 ball pool|scrabble|wordle|tetris|monopoly|pictionary|jenga|mario|pok[eé]mon|minecraft|fortnite|roblox|among us)\b/i, (f) => /^src\/lib\/(games|variants)\.ts$|^public\/_redirects$/.test(f));
  if (tm.length) add("WARN", "Trademarks in game names/slugs (a brand may appear once in body text only)", tm.slice(0, 8).join("\n"));
  const tracking = files.filter((f) => /^(src\/lib\/(visit|track|consent|errorLog|account)\.ts|server\/(analytics|insights|visitors|health)\.ts|src\/components\/ConsentBanner\.tsx)$/.test(f));
  const storage = grepAdded(/document\.cookie|set-cookie|localStorage\.setItem\(\s*["'`]gl[_-]|navigator\.sendBeacon|gtag\(|fbq\(|pintrk\(/i, (f) => shipped(f) && codeFile(f));
  const legal = files.some((f) => f.startsWith("src/content/legal/"));
  if ((tracking.length || storage.length) && !legal)
    add("WARN", "Tracking/storage changed but the privacy page (src/content/legal, 10 languages) didn't", [...tracking, ...storage.slice(0, 4)].join("\n"));
  // share pictures (scripts/og/make.py) are drawn from the covers: a changed or new cover needs them drawn again
  try {
    const og = JSON.parse(readFileSync("src/data/og.json", "utf8"));
    const stale = readdirSync("public/covers")
      .filter((f) => f.endsWith(".webp"))
      .filter((f) => {
        const h = createHash("sha256").update(readFileSync(`public/covers/${f}`)).digest("hex").slice(0, 10);
        return og.src[`/covers/${f}`] !== h;
      });
    if (stale.length) add("WARN", "Covers changed since the share pictures were drawn: run python3 scripts/og/make.py", stale.slice(0, 8).join("\n"));
  } catch {
    add("WARN", "Share pictures: src/data/og.json missing; run python3 scripts/og/make.py", "");
  }
  const strings = files.filter((f) => f.startsWith("src/") && /Strings?\.ts$/.test(f));
  if (strings.length) add("INFO", "Strings changed", "every new string needs all 12 locales (the build checks most of them)");
}

// ---- build ---------------------------------------------------------------------------------------
if (!quick) {
  const t = Date.now();
  const r = run("NODE_OPTIONS=--max-old-space-size=6144 npm run build");
  const out = (r.stdout || "") + (r.stderr || "");
  if (r.status !== 0) add("FAIL", "Production build", out.split("\n").filter((l) => /error|failed/i.test(l)).slice(0, 15).join("\n"));
  else {
    add("PASS", "Production build", `${Math.round((Date.now() - t) / 1000)} s`);
    // speed budgets (CLAUDE.md "Speed budgets"): first scripts per game page, three.js after the start card, 3D assets
    const w = run("node scripts/weight-check.mjs");
    const lines = (w.stdout || w.stderr || "").trim().split("\n");
    add(w.status !== 0 ? "FAIL" : lines.some((l) => l.startsWith("WARN")) ? "WARN" : "PASS", "Speed budgets", lines.slice(-12).join("\n"));
    // page weight: the biggest first-load script set of a game page
    try {
      const big = sh("ls -S out/_next/static/chunks/*.js | grep -v "/game-" | head -1").trim();
      const kb = Math.round(Number(sh(`stat -c %s "${big}"`).trim()) / 1024);
      if (kb > 900) add("WARN", "Shared chunk size", `${big} is ${kb} KB (every page loads shared chunks)`);
    } catch {
      /* no chunks folder */
    }
  }
} else add("INFO", "Production build", "skipped (--quick)");

// ---- report --------------------------------------------------------------------------------------
const icon = { PASS: "✔", WARN: "!", FAIL: "✖", INFO: "·" };
for (const r of results) {
  console.log(`${icon[r.level]} ${r.level.padEnd(4)} ${r.name}`);
  if (r.detail) console.log(r.detail.split("\n").map((l) => `         ${l}`).join("\n"));
}
const fails = results.filter((r) => r.level === "FAIL").length;
const warns = results.filter((r) => r.level === "WARN").length;
console.log(`\n${fails ? "NOT READY" : "READY"}: ${fails} fail, ${warns} warning${warns === 1 ? "" : "s"}.${fails ? "" : " Now the browser tests (phone + desktop), then one push."}`);
process.exit(fails ? 1 : 0);
