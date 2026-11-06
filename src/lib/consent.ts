/**
 * Cookie choice and the "don't count this browser" flag.
 *
 * - Our own counters (src/lib/track.ts) use no cookies and need no consent.
 * - Google Analytics sets cookies, so it is loaded only after the visitor says yes.
 * - The ignore flag keeps the owner, staff and test runs out of both counts.
 */
export const GA_ID = "G-SGMZ52QJ81";
const CONSENT_KEY = "gl_consent";
const IGNORE_KEY = "gl_ignore";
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
  if (value === "yes") loadAnalytics();
  else clearGoogleCookies();
}

let loaded = false;

/** Loads Google Analytics once, and only if the visitor agreed and isn't on the ignore list. */
export function loadAnalytics() {
  if (typeof window === "undefined" || loaded) return;
  if (isIgnored() || getConsent() !== "yes") return;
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
