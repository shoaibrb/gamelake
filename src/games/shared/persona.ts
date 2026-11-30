/**
 * Filler players' looks (Shoaib, 29 Nov 2026): a name per country, a flair code by level and a flag. Shared by the tables
 * Worker (tables/src/persona.ts) and games that seat a disguised rival in the browser (Street Football), so a rival looks
 * the same wherever it plays. Pure: no browser or Worker APIs.
 */
type Rand = () => number;

/** Flags fillers wear first (people from the places the site's players come from), then the player's own country. */
const FLAGS: [string, number][] = [
  ["US", 22], ["GB", 12], ["AU", 7], ["CA", 7], ["DE", 7], ["FR", 6], ["NL", 5], ["SE", 4], ["ES", 5], ["IT", 5], ["PL", 4],
  ["IE", 3], ["BE", 3], ["DK", 2], ["NO", 2], ["FI", 2], ["AT", 2], ["CH", 2], ["PT", 3], ["NZ", 2],
];
/** A country that never gets a flag here (the site's content rule). */
const NO_FLAG = new Set(["IL"]);

/** Ordinary names and handles per country (no brands, nothing rude, the content rules). */
const NAMES: Record<string, string[]> = {
  en: [
    "Jake", "Emily", "Tyler_M", "Hannah", "Ryan", "Chloe", "Ethan", "Olivia", "Mason", "Grace", "Liam", "Abby", "Connor", "Megan", "Logan", "Lily",
    "jdawg", "katie.b", "sam_plays", "mattyp", "bella22", "Ollie", "Harry", "Amelia", "Jack", "Poppy", "Charlie", "Freya", "Callum", "Isla",
    "Josh", "Ellie", "Lachlan", "Mia", "Cooper", "Zara", "noodle_jr", "dannyboy", "the_real_tom", "Sophie", "Ben", "Ruby", "Max", "Evie",
    "Nate", "Ava", "Dylan", "Kayla", "Brody", "Maddie", "Guest 4821", "Guest 7330", "Guest 2096", "Guest 9154", "Guest 6612",
  ],
  DE: ["Lukas", "Lena", "Jonas", "Mia", "Felix", "Hannah", "Leon", "Emma", "Paul", "Marie", "Finn", "Lea", "Tim_K", "julez", "Moritz", "Nele"],
  AT: ["Lukas", "Anna", "Tobias", "Lena", "Florian", "Sarah", "Jakob", "Laura"],
  CH: ["Noah", "Lara", "Luca", "Elin", "Nico", "Lina", "Jan", "Alina"],
  FR: ["Lucas", "Chloé", "Hugo", "Léa", "Louis", "Manon", "Nathan", "Camille", "Théo", "Inès", "Jules", "Clara", "maxou", "lulu_m"],
  BE: ["Arthur", "Louise", "Victor", "Lotte", "Mathis", "Elise", "Wout", "Noor"],
  NL: ["Daan", "Sanne", "Sem", "Fleur", "Bram", "Lotte", "Thijs", "Eva", "Jesse", "Anouk", "Ruben", "Lisa", "joost", "milou"],
  SE: ["Oscar", "Elsa", "William", "Alva", "Hugo", "Ebba", "Lucas", "Saga", "Elias", "Wilma", "Nils", "Ida"],
  DK: ["Mads", "Freja", "Oliver", "Ida", "Magnus", "Laura", "Emil", "Clara"],
  NO: ["Jakob", "Nora", "Emil", "Ingrid", "Henrik", "Sofie", "Sander", "Thea"],
  FI: ["Eetu", "Aino", "Leo", "Venla", "Onni", "Helmi", "Elias", "Ella"],
  ES: ["Pablo", "Lucía", "Hugo", "Martina", "Álvaro", "Sofía", "Javi", "Paula", "Diego", "Carla", "Mario", "Sara", "dani_g", "nachete"],
  IT: ["Marco", "Giulia", "Luca", "Sofia", "Matteo", "Chiara", "Andrea", "Alice", "Lorenzo", "Martina", "Davide", "Sara", "fede_92"],
  PT: ["João", "Beatriz", "Tiago", "Inês", "Rodrigo", "Mariana", "Diogo", "Carolina"],
  PL: ["Kuba", "Zuzia", "Kacper", "Julia", "Bartek", "Ola", "Mateusz", "Wiktoria", "Szymon", "Natalia", "kubus", "Michał"],
  BR: ["Gabriel", "Ana", "Pedro", "Júlia", "Lucas", "Larissa", "Matheus", "Bia", "Rafa", "Camila", "gui_br", "Duda"],
  TR: ["Emre", "Elif", "Mert", "Zeynep", "Can", "Ece", "Burak", "Defne", "Kerem", "Ayşe", "Arda", "Selin", "efe_07"],
  JP: ["Haruto", "Yui", "Sota", "Hina", "Ren", "Mio", "Yuto", "Sakura", "kenta", "aoi_", "Riku", "Nana"],
  KR: ["Minjun", "Seoyeon", "Jiho", "Hayun", "Dohyun", "Jiwoo", "Seojun", "Yuna", "hyuk", "minji_"],
  MX: ["Santiago", "Valentina", "Mateo", "Ximena", "Diego", "Regina", "Emiliano", "Fer"],
  IN: ["Arjun", "Ananya", "Rohan", "Priya", "Aditya", "Isha", "Kabir", "Sneha"],
  PK: ["Ali", "Ayesha", "Hamza", "Fatima", "Usman", "Zainab", "Bilal", "Hira"],
};
const ENGLISH = new Set(["US", "GB", "AU", "CA", "IE", "NZ"]);

