/**
 * /embed/* — embeddable games. Runs in front of the static embed pages to:
 *
 * 1. Refuse sites on the embed blocklist (embed_blocks in D1, managed from /admin).
 *    When the browser says the request is for a frame (Sec-Fetch-Dest: iframe) and the
 *    Referer names a blocked site, it serves a small "play it on GameLake" page instead
 *    of the game. The embed page checks again in the browser (location.ancestorOrigins),
 *    for sites that strip the Referer.
 * 2. Keep the framing headers right. public/_headers lets any site frame /embed/*; they're
 *    set here too, so the pages stay frameable however Pages merges headers for responses
 *    that pass through a Function.
 *
 * gamelake.com's own pages (same-origin requests), top-level visits and unblocked sites
 * get the static page untouched.
 */
import { embedBlocks, findBlock } from "../../server/embedBlocks";
import { isOwnSite, normalizeHost } from "../../src/lib/embedHost";
import { embedBlockedStrings } from "../../src/lib/developerStrings";
import { games, gamesSegment } from "../../src/lib/games";
import { isLocale, localePath, type Locale } from "../../src/lib/i18n";

interface Env {
  DB?: D1Database;
}

const SITE = "https://gamelake.com";
const FRAME_DESTS = new Set(["iframe", "frame", "embed", "object"]);

const DARK = ":root{color-scheme:dark;--bg:#0a1f2b;--card:#123142;--ink:#eef6f2;--muted:#a9c0c9;--line:#1f4558}";
const LIGHT = ":root{color-scheme:light;--bg:#f4f8f6;--card:#fff;--ink:#0a1f2b;--muted:#4b6170;--line:#d8e4e0}";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The embedding page's host when this request is a cross-site frame load; otherwise null. */
function framingHost(req: Request): string | null {
  const dest = req.headers.get("sec-fetch-dest");
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "same-origin" || fetchSite === "none") return null; // our own previews, typed URLs
  // older browsers send no Sec-Fetch-*: then any cross-site Referer counts
  if (dest && !FRAME_DESTS.has(dest)) return null; // top-level visit, scripts, data files
  const host = normalizeHost(req.headers.get("referer"));
  if (!host || isOwnSite(host)) return null;
  return host;
}

function pickLocale(url: URL, req: Request): Locale {
  const q = url.searchParams.get("lang") ?? "";
  if (isLocale(q)) return q;
  for (const part of (req.headers.get("accept-language") ?? "").split(",")) {
    const l = part.trim().slice(0, 2).toLowerCase();
    if (isLocale(l)) return l;
  }
  return "en";
}

function blockedPage(url: URL, req: Request, host: string): Response {
  const lang = pickLocale(url, req);
  const id = /^\/embed\/([^/]+)/.exec(url.pathname)?.[1] ?? "";
  const game = games.find((g) => g.id === id);
  const t = embedBlockedStrings[lang];
  const q = new URLSearchParams({ utm_source: host, utm_medium: "embed", utm_campaign: game?.id ?? "blocked" });
  const href = `${SITE}${game ? localePath(lang, `${gamesSegment[lang]}/${game.slug[lang]}/`) : localePath(lang)}?${q}`;
  const t0 = url.searchParams.get("theme");
  const theme = t0 === "light" || t0 === "dark" ? t0 : null;
  const scheme = theme ?? "dark light";
  const html = `<!doctype html>
<html lang="${lang === "pt" ? "pt-BR" : lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="${scheme}">
<title>GameLake</title>
<style>
${theme === "light" ? LIGHT : DARK}${theme ? "" : `@media (prefers-color-scheme: light){${LIGHT}}`}
*{box-sizing:border-box}html,body{height:100%;margin:0}
body{display:grid;place-items:center;padding:16px;background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}
main{max-width:420px;padding:28px 22px;border:1px solid var(--line);border-radius:18px;background:var(--card)}
svg{display:block;margin:0 auto 14px;border-radius:12px}
h1{margin:0 0 6px;font-size:20px;line-height:1.25;letter-spacing:-.01em}
p{margin:0 0 18px;color:var(--muted)}
.game{margin:0 0 4px;font-weight:700;color:var(--ink)}
a{display:inline-block;padding:11px 20px;border-radius:999px;background:#c8f53b;color:#0a1f2b;font-weight:800;text-decoration:none}
a:hover,a:focus-visible{background:#b4e221}
</style>
</head>
<body>
<main>
<svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="#C8F53B"/><path d="M26 12 L48 25 L26 38 Z" fill="#0A1F2B" stroke="#0A1F2B" stroke-width="5" stroke-linejoin="round"/><path d="M10 51 q5.5 -5 11 0 t11 0 t11 0 t11 0" fill="none" stroke="#0A1F2B" stroke-width="4.5" stroke-linecap="round"/></svg>
${game ? `<p class="game">${esc(game.name[lang])}</p>` : ""}
<h1>${esc(t.title)}</h1>
<p>${esc(t.body)}</p>
<a href="${esc(href)}" target="_blank" rel="noopener">${esc(t.cta)} ↗</a>
</main>
</body>
</html>`;
  return new Response(req.method === "HEAD" ? null : html, {
    status: 403,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'",
      "x-embed-blocked": "1",
    },
  });
}

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  if (request.method === "GET" || request.method === "HEAD") {
    const host = framingHost(request);
    if (host && env.DB && findBlock(await embedBlocks(env.DB), [host])) return blockedPage(new URL(request.url), request, host);
  }
  const res = await next();
  const out = new Response(res.body, res);
  // these pages exist to be framed by any (unblocked) site
  out.headers.delete("x-frame-options");
  const csp = out.headers.get("content-security-policy");
  if (csp && /frame-ancestors/i.test(csp)) out.headers.delete("content-security-policy");
  out.headers.set("x-robots-tag", "noindex");
  out.headers.set("x-content-type-options", "nosniff");
  if (!out.headers.has("referrer-policy")) out.headers.set("referrer-policy", "strict-origin-when-cross-origin");
  return out;
};
