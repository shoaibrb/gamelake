import Link from "next/link";
import { coverAlt } from "@/lib/games";
import { guideStrings, listFormat } from "@/lib/guideStrings";
import {
  gamesWithLocalizedGuides,
  guidesIndexPath,
  guidesIndexSwitcher,
  localizedArticlePath,
  localizedArticles,
  localizedArticlesForGame,
} from "@/lib/guides";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import g from "./guides.module.css";

/** <title> and meta description of the guides index in a language. */
export function guidesIndexMeta(locale: Locale) {
  const t = guideStrings[locale];
  const names = gamesWithLocalizedGuides(locale).map((x) => x.name[locale]);
  return {
    title: `${t.indexTitle} | GameLake`,
    description: t.indexDescription(listFormat(locale, names)),
  };
}

export function GuidesIndexView({ locale = "en" }: { locale?: Locale }) {
  const t = guideStrings[locale];
  const indexPath = guidesIndexPath(locale);
  const url = `${siteUrl}${indexPath}`;
  const home = localePath(locale);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.indexTitle,
      description: guidesIndexMeta(locale).description,
      url,
      inLanguage: hreflang[locale],
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: localizedArticles(locale).map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteUrl}${localizedArticlePath(a)}`,
          name: a.title,
        })),
      },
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
        { "@type": "ListItem", position: 2, name: t.guides, item: url },
      ],
    },
  ];
  return (
    <SiteShell locale={locale} alternates={guidesIndexSwitcher()}>
      <main className={g.main}>
        <div className={g.indexHead}>
          <nav aria-label={t.breadcrumb} className={g.crumbs}>
            <Link href={home}>GameLake</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{t.guides}</span>
          </nav>
          <h1 className={g.title}>{t.indexH1}</h1>
          <p className={g.answer}>{t.indexIntro}</p>
        </div>
        {gamesWithLocalizedGuides(locale).map((game) => (
          <section
            key={game.id}
            className={g.group}
            aria-labelledby={`g-${game.id}`}
          >
            <div className={g.groupHead}>
              <span className={g.groupArt}>
                <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
              </span>
              <h2 id={`g-${game.id}`}>{game.name[locale]}</h2>
              <Link href={gameHref(locale, game)} className={g.groupPlay}>
                {t.playFree}
              </Link>
            </div>
            <ul className={g.cards}>
              {localizedArticlesForGame(locale, game.id).map((a) => (
                <li key={a.slug}>
                  <Link href={localizedArticlePath(a)} className={g.card}>
                    <strong>{a.title}</strong>
                    <span>{a.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </main>
    </SiteShell>
  );
}
