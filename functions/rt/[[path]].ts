/**
 * Online tables: the doorway from the site to the table server (the gamelake-tables Worker).
 *
 * TABLE and LOBBY are Durable Object bindings set on the Pages project, pointing at the Worker's
 * Table and Lobby classes. Until they're set, /rt/status says "offline" and the games hide Online.
 *
 *   GET  /rt/status              → { online }
 *   POST /rt/new    {game,locale,size?,options?} → { code }   a private table to invite friends to
 *                                 (options: the host's choices, e.g. Chess { tc: "5+0" }; checked by the table)
 *   POST /rt/match  {game,locale,wait?} → { code, host }  quick match (wait: seconds to keep looking, Hops off)
 *   POST /rt/cancel {game,locale,code}               stop waiting in quick match
 *   GET  /rt/info/<code>          → { game, locale, open }
 *   GET  /rt/table/<code>  (WebSocket, subprotocols "gl" + session token)
 */
import type { Lobby, Table } from "../../tables/src/index";
import { checkOptions, isTableGame, metaOf, newCode, validCode, LONG_WAIT_S, WAIT_FOR_PLAYER_S, type TableGame } from "../../src/games/shared/tableProtocol";

interface Env {
  DB?: D1Database;
  TABLE?: DurableObjectNamespace<Table>;
  LOBBY?: DurableObjectNamespace<Lobby>;
}

type Me = { id: string; name: string; hat: string; level: number; banned: number };

const LOCALES = new Set(["en", "es", "pt", "tr", "fr", "de", "pl", "it"]);

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

async function sha256(text: string) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  let s = "";
  for (const b of d) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function me(db: D1Database, token: string | null): Promise<Me | null> {
  if (!token || !/^[A-Za-z0-9_-]{20,100}$/.test(token)) return null;
  return (
    (await db
      .prepare(
        "SELECT u.id, u.name, u.hat, u.level, u.banned FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?",
      )
      .bind(await sha256(token))
      .first<Me>()) ?? null
  );
}

/** Quick match pairs players by game; a crossword race also needs the same language. */
const lobbyName = (game: TableGame, locale: string) => (metaOf(game).byLocale ? `${game}:${locale}` : game);

/** Who is waiting in a quick-match lobby right now (Together › People looking now). One row per lobby. */
const LOOKING_SCHEMA = `CREATE TABLE IF NOT EXISTS looking (lobby TEXT PRIMARY KEY, game TEXT NOT NULL, locale TEXT NOT NULL, until INTEGER NOT NULL)`;
let lookingReady = false;
async function looking(db: D1Database) {
  if (!lookingReady) {
    await db.prepare(LOOKING_SCHEMA).run();
    lookingReady = true;
  }
  return db;
}