/** Avatars and frames by the level that unlocks them (as in src/lib/rewards.ts). */
const AVATARS: [string, number][] = [["letter", 0], ["blob", 0], ["bot", 0], ["cat", 0], ["ghost", 3], ["astro", 8], ["fox", 12], ["dragon", 16], ["octo", 22]];
const FRAMES: [string, number][] = [["none", 0], ["leaf", 4], ["rose", 6], ["sky", 9], ["violet", 13], ["aurora", 20]];

const pickW = <T>(rand: Rand, list: [T, number][]): T => {
  let r = rand() * list.reduce((n, [, w]) => n + w, 0);
  for (const [v, w] of list) if ((r -= w) < 0) return v;
  return list[list.length - 1][0];
};
const pick = <T>(rand: Rand, list: readonly T[]): T => list[Math.floor(rand() * list.length) % list.length];

/** What a filler shows: a name, a flair code (frame~title~avatar), a level, a flag. */
export type Persona = { name: string; hat: string; level: number; cc: string };

/**
 * A new filler. `near`: the country of the person they'll play (a filler from there one time in three, the second
 * priority Shoaib asked for); `taken`: names already at the table.
 */
export function persona(rand: Rand, near?: string | null, taken: string[] = [], lv?: number): Persona {
  const home = near && !NO_FLAG.has(near) && /^[A-Z]{2}$/.test(near) && rand() < 0.33 ? near : pickW(rand, FLAGS);
  const pool = ENGLISH.has(home) || !NAMES[home] ? NAMES.en : rand() < 0.75 ? NAMES[home] : NAMES.en;
  let name = pick(rand, pool);
  for (let k = 0; k < 6 && taken.includes(name); k++) name = pick(rand, pool);
  if (taken.includes(name)) name = `${name}${2 + Math.floor(rand() * 97)}`;
  // most people at a table are early levels; a few have played a lot
  const level = lv ?? Math.max(1, Math.min(34, Math.round(1 + rand() * rand() * 30 + (rand() < 0.08 ? 12 : 0))));
  // what they could have unlocked by that level (src/lib/rewards.ts, by level only; kept here so the Worker doesn't load it)
  const can = (list: [string, number][]) => list.filter(([, lv]) => lv <= level).map(([id]) => id);
  const avatar = rand() < 0.35 ? "letter" : pick(rand, can(AVATARS));
  const frame = rand() < 0.45 ? "none" : pick(rand, can(FRAMES));
  return { name, hat: `${frame}~none~${avatar}`, level, cc: home };
}

export { BAND_LEVELS, MEDIUM_BAND, bandOfLevel, levelIn, moveLevel, bandOf, levelForPick, type Band, type FillPick } from "./band";
