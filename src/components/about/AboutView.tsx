import { aboutWords } from "@/lib/aboutPage";
import { developersPath } from "@/lib/developerStrings";
import { coverUrl } from "@/lib/gameCovers";
import { gameHref } from "@/lib/gameRoute";
import { games, type Game } from "@/lib/games";
import { hreflang, locales, localePath, type Locale } from "@/lib/i18n";
import { orgGraph, orgRef } from "@/lib/orgSchema";
import { byPopularity } from "@/lib/popular";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import { TWO_PLUS } from "@/lib/homeSpotlight";
import { PageTracker } from "../PageTracker";
import { SiteShell } from "../SiteShell";
import { AboutStage, type AboutGame } from "./AboutStage";

const alternates = Object.fromEntries(locales.map((l) => [l, localePath(l, "about/")])) as Record<Locale, string>;

export function aboutMetadata(locale: Locale) {
  const w = aboutWords[locale];
  return pageMetadata({ locale, title: `${w.title} | GameLake`, description: w.description, alternates });
}

/** The tiles' kinds in the order they repeat along the headline, each the game it comes from. */
const TILE_GAMES = ["wordtiles", "armory", "pool", "drift", "crossword", "streetfootball", "solitaire", "mahjong", "reaction", "tictactoe"];
/** The five moods' games, in the order of `aboutWords.moods`. */
const MOODS = [
  ["wordguess", "2048", "sudoku", "spotdiff"],
  ["chess", "pool", "ludo", "connect4"],
  ["escaperoom", "heartstring", "rooftop", "drift"],
  ["lanternnight", "puddle", "mahjong", "karuta"],
  ["streetfootball", "penalty", "goosquad", "minigolf"],
];

const byId = new Map(games.map((g) => [g.id, g]));

function card(locale: Locale, g: Game, suffix = ""): AboutGame {
  return { id: g.id, name: g.name[locale], href: gameHref(locale, g) + suffix, cover: coverUrl(g.art) ?? "" };
}

/**
 * The About page (4 Dec 2026), built to Shoaib's approved mockup "GameLake About page" v4: letter tiles from the games that
 * flip, floating game pieces, Hops to poke, moods that deal games, a die that picks one, the house rules written in chalk and
 * the address that copies itself. Everything a reader or a crawler needs is in the HTML; the motion is the client part.
 */
export function AboutView({ locale }: { locale: Locale }) {
  const w = aboutWords[locale];
  const url = `${siteUrl}${localePath(locale, "about/")}`;
  const page = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: w.title,
    description: w.description,
    url,
    inLanguage: hreflang[locale],
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
    publisher: orgRef,
  };
  const ld = [page, orgGraph(url, hreflang[locale])];

  const pick = (id: string) => byId.get(id);
  const tileGames = TILE_GAMES.map((id) => pick(id)?.name[locale] ?? id);
  const moods = MOODS.map((ids) => ids.map(pick).filter((g): g is Game => !!g).map((g) => card(locale, g)));
  const ribbon = [...new Set(MOODS.flat())].map(pick).filter((g): g is Game => !!g && !!coverUrl(g.art)).map((g) => coverUrl(g.art)!);
  // Start playing: any game one person can start alone. Invite a friend: this week's most played online games.
  const solo = games.filter((g) => !g.playtest && g.category !== "couples" && !TWO_PLUS.has(g.id) && coverUrl(g.art));
  const online = byPopularity(games.filter((g) => g.id in TABLE_GAMES && g.category !== "couples" && !g.playtest)).slice(0, 8);

  return (
    <SiteShell locale={locale} alternates={alternates}>
      <PageTracker page="legal" locale={locale} />
      {/* The tiles' four fonts, hoisted into <head> by React (precedence) so the letters land in them, not after hydration. */}
      {/* eslint-disable-next-line @next/next/no-css-tags -- one self-hosted file, only on this page */}
      <link rel="stylesheet" href="/fonts/about.css" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <AboutStage
        w={w}
        tileGames={tileGames}
        moods={moods}
        ribbon={ribbon}
        solo={solo.map((g) => card(locale, g))}
        online={online.map((g) => card(locale, g, "?play=invite"))}
        dev={developersPath(locale)}
      />
    </SiteShell>
  );
}
