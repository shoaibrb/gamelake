import { IntentLink as Link } from "@/components/IntentLink";
import { countLine } from "@/lib/countLine";
import type { Category } from "@/lib/games";
import {
  CATEGORIES,
  categoryAlternates,
  categoryCopy,
  categoryPath,
  categoryWords,
  gamesOfGenre,
  genresIn,
  SEASONAL_GAMES,
} from "@/lib/categories";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { getDictionary, hreflang, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { CategoryIcon, catColors } from "./CategoryIcon";
import { CategoryHero } from "./CategoryHero";
import { byPopularity, topPlayed } from "@/lib/popular";
import { GameCard, gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import g from "./guides.module.css";
import s from "./site.module.css";

export function categoryMetadata(locale: Locale, cat: Category) {
  const c = categoryCopy(locale, cat);
  return pageMetadata({
    locale,
    title: c.title,
    description: c.description,
    alternates: categoryAlternates(cat),
    share: `cat-${cat}`,
  });
}

export function CategoryView({
  locale,
  category,
}: {
  locale: Locale;
  category: Category;
}) {
  const t = getDictionary(locale);
  const w = categoryWords[locale];
  const c = categoryCopy(locale, category);
  const home = localePath(locale);
  const url = `${siteUrl}${categoryPath(locale, category)}`;
  const guides = c.list.flatMap((game) =>
    localizedArticlesForGame(locale, game.id).map((a) => ({ a, game })),
  );
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.h1,
      description: c.description,
      url,
      inLanguage: hreflang[locale],
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: c.list.length,
        itemListElement: c.list.map((game, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteUrl}${gameHref(locale, game)}`,
          name: game.name[locale],
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "GameLake",
          item: `${siteUrl}${home}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t.footer.cats[category],
          item: url,
        },
      ],
    },
  ];
  return (
    <SiteShell locale={locale} alternates={categoryAlternates(category)}>
      <PageTracker page={`cat-${category}`} locale={locale} />
      <main>
        <CategoryHero
          locale={locale}
          category={category}
          crumbs={
            <nav aria-label={w.breadcrumb}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true"> › </span>
              <span aria-current="page">{t.footer.cats[category]}</span>
            </nav>
          }
          kicker={countLine(locale, c.list)}
          title={c.h1}
          intro={c.intro}
          ranked={byPopularity(c.list)}
          mostPlayed={w.mostPlayed}
          play={w.play}
        />
        <div className={g.main}>
          {genresIn(category).map((ge) => {
            // most played first in every genre, with a badge on the top one (src/lib/popular.ts)
            const list = byPopularity(gamesOfGenre(ge).filter((g) => !SEASONAL_GAMES.has(g.id)));
            if (!list.length) return null;
            const top = topPlayed(list);
            return (
              <section
                key={ge.id}
                className={s.genreSection}
                aria-labelledby={`ge-${ge.id}`}
              >
                <h2 id={`ge-${ge.id}`} className={s.genreTitle}>
                  {ge.name[locale]} <span>{w.count(list.length)}</span>
                </h2>
                <div className={s.grid}>
                  {list.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      locale={locale}
                      badge={
                        game === top
                          ? w.topBadge
                          : game.daily
                            ? t.nav.daily.toUpperCase()
                            : undefined
                      }
                    />
                  ))}
                </div>
              </section>
            );
          })}

          {guides.length > 0 && (
            <section className={s.section} aria-labelledby="cat-guides">
              <div className={s.sectionHead}>
                <h2 id="cat-guides" className={s.sectionTitle}>
                  {w.guidesH2}
                </h2>
              </div>
              <ul className={g.cards}>
                {guides.slice(0, 12).map(({ a, game }) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)} className={g.card}>
                      <strong>{a.title}</strong>
                      <span>{game.name[locale]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={s.section} aria-labelledby="cat-faq">
            <div className={s.sectionHead}>
              <h2 id="cat-faq" className={s.sectionTitle}>
                {w.faqH2}
              </h2>
            </div>
            <div className={g.faq}>
              {c.faq.map(([q, a]) => (
                <div key={q} className={g.faqItem}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={s.section} aria-labelledby="cat-more">
            <div className={s.sectionHead}>
              <h2 id="cat-more" className={s.sectionTitle}>
                {w.moreH2}
              </h2>
            </div>
            <div className={s.cats}>
              {CATEGORIES.filter((x) => x !== category).map((x) => (
                <Link key={x} href={categoryPath(locale, x)} className={s.cat}>
                  <span
                    className={s.catIcon}
                    style={{ background: catColors[x] }}
                  >
                    <CategoryIcon category={x} />
                  </span>
                  {t.footer.cats[x]}
                </Link>
              ))}
            </div>
          </section>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </div>
      </main>
    </SiteShell>
  );
}
