import { IntentLink as Link } from "@/components/IntentLink";
import { orgRef } from "@/lib/orgSchema";
import { coverAlt } from "@/lib/gameCovers";
import { LISTED_CATEGORIES, categoryPath } from "@/lib/categories";
import { byPopularity } from "@/lib/popular";
import { guidePageWords } from "@/lib/guidePageStrings";
import { guideKind, readMinutes } from "@/lib/guideKind";
import { ListFilter } from "./ListFilter";
import { guideStrings, listFormat } from "@/lib/guideStrings";
import {
  gamesWithLocalizedGuides,
  guidesIndexPath,
  guidesIndexSwitcher,
  localizedArticlePath,
  listedArticles,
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
      publisher: orgRef,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: listedArticles(locale).map((a, i) => ({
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
  const w = guidePageWords[locale];
  // "Start here": a guide of each of this week's three most played games that have guides in this language
  const start = byPopularity(withGuides)
    .slice(0, 3)
    .map((game) => ({ game, a: localizedArticlesForGame(locale, game.id)[0] }))
    .filter((x) => x.a);
  return (
    <SiteShell locale={locale} alternates={guidesIndexSwitcher()}>
      <PageTracker page="guides" locale={locale} />
      <main className={`${g.page} ${g.index}`}>
        <div className={g.indexHead}>
          <nav aria-label={t.breadcrumb} className={g.crumbs}>
            <Link href={home}>GameLake</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t.guides}</span>
          </nav>
          <h1>{t.indexH1}</h1>
          <p className={g.indexIntro}>{t.indexIntro}</p>
        </div>
        <ListFilter
          placeholder={FILTER[locale].placeholder}
          all={FILTER[locale].all}
          empty={FILTER[locale].empty}
          count={FILTER[locale].count}
          cats={cats.map((c) => ({ id: c, label: dict.footer.cats[c] }))}
          look={{
            bar: g.fBar,
            search: g.fSearch,
            input: g.fInput,
            chips: g.fChips,
            row: g.fChipRow,
            chip: g.fChip,
            count: g.fCount,
            ar: g.fAr,
            arL: g.fArL,
            arR: g.fArR,
          }}
          arrows={{ back: w.back, more: w.more }}
        >
          {start.length === 3 && (
            <section className={g.startHere} data-f-group aria-labelledby="start-here">
              <div className={g.secHead}>
                <h2 id="start-here">{w.startHere}</h2>
              </div>
              <p className={g.secSub}>{w.startSub}</p>
              <div className={g.startGrid}>
                {start.map(({ game, a }) => (
                  <Link
                    key={a.slug}
                    href={localizedArticlePath(a)}
                    className={g.startCard}
                    data-f-item
                    data-f-cat={game.category}
                    data-f-text={`${game.name[locale]} ${a.title}`.toLowerCase()}
                  >
                    <span className={g.startArt}>
                      <GameArt art={game.art} alt="" />
                    </span>
                    <span className={g.startBody}>
                      <span className={g.cardKind}>
                        {game.name[locale]} · {w.kinds[guideKind(a.source)]}
                      </span>
                      <strong>{a.title}</strong>
                      <span className={g.cardMins}>{w.minRead(readMinutes(a, locale))}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
          {cats.map((cat) => (
            <section key={cat} className={g.catGroup} data-f-group aria-labelledby={`c-${cat}`}>
              <div className={g.secHead}>
                <h2 id={`c-${cat}`}>{dict.footer.cats[cat]}</h2>
                <Link href={categoryPath(locale, cat)}>{FILTER[locale].games}</Link>
              </div>
              <div className={g.gameGrid}>
                {byPopularity(withGuides.filter((x) => x.category === cat)).map((game) => (
                  <section
                    key={game.id}
                    className={g.gameBox}
                    aria-labelledby={`g-${game.id}`}
                    data-f-item
                    data-f-cat={cat}
                    data-f-name={game.name[locale]}
                  >
                    <div className={g.boxHead}>
                      <span className={g.boxArt}>
                        <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
                      </span>
                      <h3 id={`g-${game.id}`}>{game.name[locale]}</h3>
                      <Link href={gameHref(locale, game)} className={g.boxPlay} aria-label={t.playAria(game.name[locale])}>
                        {w.play}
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
