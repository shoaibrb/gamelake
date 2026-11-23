import { IntentLink as Link } from "@/components/IntentLink";
import featuredData from "@/data/featured.json";
import type { FeaturedSetting } from "@/lib/featured";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { ioAlternates, ioEntries, ioHref, ioMore, ioPath, ioSwitcher, ioWords } from "@/lib/ioGames";
import { ioPage, type IoPageWords } from "@/lib/ioPage";
import { byPopularity } from "@/lib/popular";
import { quickStart } from "@/content/quickstart";
import { partialMetadata, siteUrl } from "@/lib/seo";
import type { XEntry } from "@/lib/christmas";
import { GameArt } from "./GameArt";
import { IoHeroCta } from "./IoHeroCta";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./parkour.module.css";
import io from "./io.module.css";
import g from "./guides.module.css";

export function ioMetadata(locale: Locale) {
  const w = ioWords[locale]!;
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: ioAlternates, share: "io" });
}

/** Each io game's own colour (its cover's) and the ink that reads on it: the cards' Play buttons and outlines. */
const COLOUR: Record<keyof IoPageWords["games"], [string, string]> = {
  goosquad: ["#ff6f9f", "#1d0b12"],
  kitefight: ["#f5b04a", "#2a1600"],
  fireflychoir: ["#f2c86b", "#1a1400"],
  shadowtag: ["#f4e04d", "#1c1a05"],
  dominorush: ["#ff5a4e", "#1f0605"],
};
/** Where each cover sits in the hero's patchwork on wide screens: left, top, size, turn. */
const PATCH: [number, number, number, number][] = [
  [0, 30, 300, -4],
  [270, 0, 220, 5],
  [300, 240, 200, -3],
  [500, 60, 180, 4],
  [470, 260, 210, -6],
];

function Cover({ e, locale, className, lazy = true }: { e: XEntry; locale: Locale; className?: string; lazy?: boolean }) {
  const cv = coverUrl(e.game.art);
  return cv ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img className={className} src={cv} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading={lazy ? "lazy" : undefined} decoding="async" />
  ) : (
    <span className={className}>
      <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
    </span>
  );
}

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.5v15l12.5-7.5z" />
  </svg>
);

/**
 * The io category's page, built to the canvas Shoaib approved on 23 Nov 2026:
 * the five covers as a patchwork, "Pick a room", a table to choose the first game, how each plays, what io games are, tips,
 * guides, more big rooms and an FAQ. Words in src/lib/ioPage.ts; every game's hook is its blurb and its steps its How to play lines.
 */
