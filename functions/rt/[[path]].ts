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
 *   POST /rt/room   {game,locale}       → { code }   io games (dropIn): a running public room near you with a free seat,
 *                                 or a new one (you're its first person; Hops holds the other seats until people come)
 *   GET  /rt/info/<code>          → { game, locale, open }
 *   GET  /rt/looking?locale=      → { games }   games with someone waiting in quick match (cached 5 s)
 *   POST /rt/ping   {kind,code,to,many?}          rematch pop-up (or "can't play now" back)
 *   GET  /rt/inbox  (WebSocket)                   your rematch pop-ups
 *   GET  /rt/table/<code>  (WebSocket, subprotocols "gl" + session token)
 */
import type { Lobby, Table } from "../../tables/src/index";
import { checkOptions, isTableGame, metaOf, newCode, validCode, TABLE_GAMES, type TableGame } from "../../src/games/shared/tableProtocol";
import { tableHint, type CfPlace } from "../../server/placement";
import { sessionCutoff } from "../../server/staff";
import { canChallenge, friendIds, notify } from "../../server/social";
import { fillable } from "../../tables/src/persona";

interface Env {
  DB?: D1Database;
  TABLE?: DurableObjectNamespace<Table>;
  LOBBY?: DurableObjectNamespace<Lobby>;
  /** Quick-match queues per game (Pages env var, default 1). Raise it only when one game's queue gets very busy. */
  LOBBY_SHARDS?: string;
  /** Secret for the chat's ban-evasion check (Pages env var, encrypted): the network a player types from is kept only as an
   *  HMAC with this key. Without it the check is simply off. */
  IP_KEY?: string;
}

/** The first four groups (/64) of an IPv6 address, with "::" filled in so every spelling of one address agrees. */
function v6Prefix(ip: string): string {
  const [head, tail] = ip.toLowerCase().split("%")[0].split("::");
  const h = head ? head.split(":") : [];
  const t = tail === undefined ? [] : tail ? tail.split(":") : [];
  const full = tail === undefined ? h : [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t];
  return full.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":");
}

let netKey: { raw: string; key: Promise<CryptoKey> } | null = null;
/** A keyed hash of the network a request comes from (IPv4 address, or an IPv6 /64, since one home's devices share it).
 *  The address itself goes nowhere: only this hash reaches the table, and only typed chat lines keep it (30 days). */
async function networkHash(req: Request, secret: string | undefined): Promise<string | null> {
  const ip = req.headers.get("cf-connecting-ip");
  if (!secret || secret.length < 16 || !ip) return null;
  const net = ip.includes(":") ? v6Prefix(ip) : ip;
  if (netKey?.raw !== secret)
    netKey = { raw: secret, key: crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]) };
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", await netKey.key, new TextEncoder().encode(net)));
  return btoa(String.fromCharCode(...mac.slice(0, 18))).replace(/\+/g, "-").replace(/\//g, "_");
}

type Me = { id: string; name: string; hat: string; level: number; banned: number; username: string | null };

/**
 * Per-account limit on presses that wake table or inbox servers. Counted by the player's own small counter on the table
 * server ("limit:<uid>", the Lobby class), never in the database: at ~200k players a database write per press would be
 * the first thing to slow down. If the counter can't be reached the press is let through (the table server is down then
 * anyway, and blocking real players is worse than letting a script through for a moment).
 */
async function allowUser(lobby: DurableObjectNamespace<Lobby>, uid: string, kind: string, max: number, windowSec: number) {
  try {
    const r = await lobby
      .get(lobby.idFromName(`limit:${uid}`))
      .fetch("https://lobby/limit", { method: "POST", body: JSON.stringify({ key: kind, max, win: windowSec }) });
    const j = (await r.json()) as { ok?: boolean };
    return j.ok !== false;
  } catch {
    return true;
  }
}

const LOCALES = new Set(["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"]);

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

/**
 * Who a session token belongs to. Every table, inbox and quick-match connect asks this, so answers are kept
 * in this server's memory for 30 s (a name, frame or ban reaches the tables within half a minute).
 */
