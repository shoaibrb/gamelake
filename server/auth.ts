/**
 * One-tap sign-in with Google and Discord, emails on accounts, and "Forgot password?" that a player does from their own mail
 * (Shoaib, 2 Dec 2026: players said signing up was hard and they couldn't reset a password themselves).
 * Set-up notes in the project doc gamelake-oauth-signin.
 *
 * The way in:
 *  1. POST auth/start {provider, back, link?} → we keep a state row (oauth_states, hash only, single use, 15 min) with the
 *     PKCE verifier and who asked (a guest, an account linking a second way in, or nobody) → the provider's sign-in page.
 *  2. The provider sends the person to GET /api/auth/<provider>/back with a code. We swap it for the person's id, name and
 *     email (Google's userinfo, Discord's /users/@me) over TLS from the provider itself, then find the account:
 *       a) one already linked to that provider id; b) one whose CONFIRMED email is the provider's VERIFIED email (both sides
 *       checked, so nobody can take an account by typing someone's address); c) else a new account: the guest who asked
 *       becomes it (their progress stays) or a new row. A guest signing in to an existing account is folded into it, like
 *       a password sign-in.
 *  3. We go back to the page with a one-time handoff code after the # (`#gl-auth=…`, 2 minutes, hash only); the page POSTs it
 *     to auth/finish and gets a session like a password sign-in. Session tokens never sit in an address.
 * New accounts get a username made from the provider's name (users.uname_auto = 1) that the player may change once on the
 * "Pick your player name" card (auth/username). Provider ids and the email are the only things kept; no provider tokens.
 * Emails: from Google/Discord only when the provider says verified (email_ok = 1); typed in Me › Sign-in methods only once the
 * player opens the link we mail them (email_checks). Only confirmed emails sign in, get reset links or match an account.
 */
import { nameAllowed } from "./names";
import { readTemplate } from "./mail";
import { isOwnerName } from "./staff";
import { renderMail } from "../src/lib/mailTemplate";
import { authMailWords } from "./authMail";
import type { Locale } from "../src/lib/i18n";

