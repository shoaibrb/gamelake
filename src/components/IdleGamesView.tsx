import { IntentLink as Link } from "@/components/IntentLink";
import featuredData from "@/data/featured.json";
import type { FeaturedSetting } from "@/lib/featured";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import type { Game } from "@/lib/games";
import { findLocalizedArticle, localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { IDLE_INDEXED, idleAll, idleGames, idleHref, idlePath, idleSwitcher, idleWords, type IdleId } from "@/lib/idleGames";
import { idlePage } from "@/lib/idlePage";
import { byPopularity } from "@/lib/popular";
import { quickStart } from "@/content/quickstart";
import { indexOnly, partialMetadata, siteUrl } from "@/lib/seo";
import { GameArt } from "./GameArt";
import { IoHeroCta } from "./IoHeroCta";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./parkour.module.css";
import io from "./io.module.css";
import d from "./idle.module.css";
import g from "./guides.module.css";

export function idleMetadata(locale: Locale) {
  const w = idleWords[locale];
  const md = partialMetadata({ locale, title: w.title, description: w.description, alternates: idleAll, share: "cat-idle" });
  return indexOnly(md, locale, idleAll, IDLE_INDEXED);
}

/** Each game's own colour (its cover's) and the ink that reads on it (WebAIM AA): outlines, names and Play buttons. */
const COLOUR: Record<IdleId, [string, string]> = {
  lanternnight: ["#ffb54a", "#1a0b06"],
  puddle: ["#6fd6c7", "#071a17"],
  starseed: ["#c9b8ff", "#130b2e"],
  candycounter: ["#ff9fc2", "#2a0714"],
};
/** The hero's patchwork, as in the mockup: the first game big with its outline, three more tilted round it. */
const PATCH = [d.p0, d.p1, d.p2, d.p3];
const ORDER: IdleId[] = ["lanternnight", "puddle", "starseed", "candycounter"];

function Cover({ game, locale, lazy = true }: { game: Game; locale: Locale; lazy?: boolean }) {
  const cv = coverUrl(game.art);
  const alt = coverAlt(locale, game.name[locale]);
  return cv ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img src={cv} alt={alt} width={720} height={720} loading={lazy ? "lazy" : undefined} decoding="async" />
  ) : (
    <span>
      <GameArt art={game.art} alt={alt} />
    </span>
  );
}

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.5v15l12.5-7.5z" />
  </svg>
);

/**
 * The idle category's page (27 Nov 2026), built to the canvas "Idle games category page": the four covers as a patchwork with the
 * featured game's buttons and the away note, "Pick what to grow", a table to choose the first game, how each plays (their How to
 * play lines), what idle games are, tips, guides and an FAQ. Words in src/lib/idlePage.ts.
 */
