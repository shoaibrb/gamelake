/**
 * Our game files running on someone else's server (a copied site, 23 Nov 2026): the page tells GameLake its own address once,
 * with a plain image request (no cookies are read or set, nothing about the visitor is sent). Admin › Developers lists these
 * sites as "Copied files" so they can be blocked or asked to take the copy down. Local runs and our own hosts never send it.
 */
const OURS = /(^|\.)gamelake\.com$|(^|\.)gamelake\.pages\.dev$|^localhost$|^127\.|^10\.|^192\.168\.|\.(local|test|localhost)$/;

let sent = false;
export function reportCopy() {
  if (sent || typeof location === "undefined") return;
  const h = location.hostname;
  if (!h || OURS.test(h) || !/^https?:$/.test(location.protocol)) return;
  sent = true;
  const img = new Image();
  img.referrerPolicy = "origin";
  img.src = `https://gamelake.com/api/copyseen?h=${encodeURIComponent(h)}`;
}
