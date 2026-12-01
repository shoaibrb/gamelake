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
};
/**
 * The roles on a guide (Shoaib, 30 Nov 2026), in byline order: Written by > Reviewed by > Playtested by > Translated by.
 * Writing and playtesting count for every language (the guide is written once and the game is the same in every language);
 * reviewing and translating check the text, so they are per page language (`reviewed.en` is the English page; translations
 * have no English). Each person is credited only for what they did on that page, and someone in several roles gets one
 * combined credit ("Reviewed and translated by"): see `bylineParts`. There is no Editor role (Shoaib, 30 Nov 2026).
 * A page may name its own writer (Shoaib, 1 Dec 2026: `writtenOn`): it replaces the every-language writer on that page only.
 */
export type Role = "written" | "reviewed" | "playtested" | "translated";
export const ROLE_ORDER: Role[] = ["written", "reviewed", "playtested", "translated"];
/** Roles that count on every language of a guide. */
export const SHARED_ROLES = ["written", "playtested"] as const;
export type SharedRole = (typeof SHARED_ROLES)[number];
/** Roles named per page language (`written` there is the page's own writer, an exception to the shared one). */
export type PageRole = "written" | "reviewed" | "translated";
/** The page languages (kept in step with src/lib/i18n.ts). */
export const PAGE_LOCALES = ["en", "es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv", "ja", "ko"] as const;
export type PageLocale = (typeof PAGE_LOCALES)[number];
/** The languages a guide can be translated into (all but English). */
export const TRANSLATION_LOCALES = ["es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv", "ja", "ko"] as const;
export type TranslationLocale = (typeof TRANSLATION_LOCALES)[number];
export type Credit = {
  written: string[];
  /** A page's own writer, by page language: replaces `written` on that page only. */
  writtenOn: Partial<Record<PageLocale, string[]>>;
  playtested: string[];
  reviewed: Partial<Record<PageLocale, string[]>>;
  translated: Partial<Record<TranslationLocale, string[]>>;
};
export const emptyCredit = (): Credit => ({ written: [], writtenOn: {}, playtested: [], reviewed: {}, translated: {} });
const perPage = (c: Credit) => [...Object.values(c.writtenOn), ...Object.values(c.reviewed), ...Object.values(c.translated)].flatMap((v) => v ?? []);
/** Nobody named in any role. */
export const isEmptyCredit = (c: Credit) => !c.written.length && !c.playtested.length && !perPage(c).length;
/** Every person named anywhere in a credit. */
export const peopleIn = (c: Credit) => [...new Set([...c.written, ...c.playtested, ...perPage(c)])];
/** The people in one role on one page language. */
export function onPage(c: Credit, role: Role, locale: string): string[] {
  if (role === "written") return c.writtenOn[locale as PageLocale]?.length ? c.writtenOn[locale as PageLocale]! : c.written;
  if (role === "playtested") return c.playtested;
  if (role === "translated") return locale === "en" ? [] : (c.translated[locale as TranslationLocale] ?? []);
  return c.reviewed[locale as PageLocale] ?? [];
}
/** A page's own list for a per-page role (no fallback: a page with no writer of its own gives []). */
export function pageOwn(c: Credit, role: PageRole, locale: string): string[] {
  if (role === "written") return c.writtenOn[locale as PageLocale] ?? [];
  if (role === "translated") return locale === "en" ? [] : (c.translated[locale as TranslationLocale] ?? []);
  return c.reviewed[locale as PageLocale] ?? [];
}

export type AuthorsData = {
  v: 1;
  people: Record<string, Author>;
  /** Per guide, by its ENGLISH slug (translations follow it). */
  credits: Record<string, Credit>;
  /** Guides with no entry of their own. */
  defaults: Credit;
  /**
   * Old page addresses → the person's id now (Shoaib, 1 Dec 2026: a name's spelling was fixed and the address kept the typo).
   * An id follows its name on every save (`followNames`); the old address 301s to the new one (scripts/indexing/redirects.mjs).
   */
  moved: Record<string, string>;
};

