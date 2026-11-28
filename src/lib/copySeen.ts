/**
 * Our game files running on someone else's server (a copied site, 23 Nov 2026): the page tells GameLake its own address once,
 * with a plain image request (no cookies are read or set, nothing about the visitor is sent). Admin › Developers lists these
 * sites as "Copied files" so they can be blocked or asked to take the copy down. Local runs and our own hosts never send it.
 *
 * Domain lock (28 Nov 2026): `isCopiedHost()` is also what CopyGuard checks before a game runs, so a downloaded copy of the
 * files shows a "Play on GameLake" card instead of the game. Embeds are served from gamelake.com itself, so they are never a copy.
 * Translation and cache proxies serve OUR page to a real reader (Google Translate shows gamelake.com as
 * "gamelake-com.translate.goog", 28 Nov 2026 false alarm): they play as normal and are never reported.
 */
const OURS = /(^|\.)gamelake\.com$|(^|\.)gamelake\.pages\.dev$|^localhost$|^127\.|^10\.|^192\.168\.|\.(local|test|localhost)$/;
const PROXY = /(^|\.)translate\.goog$|(^|\.)googleusercontent\.com$|(^|\.)translate\.google\.com$|(^|\.)translate\.yandex\.(net|com)$/;

/** The page's host on a plain http(s) page; "" on the server, file:// or about:blank. */
function here(): string {
  if (typeof location === "undefined" || !/^https?:$/.test(location.protocol)) return "";
  return location.hostname || "";
}

/** Our files on someone else's server: not one of our hosts, not a local run, not a translation or cache proxy. */
export function isCopiedHost(): boolean {
  const h = here();
  return !!h && !OURS.test(h) && !PROXY.test(h);
}

let sent = false;
export function reportCopy() {
  if (sent || !isCopiedHost()) return;
  sent = true;
  const img = new Image();
  img.referrerPolicy = "origin";
  img.src = `https://gamelake.com/api/copyseen?h=${encodeURIComponent(here())}`;
}
