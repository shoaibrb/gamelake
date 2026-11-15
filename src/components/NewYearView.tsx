import Link from "next/link";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt, coverUrl } from "@/lib/games";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { fireworksEntry, newYearAlternates, newYearEntries, newYearPath, newYearWords, nyHref } from "@/lib/newyear";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { variantCoverUrl } from "@/lib/variants";
import type { XEntry } from "@/lib/christmas";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import { NyCountdown } from "./NewYearLive";
import x from "./newyear.module.css";
import g from "./guides.module.css";

export function newYearMetadata(locale: Locale) {
  const w = newYearWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: newYearAlternates });
}

/** The night sky over the hero: a skyline and three bursts that bloom out of step (still under reduced motion). */
function SkyArt() {
  const rays = (cx: number, cy: number, r: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return `M${cx + Math.cos(a) * r * 0.2} ${cy + Math.sin(a) * r * 0.2} L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
    }).join(" ");
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g className={`${x.burst} ${x.b1}`} stroke="#FFD36B" strokeWidth="4" strokeLinecap="round">
        <path d={rays(930, 120, 80, 16)} />
      </g>
      <g className={`${x.burst} ${x.b2}`} stroke="#FF5FA2" strokeWidth="3.5" strokeLinecap="round">
        <path d={rays(1080, 230, 56, 14)} />
      </g>
      <g className={`${x.burst} ${x.b3}`} stroke="#5FE3FF" strokeWidth="3" strokeLinecap="round">
        <path d={rays(780, 210, 44, 12)} />
      </g>
      <path
        d="M0 420 V352 h40 v-26 h30 v18 h36 v-58 h44 v70 h30 v-40 h24 v-26 h20 v66 h40 v-84 h36 v94 h28 v-46 h40 v-24 h26 v56 h36 v-76 h34 v92 h30 v-52 h40 v40 h32 v-70 h40 v86 h28 v-34 h36 v-26 h28 v60 h40 v-80 h36 v90 h30 v-44 h36 v26 h44 v-60 h32 v72 h28 v-30 h40 V420 Z"
        fill="#0D1420"
      />
    </svg>
  );
}

export function NewYearView({ locale }: { locale: Locale }) {
  const w = newYearWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${newYearPath(locale)}`;
  const fw = fireworksEntry();
  const all = newYearEntries();
  const cover = (e: XEntry) => variantCoverUrl(e.variant) ?? coverUrl(e.game.art);
  const guides = ["fireworks", ...all.map((e) => e.game.id)]
    .flatMap((id) => localizedArticlesForGame(locale, id))
    .filter((a) => /new-year|nye|silvester/.test(a.source));
  const listed = fw ? [fw, ...all] : all;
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
        itemListElement: listed.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${nyHref(locale, e)}`, name: e.name[locale] })),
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
  return (
    <SiteShell locale={locale} alternates={newYearAlternates}>
      <PageTracker page="newyear" locale={locale} />
      <main className={x.page}>
        <section className={x.hero} aria-labelledby="ny-title">
          <SkyArt />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{w.kicker}</p>
                <h1 id="ny-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro}</p>
              </div>
              <div className={x.card}>
                <NyCountdown label={w.midnightIn} yourTime={w.yourTime} units={w.units} happy={w.happy} />
                {fw && (
                  <Link href={`${nyHref(locale, fw)}#midnight`} className={x.cta}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
                    </svg>
                    {w.play}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className={x.inner}>
          <section className={x.sec} aria-labelledby="ny-party">
            <h2 id="ny-party">{w.partyH2}</h2>
            <p className={x.sub}>{w.partyText}</p>
            <div className={x.grid}>
              {listed.map((e) => {
                const id = e.variant?.id ?? e.game.id;
                const cv = cover(e);
                return (
                  <Link key={id} href={nyHref(locale, e)} className={`${x.game} ${id === "fireworks" ? x.feature : ""}`}>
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
              })}
            </div>
          </section>

          {guides.length > 0 && (
            <section className={x.sec} aria-labelledby="ny-guides">
              <h2 id="ny-guides">{w.guidesH2}</h2>
              <ul className={x.guides}>
                {guides.slice(0, 6).map((a) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={`${x.sec} ${x.faq}`} aria-labelledby="ny-faq">
            <h2 id="ny-faq">{w.faqH2}</h2>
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
