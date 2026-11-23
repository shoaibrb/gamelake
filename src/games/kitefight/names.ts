/**
 * Names for Hops' kites. In a sky he fills they look like anyone else's (Shoaib, 22 Nov 2026: "bot" next to every name
 * makes a room feel empty and solo players leave); only a party room made by friends marks his seats with " · bot".
 */
export const BOT_NAMES = [
  "Mika", "zayn.k", "skylark", "noodle77", "Aiden", "lil_kite", "Hana", "Leo_V", "sunnyside", "Ava", "Kenji", "breezy", "Nora", "Rafa",
  "pixelpip", "Tess", "juno.x", "Theo", "mochi", "Sami", "Ivy", "Luca", "Ellie", "Priya", "Max", "Yuki", "Zoe", "Ben", "Lina", "Jay", "Mia",
  "Kai", "Ruby", "Finn", "Sofia", "Emre", "Lars", "Elif", "Noah", "Isla", "sky_lord", "Marco", "Hugo", "kiki", "Nadia", "Oskar", "Lea",
  "Tomás", "Guest 3917", "Guest 6204", "Guest 7751", "windy", "Rin", "Dani", "Jonas", "Amira", "Seo-yeon", "Haruto", "Ana", "Joaquín",
];

/** `n` different names, picked with `rand`. */
export function botNames(rand: () => number, n: number): string[] {
  const pool = [...BOT_NAMES];
  const out: string[] = [];
  for (let i = 0; i < n && pool.length; i++) out.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
  return out;
}
