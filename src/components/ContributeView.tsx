import { IntentLink as Link } from "@/components/IntentLink";
import { contributePath, contributeStrings } from "@/lib/contributeStrings";
import { developersPath } from "@/lib/developerStrings";
import { locales, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { ContributeForms } from "./ContributeForms";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import { ThanksWall } from "./ThanksWall";
import { TranslationReview } from "./TranslationReview";
import s from "./site.module.css";
import c from "./contribute.module.css";

export const contributeAlternates = Object.fromEntries(locales.map((l) => [l, contributePath(l)])) as Record<Locale, string>;

export function contributeMetadata(locale: Locale) {
  const t = contributeStrings[locale];
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, alternates: contributeAlternates });
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ICONS = {
  translate: (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  ),
  suggest: (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" />
    </svg>
  ),
  bug: (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <rect x="8" y="8" width="8" height="12" rx="4" />
      <path d="M12 8V5M4 13h4M16 13h4M5 7l3 3M19 7l-3 3M5 20l3-3M19 20l-3-3" />
    </svg>
  ),
  fix: (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 7l3 3" />
    </svg>
  ),
  idea: (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
  ),
  make: (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  ),
};

/** "Contribute": ways to help, translation review, bug and game forms, and the Thank-you wall. */
export function ContributeView({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t.h1,
    description: t.metaDescription,
    url: `${siteUrl}${contributeAlternates[locale]}`,
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
  };
  const ways: { key: keyof typeof ICONS; tone: string; href: string; internal: boolean }[] = [
    { key: "translate", tone: c.iconTeal, href: "#translations", internal: false },
    { key: "suggest", tone: c.iconLime, href: "#suggest", internal: false },
    { key: "bug", tone: c.iconOrange, href: "#bug", internal: false },
    { key: "fix", tone: c.iconTeal, href: "#bug", internal: false },
    { key: "idea", tone: c.iconLime, href: "#suggest", internal: false },
    { key: "make", tone: c.iconTeal, href: developersPath(locale), internal: true },
  ];
  return (
    <SiteShell locale={locale} alternates={contributeAlternates}>
      <PageTracker page="contribute" locale={locale} />
      <main className={s.main}>
        <div className={`${s.content} ${c.page}`}>
          <header className={c.hero}>
            <div className={c.heroText}>
              <span className={c.eyebrow}>Contribute</span>
              <h1>{t.h1}</h1>
              <p className={c.lead}>{t.lead}</p>
              <div className={c.heroBtns}>
                <a className={`${c.btn} ${c.btnPrimary}`} href="#bug">
                  {t.heroBug}
                </a>
                <a className={`${c.btn} ${c.btnGhost}`} href="#translations">
                  {t.heroTranslate}
                </a>
              </div>
            </div>
            <div className={c.ripples} aria-hidden="true">
              <svg width="240" height="190" viewBox="0 0 260 200">
                <circle cx="130" cy="100" r="92" fill="none" stroke="#1FD1C1" strokeOpacity="0.35" strokeWidth="3" />
                <circle cx="130" cy="100" r="66" fill="none" stroke="#1FD1C1" strokeOpacity="0.6" strokeWidth="3" />
                <rect x="92" y="62" width="76" height="76" rx="22" fill="#C8F53B" />
                <path d="M118 82v36l30-18z" fill="#0A1F2B" />
              </svg>
            </div>
          </header>

          <section className={c.section} aria-labelledby="ways-title">
            <h2 id="ways-title">{t.waysTitle}</h2>
            <div className={c.ways}>
              {ways.map((w) => {
                const way = t.ways[w.key];
                return (
                  <div key={w.key} className={c.way}>
                    <span className={`${c.icon} ${w.tone}`}>{ICONS[w.key]}</span>
                    <h3>{way.title}</h3>
                    <p>{way.body}</p>
                    {w.internal ? <Link href={w.href}>{way.link}</Link> : <a href={w.href}>{way.link}</a>}
                  </div>
                );
              })}
            </div>
          </section>

          <TranslationReview locale={locale} />
          <ContributeForms locale={locale} />
          <ThanksWall locale={locale} />

          <p className={c.contact}>
            {t.email} <a href="mailto:hello@gamelake.com">hello@gamelake.com</a>
          </p>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </SiteShell>
  );
}
