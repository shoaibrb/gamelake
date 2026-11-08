/**
 * Contributions: what visitors send from the Contribute page and the "Report a problem" button on game pages
 * (translation votes and fixes, bugs, game ideas, corrections, ideas). Staff review them in /admin › Contributions.
 *
 * A translation fix is never applied automatically: staff approve it, it joins an export list, and it is put into
 * the locale files by hand and deployed. `user_id` links a contribution to a signed-in account for the Thank-you wall.
 */

export const CONTRIBUTION_KINDS = new Set(["translation", "bug", "game_idea", "idea", "correction"]);
export const CONTRIBUTION_STATUSES = new Set(["new", "progress", "done", "declined"]);

export const CONTRIBUTION_SCHEMA = [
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
