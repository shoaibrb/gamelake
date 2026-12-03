import { IntentLink as Link } from "@/components/IntentLink";
import { categoryNames, embeddableGames, type Game } from "@/lib/games";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { LISTED_CATEGORIES } from "@/lib/categories";
import { byPopularity } from "@/lib/popular";
import { getDictionary, localePath, locales, type Locale } from "@/lib/i18n";
import { developersPath, developersStrings } from "@/lib/developerStrings";
import { devPageStrings, fillDev } from "@/lib/developerPageStrings";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { gameHref } from "./GameCard";
import { EmbedStudio, type StudioGame } from "./EmbedStudio";
import { PageTracker } from "./PageTracker";
import { PublishCheck } from "./PublishCheck";
import { SiteShell } from "./SiteShell";
import d from "./developers.module.css";

export const developersAlternates = Object.fromEntries(locales.map((l) => [l, developersPath(l)])) as Record<Locale, string>;

export function developersMetadata(locale: Locale) {
  const t = developersStrings[locale];
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, alternates: developersAlternates });
}

/** The covers in the hero picture and in "See what you'd be embedding" (only games with a cover show). */
const HERO = { front: "solitaire", back: ["2048", "chess", "towerdefense"] };
const SHOWCASE = ["solitaire", "chess", "2048", "minesweeper", "wordguess", "pool", "sudoku", "mahjong"];

const Tick = ({ tone = "ok" }: { tone?: "ok" | "warn" | "info" }) => (
  <svg className={d.tick} data-tone={tone} width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" />
    {tone === "ok" ? <path d="M7 12.4l3.3 3.3L17 9" /> : <path d="M12 7.5v5.5M12 16.4v.1" />}
  </svg>
);

/** Five small step pictures, in the order of the publish steps. */
const STEP_ICONS = [
  <g key="s1">
    <path d="M6 17L26 8l-6 18-4-7z" fill="#1fd1c1" />
    <path d="M16 19l10-11" stroke="#0f1826" strokeWidth="2" strokeLinecap="round" />
  </g>,
  <g key="s2">
    <rect x="5" y="10" width="22" height="13" rx="6.5" fill="#83ee80" />
    <path d="M11 14v5M8.5 16.5h5" stroke="#0f1826" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="21" cy="15" r="1.7" fill="#0f1826" />
    <circle cx="23.5" cy="18.5" r="1.7" fill="#0f1826" />
  </g>,
  <g key="s3">
    <rect x="5" y="9" width="22" height="15" rx="3" fill="#ffd23f" />
    <path d="M6 10.5l10 7 10-7" fill="none" stroke="#0f1826" strokeWidth="2" strokeLinejoin="round" />
  </g>,
  <g key="s4">
    <path d="M16 6l11 5.5-11 5.5L5 11.5z" fill="#ff8a5c" />
    <path d="M5 16.5l11 5.5 11-5.5M5 21l11 5.5L27 21" fill="none" stroke="#ff8a5c" strokeWidth="2.2" strokeLinejoin="round" />
  </g>,
  <path key="s5" d="M16 5l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L16 21.5l-6.5 3.4 1.3-7.2L5.5 12.6l7.3-1z" fill="#83ee80" />,
];

