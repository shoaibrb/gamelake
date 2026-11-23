/** Older shared scene ids that aren't a game of their own. */
const ALIAS: Record<string, string> = { "snake-water": "lake", g2048: "2048" };

/**
 * Which scene a game gets: its own when it has one, else the one for the scene id it passed, else the lake.
 * `has` says whether a scene id exists (the full table in scenes.ts, or the list the page was given).
 */
export function pickScene(has: (id: string) => boolean, game: string | null | undefined, scene?: string): string {
  if (game && has(game)) return game;
  const id = scene ? ALIAS[scene] ?? scene : "lake";
  return has(id) ? id : "lake";
}

/** The scene and table-look ids that belong to a game: its own id, and its looks and seasonal copies
 *  (`watersortMatcha`, `spotdiffWash`, `crossword-christmas`, `bingoXmas` …). Short ids never claim another game's
 *  (`go` doesn't take `goosquad`: the next letter must be a capital or a hyphen). */
export const belongsTo = (key: string, game: string) =>
  key === game || key.startsWith(`${game}-`) || (key.startsWith(game) && /[A-Z]/.test(key[game.length] ?? ""));
