import { games } from "@/lib/games";
import { locales } from "@/lib/i18n";
import { variantHref, variants } from "@/lib/variants";
import { gameHref } from "@/lib/gameRoute";

/** Every game page path (variations too), in every language. Loaded only once the browser is offline (OfflineWatcher). */
export function allGamePaths(): Set<string> {
  const set = new Set<string>();
  for (const l of locales) {
    for (const g of games) set.add(gameHref(l, g));
    for (const v of variants) set.add(variantHref(l, v));
  }
  return set;
}
