import Link from "next/link";
import { christmasAlternates, christmasAll, christmasEntries, christmasGroups, christmasPath, christmasWords, entryHref } from "@/lib/christmas";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt } from "@/lib/games";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { variantCoverUrl } from "@/lib/variants";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./christmas.module.css";
import g from "./guides.module.css";
import s from "./site.module.css";

/** English slugs of the Christmas guides, shown first. */
const XMAS_GUIDES = ["christmas-word-scramble", "christmas-trivia-questions", "christmas-party-games", "christmas-games-for-family", "christmas-riddles-with-answers"];

export function christmasMetadata(locale: Locale) {
  const w = christmasWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: christmasAlternates });
}

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
        p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function ChristmasView({ locale }: { locale: Locale }) {
  const w = christmasWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${christmasPath(locale)}`;
  const all = christmasAll();
  const quiz = all.find((e) => e.game.id === "xmasquiz" && !e.variant);
  const ids = new Set(all.map((e) => e.game.id));
  const guides = [...ids]
    .flatMap((id) => localizedArticlesForGame(locale, id))
    .filter((a) => XMAS_GUIDES.includes(a.source) || /christmas|xmas/.test(a.source));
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
        numberOfItems: all.length,
        itemListElement: all.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${entryHref(locale, e)}`, name: e.name[locale] })),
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
    <SiteShell locale={locale} alternates={christmasAlternates}>
      <PageTracker page="christmas" locale={locale} />
      <main className={`${g.main} ${x.wrap}`}>
        <nav aria-label={w.breadcrumb} className={g.crumbs}>
          <Link href={home}>GameLake</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{w.nav}</span>
        </nav>
        <section className={x.hero} aria-labelledby="xm-title">
          <div className={x.snow} aria-hidden="true" />
          <div className={x.heroText}>
            <span className={x.chip}>🎄 {w.nav}</span>
            <h1 id="xm-title" className={x.heroTitle}>{w.h1}</h1>
            <p className={x.heroAnswer}>
              <Rich text={w.intro} />
            </p>
            {quiz && (
              <Link href={entryHref(locale, quiz)} className={x.cta}>
                {w.cta}
              </Link>
            )}
          </div>
        </section>

        {christmasGroups.map((grp) => (
          <section key={grp.id} className={`${s.section} ${x.group}`} aria-labelledby={`xm-${grp.id}`}>
            <div className={s.sectionHead}>
              <h2 id={`xm-${grp.id}`} className={s.sectionTitle}>{w.groups[grp.id].title}</h2>
            </div>
            <p className={x.groupText}>{w.groups[grp.id].text}</p>
            <div className={x.grid}>
              {christmasEntries(grp.ids).map((e) => (
                <Link key={e.variant?.id ?? e.game.id} href={entryHref(locale, e)} className={s.card}>
                  <div className={s.thumb}>
                    {variantCoverUrl(e.variant) ? (
                      // eslint-disable-next-line @next/next/no-img-element -- static export
                      <img src={variantCoverUrl(e.variant)!} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
                    )}
                  </div>
                  <p className={s.cardTitle}>{e.name[locale]}</p>
                  <p className={s.cardMeta}>{(e.variant ? e.variant.blurb : e.game.blurb)[locale]}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {guides.length > 0 && (
          <section className={s.section} aria-labelledby="xm-guides">
            <div className={s.sectionHead}>
              <h2 id="xm-guides" className={s.sectionTitle}>{w.guidesH2}</h2>
            </div>
            <ul className={g.cards}>
              {guides.slice(0, 8).map((a) => (
                <li key={a.slug}>
                  <Link href={localizedArticlePath(a)} className={g.card}>
                    <strong>{a.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={s.section} aria-labelledby="xm-faq">
          <div className={s.sectionHead}>
            <h2 id="xm-faq" className={s.sectionTitle}>{w.faqH2}</h2>
          </div>
          <div className={g.faq}>
            {w.faq.map(([q, a]) => (
              <div key={q} className={g.faqItem}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
    </SiteShell>
  );
}
