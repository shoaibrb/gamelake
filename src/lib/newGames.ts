/**
 * When each recent game went live (UTC day), for the home page's New tag and its "New on GameLake" row.
 * Add a line when a game ships; lines older than a few weeks can go (the tag only shows for NEW_DAYS).
 */
export const ADDED: Record<string, string> = {
  tarot: "2026-11-28",
  scribble: "2026-11-28",
  armory: "2026-11-29",
  riftpatrol: "2026-11-30",
  lanternnight: "2026-11-27",
  candycounter: "2026-11-27",
  starseed: "2026-11-26",
  puddle: "2026-11-26",
  hardest: "2026-11-26",
  goose: "2026-11-25",
  wordtiles: "2026-11-25",
  arrowwords: "2026-11-25",
  lingle: "2026-11-25",
  dirtflip: "2026-11-24",
  towerdefense: "2026-11-23",
  colorlines: "2026-11-23",
  guessfootballer: "2026-11-29",
  footballbingo: "2026-11-29",
  footballquiz: "2026-11-29",
  gkquiz: "2026-11-30",
  goalkeeper: "2026-11-29",
  footballgrid: "2026-11-29",
  colorbynumber: "2026-11-23",
  stop: "2026-11-23",
  isolation: "2026-11-23",
  penalty: "2026-11-23",
  okey101: "2026-11-23",
  goosquad: "2026-11-23",
  kitefight: "2026-11-23",
  fireflychoir: "2026-11-23",
  shadowtag: "2026-11-23",
  dominorush: "2026-11-23",
};

/** How long a game counts as new. */
export const NEW_DAYS = 14;

/** New at the time of the build (pages are static; every release rebuilds them). */
export function isNewGame(id: string, now = Date.now()): boolean {
  const d = ADDED[id];
  return !!d && now - Date.parse(`${d}T00:00:00Z`) < NEW_DAYS * 86400000;
}

/** The new games, newest first. */
export function newGameIds(now = Date.now()): string[] {
  return Object.keys(ADDED)
    .filter((id) => isNewGame(id, now))
    .sort((a, b) => ADDED[b].localeCompare(ADDED[a]));
}
