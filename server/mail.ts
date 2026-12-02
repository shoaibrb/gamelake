/**
 * Admin › Inbox: the hello@gamelake.com mailbox (Shoaib's approved canvas "GameLake admin Inbox mockup", 18 Nov 2026).
 *
 * In: Cloudflare Email Routing sends hello@ to the gamelake-tables Worker's `email()` handler, which parses the message
 *     and calls `receiveMail` (nothing is forwarded anywhere else: Shoaib chose no Gmail copy).
 * Out: the admin API (`mailRoutes`, perm "mail") renders the email (src/lib/mailTemplate.ts) and asks the tables Worker's
 *     "mailer" Durable Object to send it with Cloudflare Email Service (the `EMAIL` send binding lives on that Worker).
 *
 * Mail is grouped in threads (`mail_threads`), one row per conversation, with its folder. Messages (`mail_messages`) keep
 * the text, the sender's HTML (shown in the admin only inside a sandboxed frame) and attachments, cut into 1 MB chunks in
 * `mail_chunks` (D1 rows stop at 2 MB). Trash and spam are emptied after 30 days by the tables cron (`cleanMail`).
 */
import { cleanTemplate, isEmail, renderMail, type MailTemplate, type Quote } from "../src/lib/mailTemplate";

export const MAILBOX = "hello@gamelake.com";
export const MAILBOX_NAME = "GameLake";
/** Included with the Workers Paid plan each month (shown in the folder column). */
export const MONTHLY_INCLUDED = 3000;
const CHUNK = 1_000_000;
const MAX_HTML = 1_500_000;
const MAX_TEXT = 400_000;
const MAX_OUT_FILES = 10 * 1024 * 1024;
const TRASH_DAYS = 30;

const now = () => Math.floor(Date.now() / 1000);
const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const fail = (code: string, status = 400) => json({ error: code }, status);

