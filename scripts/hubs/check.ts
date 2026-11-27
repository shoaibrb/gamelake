/**
 * Hub pages that should grow into categories (Shoaib, 23 Nov 2026; io became one that day): the parkour games page is a hub while
 * GameLake has one or two such games. Once a hub's own games reach PROMOTE_AT, the release check warns, so the chat
 * that adds that game proposes making it a full category (menu, filters, footer, its own category page per market
 * that passes the 900 rule). Also warns when a game of the io genre isn't on the io page.
 * Prints lines starting with "WARN" (the release check reads them); exits 0 either way.
 */
import { GENRES } from "../../src/lib/categories";
import { IO_IDS } from "../../src/lib/ioGames";
import { IDLE_IDS } from "../../src/lib/idleGames";
import { PARKOUR_IDS } from "../../src/lib/parkour";

const PROMOTE_AT = 4;
const hubs: [string, string[], string][] = [
  ["parkour games", PARKOUR_IDS, "src/lib/parkour.ts PARKOUR_IDS"],
];
for (const [name, ids, where] of hubs) {
  if (ids.length >= PROMOTE_AT)
    console.log(`WARN ${name}: ${ids.length} games (${ids.join(", ")}) in ${where}. Time to make it a category of its own: tell Shoaib and propose it (the working notes: "Hub pages become categories").`);
}
const ioGenre = GENRES.find((g) => g.id === "io")?.games ?? [];
const missing = ioGenre.filter((id) => !IO_IDS.includes(id));
if (missing.length) console.log(`WARN io genre games missing from the io games page (IO_IDS): ${missing.join(", ")}`);
const idleGenre = GENRES.find((g) => g.id === "idle")?.games ?? [];
const idleMissing = idleGenre.filter((id) => !(IDLE_IDS as readonly string[]).includes(id));
if (idleMissing.length) console.log(`WARN idle genre games missing from the idle games page (IDLE_IDS): ${idleMissing.join(", ")}`);
console.log(`idle games ${IDLE_IDS.length} (a category since 27 Nov 2026)`);
console.log(`io games ${IO_IDS.length} (a category since 23 Nov 2026), parkour games ${PARKOUR_IDS.length}/${PROMOTE_AT}`);
