/**
 * Who stands behind the guides. The people, their links and which guides they wrote or edited are kept in Admin › Authors
 * (D1 `settings` key `authors`) and read by every build into src/data/authors.json (scripts/indexing/pull.mjs); see
 * src/lib/authorsData.ts. Every author has a page on GameLake (/authors/<id>/) and the bylines link there; their own site
 * and profiles are on that page (schema.org sameAs). Roles: written, reviewed, edited, and translated per language.
 * Guides without an entry of their own use the defaults
 * ("Edited by Shoaib Anjum" at first).
 */
import raw from "@/data/authors.json";
import { authorPath, cleanAuthors, creditOf, sameAsOf, type Author, type TranslationLocale } from "@/lib/authorsData";

export const authorsData = cleanAuthors(raw);

export type Person = { id: string; name: string; path: string; sameAs: string[]; author: Author };

const personOf = (id: string): Person | null => {
  const a = authorsData.people[id];
  return a ? { id, name: a.name, path: authorPath(id), sameAs: sameAsOf(a), author: a } : null;
};

export type Credits = { written: Person[]; reviewed: Person[]; edited: Person[]; translated: Person[] };

/** The people on one page of a guide: its English slug, and the page's language (translators show only on their language). */
export function creditsFor(englishSlug: string, locale: string = "en"): Credits {
  const c = creditOf(authorsData, englishSlug);
  const pick = (ids: string[] | undefined) => (ids ?? []).map(personOf).filter((p): p is Person => !!p);
  return { written: pick(c.written), reviewed: pick(c.reviewed), edited: pick(c.edited), translated: pick(c.translated[locale as TranslationLocale]) };
}

/** Everyone with a page: people credited on at least one guide (directly or through the defaults). */
export function authorIds(): string[] {
  return Object.keys(authorsData.people);
}

export function authorById(id: string): Person | null {
  return personOf(id);
}