/** "For developers": embed our games, and send us yours. Built to the approved mockup of 29 Nov 2026. */
export function DevelopersView({ locale }: { locale: Locale }) {
  const t = developersStrings[locale];
  const p = devPageStrings[locale];
  const all = byPopularity(embeddableGames());
  const n = all.length;
  const l = locales.length;
  const byId = (id: string) => all.find((g) => g.id === id);
  const cover = (g: Game | undefined) => (g ? coverUrl(g.art) : null);
  const studio: StudioGame[] = all.map((g) => ({
    id: g.id,
    name: g.name,
    cat: g.category,
    kind: categoryNames[g.category]?.[locale] ?? "",
    daily: !!g.daily,
    cover: coverUrl(g.art),
  }));
  const cats = LISTED_CATEGORIES.filter((c) => all.some((g) => g.category === c)).map((c) => ({ id: c, label: getDictionary(locale).footer.cats[c] }));
  const showcase = SHOWCASE.map(byId).filter((g): g is Game => !!g && !!coverUrl(g.art));
  const front = byId(HERO.front);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: t.h1,
      description: t.metaDescription,
      url: `${siteUrl}${developersAlternates[locale]}`,
      isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: fillDev(f.a, { l }) },
      })),
    },
  ];

  return (
    <SiteShell locale={locale} alternates={developersAlternates}>
      <PageTracker page="developers" locale={locale} />
      <main className={d.page}>
        <section className={d.hero}>
          <div className={d.wrap}>
            <nav className={d.jump} aria-label={t.h1}>
              <a href="#embed">{p.navEmbed}</a>
              <a href="#publish">{p.navPublish}</a>
              <a href="#faq">{p.navFaq}</a>
              <Link href={localePath(locale)} className={d.jumpPlay}>
                {p.playGames}
              </Link>
            </nav>
            <div className={d.heroRow}>
              <div className={d.heroText}>
                <p className={d.kicker}>{fillDev(p.kicker, { n, l })}</p>
                <h1>
                  {p.h1a} <span>{p.h1b}</span>
                </h1>
                <p className={d.lead}>{p.lead}</p>
              </div>
              <div className={d.heroArt} aria-hidden="true">
                {HERO.back.map((id, i) => {
                  const c = cover(byId(id));
                  // eslint-disable-next-line @next/next/no-img-element -- static export
                  return c ? <img key={id} src={c} alt="" className={d.artTile} data-i={i} width={150} height={150} /> : null;
                })}
                <div className={d.artWindow}>
                  <div className={d.artChrome}>
                    <i />
                    <i />
                    <i />
                    <span>yourblog.com/fun-friday</span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  {cover(front) && <img src={cover(front)!} alt="" width={360} height={190} fetchPriority="high" />}
                  <div className={d.artBar}>
                    <b>gamelake</b>
                    <span>{front?.name[locale]}</span>
                    <i>{p.embed.playFull} ↗</i>
                  </div>
                </div>
                <code className={d.artCode}>
                  <em>&lt;iframe</em> <u>src</u>=<s>&quot;…/embed/{HERO.front}/&quot;</s>
                  <em>&gt;</em>
                </code>
                <span className={d.artCredit}>
                  <i>{p.you}</i>
                  {p.madeByYou}
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className={d.wrap}>
          <div className={d.choices}>
            <a href="#embed" className={d.choice}>
              <svg className={d.choiceIcon} width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                <rect x="2" y="2" width="60" height="60" rx="16" fill="#83ee80" />
                <rect x="12" y="15" width="40" height="30" rx="5" fill="#0f1826" />
                <rect x="12" y="15" width="40" height="7" rx="3" fill="#294164" />
                <circle cx="17" cy="18.5" r="1.6" fill="#ff6b2c" />
                <circle cx="22" cy="18.5" r="1.6" fill="#83ee80" />
                <path d="M25 29l-5 4.5 5 4.5M39 29l5 4.5-5 4.5M34.5 27l-5 13" fill="none" stroke="#83ee80" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="20" y="48" width="24" height="4" rx="2" fill="#0f1826" opacity=".35" />
              </svg>
              <span className={d.choiceHead}>
                <b>{p.embedCard.title}</b>
                <span>{p.embedCard.sub}</span>
              </span>
              <ul>
                {p.embedCard.points.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
              <span className={d.choiceLime}>{p.embedCard.cta}</span>
            </a>
            <a href="#publish" className={d.choice}>
              <svg className={d.choiceIcon} width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                <rect x="2" y="2" width="60" height="60" rx="16" fill="#1fd1c1" />
                <path d="M14 30c0-6 4-10 10-10h16c6 0 10 4 10 10v8c0 4-3 7-6.5 7-2.5 0-4-1.5-5.5-3.5L36 39h-8l-2 2.5C24.5 43.5 23 45 20.5 45 17 45 14 42 14 38z" fill="#0f1826" />
                <path d="M21 29v6M18 32h6" stroke="#1fd1c1" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="41" cy="30" r="2.2" fill="#83ee80" />
                <circle cx="45" cy="34" r="2.2" fill="#ff6b2c" />
                <path d="M44 9l1.6 3.4 3.7.5-2.7 2.6.7 3.7L44 17.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#0f1826" />
              </svg>
              <span className={d.choiceHead}>
                <b>{p.publishCard.title}</b>
                <span>{p.publishCard.sub}</span>
              </span>
              <ul>
                {p.publishCard.points.map((x) => (
                  <li key={x}>
                    <Tick />
                    {fillDev(x, { l })}
                  </li>
                ))}
                <li>
                  <Tick tone="warn" />
                  {p.publishCard.warn}
                </li>
              </ul>
              <span className={d.choiceGhost}>{p.publishCard.cta}</span>
            </a>
          </div>

          {showcase.length > 0 && (
            <section className={d.ours} aria-labelledby="dev-ours">
              <div className={d.oursHead}>
                <h2 id="dev-ours">{p.ours.h2}</h2>
                <span>{p.ours.sub}</span>
                <Link href={localePath(locale)}>{p.ours.all} →</Link>
              </div>
              <ul className={d.oursGrid}>
                {showcase.map((g) => (
                  <li key={g.id}>
                    <Link href={gameHref(locale, g)} data-game={g.id}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img src={coverUrl(g.art)!} alt={coverAlt(locale, g.name[locale])} width={160} height={160} loading="lazy" decoding="async" data-thumb />
                      <span>{g.name[locale]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section id="embed" className={d.section} aria-labelledby="dev-embed">
            <p className={d.secKicker} data-tone="lime">
              {p.embed.kicker}
            </p>
            <h2 id="dev-embed">{p.embed.h2}</h2>
            <p className={d.secLead}>{p.embed.lead}</p>
            <EmbedStudio locale={locale} games={studio} cats={cats} />
          </section>
        </div>

        <section id="publish" className={d.publish} aria-labelledby="dev-publish">
          <div className={d.wrap}>
            <p className={d.secKicker} data-tone="teal">
              {p.publish.kicker}
            </p>
            <h2 id="dev-publish">{p.publish.h2}</h2>
            <p className={d.secLead}>{p.publish.lead}</p>
            <ol className={d.steps}>
              {p.publish.steps.map((st, i) => (
                <li key={st.t}>
                  <span className={d.stepTop}>
                    <svg width="44" height="44" viewBox="0 0 32 32" aria-hidden="true">
                      <rect width="32" height="32" rx="9" fill="#0a0f19" />
                      {STEP_ICONS[i]}
                    </svg>
                    <span>0{i + 1}</span>
                  </span>
                  <b>{st.t}</b>
                  <span>{fillDev(st.d, { l })}</span>
                </li>
              ))}
            </ol>
            <PublishCheck
              locale={locale}
              aside={
                <>
                  <div className={d.panelCard}>
                    <h3>{p.publish.getH3}</h3>
                    <ul className={d.tickList}>
                      {p.publish.get.map((x) => (
                        <li key={x}>
                          <Tick />
                          {fillDev(x, { l })}
                        </li>
                      ))}
                    </ul>
                    <h4>{p.publish.knowH3}</h4>
                    <ul className={d.tickList}>
                      {p.publish.know.map((x) => (
                        <li key={x}>
                          <Tick tone="info" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <details className={`${d.panelCard} ${d.fold}`}>
                    <summary>
                      {p.publish.licence}
                      <span>{p.publish.read}</span>
                    </summary>
                    {t.contribute.licence.map((x) => (
                      <p key={x}>{x}</p>
                    ))}
                  </details>
                </>
              }
            />
          </div>
        </section>

        <section id="faq" className={`${d.wrap} ${d.faq}`} aria-labelledby="dev-faq">
          <h2 id="dev-faq">{p.faq.h2}</h2>
          <div className={d.faqGrid}>
            {p.faq.items.map((f) => (
              <details key={f.q} className={`${d.panelCard} ${d.fold}`}>
                <summary>{f.q}</summary>
                <p>{fillDev(f.a, { l })}</p>
              </details>
            ))}
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </main>
    </SiteShell>
  );
}