export const AUTH_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS user_logins (
    provider TEXT NOT NULL,
    subject TEXT NOT NULL,
    user_id TEXT NOT NULL,
    email TEXT,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (provider, subject)
  )`,
  `CREATE INDEX IF NOT EXISTS user_logins_user ON user_logins(user_id)`,
  // an email typed in Me › Sign-in methods, waiting for its link to be opened (only the token's hash is kept)
  `CREATE TABLE IF NOT EXISTS email_checks (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS email_checks_user ON email_checks(user_id)`,
];
export const AUTH_MIGRATIONS = [
  `ALTER TABLE users ADD COLUMN email TEXT`,
  `ALTER TABLE users ADD COLUMN email_ok INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE users ADD COLUMN uname_auto INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE oauth_states ADD COLUMN extra TEXT`,
  // one confirmed email = one account (an address waiting for its link doesn't count)
  `CREATE UNIQUE INDEX IF NOT EXISTS users_email ON users(email COLLATE NOCASE) WHERE email_ok = 1`,
];

export type Provider = "google" | "discord";
export const isProvider = (p: unknown): p is Provider => p === "google" || p === "discord";
export type AuthEnv = {
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  DISCORD_CLIENT_ID?: string;
  DISCORD_CLIENT_SECRET?: string;
  /** owner usernames (server/staff.ts): never handed out to a new account */
  ADMIN_USERNAMES?: string;
};
export const providerReady = (env: AuthEnv, p: Provider) =>
  p === "google" ? !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) : !!(env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET);

const now = () => Math.floor(Date.now() / 1000);
const STATE_S = 15 * 60;
const HAND_S = 120;
export const RESET_MIN = 30;
const CHECK_S = 24 * 3600;

function b64url(bytes: ArrayBuffer | Uint8Array) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export const randomCode = (n = 32) => b64url(crypto.getRandomValues(new Uint8Array(n)));
export const hashCode = async (text: string) => b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));

/** Only a path on our own site may be gone back to (never another site). */
export function cleanBack(raw: unknown): string {
  return typeof raw === "string" && /^\/[A-Za-z0-9/_\-.%?=&]{0,200}$/.test(raw) && !raw.startsWith("//") ? raw : "/me/";
}
export function cleanEmailAddr(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const e = raw.trim().toLowerCase();
  return e.length <= 254 && /^[^\s@<>()",;:\\[\]]{1,64}@[a-z0-9.-]{1,253}\.[a-z]{2,24}$/.test(e) ? e : null;
}

const redirectUri = (origin: string, p: Provider) => `${origin}/api/auth/${p}/back`;

/* ---------------- 1. off to the provider ---------------- */

export async function startAuth(db: D1Database, env: AuthEnv, origin: string, p: Provider, mode: "in" | "link", uid: string, back: string): Promise<string> {
  const state = randomCode();
  const verifier = randomCode(48);
  const challenge = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  await db.batch([
    db.prepare("DELETE FROM oauth_states WHERE created_at < ?").bind(now() - STATE_S),
    db
      .prepare("INSERT INTO oauth_states (state_hash, kind, user_id, back, created_at, extra) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(await hashCode(state), `${p}:${mode}`, uid, cleanBack(back), now(), verifier),
  ]);
  const q = new URLSearchParams({
    response_type: "code",
    redirect_uri: redirectUri(origin, p),
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });
  if (p === "google") {
    q.set("client_id", env.GOOGLE_CLIENT_ID ?? "");
    q.set("scope", "openid email profile");
    // one tap when the person has a single Google account in the browser, the account picker when they have several
    q.set("prompt", "select_account");
    return `https://accounts.google.com/o/oauth2/v2/auth?${q}`;
  }
  q.set("client_id", env.DISCORD_CLIENT_ID ?? "");
  q.set("scope", "identify email");
  // people who already allowed GameLake go straight back without the "Authorize" screen
  q.set("prompt", "none");
  return `https://discord.com/oauth2/authorize?${q}`;
}

/* ---------------- 2. back from the provider ---------------- */

type Who = { subject: string; email: string | null; verified: boolean; name: string };