export const AUTHOR_LIMITS = { people: 40, name: 60, role: 80, bio: 900, link: 200, other: 4, knows: 8, know: 40, credits: 2000, perGuide: 4, moved: 200 } as const;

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
  };
}

function cleanCredit(raw: unknown, people: Record<string, Author>, legacyPlaytesters: Set<string>): Credit {
  const c = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const ids = (x: unknown) => (Array.isArray(x) ? [...new Set(x.filter((i): i is string => isAuthorId(i) && !!people[i]))].slice(0, AUTHOR_LIMITS.perGuide) : []);
  const byLocale = <L extends string>(x: unknown, locales: readonly L[]) => {
    const r = (x && typeof x === "object" && !Array.isArray(x) ? x : {}) as Record<string, unknown>;
    const out: Partial<Record<L, string[]>> = {};
    for (const l of locales) {
      const v = ids(r[l]);
      if (v.length) out[l] = v;
    }
    return out;
  };
  const list = (x: unknown) => (Array.isArray(x) ? x : []);
  // Data saved before 30 Nov 2026: `edited` counts as written; `reviewed` was one list for every language: it becomes the
  // English page's reviewers, and those whose profile said "Playtests the games" become the guide's playtesters.
  const legacy = Array.isArray(c.reviewed) ? ids(c.reviewed) : null;
  return {
    written: ids([...list(c.written), ...list(c.edited)]),
    writtenOn: byLocale(c.writtenOn, PAGE_LOCALES),
    playtested: legacy ? legacy.filter((i) => legacyPlaytesters.has(i)) : ids(c.playtested),
    reviewed: legacy ? (legacy.length ? { en: legacy } : {}) : byLocale(c.reviewed, PAGE_LOCALES),
    translated: byLocale(c.translated, TRANSLATION_LOCALES),
  };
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
  // the old per-person "Playtests the games" switch, read only to move old credits over (cleanCredit)
  const legacyPlaytesters = new Set(Object.entries(rp).filter(([, p]) => !!p && typeof p === "object" && (p as { playtests?: unknown }).playtests === true).map(([id]) => id));
  const credits: Record<string, Credit> = {};
  const rc = (r.credits && typeof r.credits === "object" ? r.credits : {}) as Record<string, unknown>;
  for (const [slug, c] of Object.entries(rc).slice(0, AUTHOR_LIMITS.credits)) {
    if (!isGuideSlug(slug)) continue;
    const v = cleanCredit(c, people, legacyPlaytesters);
    if (!isEmptyCredit(v)) credits[slug] = v;
  }
  // old addresses: only to someone still here, never one that is a live page itself
  const moved: Record<string, string> = {};
  const rm = (r.moved && typeof r.moved === "object" && !Array.isArray(r.moved) ? r.moved : {}) as Record<string, unknown>;
  for (const [from, to] of Object.entries(rm).slice(0, AUTHOR_LIMITS.moved))
    if (isAuthorId(from) && isAuthorId(to) && people[to] && !people[from]) moved[from] = to;
  return { v: 1, people, credits, defaults: cleanCredit(r.defaults, people, legacyPlaytesters), moved };
}

/** A credit with every id run through `to`. */
function renameCredit(c: Credit, to: (id: string) => string): Credit {
  const each = <T extends Partial<Record<string, string[]>>>(o: T): T => Object.fromEntries(Object.entries(o).map(([l, v]) => [l, [...new Set((v ?? []).map(to))]])) as T;
  return {
    written: [...new Set(c.written.map(to))],
    writtenOn: each(c.writtenOn),
    playtested: [...new Set(c.playtested.map(to))],
    reviewed: each(c.reviewed),
    translated: each(c.translated),
  };
}

/**
 * Every id follows its person's name ("Nizar Zafron" renamed "Nizar Zefrane" → /authors/nizar-zefrane/), so a spelling fix
 * reaches the address too. `published` = ids that have had a live page (the saved data's people and old addresses): only those
 * leave a redirect behind; a person added and renamed before the first save just takes the new id. Two people with one name
 * get -2, -3 … Pure; the server moves the photos (`renames`).
 */
