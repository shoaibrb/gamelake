/**
 * Guide authors (Shoaib, 27 Nov 2026): kept in D1 `settings` key `authors`, edited in Admin › Authors, read by every build
 * through /api/sitedata (scripts/indexing/pull.mjs → src/data/authors.json). Each person gets a page on GameLake
 * (/authors/<id>/) that links out to their own site and profiles (schema.org `sameAs`); bylines link to that page.
 * Pure: shared by the API (server/authors.ts) and the site (src/content/authors.ts), so both clean the data the same way.
 */
export type AuthorLinks = { website: string; linkedin: string; x: string; other: string[] };
export type Author = {
  name: string;
  /** One line under the name: "Founder and editor", "Chess coach" … */
  role: string;
  /** A short paragraph in English (the author page is English). */
  bio: string;
  /** "/api/author-photo/<id>?v=<time>" or "" (initials instead). */
  photo: string;
  links: AuthorLinks;
  /** What they know well (schema.org knowsAbout), a few words each. */
  knows: string[];
  /** Plays the games through when reviewing: their reviews read "Reviewed and playtested by" (Shoaib, 30 Nov 2026). */
  playtests: boolean;
};
/**
 * The roles on a guide, in byline order: Written by > Reviewed by > Translated by. `translated` is per page language (the English
 * guide has none). There is no Editor role (Shoaib, 30 Nov 2026: it adds the least trust and nobody holds it).
 */
export type Role = "written" | "reviewed";
export const ROLES: Role[] = ["written", "reviewed"];
/** The languages a guide can be translated into (all but English; kept in step with src/lib/i18n.ts). */
export const TRANSLATION_LOCALES = ["es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv", "ja", "ko"] as const;
export type TranslationLocale = (typeof TRANSLATION_LOCALES)[number];
export type Credit = { written: string[]; reviewed: string[]; translated: Partial<Record<TranslationLocale, string[]>> };
export const emptyCredit = (): Credit => ({ written: [], reviewed: [], translated: {} });
/** Nobody named in any role. */
export const isEmptyCredit = (c: Credit) => !c.written.length && !c.reviewed.length && !Object.values(c.translated).some((v) => v?.length);
/** Every person named anywhere in a credit. */
export const peopleIn = (c: Credit) => [...new Set([...c.written, ...c.reviewed, ...Object.values(c.translated).flatMap((v) => v ?? [])])];
export type AuthorsData = {
  v: 1;
  people: Record<string, Author>;
  /** Per guide, by its ENGLISH slug (translations follow it). */
  credits: Record<string, Credit>;
  /** Guides with no entry of their own. */
  defaults: Credit;
};

export const AUTHOR_LIMITS = { people: 40, name: 60, role: 80, bio: 900, link: 200, other: 4, knows: 8, know: 40, credits: 2000, perGuide: 4 } as const;

export const isAuthorId = (x: unknown): x is string => typeof x === "string" && x.length <= 40 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
export const isGuideSlug = (x: unknown): x is string => typeof x === "string" && x.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);

/** "Ana María López" → "ana-maria-lopez" (for a new author's id; ASCII only). */
export function authorIdFor(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40)
    .replace(/-$/, "");
}

