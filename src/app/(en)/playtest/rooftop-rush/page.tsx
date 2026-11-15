import type { Metadata } from "next";
import Link from "next/link";
import { RooftopRushPlaytest } from "@/games/rooftoprush/Playtest";
import { SiteShell } from "@/components/SiteShell";
import { PlayerFrame } from "@/components/PlayerFrame";
import { GameArt } from "@/components/GameArt";
import { gameHref } from "@/components/GameCard";
import { categoryNames, coverAlt, games } from "@/lib/games";
import { getDictionary, localePath } from "@/lib/i18n";
import s from "@/components/site.module.css";
import p from "@/games/rooftoprush/playtest.module.css";

export const metadata: Metadata = {
  title: "Rooftop Scramble (playtest)",
  robots: { index: false, follow: false },
};

const PATH = "/playtest/rooftop-rush/";

export default function RooftopRushPlaytestPage() {
  const t = getDictionary("en");
  const next = games.slice(0, 6);
  return (
    <SiteShell locale="en" alternates={{ en: PATH, es: PATH, pt: PATH, tr: PATH, fr: PATH, de: PATH, pl: PATH, it: PATH }} compact>
      <main className={s.main}>
        <div className={s.gameLayout}>
          <div className={s.gameMain}>
            <Link href={localePath("en")} className={s.back}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5 L8 12 L15 19" />
              </svg>
              {t.backToGames}
            </Link>
            <PlayerFrame locale="en">
              <RooftopRushPlaytest />
            </PlayerFrame>
            <div className={s.titleBlock}>
              <div className={s.titleRow}>
                <h1 className={s.gameTitle}>
                  Rooftop Scramble <span className={p.badge}>Playtest</span>
                </h1>
              </div>
              <p className={s.muted}>Arcade · Race across the rooftops and stay ahead of the pigeon flock.</p>
              <p className={s.intro}>
                Run the rooftops, dodge, jump and slide. Bump others aside, free friends caught in the laundry, and keep
                ahead of the pigeon flock. Last runner standing wins. This is an early playtest: tell us what you think.
              </p>
            </div>
            <section className={s.panel}>
              <h2>Play with friends</h2>
              <ol className={s.steps}>
                <li>Tap Play with friends, then Invite friends to share the party link (or read out the code).</li>
                <li>Everyone taps a seat. In Duos the two seats side by side are a team; the host can Shuffle teams.</li>
                <li>The host presses Start the race. Hops runs in the empty seats. Up to 8 people.</li>
              </ol>
            </section>
            <section className={s.panel}>
              <h2>How to play</h2>
              <ul className={s.tips}>
                <li><b>Phone:</b> swipe left/right to change lane and to turn at corners, up to jump, down to slide.</li>
                <li><b>Keyboard:</b> ← → / A D move and turn · ↑ / W / Space jump · ↓ / S / Shift slide · Q push, boost or counter · E use power-up · R give it.</li>
                <li><b>Power-ups:</b> Speed, Shield and Double Jump: use on yourself or give. Sticky Grenade and Ice Rink: drop behind you to trip whoever follows. Bread Bag and Water Balloon: throw at someone up ahead (a red ring shows where it lands, so they can dodge). Bread brings the pigeons down on whoever it hits; a balloon knocks them off balance and leaves a puddle. Throwing slows you down. Boxes near the back of the race hold more throwables.</li>
                <li><b>Duos:</b> you and your teammate pass through each other. Get right behind them and Boost to launch them into a long leap ahead. Pushes never hit your teammate (but goo and ice they drop do). The last team still running wins.</li>
                <li><b>Push:</b> next to or right behind someone, push them off balance (into an obstacle if one is there). Pushed? Counter in time and they fall instead.</li>
              </ul>
            </section>
          </div>
          <aside className={s.aside} aria-label={t.trending}>
            <h2 className={s.sectionTitle} style={{ fontSize: 22 }}>{t.trending}</h2>
            {next.map((g) => (
              <Link key={g.id} href={gameHref("en", g)} className={s.row}>
                <span className={s.rowThumb}>
                  <GameArt art={g.art} alt={coverAlt("en", g.name.en)} />
                </span>
                <span>
                  <strong style={{ display: "block", fontSize: 15 }}>{g.name.en}</strong>
                  <span className={s.muted} style={{ fontSize: 12 }}>{categoryNames[g.category].en}</span>
                </span>
              </Link>
            ))}
          </aside>
        </div>
      </main>
    </SiteShell>
  );
}
