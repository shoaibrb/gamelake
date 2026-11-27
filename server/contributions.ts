/**
 * Player reports: what players send with "Report a problem" on game pages (a bug, a wrong translation or rule,
 * anything else). Staff read them in /admin › Player reports. The table keeps its old name and columns from the
 * Contribute page (removed 27 Nov 2026), so nothing had to move; `user_id` shows whose report it is.
 */

export const REPORT_KINDS = new Set(["bug", "correction", "other"]);
export const REPORT_STATUSES = new Set(["new", "progress", "done", "declined"]);

export const REPORT_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS contributions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    approved INTEGER NOT NULL DEFAULT 0,
    locale TEXT NOT NULL,
    target TEXT,
    ref TEXT,
    vote TEXT,
    text TEXT NOT NULL DEFAULT '',
    original TEXT,
    current_text TEXT,
    mode TEXT,
    email TEXT,
    user_id TEXT,
    device TEXT,
    page TEXT,
    assignee TEXT,
    note TEXT,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS contributions_kind ON contributions(kind, status, created_at)`,
  `CREATE INDEX IF NOT EXISTS contributions_user ON contributions(user_id)`,
];

/** "Android, Chrome" style summary from the User-Agent: enough to reproduce a bug, nothing identifying. */
export function deviceSummary(ua: string): string {
  const os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X|Macintosh/.test(ua) ? "macOS" : /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "Other";
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung Internet" : /Firefox\/|FxiOS/.test(ua) ? "Firefox" : /Chrome\/|CriOS/.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other";
  const mobile = /Mobi|iPhone|Android.+Mobile/.test(ua) ? "phone" : /iPad|Tablet|Android(?!.*Mobile)/.test(ua) ? "tablet" : "desktop";
  const app = /; wv\)|GameLakeApp/.test(ua) ? ", app" : "";
  return `${os}, ${browser}, ${mobile}${app}`;
}