const text = (x: unknown, max: number) => (typeof x === "string" ? x.replace(/[\u0000-\u0008\u000b-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max) : "");
const para = (x: unknown, max: number) =>
  typeof x === "string"
    ? x
        .replace(/[\u0000-\u0008\u000b-\u001f\u007f<>]/g, "")
        .replace(/[ \t]+/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
        .slice(0, max)
    : "";

/** An https address on a public host, or "". */
export function cleanUrl(x: unknown, host?: RegExp): string {
  if (typeof x !== "string" || x.length > AUTHOR_LIMITS.link) return "";
  try {
    const u = new URL(x.trim());
    if (u.protocol !== "https:" || u.username || u.password || !u.hostname.includes(".")) return "";
    if (host && !host.test(u.hostname)) return "";
    return u.toString();
  } catch {
    return "";
  }
}

const PHOTO = /^\/api\/author-photo\/[a-z0-9-]{1,40}\?v=\d{1,12}$/;

export function cleanAuthor(raw: unknown): Author | null {
  if (!raw || typeof raw !== "object") return null;
  const a = raw as Record<string, unknown>;
  const name = text(a.name, AUTHOR_LIMITS.name);
  if (!name) return null;
  const l = (a.links && typeof a.links === "object" ? a.links : {}) as Record<string, unknown>;
  const other = Array.isArray(l.other) ? l.other.map((u) => cleanUrl(u)).filter(Boolean).slice(0, AUTHOR_LIMITS.other) : [];
  return {
    name,
    role: text(a.role, AUTHOR_LIMITS.role),
    bio: para(a.bio, AUTHOR_LIMITS.bio),
    photo: typeof a.photo === "string" && PHOTO.test(a.photo) ? a.photo : "",
    links: {
      website: cleanUrl(l.website),
      linkedin: cleanUrl(l.linkedin, /(^|\.)linkedin\.com$/),
      x: cleanUrl(l.x, /(^|\.)(x|twitter)\.com$/),
      other: [...new Set(other)],
    },
    knows: Array.isArray(a.knows) ? [...new Set(a.knows.map((k) => text(k, AUTHOR_LIMITS.know)).filter(Boolean))].slice(0, AUTHOR_LIMITS.knows) : [],
    playtests: a.playtests === true,
  };
}

function cleanCredit(raw: unknown, people: Record<string, Author>): Credit {
  const c = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const ids = (x: unknown) => (Array.isArray(x) ? [...new Set(x.filter((i): i is string => isAuthorId(i) && !!people[i]))].slice(0, AUTHOR_LIMITS.perGuide) : []);
  const tr = (c.translated && typeof c.translated === "object" ? c.translated : {}) as Record<string, unknown>;
  const translated: Credit["translated"] = {};
  for (const l of TRANSLATION_LOCALES) {
    const v = ids(tr[l]);
    if (v.length) translated[l] = v;
  }
  // Data saved before the Editor role went (30 Nov 2026) may still name editors: they count as writers.
  const list = (x: unknown) => (Array.isArray(x) ? x : []);
  return { written: ids([...list(c.written), ...list(c.edited)]), reviewed: ids(c.reviewed), translated };
}

/** Anything (the API's PUT body, the pulled JSON) → valid data; unknown people and guides are dropped. */
export function cleanAuthors(raw: unknown): AuthorsData {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const people: Record<string, Author> = {};
  const rp = (r.people && typeof r.people === "object" ? r.people : {}) as Record<string, unknown>;
  for (const [id, p] of Object.entries(rp).slice(0, AUTHOR_LIMITS.people)) {
    if (!isAuthorId(id)) continue;
    const a = cleanAuthor(p);
    if (a) people[id] = a;
  }
  const credits: Record<string, Credit> = {};
  const rc = (r.credits && typeof r.credits === "object" ? r.credits : {}) as Record<string, unknown>;
  for (const [slug, c] of Object.entries(rc).slice(0, AUTHOR_LIMITS.credits)) {
    if (!isGuideSlug(slug)) continue;
    const v = cleanCredit(c, people);
    if (!isEmptyCredit(v)) credits[slug] = v;
  }
  return { v: 1, people, credits, defaults: cleanCredit(r.defaults, people) };
}

/** Who wrote, reviewed and translated a guide (its English slug): its own entry, else the defaults. */
export function creditOf(data: AuthorsData, englishSlug: string): Credit {
  return data.credits[englishSlug] ?? data.defaults;
}

/** Every link to the person elsewhere (schema.org sameAs). */
export function sameAsOf(a: Author): string[] {
  return [a.links.website, a.links.linkedin, a.links.x, ...a.links.other].filter(Boolean);
}

export const authorPath = (id: string) => `/authors/${id}/`;

/** One part of a byline; `playtested` = reviewers who also play the game through. */
export type BylineKey = "written" | "playtested" | "reviewed" | "translated";
export const BYLINE_LABEL = { written: "writtenBy", playtested: "reviewedPlaytestedBy", reviewed: "reviewedBy", translated: "translatedBy" } as const;

/** A page's byline in order (Written by > Reviewed by > Translated by), empty parts left out. Shared by the guide page and the admin preview. */
export function bylineParts<T>(c: { written: T[]; reviewed: T[]; translated: T[] }, playtests: (who: T) => boolean): { key: BylineKey; people: T[] }[] {
  const parts: { key: BylineKey; people: T[] }[] = [
    { key: "written", people: c.written },
    { key: "playtested", people: c.reviewed.filter(playtests) },
    { key: "reviewed", people: c.reviewed.filter((p) => !playtests(p)) },
    { key: "translated", people: c.translated },
  ];
  return parts.filter((p) => p.people.length > 0);
}
