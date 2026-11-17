/**
 * Cookie choice and the "don't count this browser" flag.
 *
 * - Our own counters (src/lib/track.ts) use no cookies and need no consent.
 * - Google Analytics sets cookies: loaded only after "yes" where an opt-in is required (mustAsk), elsewhere until "no".
 * - The ignore flag keeps the owner, staff and test runs out of both counts.
 */
export const GA_ID = "G-SGMZ52QJ81";
const CONSENT_KEY = "gl_consent";
const IGNORE_KEY = "gl_ignore";
const REGION_KEY = "gl_region";
export const CONSENT_EVENT = "gl-consent-open";

export type Consent = "yes" | "no" | null;

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice just isn't remembered */
  }
}

/** Local and preview hosts (development, Playwright runs, Pages previews) are never counted. */
function testHost(): boolean {
  const h = location.hostname;
  return h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h.endsWith(".localhost") || h.endsWith(".pages.dev");
}

export function isIgnored(): boolean {
  if (typeof window === "undefined") return false;
  return read(IGNORE_KEY) === "1" || testHost();
}

export function setIgnored(on: boolean) {
  write(IGNORE_KEY, on ? "1" : null);
  if (on) clearGoogleCookies();
}

export function getConsent(): Consent {
  const v = read(CONSENT_KEY);
  return v === "yes" || v === "no" ? v : null;
}

export function setConsent(value: "yes" | "no") {
  write(CONSENT_KEY, value);
  // our own visit counter (src/lib/visit.ts) sets or deletes its browser-id cookie on its next report
  try {
    window.dispatchEvent(new Event("gl-consent-change"));
  } catch {
    /* not in a browser */
  }
  if (value === "yes") loadAnalytics();
  else clearGoogleCookies();
}

/**
 * Does this visitor need to be asked? Only where the law requires an opt-in (EU/EEA, UK, Switzerland, Türkiye,
 * Brazil). Elsewhere, including the US, analytics runs unless they opt out (footer "Cookie settings") or send the
 * Global Privacy Control signal. If the country can't be worked out we ask, to be safe. Cached for a day.
 */
export async function mustAsk(): Promise<boolean> {
  try {
    const c = JSON.parse(read(REGION_KEY) || "null") as { ask: boolean; at: number } | null;
    if (c && Date.now() - c.at < 864e5) return c.ask;
  } catch {
    /* fetch below */
  }
  try {
    const r = await fetch("/api/region", { cache: "no-store" });
    const ask = !!(await r.json()).ask;
    write(REGION_KEY, JSON.stringify({ ask, at: Date.now() }));
    return ask;
  } catch {
    return true;
  }
}

export function globalPrivacyControl(): boolean {
  return !!(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
}

let loaded = false;

/** Loads Google Analytics once: after a "yes", or (outside opt-in regions) when there was no "no". */
export function loadAnalytics(optOutRegion = false) {
  if (typeof window === "undefined" || loaded) return;
  if (isIgnored()) return;
  const c = getConsent();
  if (c === "no" || (c !== "yes" && !(optOutRegion && !globalPrivacyControl()))) return;
  loaded = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag.js reads the arguments object itself, so it must be pushed as-is
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { anonymize_ip: true });
  const el = document.createElement("script");
  el.async = true;
  el.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(el);
}

/** Removes Google's cookies (_ga, _ga_<id>) when the choice is withdrawn. */
function clearGoogleCookies() {
  try {
    const host = location.hostname;
    const parts = host.split(".");
    const domains = [host, `.${host}`, parts.length > 2 ? `.${parts.slice(-2).join(".")}` : ""];
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid") continue;
      for (const d of domains) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
      }
    }
  } catch {
    /* ignore */
  }
}

/** Opens the banner again (footer link "Cookie settings"). */
export function openConsent() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
