/**
 * Names for Hops' runners. On a floor he fills they look like anyone else's (Shoaib, 22 Nov 2026: "bot" next to every name makes
 * a room feel empty and solo players leave); only a party room made by friends marks his seats with " · bot".
 */
export const BOT_NAMES = [
  "Mika", "zayn.k", "luna_x", "noodle77", "Aiden", "domino_k", "Hana", "Leo_V", "sunny", "Ava", "Kenji", "topple77", "Nora", "Rafa",
  "pixelpip", "Tess", "juno.x", "Theo", "mochi", "Sami", "Ivy", "Luca", "Ellie", "Priya", "Max", "Yuki", "Zoe", "Ben", "Lina", "Jay", "Mia",
  "Kai", "Ruby", "Finn", "Sofia", "Emre", "Lars", "Elif", "Noah", "Isla", "blockhead", "Marco", "Hugo", "kiki", "Nadia", "Oskar", "Lea",
  "Tomás", "Guest 4128", "Guest 5096", "Guest 8340", "skipper", "Rin", "Dani", "Jonas", "Amira", "Ji-woo", "Sota", "Ana", "Joaquín",
];

/** `n` different names, picked with `rand`. */
export function botNames(rand: () => number, n: number): string[] {
  const pool = [...BOT_NAMES];
  const out: string[] = [];
  for (let i = 0; i < n && pool.length; i++) out.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
  return out;
}
