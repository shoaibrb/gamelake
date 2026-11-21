import { IntentLink as Link } from "@/components/IntentLink";
import { playersLine } from "@/lib/countLine";
import { coverAlt, coverUrl, type Game } from "@/lib/games";
import { friendsAlternates, friendsGameHref, friendsGroups, friendsPath, friendsWords, type FriendsGame } from "@/lib/friendsGames";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { GameArt } from "./GameArt";
import { JoinWithCode } from "./JoinWithCode";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import x from "./friends.module.css";
import g from "./guides.module.css";

export function friendsMetadata(locale: Locale) {
  const w = friendsWords[locale];
  const cv = coverUrl("hopsketch");
  return pageMetadata({
    locale,
    title: w.title,
    description: w.description,
    alternates: friendsAlternates,
    image: cv ? { url: `${siteUrl}${cv}`, width: 720, height: 720, alt: coverAlt(locale, w.h1) } : undefined,
  });
}

/** Night sky with a phone, a laptop and a tablet joined by dotted links, little game pieces travelling along them. */
function LinkArt() {
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <g fill="#ffffff" opacity="0.5">
        <circle cx="140" cy="60" r="2" />
        <circle cx="380" cy="110" r="1.6" />
        <circle cx="620" cy="50" r="2.2" />
        <circle cx="1080" cy="80" r="1.8" />
        <circle cx="860" cy="40" r="1.4" />
      </g>
      <path d="M770 300 Q 870 170 990 250" fill="none" stroke="#7ad8ff" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      <path d="M1000 250 Q 1080 330 1140 300" fill="none" stroke="#ffd36b" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      {/* laptop */}
      <rect x="640" y="250" width="150" height="96" rx="10" fill="#1d2a44" stroke="#7ad8ff" strokeWidth="3" />
      <rect x="654" y="262" width="122" height="72" rx="4" fill="#0d1420" />
      <path d="M620 352 h190 l-14 14 h-162 z" fill="#2b3a5a" />
      <circle cx="690" cy="298" r="10" fill="#ff6b8a" />
      <circle cx="730" cy="298" r="10" fill="#ffd36b" />
      {/* phone */}
      <rect x="960" y="200" width="70" height="128" rx="14" fill="#1d2a44" stroke="#ffd36b" strokeWidth="3" />
      <rect x="970" y="214" width="50" height="98" rx="6" fill="#0d1420" />
      <path d="M982 240 h26 M982 256 h18" stroke="#7ad8ff" strokeWidth="5" strokeLinecap="round" />
      <rect x="984" y="276" width="22" height="22" rx="4" fill="#c8f53b" />
      {/* tablet */}
      <rect x="1110" y="250" width="110" height="140" rx="14" fill="#1d2a44" stroke="#c8f53b" strokeWidth="3" />
      <rect x="1120" y="262" width="90" height="116" rx="6" fill="#0d1420" />
      <path d="M1135 330 l14 -22 l14 14 l20 -30" fill="none" stroke="#ff6b8a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* pieces on the way */}
      <circle cx="870" cy="214" r="9" fill="#ffd36b" />
      <rect x="1062" y="296" width="16" height="16" rx="3" fill="#ff6b8a" transform="rotate(20 1070 304)" />
      <path d="M0 420 V380 Q 300 350 600 372 T 1200 360 V420 Z" fill="#0d1420" />
    </svg>
  );
}

export function FriendsGamesView({ locale }: { locale: Locale }) {
  const w = friendsWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${friendsPath(locale)}`;
  const groups = friendsGroups();
  const sections: [string, string, string, FriendsGame[]][] = [
    ["fr-party", w.partyH2, w.partyText, groups.party],
    ["fr-small", w.smallH2, w.smallText, groups.small],
    ["fr-duel", w.duelH2, w.duelText, groups.duel],
  ];
  const listed = [...groups.party, ...groups.small, ...groups.duel];
  const gameUrl = (gm: Game) => `${siteUrl}${friendsGameHref(locale, gm).replace(/\?.*$/, "")}`;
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
  const card = (f: FriendsGame) => {
    const cv = coverUrl(f.game.art);
    const name = f.game.name[locale];
    return (
      <Link key={f.game.id} href={friendsGameHref(locale, f.game)} className={x.game}>
        <div className={x.cv}>
          {cv ? (
            // eslint-disable-next-line @next/next/no-img-element -- static export
            <img src={cv} alt={coverAlt(locale, name)} width={720} height={720} loading="lazy" decoding="async" />
          ) : (
            <GameArt art={f.game.art} alt={coverAlt(locale, name)} />
          )}
        </div>
        <span className={x.seats}>{w.players(f.min, f.max)}</span>
        <h3>{name}</h3>
      </Link>
    );
  };
  return (
    <SiteShell locale={locale} alternates={friendsAlternates}>
      <PageTracker page="friends" locale={locale} />
      <main className={x.page}>
        <section className={x.hero} aria-labelledby="fr-title">
          <LinkArt />
          <div className={x.inner}>
            <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{w.nav}</span>
            </nav>
            <div className={x.heroGrid}>
              <div className={x.heroText}>
                <p className={x.kicker}>{playersLine(locale, listed.map((f) => f.game))}</p>
                <h1 id="fr-title" className={x.title}>
                  {w.h1}
                </h1>
                <p className={x.lead}>{w.intro(listed.length)}</p>
                <div className={x.join}>
                  <JoinWithCode locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={x.inner}>
          <section className={x.sec} aria-labelledby="fr-steps">
            <h2 id="fr-steps">{w.stepsH2}</h2>
            <ol className={x.steps}>
              {w.steps.map(([b, t]) => (
                <li key={b}>
                  <b>{b}</b>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          {sections.map(([id, h, sub, list]) =>
            list.length ? (
              <section key={id} className={x.sec} aria-labelledby={id}>
                <h2 id={id}>{h}</h2>
                <p className={x.sub}>{sub}</p>
                <div className={x.grid}>{list.map(card)}</div>
              </section>
            ) : null,
          )}

          <section className={`${x.sec} ${x.faq}`} aria-labelledby="fr-faq">
            <h2 id="fr-faq">{w.faqH2}</h2>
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
