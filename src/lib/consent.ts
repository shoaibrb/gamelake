/**
 * Cookie choice and the "don't count this browser" flag.
 *
 * - Our own counters (src/lib/track.ts) use no cookies and need no consent.
 * - Google Analytics sets cookies, and Ahrefs Web Analytics (cookieless) loads with it: loaded only after "yes" where an opt-in is required (mustAsk), elsewhere until "no".
 * - The ignore flag keeps the owner, staff and test runs out of both counts.
 */
export const GA_ID = "G-SGMZ52QJ81";
/** Ahrefs Web Analytics site key (public: it is printed in every page's script tag). */
export const AHREFS_KEY = "FLfeij3MztFpXUqVXRJcxg";
const CONSENT_KEY = "gl_consent";
const IGNORE_KEY = "gl_ignore";
const REGION_KEY = "gl_region";
const ADS_KEY = "gl_ads";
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
  // the team opens gamelake.com/?nocount=1 once on each of their devices (the link is in the admin's sidebar): never counted
  // again from that browser. Anyone could do it to themselves; it only leaves their own visits out.
  if (/[?&]nocount=1(&|$)/.test(location.search)) write(IGNORE_KEY, "1");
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

/** Personalised ads (our own notice's "More options"; Google's message decides this itself where it runs). */
export function getAdsConsent(): Consent {
  const v = read(ADS_KEY);
  return v === "yes" || v === "no" ? v : null;
}

export function setAdsConsent(value: "yes" | "no") {
  try {
    localStorage.setItem(ADS_KEY, value);
  } catch {
    /* storage blocked */
  }
}

/**
 * May ads use cookies to personalise? Only on a "yes", or with no choice outside opt-in regions (an unknown
 * region counts as opt-in). Read when Google's ad script loads; a later change applies from the next page.
 */
export function adsPersonal(): boolean {
  const v = getAdsConsent();
  if (v) return v === "yes";
  if (globalPrivacyControl()) return false;
  try {
    const c = JSON.parse(read(REGION_KEY) || "null") as { ask?: boolean } | null;
    return c ? c.ask === false : false;
  } catch {
    return false;
  }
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

type Region = { ask: boolean; gdpr: boolean };

/**
 * Where is this visitor? `ask`: the law requires an opt-in before analytics (EU/EEA, UK, Switzerland, Türkiye, Brazil);
 * elsewhere, including the US, analytics runs unless they opt out (footer "Cookie settings") or send the Global Privacy
 * Control signal. `gdpr`: EU/EEA, UK, Switzerland, where Google's consent banner takes over once Admin › Ads switches it on.
 * If the country can't be worked out we ask, to be safe. Cached for a day.
 */
export async function region(): Promise<Region> {
  try {
    const c = JSON.parse(read(REGION_KEY) || "null") as (Region & { at: number }) | null;
    if (c && typeof c.gdpr === "boolean" && Date.now() - c.at < 864e5) return { ask: c.ask, gdpr: c.gdpr };
  } catch {
    /* fetch below */
  }
  try {
    const r = await fetch("/api/region", { cache: "no-store" });
    const j = (await r.json()) as Partial<Region>;
    const out = { ask: !!j.ask, gdpr: !!j.gdpr };
    write(REGION_KEY, JSON.stringify({ ...out, at: Date.now() }));
    return out;
  } catch {
    return { ask: true, gdpr: false };
  }
}

/** Does this visitor need to be asked before analytics? */
export async function mustAsk(): Promise<boolean> {
  return (await region()).ask;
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
  // Ahrefs Web Analytics (Ahrefs project "Gamelake"): cookieless, but it still sends page views and the IP to a third
  // party, so it follows the same choice as Google Analytics (privacy page, "Who receives your data").
  const ah = document.createElement("script");
  ah.async = true;
  ah.src = "https://analytics.ahrefs.com/analytics.js";
  ah.setAttribute("data-key", AHREFS_KEY);
  document.head.appendChild(ah);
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

/* ---- Google's consent banner (AdSense › Privacy & messaging) in the EU/EEA, UK and Switzerland ---- */

type TcData = { eventStatus?: string; gdprApplies?: boolean; purpose?: { consents?: Record<string, boolean> } };
type TcfApi = (cmd: string, version: number, cb: (d: TcData, ok: boolean) => void) => void;
type GoogleFc = { callbackQueue?: (() => void)[]; showRevocationMessage?: () => void };

let cmpOn = false;

/** Google's consent message is running on this page (it decides ad personalisation itself). */
export function cmpRunning(): boolean {
  return cmpOn;
}

/**
 * Loads Google's consent message (its consent-only tag, so it also asks on pages without ads) and follows the choice:
 * our analytics (Google Analytics and the visit counter's cookie, src/lib/visit.ts) run when the visitor allows storing
 * information on the device (IAB purpose 1) and measuring content (purpose 8). The ads read the same choice themselves.
 */
export function startGoogleCmp(client: string) {
  if (cmpOn || typeof window === "undefined") return;
  cmpOn = true;
  const el = document.createElement("script");
  el.async = true;
  el.src = `https://fundingchoicesmessages.google.com/i/${encodeURIComponent(client.replace(/^ca-/, ""))}?ers=1`;
  document.head.appendChild(el);
  // Google's tag looks for this empty frame to know the page carries its message tag (their standard snippet)
  const mark = () => {
    if (document.querySelector('iframe[name="googlefcPresent"]')) return;
    if (!document.body) return void setTimeout(mark, 0);
    const f = document.createElement("iframe");
    f.name = "googlefcPresent";
    f.title = "";
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = "display:none;width:0;height:0;border:none";
    document.body.appendChild(f);
  };
  mark();
  let tries = 0;
  const hook = () => {
    const api = (window as unknown as { __tcfapi?: TcfApi }).__tcfapi;
    if (!api) {
      if (++tries < 60) setTimeout(hook, 500);
      return;
    }
    api("addEventListener", 2, (d, ok) => {
      if (!ok || (d.eventStatus !== "tcloaded" && d.eventStatus !== "useractioncomplete")) return;
      const p = d.purpose?.consents ?? {};
      const v = d.gdprApplies === false || (p["1"] && p["8"]) ? "yes" : "no";
      if (getConsent() !== v) setConsent(v);
    });
  };
  hook();
}

/** Opens the choice again (footer link "Cookie settings"): Google's banner where it runs, else ours. */
export function openConsent() {
  if (cmpOn) {
    const w = window as unknown as { googlefc?: GoogleFc };
    w.googlefc = w.googlefc || {};
    let shown = false;
    (w.googlefc.callbackQueue = w.googlefc.callbackQueue || []).push(() => {
      if (!w.googlefc?.showRevocationMessage) return;
      shown = true;
      w.googlefc.showRevocationMessage();
    });
    // Google's script blocked (ad blockers) or slow: our own banner instead, so the link never does nothing
    setTimeout(() => {
      if (!shown) window.dispatchEvent(new Event(CONSENT_EVENT));
    }, 1500);
    return;
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
