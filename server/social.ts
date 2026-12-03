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
  /** Head to head: a's wins and losses against b in one game, from online rounds with exactly two accounts (kept 1 year). */
  `CREATE TABLE IF NOT EXISTS h2h (
    a TEXT NOT NULL,
    b TEXT NOT NULL,
    game TEXT NOT NULL,
    w INTEGER NOT NULL DEFAULT 0,
    l INTEGER NOT NULL DEFAULT 0,
    at INTEGER NOT NULL,
    PRIMARY KEY (a, b, game)
  )`,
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
  // the Me inbox (3 Dec 2026): who and which game, so the page words the note in its own language
  `ALTER TABLE push_notes ADD COLUMN who TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE push_notes ADD COLUMN game TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE push_subs ADD COLUMN streak_day TEXT`,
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
  db.prepare("DELETE FROM h2h WHERE a = ? OR b = ?").bind(id, id),
  db.prepare("DELETE FROM push_notes WHERE uid = ?").bind(id),
  db.prepare("UPDATE push_subs SET uid = NULL WHERE uid = ?").bind(id),
];

/** The tables cron: old notes and old "played with" rows go. */
export async function cleanSocial(db: D1Database) {
  await db.batch([
    db.prepare("DELETE FROM push_notes WHERE at < ?").bind(now() - INBOX_DAYS * 86_400),
    db.prepare("DELETE FROM played_with WHERE at < ?").bind(now() - 90 * 86_400),
    db.prepare("DELETE FROM h2h WHERE at < ?").bind(now() - 365 * 86_400),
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

/** Notes stay in the Me inbox for 30 days (the approved Notifications board). */
export const INBOX_DAYS = 30;
/** Bits of push_subs.off, the kinds a browser turned off (Me › Settings › Notifications): 1 daily puzzles, 2 challenges
 * and rematches, 8 streak about to end, 16 rewards unlocked. */
export const KIND_BIT = { daily: 1, challenge: 2, streak: 8, reward: 16 } as const;
export type NoteKind = "challenge" | "taken" | "posted" | "streak" | "reward" | "nudge" | "league" | "prize";
const NOTE: Record<Locale, Record<NoteKind, [string, string]>> = {
  en: { challenge: ["{name} challenges you", "{game}: tap to play"], taken: ["{name} took your challenge", "{game}: tap to play now"], posted: ["{name} posted a challenge", "{game}: tap to take it"], streak: ["Your {name}-day streak ends tonight", "One daily keeps it going"], reward: ["New reward: {game}", "It's yours. Wear it on Me"] , nudge: ["{name} nudged you", "Your week on GameLake: play a round and climb"], league: ["You moved up to {game}!", "A new group is waiting. Good luck this week"], prize: ["You won {game}", "Your prize XP is waiting on GameLake"] },
  es: { challenge: ["{name} te reta", "{game}: toca para jugar"], taken: ["{name} aceptó tu reto", "{game}: toca para jugar ya"], posted: ["{name} publicó un reto", "{game}: toca para aceptarlo"], streak: ["Tu racha de {name} días termina esta noche", "Un diario la mantiene"], reward: ["Nueva recompensa: {game}", "Ya es tuya. Póntela en Perfil"] , nudge: ["{name} te dio un toque", "Tu semana en GameLake: juega una partida y sube"], league: ["¡Subiste a {game}!", "Te espera un grupo nuevo. Suerte esta semana"], prize: ["Ganaste {game}", "Tu premio de XP te espera en GameLake"] },
  pt: { challenge: ["{name} te desafiou", "{game}: toque para jogar"], taken: ["{name} aceitou seu desafio", "{game}: toque para jogar agora"], posted: ["{name} postou um desafio", "{game}: toque para aceitar"], streak: ["Sua sequência de {name} dias acaba hoje à noite", "Um diário mantém ela viva"], reward: ["Nova recompensa: {game}", "É sua. Use no Perfil"] , nudge: ["{name} te cutucou", "Sua semana no GameLake: jogue uma partida e suba"], league: ["Você subiu para {game}!", "Um grupo novo te espera. Boa sorte nesta semana"], prize: ["Você ganhou {game}", "Seu prêmio de XP te espera no GameLake"] },
  tr: { challenge: ["{name} sana meydan okuyor", "{game}: oynamak için dokun"], taken: ["{name} meydan okumanı kabul etti", "{game}: hemen oynamak için dokun"], posted: ["{name} bir meydan okuma paylaştı", "{game}: kabul etmek için dokun"], streak: ["{name} günlük serin bu gece bitiyor", "Bir günlük oyun seriyi sürdürür"], reward: ["Yeni ödül: {game}", "Artık senin. Profil'de kullan"] , nudge: ["{name} seni dürttü", "GameLake'teki haftan: bir el oyna ve yüksel"], league: ["{game} ligine yükseldin!", "Yeni bir grup seni bekliyor. Bu hafta bol şans"], prize: ["Kazandın: {game}", "XP ödülün GameLake'te seni bekliyor"] },
  fr: { challenge: ["{name} vous défie", "{game} : touchez pour jouer"], taken: ["{name} a relevé votre défi", "{game} : touchez pour jouer"], posted: ["{name} a lancé un défi", "{game} : touchez pour le relever"], streak: ["Votre série de {name} jours s'arrête ce soir", "Un défi du jour suffit à la garder"], reward: ["Nouvelle récompense : {game}", "Elle est à vous. Portez-la sur Profil"] , nudge: ["{name} vous fait signe", "Votre semaine sur GameLake : jouez une partie et grimpez"], league: ["Vous montez en {game} !", "Un nouveau groupe vous attend. Bonne chance cette semaine"], prize: ["Vous gagnez {game}", "Votre prix en XP vous attend sur GameLake"] },
  de: { challenge: ["{name} fordert dich heraus", "{game}: tippen zum Spielen"], taken: ["{name} hat deine Herausforderung angenommen", "{game}: tippen und jetzt spielen"], posted: ["{name} hat eine Herausforderung gestellt", "{game}: tippen zum Annehmen"], streak: ["Deine {name}-Tage-Serie endet heute Nacht", "Ein Tagesrätsel hält sie am Leben"], reward: ["Neue Belohnung: {game}", "Sie gehört dir. Leg sie im Profil an"] , nudge: ["{name} hat dich angestupst", "Deine Woche auf GameLake: spiel eine Runde und steig auf"], league: ["Aufgestiegen in {game}!", "Eine neue Gruppe wartet. Viel Glück diese Woche"], prize: ["Gewonnen: {game}", "Deine XP-Prämie wartet auf GameLake"] },
  pl: { challenge: ["{name} rzuca ci wyzwanie", "{game}: dotknij, aby zagrać"], taken: ["{name} przyjmuje twoje wyzwanie", "{game}: dotknij, aby zagrać teraz"], posted: ["{name} rzuca wyzwanie", "{game}: dotknij, aby je przyjąć"], streak: ["Twoja seria {name} dni kończy się dziś w nocy", "Jedna dzienna ją utrzyma"], reward: ["Nowa nagroda: {game}", "Jest twoja. Załóż ją w Profilu"] , nudge: ["{name} cię szturcha", "Twój tydzień na GameLake: zagraj rundę i awansuj"], league: ["Awans do ligi {game}!", "Czeka nowa grupa. Powodzenia w tym tygodniu"], prize: ["Wygrywasz: {game}", "Twoja nagroda XP czeka na GameLake"] },
  it: { challenge: ["{name} ti sfida", "{game}: tocca per giocare"], taken: ["{name} ha accettato la tua sfida", "{game}: tocca per giocare ora"], posted: ["{name} ha lanciato una sfida", "{game}: tocca per accettarla"], streak: ["La tua serie di {name} giorni finisce stanotte", "Un giornaliero la tiene viva"], reward: ["Nuova ricompensa: {game}", "È tua. Indossala nel Profilo"] , nudge: ["{name} ti ha dato una spinta", "La tua settimana su GameLake: gioca una partita e sali"], league: ["Sei salito in {game}!", "Ti aspetta un nuovo gruppo. In bocca al lupo"], prize: ["Hai vinto {game}", "Il tuo premio XP ti aspetta su GameLake"] },
  nl: { challenge: ["{name} daagt je uit", "{game}: tik om te spelen"], taken: ["{name} neemt je uitdaging aan", "{game}: tik om nu te spelen"], posted: ["{name} zette een uitdaging klaar", "{game}: tik om mee te doen"], streak: ["Je reeks van {name} dagen eindigt vannacht", "Eén dagelijkse puzzel houdt hem vast"], reward: ["Nieuwe beloning: {game}", "Hij is van jou. Draag hem op Ik"] , nudge: ["{name} geeft je een duwtje", "Jouw week op GameLake: speel een ronde en klim"], league: ["Je bent gepromoveerd naar {game}!", "Er wacht een nieuwe groep. Succes deze week"], prize: ["Je won {game}", "Je XP-prijs wacht op GameLake"] },
  sv: { challenge: ["{name} utmanar dig", "{game}: tryck för att spela"], taken: ["{name} antog din utmaning", "{game}: tryck för att spela nu"], posted: ["{name} lade upp en utmaning", "{game}: tryck för att anta den"], streak: ["Din svit på {name} dagar tar slut i natt", "Ett dagligt pussel håller den vid liv"], reward: ["Ny belöning: {game}", "Den är din. Bär den på Jag"] , nudge: ["{name} puttade på dig", "Din vecka på GameLake: spela en runda och klättra"], league: ["Du gick upp till {game}!", "En ny grupp väntar. Lycka till i veckan"], prize: ["Du vann {game}", "Ditt XP-pris väntar på GameLake"] },
  ja: { challenge: ["{name}さんから挑戦状", "{game}：タップして遊ぶ"], taken: ["{name}さんが挑戦を受けました", "{game}：タップして今すぐ遊ぶ"], posted: ["{name}さんが挑戦を募集中", "{game}：タップして受ける"], streak: ["{name}日連続が今夜で途切れます", "デイリーを1つ遊べば続きます"], reward: ["新しいごほうび: {game}", "あなたのものです。マイページで使えます"] , nudge: ["{name}さんがつついています", "今週のGameLake：1回遊んで順位を上げよう"], league: ["{game}リーグに昇格しました！", "新しいグループが待っています。今週もがんばって"], prize: ["{game}を獲得しました", "XPのごほうびがGameLakeで待っています"] },
  ko: { challenge: ["{name}님이 도전을 보냈어요", "{game}: 눌러서 플레이"], taken: ["{name}님이 도전을 받았어요", "{game}: 눌러서 지금 플레이"], posted: ["{name}님이 도전을 올렸어요", "{game}: 눌러서 받기"], streak: ["{name}일 연속 기록이 오늘 밤 끝나요", "데일리 하나면 이어져요"], reward: ["새 보상: {game}", "이제 내 거예요. 나 페이지에서 착용하세요"] , nudge: ["{name}님이 콕 찔렀어요", "이번 주 GameLake: 한 판 하고 순위를 올려 보세요"], league: ["{game} 리그로 승급했어요!", "새 그룹이 기다려요. 이번 주도 화이팅"], prize: ["{game} 획득", "XP 보상이 GameLake에서 기다려요"] },
};
const LOCS = new Set(Object.keys(NOTE));

/** The local hour at `tz` (minutes east of UTC). */
const localHour = (tz: number, ms = Date.now()) => new Date(ms + tz * 60_000).getUTCHours();

/**
 * A note for `uid`: written in their language, then an empty push to each of their browsers that has notifications on.
 * Quiet 23:00–08:00 in the browser's own time (the note waits there; the next push or visit shows it). Never throws.
 */
export async function notify(db: D1Database, uid: string, kind: NoteKind, from: string, game: string, code: string, label: string | ((l: Locale) => string) = "") {
  try {
    const bit = kind === "streak" ? KIND_BIT.streak : kind === "reward" || kind === "league" || kind === "prize" ? KIND_BIT.reward : KIND_BIT.challenge;
    const subs = (await db.prepare("SELECT endpoint, locale, tz, off FROM push_subs WHERE uid = ? LIMIT 6").bind(uid).all<{ endpoint: string; locale: string; tz: number; off: number }>()).results ?? [];
    const loc = (LOCS.has(subs[0]?.locale) ? subs[0].locale : "en") as Locale;
    const [t, b] = NOTE[loc][kind];
    const lab = typeof label === "function" ? label(loc) : label;
    const fill = (x: string) => x.replace("{name}", from.slice(0, 24)).replace("{game}", kind === "reward" || kind === "league" || kind === "prize" ? lab.slice(0, 40) : gameName(game, loc));
    // the note always goes to the Me inbox; the push only to browsers that keep this kind on
    await db
      .prepare("INSERT INTO push_notes (uid, kind, title, body, url, at, who, game) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(uid, kind, fill(t), fill(b), code.startsWith("/") ? code : `/t/${code}`, now(), from.slice(0, 40), game.slice(0, 40))
      .run();
    const to = subs.filter((x) => !(x.off & bit) && localHour(x.tz) >= 8 && localHour(x.tz) < 23);
    if (!to.length) return;
    const v = await vapidKeys(db);
    await Promise.all(to.map((x) => sendPush(x.endpoint, v).catch(() => "retry")));
  } catch {
    /* a missed notification never breaks the action that caused it */
  }
}

/**
 * Streak about to end (8 pm the player's time): accounts with a daily streak of 2+ that haven't played a daily today and
 * hold no shield to cover it, once a day per browser, only where that kind is on (bit 8). Read from the saved profile.
 */
export async function sendStreakNotes(db: D1Database, nowMs = Date.now()) {
  const rows =
    (
      await db
        .prepare(
          `SELECT s.endpoint, s.tz, s.streak_day, s.uid, json_extract(u.profile, '$.dailyLast') AS last, json_extract(u.profile, '$.dailyStreak') AS streak, json_extract(u.profile, '$.sh') AS sh
           FROM push_subs s JOIN users u ON u.id = s.uid WHERE s.uid IS NOT NULL AND (s.off & ${KIND_BIT.streak}) = 0 AND u.banned = 0 LIMIT 2000`,
        )
        .all<{ endpoint: string; tz: number; streak_day: string | null; uid: string; last: string | null; streak: number | null; sh: number | null }>()
    ).results ?? [];
  let sent = 0;
  const noted = new Set<string>();
  for (const r of rows) {
    const local = new Date(nowMs + r.tz * 60_000);
    if (local.getUTCHours() !== 20) continue;
    const day = local.toISOString().slice(0, 10);
    const yesterday = new Date(nowMs + r.tz * 60_000 - 86_400_000).toISOString().slice(0, 10);
    if (r.streak_day === day || r.last !== yesterday || (r.streak ?? 0) < 2 || (r.sh ?? 0) > 0) continue;
    await db.prepare("UPDATE push_subs SET streak_day = ? WHERE endpoint = ?").bind(day, r.endpoint).run();
    // one note per account (notify pushes to all of its browsers with the kind on)
    if (noted.has(r.uid)) continue;
    noted.add(r.uid);
    await notify(db, r.uid, "streak", String(r.streak), "", "/#daily");
    if (++sent >= 30) break;
  }
  return { sent };
}

/** Last week's top 3 by league points (Everyone board) get the crown frame: a note to each once, on the week's first run. */
export async function crownNotes(db: D1Database, week: string, lastWeek: string, label: (place: number) => string) {
  const done = await db.prepare("SELECT value FROM settings WHERE key = 'crown_noted'").first<{ value: string }>();
  if (done?.value === week) return { sent: 0 };
  await db.prepare("INSERT INTO settings (key, value, updated_at) VALUES ('crown_noted', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(week, now()).run();
  const top =
    (
      await db
        .prepare("SELECT w.user_id AS id FROM league_weeks w JOIN users u ON u.id = w.user_id WHERE w.week = ? AND u.username IS NOT NULL AND u.banned = 0 AND w.pts > 0 ORDER BY w.pts DESC, w.at ASC LIMIT 3")
        .bind(lastWeek)
        .all<{ id: string }>()
    ).results ?? [];
  for (const [i, r] of top.entries()) await notify(db, r.id, "reward", String(i + 1), "crown", "/me/#rewards", label(i + 1));
  return { sent: top.length };
}

/** The Me inbox: the account's notes of the last 30 days, newest first. */
export async function inboxNotes(db: D1Database, uid: string) {
  const r = await db
    .prepare("SELECT id, kind, who, game, url, at FROM push_notes WHERE uid = ? AND at > ? ORDER BY id DESC LIMIT 40")
    .bind(uid, now() - INBOX_DAYS * 86_400)
    .all<{ id: number; kind: string; who: string; game: string; url: string; at: number }>();
  return r.results ?? [];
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
  if (path === "social/inbox" && method === "GET") return json({ notes: await inboxNotes(db, user.id) });
  if (path === "social/count" && method === "GET") {
    const since = Math.max(0, Math.floor(Number(new URL(req.url).searchParams.get("since")) || 0));
    const row = await db.prepare("SELECT COUNT(*) AS n FROM friend_requests WHERE to_uid = ? AND at > ?").bind(user.id, since).first<{ n: number }>();
    return json({ n: Math.min(99, row?.n ?? 0) });
  }

  if (path === "social" && method === "GET") {
    const [fr, inc, out, bl, met, rec] = await Promise.all([
      db.prepare("SELECT b, at FROM friends WHERE a = ? ORDER BY at DESC LIMIT 500").bind(user.id).all<{ b: string; at: number }>(),
      db.prepare("SELECT by_uid AS id, at FROM friend_requests WHERE to_uid = ? ORDER BY at DESC LIMIT 50").bind(user.id).all<{ id: string; at: number }>(),
      db.prepare("SELECT to_uid AS id FROM friend_requests WHERE by_uid = ? LIMIT 200").bind(user.id).all<{ id: string }>(),
      db.prepare("SELECT uid AS id FROM blocks WHERE by_uid = ? LIMIT 500").bind(user.id).all<{ id: string }>(),
      // people you sat at a table with lately (newest first): the ones who aren't friends yet are offered on the page
      db.prepare("SELECT b, game, at FROM played_with WHERE a = ? ORDER BY at DESC LIMIT 40").bind(user.id).all<{ b: string; game: string; at: number }>(),
      db.prepare("SELECT b, game, w, l FROM h2h WHERE a = ? ORDER BY at DESC LIMIT 300").bind(user.id).all<{ b: string; game: string; w: number; l: number }>(),
    ]);
    const known = new Set([...(fr.results ?? []).map((x) => x.b), ...(bl.results ?? []).map((x) => x.id)]);
    const metRows = (met.results ?? []).filter((x) => !known.has(x.b)).slice(0, 8);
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
    const all = await cards(db, [...(fr.results ?? []).map((x) => x.b), ...incIds, ...(bl.results ?? []).map((x) => x.id), ...metRows.map((x) => x.b)]);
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
      met: metRows.map((x) => {
        const c = pick(x.b);
        return c && { ...c, game: x.game, at: x.at };
      }).filter(Boolean),
      /** friend id → game → [your wins, your losses] */
      h2h: (rec.results ?? []).reduce<Record<string, Record<string, [number, number]>>>((o, r) => (((o[r.b] ??= {})[r.game] = [r.w, r.l]), o), {}),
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