export const onRequest: PagesFunction<Env> = async ({ request: req, env }) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/rt\/?/, "").replace(/\/$/, "");
  if (path === "status") return json({ online: !!(env.TABLE && env.LOBBY && env.DB) });
  if (!env.TABLE || !env.LOBBY || !env.DB) return json({ error: "tables_offline" }, 503);

  const origin = req.headers.get("origin");
  if (origin && origin !== url.origin) return json({ error: "bad_origin" }, 403);

  const tableStub = (code: string) => env.TABLE!.get(env.TABLE!.idFromName(code));

  // ---- the table itself, over a WebSocket ------------------------------------------------------
  const ws = /^table\/([A-Z0-9]{6})$/.exec(path);
  if (ws) {
    if (req.headers.get("upgrade") !== "websocket") return json({ error: "expected_websocket" }, 426);
    // Browsers can't add headers to a WebSocket, so the session token rides along as a subprotocol.
    const protos = (req.headers.get("sec-websocket-protocol") ?? "").split(",").map((x) => x.trim());
    if (protos[0] !== "gl") return json({ error: "bad_protocol" }, 400);
    const user = await me(env.DB, protos[1] ?? null);
    if (!user || user.banned) return json({ error: "no_session" }, 401);
    if (!validCode(ws[1])) return json({ error: "bad_code" }, 400);
    const headers = new Headers({
      upgrade: "websocket",
      "x-uid": user.id,
      "x-name": user.name,
      "x-hat": user.hat,
      "x-level": String(user.level),
    });
    return tableStub(ws[1]).fetch("https://table/ws", { headers });
  }

  // your inbox: every open GameLake tab of someone who played people lately keeps this socket, for rematch requests
  if (path === "inbox") {
    if (req.headers.get("upgrade") !== "websocket") return json({ error: "expected_websocket" }, 426);
    const protos = (req.headers.get("sec-websocket-protocol") ?? "").split(",").map((x) => x.trim());
    if (protos[0] !== "gl") return json({ error: "bad_protocol" }, 400);
    const user = await me(env.DB, protos[1] ?? null);
    if (!user || user.banned) return json({ error: "no_session" }, 401);
    return env.LOBBY.get(env.LOBBY.idFromName(`inbox:${user.id}`)).fetch("https://lobby/inbox", { headers: { upgrade: "websocket" } });
  }

  // placement probe: which data centre a table would run in with a location hint, and how far it is
  // (the browser times the round trip). Each hint has one empty probe table; it stores nothing.
  if (path === "probe" && req.method === "GET") {
    const hint = url.searchParams.get("hint") ?? "";
    const hints = ["wnam", "enam", "sam", "weur", "eeur", "apac", "oc", "afr", "me"];
    const id = env.TABLE.idFromName(`probe-${hints.includes(hint) ? hint : "none"}`);
    const stub = hints.includes(hint) ? env.TABLE.get(id, { locationHint: hint as DurableObjectLocationHint }) : env.TABLE.get(id);
    const r = await stub.fetch("https://table/where");
    return json(await r.json());
  }

  // games with someone waiting in quick match now; a crossword-style race only in the page's language
  if (path === "looking" && req.method === "GET") {
    const loc = url.searchParams.get("locale") ?? "";
    const db = await looking(env.DB);
    const rows = await db
      .prepare("SELECT game, locale FROM looking WHERE until > ?")
      .bind(Date.now())
      .all<{ game: string; locale: string }>();
    const games = [...new Set((rows.results ?? []).filter((r) => isTableGame(r.game) && (!metaOf(r.game).byLocale || r.locale === loc)).map((r) => r.game))];
    return new Response(JSON.stringify({ games }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
  }

  const info = /^info\/([A-Z0-9]{6})$/.exec(path);
  if (info && req.method === "GET") {
    if (!validCode(info[1])) return json({ error: "bad_code" }, 400);
    const r = await tableStub(info[1]).fetch("https://table/info");
    return json(await r.json(), r.status);
  }

  if (req.method !== "POST") return json({ error: "not_found" }, 404);
  const auth = /^Bearer (.+)$/.exec(req.headers.get("authorization") ?? "");
  const user = await me(env.DB, auth?.[1] ?? null);
  if (!user) return json({ error: "no_session" }, 401);
  if (user.banned) return json({ error: "banned" }, 403);

  // Together › Rematch: pop up an invite to a table you just opened on the screens of the people you played;
  // "Not now" sends a short note back to the one who asked
  if (path === "ping") {
    const p = (await req.json().catch(() => ({}))) as { kind?: string; code?: string; to?: unknown; many?: boolean };
    const to = Array.isArray(p.to) ? [...new Set(p.to.filter((x): x is string => typeof x === "string" && /^[A-Za-z0-9-]{8,64}$/.test(x)))].slice(0, 7) : [];
    const code = String(p.code ?? "");
    if (!to.length || !validCode(code) || (p.kind !== "rematch" && p.kind !== "declined")) return json({ error: "bad_ping" }, 400);
    const r = await tableStub(code).fetch("https://table/info");
    const info = (await r.json().catch(() => ({}))) as { ok?: boolean; game?: string };
    if (p.kind === "rematch" && (!info.ok || !info.game)) return json({ error: "gone" }, 404);
    const from = { id: user.id, name: user.name, hat: user.hat };
    const d = p.kind === "rematch" ? { t: "rematch", code, game: info.game, many: !!p.many, from, at: Date.now() } : { t: "declined", code, from, at: Date.now() };
    const out = await Promise.all(
      to
        .filter((id) => id !== user.id)
        .map((id) =>
          env.LOBBY!.get(env.LOBBY!.idFromName(`inbox:${id}`))
            .fetch("https://lobby/push", { method: "POST", body: JSON.stringify({ d, from: user.id, key: `${p.kind}:${code}`, ttl: p.kind === "rematch" ? 10 * 60_000 : 2 * 60_000 }) })
            .then((x) => x.json() as Promise<{ live?: boolean }>)
            .catch(() => ({ live: false })),
        ),
    );
    return json({ ok: true, live: out.filter((x) => x.live).length });
  }

  let b: { game?: string; locale?: string; code?: string; size?: number; options?: unknown; wait?: number };
  try {
    b = await req.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  const game = String(b.game ?? "");
  const locale = String(b.locale ?? "");
  if (!isTableGame(game) || !LOCALES.has(locale)) return json({ error: "bad_game" }, 400);

  const create = async (size?: number, invite?: { options: unknown }) => {
    const code = newCode();
    const r = await tableStub(code).fetch("https://table/init", {
      method: "POST",
      body: JSON.stringify({ code, game, locale, size, ...(invite ? { invite: true, options: invite.options } : {}) }),
    });
    // the table server didn't take it (e.g. a new game the server hasn't been updated for yet):
    // say "unavailable" now instead of handing out a code that is already closed
    return r.ok ? code : null;
  };
  const lobby = env.LOBBY.get(env.LOBBY.idFromName(lobbyName(game, locale)));

  if (path === "new") {
    if (b.options !== undefined && !checkOptions(game, b.options)) return json({ error: "bad_options" }, 400);
    const code = await create(Number(b.size) || undefined, { options: b.options });
    return code ? json({ code }) : json({ error: "tables_offline" }, 503);
  }
  if (path === "match") {
    if (metaOf(game).friendsOnly) return json({ error: "friends_only" }, 400);
    // ask first without making a table, so most matches don't create one that's thrown away
    const first = await lobby.fetch("https://lobby/match", { method: "POST", body: JSON.stringify({ uid: user.id }) });
    if (first.ok) {
      await (await looking(env.DB)).prepare("DELETE FROM looking WHERE lobby = ?").bind(lobbyName(game, locale)).run().catch(() => null);
      return json(await first.json());
    }
    const fresh = await create();
    if (!fresh) return json({ error: "tables_offline" }, 503);
    const r = await lobby.fetch("https://lobby/match", {
      method: "POST",
      body: JSON.stringify({ uid: user.id, fresh, wait: Number(b.wait) || undefined }),
    });
    const out = (await r.json()) as { code?: string; host?: boolean };
    // list the wait on Together while it lasts (the lobby gives up a couple of seconds after `wait`)
    try {
      const db = await looking(env.DB);
      const name = lobbyName(game, locale);
      if (out.host) {
        const wait = Math.max(WAIT_FOR_PLAYER_S, Math.min(LONG_WAIT_S, Math.floor(Number(b.wait) || WAIT_FOR_PLAYER_S)));
        await db
          .prepare("INSERT INTO looking (lobby, game, locale, until) VALUES (?, ?, ?, ?) ON CONFLICT(lobby) DO UPDATE SET until = excluded.until")
          .bind(name, game, locale, Date.now() + wait * 1000)
          .run();
      } else await db.prepare("DELETE FROM looking WHERE lobby = ?").bind(name).run();
    } catch {
      /* the list is only a hint */
    }
    return json(out, r.status);
  }
  if (path === "cancel") {
    await lobby.fetch("https://lobby/cancel", { method: "POST", body: JSON.stringify({ code: b.code }) });
    await (await looking(env.DB)).prepare("DELETE FROM looking WHERE lobby = ?").bind(lobbyName(game, locale)).run().catch(() => null);
    return json({ ok: true });
  }
  return json({ error: "not_found" }, 404);
};
