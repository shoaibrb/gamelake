/**
 * /support/ (and /<lang>/support/, functions/[lang]/support) exists only while the supporter program and its page are switched
 * on in Admin › Supporters (server/support.ts). While off everyone gets the site's normal 404 page; the team sees the page
 * through Admin › Supporters › Open preview (/admin/support-preview/, behind the admin's own check).
 */
import { readSupport } from "../../server/support";

interface Env {
  DB?: D1Database;
  ASSETS: Fetcher;
}

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const s = env.DB ? await readSupport(env.DB).catch(() => null) : null;
  if (s?.on && s.page) return next();
  const page = await env.ASSETS.fetch(new URL("/404.html", new URL(request.url).origin));
  return new Response(page.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
};
