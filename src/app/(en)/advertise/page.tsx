import type { Metadata } from "next";
import { AdvertiseBody, type GameNames } from "@/components/AdvertiseBody";
import { PageTracker } from "@/components/PageTracker";
import { SiteShell } from "@/components/SiteShell";
import s from "@/components/site.module.css";
import { games } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";

/** English only (brands and agencies); exists only while switched on in Admin › Sponsors (functions/advertise). */
export const metadata: Metadata = {
  title: "Advertise on GameLake",
  description: "Sponsor a game, a season or a reward on GameLake, free browser games in 11 languages. Audience numbers counted from real players, updated daily.",
  alternates: { canonical: `${siteUrl}/advertise/` },
};

// the page is English only: other languages' switcher entries go to that language's home page
const alternates = Object.fromEntries(locales.map((l) => [l, l === "en" ? "/advertise/" : localePath(l, "")])) as Record<Locale, string>;
const names: GameNames = Object.fromEntries(games.map((g) => [g.id, { n: g.name.en, c: coverUrl(g.art) }]));

export default function AdvertisePage() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <PageTracker page="advertise" locale="en" />
      <main className={s.main}>
        <AdvertiseBody names={names} />
      </main>
    </SiteShell>
  );
}
