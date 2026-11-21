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

const IGNORE = /ResizeObserver loop|^Script error\.?$|Non-Error promise rejection captured|Load failed$|AbortError|The play\(\) request was interrupted|NotAllowedError: play\(\)|ChunkLoadError|Loading (CSS )?chunk \S+ failed|e\[c\] is not a function/;
// Code files of an older release, asked for by a page opened before a new one went live: RootHtml reloads the page
// when one fails, so these are not faults. "e[c] is not a function" (Safari adds "In 'e[c](b,b.exports,d)'") is webpack's
// runtime from one release asking for a module that only exists in another: the same stale page, reloaded the same way.
const OLD_CHUNK = /^\/_next\/static\//;
const EXTENSION = /(chrome|moz|safari(-web)?)-extension:|webkit-masked-url/;
// Facebook's and Instagram's in-app browser on Android adds its own script (iabjs://navigation_performance_logger_android)
// to every page; it throws "Java object is gone" once the app has closed the page. Not ours, nothing to fix.
const IN_APP = /\biabjs:\/\/|Java object is gone/;
const URLS = /\b[a-z][a-z0-9+.-]*:\/\/[^\s)]+/gi;

/** True when every file the error names belongs to someone else (another app's injected script, another site): only our own code counts. */
function foreign(src: string, stack: string) {
  if (src.startsWith("/")) return false; // srcOf strips our own origin
  const urls = `${src} ${stack}`.match(URLS);
  if (!urls) return false; // nothing named: keep it
  return !urls.some((u) => u.startsWith(location.origin) || /^https:\/\/(www\.)?gamelake\.com\//.test(u));
}

function send(level: "error" | "warn", msg: string, src: string, stack: string) {
  msg = (msg || "").trim();
  if (!msg || IGNORE.test(msg) || EXTENSION.test(src) || EXTENSION.test(stack)) return;
  if (IN_APP.test(`${msg} ${src} ${stack}`) || (level === "error" && src !== "console" && foreign(src, stack))) return;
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
    // our pages are one line of HTML, so a script "in the page" below line 1 was put there by a browser extension
    // (Safari reports an extension's injected script under the page's own address): not ours, nothing to fix
    if (e.lineno > 1 && e.filename && e.filename.replace(/[?#].*$/, "") === location.href.replace(/[?#].*$/, "")) return;
    send("error", textOf(e.error ?? e.message), srcOf(e.filename, e.lineno, e.colno), (e.error as Error | undefined)?.stack ?? "");
  }, true);
  addEventListener("unhandledrejection", (e) => {
    const r = e.reason as unknown;
    // a promise rejected with a bare event ({"isTrusted":true} told us nothing): say which event, on what
    if (typeof Event !== "undefined" && r instanceof Event) {
      const t = r.target as (HTMLElement & { src?: string; url?: string }) | null;
      const what = t ? (t.tagName?.toLowerCase() ?? t.constructor?.name ?? "") : "";
      const url = (t?.src || t?.url || "").replace(location.origin, "").replace(/[?#].*$/, "").slice(0, 120);
      send("error", `Unhandled ${r.type} event${what ? ` on ${what}` : ""}${url ? ` ${url}` : ""}`, url, "");
      return;
    }
    const x = r as Error | undefined;
    send("error", `Unhandled: ${textOf(x)}`, "", x?.stack ?? "");
  });
  // what the report-only Content-Security-Policy (public/_headers) would block: shows in Health as warnings,
  // so the policy can be made strict once real pages show none. Only where it came from, never query strings.
  document.addEventListener("securitypolicyviolation", (e) => {
    const where = (u: string) => (u.startsWith("http") ? u.replace(/[?#].*$/, "") : u).slice(0, 120);
    send("warn", `CSP would block ${e.effectiveDirective}: ${where(e.blockedURI) || "inline"}`, where(e.sourceFile || ""), "");
  });
  void checkVerbose();
}