async function whoFromCode(env: AuthEnv, origin: string, p: Provider, code: string, verifier: string): Promise<Who | null> {
  const form = (o: Record<string, string>) => ({ method: "POST", headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" }, body: new URLSearchParams(o) });
  const base = { grant_type: "authorization_code", code, redirect_uri: redirectUri(origin, p), code_verifier: verifier };
  try {
    if (p === "google") {
      const t = await fetch("https://oauth2.googleapis.com/token", form({ ...base, client_id: env.GOOGLE_CLIENT_ID ?? "", client_secret: env.GOOGLE_CLIENT_SECRET ?? "" }));
      const tj = (await t.json().catch(() => null)) as { access_token?: unknown } | null;
      if (!t.ok || typeof tj?.access_token !== "string") return null;
      const u = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { authorization: `Bearer ${tj.access_token}` } });
      const uj = (await u.json().catch(() => null)) as { sub?: unknown; email?: unknown; email_verified?: unknown; name?: unknown; given_name?: unknown } | null;
      if (!u.ok || typeof uj?.sub !== "string") return null;
      return {
        subject: uj.sub,
        email: typeof uj.email === "string" ? uj.email : null,
        verified: uj.email_verified === true,
        name: typeof uj.given_name === "string" && uj.given_name ? uj.given_name : typeof uj.name === "string" ? uj.name : "",
      };
    }
    const t = await fetch("https://discord.com/api/oauth2/token", form({ ...base, client_id: env.DISCORD_CLIENT_ID ?? "", client_secret: env.DISCORD_CLIENT_SECRET ?? "" }));
    const tj = (await t.json().catch(() => null)) as { access_token?: unknown } | null;
    if (!t.ok || typeof tj?.access_token !== "string") return null;
    const u = await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${tj.access_token}` } });
    const uj = (await u.json().catch(() => null)) as { id?: unknown; username?: unknown; global_name?: unknown; email?: unknown; verified?: unknown } | null;
    if (!u.ok || typeof uj?.id !== "string") return null;
    return {
      subject: uj.id,
      email: typeof uj.email === "string" ? uj.email : null,
      verified: uj.verified === true,
      name: typeof uj.global_name === "string" && uj.global_name ? uj.global_name : typeof uj.username === "string" ? uj.username : "",
    };
  } catch {
    return null;
  }
}

/** A display name others may see (same rules as functions/api cleanName), or null. */
function displayName(raw: string): string | null {
  const name = raw.normalize("NFC").replace(/\s+/g, " ").trim().slice(0, 20).trim();
  if (name.length < 2 || !/^[\p{L}\p{N} _.\-']+$/u.test(name)) return null;
  return nameAllowed(name) ? name : null;
}
/** Latin letters, digits and _ from a name (accents dropped), 3–16 long, or "player". */
function usernameBase(raw: string): string {
  const s = raw
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9_]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "")
    .slice(0, 16);
  return s.length >= 3 && nameAllowed(s) ? s : "player";
}
/** A free username from the base: the base itself, else with numbers on the end (one query for a batch of tries). */
export async function freeUsername(db: D1Database, raw: string, owners?: string): Promise<string> {
  const base = usernameBase(raw);
  for (let round = 0; round < 4; round++) {
    const tries = round === 0 && base !== "player" ? [base] : [];
    while (tries.length < 8) tries.push(`${base}${Math.floor(10 ** (1 + round) + Math.random() * 9 * 10 ** (1 + round))}`.slice(0, 20));
    const taken = await db
      .prepare(`SELECT username FROM users WHERE username IN (${tries.map(() => "?").join(",")})`)
      .bind(...tries)
      .all<{ username: string }>();
    const used = new Set((taken.results ?? []).map((r) => r.username.toLowerCase()));
    const free = tries.find((t) => !used.has(t.toLowerCase()) && !isOwnerName(owners, t));
    if (free) return free;
  }
  return `player${Date.now().toString(36)}`.slice(0, 20);
}

/** Fold a guest into an account (a password sign-in does the same): their games move, the guest row goes. */
export function foldGuest(db: D1Database, guestId: string, into: string) {
  return [
    db.prepare("UPDATE scores SET user_id = ? WHERE user_id = ?").bind(into, guestId),
    db.prepare("UPDATE visits SET uid = ? WHERE uid = ?").bind(into, guestId),
    db.prepare("DELETE FROM xp_weeks WHERE user_id = ?").bind(guestId),
    db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(guestId),
    db.prepare("DELETE FROM users WHERE id = ?").bind(guestId),
  ];
}

type Row = { id: string; username: string | null; banned: number; email: string | null; email_ok: number };

/** Where to send the person after the provider: their page with `#gl-auth=<handoff>` or `#gl-auth-err=<why>`. */
export async function finishAuth(db: D1Database, env: AuthEnv, url: URL, p: Provider, country: string | null): Promise<string> {
  const state = url.searchParams.get("state") ?? "";
  const code = url.searchParams.get("code") ?? "";
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(state)) return "/me/#gl-auth-err=expired";
  const sh = await hashCode(state);
  const st = await db
    .prepare("SELECT kind, user_id, back, created_at, extra FROM oauth_states WHERE state_hash = ?")
    .bind(sh)
    .first<{ kind: string; user_id: string; back: string; created_at: number; extra: string | null }>();
  // single use, whatever happens next
  await db.prepare("DELETE FROM oauth_states WHERE state_hash = ?").bind(sh).run();
  if (!st || st.created_at < now() - STATE_S || !st.kind.startsWith(`${p}:`) || !st.extra) return "/me/#gl-auth-err=expired";
  const back = cleanBack(st.back);
  const err = (why: string) => `${back}#gl-auth-err=${why}`;
  // the person pressed Cancel / Deny on the provider's page (Discord's "prompt=none" says so when it needs to ask first)
  const pe = url.searchParams.get("error");
  if (pe === "consent_required" || pe === "interaction_required") return await startAuthNoPrompt(db, env, url.origin, p, st, back);
  if (pe || !code || !/^[A-Za-z0-9_\-./%~]{4,512}$/.test(code)) return err("cancel");
  const who = await whoFromCode(env, url.origin, p, code, st.extra);
  if (!who) return err("failed");
  const email = who.verified ? cleanEmailAddr(who.email) : null;
  const mode = st.kind.endsWith(":link") ? "link" : "in";

  const linked = await db
    .prepare("SELECT u.id, u.username, u.banned, u.email, u.email_ok FROM user_logins l JOIN users u ON u.id = l.user_id WHERE l.provider = ? AND l.subject = ?")
    .bind(p, who.subject)
    .first<Row>();
  const asker = st.user_id
    ? await db.prepare("SELECT id, username, banned, email, email_ok FROM users WHERE id = ?").bind(st.user_id).first<Row>()
    : null;

  // Me › Sign-in methods: add this provider to the account that asked
  if (mode === "link") {
    if (!asker?.username || asker.banned) return err("failed");
    if (linked && linked.id !== asker.id) return err("taken");
    const sets: D1PreparedStatement[] = [
      db.prepare("INSERT OR IGNORE INTO user_logins (provider, subject, user_id, email, created_at) VALUES (?, ?, ?, ?, ?)").bind(p, who.subject, asker.id, email, now()),
    ];
    // their first confirmed email, unless another account already has it
    if (email && !asker.email_ok) {
      const other = await db.prepare("SELECT 1 FROM users WHERE email = ? COLLATE NOCASE AND email_ok = 1 AND id != ?").bind(email, asker.id).first();
      if (!other) sets.push(db.prepare("UPDATE users SET email = ?, email_ok = 1 WHERE id = ?").bind(email, asker.id));
    }
    await db.batch(sets);
    return `${back}#gl-auth-linked=${p}`;
  }

  let account: Row | null = linked;
  let fresh = false;
  if (!account && email) {
    account = await db.prepare("SELECT id, username, banned, email, email_ok FROM users WHERE email = ? COLLATE NOCASE AND email_ok = 1").bind(email).first<Row>();
    if (account) await db.prepare("INSERT OR IGNORE INTO user_logins (provider, subject, user_id, email, created_at) VALUES (?, ?, ?, ?, ?)").bind(p, who.subject, account.id, email, now()).run();
  }
  if (account?.banned) return err("banned");
  const guest = asker && !asker.username && !asker.banned ? asker : null;

  if (account) {
    // a guest on this device signing in to their account: the same person, so their games move over
    if (guest && guest.id !== account.id) await db.batch(foldGuest(db, guest.id, account.id));
  } else {
    // a new player: the guest who asked becomes the account (their progress stays), else a new row
    fresh = true;
    const username = await freeUsername(db, who.name || (email ? email.split("@")[0] : "") || "player", env.ADMIN_USERNAMES);
    const name = displayName(who.name) ?? username;
    const id = guest?.id ?? crypto.randomUUID();
    const stmts = [
      guest
        ? db.prepare("UPDATE users SET username = ?, name = ?, email = ?, email_ok = ?, uname_auto = 1 WHERE id = ? AND username IS NULL").bind(username, name, email, email ? 1 : 0, id)
        : db
            .prepare("INSERT INTO users (id, name, username, email, email_ok, uname_auto, created_at, seen_at, country) VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?)")
            .bind(id, name, username, email, email ? 1 : 0, now(), now(), country),
      db.prepare("INSERT INTO user_logins (provider, subject, user_id, email, created_at) VALUES (?, ?, ?, ?, ?)").bind(p, who.subject, id, email, now()),
    ];
    try {
      await db.batch(stmts);
    } catch {
      return err("failed");
    }
    account = { id, username, banned: 0, email, email_ok: email ? 1 : 0 };
  }

  const hand = randomCode();
  await db
    .prepare("INSERT INTO oauth_states (state_hash, kind, user_id, back, created_at) VALUES (?, 'hand', ?, ?, ?)")
    .bind(await hashCode(hand), account.id, fresh ? "fresh" : "", now())
    .run();
  return `${back}#gl-auth=${hand}`;
}

/** Discord answered "needs to ask first" to our quiet try: go again with its Authorize screen. */
async function startAuthNoPrompt(db: D1Database, env: AuthEnv, origin: string, p: Provider, st: { kind: string; user_id: string }, back: string) {
  const u = await startAuth(db, env, origin, p, st.kind.endsWith(":link") ? "link" : "in", st.user_id, back);
  return p === "discord" ? u.replace("prompt=none", "prompt=consent") : u;
}

/** 3. The page hands the code in: the account it stands for (and whether it was just made), once, within two minutes. */
export async function takeHandoff(db: D1Database, code: unknown): Promise<{ uid: string; fresh: boolean } | null> {
  if (typeof code !== "string" || !/^[A-Za-z0-9_-]{30,80}$/.test(code)) return null;
  const h = await hashCode(code);
  const row = await db
    .prepare("SELECT user_id, back, created_at FROM oauth_states WHERE state_hash = ? AND kind = 'hand'")
    .bind(h)
    .first<{ user_id: string; back: string; created_at: number }>();
  if (!row) return null;
  const gone = await db.prepare("DELETE FROM oauth_states WHERE state_hash = ?").bind(h).run();
  if (!gone.meta.changes || row.created_at < now() - HAND_S) return null;
  return { uid: row.user_id, fresh: row.back === "fresh" };
}

/* ---------------- the person's own ways in (Me › Sign-in methods) ---------------- */

export type Methods = {
  username: string;
  password: boolean;
  email: string | null;
  emailOk: boolean;
  google: { email: string | null } | null;
  discord: { email: string | null } | null;
  nameAuto: boolean;
};

export async function methodsOf(db: D1Database, uid: string): Promise<Methods | null> {
  const [u, logins] = await Promise.all([
    db.prepare("SELECT username, pass_hash, email, email_ok, uname_auto FROM users WHERE id = ?").bind(uid).first<{ username: string | null; pass_hash: string | null; email: string | null; email_ok: number; uname_auto: number }>(),
    db.prepare("SELECT provider, email FROM user_logins WHERE user_id = ?").bind(uid).all<{ provider: string; email: string | null }>(),
  ]);
  if (!u?.username) return null;
  const of = (p: Provider) => {
    const r = (logins.results ?? []).find((l) => l.provider === p);
    return r ? { email: r.email } : null;
  };
  return { username: u.username, password: !!u.pass_hash, email: u.email, emailOk: !!u.email_ok, google: of("google"), discord: of("discord"), nameAuto: !!u.uname_auto };
}

/** How many ways in an account has: a password counts only with a username (always there for accounts). */
export const waysIn = (m: Methods) => (m.password ? 1 : 0) + (m.google ? 1 : 0) + (m.discord ? 1 : 0);

/* ---------------- mail: reset links and email checks ---------------- */

type Mailer = { fetch(input: string, init?: RequestInit): Promise<Response> };

async function sendMail(db: D1Database, mailer: Mailer | null, to: string, subject: string, body: string, why: string): Promise<boolean> {
  if (!mailer) return false;
  const tpl = await readTemplate(db).catch(() => null);
  if (!tpl) return false;
  const { html, text } = renderMail({ body, branded: true, sig: false, tpl, why });
  const res = await mailer
    .fetch("https://lobby/mail", { method: "POST", body: JSON.stringify({ to: [to], cc: [], bcc: [], subject, html, text, headers: {}, attachments: [] }) })
    .catch(() => null);
  const r = (res ? await res.json().catch(() => null) : null) as { messageId?: string } | null;
  return !!r?.messageId;
}

/** "Forgot password?": a one-time link (pass_resets, RESET_MIN minutes) to the account with this confirmed email. Says
 *  nothing about whether the address has an account: the answer is the same either way. */
export async function sendReset(db: D1Database, mailer: Mailer | null, origin: string, email: string, locale: Locale): Promise<void> {
  const u = await db
    .prepare("SELECT id, username, name FROM users WHERE email = ? COLLATE NOCASE AND email_ok = 1 AND banned = 0")
    .bind(email)
    .first<{ id: string; username: string | null; name: string }>();
  if (!u?.username) return;
  const tok = randomCode();
  await db.batch([
    // a new link replaces the old ones
    db.prepare("DELETE FROM pass_resets WHERE user_id = ? AND created_by = 'email'").bind(u.id),
    db
      .prepare("INSERT INTO pass_resets (token_hash, user_id, created_by, created_at, expires_at) VALUES (?, ?, 'email', ?, ?)")
      .bind(await hashCode(tok), u.id, now(), now() + RESET_MIN * 60),
  ]);
  const w = authMailWords(locale);
  const link = `${origin}/reset-password/#t=${tok}`;
  await sendMail(db, mailer, email, w.resetSubject, w.resetBody(u.name, u.username, link, RESET_MIN), w.resetWhy);
}

/** An email typed in Me › Sign-in methods: kept as not yet confirmed and a link mailed to it (24 hours). */
export async function sendCheck(db: D1Database, mailer: Mailer | null, origin: string, uid: string, email: string, locale: Locale): Promise<"sent" | "taken" | "failed"> {
  const other = await db.prepare("SELECT 1 FROM users WHERE email = ? COLLATE NOCASE AND email_ok = 1 AND id != ?").bind(email, uid).first();
  if (other) return "taken";
  const u = await db.prepare("SELECT name, username FROM users WHERE id = ?").bind(uid).first<{ name: string; username: string | null }>();
  if (!u?.username) return "failed";
  const tok = randomCode();
  await db.batch([
    db.prepare("DELETE FROM email_checks WHERE user_id = ? OR created_at < ?").bind(uid, now() - CHECK_S),
    db.prepare("INSERT INTO email_checks (token_hash, user_id, email, created_at) VALUES (?, ?, ?, ?)").bind(await hashCode(tok), uid, email, now()),
  ]);
  const w = authMailWords(locale);
  const ok = await sendMail(db, mailer, email, w.checkSubject, w.checkBody(u.name, `${origin}/api/auth/email/confirm?t=${tok}&l=${locale}`), w.checkWhy);
  return ok ? "sent" : "failed";
}

/** The link in that mail: the address becomes the account's confirmed email. Answers where to send the person. */
export async function confirmEmail(db: D1Database, token: string | null, locale: string): Promise<string> {
  const home = locale && locale !== "en" && /^[a-z]{2}$/.test(locale) ? `/${locale}/me/` : "/me/";
  if (!token || !/^[A-Za-z0-9_-]{30,80}$/.test(token)) return `${home}#gl-email=bad`;
  const h = await hashCode(token);
  const row = await db.prepare("SELECT user_id, email, created_at FROM email_checks WHERE token_hash = ?").bind(h).first<{ user_id: string; email: string; created_at: number }>();
  await db.prepare("DELETE FROM email_checks WHERE token_hash = ?").bind(h).run();
  if (!row || row.created_at < now() - CHECK_S) return `${home}#gl-email=bad`;
  try {
    await db.prepare("UPDATE users SET email = ?, email_ok = 1 WHERE id = ?").bind(row.email, row.user_id).run();
  } catch {
    // another account confirmed the same address meanwhile (the unique index)
    return `${home}#gl-email=taken`;
  }
  return `${home}#gl-email=ok`;
}

/** Everything about an account's ways in, removed with the account. */
export function deleteAuthRows(db: D1Database, uid: string) {
  return [
    db.prepare("DELETE FROM user_logins WHERE user_id = ?").bind(uid),
    db.prepare("DELETE FROM email_checks WHERE user_id = ?").bind(uid),
  ];
}
