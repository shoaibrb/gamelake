/**
 * Lists what the share pictures show (run by scripts/og/make.py): every cover, and for the pages that are about
 * many games (home, categories, hubs) the covers of the games they lead with. Fixed lists, not this week's
 * ranking, so a picture only changes (and gets a new name) when its covers do.
 */
import { games, coverUrl, type Category } from "../../src/lib/games";
import { variants, variantCoverUrl } from "../../src/lib/variants";
import { CATEGORIES } from "../../src/lib/categories";
import { ORNAMENTS } from "../../src/lib/christmas";
import { NEW_YEAR_IDS } from "../../src/lib/newyear";
import { VAL_BALLOONS } from "../../src/lib/valentine";
import { PARKOUR_IDS, PARKOUR_MORE } from "../../src/lib/parkour";
import { friendsGames } from "../../src/lib/friendsGames";
import { IO_IDS, IO_MORE } from "../../src/lib/ioGames";
import { FOOTBALL_IDS } from "../../src/lib/footballHub";
import { QUIZ_IDS } from "../../src/lib/quizHub";

const cover = (id: string): string | null => {
  const g = games.find((x) => x.id === id);
  if (g) return coverUrl(g.art);
  return variantCoverUrl(variants.find((v) => v.id === id));
};
const five = (ids: string[]) => [...new Set(ids.map(cover).filter((u): u is string => !!u))].slice(0, 5);
const inCat = (c: Category) => games.filter((g) => g.category === c).map((g) => g.id);

const sets: Record<string, string[]> = {
  home: five(["rooftop", "pool", "spotdiff", "chess", "minigolf", "solitaire"]),
  daily: five(games.filter((g) => g.daily).map((g) => g.id)),
  christmas: five(ORNAMENTS),
  newyear: five(NEW_YEAR_IDS),
  valentine: five(VAL_BALLOONS),
  couples: five(inCat("couples")),
  friends: five(["hopsketch", "ludo", "chess", "pool", "minigolf", ...friendsGames().map((f) => f.game.id)]),
  two: five(["cindercove", "threelegged", "huddleup", "heartstring", "seesaw", "chess", "pool"]),
  parkour: five([...PARKOUR_IDS, ...PARKOUR_MORE]),
  io: five([...IO_IDS, ...IO_MORE]),
  football: five([...FOOTBALL_IDS]),
  quiz: five([...QUIZ_IDS]),
};
for (const c of CATEGORIES) sets[`cat-${c}`] = five(inCat(c));

const covers = new Set<string>();
for (const g of games) { const u = coverUrl(g.art); if (u) covers.add(u); }
for (const v of variants) { const u = variantCoverUrl(v); if (u) covers.add(u); }
console.log(JSON.stringify({ covers: [...covers].sort(), sets }));
