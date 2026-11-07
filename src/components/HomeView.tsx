import Link from "next/link";
import { categoryNames, games, type Category, coverAlt } from "@/lib/games";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { GameArt } from "./GameArt";
import { GameCard, gameHref } from "./GameCard";
import { InstallCard } from "./Pwa";
import { DailyReminder } from "./DailyReminder";
import { PageTracker } from "./PageTracker";
import { siteUrl } from "@/lib/seo";
import { hreflang } from "@/lib/i18n";
import { SiteShell } from "./SiteShell";
import { TodayStrip } from "./TodayStrip";
import { HomeTop } from "./Offline";
import { JoinWithCode } from "./JoinWithCode";
import { dailyItems } from "@/lib/dailyItems";
import { dailyHubPath } from "@/lib/dailyRoute";
import { DAILY_IDS } from "@/games/shared/dailies";
import { categoryPath } from "@/lib/categories";
import { CategoryIcon, catColors } from "./CategoryIcon";
import { CouplesHeart } from "./CouplesHeart";
import { couplesAll, couplesPath, couplesPromo, couplesShowcase, couplesWords } from "@/lib/couples";
import s from "./site.module.css";

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const daily = games.find((g) => g.id === "crossword")!;
  const featured = games.find((g) => g.id === "minesweeper")!;
  const alternates = Object.fromEntries(
    locales.map((l) => [l, localePath(l)]),
  ) as Record<Locale, string>;
  const cats: Category[] = ["puzzle", "word", "cards", "board", "arcade"];
  const dailyCategories = new Set(DAILY_IDS.map((id) => games.find((g) => g.id === id)?.category)).size;

  return (
    <SiteShell locale={locale} alternates={alternates}>
      <main className={s.main}>
        <PageTracker page="home" locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              { "@context": "https://schema.org", "@type": "WebSite", name: "GameLake", url: `${siteUrl}${localePath(locale)}`, inLanguage: hreflang[locale] },
              { "@context": "https://schema.org", "@type": "Organization", name: "GameLake", url: siteUrl, logo: `${siteUrl}/icon-512.png` },
            ]).replace(/</g, "\\u003c"),
          }}
        />
        <HomeTop locale={locale} />
        <section className={s.hero} aria-label={t.dailyBadge}>
          <div id="daily" className={s.daily}>
            <svg
              className={s.dailyRings}
              viewBox="0 0 400 300"
              preserveAspectRatio="xMaxYMax slice"
              aria-hidden="true"
            >
              {[70, 120, 170, 220].map((r, i) => (
                <circle
                  key={r}
                  cx="400"
                  cy="300"
                  r={r}
                  fill="none"
                  stroke="#1FD1C1"
                  strokeWidth="4"
                  opacity={0.5 - i * 0.1}
                />
              ))}
            </svg>
            <div className={s.dailyText}>
              <span className={s.badge}>{t.dailyBadge}</span>
              <h1 className={s.heroTitle}>{t.dailyTitle}</h1>
              <p className={s.heroBody}>{t.dailyBody}</p>
            </div>
            <Link href={gameHref(locale, daily)} className={s.playButton}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  d="M5 3 L13 8 L5 13 Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              {t.dailyCta}
            </Link>
            <DailyReminder locale={locale} compact />
          </div>
          <Link href={gameHref(locale, featured)} className={s.featured}>
            <div className={s.featuredArt}>
              <GameArt art={featured.art} priority alt={coverAlt(locale, featured.name[locale])} />
            </div>
            <div className={s.featuredText}>
              <span
                className={s.badge}
                style={{
                  background: "var(--splash)",
                  color: "var(--on-splash)",
                }}
              >
                {t.featured}
              </span>
              <h2 className={s.featuredTitle}>{featured.name[locale]}</h2>
              <p className={s.muted} style={{ color: "var(--ink)" }}>
                {featured.blurb[locale]}
              </p>
            </div>
          </Link>
        </section>

        <JoinWithCode locale={locale} />

        <section className={s.section} aria-labelledby="cats-title">
          <div className={s.sectionHead}>
            <h2 id="cats-title" className={s.sectionTitle}>
              {t.categories}
            </h2>
          </div>
          <div className={s.cats}>
            {cats.map((c) => (
              <Link key={c} href={categoryPath(locale, c)} className={s.cat}>
                <span
                  className={s.catIcon}
                  style={{ background: catColors[c] }}
                >
                  <CategoryIcon category={c} />
                </span>
                {categoryNames[c][locale]}
              </Link>
            ))}
            <Link href={couplesPath(locale)} className={s.cat}>
              <span className={s.catIcon} style={{ background: "#ffb8c9", color: "#2a1530" }}>
                <CouplesHeart />
              </span>
              {couplesPromo[locale].link}
            </Link>
          </div>
        </section>

        <TodayStrip
          locale={locale}
          items={dailyItems(locale)}
          allGames={games.map((g) => g.id)}
          dailyCategories={dailyCategories}
          hubHref={dailyHubPath(locale)}
        />

        <section className={s.couplesStrip} aria-labelledby="couples-title">
          <div className={s.couplesHead}>
            <div>
              <span className={s.couplesBadge}>{couplesPromo[locale].badge}</span>
              <h2 id="couples-title">{couplesWords[locale].nav}</h2>
              <p>{couplesPromo[locale].sub}</p>
            </div>
            <Link href={couplesPath(locale)} className={s.couplesCta}>
              {couplesPromo[locale].cta(couplesAll().length)} →
            </Link>
          </div>
          <div className={s.couplesRow}>
            {couplesShowcase.map((id) => {
              const g = games.find((x) => x.id === id);
              return g ? <GameCard key={id} game={g} locale={locale} /> : null;
            })}
          </div>
        </section>

        <section
          id="new"
          className={s.section}
          aria-labelledby="originals-title"
        >
          <div className={s.sectionHead}>
            <h2 id="originals-title" className={s.sectionTitle}>
              {t.firstBatch}
            </h2>
          </div>
          <div className={s.grid}>
            {games.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                locale={locale}
                badge={g.daily ? t.nav.daily.toUpperCase() : undefined}
              />
            ))}
          </div>
        </section>

        <div className={s.installSlot} data-app-hide>
          <InstallCard t={t.install} />
        </div>

        {cats.map((cat) => {
          const list = games.filter((g) => g.category === cat);
          if (!list.length) return null;
          return (
            <section key={cat} id={cat} className={s.section} aria-labelledby={`${cat}-title`}>
              <div className={s.sectionHead}>
                <h2 id={`${cat}-title`} className={s.sectionTitle}>
                  {cat === "board" ? t.nav.board : categoryNames[cat][locale]}
                </h2>
                <Link href={categoryPath(locale, cat)} className={s.seeAll}>
                  {t.seeAll} ›
                </Link>
              </div>
              <div className={s.grid}>
                {list.map((g) => (
                  <GameCard key={g.id} game={g} locale={locale} />
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </SiteShell>
  );
}
