import { IntentLink as Link } from "@/components/IntentLink";
import { countLine } from "@/lib/countLine";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { ioAlternates, ioEntries, ioHref, ioMore, ioPath, ioSwitcher, ioWords } from "@/lib/ioGames";
import { partialMetadata, siteUrl } from "@/lib/seo";
import type { XEntry } from "@/lib/christmas";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./parkour.module.css";
import io from "./io.module.css";
import g from "./guides.module.css";

export function ioMetadata(locale: Locale) {
  const w = ioWords[locale]!;
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: ioAlternates, share: "io" });
}

/** A green cutting mat seen from above: two squads' slime land, a line looping out of one, and the blobs at its ends. */
function MatArt() {
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g stroke="#d9f2c8" strokeOpacity="0.07" strokeWidth="2">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={`v${i}`} d={`M${560 + i * 40} 0 V420`} />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <path key={`h${i}`} d={`M560 ${i * 40} H1200`} />
        ))}
      </g>
      <path d="M720 300 q-40 -70 30 -110 q70 -30 120 20 q50 60 0 110 q-70 40 -150 -20z" fill="#ff7aa8" opacity="0.9" />
      <path d="M980 150 q30 -60 100 -40 q70 30 50 110 q-30 60 -110 40 q-70 -40 -40 -110z" fill="#5fd3e8" opacity="0.9" />
      <path d="M860 250 C 930 300, 1000 300, 1020 240 S 990 140, 1040 120" fill="none" stroke="#ff7aa8" strokeWidth="14" strokeLinecap="round" strokeDasharray="1 22" opacity="0.85" />
      <circle cx="1040" cy="120" r="22" fill="#ff7aa8" />
      <circle cx="1034" cy="114" r="6" fill="#fff" opacity="0.7" />
      <circle cx="770" cy="240" r="20" fill="#ff4f8a" />
      <circle cx="1070" cy="200" r="20" fill="#2fb4d0" />
    </svg>
  );
}

export function IoGamesView({ locale }: { locale: Locale }) {
  const w = ioWords[locale]!;
  const home = localePath(locale);
  const url = `${siteUrl}${ioPath(locale)!}`;
  const main = ioEntries();
  const more = ioMore();
  const listed = [...main, ...more];
  const cover = (e: XEntry) => coverUrl(e.game.art);
  const guides = main.flatMap((e) => localizedArticlesForGame(locale, e.game.id));
  const first = main[0];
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
      mainEntity: w.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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
  const card = (e: XEntry, feature: boolean) => {
    const id = e.game.id;
    const cv = cover(e);
    return (
      <Link key={id} href={ioHref(locale, e)} className={`${x.game} ${feature ? x.feature : ""}`}>
        <div className={x.cv}>
          {cv ? (
            // eslint-disable-next-line @next/next/no-img-element -- static export
            <img src={cv} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading="lazy" decoding="async" />
          ) : (
            <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
          )}
        </div>
        <h3>{e.name[locale]}</h3>
        <p>{e.game.blurb[locale]}</p>
      </Link>
    );
  };
  return (
    <SiteShell locale={locale} alternates={ioSwitcher()}>
      <PageTracker page="io" locale={locale} />
      <main className={x.page}>
        <section className={`${x.hero} ${io.hero}`} aria-labelledby="io-title">
          <MatArt />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{countLine(locale, listed.map((e) => e.game), false)}</p>
                <h1 id="io-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro}</p>
              </div>
              {first && (
                <div className={x.card}>
                  <Link href={ioHref(locale, first)} className={x.heroCard}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                    <img src={cover(first) ?? ""} alt={coverAlt(locale, first.name[locale])} width={720} height={720} />
                  </Link>
                  <Link href={ioHref(locale, first)} className={x.cta}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 4.5v15l12.5-7.5z" />
                    </svg>
                    {w.play}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className={x.inner}>
          <section className={x.sec} aria-labelledby="io-games">
            <h2 id="io-games">{w.gamesH2}</h2>
            <p className={x.sub}>{w.gamesText}</p>
            <div className={x.grid}>{main.map((e) => card(e, true))}</div>
          </section>

          <section className={x.sec} aria-labelledby="io-more">
            <h2 id="io-more">{w.moreH2}</h2>
            <p className={x.sub}>{w.moreText}</p>
            <div className={x.grid}>{more.map((e) => card(e, false))}</div>
          </section>

          {guides.length > 0 && (
            <section className={x.sec} aria-labelledby="io-guides">
              <h2 id="io-guides">{w.guidesH2}</h2>
              <ul className={x.guides}>
                {guides.slice(0, 6).map((a) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={x.sec} aria-labelledby="io-tips">
            <h2 id="io-tips">{w.tipsH2}</h2>
            <ol className={x.tips}>
              {w.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </section>

          <section className={`${x.sec} ${x.faq}`} aria-labelledby="io-faq">
            <h2 id="io-faq">{w.faqH2}</h2>
            {w.faq.map(([q, a]) => (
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