const meCache = new Map<string, { at: number; me: Me | null }>();
const ME_TTL = 30_000;
async function me(db: D1Database, token: string | null, fresh = false): Promise<Me | null> {
  if (!token || !/^[A-Za-z0-9_-]{20,100}$/.test(token)) return null;
  const key = await sha256(token);
  const now = Date.now();
  const hit = meCache.get(key);
  if (hit && !fresh && now - hit.at < ME_TTL) return hit.me;
  // the nearest read-only copy first (every online press and table join looks this up); a sign-in from the last few
  // seconds may not have reached that copy yet, so a miss asks the main database before saying "no session"
  // an account's sign-in lasts ACCOUNT_SESSION_S (server/staff.ts); a guest's session is their progress and stays
  const sql =
    "SELECT u.id, u.name, u.hat, u.level, u.banned, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND (u.username IS NULL OR s.created_at > ?)";
  const cut = sessionCutoff();
  const near = (db as D1Database & { withSession?: (c: string) => D1Database }).withSession?.("first-unconstrained");
  const found =
    (near ? await near.prepare(sql).bind(key, cut).first<Me>().catch(() => null) : null) ??
    (await db.prepare(sql).bind(key, cut).first<Me>()) ??
    null;
  if (meCache.size > 20_000) meCache.clear();
  meCache.set(key, { at: now, me: found });
  return found;
}

/** How long a new table may take to answer before another one is tried, and how many slow ones before giving up
 *  (3 × 3.5 s stays under the page's own 12 s limit in useTable, so the page hears "try again" instead of hanging). */
const INIT_MS = 3500;
const INIT_TRIES = 3;
const withTimeout = <T,>(p: Promise<T>, ms: number): Promise<T | "timeout"> =>
  new Promise((resolve, reject) => {
    const t = setTimeout(() => resolve("timeout"), ms);
    p.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e)),
    );
  });

/** Quick match pairs players by game; a crossword race also needs the same language. Shard 0 keeps the old name. */
const lobbyName = (game: TableGame, locale: string, shard = 0, variant = "") =>
  `${metaOf(game).byLocale ? `${game}:${locale}` : game}${variant ? `~${variant}` : ""}${shard ? `#${shard}` : ""}`;
