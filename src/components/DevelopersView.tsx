import { IntentLink as Link } from "@/components/IntentLink";
import { embeddableGames } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { LISTED_CATEGORIES, genreOf, genresIn } from "@/lib/categories";
import { ListFilter } from "./ListFilter";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { developersPath, developersStrings } from "@/lib/developerStrings";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { EmbedButton } from "./EmbedDialog";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import { SubmitGameForm } from "./SubmitGameForm";
import s from "./site.module.css";
import d from "./developers.module.css";

export const developersAlternates = Object.fromEntries(locales.map((l) => [l, developersPath(l)])) as Record<Locale, string>;

export function developersMetadata(locale: Locale) {
  const t = developersStrings[locale];
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, alternates: developersAlternates });
}

const PARAMS: { key: "lang" | "theme" | "accent" | "bg" | "radius" | "mode"; values: string }[] = [
  { key: "lang", values: locales.join(", ") },
  { key: "theme", values: "auto, dark, light" },
  { key: "accent", values: "ff6b2c" },
  { key: "bg", values: "transparent, ffffff" },
  { key: "radius", values: "0 – 32" },
  { key: "mode", values: "daily" },
];

/** Words for the game picker. */
const PICK: Record<Locale, { placeholder: string; all: string; empty: string; count: { one: string; many: string }; more: { all: string; less: string } }> = {
  en: { placeholder: "Find a game to embed", all: "All", empty: "No games found", count: { one: "1 game", many: "{n} games" }, more: { all: "Show all {n} games", less: "Show fewer" } },
  es: { placeholder: "Busca un juego para insertar", all: "Todos", empty: "No hay juegos", count: { one: "1 juego", many: "{n} juegos" }, more: { all: "Ver los {n} juegos", less: "Ver menos" } },
  pt: { placeholder: "Procure um jogo para incorporar", all: "Todos", empty: "Nenhum jogo encontrado", count: { one: "1 jogo", many: "{n} jogos" }, more: { all: "Ver os {n} jogos", less: "Ver menos" } },
  tr: { placeholder: "Yerleştirilecek oyunu bul", all: "Tümü", empty: "Oyun bulunamadı", count: { one: "1 oyun", many: "{n} oyun" }, more: { all: "{n} oyunun hepsini gör", less: "Daha az göster" } },
  fr: { placeholder: "Trouver un jeu à intégrer", all: "Tous", empty: "Aucun jeu trouvé", count: { one: "1 jeu", many: "{n} jeux" }, more: { all: "Voir les {n} jeux", less: "Voir moins" } },
  de: { placeholder: "Spiel zum Einbetten finden", all: "Alle", empty: "Keine Spiele gefunden", count: { one: "1 Spiel", many: "{n} Spiele" }, more: { all: "Alle {n} Spiele zeigen", less: "Weniger zeigen" } },
  it: { placeholder: "Trova un gioco da incorporare", all: "Tutti", empty: "Nessun gioco trovato", count: { one: "1 gioco", many: "{n} giochi" }, more: { all: "Mostra tutti i {n} giochi", less: "Mostra meno" } },
  pl: { placeholder: "Znajdź grę do osadzenia", all: "Wszystkie", empty: "Nie znaleziono gier", count: { one: "1 gra", many: "Gry: {n}" }, more: { all: "Pokaż wszystkie gry ({n})", less: "Pokaż mniej" } },
  nl: { placeholder: "Zoek een spel om in te sluiten", all: "Alle", empty: "Geen spellen gevonden", count: { one: "1 spel", many: "{n} spellen" }, more: { all: "Toon alle {n} spellen", less: "Toon minder" } },
  sv: { placeholder: "Hitta ett spel att bädda in", all: "Alla", empty: "Inga spel hittades", count: { one: "1 spel", many: "{n} spel" }, more: { all: "Visa alla {n} spel", less: "Visa färre" } },
  ja: { placeholder: "埋め込むゲームを探す", all: "すべて", empty: "ゲームが見つかりません", count: { one: "1ゲーム", many: "${n}ゲーム" }, more: { all: "全{n}ゲームを表示", less: "表示を減らす" } },
  ko: { placeholder: "퍼가기할 게임 찾기", all: "전체", empty: "게임을 찾지 못했어요", count: { one: "게임 1개", many: "게임 {n}개" }, more: { all: "게임 {n}개 모두 보기", less: "접기" } },
};

