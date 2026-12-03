/**
 * Web Push with no third-party service. The site keeps its own VAPID key pair
 * (made on first use, stored in D1). Reminders are sent without a payload, so
 * no message encryption is needed: the service worker shows the text itself.
 */

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) => {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (const x of u) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

export type Vapid = { publicKey: string; privateJwk: JsonWebKey };

export async function vapidKeys(db: D1Database): Promise<Vapid> {
  const row = await db.prepare("SELECT value FROM settings WHERE key = 'vapid'").first<{ value: string }>();
  if (row) return JSON.parse(row.value) as Vapid;
  const pair = (await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"])) as CryptoKeyPair;
  const raw = (await crypto.subtle.exportKey("raw", pair.publicKey)) as ArrayBuffer;
  const jwk = (await crypto.subtle.exportKey("jwk", pair.privateKey)) as JsonWebKey;
  const v: Vapid = { publicKey: b64url(raw), privateJwk: jwk };
  // first writer wins if two requests race
  await db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES ('vapid', ?, ?)").bind(JSON.stringify(v), Math.floor(Date.now() / 1000)).run();
  const again = await db.prepare("SELECT value FROM settings WHERE key = 'vapid'").first<{ value: string }>();
  return JSON.parse(again!.value) as Vapid;
}

async function vapidHeader(endpoint: string, v: Vapid) {
  const aud = new URL(endpoint).origin;
  const header = b64url(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64url(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "mailto:hello@gamelake.com" })));
  const key = await crypto.subtle.importKey("jwk", v.privateJwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(`${header}.${claims}`));
  return `vapid t=${header}.${claims}.${b64url(sig)}, k=${v.publicKey}`;
}

/** Only real push services may be stored as endpoints (never arbitrary URLs). */
export function allowedEndpoint(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 1000) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return null;
    const h = u.hostname;
    const ok = h === "fcm.googleapis.com" || h === "updates.push.services.mozilla.com" || h.endsWith(".push.apple.com") || h.endsWith(".notify.windows.com") || h.endsWith(".push.services.mozilla.com");
    return ok ? u.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Send one empty push. "gone": the subscription is dead for good (delete it). "bad": the push service
 * refused us (400/401/403, for example a subscription made with another key). "retry": a passing problem
 * (busy, 5xx, no network), so try again later.
 */
export async function sendPush(endpoint: string, v: Vapid): Promise<"ok" | "gone" | "bad" | "retry"> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      // high: a daily reminder is time-sensitive; with "normal" Android can hold it back for hours while the phone idles
      headers: { authorization: await vapidHeader(endpoint, v), ttl: "43200", urgency: "high", "content-length": "0" },
    });
    if (res.status === 404 || res.status === 410) return "gone";
    if (res.ok) return "ok";
    return res.status === 400 || res.status === 401 || res.status === 403 ? "bad" : "retry";
  } catch {
    return "retry";
  }
}

let failsColumn = false;
/** The `fails` column is newer than the table: add it once (the API adds it too; a repeat is harmless). */
async function ensureFailsColumn(db: D1Database) {
  if (failsColumn) return;
  // `fails` and `off` (kinds turned off) are newer than the table
  for (const col of ["fails", "off"])
    try {
      await db.prepare(`ALTER TABLE push_subs ADD COLUMN ${col} INTEGER NOT NULL DEFAULT 0`).run();
    } catch {
      /* already there */
    }
  failsColumn = true;
}

/** Reminders go out from 9 am until this hour (local), so a late check still reaches people, never at night. */
const REMIND_FROM = 9;
const REMIND_UNTIL = 21;

/**
 * Send today's reminder to every subscriber whose local time is between 9 am and 10 pm and who hasn't had
 * one today. Safe to call as often as you like (each player gets at most one a day), so a missed or late
 * run only delays a reminder instead of skipping the day. Sends at most `limit` per call (outgoing request
 * caps); `remaining` says how many are still due.
 */
export async function sendDueReminders(db: D1Database, limit = 40, nowMs = Date.now()) {
  await ensureFailsColumn(db);
  const v = await vapidKeys(db);
  // browsers that turned the daily-puzzles reminder off (bit 1 of `off`) get none
  const rows = await db.prepare("SELECT endpoint, tz, last_day, fails FROM push_subs WHERE (off & 1) = 0").all<{ endpoint: string; tz: number; last_day: string | null; fails: number }>();
  const all = rows.results ?? [];
  const due = all
    .filter((r) => {
      const local = new Date(nowMs + r.tz * 60_000);
      const h = local.getUTCHours();
      return h >= REMIND_FROM && h <= REMIND_UNTIL && r.last_day !== local.toISOString().slice(0, 10);
    })
    // players whose last sends worked go first, so a pile of dead subscriptions can never starve them
    .sort((a, b) => a.fails - b.fails);
  const batch = due.slice(0, limit);
  let sent = 0;
  let gone = 0;
  let failed = 0;
  for (const r of batch) {
    const res = await sendPush(r.endpoint, v);
    const day = new Date(nowMs + r.tz * 60_000).toISOString().slice(0, 10);
    if (res === "gone") {
      await db.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(r.endpoint).run();
      gone++;
    } else if (res === "ok") {
      await db.prepare("UPDATE push_subs SET last_day = ?, fails = 0 WHERE endpoint = ?").bind(day, r.endpoint).run();
      sent++;
    } else {
      // A failed send does NOT use up the day: it is tried again on the next run. After 3 failures in a row
      // it waits until tomorrow, and a subscription the push service has refused for 14 days is dropped.
      failed++;
      const fails = r.fails + 1;
      if (res === "bad" && fails >= 14) {
        await db.prepare("DELETE FROM push_subs WHERE endpoint = ?").bind(r.endpoint).run();
        gone++;
      } else {
        await db.prepare("UPDATE push_subs SET fails = ?, last_day = ? WHERE endpoint = ?").bind(fails, fails >= 3 ? day : r.last_day, r.endpoint).run();
      }
    }
  }
  return { sent, gone, failed, remaining: due.length - batch.length, subscribers: all.length };
}
