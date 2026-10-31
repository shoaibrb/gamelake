/**
 * Hostnames of sites that embed our games, cleaned up so one site is one row:
 * "https://WWW.Example.co.uk:8080/page" → host "example.co.uk", site "example.co.uk";
 * "games.example.com" → site "example.com"; "alice.github.io" stays its own site.
 * Shared by the embed page (browser), the API and the /embed/* middleware.
 */

/**
 * Suffixes under which anyone can register a name, beyond the plain TLD. A small,
 * hand-written slice of the Public Suffix List: the common country second levels and
 * the hosting platforms whose subdomains belong to different people.
 */
const MULTI_SUFFIXES = new Set([
  // country second levels
  "co.uk", "org.uk", "me.uk", "ltd.uk", "plc.uk", "net.uk", "ac.uk", "gov.uk", "sch.uk",
  "com.au", "net.au", "org.au", "edu.au", "gov.au", "id.au",
  "co.nz", "net.nz", "org.nz", "ac.nz", "govt.nz",
  "co.jp", "ne.jp", "or.jp", "ac.jp", "go.jp",
  "co.kr", "or.kr", "ac.kr",
  "co.in", "net.in", "org.in", "firm.in", "gen.in", "ind.in", "ac.in", "edu.in", "gov.in",
  "co.za", "org.za", "web.za", "gov.za", "ac.za",
  "co.id", "or.id", "ac.id", "web.id", "my.id",
  "co.il", "org.il", "ac.il",
  "co.th", "in.th", "ac.th",
  "com.br", "net.br", "org.br", "edu.br", "gov.br", "blog.br", "art.br",
  "com.mx", "org.mx", "net.mx", "edu.mx", "gob.mx",
  "com.ar", "net.ar", "org.ar", "gob.ar", "edu.ar",
  "com.tr", "net.tr", "org.tr", "gen.tr", "web.tr", "biz.tr", "info.tr", "edu.tr", "gov.tr", "bel.tr", "k12.tr",
  "com.pk", "net.pk", "org.pk", "edu.pk", "gov.pk", "web.pk",
  "com.cn", "net.cn", "org.cn", "gov.cn", "edu.cn",
  "com.hk", "net.hk", "org.hk", "edu.hk",
  "com.tw", "net.tw", "org.tw", "edu.tw",
  "com.sg", "net.sg", "org.sg", "edu.sg",
  "com.my", "net.my", "org.my", "edu.my",
  "com.ph", "net.ph", "org.ph", "edu.ph",
  "com.vn", "net.vn", "org.vn", "edu.vn",
  "com.co", "net.co", "org.co", "edu.co", "gov.co",
  "com.pe", "net.pe", "org.pe", "edu.pe", "gob.pe",
  "com.ve", "net.ve", "org.ve",
  "com.uy", "org.uy", "edu.uy",
  "com.ec", "net.ec", "org.ec",
  "com.es", "org.es", "nom.es", "edu.es", "gob.es",
  "com.pt", "org.pt", "edu.pt", "gov.pt",
  "com.fr", "asso.fr", "nom.fr", "gouv.fr",
  "com.de",
  "com.pl", "net.pl", "org.pl", "edu.pl",
  "com.ua", "net.ua", "org.ua", "in.ua", "edu.ua",
  "com.ru", "net.ru", "org.ru", "msk.ru", "spb.ru",
  "com.eg", "net.eg", "org.eg", "edu.eg", "gov.eg",
  "com.sa", "net.sa", "org.sa", "edu.sa",
  "co.ae", "net.ae", "org.ae", "ac.ae",
  "com.ng", "org.ng", "edu.ng", "gov.ng",
  "co.ke", "or.ke", "ac.ke",
  "com.bd", "net.bd", "org.bd", "edu.bd",
  "com.np", "org.np", "edu.np",
  "com.lk", "org.lk", "edu.lk",
  "eu.org", "us.org", "uk.com", "us.com", "eu.com", "de.com", "br.com", "cn.com",
  // hosting platforms: every subdomain is someone else's site
  "github.io", "gitlab.io", "pages.dev", "workers.dev", "netlify.app", "netlify.com", "vercel.app", "now.sh",
  "web.app", "firebaseapp.com", "appspot.com", "herokuapp.com", "onrender.com", "fly.dev", "railway.app",
  "glitch.me", "replit.app", "repl.co", "surge.sh", "neocities.org", "itch.io", "codeberg.page",
  "blogspot.com", "wordpress.com", "wpcomstaging.com", "wixsite.com", "weebly.com", "tumblr.com",
  "square.site", "carrd.co", "webflow.io", "framer.website", "framer.app", "notion.site", "substack.com",
  "azurewebsites.net", "azurestaticapps.net", "cloudfront.net", "amplifyapp.com", "translate.goog",
  "000webhostapp.com", "hostingersite.com", "ngrok.io", "ngrok-free.app", "ngrok.app", "trycloudflare.com",
]);

