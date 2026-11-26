/**
 * Friends, the chat age check, privacy choices, blocks and notification notes (26 Nov 2026, Shoaib approved the canvas
 * "Friends" mockups, 26 Nov 2026).
 *
 * - Age: the first time someone opens Chat or Friends they confirm their birth year. Only a flag is kept (users.age:
 *   0 not asked, 1 = 13 or older, 2 = under 13, 3 = the team asked them to answer again), never the year. Once set it can't
 *   be changed by the player; the team can set under 13 or ask again from Admin › Players (server/account.ts).
 * - Friends: requests need both people 13+, no block either way, and the other person's choice (users.prv.r:
 *   0 nobody, 1 people they've played with (default), 2 anyone). A request both ways = friends.
 * - played_with: written by the tables Worker when a round starts with two or more accounts at it (kept 90 days).
 * - Notes: a notification for a person (a friend challenged you, your challenge was taken, a friend posted one). The push
 *   itself is empty; the service worker asks /api/push/next for the text, so nothing personal passes a push service.
 */
import { gameName } from "../src/lib/gameNames";
import { sendPush, vapidKeys } from "./push";
import type { Locale } from "../src/lib/i18n";

export const SOCIAL_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS friends (
    a TEXT NOT NULL,
    b TEXT NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (a, b)
  )`,
  `CREATE TABLE IF NOT EXISTS friend_requests (
    by_uid TEXT NOT NULL,
    to_uid TEXT NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (by_uid, to_uid)
  )`,
  `CREATE INDEX IF NOT EXISTS friend_requests_to ON friend_requests(to_uid)`,
  `CREATE TABLE IF NOT EXISTS blocks (
    by_uid TEXT NOT NULL,
    uid TEXT NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (by_uid, uid)
  )`,
  `CREATE INDEX IF NOT EXISTS blocks_uid ON blocks(uid)`,
  `CREATE TABLE IF NOT EXISTS played_with (
    a TEXT NOT NULL,
    b TEXT NOT NULL,
    game TEXT NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (a, b)
  )`,
  `CREATE TABLE IF NOT EXISTS push_notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    uid TEXT NOT NULL,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    url TEXT NOT NULL,
    at INTEGER NOT NULL,
    seen INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS push_notes_uid ON push_notes(uid, at)`,
];

export const SOCIAL_MIGRATIONS = [
  `ALTER TABLE users ADD COLUMN age INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE users ADD COLUMN prv TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE push_subs ADD COLUMN uid TEXT`,
  `CREATE INDEX IF NOT EXISTS push_subs_uid ON push_subs(uid)`,
];

export type Privacy = { r: 0 | 1 | 2; c: 0 | 1; o: 0 | 1 };
export const DEFAULT_PRIVACY: Privacy = { r: 1, c: 0, o: 0 };

export function readPrivacy(raw: string | null | undefined): Privacy {
  try {
    const p = raw ? (JSON.parse(raw) as Partial<Privacy>) : {};
    return {
      r: p.r === 0 || p.r === 2 ? p.r : 1,
      c: p.c === 1 ? 1 : 0,
      o: p.o === 1 ? 1 : 0,
    };
  } catch {
    return { ...DEFAULT_PRIVACY };
  }
}

/** Birth year → the age flag. Only the year is asked, so a year that may be 12 or 13 counts as 13. */
export function ageFlag(year: number, nowYear = new Date().getUTCFullYear()): 1 | 2 | 0 {
  if (!Number.isInteger(year) || year < nowYear - 120 || year > nowYear) return 0;
  return nowYear - year >= 13 ? 1 : 2;
}

const now = () => Math.floor(Date.now() / 1000);
const ID = /^[A-Za-z0-9-]{8,64}$/;

type Me = { id: string; name: string; username: string | null; banned?: number };
type Card = { id: string; name: string; hat: string; level: number };

export const deleteSocialRows = (db: D1Database, id: string) => [
  db.prepare("DELETE FROM friends WHERE a = ? OR b = ?").bind(id, id),
  db.prepare("DELETE FROM friend_requests WHERE by_uid = ? OR to_uid = ?").bind(id, id),
  db.prepare("DELETE FROM blocks WHERE by_uid = ? OR uid = ?").bind(id, id),
  db.prepare("DELETE FROM played_with WHERE a = ? OR b = ?").bind(id, id),
  db.prepare("DELETE FROM push_notes WHERE uid = ?").bind(id),
  db.prepare("UPDATE push_subs SET uid = NULL WHERE uid = ?").bind(id),
];

/** The tables cron: old notes and old "played with" rows go. */
export async function cleanSocial(db: D1Database) {
  await db.batch([
    db.prepare("DELETE FROM push_notes WHERE at < ?").bind(now() - 86_400),
    db.prepare("DELETE FROM played_with WHERE at < ?").bind(now() - 90 * 86_400),
    db.prepare("DELETE FROM friend_requests WHERE at < ?").bind(now() - 60 * 86_400),
  ]);
}

export async function blockedEither(db: D1Database, a: string, b: string) {
  const r = await db.prepare("SELECT 1 AS x FROM blocks WHERE (by_uid = ? AND uid = ?) OR (by_uid = ? AND uid = ?) LIMIT 1").bind(a, b, b, a).first();
  return !!r;
}

export async function areFriends(db: D1Database, a: string, b: string) {
  return !!(await db.prepare("SELECT 1 AS x FROM friends WHERE a = ? AND b = ?").bind(a, b).first());
}

export async function friendIds(db: D1Database, uid: string): Promise<string[]> {
  const r = await db.prepare("SELECT b FROM friends WHERE a = ? LIMIT 500").bind(uid).all<{ b: string }>();
  return (r.results ?? []).map((x) => x.b);
}

/** Who may challenge `to` directly: friends only, unless they switched challenges off; never across a block. */
export async function canChallenge(db: D1Database, from: string, to: string) {
  const row = await db.prepare("SELECT age, prv FROM users WHERE id = ?").bind(to).first<{ age: number; prv: string }>();
  if (!row || row.age !== 1) return false;
  if (readPrivacy(row.prv).c === 1) return false;
  return (await areFriends(db, from, to)) && !(await blockedEither(db, from, to));
}

// ---- notes (notifications) -------------------------------------------------------------------------------------

export type NoteKind = "challenge" | "taken" | "posted";
const NOTE: Record<Locale, Record<NoteKind, [string, string]>> = {
  en: { challenge: ["{name} challenges you", "{game}: tap to play"], taken: ["{name} took your challenge", "{game}: tap to play now"], posted: ["{name} posted a challenge", "{game}: tap to take it"] },
  es: { challenge: ["{name} te reta", "{game}: toca para jugar"], taken: ["{name} aceptó tu reto", "{game}: toca para jugar ya"], posted: ["{name} publicó un reto", "{game}: toca para aceptarlo"] },
  pt: { challenge: ["{name} te desafiou", "{game}: toque para jogar"], taken: ["{name} aceitou seu desafio", "{game}: toque para jogar agora"], posted: ["{name} postou um desafio", "{game}: toque para aceitar"] },
  tr: { challenge: ["{name} sana meydan okuyor", "{game}: oynamak için dokun"], taken: ["{name} meydan okumanı kabul etti", "{game}: hemen oynamak için dokun"], posted: ["{name} bir meydan okuma paylaştı", "{game}: kabul etmek için dokun"] },
  fr: { challenge: ["{name} vous défie", "{game} : touchez pour jouer"], taken: ["{name} a relevé votre défi", "{game} : touchez pour jouer"], posted: ["{name} a lancé un défi", "{game} : touchez pour le relever"] },
  de: { challenge: ["{name} fordert dich heraus", "{game}: tippen zum Spielen"], taken: ["{name} hat deine Herausforderung angenommen", "{game}: tippen und jetzt spielen"], posted: ["{name} hat eine Herausforderung gestellt", "{game}: tippen zum Annehmen"] },
  pl: { challenge: ["{name} rzuca ci wyzwanie", "{game}: dotknij, aby zagrać"], taken: ["{name} przyjmuje twoje wyzwanie", "{game}: dotknij, aby zagrać teraz"], posted: ["{name} rzuca wyzwanie", "{game}: dotknij, aby je przyjąć"] },
  it: { challenge: ["{name} ti sfida", "{game}: tocca per giocare"], taken: ["{name} ha accettato la tua sfida", "{game}: tocca per giocare ora"], posted: ["{name} ha lanciato una sfida", "{game}: tocca per accettarla"] },
  nl: { challenge: ["{name} daagt je uit", "{game}: tik om te spelen"], taken: ["{name} neemt je uitdaging aan", "{game}: tik om nu te spelen"], posted: ["{name} zette een uitdaging klaar", "{game}: tik om mee te doen"] },
  sv: { challenge: ["{name} utmanar dig", "{game}: tryck för att spela"], taken: ["{name} antog din utmaning", "{game}: tryck för att spela nu"], posted: ["{name} lade upp en utmaning", "{game}: tryck för att anta den"] },
  ja: { challenge: ["{name}さんから挑戦状", "{game}：タップして遊ぶ"], taken: ["{name}さんが挑戦を受けました", "{game}：タップして今すぐ遊ぶ"], posted: ["{name}さんが挑戦を募集中", "{game}：タップして受ける"] },
  ko: { challenge: ["{name}님이 도전을 보냈어요", "{game}: 눌러서 플레이"], taken: ["{name}님이 도전을 받았어요", "{game}: 눌러서 지금 플레이"], posted: ["{name}님이 도전을 올렸어요", "{game}: 눌러서 받기"] },
};
const LOCS = new Set(Object.keys(NOTE));

/** The local hour at `tz` (minutes east of UTC). */
const localHour = (tz: number, ms = Date.now()) => new Date(ms + tz * 60_000).getUTCHours();

/**
 * A note for `uid`: written in their language, then an empty push to each of their browsers that has notifications on.
 * Quiet 23:00–08:00 in the browser's own time (the note waits there; the next push or visit shows it). Never throws.
 */
export async function notify(db: D1Database, uid: string, kind: NoteKind, from: string, game: string, code: string) {
  try {
    const subs = (await db.prepare("SELECT endpoint, locale, tz FROM push_subs WHERE uid = ? LIMIT 6").bind(uid).all<{ endpoint: string; locale: string; tz: number }>()).results ?? [];
    if (!subs.length) return;
    const loc = (LOCS.has(subs[0].locale) ? subs[0].locale : "en") as Locale;
    const [t, b] = NOTE[loc][kind];
    const fill = (s: string) => s.replace("{name}", from.slice(0, 24)).replace("{game}", gameName(game, loc));
    await db
      .prepare("INSERT INTO push_notes (uid, kind, title, body, url, at) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(uid, kind, fill(t), fill(b), `/t/${code}`, now())
      .run();
    const v = await vapidKeys(db);
    await Promise.all(
      subs
        .filter((s) => {
          const h = localHour(s.tz);
          return h >= 8 && h < 23;
        })
        .map((s) => sendPush(s.endpoint, v).catch(() => "retry")),
    );
  } catch {
    /* a missed notification never breaks the action that caused it */
  }
}

/** What the service worker shows for a push to `endpoint`: the newest unseen note of its account, or nothing (= daily). */
export async function nextNote(db: D1Database, endpoint: string) {
  const sub = await db.prepare("SELECT uid FROM push_subs WHERE endpoint = ?").bind(endpoint).first<{ uid: string | null }>();
  if (!sub?.uid) return null;
  const note = await db
    .prepare("SELECT id, kind, title, body, url FROM push_notes WHERE uid = ? AND seen = 0 AND at > ? ORDER BY id DESC LIMIT 1")
    .bind(sub.uid, now() - 3 * 3600)
    .first<{ id: number; kind: string; title: string; body: string; url: string }>();
  if (!note) return null;
  await db.prepare("UPDATE push_notes SET seen = 1 WHERE uid = ? AND id <= ?").bind(sub.uid, note.id).run();
  return { title: note.title, body: note.body, url: note.url, tag: `gl-${note.kind}` };
}

// ---- the API ---------------------------------------------------------------------------------------------------

type J = (x: unknown, status?: number) => Response;

async function cards(db: D1Database, ids: string[]): Promise<Card[]> {
  if (!ids.length) return [];
  const out: Card[] = [];
  // D1 takes at most 100 bound values a query
  for (let i = 0; i < ids.length; i += 90) {
    const part = ids.slice(i, i + 90);
    const r = await db
      .prepare(`SELECT id, name, hat, level, seen_at FROM users WHERE id IN (${part.map(() => "?").join(",")})`)
      .bind(...part)
      .all<Card & { seen_at: number }>();
    out.push(...(r.results ?? []));
  }
  return out;
}

/**
 * /api/social/* for a signed-in person. `user` is the account (guests are refused: friends and chat need an account).
 * `read` is the request's database session (a nearby copy is fine for reads), `db` the primary for writes.
 */
export async function socialRoutes(db: D1Database, path: string, method: string, req: Request, user: Me, json: J): Promise<Response> {
  const fail = (s: number, e: string) => json({ error: e }, s);
  if (!user.username) return fail(403, "needs_account");
  const b = method === "GET" ? {} : ((await req.json().catch(() => ({}))) as Record<string, unknown>);
  const me = await db.prepare("SELECT age, prv FROM users WHERE id = ?").bind(user.id).first<{ age: number; prv: string }>();
  // 3 = the team asked this account to answer again (server/account.ts): it counts as not answered
  const age = me?.age === 3 ? 0 : (me?.age ?? 0);

  // the age check: set once (a later answer never changes it)
  if (path === "social/age" && method === "POST") {
    const flag = b.flag === 1 || b.flag === 2 ? b.flag : ageFlag(Number(b.year));
    if (!flag) return fail(400, "bad_year");
    if (age === 0) await db.prepare("UPDATE users SET age = ? WHERE id = ? AND age IN (0, 3)").bind(flag, user.id).run();
    const row = await db.prepare("SELECT age FROM users WHERE id = ?").bind(user.id).first<{ age: number }>();
    return json({ age: row?.age === 3 ? 0 : (row?.age ?? flag) });
  }

  if (path === "social/privacy" && method === "PATCH") {
    const p = readPrivacy(JSON.stringify(b));
    await db.prepare("UPDATE users SET prv = ? WHERE id = ?").bind(JSON.stringify(p), user.id).run();
    return json({ prv: p });
  }

  // how many friend requests came in after `since` (seconds): the count on Friends and Me
  if (path === "social/count" && method === "GET") {
    const since = Math.max(0, Math.floor(Number(new URL(req.url).searchParams.get("since")) || 0));
    const row = await db.prepare("SELECT COUNT(*) AS n FROM friend_requests WHERE to_uid = ? AND at > ?").bind(user.id, since).first<{ n: number }>();
    return json({ n: Math.min(99, row?.n ?? 0) });
  }

  if (path === "social" && method === "GET") {
    const [fr, inc, out, bl] = await Promise.all([
      db.prepare("SELECT b, at FROM friends WHERE a = ? ORDER BY at DESC LIMIT 500").bind(user.id).all<{ b: string; at: number }>(),
      db.prepare("SELECT by_uid AS id, at FROM friend_requests WHERE to_uid = ? ORDER BY at DESC LIMIT 50").bind(user.id).all<{ id: string; at: number }>(),
      db.prepare("SELECT to_uid AS id FROM friend_requests WHERE by_uid = ? LIMIT 200").bind(user.id).all<{ id: string }>(),
      db.prepare("SELECT uid AS id FROM blocks WHERE by_uid = ? LIMIT 500").bind(user.id).all<{ id: string }>(),
    ]);
    const incIds = (inc.results ?? []).map((x) => x.id);
    const incAt = new Map((inc.results ?? []).map((x) => [x.id, x.at]));
    const played = incIds.length
      ? ((
          await db
            .prepare(`SELECT b, game FROM played_with WHERE a = ? AND b IN (${incIds.slice(0, 50).map(() => "?").join(",")})`)
            .bind(user.id, ...incIds.slice(0, 50))
            .all<{ b: string; game: string }>()
        ).results ?? [])
      : [];
    const all = await cards(db, [...(fr.results ?? []).map((x) => x.b), ...incIds, ...(bl.results ?? []).map((x) => x.id)]);
    const by = new Map(all.map((c) => [c.id, c]));
    const pick = (id: string) => {
      const c = by.get(id) as (Card & { seen_at?: number }) | undefined;
      return c ? { id: c.id, name: c.name, hat: c.hat, level: c.level, seen: c.seen_at ?? 0 } : null;
    };
    return json({
      age,
      prv: readPrivacy(me?.prv),
      friends: (fr.results ?? []).map((x) => pick(x.b)).filter(Boolean),
      incoming: incIds.map((id) => {
        const c = pick(id);
        return c && { ...c, at: incAt.get(id) ?? 0, game: played.find((p) => p.b === id)?.game ?? null };
      }).filter(Boolean),
      outgoing: (out.results ?? []).map((x) => x.id),
      blocked: (bl.results ?? []).map((x) => pick(x.id)).filter(Boolean),
    });
  }

  // a player card: who they are and what you can do with them
  const card = /^social\/player\/([A-Za-z0-9-]{8,64})$/.exec(path);
  if (card && method === "GET") {
    const id = card[1];
    const [c] = await cards(db, [id]);
    if (!c || id === user.id) return fail(404, "not_found");
    const [friend, sent, got, blocked, played, them] = await Promise.all([
      areFriends(db, user.id, id),
      db.prepare("SELECT 1 AS x FROM friend_requests WHERE by_uid = ? AND to_uid = ?").bind(user.id, id).first(),
      db.prepare("SELECT 1 AS x FROM friend_requests WHERE by_uid = ? AND to_uid = ?").bind(id, user.id).first(),
      db.prepare("SELECT 1 AS x FROM blocks WHERE by_uid = ? AND uid = ?").bind(user.id, id).first(),
      db.prepare("SELECT game, at FROM played_with WHERE a = ? AND b = ?").bind(user.id, id).first<{ game: string; at: number }>(),
      db.prepare("SELECT age, prv, username FROM users WHERE id = ?").bind(id).first<{ age: number; prv: string; username: string | null }>(),
    ]);
    const mode = readPrivacy(them?.prv).r;
    // whether a request could be sent at all (said as "can't" without saying why, so nobody learns another's age or choices)
    const can = age === 1 && them?.age === 1 && !!them.username && !friend && !blocked && (mode === 2 || (mode === 1 && !!played));
    return json({ player: { id: c.id, name: c.name, hat: c.hat, level: c.level }, friend, sent: !!sent, got: !!got, blocked: !!blocked, played: played ?? null, canAdd: can || !!got });
  }

  const other = typeof b.id === "string" && ID.test(b.id) && b.id !== user.id ? b.id : null;

  if (path === "social/block" && method === "POST" && other) {
    await db.batch([
      db.prepare("INSERT OR IGNORE INTO blocks (by_uid, uid, at) VALUES (?, ?, ?)").bind(user.id, other, now()),
      db.prepare("DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)").bind(user.id, other, other, user.id),
      db.prepare("DELETE FROM friend_requests WHERE (by_uid = ? AND to_uid = ?) OR (by_uid = ? AND to_uid = ?)").bind(user.id, other, other, user.id),
    ]);
    return json({ ok: true });
  }
  if (path === "social/unblock" && method === "POST" && other) {
    await db.prepare("DELETE FROM blocks WHERE by_uid = ? AND uid = ?").bind(user.id, other).run();
    return json({ ok: true });
  }
  if (path === "social/unfriend" && method === "POST" && other) {
    await db.prepare("DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)").bind(user.id, other, other, user.id).run();
    return json({ ok: true });
  }
  if (path === "social/decline" && method === "POST" && other) {
    await db.prepare("DELETE FROM friend_requests WHERE by_uid = ? AND to_uid = ?").bind(other, user.id).run();
    return json({ ok: true });
  }

  // a request (or accepting one: a request both ways makes friends)
  if ((path === "social/request" || path === "social/accept") && method === "POST") {
    if (age !== 1) return fail(403, "age");
    let target = other;
    if (!target && path === "social/request" && typeof b.name === "string") {
      const n = b.name.trim().slice(0, 40);
      const row = n ? await db.prepare("SELECT id FROM users WHERE username = ? COLLATE NOCASE").bind(n).first<{ id: string }>() : null;
      target = row && row.id !== user.id ? row.id : null;
    }
    // "sent" for every refusal from here on, so a request never tells anyone another person's age, choices or blocks
    if (!target) return json({ ok: true, sent: true });
    const [them, blocked, got, played] = await Promise.all([
      db.prepare("SELECT age, prv, username FROM users WHERE id = ?").bind(target).first<{ age: number; prv: string; username: string | null }>(),
      blockedEither(db, user.id, target),
      db.prepare("SELECT 1 AS x FROM friend_requests WHERE by_uid = ? AND to_uid = ?").bind(target, user.id).first(),
      db.prepare("SELECT 1 AS x FROM played_with WHERE a = ? AND b = ?").bind(user.id, target).first(),
    ]);
    if (!them || them.age !== 1 || !them.username || blocked) return json({ ok: true, sent: true });
    if (got) {
      await db.batch([
        db.prepare("INSERT OR IGNORE INTO friends (a, b, at) VALUES (?, ?, ?)").bind(user.id, target, now()),
        db.prepare("INSERT OR IGNORE INTO friends (a, b, at) VALUES (?, ?, ?)").bind(target, user.id, now()),
        db.prepare("DELETE FROM friend_requests WHERE (by_uid = ? AND to_uid = ?) OR (by_uid = ? AND to_uid = ?)").bind(user.id, target, target, user.id),
      ]);
      return json({ ok: true, friends: true });
    }
    if (path === "social/accept") return json({ ok: true, sent: true });
    const mode = readPrivacy(them.prv).r;
    if (mode === 0 || (mode === 1 && !played)) return json({ ok: true, sent: true });
    const n = await db.prepare("SELECT COUNT(*) AS n FROM friend_requests WHERE by_uid = ? AND at > ?").bind(user.id, now() - 86_400).first<{ n: number }>();
    if ((n?.n ?? 0) >= 40) return fail(429, "slow_down");
    await db.prepare("INSERT OR IGNORE INTO friend_requests (by_uid, to_uid, at) VALUES (?, ?, ?)").bind(user.id, target, now()).run();
    return json({ ok: true, sent: true });
  }
  return fail(404, "not_found");
}
