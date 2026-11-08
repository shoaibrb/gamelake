/**
 * Who stands behind the guides. Every guide is "Edited by" the site editor unless it has its own entry in
 * `credits` (keyed by the ENGLISH slug, so translations follow). To credit someone for one guide, add a
 * person to `people` and a line to `credits`:
 *
 *   "some-guide": { written: ["jane"] }              // Written by Jane (the editor line is kept)
 *   "other-guide": { written: ["jane"], edited: [] } // Written by Jane, no editor line
 *   "third-guide": { edited: ["jane", "shoaib"] }    // Edited by Jane and Shoaib
 */
export type Person = { name: string; url: string; sameAs?: string[] };

export const people: Record<string, Person> = {
  shoaib: { name: "Shoaib Anjum", url: "https://shoaibanjum.com", sameAs: ["https://shoaibanjum.com"] },
};

/** Editors of every guide that has no entry of its own. */
const defaultEditors = ["shoaib"];

const credits: Record<string, { written?: string[]; edited?: string[] }> = {};

export function creditsFor(englishSlug: string): { written: Person[]; edited: Person[] } {
  const c = credits[englishSlug] ?? {};
  const pick = (ids: string[]) => ids.map((id) => people[id]).filter((p): p is Person => !!p);
  return { written: pick(c.written ?? []), edited: pick(c.edited ?? defaultEditors) };
}
