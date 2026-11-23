/**
 * Hub pages that should grow into categories (Shoaib, 23 Nov 2026): the io games and parkour games pages are hubs while
 * GameLake has one or two such games. Once a hub's own games reach PROMOTE_AT, the release check warns, so the chat
 * that adds that game proposes making it a full category (menu, filters, footer, its own category page per market
 * that passes the 900 rule). Also warns when a game of the io genre isn't on the io page.
 * Prints lines starting with "WARN" (the release check reads them); exits 0 either way.
 */
import { GENRES } from "../../src/lib/categories";
import { IO_IDS } from "../../src/lib/ioGames";
import { PARKOUR_IDS } from "../../src/lib/parkour";

const PROMOTE_AT = 4;
const hubs: [string, string[], string][] = [
  ["io games", IO_IDS, "src/lib/ioGames.ts IO_IDS"],
  ["parkour games", PARKOUR_IDS, "src/lib/parkour.ts PARKOUR_IDS"],
];
for (const [name, ids, where] of hubs) {
  if (ids.length >= PROMOTE_AT)
    console.log(`WARN ${name}: ${ids.length} games (${ids.join(", ")}) in ${where}. Time to make it a category of its own: tell Shoaib and propose it (the working notes: "Hub pages become categories").`);
}
const ioGenre = GENRES.find((g) => g.id === "io")?.games ?? [];
const missing = ioGenre.filter((id) => !IO_IDS.includes(id));
if (missing.length) console.log(`WARN io genre games missing from the io games page (IO_IDS): ${missing.join(", ")}`);
console.log(`io games ${IO_IDS.length}/${PROMOTE_AT}, parkour games ${PARKOUR_IDS.length}/${PROMOTE_AT}`);
