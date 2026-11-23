import { IntentLink as Link } from "@/components/IntentLink";
import { countLine } from "@/lib/countLine";
import type { Game } from "@/lib/games";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { twoAlternates, twoGameHref, twoGroups, twoPath, twoSwitcher, twoWords, type TwoGame } from "@/lib/twoPlayerGames";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { partialMetadata, siteUrl } from "@/lib/seo";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./friends.module.css";
import g from "./guides.module.css";

export function twoMetadata(locale: Locale) {
  const w = twoWords[locale]!;
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: twoAlternates, share: "two" });
}

/** Dusk sky with two sparks (ember and tide) circling each other over two pads. */
function DuoArt() {
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g fill="#ffffff" opacity="0.5">
        <circle cx="160" cy="70" r="2" />
        <circle cx="420" cy="120" r="1.6" />
        <circle cx="700" cy="60" r="2.2" />
        <circle cx="1100" cy="90" r="1.8" />
        <circle cx="900" cy="40" r="1.4" />
      </g>
      <g transform="translate(-130 0)">
      <path d="M760 250 C 860 120, 1040 120, 1120 250" fill="none" stroke="#ff9a4d" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      <path d="M760 260 C 860 390, 1040 390, 1120 260" fill="none" stroke="#6fd3ff" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      <circle cx="940" cy="152" r="20" fill="#ff9a4d" />
      <circle cx="940" cy="152" r="34" fill="#ff9a4d" opacity="0.18" />
      <circle cx="940" cy="356" r="20" fill="#6fd3ff" />
      <circle cx="940" cy="356" r="34" fill="#6fd3ff" opacity="0.18" />
      {/* pad left */}
      <rect x="650" y="220" width="150" height="80" rx="40" fill="#1d2a44" stroke="#ff9a4d" strokeWidth="3" />
      <path d="M690 248 v24 M678 260 h24" stroke="#ff9a4d" strokeWidth="6" strokeLinecap="round" />
      <circle cx="760" cy="252" r="7" fill="#ffd36b" />
      <circle cx="776" cy="270" r="7" fill="#ff6b8a" />
      {/* pad right */}
      <rect x="1080" y="220" width="150" height="80" rx="40" fill="#1d2a44" stroke="#6fd3ff" strokeWidth="3" />
      <path d="M1120 248 v24 M1108 260 h24" stroke="#6fd3ff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="1190" cy="252" r="7" fill="#c8f53b" />
      <circle cx="1206" cy="270" r="7" fill="#7ad8ff" />
      </g>
      <path d="M0 420 V380 Q 300 350 600 372 T 1200 360 V420 Z" fill="#0d1420" />
    </svg>
  );
}

export function TwoPlayerGamesView({ locale }: { locale: Locale }) {
  const w = twoWords[locale]!;
  const home = localePath(locale);
  const url = `${siteUrl}${twoPath(locale)}`;
  const groups = twoGroups();
  const sections: [string, string, string, TwoGame[], boolean][] = [
    ["tp-coop", w.coopH2, w.coopText, groups.coop, false],
    ["tp-local", w.localH2, w.localText, groups.local, false],
    ["tp-duel", w.duelH2, w.duelText, groups.duel, true],
  ];
  const listed = [...groups.coop, ...groups.local, ...groups.duel];
  const gameUrl = (gm: Game) => `${siteUrl}${twoGameHref(locale, gm, false)}`;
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
        itemListElement: listed.map((f, i) => ({ "@type": "ListItem", position: i + 1, url: gameUrl(f.game), name: f.game.name[locale] })),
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
  const card = (f: TwoGame, invite: boolean) => {
    const cv = coverUrl(f.game.art);
    const name = f.game.name[locale];
    const modes = [f.online ? w.online : null, f.local ? w.local : null].filter(Boolean).join(" · ");
    return (
      <Link key={f.game.id} href={twoGameHref(locale, f.game, invite && f.online)} className={x.game}>
        <div className={x.cv}>
          {cv ? (
            // eslint-disable-next-line @next/next/no-img-element -- static export
            <img src={cv} alt={coverAlt(locale, name)} width={720} height={720} loading="lazy" decoding="async" />
          ) : (
            <GameArt art={f.game.art} alt={coverAlt(locale, name)} />
          )}
        </div>
        {modes && <span className={x.seats}>{modes}</span>}
        <h3>{name}</h3>
      </Link>
    );
  };
  return (
    <SiteShell locale={locale} alternates={twoSwitcher()}>
      <PageTracker page="twoplayer" locale={locale} />
      <main className={x.page}>
        <section className={x.hero} aria-labelledby="tp-title">
          <DuoArt />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{countLine(locale, listed.map((f) => f.game), false)}</p>
                <h1 id="tp-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro(listed.length)}</p>
              </div>
            </div>
          </div>
        </section>

        <div className={x.inner}>
          {sections.map(([id, h, sub, list, invite]) =>
            list.length ? (
              <section key={id} className={x.sec} aria-labelledby={id}>
                <h2 id={id}>{h}</h2>
                <p className={x.sub}>{sub}</p>
                <div className={x.grid}>{list.map((f) => card(f, invite))}</div>
              </section>
            ) : null,
          )}

          <section className={`${x.sec} ${x.faq}`} aria-labelledby="tp-faq">
            <h2 id="tp-faq">{w.faqH2}</h2>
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
