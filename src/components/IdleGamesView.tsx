import { IntentLink as Link } from "@/components/IntentLink";
import { countLine } from "@/lib/countLine";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { idleAlternates, idleGames, idleHref, idlePath, idleSwitcher, idleWords, IDLE_IDS } from "@/lib/idleGames";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { partialMetadata, siteUrl } from "@/lib/seo";
import { localizedArticlePath, findLocalizedArticle } from "@/lib/guides";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./friends.module.css";
import g from "./guides.module.css";
import d from "./idle.module.css";

export function idleMetadata(locale: Locale) {
  const w = idleWords[locale]!;
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: idleAlternates });
}

/** A warm evening sky with three things growing: a drop, a star, a sweet. */
function IdleArt() {
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g fill="#ffffff" opacity="0.45">
        <circle cx="180" cy="80" r="2" />
        <circle cx="460" cy="130" r="1.6" />
        <circle cx="720" cy="60" r="2.2" />
        <circle cx="1080" cy="110" r="1.8" />
      </g>
      <g transform="translate(-110 0)">
        <path d="M760 300 Q 800 240 840 300 A 40 40 0 1 1 760 300 Z" fill="#7fd3ff" opacity="0.9" />
        <circle cx="980" cy="200" r="46" fill="#ff8a3d" />
        <circle cx="980" cy="200" r="74" fill="#ff8a3d" opacity="0.16" />
        <circle cx="1170" cy="300" r="38" fill="#fff7ee" />
        <path d="M1170 262 A38 38 0 0 1 1208 300 L1170 300 Z" fill="#ff4f72" />
        <path d="M1170 338 A38 38 0 0 1 1132 300 L1170 300 Z" fill="#ff4f72" />
        <path d="M800 340 C 860 380, 920 380, 960 340 S 1080 300, 1130 330" fill="none" stroke="#ffd98a" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      </g>
      <path d="M0 420 V380 Q 300 350 600 372 T 1200 360 V420 Z" fill="#0d1420" />
    </svg>
  );
}

export function IdleGamesView({ locale }: { locale: Locale }) {
  const w = idleWords[locale]!;
  const home = localePath(locale);
  const url = `${siteUrl}${idlePath(locale)}`;
  const list = idleGames();
  const guide = locale === "en" ? findLocalizedArticle("en", "best-idle-games") : undefined;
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
        numberOfItems: list.length,
        itemListElement: list.map((gm, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${idleHref(locale, gm)}`, name: gm.name[locale] })),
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
    <SiteShell locale={locale} alternates={idleSwitcher()}>
      <PageTracker page="idle" locale={locale} />
      <main className={x.page}>
        <section className={x.hero} aria-labelledby="idle-title">
          <IdleArt />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{countLine(locale, list, false)}</p>
                <h1 id="idle-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro(list.length)}</p>
              </div>
            </div>
          </div>
        </section>

        <div className={x.inner}>
          <section className={x.sec} aria-labelledby="idle-games">
            <h2 id="idle-games">{w.gamesH2}</h2>
            <div className={d.list}>
              {list.map((gm) => {
                const cv = coverUrl(gm.art);
                const name = gm.name[locale];
                const [grows, reset] = w.grows[gm.id as (typeof IDLE_IDS)[number]];
                return (
                  <Link key={gm.id} href={idleHref(locale, gm)} className={d.row} data-game={gm.id}>
                    <span className={d.cv}>
                      {cv ? (
                        // eslint-disable-next-line @next/next/no-img-element -- static export
                        <img src={cv} alt={coverAlt(locale, name)} width={720} height={720} loading="lazy" decoding="async" />
                      ) : (
                        <GameArt art={gm.art} alt={coverAlt(locale, name)} />
                      )}
                    </span>
                    <span className={d.text}>
                      <h3>{name}</h3>
                      <span className={d.grows}>{grows}</span>
                      <span className={d.reset}>
                        <b>{w.resetLabel}:</b> {reset}
                      </span>
                    </span>
                    <span className={d.play}>{w.play}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className={x.sec} aria-labelledby="idle-what">
            <h2 id="idle-what">{w.whatH2}</h2>
            {w.what.map((p) => (
              <p key={p} className={d.p}>
                {p}
              </p>
            ))}
            {guide && w.guideLink && (
              <p className={d.p}>
                <Link href={localizedArticlePath(guide)} className={d.link}>
                  {w.guideLink} →
                </Link>
              </p>
            )}
          </section>

          <section className={x.sec} aria-labelledby="idle-tips">
            <h2 id="idle-tips">{w.tipsH2}</h2>
            <div className={d.tips}>
              {w.tips.map(([h, p]) => (
                <div key={h} className={d.tip}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={`${x.sec} ${x.faq}`} aria-labelledby="idle-faq">
            <h2 id="idle-faq">{w.faqH2}</h2>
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
