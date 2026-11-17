/**
 * /advertise/ exists only while the owner has switched it on (Admin › Sponsors › Advertise page; server/advertise.ts).
 * While it's off everyone gets the site's normal 404 page; the owner sees the page as a preview inside the admin.
 */
import { advertiseOn } from "../../server/advertise";

interface Env {
  DB?: D1Database;
  ASSETS: Fetcher;
}

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  if (env.DB && (await advertiseOn(env.DB))) return next();
  const page = await env.ASSETS.fetch(new URL("/404.html", new URL(request.url).origin));
  return new Response(page.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
};
