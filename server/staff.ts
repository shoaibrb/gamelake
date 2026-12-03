/**
 * Who may use the admin portal, and for what.
 *
 * Owners are the usernames in the ADMIN_USERNAMES setting: they can do everything and can't be changed
 * from the portal. Everyone else on the team is a row in `staff` (an admin or a moderator) with a list of
 * permissions. The API checks the permission on every admin request, and the /admin page itself is only
 * served to owners and staff (functions/admin/_middleware.ts).
 *
 * "export" is not a section: it allows taking data out of the admin (report PDFs and CSVs, printing a chat case file,
 * sponsor report PDFs and share links). Shoaib, 21 Nov 2026: off for everyone unless an owner ticks it for that person;
 * no role preset includes it, and without it the admin hides those buttons and prints blank.
 *
 * "accounts" (23 Nov 2026, Shoaib: owners can change passwords, edit scores and give rewards/badges) is the same kind: owners
 * have it, nobody else unless an owner ticks it. It opens the account tools in a player's drawer (one-time password link,
 * score edits, XP, badges, rewards), every use written to `admin_log`. Its API paths sit under players/ and check it again.
 */

export const PERMS = ["overview", "players", "scores", "developers", "contributions", "ads", "sponsors", "staff", "health", "moderation", "mail", "home", "support", "export", "accounts", "notices", "seo"] as const;
export type Perm = (typeof PERMS)[number];
export type Role = "owner" | "admin" | "moderator";
export type Staff = { role: Role; perms: Perm[] };

export const STAFF_SCHEMA = `CREATE TABLE IF NOT EXISTS staff (
    user_id TEXT PRIMARY KEY,
    role TEXT NOT NULL,
    perms TEXT NOT NULL,
    created_by TEXT,
    created_at INTEGER NOT NULL
  )`;

export function ownerNames(setting: string | undefined): string[] {
  return (setting ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Owner names can't be taken by anyone else (4 Dec 2026 security audit): owner rights come from the username alone,
 * so a name listed in ADMIN_USERNAMES that nobody had registered yet (a second owner, a typo, a renamed account)
 * would have made whoever signed up with it an owner. Every way of getting a username checks this.
 */
export const isOwnerName = (setting: string | undefined, name: string) => ownerNames(setting).includes(name.toLowerCase());

/**
 * How long a sign-in lasts (4 Dec 2026 security audit: sessions never expired, so a token copied once worked for good).
 * An account's session ends after `ACCOUNT_SESSION_S`; guests keep theirs (a guest's session IS their progress and they
 * have no password to sign back in with). Team rights need a sign-in from the last `STAFF_SESSION_S`: an older session
 * still plays, but the admin and its API treat it as an ordinary player until they sign in again.
 */
export const ACCOUNT_SESSION_S = 180 * 86400;
export const STAFF_SESSION_S = 30 * 86400;
/** The oldest session start an account may still use (seconds). */
export const sessionCutoff = () => Math.floor(Date.now() / 1000) - ACCOUNT_SESSION_S;

export function cleanPerms(raw: unknown): Perm[] {
  if (!Array.isArray(raw)) return [];
  return PERMS.filter((p) => raw.includes(p));
}

export const cleanRole = (raw: unknown): "admin" | "moderator" | null => (raw === "admin" || raw === "moderator" ? raw : null);

/** The person's place on the team, or null for an ordinary player. Banned or unclaimed accounts never count. */
export async function staffFor(
  db: D1Database,
  ownersSetting: string | undefined,
  user: { id: string; username: string | null; banned?: number; sess_at?: number },
): Promise<Staff | null> {
  if (!user.username || user.banned) return null;
  // `sess_at` = when the asking session signed in (left out when checking someone else, or right after a sign-in)
  if (typeof user.sess_at === "number" && user.sess_at < Math.floor(Date.now() / 1000) - STAFF_SESSION_S) return null;
  if (ownerNames(ownersSetting).includes(user.username.toLowerCase())) return { role: "owner", perms: [...PERMS] };
  const row = await db
    .prepare("SELECT role, perms FROM staff WHERE user_id = ?")
    .bind(user.id)
    .first<{ role: string; perms: string }>()
    .catch(() => null);
  if (!row) return null;
  const role = cleanRole(row.role);
  if (!role) return null;
  let perms: Perm[] = [];
  try {
    perms = cleanPerms(JSON.parse(row.perms));
  } catch {
    perms = [];
  }
  return { role, perms };
}

/** The admin API path (after "admin/") → the permission it needs; null for paths every staff member may use. */
export function permFor(path: string): Perm | null {
  if (path === "stats" || path === "insights" || path.startsWith("insights/") || path === "people" || path === "person") return "overview";
  if (path.startsWith("players")) return "players";
  if (path.startsWith("scores")) return "scores";
  if (path.startsWith("submissions") || path.startsWith("embeds")) return "developers";
  if (path.startsWith("contributions")) return "contributions";
  if (path.startsWith("ads")) return "ads";
  if (path.startsWith("sponsors")) return "sponsors";
  if (path.startsWith("staff")) return "staff";
  if (path === "health" || path.startsWith("health/")) return "health";
  if (path === "moderation" || path.startsWith("moderation/")) return "moderation";
  if (path === "mail" || path.startsWith("mail/")) return "mail";
  if (path === "wall" || path === "rows" || path === "featured") return "home";
  if (path === "support" || path.startsWith("support/")) return "support";
  if (path === "notices" || path.startsWith("notices/")) return "notices";
  // Search indexing (the index plan), guide authors and guide dates
  if (path === "indexing" || path.startsWith("indexing/") || path === "authors" || path.startsWith("authors/")) return "seo";
  if (path === "guide-dates" || path.startsWith("guide-dates/")) return "seo";
  return null;
}
