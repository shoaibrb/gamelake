/**
 * The supporter program's server side (Shoaib, 23 Nov 2026: pay what you want on Patreon, every supporter gets the same perks,
 * all of it hidden until Admin › Supporters switches it on). Settings: src/lib/supportSettings.ts (D1 `settings` key `support`).
 *
 * How Patreon connects:
 *  1. Once, the owner connects GameLake's creator page (Admin › Supporters › Connect creator page): Patreon's sign-in with the
 *     scopes `identity campaigns w:campaigns.webhook`; we keep the campaign id and create a webhook for member changes, keeping
 *     only its secret (the creator's tokens are used for those two calls and thrown away). Settings key `patreon`.
 *  2. A player types an amount on /support → POST support/start → Patreon's "become a patron" page with that amount
 *     (`min_cents`) → back to /api/patreon/back with a code. "I already support" (mode "link") uses Patreon's plain sign-in.
 *     Scope `identity` only: Patreon then shares the person's membership of OUR campaign and nothing else about them.
 *  3. We read that membership (status + amount) and keep one row per GameLake account in `supporters`. Perks follow
 *     `users.sup` (badge = "~s" on the flair code in `users.hat`, ad-free and the Me card from `me`).
 *  4. Patreon's webhook (POST /api/patreon/hook, HMAC-MD5 signed) updates the row when someone changes, stops or misses a payment.
 * The client id and secret are Pages env vars (PATREON_CLIENT_ID, PATREON_CLIENT_SECRET), never in the repo or D1.
 * Nothing about a supporter goes anywhere else: the wall shows GameLake names only (never amounts), and only for people
 * who haven't hidden theirs (Me › Settings).
 */
import { MIN_CENTS, cleanSupport, type SupportSettings } from "../src/lib/supportSettings";

