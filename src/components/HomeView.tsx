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
import { JoinWithCode } from "./JoinWithCode";
import { dailyItems } from "@/lib/dailyItems";
import { dailyHubPath } from "@/lib/dailyRoute";
import { DAILY_IDS } from "@/games/shared/dailies";
import s from "./site.module.css";

const catColors: Record<Category, string> = {
  puzzle: "var(--splash)",
  word: "var(--ripple)",
  board: "#FFC93C",
  cards: "#FF8FB1",
  arcade: "var(--buoy)",
};

function CategoryIcon({ category }: { category: Category }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (category === "puzzle")
    return (
      <svg {...common}>
        <path d="M5 8 H9 a2.5 2.5 0 1 1 5 0 H18 V12 a2.5 2.5 0 1 1 0 5 V20 H5 Z" />
      </svg>
    );
  if (category === "word")
    return (
      <svg {...common}>
        <path d="M3 18 L8 6 L13 18 M5 14 H11 M16 10 h3 a2 2 0 0 1 2 2 v6 h-3 a2 2 0 0 1 0 -4 h3" />
      </svg>
    );
  if (category === "cards")
    return (
      <svg {...common}>
        <rect x="3" y="6" width="11" height="15" rx="2" transform="rotate(-10 8 13)" />
        <rect x="10" y="4" width="11" height="15" rx="2" />
      </svg>
    );
  if (category === "board")
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 12 H20 M12 4 V20" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <path d="M12 14 V8" />
      <circle cx="12" cy="6" r="2.5" fill="currentColor" />
    </svg>
  );
}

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
        <TodayStrip
          locale={locale}
          items={dailyItems(locale)}
          allGames={games.map((g) => g.id)}
          dailyCategories={dailyCategories}
          hubHref={dailyHubPath(locale)}
        />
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
              <a key={c} href={`#${c}`} className={s.cat}>
                <span
                  className={s.catIcon}
                  style={{ background: catColors[c] }}
                >
                  <CategoryIcon category={c} />
                </span>
                {categoryNames[c][locale]}
              </a>
            ))}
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

        <div className={s.installSlot}>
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
