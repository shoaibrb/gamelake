import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n";
import { SiteShell } from "@/components/SiteShell";
import { PoolPlaytest } from "@/games/pool/Playtest";
import s from "@/components/site.module.css";

const alternates = Object.fromEntries(locales.map((l) => [l, "/playtest/pool/"])) as Record<Locale, string>;

/** Hidden playtest page for Pool: not linked anywhere, not in the sitemap, kept out of search. */
export const metadata: Metadata = {
  title: "8-Ball Pool (playtest) | GameLake",
  robots: { index: false, follow: false },
};

export default function PoolPlaytestPage() {
  return (
    <SiteShell locale="en" alternates={alternates}>
      <main className={s.main}>
        <PoolPlaytest />
      </main>
    </SiteShell>
  );
}
