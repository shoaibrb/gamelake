import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PlayerFrame } from "@/components/PlayerFrame";
import { GameIdProvider } from "@/games/shared/SponsorContext";
import { PenaltyPlaytest } from "@/games/penalty/Playtest";
import { locales, type Locale } from "@/lib/i18n";
import s from "@/components/site.module.css";

const alternates = Object.fromEntries(locales.map((l) => [l, l === "en" ? "/" : `/${l}/`])) as Record<Locale, string>;

export const metadata: Metadata = { title: "Penalty Shootout (playtest) | GameLake", robots: { index: false, follow: false } };

/**
 * Penalty Shootout while it is play-tested (Shoaib, 22 Nov 2026): the game in the site's player frame so it can be tried on a
 * phone, against Hops and online. Not linked, not in the sitemap, not indexed; the finished game gets its own page in games.ts.
 */
export default function PenaltyPlaytestPage() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={s.main}>
        <PlayerFrame locale="en">
          <GameIdProvider id="penalty">
            <PenaltyPlaytest locale="en" />
          </GameIdProvider>
        </PlayerFrame>
        <h1 className={s.gameTitle}>Penalty Shootout <small>playtest</small></h1>
        <p>Shoot: swipe through the ball to where you want it; swipe faster for power, bend the swipe to curl it, Chip for a lob.
          In goal: swipe to where you dive. Online, both choose at once and then the kick plays out.</p>
      </main>
    </SiteShell>
  );
}
