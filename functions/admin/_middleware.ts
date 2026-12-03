/**
 * The admin page only exists for admins: anyone else gets the site's normal
 * 404 page, signed in or not. Admin status comes from the HttpOnly gl_admin
 * cookie the API sets for owners and staff, checked against the database (owners in the
 * ADMIN_USERNAMES setting, admins and moderators in the staff table) on every request.
 */
import { sessionCutoff, staffFor } from "../../server/staff";
interface Env {
  DB?: D1Database;
  ADMIN_USERNAMES?: string;
  ASSETS: Fetcher;
}

async function sha256(text: string) {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function notFound(env: Env, url: URL) {
  const page = await env.ASSETS.fetch(new URL("/404.html", url.origin));
  return new Response(page.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const url = new URL(request.url);
  const token = /(?:^|;\s*)gl_admin=([A-Za-z0-9_-]{20,100})/.exec(request.headers.get("cookie") ?? "")?.[1];
  if (!token || !env.DB) return notFound(env, url);
  const row = await env.DB.prepare(
    "SELECT u.id, u.username, s.created_at AS sess_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND u.banned = 0 AND (u.username IS NULL OR s.created_at > ?)",
  )
    .bind(await sha256(token), sessionCutoff())
    .first<{ id: string; username: string | null; sess_at: number }>()
    .catch(() => null);
  if (!row || !(await staffFor(env.DB, env.ADMIN_USERNAMES, row))) return notFound(env, url);
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set("cache-control", "no-store");
  out.headers.set("x-robots-tag", "noindex");
  return out;
};