export const MAIL_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS mail_threads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    peer TEXT NOT NULL,
    peer_name TEXT NOT NULL DEFAULT '',
    folder TEXT NOT NULL DEFAULT 'inbox',
    unread INTEGER NOT NULL DEFAULT 0,
    has_in INTEGER NOT NULL DEFAULT 0,
    has_out INTEGER NOT NULL DEFAULT 0,
    waiting INTEGER NOT NULL DEFAULT 0,
    has_att INTEGER NOT NULL DEFAULT 0,
    snippet TEXT NOT NULL DEFAULT '',
    count INTEGER NOT NULL DEFAULT 0,
    last_at INTEGER NOT NULL,
    moved_at INTEGER NOT NULL DEFAULT 0
  )`,
  "CREATE INDEX IF NOT EXISTS mail_threads_folder ON mail_threads (folder, last_at)",
  "CREATE INDEX IF NOT EXISTS mail_threads_out ON mail_threads (has_out, last_at)",
  "CREATE INDEX IF NOT EXISTS mail_threads_peer ON mail_threads (peer, last_at)",
  `CREATE TABLE IF NOT EXISTS mail_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    thread INTEGER NOT NULL,
    at INTEGER NOT NULL,
    dir TEXT NOT NULL,
    msgid TEXT,
    refs TEXT NOT NULL DEFAULT '',
    from_addr TEXT NOT NULL,
    from_name TEXT NOT NULL DEFAULT '',
    to_json TEXT NOT NULL DEFAULT '[]',
    cc_json TEXT NOT NULL DEFAULT '[]',
    bcc_json TEXT NOT NULL DEFAULT '[]',
    subject TEXT NOT NULL DEFAULT '',
    text TEXT NOT NULL DEFAULT '',
    html TEXT,
    note TEXT NOT NULL DEFAULT '',
    sent_by TEXT,
    body TEXT
  )`,
  "CREATE INDEX IF NOT EXISTS mail_messages_thread ON mail_messages (thread, at)",
  "CREATE INDEX IF NOT EXISTS mail_messages_msgid ON mail_messages (msgid)",
  "CREATE INDEX IF NOT EXISTS mail_messages_out ON mail_messages (dir, at)",
  `CREATE TABLE IF NOT EXISTS mail_files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    msg INTEGER NOT NULL,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    size INTEGER NOT NULL,
    cid TEXT,
    inline INTEGER NOT NULL DEFAULT 0,
    chunks INTEGER NOT NULL
  )`,
  "CREATE INDEX IF NOT EXISTS mail_files_msg ON mail_files (msg)",
  `CREATE TABLE IF NOT EXISTS mail_chunks (
    file INTEGER NOT NULL,
    n INTEGER NOT NULL,
    data BLOB NOT NULL,
    PRIMARY KEY (file, n)
  )`,
  `CREATE TABLE IF NOT EXISTS mail_drafts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    thread INTEGER,
    to_json TEXT NOT NULL DEFAULT '[]',
    cc_json TEXT NOT NULL DEFAULT '[]',
    bcc_json TEXT NOT NULL DEFAULT '[]',
    subject TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    branded INTEGER NOT NULL DEFAULT 1,
    sig INTEGER NOT NULL DEFAULT 1,
    updated INTEGER NOT NULL,
    by TEXT NOT NULL DEFAULT ''
  )`,
  "CREATE INDEX IF NOT EXISTS mail_drafts_thread ON mail_drafts (thread)",
  `CREATE TABLE IF NOT EXISTS mail_blocked (addr TEXT PRIMARY KEY, at INTEGER NOT NULL)`,
];

let ready: Promise<void> | null = null;
export function ensureMail(db: D1Database): Promise<void> {
  ready ??= db
    .batch(MAIL_SCHEMA.map((s) => db.prepare(s)))
    .then(() => undefined)
    .catch((e) => {
      ready = null;
      throw e;
    });
  return ready;
}

/* ---------------- shared helpers ---------------- */

export type Addr = { address: string; name: string };
const cleanName = (s: unknown) => (typeof s === "string" ? s.replace(/[\r\n<>"]+/g, " ").trim().slice(0, 120) : "");
const lowerAddr = (s: unknown) => (typeof s === "string" ? s.trim().toLowerCase().slice(0, 254) : "");
/** "Re: Fwd: AW: x" → "x", for matching a reply to its thread when the mail app dropped the reference headers. */
export const baseSubject = (s: string) =>
  s
    .replace(/^\s*((re|fw|fwd|aw|wg|sv|vs|tr|rif|r|odp|ynt|antw|ref)\s*(\[\d+\])?\s*:\s*)+/i, "")
    .trim()
    .toLowerCase()
    .slice(0, 300);
const bareId = (s: string) => s.trim().replace(/^<|>$/g, "").slice(0, 300);
const idList = (s: string | undefined | null) => (s ? (s.match(/<[^<>\s]+>/g) ?? []).map(bareId).filter(Boolean) : []);
const snippetOf = (text: string) => text.replace(/\s+/g, " ").trim().slice(0, 160);

export async function readTemplate(db: D1Database): Promise<MailTemplate> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'mail_template'").first<{ value: string }>();
  try {
    return cleanTemplate(row ? JSON.parse(row.value) : null);
  } catch {
    return cleanTemplate(null);
  }
}

function toBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function toB64(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** Saves one attachment in 1 MB chunks. */
async function saveFile(db: D1Database, msg: number, f: { name: string; type: string; data: Uint8Array; cid?: string | null; inline?: boolean }) {
  const chunks = Math.max(1, Math.ceil(f.data.length / CHUNK));
  const r = await db
    .prepare("INSERT INTO mail_files (msg, name, type, size, cid, inline, chunks) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id")
    .bind(msg, f.name.slice(0, 200) || "file", f.type.slice(0, 120) || "application/octet-stream", f.data.length, f.cid ? bareId(f.cid) : null, f.inline ? 1 : 0, chunks)
    .first<{ id: number }>();
  if (!r) return;
  const stmts: D1PreparedStatement[] = [];
  for (let i = 0; i < chunks; i++) stmts.push(db.prepare("INSERT INTO mail_chunks (file, n, data) VALUES (?, ?, ?)").bind(r.id, i, f.data.subarray(i * CHUNK, (i + 1) * CHUNK)));
  for (let i = 0; i < stmts.length; i += 5) await db.batch(stmts.slice(i, i + 5));
}

async function readFile(db: D1Database, id: number): Promise<{ name: string; type: string; size: number; cid: string | null; data: Uint8Array } | null> {
  const f = await db.prepare("SELECT name, type, size, cid, chunks FROM mail_files WHERE id = ?").bind(id).first<{ name: string; type: string; size: number; cid: string | null; chunks: number }>();
  if (!f) return null;
  const rows = await db.prepare("SELECT n, data FROM mail_chunks WHERE file = ? ORDER BY n").bind(id).all<{ n: number; data: ArrayBuffer | number[] }>();
  const out = new Uint8Array(f.size);
  let at = 0;
  for (const r of rows.results ?? []) {
    const part = r.data instanceof ArrayBuffer ? new Uint8Array(r.data) : Uint8Array.from(r.data as number[]);
    out.set(part.subarray(0, Math.max(0, f.size - at)), at);
    at += part.length;
  }
  return { ...f, data: out };
}

/* ---------------- incoming (tables Worker, email handler) ---------------- */

export type Incoming = {
  from: Addr;
  to: Addr[];
  cc: Addr[];
  subject: string;
  messageId: string | null;
  inReplyTo: string | null;
  references: string | null;
  text: string;
  html: string | null;
  /** Authentication-Results / Received-SPF, for the spam check and the note shown with the message. */
  auth: string;
  autoSubmitted: string;
  files: { name: string; type: string; data: Uint8Array; cid: string | null; inline: boolean }[];
};

/** Stores a message sent to hello@ and files it in its thread. */
export async function receiveMail(db: D1Database, m: Incoming): Promise<void> {
  await ensureMail(db);
  const t = now();
  const from = lowerAddr(m.from.address);
  if (!from) return;
  const subject = (m.subject || "(no subject)").replace(/[\r\n]+/g, " ").slice(0, 300);
  const msgid = m.messageId ? bareId(m.messageId) : null;
  // the same message delivered twice (a retry) is kept once
  if (msgid && (await db.prepare("SELECT 1 FROM mail_messages WHERE msgid = ? AND dir = 'in'").bind(msgid).first())) return;

  const refs = [...new Set([...idList(m.references), ...idList(m.inReplyTo)])].slice(-20);
  let thread: { id: number; folder: string } | null = null;
  if (refs.length)
    thread = await db
      .prepare(`SELECT t.id, t.folder FROM mail_messages x JOIN mail_threads t ON t.id = x.thread WHERE x.msgid IN (${refs.map(() => "?").join(",")}) ORDER BY x.at DESC LIMIT 1`)
      .bind(...refs)
      .first<{ id: number; folder: string }>();
  if (!thread) {
    const base = baseSubject(subject);
    const recent = await db
      .prepare("SELECT id, folder, subject FROM mail_threads WHERE peer = ? AND last_at > ? AND folder != 'trash' ORDER BY last_at DESC LIMIT 20")
      .bind(from, t - 60 * 86400)
      .all<{ id: number; folder: string; subject: string }>();
    thread = (recent.results ?? []).find((r) => baseSubject(r.subject) === base && base.length > 0) ?? null;
  }

  const blocked = await db.prepare("SELECT 1 FROM mail_blocked WHERE addr = ?").bind(from).first();
  const authFail = /\bdmarc=fail\b/i.test(m.auth) || (/\bspf=fail\b/i.test(m.auth) && /\bdkim=(fail|none)\b/i.test(m.auth));
  const spam = !!blocked || authFail;
  const text = m.text.slice(0, MAX_TEXT);
  const html = m.html && m.html.length <= MAX_HTML ? m.html : null;
  const note = spam ? (blocked ? "Sender marked as spam" : "Failed the sender checks (SPF/DKIM/DMARC)") : "";
  const name = cleanName(m.from.name);
  const hasAtt = m.files.some((f) => !f.inline) ? 1 : 0;

  let threadId: number;
  if (thread) {
    threadId = thread.id;
    // new mail brings an archived or binned conversation back to the Inbox (spam stays spam)
    const folder = spam ? "spam" : thread.folder === "spam" ? "spam" : "inbox";
    await db
      .prepare(
        `UPDATE mail_threads SET folder = ?, unread = 1, has_in = 1, waiting = 1, has_att = MAX(has_att, ?), snippet = ?, count = count + 1, last_at = ?,
         peer_name = CASE WHEN ? != '' THEN ? ELSE peer_name END, moved_at = CASE WHEN folder != ? THEN ? ELSE moved_at END WHERE id = ?`,
      )
      .bind(folder, hasAtt, snippetOf(text), t, name, name, folder, t, threadId)
      .run();
  } else {
    const r = await db
      .prepare("INSERT INTO mail_threads (subject, peer, peer_name, folder, unread, has_in, waiting, has_att, snippet, count, last_at, moved_at) VALUES (?, ?, ?, ?, 1, 1, 1, ?, ?, 1, ?, ?) RETURNING id")
      .bind(subject, from, name, spam ? "spam" : "inbox", hasAtt, snippetOf(text), t, t)
      .first<{ id: number }>();
    if (!r) return;
    threadId = r.id;
  }
  const msg = await db
    .prepare("INSERT INTO mail_messages (thread, at, dir, msgid, refs, from_addr, from_name, to_json, cc_json, subject, text, html, note) VALUES (?, ?, 'in', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id")
    .bind(threadId, t, msgid, refs.join(" "), from, name, JSON.stringify(m.to.slice(0, 50)), JSON.stringify(m.cc.slice(0, 50)), subject, text, html, note)
    .first<{ id: number }>();
  if (!msg) return;
  for (const f of m.files.slice(0, 40)) await saveFile(db, msg.id, f);
}

/** Trash and spam older than 30 days (tables cron). */
export async function cleanMail(db: D1Database): Promise<void> {
  await ensureMail(db);
  const cut = now() - TRASH_DAYS * 86400;
  const old = await db.prepare("SELECT id FROM mail_threads WHERE folder IN ('trash', 'spam') AND moved_at < ? AND last_at < ? LIMIT 50").bind(cut, cut).all<{ id: number }>();
  // every conversation goes 2 years after its last message (the privacy page says so)
  const stale = await db.prepare("SELECT id FROM mail_threads WHERE last_at < ? LIMIT 50").bind(now() - 730 * 86400).all<{ id: number }>();
  for (const r of [...(old.results ?? []), ...(stale.results ?? [])]) await deleteThread(db, r.id);
}

async function deleteThread(db: D1Database, id: number) {
  await db.batch([
    db.prepare("DELETE FROM mail_chunks WHERE file IN (SELECT f.id FROM mail_files f JOIN mail_messages m ON m.id = f.msg WHERE m.thread = ?)").bind(id),
    db.prepare("DELETE FROM mail_files WHERE msg IN (SELECT id FROM mail_messages WHERE thread = ?)").bind(id),
    db.prepare("DELETE FROM mail_messages WHERE thread = ?").bind(id),
    db.prepare("DELETE FROM mail_drafts WHERE thread = ?").bind(id),
    db.prepare("DELETE FROM mail_threads WHERE id = ?").bind(id),
  ]);
}

/* ---------------- sending (the tables Worker's mailer) ---------------- */

/** What the admin API hands the mailer Durable Object. */
export type OutMail = {
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  html: string;
  text: string;
  headers: Record<string, string>;
  attachments: { filename: string; type: string; content: string }[];
};

/** Sends through Cloudflare Email Service. Used inside the tables Worker, where the EMAIL binding is. */
export async function sendWithBinding(
  email: { send(m: unknown): Promise<{ messageId: string }> } | undefined,
  m: OutMail,
): Promise<{ messageId: string } | { error: string }> {
  if (!email) return { error: "not_configured" };
  try {
    const r = await email.send({
      from: { email: MAILBOX, name: MAILBOX_NAME },
      to: m.to,
      cc: m.cc.length ? m.cc : undefined,
      bcc: m.bcc.length ? m.bcc : undefined,
      subject: m.subject,
      html: m.html,
      text: m.text,
      headers: Object.keys(m.headers).length ? m.headers : undefined,
      attachments: m.attachments.length ? m.attachments.map((a) => ({ content: a.content, filename: a.filename, type: a.type, disposition: "attachment" })) : undefined,
    });
    return { messageId: r.messageId };
  } catch (e) {
    const code = (e as { code?: string }).code;
    console.error("mail send", code, (e as Error).message);
    return { error: typeof code === "string" ? code : "send_failed" };
  }
}

/* ---------------- admin API (perm "mail") ---------------- */

type Mailer = { fetch(input: string, init?: RequestInit): Promise<Response> };
type ThreadRow = {
  id: number;
  subject: string;
  peer: string;
  peer_name: string;
  folder: string;
  unread: number;
  has_in: number;
  has_out: number;
  waiting: number;
  has_att: number;
  snippet: string;
  count: number;
  last_at: number;
};
const FOLDERS = ["inbox", "sent", "drafts", "archive", "spam", "trash"] as const;
const PAGE = 50;

function addrList(raw: unknown): string[] | null {
  if (!Array.isArray(raw)) return [];
  const out = raw.map(lowerAddr).filter(Boolean);
  return out.every(isEmail) ? [...new Set(out)].slice(0, 50) : null;
}

export async function mailRoutes(db: D1Database, path: string, method: string, url: URL, req: Request, by: string, mailer: Mailer | null): Promise<Response> {
  await ensureMail(db);
  const t = now();

  if (path === "mail" && method === "GET") {
    const folder = (FOLDERS as readonly string[]).includes(url.searchParams.get("folder") ?? "") ? (url.searchParams.get("folder") as (typeof FOLDERS)[number]) : "inbox";
    const filter = url.searchParams.get("filter");
    const q = (url.searchParams.get("q") ?? "").trim().slice(0, 80);
    const before = Number(url.searchParams.get("before")) || 0;
    const monthStart = Math.floor(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1) / 1000);
    const [counts, sentMonth] = await Promise.all([
      db
        .prepare(
          `SELECT (SELECT COUNT(*) FROM mail_threads WHERE folder = 'inbox' AND has_in = 1 AND unread = 1) AS unread,
            (SELECT COUNT(*) FROM mail_drafts) AS drafts, (SELECT COUNT(*) FROM mail_threads WHERE folder = 'spam' AND unread = 1) AS spam`,
        )
        .first<{ unread: number; drafts: number; spam: number }>(),
      db.prepare("SELECT COUNT(*) AS n FROM mail_messages WHERE dir = 'out' AND at >= ?").bind(monthStart).first<{ n: number }>(),
    ]);
    const base = { counts, sentMonth: sentMonth?.n ?? 0, included: MONTHLY_INCLUDED };
    if (folder === "drafts") {
      const d = await db
        .prepare("SELECT d.id, d.thread, d.to_json, d.subject, d.body, d.updated, t.peer, t.peer_name, t.subject AS tsubject FROM mail_drafts d LEFT JOIN mail_threads t ON t.id = d.thread ORDER BY d.updated DESC LIMIT 100")
        .all();
      return json({ ...base, drafts: d.results });
    }
    // fixed fragments only; every value is bound
    const where: string[] = [];
    const vals: (string | number)[] = [];
    if (folder === "sent") where.push("has_out = 1 AND folder != 'trash'");
    else if (folder === "inbox") where.push("folder = 'inbox' AND has_in = 1");
    else {
      where.push("folder = ?");
      vals.push(folder);
    }
    if (filter === "unread") where.push("unread = 1");
    if (filter === "waiting") where.push("waiting = 1");
    if (q) {
      const like = `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
      where.push("(subject LIKE ? ESCAPE '\\' OR peer LIKE ? ESCAPE '\\' OR peer_name LIKE ? ESCAPE '\\' OR id IN (SELECT thread FROM mail_messages WHERE text LIKE ? ESCAPE '\\'))");
      vals.push(like, like, like, like);
    }
    if (before) {
      where.push("last_at < ?");
      vals.push(before);
    }
    const rows = await db
      .prepare(`SELECT id, subject, peer, peer_name, folder, unread, has_in, has_out, waiting, has_att, snippet, count, last_at FROM mail_threads WHERE ${where.join(" AND ")} ORDER BY last_at DESC LIMIT ${PAGE}`)
      .bind(...vals)
      .all<ThreadRow>();
    return json({ ...base, threads: rows.results ?? [], more: (rows.results?.length ?? 0) === PAGE });
  }

  if (path === "mail/thread" && method === "GET") {
    const id = Number(url.searchParams.get("id"));
    if (!Number.isInteger(id) || id <= 0) return fail("bad_request");
    const thread = await db.prepare("SELECT * FROM mail_threads WHERE id = ?").bind(id).first<ThreadRow>();
    if (!thread) return fail("not_found", 404);
    const [msgs, files, draft] = await Promise.all([
      db.prepare("SELECT id, at, dir, from_addr, from_name, to_json, cc_json, bcc_json, subject, text, html, note, sent_by, body FROM mail_messages WHERE thread = ? ORDER BY at, id LIMIT 200").bind(id).all<{ id: number; html: string | null }>(),
      db
        .prepare("SELECT f.id, f.msg, f.name, f.type, f.size, f.cid, f.inline FROM mail_files f JOIN mail_messages m ON m.id = f.msg WHERE m.thread = ? ORDER BY f.id")
        .bind(id)
        .all<{ id: number; msg: number; name: string; type: string; size: number; cid: string | null; inline: number }>(),
      db.prepare("SELECT * FROM mail_drafts WHERE thread = ? ORDER BY updated DESC LIMIT 1").bind(id).first(),
    ]);
    // pictures the sender put inside their message (cid:) come along as data: links, so the sandboxed view needs no requests
    const inlineData = new Map<string, string>();
    for (const f of files.results ?? [])
      if (f.cid && f.size <= 1_000_000 && /^image\/(png|jpe?g|gif|webp)$/i.test(f.type)) {
        const full = await readFile(db, f.id);
        if (full) inlineData.set(`${f.msg}:${f.cid}`, `data:${f.type.toLowerCase()};base64,${toB64(full.data)}`);
      }
    const messages = (msgs.results ?? []).map((m) => ({
      ...m,
      html: m.html ? m.html.replace(/cid:([^"'\s)>]+)/gi, (all, cid: string) => inlineData.get(`${m.id}:${bareId(decodeURIComponent(cid))}`) ?? all) : null,
      files: (files.results ?? []).filter((f) => f.msg === m.id && !(f.inline && f.cid && inlineData.has(`${m.id}:${f.cid}`))),
    }));
    if (thread.unread) await db.prepare("UPDATE mail_threads SET unread = 0 WHERE id = ?").bind(id).run();
    return json({ thread: { ...thread, unread: 0 }, messages, draft });
  }

  if (path === "mail/action" && method === "POST") {
    const b = (await req.json().catch(() => null)) as { ids?: unknown; action?: unknown } | null;
    const ids = Array.isArray(b?.ids) ? b.ids.filter((x): x is number => Number.isInteger(x) && (x as number) > 0).slice(0, 100) : [];
    const action = typeof b?.action === "string" ? b.action : "";
    if (!ids.length) return fail("bad_request");
    const marks = ids.map(() => "?").join(",");
    const move = (folder: string) => db.prepare(`UPDATE mail_threads SET folder = ?, moved_at = ? WHERE id IN (${marks})`).bind(folder, t, ...ids).run();
    if (action === "archive") await move("archive");
    else if (action === "inbox") await move("inbox");
    else if (action === "trash") await move("trash");
    else if (action === "spam" || action === "notspam") {
      await move(action === "spam" ? "spam" : "inbox");
      const peers = await db.prepare(`SELECT DISTINCT peer FROM mail_threads WHERE id IN (${marks}) AND has_in = 1`).bind(...ids).all<{ peer: string }>();
      for (const p of peers.results ?? [])
        await (action === "spam"
          ? db.prepare("INSERT OR IGNORE INTO mail_blocked (addr, at) VALUES (?, ?)").bind(p.peer, t)
          : db.prepare("DELETE FROM mail_blocked WHERE addr = ?").bind(p.peer)
        ).run();
    } else if (action === "read" || action === "unread") await db.prepare(`UPDATE mail_threads SET unread = ? WHERE id IN (${marks})`).bind(action === "unread" ? 1 : 0, ...ids).run();
    else if (action === "done") await db.prepare(`UPDATE mail_threads SET waiting = 0 WHERE id IN (${marks})`).bind(...ids).run();
    else if (action === "delete") {
      // only from the Trash: "delete forever"
      const inTrash = await db.prepare(`SELECT id FROM mail_threads WHERE id IN (${marks}) AND folder = 'trash'`).bind(...ids).all<{ id: number }>();
      for (const r of inTrash.results ?? []) await deleteThread(db, r.id);
    } else return fail("bad_request");
    return json({ ok: true });
  }

  if (path === "mail/file" && method === "GET") {
    const id = Number(url.searchParams.get("id"));
    if (!Number.isInteger(id) || id <= 0) return fail("bad_request");
    const f = await readFile(db, id);
    if (!f) return fail("not_found", 404);
    // always a download, never shown by the browser (an attached web page must not run on our site)
    const name = f.name.replace(/[^\w.\- ()]+/g, "_").slice(0, 120) || "file";
    return new Response(f.data, {
      headers: {
        "content-type": "application/octet-stream",
        "content-disposition": `attachment; filename="${name}"`,
        "x-content-type-options": "nosniff",
        "cache-control": "no-store",
      },
    });
  }

  if (path === "mail/template") {
    if (method === "PUT") {
      const b = await req.json().catch(() => null);
      const tpl = cleanTemplate(b);
      await db
        .prepare("INSERT INTO settings (key, value, updated_at) VALUES ('mail_template', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
        .bind(JSON.stringify(tpl), t)
        .run();
      return json({ template: tpl });
    }
    if (method !== "GET") return fail("method", 405);
    return json({ template: await readTemplate(db) });
  }

  if (path === "mail/draft") {
    if (method === "DELETE") {
      const id = Number(url.searchParams.get("id"));
      if (!Number.isInteger(id) || id <= 0) return fail("bad_request");
      await db.prepare("DELETE FROM mail_drafts WHERE id = ?").bind(id).run();
      return json({ ok: true });
    }
    if (method !== "PUT") return fail("method", 405);
    const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!b) return fail("bad_request");
    const thread = Number.isInteger(b.thread) && (b.thread as number) > 0 ? (b.thread as number) : null;
    const lists = [b.to, b.cc, b.bcc].map((x) => (Array.isArray(x) ? x.filter((v): v is string => typeof v === "string").map((v) => v.trim().slice(0, 254)).slice(0, 50) : []));
    const subject = typeof b.subject === "string" ? b.subject.replace(/[\r\n]+/g, " ").slice(0, 300) : "";
    const body = typeof b.body === "string" ? b.body.slice(0, 100_000) : "";
    const vals = [thread, JSON.stringify(lists[0]), JSON.stringify(lists[1]), JSON.stringify(lists[2]), subject, body, b.branded === false ? 0 : 1, b.sig === false ? 0 : 1, t, by.slice(0, 40)];
    const id = Number.isInteger(b.id) && (b.id as number) > 0 ? (b.id as number) : 0;
    if (id) {
      const r = await db
        .prepare("UPDATE mail_drafts SET thread = ?, to_json = ?, cc_json = ?, bcc_json = ?, subject = ?, body = ?, branded = ?, sig = ?, updated = ?, by = ? WHERE id = ?")
        .bind(...vals, id)
        .run();
      if (r.meta.changes) return json({ id });
    }
    const r = await db
      .prepare("INSERT INTO mail_drafts (thread, to_json, cc_json, bcc_json, subject, body, branded, sig, updated, by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id")
      .bind(...vals)
      .first<{ id: number }>();
    return json({ id: r?.id ?? 0 });
  }

  if ((path === "mail/send" || path === "mail/test") && method === "POST") {
    if (!mailer) return fail("mail_offline", 503);
    const len = Number(req.headers.get("content-length") ?? 0);
    if (len > 15_000_000) return fail("too_large", 413);
    const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!b) return fail("bad_request");
    const tpl = await readTemplate(db);
    const test = path === "mail/test";
    let to = addrList(b.to);
    const cc = test ? [] : addrList(b.cc);
    const bcc = test ? [] : addrList(b.bcc);
    if (test) to = tpl.testTo ? [tpl.testTo] : [];
    if (!to || !cc || !bcc) return fail("bad_address");
    if (!to.length) return fail(test ? "no_test_address" : "no_recipient");
    let subject = typeof b.subject === "string" ? b.subject.replace(/[\r\n]+/g, " ").trim().slice(0, 300) : "";
    const body = typeof b.body === "string" ? b.body.slice(0, 100_000) : "";
    if (!body.trim()) return fail("empty");
    const branded = b.branded !== false;
    const sig = b.sig !== false;

    // a reply: its thread, the message it answers (threading headers) and the quote
    const threadId = Number.isInteger(b.thread) && (b.thread as number) > 0 ? (b.thread as number) : 0;
    let thread: ThreadRow | null = null;
    const headers: Record<string, string> = {};
    let quote: Quote | null = null;
    if (threadId) {
      thread = await db.prepare("SELECT * FROM mail_threads WHERE id = ?").bind(threadId).first<ThreadRow>();
      if (!thread) return fail("not_found", 404);
      const last = await db
        .prepare("SELECT msgid, refs, from_name, from_addr, at, text FROM mail_messages WHERE thread = ? AND dir = 'in' ORDER BY at DESC, id DESC LIMIT 1")
        .bind(threadId)
        .first<{ msgid: string | null; refs: string; from_name: string; from_addr: string; at: number; text: string }>();
      if (last?.msgid) {
        headers["In-Reply-To"] = `<${last.msgid}>`;
        headers.References = [...new Set([...last.refs.split(" ").filter(Boolean).slice(-10), last.msgid])].map((x) => `<${x}>`).join(" ").slice(0, 2000);
      }
      if (last)
        quote = {
          who: last.from_name || last.from_addr,
          when: new Date(last.at * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
          text: last.text,
        };
      if (!subject) subject = /^re:/i.test(thread.subject) ? thread.subject : `Re: ${thread.subject}`;
    }
    if (!subject) return fail("no_subject");

    const files = Array.isArray(b.files) ? b.files : [];
    const attachments: OutMail["attachments"] = [];
    let total = 0;
    for (const f of files.slice(0, 20)) {
      const o = (f && typeof f === "object" ? f : {}) as Record<string, unknown>;
      if (typeof o.data !== "string" || typeof o.name !== "string") return fail("bad_file");
      const size = Math.floor((o.data.length * 3) / 4);
      total += size;
      if (total > MAX_OUT_FILES) return fail("files_too_large", 413);
      attachments.push({
        filename: o.name.replace(/[\r\n"\\/]+/g, "_").slice(0, 120) || "file",
        type: typeof o.type === "string" && /^[\w.+-]+\/[\w.+-]+$/.test(o.type) ? o.type : "application/octet-stream",
        content: o.data,
      });
    }

    const why = thread?.has_in ? "You're getting this because you wrote to hello@gamelake.com." : "";
    const { html, text } = renderMail({ body, branded, sig, tpl, quote, why });
    const out: OutMail = { to, cc, bcc, subject: test ? `[Test] ${subject}` : subject, html, text, headers: test ? {} : headers, attachments };
    const res = await mailer.fetch("https://lobby/mail", { method: "POST", body: JSON.stringify(out) }).catch(() => null);
    const r = (res ? await res.json().catch(() => null) : null) as { messageId?: string; error?: string } | null;
    if (!r?.messageId) return fail(r?.error ?? "send_failed", 502);
    if (test) return json({ ok: true, to: to[0] });

    // keep it in the thread (a new email starts one; it shows under Sent until they answer)
    const peer = to[0];
    let tid = threadId;
    if (tid)
      await db
        .prepare("UPDATE mail_threads SET has_out = 1, waiting = 0, unread = 0, count = count + 1, last_at = ?, snippet = ?, folder = CASE WHEN folder IN ('trash', 'spam') THEN 'inbox' ELSE folder END WHERE id = ?")
        .bind(t, snippetOf(text), tid)
        .run();
    else {
      const r2 = await db
        .prepare("INSERT INTO mail_threads (subject, peer, folder, has_out, has_att, snippet, count, last_at, moved_at) VALUES (?, ?, 'inbox', 1, ?, ?, 1, ?, ?) RETURNING id")
        .bind(subject, peer, attachments.length ? 1 : 0, snippetOf(text), t, t)
        .first<{ id: number }>();
      tid = r2?.id ?? 0;
    }
    const msg = await db
      .prepare(
        "INSERT INTO mail_messages (thread, at, dir, msgid, refs, from_addr, from_name, to_json, cc_json, bcc_json, subject, text, html, sent_by, body) VALUES (?, ?, 'out', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id",
      )
      .bind(tid, t, bareId(r.messageId), (headers.References ?? "").replace(/[<>]/g, ""), MAILBOX, MAILBOX_NAME, JSON.stringify(to.map((a) => ({ address: a, name: "" }))), JSON.stringify(cc.map((a) => ({ address: a, name: "" }))), JSON.stringify(bcc.map((a) => ({ address: a, name: "" }))), subject, text, html, by.slice(0, 40), body)
      .first<{ id: number }>();
    if (msg) for (const a of attachments) await saveFile(db, msg.id, { name: a.filename, type: a.type, data: toBytes(a.content) });
    const draftId = Number(b.draft);
    if (Number.isInteger(draftId) && draftId > 0) await db.prepare("DELETE FROM mail_drafts WHERE id = ?").bind(draftId).run();
    return json({ ok: true, thread: tid });
  }

  return fail("not_found", 404);
}
