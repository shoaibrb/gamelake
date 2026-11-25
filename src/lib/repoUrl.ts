/**
 * A game submission's source code link must be a public repository on a known code host,
 * not a profile, a release download or a site of the maker's own (people sent those to get
 * a link). Shared by the form and /api/submissions; no imports so the API can use it.
 */
const HOSTS: Record<string, { min: number; deny: RegExp }> = {
  "github.com": { min: 2, deny: /^(orgs|users|settings|marketplace|topics|sponsors|features|login|about|explore|search|apps)$/i },
  "gitlab.com": { min: 2, deny: /^(users|explore|dashboard|help|-)$/i },
  "codeberg.org": { min: 2, deny: /^(user|explore|org|-)$/i },
  "bitbucket.org": { min: 2, deny: /^(account|dashboard|product|-)$/i },
};
const SEG = /^[A-Za-z0-9_.-]{1,100}$/;

export type Repo = { url: string; host: string; owner: string; name: string };

/** The repository a link points at (trimmed to owner/name), or null when it isn't one. */
export function repoOf(raw: unknown): Repo | null {
  if (typeof raw !== "string") return null;
  const v = raw.trim();
  if (!v || v.length > 300) return null;
  let u: URL;
  try {
    u = new URL(v);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" || u.username || u.password) return null;
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  const rule = HOSTS[host];
  if (!rule) return null;
  const parts = u.pathname.split("/").filter(Boolean);
  if (parts.length < rule.min) return null;
  const [owner, nameRaw] = parts;
  const name = nameRaw.replace(/\.git$/i, "");
  if (!SEG.test(owner) || !SEG.test(name) || rule.deny.test(owner) || name === "." || name === "..") return null;
  // a .zip or a release download is not the code people can read
  if (/\.(zip|rar|7z|tar|gz|tgz)$/i.test(u.pathname)) return null;
  return { url: `https://${host}/${owner}/${name}`, host, owner, name };
}
