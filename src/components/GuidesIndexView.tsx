import Link from "next/link";
import { coverAlt } from "@/lib/games";
import { CATEGORIES, categoryPath } from "@/lib/categories";
import { ListFilter } from "./ListFilter";
import { guideStrings, listFormat } from "@/lib/guideStrings";
import {
  gamesWithLocalizedGuides,
  guidesIndexPath,
  guidesIndexSwitcher,
  localizedArticlePath,
  localizedArticles,
  localizedArticlesForGame,
} from "@/lib/guides";
import { getDictionary, hreflang, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import g from "./guides.module.css";

/** Words for the filter bar over the guides list. */
const FILTER: Record<Locale, { placeholder: string; all: string; empty: string; games: string; count: { one: string; many: string } }> = {
  en: { placeholder: "Find a guide or game", all: "All", empty: "No guides found", games: "All games", count: { one: "1 guide", many: "{n} guides" } },
  es: { placeholder: "Busca una guía o un juego", all: "Todo", empty: "No hay guías", games: "Todos los juegos", count: { one: "1 guía", many: "{n} guías" } },
  pt: { placeholder: "Procure um guia ou jogo", all: "Tudo", empty: "Nenhum guia encontrado", games: "Todos os jogos", count: { one: "1 guia", many: "{n} guias" } },
  tr: { placeholder: "Rehber ya da oyun bul", all: "Tümü", empty: "Rehber bulunamadı", games: "Tüm oyunlar", count: { one: "1 rehber", many: "{n} rehber" } },
  fr: { placeholder: "Trouver un guide ou un jeu", all: "Tout", empty: "Aucun guide trouvé", games: "Tous les jeux", count: { one: "1 guide", many: "{n} guides" } },
  de: { placeholder: "Ratgeber oder Spiel finden", all: "Alle", empty: "Keine Ratgeber gefunden", games: "Alle Spiele", count: { one: "1 Ratgeber", many: "{n} Ratgeber" } },
};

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
  const dict = getDictionary(locale);
  const withGuides = gamesWithLocalizedGuides(locale);
  const cats = CATEGORIES.filter((c) => withGuides.some((x) => x.category === c));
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
        <ListFilter
          placeholder={FILTER[locale].placeholder}
          all={FILTER[locale].all}
          empty={FILTER[locale].empty}
          count={FILTER[locale].count}
          cats={cats.map((c) => ({ id: c, label: dict.footer.cats[c] }))}
        >
          {cats.map((cat) => (
            <section key={cat} className={g.catGroup} data-f-group aria-labelledby={`c-${cat}`}>
              <div className={g.catHead}>
                <h2 id={`c-${cat}`}>{dict.footer.cats[cat]}</h2>
                <Link href={categoryPath(locale, cat)}>{FILTER[locale].games} ›</Link>
              </div>
              <div className={g.gameGrid}>
                {withGuides
                  .filter((game) => game.category === cat)
                  .map((game) => (
                    <section
                      key={game.id}
                      className={g.gameBox}
                      aria-labelledby={`g-${game.id}`}
                      data-f-item
                      data-f-cat={cat}
                      data-f-name={game.name[locale]}
                    >
                      <div className={g.groupHead}>
                        <span className={g.groupArt}>
                          <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
                        </span>
                        <h3 id={`g-${game.id}`}>{game.name[locale]}</h3>
                        <Link href={gameHref(locale, game)} className={g.groupPlay}>
                          {t.playFree}
                        </Link>
                      </div>
                      <ul className={g.guideList}>
                        {localizedArticlesForGame(locale, game.id).map((a) => (
                          <li key={a.slug} data-f-sub={a.title}>
                            <Link href={localizedArticlePath(a)} title={a.description}>
                              {a.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
              </div>
            </section>
          ))}
        </ListFilter>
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