/** "For developers": embed our games, and send us yours. */
export function DevelopersView({ locale }: { locale: Locale }) {
  const t = developersStrings[locale];
  const list = embeddableGames();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t.h1,
    description: t.metaDescription,
    url: `${siteUrl}${developersAlternates[locale]}`,
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
  };
  return (
    <SiteShell locale={locale} alternates={developersAlternates}>
      <PageTracker page="developers" locale={locale} />
      <main className={s.main}>
        <div className={`${s.content} ${d.page}`}>
          <header className={d.hero}>
            <h1>{t.h1}</h1>
            <p className={d.lead}>{t.lead}</p>
            <nav className={d.jump} aria-label={t.h1}>
              <a href="#embed">{t.jumpEmbed}</a>
              <a href="#contribute">{t.jumpContribute}</a>
              <a href="#submit">{t.form.h2}</a>
            </nav>
          </header>

          <section id="embed" className={d.section}>
            <h2>{t.embed.h2}</h2>
            {t.embed.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <details className={d.fold} open>
              <summary>{t.embed.rulesH3}</summary>
              <ul className={d.list}>
                {t.embed.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </details>
            <details className={d.fold}>
              <summary>{t.embed.paramsH3}</summary>
              <p className={s.muted}>
                {t.embed.paramsIntro} <code>https://gamelake.com/embed/solitaire/?lang=es&amp;theme=light</code>
              </p>
              <div className={d.tableWrap}>
                <table className={`${d.table} gl-stack`}>
                  <thead>
                    <tr>
                      {t.embed.cols.map((c) => (
                        <th key={c} scope="col">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PARAMS.map((p) => (
                      <tr key={p.key}>
                        <th scope="row">
                          <code>{p.key}</code>
                        </th>
                        <td data-label={t.embed.cols[1]}>
                          <code>{p.values}</code>
                        </td>
                        <td data-label={t.embed.cols[2]}>{t.embed.params[p.key]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            <h3>{t.embed.gamesH3}</h3>
            <ListFilter
              placeholder={PICK[locale].placeholder}
              all={PICK[locale].all}
              empty={PICK[locale].empty}
              count={PICK[locale].count}
              cats={LISTED_CATEGORIES.filter((c) => list.some((g) => g.category === c)).map((c) => ({
                id: c,
                label: getDictionary(locale).footer.cats[c],
                genres: genresIn(c)
                  .filter((ge) => list.some((g) => genreOf(g.id) === ge))
                  .map((ge) => ({ id: ge.id, label: ge.name[locale] })),
              }))}
              limit={12}
              more={PICK[locale].more}
            >
              <ul className={d.gameRows}>
                {list.map((g) => (
                  <li key={g.id} className={d.gameRow} data-f-item data-f-cat={g.category} data-f-genre={genreOf(g.id).id} data-f-text={`${g.name[locale]} ${g.name.en} ${g.id}`}>
                    <Link href={gameHref(locale, g)} className={d.gameRowThumb} tabIndex={-1} aria-hidden="true">
                      <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                    </Link>
                    <Link href={gameHref(locale, g)} className={d.gameRowName}>
                      {g.name[locale]}
                    </Link>
                    <EmbedButton locale={locale} game={g} variant="button" />
                  </li>
                ))}
              </ul>
            </ListFilter>
          </section>

          <section id="contribute" className={d.section}>
            <h2>{t.contribute.h2}</h2>
            <p>{t.contribute.intro}</p>
            <div className={d.folds}>
              <details className={d.fold} open>
                <summary>{t.contribute.acceptH3}</summary>
                <ul className={d.list}>
                  {t.contribute.accept.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </details>
              <details className={d.fold}>
                <summary>{t.contribute.getH3}</summary>
                <ul className={d.list}>
                  {t.contribute.get.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </details>
              <details className={d.fold}>
                <summary>{t.contribute.licenceH3}</summary>
                <ul className={d.list}>
                  {t.contribute.licence.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </details>
              <details className={d.fold}>
                <summary>{t.contribute.reviewH3}</summary>
                {t.contribute.review.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </details>
            </div>
          </section>

          <section id="submit" className={d.section}>
            <h2>{t.form.h2}</h2>
            <p className={s.muted}>{t.form.intro}</p>
            <SubmitGameForm locale={locale} />
          </section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        </div>
      </main>
    </SiteShell>
  );
}
