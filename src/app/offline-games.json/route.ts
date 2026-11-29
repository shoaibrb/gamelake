import { games } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { locales } from "@/lib/i18n";
import { gameHref } from "@/components/GameCard";
import { variantHref, variants } from "@/lib/variants";

export const dynamic = "force-static";

/** Folders of pictures a game loads while it runs (beyond the files every game shares). */
const EXTRA_FOLDERS: Record<string, string[]> = {
  jigsaw: ["/jigsaw/"],
  thisorthat: ["/tot/"],
  flags: ["/flags/"],
  rooftop: ["/rooftop/"],
  pool: ["/pool/"],
  penalty: ["/penalty/"],
  streetfootball: ["/streetfootball/"],
  towerdefense: ["/towerdefense/"],
  goose: ["/goose/"],
  puddle: ["/puddle/"],
  starseed: ["/starseed/"],
  candycounter: ["/candycounter/"],
  lanternnight: ["/lanternnight/"],
  dirtflip: ["/dirtflip/"],
  minigolf: ["/minigolf/"],
  briscola: ["/cards/napoletane/"],
  scopa: ["/cards/napoletane/"],
  tressette: ["/cards/napoletane/"],
  truco: ["/cards/napoletane/"],
  tarot: ["/tarot/"],
  goalkeeper: ["/goalkeeper/"],
  chess: ["/chess/"],
};

/**
 * The game list for offline downloads: each game's pages in every language (its variations
 * included), its cover and any picture folders it needs. scripts/offline-manifest.mjs turns this
 * into /offline.json after the export, adding the built files and their sizes, then deletes it.
 */
export function GET() {
  const out: Record<string, { pages: Record<string, string[]>; cover: string | null; folders: string[] }> = {};
  for (const g of games) {
    const vs = variants.filter((v) => v.parent === g.id);
    out[g.id] = {
      pages: Object.fromEntries(locales.map((l) => [l, [gameHref(l, g), ...vs.map((v) => variantHref(l, v))]])),
      cover: coverUrl(g.art),
      folders: EXTRA_FOLDERS[g.id] ?? [],
    };
  }
  return Response.json({ games: out });
}