export const SUPPORT_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS supporters (
    user_id TEXT PRIMARY KEY,
    patreon_id TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL,
    cents INTEGER NOT NULL DEFAULT 0,
    since INTEGER,
    wall INTEGER NOT NULL DEFAULT 1,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS supporters_wall ON supporters(status, wall, since)`,
  // one row per sign-in on its way to Patreon and back: single use, 15 minutes (only the hash is kept)
  `CREATE TABLE IF NOT EXISTS oauth_states (
    state_hash TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    user_id TEXT NOT NULL,
    back TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
];
/** users.sup = 1 while the account is an active supporter (perks and the badge read it). */
export const SUPPORT_MIGRATIONS = [`ALTER TABLE users ADD COLUMN sup INTEGER NOT NULL DEFAULT 0`];

export type PatreonLink = { campaign: string; name: string; secret: string; webhook: string; at: number };
type Env = { PATREON_CLIENT_ID?: string; PATREON_CLIENT_SECRET?: string };

const now = () => Math.floor(Date.now() / 1000);
const STATE_S = 15 * 60;
const API = "https://www.patreon.com/api/oauth2";

/* ---------------- settings ---------------- */

async function readSetting(db: D1Database, key: string): Promise<unknown> {
  const row = await db
    .prepare("SELECT value FROM settings WHERE key = ?")
    .bind(key)
    .first<{ value: string }>()
    .catch(() => null);
  try {
    return row ? JSON.parse(row.value) : null;
  } catch {
    return null;
  }
}
async function writeSetting(db: D1Database, key: string, value: unknown) {
  await db
    .prepare(
      "INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
    )
    .bind(key, JSON.stringify(value), now())
    .run();
}
export const readSupport = async (db: D1Database): Promise<SupportSettings> => cleanSupport(await readSetting(db, "support"));
export const writeSupport = (db: D1Database, s: SupportSettings) => writeSetting(db, "support", s);

export async function readPatreon(db: D1Database): Promise<PatreonLink | null> {
  const v = (await readSetting(db, "patreon")) as Partial<PatreonLink> | null;
  return v && typeof v.campaign === "string" && typeof v.secret === "string" ? (v as PatreonLink) : null;
}

/* ---------------- who is a supporter ---------------- */

/** Active = paying (Patreon's "active_patron") at least the minimum. */
export const isActive = (status: string, cents: number) => status === "active_patron" && cents >= MIN_CENTS;

/** The flair code others see ("frame~title~avatar"), with "~s" on the end while the account supports GameLake. */
export const withSup = (hat: string, on: boolean) => hat.replace(/~s$/, "") + (on ? "~s" : "");

/** Writes a supporter row and keeps users.sup and the badge on users.hat in step with it. */
async function saveSupporter(db: D1Database, uid: string, patreonId: string, status: string, cents: number) {
  const on = isActive(status, cents);
  const u = await db.prepare("SELECT hat FROM users WHERE id = ?").bind(uid).first<{ hat: string }>();
  if (!u) return;
  await db.batch([
    // a Patreon account belongs to one GameLake account: linking it again moves it
    db.prepare("DELETE FROM supporters WHERE patreon_id = ? AND user_id != ?").bind(patreonId, uid),
    db
      .prepare(
        `INSERT INTO supporters (user_id, patreon_id, status, cents, since, updated_at) VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET patreon_id = excluded.patreon_id, status = excluded.status, cents = excluded.cents,
           since = CASE WHEN ? = 1 THEN COALESCE(supporters.since, excluded.since) ELSE supporters.since END, updated_at = excluded.updated_at`,
      )
      .bind(uid, patreonId, status, cents, on ? now() : null, now(), on ? 1 : 0),
    db.prepare("UPDATE users SET sup = ?, hat = ? WHERE id = ?").bind(on ? 1 : 0, withSup(u.hat, on), uid),
  ]);
}

/** A webhook about someone: find their GameLake account by Patreon id (people who never linked one are ignored). */
async function updateByPatreon(db: D1Database, patreonId: string, status: string, cents: number) {
  const row = await db.prepare("SELECT user_id FROM supporters WHERE patreon_id = ?").bind(patreonId).first<{ user_id: string }>();
  if (row) await saveSupporter(db, row.user_id, patreonId, status, cents);
}

/** For `me`: the person's own supporter state (null when they never linked Patreon). */
export async function supportOf(db: D1Database, uid: string): Promise<{ active: boolean; cents: number; wall: boolean } | null> {
  const r = await db
    .prepare("SELECT status, cents, wall FROM supporters WHERE user_id = ?")
    .bind(uid)
    .first<{ status: string; cents: number; wall: number }>()
    .catch(() => null);
  return r ? { active: isActive(r.status, r.cents), cents: r.cents, wall: !!r.wall } : null;
}

/** The wall: GameLake names of active supporters who didn't hide theirs, oldest supporter first. No amounts, ever. */
export async function wall(db: D1Database): Promise<{ n: number; names: { name: string; hat: string }[] }> {
  const rows = await db
    .prepare(
      `SELECT u.name, u.hat FROM supporters s JOIN users u ON u.id = s.user_id
       WHERE s.status = 'active_patron' AND s.cents >= ? AND s.wall = 1 AND u.banned = 0 AND u.username IS NOT NULL
       ORDER BY s.since LIMIT 500`,
    )
    .bind(MIN_CENTS)
    .all<{ name: string; hat: string }>();
  const names = rows.results ?? [];
  return { n: names.length, names };
}

/** Admin numbers: active supporters, their monthly total and the average pledge (cents). */
export async function supportNumbers(db: D1Database) {
  const r = await db
    .prepare("SELECT COUNT(*) AS n, COALESCE(SUM(cents), 0) AS total FROM supporters WHERE status = 'active_patron' AND cents >= ?")
    .bind(MIN_CENTS)
    .first<{ n: number; total: number }>();
  const n = r?.n ?? 0;
  const total = r?.total ?? 0;
  return { n, total, avg: n ? Math.round(total / n) : 0 };
}

/* ---------------- Patreon sign-in ---------------- */

async function sha256(text: string) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  let s = "";
  for (const b of d) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function token() {
  let s = "";
  for (const b of crypto.getRandomValues(new Uint8Array(32))) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export const patreonReady = (env: Env) => !!(env.PATREON_CLIENT_ID && env.PATREON_CLIENT_SECRET);
const redirectUri = (origin: string) => `${origin}/api/patreon/back`;

/** Only our own pages may be gone back to after Patreon (a path, never another site). */
export function cleanBack(raw: unknown): string {
  return typeof raw === "string" && /^\/[A-Za-z0-9/_\-.]{0,120}$/.test(raw) && !raw.startsWith("//") ? raw : "/me/";
}

/** The address of Patreon's page for this sign-in: "join" pays `cents` a month, "link" signs in an existing patron,
 *  "creator" connects GameLake's creator page (owners only, checked by the caller). */
export async function startSignIn(db: D1Database, env: Env, origin: string, kind: "join" | "link" | "creator", uid: string, back: string, cents = 0) {
  const state = token();
  await db.batch([
    db.prepare("DELETE FROM oauth_states WHERE created_at < ?").bind(now() - STATE_S),
    db
      .prepare("INSERT INTO oauth_states (state_hash, kind, user_id, back, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(await sha256(state), kind, uid, cleanBack(back), now()),
  ]);
  const q = new URLSearchParams({ response_type: "code", client_id: env.PATREON_CLIENT_ID ?? "", redirect_uri: redirectUri(origin), state });
  if (kind === "creator") {
    q.set("scope", "identity campaigns w:campaigns.webhook");
    return `https://www.patreon.com/oauth2/authorize?${q}`;
  }
  q.set("scope", "identity");
  if (kind === "join") {
    q.set("min_cents", String(cents));
    return `https://www.patreon.com/oauth2/become-patron?${q}`;
  }
  return `https://www.patreon.com/oauth2/authorize?${q}`;
}

async function exchange(env: Env, origin: string, code: string): Promise<string | null> {
  const res = await fetch(`${API}/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      grant_type: "authorization_code",
      client_id: env.PATREON_CLIENT_ID ?? "",
      client_secret: env.PATREON_CLIENT_SECRET ?? "",
      redirect_uri: redirectUri(origin),
    }),
  });
  if (!res.ok) return null;
  const j = (await res.json().catch(() => null)) as { access_token?: unknown } | null;
  return typeof j?.access_token === "string" ? j.access_token : null;
}

type JsonApi = {
  data?: { id?: string; attributes?: Record<string, unknown>; relationships?: Record<string, { data?: { id?: string } | null }> };
  included?: { type?: string; id?: string; attributes?: Record<string, unknown>; relationships?: Record<string, { data?: { id?: string } | null }> }[];
};

const centsIn = (a: Record<string, unknown> | undefined) => Math.max(Number(a?.currently_entitled_amount_cents) || 0, Number(a?.will_pay_amount_cents) || 0);

/** Patreon sends the person back here: finish whatever the state row says, then go back to the page they came from. */
export async function finishSignIn(db: D1Database, env: Env, url: URL): Promise<string> {
  const code = url.searchParams.get("code") ?? "";
  const state = url.searchParams.get("state") ?? "";
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(state)) return "/me/?patreon=fail";
  const hash = await sha256(state);
  const st = await db
    .prepare("SELECT kind, user_id, back, created_at FROM oauth_states WHERE state_hash = ?")
    .bind(hash)
    .first<{ kind: string; user_id: string; back: string; created_at: number }>();
  // single use, whatever happens next
  await db.prepare("DELETE FROM oauth_states WHERE state_hash = ?").bind(hash).run();
  if (!st || st.created_at < now() - STATE_S) return "/me/?patreon=fail";
  const back = cleanBack(st.back);
  const out = (r: string) => `${back}${back.includes("?") ? "&" : "?"}patreon=${r}`;
  if (!code || !/^[A-Za-z0-9_-]{4,200}$/.test(code)) return out("cancel");
  const access = await exchange(env, url.origin, code);
  if (!access) return out("fail");
  const get = async (path: string) => {
    const r = await fetch(`${API}/v2/${path}`, { headers: { authorization: `Bearer ${access}` } });
    return r.ok ? ((await r.json().catch(() => null)) as JsonApi | null) : null;
  };

  if (st.kind === "creator") {
    const [me, camps] = await Promise.all([get("identity?fields%5Buser%5D=full_name"), get("campaigns?fields%5Bcampaign%5D=vanity")]);
    const camp = (camps as unknown as { data?: { id?: string }[] } | null)?.data?.[0];
    if (!camp?.id) return out("nocampaign");
    const hook = await fetch(`${API}/v2/webhooks`, {
      method: "POST",
      headers: { authorization: `Bearer ${access}`, "content-type": "application/vnd.api+json" },
      body: JSON.stringify({
        data: {
          type: "webhook",
          attributes: {
            triggers: ["members:create", "members:update", "members:delete", "members:pledge:create", "members:pledge:update", "members:pledge:delete"],
            uri: `${url.origin}/api/patreon/hook`,
          },
          relationships: { campaign: { data: { type: "campaign", id: camp.id } } },
        },
      }),
    });
    const hj = hook.ok ? ((await hook.json().catch(() => null)) as JsonApi | null) : null;
    const secret = hj?.data?.attributes?.secret;
    if (typeof secret !== "string" || !hj?.data?.id) return out("nohook");
    const name = String(me?.data?.attributes?.full_name ?? "").slice(0, 80);
    await writeSetting(db, "patreon", { campaign: camp.id, name, secret, webhook: hj.data.id, at: now() } satisfies PatreonLink);
    return out("connected");
  }

  // a player: their membership of our campaign (scope identity shares only that one)
  const link = await readPatreon(db);
  const me = await get("identity?include=memberships.campaign&fields%5Bmember%5D=patron_status,currently_entitled_amount_cents,will_pay_amount_cents");
  const pid = me?.data?.id;
  if (!pid || !link) return out("fail");
  const mine = (me?.included ?? []).find((x) => x.type === "member" && x.relationships?.campaign?.data?.id === link.campaign);
  const status = typeof mine?.attributes?.patron_status === "string" ? (mine.attributes.patron_status as string) : "none";
  const cents = centsIn(mine?.attributes);
  await saveSupporter(db, st.user_id, pid, status, cents);
  return out(isActive(status, cents) ? "ok" : "none");
}

/* ---------------- the webhook ---------------- */

/** Patreon signs each webhook with HMAC-MD5 (hex) of the body. Web Crypto has no MD5 HMAC, so it's done here. */
export function md5(bytes: Uint8Array): Uint8Array {
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0;
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const n = (((bytes.length + 8) >> 6) + 1) * 64;
  const m = new Uint8Array(n);
  m.set(bytes);
  m[bytes.length] = 0x80;
  const bits = bytes.length * 8;
  const dv = new DataView(m.buffer);
  dv.setUint32(n - 8, bits >>> 0, true);
  dv.setUint32(n - 4, Math.floor(bits / 2 ** 32), true);
  let a0 = 0x67452301,
    b0 = 0xefcdab89,
    c0 = 0x98badcfe,
    d0 = 0x10325476;
  for (let off = 0; off < n; off += 64) {
    let a = a0,
      b = b0,
      c = c0,
      d = d0;
    for (let i = 0; i < 64; i++) {
      let f: number, g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      const t = d;
      d = c;
      c = b;
      const x = (a + f + K[i] + dv.getUint32(off + g * 4, true)) >>> 0;
      const s = S[(i >> 4) * 4 + (i % 4)];
      b = (b + ((x << s) | (x >>> (32 - s)))) >>> 0;
      a = t;
    }
    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }
  const out = new Uint8Array(16);
  const ov = new DataView(out.buffer);
  [a0, b0, c0, d0].forEach((v, i) => ov.setUint32(i * 4, v, true));
  return out;
}
export function hmacMd5Hex(key: string, body: Uint8Array): string {
  let k = new TextEncoder().encode(key);
  if (k.length > 64) k = md5(k);
  const pad = (x: number) => {
    const p = new Uint8Array(64);
    p.set(k);
    for (let i = 0; i < 64; i++) p[i] ^= x;
    return p;
  };
  const cat = (a: Uint8Array, b: Uint8Array) => {
    const c = new Uint8Array(a.length + b.length);
    c.set(a);
    c.set(b, a.length);
    return c;
  };
  const inner = md5(cat(pad(0x36), body));
  return [...md5(cat(pad(0x5c), inner))].map((x) => x.toString(16).padStart(2, "0")).join("");
}

/** POST /api/patreon/hook. Anything unsigned, or signed with another secret, is refused. */
export async function webhook(db: D1Database, req: Request): Promise<Response> {
  const link = await readPatreon(db);
  const raw = new Uint8Array(await req.arrayBuffer());
  if (!link || raw.length > 64_000) return new Response("no", { status: 404 });
  const sig = (req.headers.get("x-patreon-signature") ?? "").toLowerCase();
  const want = hmacMd5Hex(link.secret, raw);
  let diff = sig.length ^ want.length;
  for (let i = 0; i < Math.min(sig.length, want.length); i++) diff |= sig.charCodeAt(i) ^ want.charCodeAt(i);
  if (diff) return new Response("bad signature", { status: 401 });
  let j: JsonApi | null = null;
  try {
    j = JSON.parse(new TextDecoder().decode(raw)) as JsonApi;
  } catch {
    return new Response("bad body", { status: 400 });
  }
  const event = req.headers.get("x-patreon-event") ?? "";
  const pid = j?.data?.relationships?.user?.data?.id;
  const camp = j?.data?.relationships?.campaign?.data?.id;
  if (pid && (!camp || camp === link.campaign)) {
    const gone = event === "members:delete" || event === "members:pledge:delete";
    const status = gone ? "former_patron" : typeof j?.data?.attributes?.patron_status === "string" ? (j.data.attributes.patron_status as string) : "none";
    await updateByPatreon(db, String(pid), status, gone ? 0 : centsIn(j?.data?.attributes));
  }
  return new Response("ok");
}

/** The person hides or shows their name on the wall. */
export async function setWall(db: D1Database, uid: string, show: boolean) {
  await db
    .prepare("UPDATE supporters SET wall = ?, updated_at = ? WHERE user_id = ?")
    .bind(show ? 1 : 0, now(), uid)
    .run();
}

/** Unlinks Patreon from the account (Me › Settings): perks and the badge go at once. */
export async function unlink(db: D1Database, uid: string) {
  const u = await db.prepare("SELECT hat FROM users WHERE id = ?").bind(uid).first<{ hat: string }>();
  await db.batch([
    db.prepare("DELETE FROM supporters WHERE user_id = ?").bind(uid),
    db.prepare("UPDATE users SET sup = 0, hat = ? WHERE id = ?").bind(withSup(u?.hat ?? "none", false), uid),
  ]);
}

/** Account deletion: the supporter row goes with the account. */
export const deleteSupportRows = (db: D1Database, uid: string) => [
  db.prepare("DELETE FROM supporters WHERE user_id = ?").bind(uid),
  db.prepare("DELETE FROM oauth_states WHERE user_id = ?").bind(uid),
];
