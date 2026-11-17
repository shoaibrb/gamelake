/**
 * Browser error reports for the admin Health section (server/health.ts, POST /api/err).
 *
 * Every gamelake.com page sends uncaught errors and failed promises: the message, the file and line, the
 * stack, the page, the game and the release. No user id, no cookies, nothing typed by the player.
 * At most 8 reports per page load (20 with detailed logging), each message once.
 *
 * Detailed logging (switched on for a game, or every page, from Health for a set time): the page also
 * keeps its last 30 steps (pages opened, buttons pressed, warnings, the tab hidden/shown) and sends them
 * with an error, and console warnings and errors are reported too.
 */
import { loadSiteConfig } from "./siteConfig";

let installed = false;
let game = "";
let sent = 0;
let cap = 8;
let verbose = false;
const seen = new Set<string>();
const trail: string[] = [];

/** The game on this page (set by the game page, so reports and detailed logging know it). */
export function setErrorGame(id: string) {
  game = id;
  void checkVerbose();
}

const stamp = () => new Date().toISOString().slice(11, 19);
function step(s: string) {
  if (!verbose) return;
  trail.push(`${stamp()} ${s.slice(0, 150)}`);
  if (trail.length > 30) trail.shift();
}

const IGNORE = /ResizeObserver loop|^Script error\.?$|Non-Error promise rejection captured|Load failed$|AbortError|The play\(\) request was interrupted|NotAllowedError: play\(\)|ChunkLoadError|Loading (CSS )?chunk \S+ failed/;
// Code files of an older release, asked for by a page opened before a new one went live: RootHtml reloads the page
// when one fails, so these are not faults.
const OLD_CHUNK = /^\/_next\/static\//;
const EXTENSION = /(chrome|moz|safari(-web)?)-extension:|webkit-masked-url/;

function send(level: "error" | "warn", msg: string, src: string, stack: string) {
  msg = (msg || "").trim();
  if (!msg || IGNORE.test(msg) || EXTENSION.test(src) || EXTENSION.test(stack)) return;
  const key = `${level}|${msg.slice(0, 120)}`;
  if (seen.has(key) || sent >= cap) return;
  seen.add(key);
  sent++;
  const body = JSON.stringify({
    msg: msg.slice(0, 300),
    src: src.slice(0, 200),
    stack: stack.slice(0, 2000),
    game,
    page: location.pathname.slice(0, 120),
    level,
    ver: process.env.NEXT_PUBLIC_BUILD ?? "",
    trail: verbose ? trail.slice() : [],
  });
  try {
    if (navigator.sendBeacon?.("/api/err", new Blob([body], { type: "application/json" }))) return;
  } catch {
    /* fall through */
  }
  fetch("/api/err", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
}

function srcOf(file?: string, line?: number, col?: number) {
  if (!file) return "";
  const f = file.replace(location.origin, "");
  return line ? `${f}:${line}${col ? `:${col}` : ""}` : f;
}

function textOf(x: unknown): string {
  if (x instanceof Error) return `${x.name}: ${x.message}`;
  if (typeof x === "string") return x;
  try {
    return JSON.stringify(x)?.slice(0, 300) ?? String(x);
  } catch {
    return String(x);
  }
}

async function checkVerbose() {
  const c = await loadSiteConfig();
  const d = c.debug;
  const on = !!d && d.until * 1000 > Date.now() && (d.game === "*" || (!!game && d.game === game));
  if (on && !verbose) startVerbose();
}

function startVerbose() {
  verbose = true;
  cap = 20;
  step(`page ${location.pathname} · ${innerWidth}×${innerHeight} · ${navigator.language}`);
  for (const level of ["warn", "error"] as const) {
    const orig = console[level].bind(console);
    console[level] = (...a: unknown[]) => {
      orig(...a);
      const m = a.map(textOf).join(" ");
      step(`${level}: ${m}`);
      send(level, m, "console", a.find((x): x is Error => x instanceof Error)?.stack ?? "");
    };
  }
  addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.("button, a, [role=button]");
      if (el) step(`tap ${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 40)}"`);
    },
    true,
  );
  document.addEventListener("visibilitychange", () => step(`tab ${document.visibilityState}`));
  addEventListener("popstate", () => step(`page ${location.pathname}`));
}

/** Start listening (once per page load, gamelake.com only: not previews, local runs or embeds on other sites). */
export function installErrorLog() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const h = location.hostname;
  if (h !== "gamelake.com" && h !== "www.gamelake.com") return;
  addEventListener("error", (e) => {
    // a picture or script that failed to load (no message): report the file
    if (!e.message && e.target && e.target !== window) {
      const el = e.target as HTMLElement & { src?: string; href?: string };
      const url = (el.src || el.href || "").replace(location.origin, "");
      // other sites' files (analytics, ads) are mostly stopped by blockers on purpose: only our own files count
      if (url.startsWith("/") && !OLD_CHUNK.test(url)) send("error", `Failed to load ${el.tagName.toLowerCase()} ${url}`, url, "");
      return;
    }
    send("error", textOf(e.error ?? e.message), srcOf(e.filename, e.lineno, e.colno), (e.error as Error | undefined)?.stack ?? "");
  }, true);
  addEventListener("unhandledrejection", (e) => {
    const r = e.reason as Error | undefined;
    send("error", `Unhandled: ${textOf(r)}`, "", r?.stack ?? "");
  });
  // what the report-only Content-Security-Policy (public/_headers) would block: shows in Health as warnings,
  // so the policy can be made strict once real pages show none. Only where it came from, never query strings.
  document.addEventListener("securitypolicyviolation", (e) => {
    const where = (u: string) => (u.startsWith("http") ? u.replace(/[?#].*$/, "") : u).slice(0, 120);
    send("warn", `CSP would block ${e.effectiveDirective}: ${where(e.blockedURI) || "inline"}`, where(e.sourceFile || ""), "");
  });
  void checkVerbose();
}