export function IoGamesView({ locale }: { locale: Locale }) {
  const w = ioWords[locale]!;
  const p = ioPage[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${ioPath(locale)!}`;
  const main = ioEntries();
  const more = ioMore();
  const listed = [...main, ...more];
  const guides = main.flatMap((e) => localizedArticlesForGame(locale, e.game.id));
  const ranked = byPopularity(main.map((e) => ({ id: e.game.id, e }))).map((r) => r.e);
  const words = (e: XEntry) => p.games[e.game.id as keyof IoPageWords["games"]];
  const colour = (e: XEntry) => COLOUR[e.game.id as keyof IoPageWords["games"]] ?? ["#c8f53b", "#0d1420"];
  const style = (e: XEntry) => ({ "--g": colour(e)[0], "--g-ink": colour(e)[1] }) as React.CSSProperties;
  const howTo = (e: XEntry) => {
    const arts = localizedArticlesForGame(locale, e.game.id);
    return arts.find((a) => a.slug.startsWith("how-to-play")) ?? arts[0];
  };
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
        numberOfItems: listed.length,
        itemListElement: listed.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${ioHref(locale, e)}`, name: e.name[locale] })),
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
    <SiteShell locale={locale} alternates={ioSwitcher()}>
      <PageTracker page="io" locale={locale} />
      <main className={io.page}>
        <section className={io.hero} aria-labelledby="io-title">
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={io.heroGrid}>
              <div className={io.heroText}>
                <p className={io.badge}>{p.badge.replace("{n}", String(main.length))}</p>
                <h1 id="io-title" className={io.title}>
                  {w.h1}
                </h1>
                <p className={io.lead}>{p.lead}</p>
                <IoHeroCta
                  locale={locale}
                  items={ranked.map((e) => ({ id: e.game.id, href: ioHref(locale, e), name: e.name[locale] }))}
                  built={featuredData as FeaturedSetting}
                  play={w.play}
                  friends={p.friends}
                />
              </div>
              <div className={io.patch} aria-hidden="true">
                {main.map((e, i) => {
                  const [l, t, s, r] = PATCH[i % PATCH.length];
                  return (
                    <Link
                      key={e.game.id}
                      href={ioHref(locale, e)}
                      tabIndex={-1}
                      className={io.tile}
                      style={{ ...style(e), "--l": `${l}px`, "--t": `${t}px`, "--s": `${s}px`, "--r": `${r}deg` } as React.CSSProperties}
                    >
                      <Cover e={e} locale={locale} lazy={false} />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className={x.inner}>
          <section className={io.sec} aria-labelledby="io-pick">
            <h2 id="io-pick">{p.pickH2}</h2>
            <p className={io.sub}>{p.pickSub}</p>
            <div className={io.rooms}>
              {main.map((e) => {
                const gw = words(e);
                return (
                  <article key={e.game.id} className={io.room} style={style(e)}>
                    <Link href={ioHref(locale, e)} className={io.roomCover} tabIndex={-1}>
                      <Cover e={e} locale={locale} />
                    </Link>
                    <div className={io.roomBody}>
                      <h3>
                        <Link href={ioHref(locale, e)}>{e.name[locale]}</Link>
                      </h3>
                      <p>{e.game.blurb[locale]}</p>
                      <div className={io.chips}>
                        <span className={io.chip}>{gw.squads ? p.squads : p.solo}</span>
                        <span className={io.chip}>{gw.kind}</span>
                      </div>
                      <Link href={ioHref(locale, e)} className={io.play} data-game={e.game.id}>
                        <PlayIcon />
                        {p.playShort}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className={io.sec} aria-labelledby="io-first">
            <h2 id="io-first">{p.tableH2}</h2>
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
                  {main.map((e) => {
                    const gw = words(e);
                    return (
                      <tr key={e.game.id} style={style(e)}>
                        <th scope="row">
                          <Link href={ioHref(locale, e)}>{e.name[locale]}</Link>
                        </th>
                        <td data-h={p.heads[1]}>{gw.win}</td>
                        <td data-h={p.heads[2]}>{gw.squads ? p.squads : p.solo}</td>
                        <td data-h={p.heads[3]}>{gw.ctl}</td>
                        <td data-h={p.heads[4]}>{gw.first}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className={io.sec} aria-labelledby="io-how">
            <h2 id="io-how">{p.howH2}</h2>
            <p className={io.sub}>{p.howSub}</p>
            <div className={io.spots}>
              {main.map((e, i) => {
                const steps = quickStart(locale, e.game.id, e.game.id) ?? [];
                const guide = howTo(e);
                return (
                  <div key={e.game.id} className={`${io.spot} ${i % 2 ? io.flip : ""}`} style={style(e)}>
                    <Link href={ioHref(locale, e)} className={io.spotCover} tabIndex={-1}>
                      <Cover e={e} locale={locale} />
                    </Link>
                    <div className={io.spotBody}>
                      <h3>{e.name[locale]}</h3>
                      <ol className={io.steps}>
                        {steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                      <div className={io.spotLinks}>
                        <Link href={ioHref(locale, e)} className={io.play} data-game={e.game.id}>
                          <PlayIcon />
                          {w.play.replace("{name}", e.name[locale])}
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

          <section className={io.sec} aria-labelledby="io-what">
            <h2 id="io-what">{p.whatH2}</h2>
            <div className={io.what}>
              <div className={io.prose}>
                {p.what.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <ul className={io.facts}>
                {p.facts.map(([t, d]) => (
                  <li key={t}>
                    <b>{t}</b>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={io.sec} aria-labelledby="io-tips">
            <h2 id="io-tips">{w.tipsH2}</h2>
            <p className={io.sub}>{p.tipsSub}</p>
            <ol className={io.tips}>
              {p.tips.map(([t, d], i) => (
                <li key={t}>
                  <span className={io.num}>{i + 1}</span>
                  <b>{t}</b>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
          </section>

          {guides.length > 0 && (
            <section className={io.sec} aria-labelledby="io-guides">
              <h2 id="io-guides">{w.guidesH2}</h2>
              <ul className={x.guides}>
                {guides.slice(0, 8).map((a) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={io.sec} aria-labelledby="io-more">
            <h2 id="io-more">{w.moreH2}</h2>
            <p className={io.sub}>{w.moreText}</p>
            <div className={io.more}>
              {more.map((e) => (
                <Link key={e.game.id} href={ioHref(locale, e)} className={io.moreCard} data-game={e.game.id}>
                  <Cover e={e} locale={locale} />
                  <span>{e.name[locale]}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className={`${io.sec} ${x.faq}`} aria-labelledby="io-faq">
            <h2 id="io-faq">{w.faqH2}</h2>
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
