import { IntentLink as Link } from "@/components/IntentLink";
import { countLine } from "@/lib/countLine";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { parkourAlternates, parkourEntries, parkourMore, parkourPath, parkourWords, pkHref } from "@/lib/parkour";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { variantCoverUrl } from "@/lib/variants";
import type { XEntry } from "@/lib/christmas";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./parkour.module.css";
import g from "./guides.module.css";

export function parkourMetadata(locale: Locale) {
  const w = parkourWords[locale];
  const cv = coverUrl("rooftop");
  return pageMetadata({
    locale,
    title: w.title,
    description: w.description,
    alternates: parkourAlternates,
    image: cv ? { url: `${siteUrl}${cv}`, width: 720, height: 720, alt: coverAlt(locale, "Rooftop Scramble") } : undefined,
  });
}

/** Dusk over the rooftops: a row of roofs with a gap, and a runner in a lime hoodie leaping it. */
function RoofArt() {
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <circle cx="980" cy="150" r="70" fill="#ffb15c" opacity="0.55" />
      <path d="M0 420 V300 h120 v-30 h40 v30 h180 v-60 h60 v60 h150 V420 Z" fill="#241a3a" />
      <path d="M640 420 V270 h90 v-40 h30 v40 h220 v-70 h50 v70 h170 V420 Z" fill="#241a3a" />
      <path d="M0 420 V330 h560 V420 Z M680 420 V310 h520 V420 Z" fill="#0d1420" />
      <path d="M0 330 h560 M680 310 h520" stroke="#ff7a3d" strokeWidth="3" opacity="0.7" />
      {/* the runner mid-leap over the gap, with a dotted arc */}
      <path d="M520 326 Q 610 200 700 306" fill="none" stroke="#c8f53b" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" opacity="0.8" />
      <g transform="translate(606 214) rotate(-12)">
        <circle cx="0" cy="-26" r="9" fill="#f2c9a0" />
        <path d="M-10 -18 h20 l4 26 h-28 z" fill="#c8f53b" />
        <path d="M-9 -14 L-26 -26 M9 -14 L24 -4" stroke="#c8f53b" strokeWidth="6" strokeLinecap="round" />
        <path d="M-6 8 L-20 22 L-30 18 M6 8 L18 18 L30 10" stroke="#1d2a44" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

export function ParkourView({ locale }: { locale: Locale }) {
  const w = parkourWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${parkourPath(locale)}`;
  const main = parkourEntries();
  const more = parkourMore();
  const listed = [...main, ...more];
  const cover = (e: XEntry) => variantCoverUrl(e.variant) ?? coverUrl(e.game.art);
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
        itemListElement: listed.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${pkHref(locale, e)}`, name: e.name[locale] })),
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
    const id = e.variant?.id ?? e.game.id;
    const cv = cover(e);
    return (
      <Link key={id} href={pkHref(locale, e)} className={`${x.game} ${feature ? x.feature : ""}`}>
        <div className={x.cv}>
          {cv ? (
            // eslint-disable-next-line @next/next/no-img-element -- static export
            <img src={cv} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading="lazy" decoding="async" />
          ) : (
            <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
          )}
        </div>
        <h3>{e.name[locale]}</h3>
        <p>{(e.variant ? e.variant.blurb : e.game.blurb)[locale]}</p>
      </Link>
    );
  };
  return (
    <SiteShell locale={locale} alternates={parkourAlternates}>
      <PageTracker page="parkour" locale={locale} />
      <main className={x.page}>
        <section className={x.hero} aria-labelledby="pk-title">
          <RoofArt />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{countLine(locale, listed.map((e) => e.game), false)}</p>
                <h1 id="pk-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro}</p>
              </div>
              {first && (
                <div className={x.card}>
                  <Link href={pkHref(locale, first)} className={x.heroCard}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                    <img src={cover(first) ?? ""} alt={coverAlt(locale, first.name[locale])} width={720} height={720} />
                  </Link>
                  <Link href={pkHref(locale, first)} className={x.cta}>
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
          <section className={x.sec} aria-labelledby="pk-games">
            <h2 id="pk-games">{w.gamesH2}</h2>
            <p className={x.sub}>{w.gamesText}</p>
            <div className={x.grid}>{main.map((e) => card(e, true))}</div>
          </section>

          <section className={x.sec} aria-labelledby="pk-more">
            <h2 id="pk-more">{w.moreH2}</h2>
            <p className={x.sub}>{w.moreText}</p>
            <div className={x.grid}>{more.map((e) => card(e, false))}</div>
          </section>

          {guides.length > 0 && (
            <section className={x.sec} aria-labelledby="pk-guides">
              <h2 id="pk-guides">{w.guidesH2}</h2>
              <ul className={x.guides}>
                {guides.slice(0, 6).map((a) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={x.sec} aria-labelledby="pk-tips">
            <h2 id="pk-tips">{w.tipsH2}</h2>
            <ol className={x.tips}>
              {w.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </section>

          <section className={`${x.sec} ${x.faq}`} aria-labelledby="pk-faq">
            <h2 id="pk-faq">{w.faqH2}</h2>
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