export function followNames(data: AuthorsData, published: Set<string>): { data: AuthorsData; renames: [string, string][] } {
  const ids = Object.keys(data.people);
  const taken = new Set<string>();
  const map = new Map<string, string>();
  // people whose id already matches their name keep it first, so a rename never takes someone else's address
  const wants = (id: string) => authorIdFor(data.people[id]!.name) || id;
  for (const id of ids) if (wants(id) === id) taken.add(id), map.set(id, id);
  for (const id of ids) {
    if (map.has(id)) continue;
    const base = wants(id);
    let nid = base;
    for (let i = 2; taken.has(nid); i++) nid = `${base.slice(0, 37)}-${i}`;
    taken.add(nid);
    map.set(id, nid);
  }
  const renames = [...map].filter(([a, b]) => a !== b);
  if (!renames.length) return { data, renames };
  const to = (id: string) => map.get(id) ?? id;
  const people: Record<string, Author> = {};
  for (const id of ids) {
    const p = data.people[id]!;
    const nid = to(id);
    people[nid] = nid !== id && p.photo ? { ...p, photo: p.photo.replace(`/api/author-photo/${id}?`, `/api/author-photo/${nid}?`) } : p;
  }
  const moved: Record<string, string> = {};
  for (const [from, was] of Object.entries(data.moved)) moved[from] = to(was);
  for (const [a, b] of renames) if (published.has(a)) moved[a] = b;
  for (const k of Object.keys(moved)) if (people[k] || moved[k] === k) delete moved[k];
  return {
    data: {
      ...data,
      people,
      credits: Object.fromEntries(Object.entries(data.credits).map(([k, c]) => [k, renameCredit(c, to)])),
      defaults: renameCredit(data.defaults, to),
      moved,
    },
    renames,
  };
}

/** Who wrote, reviewed, playtested and translated a guide (its English slug): its own entry, else the defaults. */
export function creditOf(data: AuthorsData, englishSlug: string): Credit {
  return data.credits[englishSlug] ?? data.defaults;
}

/** Every link to the person elsewhere (schema.org sameAs). */
export function sameAsOf(a: Author): string[] {
  return [a.links.website, a.links.linkedin, a.links.x, ...a.links.other].filter(Boolean);
}

export const authorPath = (id: string) => `/authors/${id}/`;

/** The people in each role on one page, in any form (ids, people). */
export type PageCredit<T> = Record<Role, T[]>;

/** One page's credit from the stored one (ids). */
export const pageCredit = (c: Credit, locale: string): PageCredit<string> =>
  Object.fromEntries(ROLE_ORDER.map((r) => [r, onPage(c, r, locale)])) as PageCredit<string>;

/**
 * A page's byline: one part per set of roles, each person once ("Reviewed and translated by Niyaz"), parts in role order
 * (by each part's first role), empty roles left out. Shared by the guide page and the admin preview.
 */
export function bylineParts<T>(c: PageCredit<T>, idOf: (who: T) => string): { roles: Role[]; people: T[] }[] {
  const rolesOf = new Map<string, { who: T; roles: Role[] }>();
  for (const role of ROLE_ORDER)
    for (const who of c[role]) {
      const id = idOf(who);
      const e = rolesOf.get(id) ?? { who, roles: [] };
      if (!e.roles.includes(role)) e.roles.push(role);
      rolesOf.set(id, e);
    }
  const parts = new Map<string, { roles: Role[]; people: T[] }>();
  for (const { who, roles } of rolesOf.values()) {
    const key = roles.join("+");
    const p = parts.get(key) ?? { roles, people: [] };
    p.people.push(who);
    parts.set(key, p);
  }
  const rank = (roles: Role[]) => roles.map((r) => ROLE_ORDER.indexOf(r));
  return [...parts.values()].sort((a, b) => {
    const x = rank(a.roles), y = rank(b.roles);
    for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i];
    return x.length - y.length;
  });
}