export function IdleGamesView({ locale }: { locale: Locale }) {
  const w = idleWords[locale];
  const p = idlePage[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${idlePath(locale)}`;
  // the mockup's order (newest first) until play data ranks them
  const list = byPopularity(ORDER.flatMap((id) => idleGames().filter((gm) => gm.id === id)).map((gm) => ({ id: gm.id, gm }))).map((r) => r.gm);
  const n = list.length;
  const gw = (gm: Game) => p.games[gm.id as IdleId];
  const style = (gm: Game) => {
    const [c, ink] = COLOUR[gm.id as IdleId] ?? ["#c8f53b", "#0d1420"];
    return { "--g": c, "--g-ink": ink } as React.CSSProperties;
  };
  const howTo = (gm: Game) => {
    const arts = localizedArticlesForGame(locale, gm.id);
    return arts.find((a) => a.slug.startsWith("how-to-play")) ?? arts[0];
  };
  const best = findLocalizedArticle(locale, "best-idle-games");
  const guides = [...(best ? [best] : []), ...list.flatMap((gm) => localizedArticlesForGame(locale, gm.id))].filter(
    (a, i, all) => all.findIndex((b) => b.slug === a.slug) === i,
  );
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: w.h1,
      description: w.description,
      url,
      inLanguage: hreflang[locale],
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: n,
        itemListElement: list.map((gm, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${idleHref(locale, gm)}`, name: gm.name[locale] })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GameLake", item: `${siteUrl}${home}` },
        { "@type": "ListItem", position: 2, name: w.nav, item: url },
      ],
    },
  ];
  return (
    <SiteShell locale={locale} alternates={idleSwitcher()}>
      <PageTracker page="idle" locale={locale} />
      <main className={io.page}>
        <section className={`${io.hero} ${d.hero}`} aria-labelledby="idle-title">
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={d.heroGrid}>
              <div className={io.heroText}>
                <p className={io.badge}>{p.badge.replaceAll("{n}", String(n))}</p>
                <h1 id="idle-title" className={io.title}>
                  {w.h1}
                </h1>
                <p className={io.lead}>{p.lead}</p>
                <IoHeroCta
                  locale={locale}
                  cat="idle"
                  styles={io}
                  items={list.map((gm) => ({ id: gm.id, href: idleHref(locale, gm), name: gm.name[locale] }))}
                  built={featuredData as FeaturedSetting}
                  play={w.play}
                  friends={p.friends}
                />
                <p className={d.away}>
                  <span className={d.ring} aria-hidden="true" />
                  <span>
                    <b>{p.awayT}</b>
                    <span>{p.awayD}</span>
                  </span>
                </p>
              </div>
              <div className={d.patch} aria-hidden="true">
                {list.slice(0, 4).map((gm, i) => (
                  <Link key={gm.id} href={idleHref(locale, gm)} tabIndex={-1} className={`${d.tile} ${PATCH[i]}`} style={style(gm)}>
                    <Cover game={gm} locale={locale} lazy={false} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className={x.inner}>
          <section className={io.sec} aria-labelledby="idle-pick">
            <h2 id="idle-pick">{p.pickH2}</h2>
            <p className={io.sub}>{p.pickSub}</p>
            <div className={io.rooms}>
              {list.map((gm) => {
                const t = gw(gm);
                return (
                  <article key={gm.id} className={io.room} style={style(gm)}>
                    <Link href={idleHref(locale, gm)} className={io.roomCover} tabIndex={-1}>
                      <Cover game={gm} locale={locale} />
                    </Link>
                    <div className={io.roomBody}>
                      <h3 className={d.name}>
                        <Link href={idleHref(locale, gm)}>{gm.name[locale]}</Link>
                      </h3>
                      <p>{t.grow}</p>
                      <div className={io.chips}>
                        {t.chips.map((c) => (
                          <span key={c} className={`${io.chip} ${d.chip}`}>
                            {c}
                          </span>
                        ))}
                      </div>
                      <p className={d.reset}>
                        <b>{p.resetLabel}:</b> {t.reset}
                      </p>
                      <Link href={idleHref(locale, gm)} className={io.play} data-game={gm.id}>
                        <PlayIcon />
                        {p.playShort}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={io.sec} aria-labelledby="idle-first">
            <h2 id="idle-first">{p.tableH2}</h2>
            <p className={io.sub}>{p.tableSub}</p>
            <div className={io.tableWrap}>
              <table className={io.table}>
                <thead>
                  <tr>
                    {p.heads.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {list.map((gm) => {
                    const t = gw(gm);
                    return (
                      <tr key={gm.id} style={style(gm)}>
                        <th scope="row">
                          <Link href={idleHref(locale, gm)}>{gm.name[locale]}</Link>
                        </th>
                        <td data-h={p.heads[1]}>{t.short}</td>
                        <td data-h={p.heads[2]}>{t.skill}</td>
                        <td data-h={p.heads[3]}>{t.resetShort}</td>
                        <td data-h={p.heads[4]}>{t.pick}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className={io.sec} aria-labelledby="idle-how">
            <h2 id="idle-how">{p.howH2}</h2>
            <p className={io.sub}>{p.howSub}</p>
            <div className={io.spots}>
              {list.map((gm, i) => {
                const steps = quickStart(locale, gm.id, gm.id) ?? [];
                const guide = howTo(gm);
                return (
                  <div key={gm.id} className={`${io.spot} ${i % 2 ? io.flip : ""}`} style={style(gm)}>
                    <Link href={idleHref(locale, gm)} className={io.spotCover} tabIndex={-1}>
                      <Cover game={gm} locale={locale} />
                    </Link>
                    <div className={io.spotBody}>
                      <h3>{gm.name[locale]}</h3>
                      <ol className={io.steps}>
                        {steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                      <div className={io.spotLinks}>
                        <Link href={idleHref(locale, gm)} className={io.play} data-game={gm.id}>
                          <PlayIcon />
                          {w.play.replace("{name}", gm.name[locale])}
                        </Link>
                        {guide && (
                          <Link href={localizedArticlePath(guide)} className={io.textLink}>
                            {p.guide} ›
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={io.sec} aria-labelledby="idle-what">
            <h2 id="idle-what">{p.whatH2}</h2>
            <div className={io.what}>
              <div className={io.prose}>
                {p.what.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {best && p.guideLink && (
                  <p>
                    <Link href={localizedArticlePath(best)} className={io.textLink}>
                      {p.guideLink} ›
                    </Link>
                  </p>
                )}
              </div>
              <ul className={io.facts}>
                {p.facts.map(([t, s]) => (
                  <li key={t}>
                    <b>{t}</b>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={io.sec} aria-labelledby="idle-tips">
            <h2 id="idle-tips">{p.tipsH2}</h2>
            <ol className={`${io.tips} ${d.tips}`}>
              {p.tips.map(([t, s]) => (
                <li key={t}>
                  <b>{t}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </section>

          {guides.length > 0 && (
            <section className={io.sec} aria-labelledby="idle-guides">
              <h2 id="idle-guides">{p.guidesH2}</h2>
              <ul className={x.guides}>
                {guides.slice(0, 8).map((a) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={`${io.sec} ${x.faq}`} aria-labelledby="idle-faq">
            <h2 id="idle-faq">{p.faqH2}</h2>
            {p.faq.map(([q, a]) => (
              <div key={q} className={x.qa}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        </div>
      </main>
    </SiteShell>
  );
}
