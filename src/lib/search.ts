/** Header live search: the shape of /search-index/<locale>.json and the matching rules. */

export type SearchGame = {
  /** Name in the page's language. */
  name: string;
  /** English name, so "minesweeper" still finds Buscaminas on /es/. */
  en: string;
  /** Its names in the other languages ("Plump", "Boerenbridge" for Oh Hell). */
  aka?: string;
  /** Set on a result found by one of its other names: the name that matched. */
  also?: string;
  slug: string;
  /** Game id (a variation page's parent game): warms its code when a finger lands on the row. */
  id?: string;
  /** Category name in the page's language. */
  cat: string;
  href: string;
  cover: string | null;
  daily?: 1;
};
export type SearchGuide = { title: string; game: string; href: string };
export type SearchIndex = { games: SearchGame[]; guides: SearchGuide[] };

/**
 * Lower case, no accents, Turkish dotted and dotless i folded to a plain i,
 * so "domino" finds "Dominó", "kizma" finds "Kızma" and "İ" or "I" both match "i".
 */
export function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .replace(/İ/g, "i")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * How well `q` (already folded) matches `text`: 0 = the text starts with it,
 * 1 = a word in it starts with it, 2 = it appears inside, -1 = no match.
 */
function rank(q: string, text: string): number {
  const t = fold(text);
  if (t.startsWith(q)) return 0;
  const at = t.indexOf(q);
  if (at < 0) {
    // "wordsearch" for "Word Search", "kreuzwortratsel" for "Kreuzworträtsel"
    const squashed = t.replace(/ /g, "");
    const sq = q.replace(/ /g, "");
    if (squashed.startsWith(sq)) return 1;
    return squashed.includes(sq) ? 2 : -1;
  }
  return t[at - 1] === " " ? 1 : 2;
}

function best(q: string, fields: string[]): number {
  let r = -1;
  for (const f of fields) {
    const x = rank(q, f);
    if (x >= 0 && (r < 0 || x < r)) r = x;
  }
  return r;
}

function sorted<T>(items: T[], q: string, fields: (x: T) => string[], label: (x: T) => string, max: number): T[] {
  return items
    .map((x, i) => ({ x, i, r: best(q, fields(x)) }))
    .filter((m) => m.r >= 0)
    .sort((a, b) => a.r - b.r || label(a.x).length - label(b.x).length || a.i - b.i)
    .slice(0, max)
    .map((m) => m.x);
}

/** Prefix matches first, then word starts, then anything inside. */
export function searchGames(index: SearchIndex, query: string, max = 8): SearchGame[] {
  const q = fold(query);
  if (!q) return [];
  const own = sorted(index.games, q, (g) => [g.name, g.slug, g.en], (g) => g.name, max);
  if (own.length >= max || q.length < 3) return own;
  // then games whose name in another language starts a word with it ("plump" → Oh Hell)
  const more: SearchGame[] = [];
  for (const g of index.games) {
    if (own.includes(g) || !g.aka) continue;
    const hit = g.aka.split(" · ").find((n) => { const r = rank(q, n); return r === 0 || r === 1; });
    // the name that matched is shown with the result, so "plump" visibly finds "Oh Hell (Plump)"
    if (hit) more.push({ ...g, also: hit });
  }
  return [...own, ...more].slice(0, max);
}

export function searchGuides(index: SearchIndex, query: string, max = 3): SearchGuide[] {
  const q = fold(query);
  if (q.length < 2) return [];
  return sorted(index.guides, q, (a) => [a.title, a.game], (a) => a.title, max);
}
