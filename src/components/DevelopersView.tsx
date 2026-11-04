import Link from "next/link";
import { embeddableGames, coverAlt } from "@/lib/games";
import { locales, type Locale } from "@/lib/i18n";
import { developersPath, developersStrings } from "@/lib/developerStrings";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { EmbedButton } from "./EmbedDialog";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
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
  { key: "lang", values: "en, es, pt, tr, fr, de" },
  { key: "theme", values: "auto, dark, light" },
  { key: "accent", values: "ff6b2c" },
  { key: "bg", values: "transparent, ffffff" },
  { key: "radius", values: "0 – 32" },
  { key: "mode", values: "daily" },
];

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
      <main className={s.main}>
        <div className={`${s.content} ${d.page}`}>
          <header className={d.hero}>
            <h1>{t.h1}</h1>
            <p className={d.lead}>{t.lead}</p>
            <nav className={d.jump} aria-label={t.h1}>
              <a href="#embed">{t.jumpEmbed}</a>
              <a href="#contribute">{t.jumpContribute}</a>
            </nav>
          </header>

          <section id="embed" className={d.section}>
            <h2>{t.embed.h2}</h2>
            {t.embed.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className={d.cardBox}>
              <h3>{t.embed.rulesH3}</h3>
              <ul className={d.list}>
                {t.embed.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <h3>{t.embed.paramsH3}</h3>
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
            <h3>{t.embed.gamesH3}</h3>
            <div className={d.gameGrid}>
              {list.map((g) => (
                <div key={g.id} className={d.gameCard}>
                  <Link href={gameHref(locale, g)} className={d.gameThumb} tabIndex={-1} aria-hidden="true">
                    <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                  </Link>
                  <Link href={gameHref(locale, g)}>
                    <strong>{g.name[locale]}</strong>
                  </Link>
                  <EmbedButton locale={locale} game={g} variant="button" />
                </div>
              ))}
            </div>
          </section>

          <section id="contribute" className={d.section}>
            <h2>{t.contribute.h2}</h2>
            <p>{t.contribute.intro}</p>
            <div className={d.twoCol}>
              <div className={d.cardBox}>
                <h3>{t.contribute.acceptH3}</h3>
                <ul className={d.list}>
                  {t.contribute.accept.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className={d.cardBox}>
                <h3>{t.contribute.getH3}</h3>
                <ul className={d.list}>
                  {t.contribute.get.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={d.cardBox}>
              <h3>{t.contribute.licenceH3}</h3>
              <ul className={d.list}>
                {t.contribute.licence.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <h3>{t.contribute.reviewH3}</h3>
            {t.contribute.review.map((p) => (
              <p key={p}>{p}</p>
            ))}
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
