/**
 * Who stands behind the guides. The people, their links and which guides they wrote or reviewed are kept in Admin › Authors
 * (D1 `settings` key `authors`) and read by every build into src/data/authors.json (scripts/indexing/pull.mjs); see
 * src/lib/authorsData.ts. Every author has a page on GameLake (/authors/<id>/) and the bylines link there; their own site
 * and profiles are on that page (schema.org sameAs). Roles: written and playtested (every language), reviewed and translated
 * (per page language); no editor since 30 Nov 2026. Guides without an entry of their own use the defaults ("Written by Shoaib Anjum").
 */
import raw from "@/data/authors.json";
import { authorPath, cleanAuthors, creditOf, pageCredit, sameAsOf, type Author, type PageCredit } from "@/lib/authorsData";

export const authorsData = cleanAuthors(raw);

export type Person = { id: string; name: string; path: string; sameAs: string[]; author: Author };

const personOf = (id: string): Person | null => {
  const a = authorsData.people[id];
  return a ? { id, name: a.name, path: authorPath(id), sameAs: sameAsOf(a), author: a } : null;
};

export type Credits = PageCredit<Person>;

/** The people on one page of a guide: its English slug, and the page's language (reviewers and translators show only on theirs). */
export function creditsFor(englishSlug: string, locale: string = "en"): Credits {
  const c = pageCredit(creditOf(authorsData, englishSlug), locale);
  const pick = (ids: string[]) => ids.map(personOf).filter((p): p is Person => !!p);
  return { written: pick(c.written), reviewed: pick(c.reviewed), playtested: pick(c.playtested), translated: pick(c.translated) };
}

/** Everyone with a page: people credited on at least one guide (directly or through the defaults). */
export function authorIds(): string[] {
  return Object.keys(authorsData.people);
}

export function authorById(id: string): Person | null {
  return personOf(id);
}
