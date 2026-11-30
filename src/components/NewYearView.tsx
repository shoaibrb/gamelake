import { IntentLink as Link } from "@/components/IntentLink";
import { orgRef } from "@/lib/orgSchema";
import { countLine } from "@/lib/countLine";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { quizEntry, newYearAlternates, newYearOwn, newYearEntries, newYearPath, newYearWords, nyHref } from "@/lib/newyear";
import { partialMetadata, siteUrl } from "@/lib/seo";
import { variantCoverUrl } from "@/lib/variants";
import type { XEntry } from "@/lib/christmas";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import { OccasionClock } from "./OccasionClock";
import { clockWords } from "@/lib/occasionClock";
import x from "./newyear.module.css";
import g from "./guides.module.css";
import { BundleBrand } from "@/games/shared/SponsorMark";

export function newYearMetadata(locale: Locale) {
  const w = newYearWords[locale];
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: newYearOwn, share: "newyear" });
}

/** The night skyline at the foot of the hero (stretches to any width). */
function SkyArt() {
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <path
        d="M0 420 V352 h40 v-26 h30 v18 h36 v-58 h44 v70 h30 v-40 h24 v-26 h20 v66 h40 v-84 h36 v94 h28 v-46 h40 v-24 h26 v56 h36 v-76 h34 v92 h30 v-52 h40 v40 h32 v-70 h40 v86 h28 v-34 h36 v-26 h28 v60 h40 v-80 h36 v90 h30 v-44 h36 v26 h44 v-60 h32 v72 h28 v-30 h40 V420 Z"
        fill="#0D1420"
      />
    </svg>
  );
}

/** The fireworks over the skyline: one fixed-size layer, so they never grow into the text or the countdown card on wide screens. */
function Bursts() {
  const rays = (cx: number, cy: number, r: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return `M${cx + Math.cos(a) * r * 0.2} ${cy + Math.sin(a) * r * 0.2} L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
    }).join(" ");
  return (
    <svg className={x.bursts} viewBox="0 0 1200 420" aria-hidden="true">
      {/* fixed size, centred under the content: low between the card and the skyline, never under the card or text; phones see x 405–795 */}
      <g className={`${x.burst} ${x.b1}`} stroke="#FFD36B" strokeWidth="3.5" strokeLinecap="round">
        <path d={rays(1010, 262, 50, 16)} />
      </g>
      <g className={`${x.burst} ${x.b2}`} stroke="#FF5FA2" strokeWidth="3" strokeLinecap="round">
        <path d={rays(870, 282, 34, 14)} />
      </g>
      <g className={`${x.burst} ${x.b3}`} stroke="#5FE3FF" strokeWidth="3" strokeLinecap="round">
        <path d={rays(1140, 290, 30, 12)} />
      </g>
      <g className={`${x.burst} ${x.b2}`} stroke="#FFD36B" strokeWidth="3" strokeLinecap="round">
        <path d={rays(470, 284, 36, 14)} />
      </g>
      <g className={`${x.burst} ${x.b3}`} stroke="#FF5FA2" strokeWidth="3" strokeLinecap="round">
        <path d={rays(640, 300, 28, 12)} />
      </g>
      <g className={`${x.burst} ${x.b1}`} stroke="#5FE3FF" strokeWidth="3" strokeLinecap="round">
        <path d={rays(760, 270, 24, 12)} />
      </g>
    </svg>
  );
}

export function NewYearView({ locale }: { locale: Locale }) {
  const w = newYearWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${newYearPath(locale)}`;
  const fw = quizEntry();
  const all = newYearEntries();
  const cover = (e: XEntry) => variantCoverUrl(e.variant) ?? coverUrl(e.game.art);
  const guides = [...new Set([fw?.game.id ?? "xmasquiz", ...all.map((e) => e.game.id)])]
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
      publisher: orgRef,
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
    <SiteShell locale={locale} alternates={newYearAlternates} look="ny">
      <PageTracker page="newyear" locale={locale} />
      <main className={x.page}>
        <section className={x.hero} aria-labelledby="ny-title">
          <SkyArt />
          <Bursts />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{countLine(locale, listed.map((e) => e.game), false)}</p>
                <h1 id="ny-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro}</p>
              </div>
              <div className={x.card}>
                <BundleBrand id="xmas" place="page" locale={locale} className={x.sponsor} />
                <OccasionClock
                  targets={[{ m: 1, d: 1, name: clockWords[locale].ny, greet: w.happy, days: 7 }]}
                  units={w.units}
                  note={w.yourTime}
                  cls={{ box: x.count, head: x.countHead, label: x.countLabel, note: x.countNote, units: x.units, unit: x.unit, greet: x.happy }}
                />
                {fw && (
                  <Link href={nyHref(locale, fw)} className={x.cta}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M5 3l14 9-14 9V3z" />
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
                  <Link key={id} href={nyHref(locale, e)} className={`${x.game} ${id === "xmasquiz-newyear" ? x.feature : ""}`}>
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
