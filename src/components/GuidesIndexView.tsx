import { IntentLink as Link } from "@/components/IntentLink";
import { coverAlt } from "@/lib/gameCovers";
import { LISTED_CATEGORIES, categoryPath, categoryWords, gamesOfGenre, genresIn } from "@/lib/categories";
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
import { PageTracker } from "./PageTracker";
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
  it: { placeholder: "Trova una guida o un gioco", all: "Tutte", empty: "Nessuna guida trovata", games: "Tutti i giochi", count: { one: "1 guida", many: "{n} guide" } },
  pl: { placeholder: "Znajdź poradnik lub grę", all: "Wszystkie", empty: "Nie znaleziono poradników", games: "Wszystkie gry", count: { one: "1 poradnik", many: "Poradniki: {n}" } },
  nl: { placeholder: "Zoek uitleg of een spel", all: "Alle", empty: "Geen uitleg gevonden", games: "Alle spellen", count: { one: "1 uitleg", many: "{n} uitleggen" } },
  sv: { placeholder: "Hitta en guide eller ett spel", all: "Alla", empty: "Inga guider hittades", games: "Alla spel", count: { one: "1 guide", many: "{n} guider" } },
  ja: { placeholder: "ガイドやゲームを探す", all: "すべて", empty: "ガイドが見つかりません", games: "すべてのゲーム", count: { one: "1ガイド", many: "{n}ガイド" } },
  ko: { placeholder: "가이드나 게임 찾기", all: "전체", empty: "가이드를 찾지 못했어요", games: "모든 게임", count: { one: "가이드 1개", many: "가이드 {n}개" } },
};

/** <title> and meta description of the guides index in a language. */
export function guidesIndexMeta(locale: Locale) {
  const t = guideStrings[locale];
  const names = gamesWithLocalizedGuides(locale).slice(0, 6).map((x) => x.name[locale]); // a handful: the description is not the whole list
  return {
    title: `${t.indexTitle} | GameLake`,
    description: t.indexDescription(listFormat(locale, names)),
  };
}

export function GuidesIndexView({ locale = "en" }: { locale?: Locale }) {
  const t = guideStrings[locale];
  const dict = getDictionary(locale);
  const withGuides = gamesWithLocalizedGuides(locale);
  const cats = LISTED_CATEGORIES.filter((c) => withGuides.some((x) => x.category === c));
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
      <PageTracker page="guides" locale={locale} />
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
          cats={cats.map((c) => ({
            id: c,
            label: dict.footer.cats[c],
            genres: genresIn(c)
              .filter((ge) => gamesOfGenre(ge).some((x) => withGuides.includes(x)))
              .map((ge) => ({ id: ge.id, label: ge.name[locale] })),
          }))}
        >
          {cats.map((cat) => (
            <section key={cat} className={g.catGroup} data-f-group aria-labelledby={`c-${cat}`}>
              <div className={g.catHead}>
                <h2 id={`c-${cat}`}>{dict.footer.cats[cat]}</h2>
                <Link href={categoryPath(locale, cat)}>{FILTER[locale].games} ›</Link>
              </div>
              {genresIn(cat).map((ge) => {
                const list = gamesOfGenre(ge).filter((x) => withGuides.includes(x));
                if (!list.length) return null;
                const n = list.reduce((k, x) => k + localizedArticlesForGame(locale, x.id).length, 0);
                return (
                  <div key={ge.id} className={g.genre} data-f-group>
                    <h3 className={g.genreHead}>
                      {ge.name[locale]}{" "}
                      <span>
                        {categoryWords[locale].count(list.length)} · {FILTER[locale].count.many.replace("{n}", String(n))}
                      </span>
                    </h3>
                    <div className={g.gameRows}>
                      {list.map((game) => (
                        <section
                          key={game.id}
                          className={g.gameRow}
                          aria-labelledby={`g-${game.id}`}
                          data-f-item
                          data-f-cat={cat}
                          data-f-genre={ge.id}
                          data-f-name={game.name[locale]}
                        >
                          <div className={g.rowHead}>
                            <span className={g.groupArt}>
                              <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
                            </span>
                            <h4 id={`g-${game.id}`}>{game.name[locale]}</h4>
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
                  </div>
                );
              })}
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