/** Leading labels that are the same site as the bare domain. */
const ALIAS_PREFIX = /^(?:www\d*|m|amp)\./;

const IPV4 = /^\d{1,3}(?:\.\d{1,3}){3}$/;

/**
 * A hostname as typed, as a referrer URL or as an origin → a clean, lower-case host
 * without scheme, port, trailing dot or a "www."/"m." alias; null for anything that
 * isn't a usable public hostname (empty, "null" from sandboxed frames, garbage).
 */
export function normalizeHost(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let v = String(raw).trim().toLowerCase();
  if (!v || v === "null" || v === "about:blank" || v.length > 300) return null;
  if (v.includes("/") || v.includes(":")) {
    try {
      v = new URL(v.includes("://") ? v : `http://${v}`).hostname;
    } catch {
      return null;
    }
  }
  v = v.replace(/\.+$/, "");
  if (v.startsWith("[")) return null; // IPv6 literals: never a real embedding site
  if (IPV4.test(v)) return v.split(".").every((n) => Number(n) <= 255) ? v : null;
  if (v === "localhost") return v;
  // punycode is fine; anything else outside letters, digits, dots and hyphens is not a hostname
  if (v.length > 253 || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(v)) return null;
  if (v.split(".").some((l) => !l || l.length > 63 || l.startsWith("-") || l.endsWith("-"))) return null;
  while (ALIAS_PREFIX.test(v) && v.split(".").length > 2) {
    const rest = v.replace(ALIAS_PREFIX, "");
    // "www.co.uk" is not an alias of a public suffix
    if (MULTI_SUFFIXES.has(rest)) break;
    v = rest;
  }
  return v;
}

/**
 * The registrable domain ("eTLD+1") of a clean host: the part one owner controls.
 * IPs and localhost are their own site.
 */
export function siteOf(host: string): string {
  if (IPV4.test(host) || host === "localhost") return host;
  const parts = host.split(".");
  if (parts.length <= 2) return host;
  for (let i = 1; i < parts.length - 1; i++) {
    const suffix = parts.slice(i).join(".");
    if (MULTI_SUFFIXES.has(suffix)) return parts.slice(i - 1).join(".");
  }
  return parts.slice(-2).join(".");
}

/** normalizeHost + siteOf in one go. */
export function siteFromRaw(raw: string | null | undefined): string | null {
  const h = normalizeHost(raw);
  return h ? siteOf(h) : null;
}

/** GameLake itself (the Embed dialog's preview, staging copies): never counted, never blocked. */
export function isOwnSite(host: string): boolean {
  return host === "gamelake.com" || host.endsWith(".gamelake.com") || host.endsWith(".gamelake.pages.dev") || host === "gamelake.pages.dev";
}

/** Whether `host` is `block` or one of its subdomains. Both must already be clean. */
export function hostMatches(host: string, block: string): boolean {
  return host === block || host.endsWith(`.${block}`);
}