const shardsOf = (env: Env) => Math.max(1, Math.min(16, Math.floor(Number(env.LOBBY_SHARDS) || 1)));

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
    // fresh=1: rejoining right after signing up (to chat), so the table sees the new account at once
    const user = await me(env.DB, protos[1] ?? null, url.searchParams.get("fresh") === "1");
    if (!user || user.banned) return json({ error: "no_session" }, 401);
    if (!validCode(ws[1])) return json({ error: "bad_code" }, 400);
    const headers = new Headers({
      upgrade: "websocket",
      "x-uid": user.id,
      "x-name": user.name,
      "x-hat": user.hat,
      "x-level": String(user.level),
      // a signed-up account (not a guest): only they may type at private tables (moderation needs an account)
      "x-acct": user.username ? "1" : "0",
    });
    // the page's language, for the chat filter's local word lists
    const loc = url.searchParams.get("l");
    if (loc && LOCALES.has(loc)) headers.set("x-loc", loc);
    // which page holds the seat (random per page load): the table tells the same account on a second device that the code is for a friend
    const dev = url.searchParams.get("d");
    if (dev && /^[a-z0-9]{8,24}$/.test(dev)) headers.set("x-dev", dev);
    // only signed-up accounts can type, so only they get the network check
    const ih = user.username ? await networkHash(req, env.IP_KEY).catch(() => null) : null;
    if (ih) headers.set("x-ih", ih);
    // the country beside the name at the table (the table leaves out IL, the content rule)
    const cc = (req as unknown as { cf?: { country?: string } }).cf?.country;
    if (cc && /^[A-Z]{2}$/.test(cc)) headers.set("x-cc", cc);
    return tableStub(ws[1]).fetch("https://table/ws", { headers });
  }

  // your inbox: every open GameLake tab of someone who played people lately keeps this socket, for rematch requests
  if (path === "inbox") {
    if (req.headers.get("upgrade") !== "websocket") return json({ error: "expected_websocket" }, 426);
    const protos = (req.headers.get("sec-websocket-protocol") ?? "").split(",").map((x) => x.trim());
    if (protos[0] !== "gl") return json({ error: "bad_protocol" }, 400);
    const user = await me(env.DB, protos[1] ?? null);
    if (!user || user.banned) return json({ error: "no_session" }, 401);
    // the game page this tab is on (Friends shows "Playing Chess"); only a plain id is passed on
    const g = new URL(req.url).searchParams.get("g") ?? "";
    const gq = /^[a-z0-9]{2,24}$/.test(g) ? `?g=${g}` : "";
    return env.LOBBY.get(env.LOBBY.idFromName(`inbox:${user.id}`)).fetch(`https://lobby/inbox${gq}`, { headers: { upgrade: "websocket" } });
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

  // games with someone waiting in quick match now (only Quick match presses; private invite tables never show);
  // a crossword-style race only in the page's language. Read from the queues themselves and kept 5 s per data centre,
  // so a busy Together page costs one look round the queues every 5 s, not one per visitor.
  if (path === "looking" && req.method === "GET") {
    const loc = LOCALES.has(url.searchParams.get("locale") ?? "") ? url.searchParams.get("locale")! : "en";
    const cacheKey = new Request(`${url.origin}/rt/looking?locale=${loc}&v=1`);
    const cache = (caches as unknown as { default: Cache }).default;
    const hit = await cache.match(cacheKey).catch(() => undefined);
    if (hit) return hit;
    const n = shardsOf(env);
    const ids = Object.keys(TABLE_GAMES).filter(isTableGame).filter((g) => !metaOf(g).friendsOnly);
    // every queue of every game at once
    const pairs = ids.flatMap((g) => Array.from({ length: n }, (_, k) => [g, k] as const));
    const waiting = await Promise.all(
      pairs.map(([g, k]) =>
        env.LOBBY!.get(env.LOBBY!.idFromName(lobbyName(g, loc, k)))
          .fetch("https://lobby/peek")
          .then((x) => x.json() as Promise<{ waiting?: boolean }>)
          .then((x) => (x.waiting ? g : null))
          .catch(() => null),
      ),
    );
    const found = [...new Set(waiting)];
    const res = new Response(JSON.stringify({ games: found.filter(Boolean) }), {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=5" },
    });
    await cache.put(cacheKey, res.clone()).catch(() => null);
    return res;
  }

  const info = /^info\/([A-Z0-9]{6})$/.exec(path);
  if (info && req.method === "GET") {
    if (!validCode(info[1])) return json({ error: "bad_code" }, 400);
    const r = await tableStub(info[1]).fetch("https://table/info");
    // a closed or unknown table is an answer ({ ok: false }), not an error: browsers log every 404 as a console error
    return json(await r.json(), r.status === 404 ? 200 : r.status);
  }

  if (req.method !== "POST") return json({ error: "not_found" }, 404);
  const auth = /^Bearer (.+)$/.exec(req.headers.get("authorization") ?? "");
  const user = await me(env.DB, auth?.[1] ?? null);
  if (!user) return json({ error: "no_session" }, 401);
  if (user.banned) return json({ error: "banned" }, 403);

  // Each of these wakes table or inbox servers (paid per request): a person gets plenty for real play, a script far fewer.
  const LIMITS: Record<string, [number, number]> = { new: [30, 600], match: [80, 600], ping: [40, 600], room: [80, 600], challenge: [20, 600], take: [60, 600], online: [60, 600] };
  const lim = LIMITS[path];
  if (lim && !(await allowUser(env.LOBBY, user.id, path, lim[0], lim[1]))) return json({ error: "slow_down" }, 429);

  const db = env.DB;
  const lobby = env.LOBBY;
  const board = () => lobby.get(lobby.idFromName("challenges"));
  const inboxOf = (id: string) => lobby.get(lobby.idFromName(`inbox:${id}`));
  const blockedOf = async (id: string) =>
    ((await db.prepare("SELECT uid AS x FROM blocks WHERE by_uid = ? UNION SELECT by_uid AS x FROM blocks WHERE uid = ?").bind(id, id).all<{ x: string }>()).results ?? []).map((r) => r.x);
  const body = async () => (await req.json().catch(() => ({}))) as Record<string, unknown>;

  // Friends › online dots: which of your friends have GameLake open now (only people who are your friends, and only
  // those who didn't switch "Show that I'm online" off)
  if (path === "online") {
    const q = await body();
    const want = Array.isArray(q.ids) ? (q.ids as unknown[]).filter((x): x is string => typeof x === "string" && /^[A-Za-z0-9-]{8,64}$/.test(x)).slice(0, 60) : [];
    const mine = new Set(await friendIds(db, user.id));
    const ids = want.filter((x) => mine.has(x));
    if (!ids.length) return json({ online: [] });
    const hidden = new Set(
      (
        (await db.prepare(`SELECT id FROM users WHERE id IN (${ids.map(() => "?").join(",")}) AND prv LIKE '%"o":1%'`).bind(...ids).all<{ id: string }>()).results ?? []
      ).map((r) => r.id),
    );
    const on = await Promise.all(
      ids
        .filter((x) => !hidden.has(x))
        .map((x) =>
          inboxOf(x)
            .fetch("https://lobby/online")
            .then((r) => r.json() as Promise<{ on?: boolean; game?: string | null }>)
            .then((r) => (r.on ? { id: x, game: r.game ?? null } : null))
            .catch(() => null),
        ),
    );
    const live = on.filter((x): x is { id: string; game: string | null } => !!x);
    // `online` stays a list of ids for older pages; `playing` names the game page each one is on
    return json({ online: live.map((x) => x.id), playing: Object.fromEntries(live.filter((x) => x.game).map((x) => [x.id, x.game])) });
  }

  // Open challenges: the list (counts per game, your own, your friends'), post one, cancel yours, take one
  if (path === "challenges") return board().fetch("https://lobby/ch-list", { method: "POST", body: JSON.stringify({ uid: user.id, friends: await friendIds(db, user.id), blocked: await blockedOf(user.id) }) });
  if (path === "challenge/cancel") return board().fetch("https://lobby/ch-cancel", { method: "POST", body: JSON.stringify({ uid: user.id }) });
  if (path === "challenge") {
    const q = await body();
    const code = String(q.code ?? "");
    if (!validCode(code)) return json({ error: "bad_code" }, 400);
    const r = await tableStub(code).fetch("https://table/info");
    const t = (await r.json().catch(() => ({}))) as { ok?: boolean; game?: string; locale?: string };
    if (!t.ok || !t.game || !isTableGame(t.game) || metaOf(t.game).friendsOnly) return json({ error: "gone" }, 404);
    const scope = q.scope === 1 ? 1 : 0;
    const entry = { code, game: t.game, uid: user.id, name: user.name, hat: user.hat, level: user.level, scope, locale: t.locale ?? "en" };
    const res = (await board().fetch("https://lobby/ch-post", { method: "POST", body: JSON.stringify({ entry }) }).then((x) => x.json())) as { ok?: boolean; until?: number };
    // a public challenge: fillers (tables/src/persona.ts) start taking it 5 s in if nobody else has
    if (res.ok && scope === 0 && fillable(t.game))
      await tableStub(code)
        .fetch("https://table/fill", { method: "POST", body: JSON.stringify({ ms: 2000 + Math.random() * 2000, challenge: true }) })
        .catch(() => null);
    // friends hear about it (accounts only, at most one such note an hour from the same person)
    if (res.ok && user.username && (await allowUser(lobby, user.id, "posted", 1, 3600))) {
      const ids = (await friendIds(db, user.id)).slice(0, 200);
      await Promise.all(ids.map((id) => notify(db, id, "posted", user.name, t.game!, code)));
    }
    return json(res);
  }
  if (path === "take") {
    const q = await body();
    const game = String(q.game ?? "");
    const code = typeof q.code === "string" && validCode(q.code) ? q.code : undefined;
    if (!code && !isTableGame(game)) return json({ error: "bad_game" }, 400);
    const r = (await board()
      .fetch("https://lobby/ch-take", { method: "POST", body: JSON.stringify({ uid: user.id, game, code, friends: await friendIds(db, user.id), blocked: await blockedOf(user.id) }) })
      .then((x) => x.json())) as { entry?: { code: string; game: string; uid: string } | null; bot?: boolean };
    let e = r.entry;
    // a filler's challenge: open a table with the filler already sitting at it, for this player to join
    const fillerTable = async (): Promise<string | null> => {
      const loc = LOCALES.has(String(q.locale ?? "")) ? String(q.locale) : "en";
      for (let tries = 0; tries < 3; tries++) {
        const c = newCode();
        const stub = tableStub(c);
        const init = (await stub
          .fetch("https://table/init", { method: "POST", body: JSON.stringify({ code: c, game, locale: loc }) })
          .then((x) => x.json())
          .catch(() => ({}))) as { ok?: boolean; existed?: boolean };
        if (!init.ok || init.existed) continue;
        const cc = (req as unknown as { cf?: { country?: string } }).cf?.country ?? null;
        const sat = (await stub
          .fetch("https://table/host-filler", { method: "POST", body: JSON.stringify({ near: cc, uid: user.username ? user.id : null }) })
          .then((x) => x.json())
          .catch(() => ({}))) as { ok?: boolean };
        if (sat.ok) return c;
      }
      return null;
    };
    const canFill = !code && isTableGame(game) && fillable(game);
    if (!e && r.bot && canFill) return json({ code: await fillerTable(), game });
    // the table must still be there with a free seat and its host at it: a closed or full one, or one whose host left the
    // page (the taker would wait for them for good: 29 Nov 2026, Penalty), is dropped and, when taking by game, the next
    // oldest challenge of that game is tried (up to 4), then a filler's
    let ok = false;
    for (let tries = 0; e && tries < 5; tries++) {
      const info = (await tableStub(e.code)
        .fetch("https://table/info")
        .then((x) => x.json())
        .catch(() => ({}))) as { ok?: boolean; open?: boolean; away?: boolean };
      if (info.ok && info.open && !info.away) {
        ok = true;
        break;
      }
      if (info.ok && info.away) void board().fetch("https://lobby/ch-drop", { method: "POST", body: JSON.stringify({ code: e.code }) }).catch(() => null);
      if (code || tries === 4) {
        e = null;
        break;
      }
      e = ((await board()
        .fetch("https://lobby/ch-take", { method: "POST", body: JSON.stringify({ uid: user.id, game, friends: await friendIds(db, user.id), blocked: await blockedOf(user.id) }) })
        .then((x) => x.json())) as { entry?: { code: string; game: string; uid: string } | null }).entry ?? null;
    }
    if ((!e || !ok) && canFill) return json({ code: await fillerTable(), game });
    if (!e || !ok) return json({ code: null });
    // the host: a pop-up on any open GameLake tab ("Nova took your challenge"), and a notification if none is open
    const d = { t: "taken", code: e.code, game: e.game, from: { id: user.id, name: user.name, hat: user.hat }, at: Date.now() };
    const live = await inboxOf(e.uid)
      .fetch("https://lobby/push", { method: "POST", body: JSON.stringify({ d, from: user.id, key: `taken:${e.code}`, ttl: 5 * 60_000 }) })
      .then((x) => x.json() as Promise<{ live?: boolean }>)
      .catch(() => ({ live: false }));
    if (!live.live) await notify(db, e.uid, "taken", user.name, e.game, e.code);
    return json({ code: e.code, game: e.game });
  }

  // Together › Rematch: pop up an invite to a table you just opened on the screens of the people you played;
  // "Not now" sends a short note back to the one who asked
  if (path === "ping") {
    const p = (await req.json().catch(() => ({}))) as { kind?: string; code?: string; to?: unknown; many?: boolean };
    const to = Array.isArray(p.to) ? [...new Set(p.to.filter((x): x is string => typeof x === "string" && /^[A-Za-z0-9-]{8,64}$/.test(x)))].slice(0, 7) : [];
    const code = String(p.code ?? "");
    if (!to.length || !validCode(code) || (p.kind !== "rematch" && p.kind !== "declined" && p.kind !== "challenge")) return json({ error: "bad_ping" }, 400);
    const r = await tableStub(code).fetch("https://table/info");
    const info = (await r.json().catch(() => ({}))) as { ok?: boolean; game?: string };
    if ((p.kind === "rematch" || p.kind === "challenge") && (!info.ok || !info.game)) return json({ error: "gone" }, 404);
    // a challenge goes only to friends who take challenges (Settings › Notifications and privacy), never across a block
    let targets = to.filter((id) => id !== user.id);
    if (p.kind === "challenge") {
      const ok = await Promise.all(targets.map((id) => canChallenge(db, user.id, id)));
      targets = targets.filter((_, i) => ok[i]);
      if (!targets.length) return json({ ok: true, live: 0 });
    }
    const from = { id: user.id, name: user.name, hat: user.hat };
    const d =
      p.kind === "declined" ? { t: "declined", code, from, at: Date.now() } : { t: p.kind, code, game: info.game, many: !!p.many, from, at: Date.now() };
    const out = await Promise.all(
      targets
        .map((id) =>
          env.LOBBY!.get(env.LOBBY!.idFromName(`inbox:${id}`))
            .fetch("https://lobby/push", { method: "POST", body: JSON.stringify({ d, from: user.id, key: `${p.kind}:${code}`, ttl: p.kind === "rematch" ? 10 * 60_000 : 2 * 60_000 }) })
            .then((x) => x.json() as Promise<{ live?: boolean }>)
            .catch(() => ({ live: false }))
            .then(async (x) => {
              // a friend with no GameLake tab open hears about a challenge as a notification
              if (p.kind === "challenge" && !x.live) await notify(db, id, "challenge", user.name, info.game!, code);
              return x;
            }),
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

  // A new table opens near the player who creates it (Durable Objects take a location hint only on their first get(),
  // so only `create` passes it; every later lookup by code is the plain tableStub). No hint for unknown places.
  const hint = tableHint((req as unknown as { cf?: CfPlace }).cf);
  const newTableStub = (code: string) => {
    const id = env.TABLE!.idFromName(code);
    return hint ? env.TABLE!.get(id, { locationHint: hint }) : env.TABLE!.get(id);
  };
  const create = async (size?: number, invite?: { options: unknown }, room?: string, quickOptions?: unknown) => {
    // a code still in use by an open table is never handed out again: draw another (1 in ~9,000 at 100k open tables).
    // A brand-new table that doesn't answer within INIT_MS is given up on and another code (another table) is tried:
    // on 19 Nov 2026 some new tables stalled for 15 s+ and players sat on "waiting" forever. A late one just closes unused.
    for (let tries = 0, slow = 0; tries < 5 && slow < INIT_TRIES; tries++) {
      const code = newCode();
      const r = await withTimeout(
        newTableStub(code).fetch("https://table/init", {
          method: "POST",
          body: JSON.stringify({ code, game, locale, size, ...(invite ? { invite: true, options: invite.options } : quickOptions ? { options: quickOptions } : {}), ...(room ? { room } : {}) }),
        }),
        INIT_MS,
      );
      if (r === "timeout") {
        slow++;
        continue;
      }
      // the table server didn't take it (e.g. a new game the server hasn't been updated for yet):
      // say "unavailable" now instead of handing out a code that is already closed
      if (!r.ok) return null;
      const out = (await r.json().catch(() => ({}))) as { existed?: boolean };
      if (!out.existed) return code;
    }
    return null;
  };
  const shards = shardsOf(env);
  // a quick match with options (Dots and Boxes' grid) waits in its own queue per options and seats, so people meet only
  // those who picked the same
  const quickOpts = path === "match" && b.options !== undefined ? checkOptions(game, b.options) : null;
  const variant = quickOpts ? [Number(b.size) || 0, ...Object.keys(quickOpts).sort().map((k) => `${k}=${quickOpts[k]}`)].join(",") : "";
  if (variant && !/^[0-9a-z=,]{1,40}$/.test(variant)) return json({ error: "bad_options" }, 400);
  const lobbyAt = (k: number) => env.LOBBY!.get(env.LOBBY!.idFromName(lobbyName(game, locale, k, variant)));

  if (path === "new") {
    if (b.options !== undefined && !checkOptions(game, b.options)) return json({ error: "bad_options" }, 400);
    const code = await create(Number(b.size) || undefined, { options: b.options });
    return code ? json({ code }) : json({ error: "tables_offline" }, 503);
  }
  if (path === "match") {
    if (metaOf(game).friendsOnly) return json({ error: "friends_only" }, 400);
    // With several queues per game (LOBBY_SHARDS), start at a random one and look round all of them for someone
    // waiting, so nobody is missed; only then wait in the first one. Ask first without making a table, so most
    // matches don't create one that's thrown away.
    const start = Math.floor(Math.random() * shards);
    for (let k = 0; k < shards; k++) {
      const first = await lobbyAt((start + k) % shards).fetch("https://lobby/match", { method: "POST", body: JSON.stringify({ uid: user.id }) });
      if (first.ok) return json(await first.json());
    }
    // a quick table for more than two (Ludo's Play: four seats), within the game's own seat range
    const seats = metaOf(game).seats;
    const size = Number(b.size) || 0;
    const fresh = await create(size >= seats.min && size <= seats.max ? size : undefined, undefined, undefined, quickOpts ?? undefined);
    if (!fresh) return json({ error: "tables_offline" }, 503);
    const r = await lobbyAt(start).fetch("https://lobby/match", {
      method: "POST",
      body: JSON.stringify({ uid: user.id, fresh, wait: Number(b.wait) || undefined }),
    });
    const out = (await r.json()) as { code?: string; host?: boolean };
    // waiting at a new table: a filler (tables/src/persona.ts) sits down 5–9 s in if nobody else has, unless the
    // player asked for real people only (the longer wait)
    if (r.ok && out.host && out.code === fresh && !b.wait && fillable(game))
      await tableStub(fresh)
        .fetch("https://table/fill", { method: "POST", body: JSON.stringify({ ms: 2000 + Math.random() * 2000, queue: lobbyName(game, locale, start, variant) }) })
        .catch(() => null);
    return json(out, r.status);
  }
  if (path === "room") {
    if (!metaOf(game).dropIn) return json({ error: "not_drop_in" }, 400);
    // one room list per game and placement region, so people are put with others near them
    const dir = `rooms:${game}:${hint ?? "any"}`;
    const list = env.LOBBY.get(env.LOBBY.idFromName(dir));
    const found = (await list.fetch("https://lobby/room-find", { method: "POST", body: "{}" }).then((r) => r.json()).catch(() => ({}))) as { code?: string | null };
    if (found.code && validCode(found.code)) return json({ code: found.code });
    const code = await create(undefined, undefined, dir);
    return code ? json({ code, fresh: true }) : json({ error: "tables_offline" }, 503);
  }
  if (path === "cancel") {
    // the queue only drops the wait if it holds this code, so asking every queue is safe
    await Promise.all(Array.from({ length: shards }, (_, k) => lobbyAt(k).fetch("https://lobby/cancel", { method: "POST", body: JSON.stringify({ code: b.code }) })));
    return json({ ok: true });
  }
  return json({ error: "not_found" }, 404);
};
