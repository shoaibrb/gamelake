/**
 * Admin › Players › one account (27 Nov 2026, Shoaib approved the canvas "Admin: account page"): everything about one player on
 * one page, so the team can spot a child who said they were 13+ before something goes wrong.
 *
 * - overview: who they are, numbers for a period, when they play (in their own hours: visits.tz), what they play, one timeline
 *   of everything they did, and the people they play with most.
 * - people: everyone they played or chatted with, with that person's own age answer and how they know each other.
 * - chat: their conversations by table, with the other people's lines, filtered (age mentions, stopped lines, reports …).
 * - review: the team's decision on the age signals: young (sets under 13), ask (they answer the age check again), clear
 *   (not a concern), flag / unflag (put on or take off the list in Admin › Players › Flagged). Kept in account_reviews.
 *
 * Signals are hints for a person to judge, never automatic: their own words ("I'm 11": server/ageMention.ts), a report with the
 * reason "Seems under 13", and most of their regular partners having said they are under 13.
 */
import { ageMention } from "./ageMention";
import { ensureChat } from "./chat";

export const ACCOUNT_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS account_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT NOT NULL, at INTEGER NOT NULL, by TEXT NOT NULL, kind TEXT NOT NULL, note TEXT NOT NULL DEFAULT ''
  )`,
  `CREATE INDEX IF NOT EXISTS account_reviews_uid ON account_reviews (uid, at)`,
  `CREATE INDEX IF NOT EXISTS account_reviews_kind ON account_reviews (kind, at)`,
];

const now = () => Math.floor(Date.now() / 1000);
const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
/** adult = the team sets the account to 13+ (fixes a wrong answer to the age check, which players can't change themselves). */
const REVIEW_KINDS = new Set(["young", "adult", "ask", "clear", "flag", "unflag"]);
/** A "contact" line the filter stopped (asking for or giving a way to reach someone off GameLake). */
const CONTACT_FLAGS = new Set(["contact", "personal", "number", "link"]);
const ACT_SHOWN = new Set(["invite", "join", "jfail", "friend", "gaveup", "rematch", "quick", "open", "share"]);

type Visit = { sid: string; started_at: number; last_at: number; active_s: number; os: string; device: string; locale: string; tz: number | null };
type Round = { sid: string; game: string; mode: string; result: string; active_s: number; at: number };
type Act = { sid: string; at: number; kind: string; game: string; code: string; info: string };
type Line = { id: number; at: number; tbl: string; game: string; uid: string; name: string; text: string; flag: string; shown: number };
type Person = {
  id: string; name: string; username: string | null; age: number; banned: number; muted: boolean;
  friend: number | null; tables: number; games: string[]; last: number; how: string; lines: number; reported: "them" | "me" | "";
};

/** IN (…) over many values: D1 takes at most 100 bound values a query. */
async function inChunks<T>(db: D1Database, ids: string[], size: number, sql: (marks: string) => string, extra: (string | number)[] = []): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; i < ids.length; i += size) {
    const part = ids.slice(i, i + size);
    const rs = await db.prepare(sql(part.map(() => "?").join(","))).bind(...part, ...extra).all<T>();
    out.push(...(rs.results ?? []));
  }
  return out;
}

async function usersOf(db: D1Database, ids: string[]) {
  const rows = await inChunks<{ id: string; name: string; username: string | null; age: number; banned: number }>(
    db,
    [...new Set(ids)],
    90,
    (m) => `SELECT id, name, username, age, banned FROM users WHERE id IN (${m})`,
  );
  return new Map(rows.map((r) => [r.id, r]));
}

async function visitsOf(db: D1Database, uid: string, since: number) {
  const visits =
    (
      await db
        .prepare("SELECT sid, started_at, last_at, active_s, os, device, locale, tz FROM visits WHERE uid = ? AND staff = 0 AND started_at >= ? ORDER BY started_at DESC LIMIT 600")
        .bind(uid, since)
        .all<Visit>()
    ).results ?? [];
  const sids = visits.map((v) => v.sid);
  const [rounds, acts] = await Promise.all([
    inChunks<Round>(db, sids, 90, (m) => `SELECT sid, game, mode, result, active_s, at FROM rounds WHERE sid IN (${m}) AND started = 1 LIMIT 3000`),
    inChunks<Act>(db, sids, 90, (m) => `SELECT sid, at, kind, game, code, info FROM visit_acts WHERE sid IN (${m}) LIMIT 2000`),
  ]);
  return { visits, rounds, acts: acts.filter((a) => ACT_SHOWN.has(a.kind)) };
}

/** Everyone this account played or chatted with (all the data kept: played_with 90 days, table acts 13 months, chat). */
async function peopleOf(db: D1Database, uid: string): Promise<Person[]> {
  const t = now();
  const [pw, fr, mine, myLines] = await Promise.all([
    db.prepare("SELECT b, game, at FROM played_with WHERE a = ?").bind(uid).all<{ b: string; game: string; at: number }>(),
    db.prepare("SELECT b, at FROM friends WHERE a = ?").bind(uid).all<{ b: string; at: number }>(),
    db
      .prepare(
        `SELECT a.code, a.kind, a.game, a.at FROM visit_acts a JOIN visits v ON v.sid = a.sid
         WHERE v.uid = ? AND a.code <> '' AND a.kind IN ('invite', 'join', 'open', 'rematch', 'quick') ORDER BY a.at DESC LIMIT 400`,
      )
      .bind(uid)
      .all<{ code: string; kind: string; game: string; at: number }>(),
    db.prepare("SELECT DISTINCT tbl FROM chat_log WHERE uid = ? ORDER BY at DESC LIMIT 200").bind(uid).all<{ tbl: string }>(),
  ]);
  const map = new Map<string, Person>();
  const get = (id: string) => {
    let p = map.get(id);
    if (!p) map.set(id, (p = { id, name: "", username: null, age: 0, banned: 0, muted: false, friend: null, tables: 0, games: [], last: 0, how: "", lines: 0, reported: "" }));
    return p;
  };
  const addGame = (p: Person, g: string) => g && !p.games.includes(g) && p.games.push(g);
  for (const r of pw.results ?? []) {
    const p = get(r.b);
    addGame(p, r.game);
    p.last = Math.max(p.last, r.at);
  }
  for (const r of fr.results ?? []) get(r.b).friend = r.at;
  // the same tables (made, opened, sat down): who made it tells how they met
  const myKind = new Map<string, string>();
  for (const a of mine.results ?? []) if (!myKind.has(a.code) || a.kind === "invite") myKind.set(a.code, a.kind);
  const codes = [...myKind.keys()].slice(0, 300);
  const others = await inChunks<{ uid: string; code: string; kind: string; game: string; at: number }>(
    db,
    codes,
    90,
    (m) =>
      `SELECT v.uid, a.code, a.kind, a.game, a.at FROM visit_acts a JOIN visits v ON v.sid = a.sid
       WHERE a.code IN (${m}) AND a.code <> '' AND v.uid IS NOT NULL AND v.uid <> ? AND v.staff = 0 AND a.kind IN ('invite', 'join', 'open', 'rematch', 'quick') LIMIT 3000`,
    [uid],
  );
  const seen = new Map<string, Set<string>>();
  for (const o of others) {
    const p = get(o.uid);
    const s = seen.get(o.uid) ?? new Set<string>();
    seen.set(o.uid, s);
    if (!s.has(o.code)) {
      s.add(o.code);
      p.tables++;
    }
    addGame(p, o.game);
    p.last = Math.max(p.last, o.at);
    if (!p.how) p.how = o.kind === "invite" ? "their invite" : myKind.get(o.code) === "invite" ? "my invite" : o.kind === "quick" ? "quick match" : "same table";
  }
  // chat lines the others wrote at the tables this account chatted at
  const tbls = (myLines.results ?? []).map((r) => r.tbl);
  const said = await inChunks<{ uid: string; n: number; last: number }>(
    db,
    tbls,
    90,
    (m) => `SELECT uid, COUNT(*) AS n, MAX(at) AS last FROM chat_log WHERE tbl IN (${m}) AND uid <> ? GROUP BY uid LIMIT 500`,
    [uid],
  );
  for (const r of said) {
    const p = get(r.uid);
    p.lines += r.n;
    p.last = Math.max(p.last, r.last);
  }
  map.delete(uid);
  const ids = [...map.keys()].filter((id) => !id.startsWith("hop-"));
  const [users, reps, mutes] = await Promise.all([
    usersOf(db, ids),
    db.prepare("SELECT uid, by_uid FROM chat_reports WHERE uid = ? OR by_uid = ? LIMIT 400").bind(uid, uid).all<{ uid: string; by_uid: string }>(),
    inChunks<{ uid: string }>(db, ids, 90, (m) => `SELECT uid FROM chat_mutes WHERE uid IN (${m}) AND until > ?`, [t]),
  ]);
  const muted = new Set(mutes.map((m) => m.uid));
  for (const r of reps.results ?? []) {
    if (r.uid === uid && map.has(r.by_uid)) map.get(r.by_uid)!.reported = "me";
    else if (r.by_uid === uid && map.has(r.uid)) map.get(r.uid)!.reported = "them";
  }
  const out: Person[] = [];
  for (const id of ids) {
    const u = users.get(id);
    if (!u) continue;
    const p = map.get(id)!;
    Object.assign(p, { name: u.name, username: u.username, age: u.age, banned: u.banned, muted: muted.has(id) });
    if (!p.how) p.how = p.friend ? "friend" : p.lines ? "chat" : "same table";
    out.push(p);
  }
  return out.sort((a, b) => b.tables - a.tables || (b.friend ? 1 : 0) - (a.friend ? 1 : 0) || b.last - a.last).slice(0, 300);
}

/** The age signals and the team's last decision. */
async function signalsOf(db: D1Database, uid: string, people: Person[]) {
  const [lines, reports, reviews] = await Promise.all([
    db.prepare("SELECT id, at, tbl, game, text, flag, shown FROM chat_log WHERE uid = ? ORDER BY at DESC LIMIT 2000").bind(uid).all<Line>(),
    db.prepare("SELECT id, at, tbl, game, by_uid, by_name, status FROM chat_reports WHERE uid = ? AND reason = 'young' ORDER BY at DESC LIMIT 50").bind(uid).all(),
    db.prepare("SELECT id, at, by, kind, note FROM account_reviews WHERE uid = ? ORDER BY at DESC, id DESC LIMIT 50").bind(uid).all<{ id: number; at: number; by: string; kind: string; note: string }>(),
  ]);
  const said = (lines.results ?? [])
    .map((l) => ({ id: l.id, at: l.at, tbl: l.tbl, game: l.game, text: l.text, age: ageMention(l.text) }))
    .filter((l) => l.age !== null)
    .slice(0, 20);
  const regular = people.filter((p) => p.tables >= 2 || p.friend);
  const answered = regular.filter((p) => p.age === 1 || p.age === 2);
  const young = answered.filter((p) => p.age === 2).length;
  const partners = young >= 2 && young * 2 >= answered.length ? { young, of: regular.length } : null;
  const rv = reviews.results ?? [];
  const decision = rv.find((r) => r.kind === "young" || r.kind === "adult" || r.kind === "ask" || r.kind === "clear") ?? null;
  const flagged = rv.find((r) => r.kind === "flag" || r.kind === "unflag");
  const newest = Math.max(said[0]?.at ?? 0, (reports.results?.[0] as { at?: number } | undefined)?.at ?? 0);
  return {
    said,
    reports: reports.results ?? [],
    partners,
    reviews: rv,
    decision,
    flagged: flagged?.kind === "flag" ? flagged : null,
    // anything said or reported after the last decision opens the box again
    open: (said.length > 0 || (reports.results?.length ?? 0) > 0 || !!partners) && (!decision || newest > decision.at),
  };
}

export async function accountRoutes(db: D1Database, path: string, method: string, url: URL, req: Request, by: string, perms: string[]): Promise<Response | null> {
  const m = /^players\/([0-9a-f-]{36})\/(overview|people|chat|review)$/.exec(path);
  if (!m) return null;
  const uid = m[1];
  const what = m[2];
  if ((what === "chat" || what === "review") && !perms.includes("moderation")) return json({ error: "no_permission" }, 403);
  await ensureChat(db);
  const t = now();

  if (what === "review" && method === "POST") {
    const b = (await req.json().catch(() => ({}))) as { kind?: string; note?: string };
    const kind = String(b.kind ?? "");
    if (!REVIEW_KINDS.has(kind)) return json({ error: "bad_request" }, 400);
    const note = typeof b.note === "string" ? b.note.trim().slice(0, 500) : "";
    const u = await db.prepare("SELECT id FROM users WHERE id = ?").bind(uid).first();
    if (!u) return json({ error: "not_found" }, 404);
    const stmts = [
      db.prepare("INSERT INTO account_reviews (uid, at, by, kind, note) VALUES (?, ?, ?, ?, ?)").bind(uid, t, by, kind, note),
      db.prepare("INSERT INTO admin_log (at, actor, user_id, action, detail) VALUES (?, ?, ?, ?, ?)").bind(t, by, uid, `age:${kind}`, note.slice(0, 300)),
    ];
    // under 13: no chat, no new friends (the tables read users.age); 13+: chat and friends open again; ask: the age check shows again on every device
    if (kind === "adult") stmts.push(db.prepare("UPDATE users SET age = 1 WHERE id = ?").bind(uid));
    if (kind === "young") stmts.push(db.prepare("UPDATE users SET age = 2 WHERE id = ?").bind(uid));
    if (kind === "ask") stmts.push(db.prepare("UPDATE users SET age = 3 WHERE id = ?").bind(uid));
    await db.batch(stmts);
    return json({ ok: true });
  }
  if (method !== "GET") return json({ error: "bad_request" }, 400);

  if (what === "overview") {
    const days = Math.max(0, Math.min(400, Number(url.searchParams.get("days") ?? 30) | 0));
    const since = days ? t - days * 86400 : 0;
    const user = await db
      .prepare("SELECT id, name, username, level, xp, hat, country, created_at, seen_at, banned, age, email, email_ok, pass_hash IS NOT NULL AS has_pass FROM users WHERE id = ?")
      .bind(uid)
      .first<{ id: string; age: number }>();
    if (!user) return json({ error: "not_found" }, 404);
    const logins =
      (await db.prepare("SELECT provider, email, created_at FROM user_logins WHERE user_id = ? ORDER BY created_at").bind(uid).all<{ provider: string; email: string | null; created_at: number }>().catch(() => null))?.results ?? [];
    const [{ visits, rounds, acts }, people, sc, chat, mute] = await Promise.all([
      visitsOf(db, uid, since),
      peopleOf(db, uid),
      db.prepare("SELECT COUNT(*) AS n, SUM(won) AS won, SUM(mode = 'online') AS online FROM scores WHERE user_id = ? AND created_at >= ?").bind(uid, since).first<{ n: number; won: number; online: number }>(),
      db.prepare("SELECT COUNT(*) AS n, SUM(shown = 0) AS stopped FROM chat_log WHERE uid = ? AND at >= ?").bind(uid, since).first<{ n: number; stopped: number }>(),
      db.prepare("SELECT kind, until, reason FROM chat_mutes WHERE uid = ? AND until > ?").bind(uid, t).first(),
    ]);
    const signals = await signalsOf(db, uid, people);
    const tz = visits.find((v) => v.tz !== null && v.tz !== undefined)?.tz ?? null;
    const shift = (tz ?? 0) * 60;
    // when they play: active seconds spread over the hours each visit lasted, in their own time (Monday first)
    const heat = Array.from({ length: 7 }, () => new Array<number>(24).fill(0));
    for (const v of visits) {
      if (!v.active_s) continue;
      const a = v.started_at + shift;
      const span = Math.max(60, v.last_at - v.started_at);
      for (let h = Math.floor(a / 3600) * 3600; h < a + span; h += 3600) {
        const part = Math.min(h + 3600, a + span) - Math.max(h, a);
        if (part <= 0) continue;
        const d = new Date(h * 1000);
        heat[(d.getUTCDay() + 6) % 7][d.getUTCHours()] += (v.active_s * part) / span;
      }
    }
    const day = (s: number) => new Date((s + shift) * 1000).toISOString().slice(0, 10);
    const active = visits.filter((v) => v.active_s >= 60).map((v) => v.active_s).sort((a, b) => a - b);
    const longest = visits.reduce<Visit | null>((m, v) => (!m || v.active_s > m.active_s ? v : m), null);
    const byGame = new Map<string, { game: string; n: number; secs: number; done: number }>();
    for (const r of rounds) {
      const g = byGame.get(r.game) ?? { game: r.game, n: 0, secs: 0, done: 0 };
      g.n++;
      g.secs += r.active_s;
      if (r.result === "finish") g.done++;
      byGame.set(r.game, g);
    }
    const devices = [...new Set(visits.map((v) => [v.os, v.device].filter(Boolean).join(", ")).filter(Boolean))].slice(0, 6);
    // one timeline: rounds, table acts, stopped chat lines, friend requests and friendships, reports, steps and reviews
    const [stopped, freqs, friends, reps, made, steps, logs] = await Promise.all([
      db.prepare("SELECT at, tbl, game, text, flag FROM chat_log WHERE uid = ? AND shown = 0 AND at >= ? ORDER BY at DESC LIMIT 100").bind(uid, since).all<Line>(),
      db.prepare("SELECT by_uid, to_uid, at FROM friend_requests WHERE (by_uid = ? OR to_uid = ?) AND at >= ?").bind(uid, uid, since).all<{ by_uid: string; to_uid: string; at: number }>(),
      db.prepare("SELECT b, at FROM friends WHERE a = ? AND at >= ?").bind(uid, since).all<{ b: string; at: number }>(),
      db.prepare("SELECT at, by_uid, by_name, reason, game, tbl FROM chat_reports WHERE uid = ? AND at >= ? LIMIT 100").bind(uid, since).all<{ at: number; by_uid: string; by_name: string; reason: string; game: string; tbl: string }>(),
      db.prepare("SELECT at, uid, name, reason, game, tbl FROM chat_reports WHERE by_uid = ? AND at >= ? LIMIT 100").bind(uid, since).all<{ at: number; uid: string; name: string; reason: string; game: string; tbl: string }>(),
      db.prepare("SELECT at, kind, until, reason, by FROM chat_actions WHERE uid = ? AND at >= ? LIMIT 100").bind(uid, since).all<{ at: number; kind: string; until: number | null; reason: string; by: string }>(),
      db.prepare("SELECT at, actor, action, detail FROM admin_log WHERE user_id = ? AND at >= ? LIMIT 100").bind(uid, since).all<{ at: number; actor: string; action: string; detail: string }>(),
    ]);
    const names = await usersOf(db, [...(freqs.results ?? []).flatMap((f) => [f.by_uid, f.to_uid]), ...(friends.results ?? []).map((f) => f.b)]);
    const nm = (id: string) => {
      const u = names.get(id);
      return u ? (u.username ? `@${u.username}` : u.name) : "someone";
    };
    type Ev = { at: number; k: string; game?: string; text: string; code?: string };
    const ev: Ev[] = [];
    for (const r of rounds) ev.push({ at: r.at, k: "round", game: r.game, text: [r.mode, r.result === "finish" ? "finished" : r.result === "quit" ? "left" : "", r.active_s ? `${Math.max(1, Math.round(r.active_s / 60))} min` : ""].filter(Boolean).join(" · ") });
    for (const a of acts) ev.push({ at: a.at, k: a.kind, game: a.game, code: a.code, text: a.info });
    for (const l of stopped.results ?? []) ev.push({ at: l.at, k: "stopped", game: l.game, code: l.tbl, text: `${l.flag}: ${l.text}` });
    for (const l of signals.said.filter((l) => l.at >= since)) ev.push({ at: l.at, k: "agesaid", game: l.game, code: l.tbl, text: l.text });
    for (const f of freqs.results ?? []) ev.push({ at: f.at, k: f.by_uid === uid ? "reqout" : "reqin", text: nm(f.by_uid === uid ? f.to_uid : f.by_uid) });
    for (const f of friends.results ?? []) ev.push({ at: f.at, k: "friends", text: nm(f.b) });
    for (const r of reps.results ?? []) ev.push({ at: r.at, k: "reported", game: r.game, code: r.tbl, text: `${r.reason} · by ${r.by_name}` });
    for (const r of made.results ?? []) ev.push({ at: r.at, k: "reports", game: r.game, code: r.tbl, text: `${r.reason} · ${r.name}` });
    for (const s of steps.results ?? []) ev.push({ at: s.at, k: "step", text: `${s.kind} · ${s.reason} · by ${s.by}` });
    for (const l of logs.results ?? []) ev.push({ at: l.at, k: "admin", text: `${l.action}${l.detail ? ` · ${l.detail}` : ""} · by ${l.actor}` });
    ev.sort((a, b) => b.at - a.at);
    // emails only for the "accounts" permission (4 Dec 2026): moderators see the sign-in kinds, not the addresses
    const emails = perms.includes("accounts");
    return json({
      user: emails ? user : { ...user, email: null, email_ok: 0 },
      logins: emails ? logins : logins.map((l) => ({ ...l, email: null })),
      tz,
      devices,
      mute,
      days,
      stats: {
        secs: visits.reduce((s, v) => s + v.active_s, 0),
        visits: visits.length,
        rounds: rounds.length,
        finished: rounds.filter((r) => r.result === "finish").length,
        scores: sc?.n ?? 0,
        won: sc?.won ?? 0,
        online: sc?.online ?? 0,
        days: new Set(visits.filter((v) => v.active_s > 0).map((v) => day(v.started_at))).size,
        usual: active.length ? active[Math.floor(active.length / 2)] : 0,
        longest: longest?.active_s ?? 0,
        longestAt: longest?.started_at ?? 0,
        lines: chat?.n ?? 0,
        stopped: chat?.stopped ?? 0,
        invites: acts.filter((a) => a.kind === "invite").length,
        came: acts.filter((a) => a.kind === "friend").length,
      },
      heat: heat.map((r) => r.map((s) => Math.round(s))),
      games: [...byGame.values()].sort((a, b) => b.secs - a.secs || b.n - a.n).slice(0, 8),
      events: ev.slice(0, 250),
      people: people.slice(0, 6),
      peopleN: people.length,
      signals,
      reports: (reps.results ?? []).length,
    });
  }

  if (what === "people") return json({ people: await peopleOf(db, uid) });

  // chat: conversations by table, newest first, 8 a page
  const filter = url.searchParams.get("filter") ?? "all";
  const q = (url.searchParams.get("q") ?? "").trim().toLowerCase().slice(0, 60);
  const before = Number(url.searchParams.get("before") ?? 0) || Infinity;
  const [mineR, repR] = await Promise.all([
    db.prepare("SELECT id, at, tbl, game, uid, name, text, flag, shown FROM chat_log WHERE uid = ? ORDER BY at DESC LIMIT 2000").bind(uid).all<Line>(),
    db.prepare("SELECT id, at, tbl, game, by_uid, by_name, reason, status FROM chat_reports WHERE uid = ? ORDER BY at DESC LIMIT 200").bind(uid).all<{ id: number; at: number; tbl: string; game: string; by_uid: string; by_name: string; reason: string; status: string }>(),
  ]);
  const mine = mineR.results ?? [];
  const tables = new Map<string, { tbl: string; game: string; first: number; last: number; age: boolean; stopped: boolean; contact: boolean; reported: boolean; hit: boolean }>();
  for (const l of mine) {
    const x = tables.get(l.tbl) ?? { tbl: l.tbl, game: l.game, first: l.at, last: l.at, age: false, stopped: false, contact: false, reported: false, hit: false };
    x.first = Math.min(x.first, l.at);
    x.last = Math.max(x.last, l.at);
    if (l.flag === "age" || ageMention(l.text) !== null) x.age = true;
    if (!l.shown) x.stopped = true;
    if (!l.shown && CONTACT_FLAGS.has(l.flag)) x.contact = true;
    if (q && l.text.toLowerCase().includes(q)) x.hit = true;
    tables.set(l.tbl, x);
  }
  for (const r of repR.results ?? []) {
    const x = tables.get(r.tbl) ?? { tbl: r.tbl, game: r.game, first: r.at, last: r.at, age: false, stopped: false, contact: false, reported: false, hit: false };
    x.reported = true;
    x.last = Math.max(x.last, r.at);
    x.first = Math.min(x.first, r.at);
    tables.set(r.tbl, x);
  }
  // tables where someone else at it said they're under 13 (their own age answer)
  const tblIds = [...tables.keys()];
  const speakers = await inChunks<{ tbl: string; uid: string }>(db, tblIds, 90, (m) => `SELECT DISTINCT tbl, uid FROM chat_log WHERE tbl IN (${m}) AND uid <> ? LIMIT 3000`, [uid]);
  const ages = await usersOf(db, speakers.map((s) => s.uid));
  const withYoung = new Set(speakers.filter((s) => ages.get(s.uid)?.age === 2).map((s) => s.tbl));
  const all = [...tables.values()].sort((a, b) => b.last - a.last);
  const pick = (x: (typeof all)[number]) =>
    filter === "age" ? x.age : filter === "stopped" ? x.stopped : filter === "contact" ? x.contact : filter === "reported" ? x.reported : filter === "young" ? withYoung.has(x.tbl) : true;
  const counts = {
    all: all.length,
    age: all.filter((x) => x.age).length,
    stopped: all.filter((x) => x.stopped).length,
    contact: all.filter((x) => x.contact).length,
    reported: all.filter((x) => x.reported).length,
    young: all.filter((x) => withYoung.has(x.tbl)).length,
  };
  const chosen = all.filter((x) => pick(x) && (!q || x.hit) && x.last < before).slice(0, 8);
  const lines = chosen.length
    ? await db.batch(
        chosen.map((x) =>
          db.prepare("SELECT id, at, uid, name, text, flag, shown FROM chat_log WHERE tbl = ? AND at BETWEEN ? AND ? ORDER BY at, id LIMIT 300").bind(x.tbl, x.first - 3600, x.last + 3600),
        ),
      )
    : [];
  const ageOf = await usersOf(db, lines.flatMap((r) => ((r.results ?? []) as Line[]).map((l) => l.uid)));
  return json({
    counts,
    more: all.filter((x) => pick(x) && (!q || x.hit) && x.last < before).length > chosen.length,
    tables: chosen.map((x, i) => ({
      ...x,
      young: withYoung.has(x.tbl),
      reports: (repR.results ?? []).filter((r) => r.tbl === x.tbl),
      lines: ((lines[i]?.results ?? []) as Line[]).map((l) => ({
        ...l,
        mine: l.uid === uid,
        age: ageMention(l.text),
        theirAge: ageOf.get(l.uid)?.age ?? 0,
      })),
    })),
  });
}
