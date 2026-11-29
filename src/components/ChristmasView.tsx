import { IntentLink as Link } from "@/components/IntentLink";
import { orgRef } from "@/lib/orgSchema";
import { countLine } from "@/lib/countLine";
import { ORNAMENTS, christmasAlternates, christmasAll, christmasEntries, christmasGroups, christmasPath, christmasWords, entryHref, type XEntry } from "@/lib/christmas";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { variantCoverUrl } from "@/lib/variants";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import { Advent } from "./ChristmasLive";
import { OccasionClock } from "./OccasionClock";
import { clockWords } from "@/lib/occasionClock";
import x from "./christmas.module.css";
import g from "./guides.module.css";
import { BundleBrand } from "@/games/shared/SponsorMark";

/** Ornament centres on the tree (viewBox 600 × 680), in ORNAMENTS order. */
const ORN_AT: [number, number][] = [
  [300, 228],
  [222, 336],
  [384, 326],
  [170, 470],
  [312, 456],
  [446, 484],
];
const WRAPS = ["r", "g", "b", "y", "w"] as const;
const BULBS = ["#ff4d5a", "#ffd36b", "#4fd1ff", "#7cf08a", "#ff9a3c"];

/** String lights across the top: a wire and bulbs that twinkle out of step. */
function Lights() {
  return (
    <div className={x.lights} aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d="M0 6 Q180 56 360 10 T720 10 T1080 10 T1440 6" fill="none" stroke="#1d3324" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: 34 }, (_, i) => {
        const t = (i + 0.5) / 34;
        const y = 4 + Math.abs(Math.sin(t * Math.PI * 4)) * 40;
        return <i key={i} style={{ left: `${t * 100}%`, top: `${y}px`, background: BULBS[i % 5], color: BULBS[i % 5], animationDelay: `${-((i * 7) % 11) * 0.3}s` }} />;
      })}
    </div>
  );
}

function TreeArt() {
  return (
    <svg viewBox="0 0 600 680" aria-hidden="true">
      <defs>
        <radialGradient id="xm-glow">
          <stop offset="0" stopColor="#ffe58a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffe58a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="xm-pine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e9a63" />
          <stop offset="1" stopColor="#145a3a" />
        </linearGradient>
      </defs>
      <circle className={x.glow} cx="300" cy="74" r="96" fill="url(#xm-glow)" />
      <path d="M300 110 L410 260 L360 255 L470 400 L410 395 L540 560 L60 560 L190 395 L130 400 L240 255 L190 260Z" fill="url(#xm-pine)" />
      <path d="M300 110 L410 260 L360 255 L470 400 L410 395 L540 560 L300 560Z" fill="#0f4a30" opacity=".35" />
      <path className={x.tinsel} d="M220 270 Q300 300 390 262 M170 420 Q300 460 440 410 M110 560 Q300 600 510 556" fill="none" stroke="#ffd36b" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
      <path className={x.star} d="M300 30 L314 62 L348 64 L322 86 L330 120 L300 102 L270 120 L278 86 L252 64 L286 62Z" fill="#ffd36b" stroke="#fff3c4" strokeWidth="3" />
      <rect x="270" y="560" width="60" height="50" fill="#6b4223" />
      <rect x="120" y="580" width="90" height="70" rx="8" fill="#c72f3e" />
      <rect x="158" y="580" width="14" height="70" fill="#ffd36b" />
      <rect x="120" y="608" width="90" height="12" fill="#ffd36b" />
      <rect x="380" y="596" width="110" height="56" rx="8" fill="#2c5aa8" />
      <rect x="428" y="596" width="14" height="56" fill="#fff" />
      <rect x="380" y="618" width="110" height="10" fill="#fff" />
      <rect x="230" y="612" width="70" height="44" rx="6" fill="#f3eadb" />
      <rect x="258" y="612" width="12" height="44" fill="#1f7a52" />
    </svg>
  );
}

/** Snowy hills with two lit houses under the hero. */
function Hills() {
  return (
    <svg className={x.hills} viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 132 C260 98 420 168 700 128 S1160 96 1440 136 V176 C1240 206 1010 160 760 190 S280 166 0 198Z" fill="#7f97b8" opacity=".35" />
      <path d="M0 90 C200 40 360 120 560 80 S900 30 1100 90 S1340 60 1440 80 V150 C1220 186 980 140 720 168 S260 146 0 176Z" fill="#dfeaf6" />
      <path d="M0 120 C240 80 420 150 700 110 S1160 80 1440 120 V160 C1200 192 960 150 720 176 S240 156 0 184Z" fill="#fff" />
    </svg>
  );
}

/** A pine garland in even swags across the page, holly and berries where the swags meet, a bauble in each dip. */
function Garland() {
  const W = 240;
  const joins = Array.from({ length: 1440 / W + 1 }, (_, i) => i * W);
  const swags = joins.slice(0, -1).map((x0) => `M${x0} 10 Q${x0 + W / 2} 58 ${x0 + W} 10`).join(" ");
  return (
    <svg className={x.garland} viewBox="0 0 1440 64" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d={swags} fill="none" stroke="#14583b" strokeWidth="18" strokeLinecap="round" />
      <path d={swags} fill="none" stroke="#2e9a63" strokeWidth="8" strokeDasharray="3 9" strokeLinecap="round" />
      {joins.slice(0, -1).map((x0, i) => (
        <g key={`b${i}`} className={x.bauble} style={{ animationDelay: `${-i * 0.6}s` }}>
          <line x1={x0 + W / 2} y1="34" x2={x0 + W / 2} y2="42" stroke="#ffd36b" strokeWidth="2" />
          <circle cx={x0 + W / 2} cy="49" r="8" fill={i % 2 ? "#ffd36b" : "#e23b4b"} />
          <circle cx={x0 + W / 2 - 3} cy="46" r="2.4" fill="#fff" opacity=".7" />
        </g>
      ))}
      {joins.map((jx, i) => (
        <g key={`h${i}`}>
          <ellipse cx={jx - 13} cy="9" rx="13" ry="6" fill="#1f7a52" transform={`rotate(-24 ${jx - 13} 9)`} />
          <ellipse cx={jx + 13} cy="9" rx="13" ry="6" fill="#1f7a52" transform={`rotate(24 ${jx + 13} 9)`} />
          <circle cx={jx - 5} cy="13" r="5.5" fill="#e23b4b" />
          <circle cx={jx + 5} cy="13" r="5.5" fill="#c72f3e" />
          <circle cx={jx} cy="6" r="5.5" fill="#ff4d5a" />
        </g>
      ))}
    </svg>
  );
}

function Bow() {
  return (
    <svg className={x.bow} viewBox="0 0 70 40" aria-hidden="true">
      <ellipse cx="20" cy="20" rx="18" ry="12" />
      <ellipse cx="50" cy="20" rx="18" ry="12" />
      <circle cx="35" cy="22" r="8" className={x.knot} />
    </svg>
  );
}

/** Snowy ground with a little village at the foot of the page. */
function Village() {
  return (
    <div className={x.village} aria-hidden="true">
      <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice">
        <path d="M0 120 C300 60 600 150 900 100 S1300 70 1440 110 V240 H0Z" fill="#e8f0f8" />
        <g fill="#173a5e">
          <rect x="160" y="70" width="90" height="70" />
          <path d="M148 76 L205 28 L262 76Z" />
          <rect x="300" y="90" width="64" height="56" />
          <path d="M290 94 L332 58 L374 94Z" />
          <rect x="980" y="60" width="100" height="80" />
          <path d="M968 66 L1030 16 L1092 66Z" />
          <rect x="1180" y="84" width="60" height="50" />
          <path d="M1172 88 L1210 58 L1248 88Z" />
        </g>
        <g fill="#ffd36b" className={x.windows}>
          <rect x="178" y="92" width="16" height="16" />
          <rect x="214" y="92" width="16" height="16" />
          <rect x="318" y="110" width="12" height="12" />
          <rect x="1000" y="84" width="18" height="18" />
          <rect x="1042" y="84" width="18" height="18" />
          <rect x="1200" y="100" width="12" height="12" />
        </g>
        <path d="M148 76 L205 28 L262 76 M290 94 L332 58 L374 94 M968 66 L1030 16 L1092 66 M1172 88 L1210 58 L1248 88" fill="none" stroke="#fff" strokeWidth="8" />
        <path d="M0 170 C320 130 700 200 1100 160 S1380 150 1440 170 V240 H0Z" fill="#fff" />
      </svg>
    </div>
  );
}

/** English slugs of the Christmas guides, shown first. */
const XMAS_GUIDES = ["christmas-word-scramble", "christmas-trivia-questions", "christmas-party-games", "christmas-games-for-family", "christmas-riddles-with-answers"];

export function christmasMetadata(locale: Locale) {
  const w = christmasWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: christmasAlternates, share: "christmas" });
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
      publisher: orgRef,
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
  const bingo = all.find((e) => e.variant?.id === "bingo-christmas");
  const cover = (e: XEntry) => variantCoverUrl(e.variant) ?? coverUrl(e.game.art);
  const ornaments = ORNAMENTS.map((id) => all.find((e) => (e.variant?.id ?? e.game.id) === id)).filter((e): e is XEntry => !!e);
  const daily = quiz ? `${entryHref(locale, quiz)}#daily` : home;
  let wrap = 0;
  return (
    <SiteShell locale={locale} alternates={christmasAlternates} look="xmas">
      <PageTracker page="christmas" locale={locale} />
      <main className={x.page}>
        <div className={x.flakes} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <Lights />
        <div className={x.inner}>
          <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${x.crumbs}`}>
            <Link href={home}>GameLake</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{w.nav}</span>
          </nav>
          <section className={x.hero} aria-labelledby="xm-title">
            <div className={x.moon} aria-hidden="true" />
            <div className={x.heroText}>
              <p className={x.kicker}>
                <span>{countLine(locale, all.map((e) => e.game), false)}</span>
              </p>
              <h1 id="xm-title" className={x.title} style={{ ["--len" as string]: Math.max(...w.h1.split(" ").map((p) => p.length)) }}>
                {w.h1}
                <span className={x.snowText} aria-hidden="true">
                  {w.h1}
                </span>
              </h1>
              <p className={x.lead}>
                <Rich text={w.intro} />
              </p>
              <div className={x.ctas}>
                {quiz && (
                  <Link href={entryHref(locale, quiz)} className={x.cta}>
                    <span aria-hidden="true">🎁</span> {w.cta}
                  </Link>
                )}
                {bingo && (
                  <Link href={entryHref(locale, bingo)} className={x.ghost}>
                    <span aria-hidden="true">🔔</span> {w.xm.cta2}
                  </Link>
                )}
                {quiz && (
                  <Link href={`${entryHref(locale, quiz)}#host`} className={x.ghost}>
                    <span aria-hidden="true">📣</span> {w.xm.cta3}
                  </Link>
                )}
              </div>
              <BundleBrand id="xmas" place="page" locale={locale} className={x.sponsor} />
              <OccasionClock
                targets={[
                  ...(locale === "tr" ? [] : [{ m: 12, d: 25, name: clockWords[locale].xmas, greet: w.xm.merry, days: 1 }]),
                  { m: 1, d: 1, name: clockWords[locale].ny, greet: w.xm.hny, days: 7 },
                ]}
                units={clockWords[locale].units}
                cls={{ box: x.clk, head: x.clkHead, label: x.sign, units: x.clkUnits, unit: x.clkUnit, greet: x.sign }}
              />
            </div>
            <div className={x.tree}>
              <TreeArt />
              {ornaments.map((e, i) => (
                <Link key={i} href={entryHref(locale, e)} className={x.orn} style={{ left: `${ORN_AT[i][0] / 6}%`, top: `${(ORN_AT[i][1] - 58) / 6.8}%`, animationDelay: `${-i * 0.7}s` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={cover(e) ?? ""} alt={coverAlt(locale, e.name[locale])} width={96} height={96} loading="eager" decoding="async" />
                  <span>{w.xm.orn[ORNAMENTS.indexOf(e.variant?.id ?? e.game.id)]}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
        <Hills />
        <div className={x.inner}>
          <section className={x.advent} aria-labelledby="xm-advent">
            <h2 id="xm-advent">
              <span aria-hidden="true">🗓️</span> {w.xm.advent}
            </h2>
            <p>{w.xm.adventText}</p>
            <Advent href={daily} open={w.xm.open} soon={w.xm.adventSoon} />
          </section>

          {christmasGroups.map((grp, gi) => (
            <section key={grp.id} className={x.sec} aria-labelledby={`xm-${grp.id}`}>
              {gi > 0 && <Garland />}
              <h2 id={`xm-${grp.id}`}>
                <span aria-hidden="true">{["🎄", "❄️", "⛄"][gi]}</span> {w.groups[grp.id].title}
              </h2>
              <p className={x.sub}>{w.groups[grp.id].text}</p>
              <div className={x.gifts}>
                {christmasEntries(grp.ids).map((e) => {
                  const id = e.variant?.id ?? e.game.id;
                  const c = WRAPS[wrap++ % WRAPS.length];
                  const tag = w.xm.tags[id];
                  return (
                    <Link key={id} href={entryHref(locale, e)} className={`${x.gift} ${x[c]}`}>
                      <Bow />
                      <div className={x.cv}>
                        {cover(e) ? (
                          // eslint-disable-next-line @next/next/no-img-element -- static export
                          <img src={cover(e)!} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading="lazy" decoding="async" />
                        ) : (
                          <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
                        )}
                        <i className={x.ribV} aria-hidden="true" />
                        <i className={x.ribH} aria-hidden="true" />
                      </div>
                      {tag && <span className={x.tag}>{tag}</span>}
                      <h3>{e.name[locale]}</h3>
                      <p>{(e.variant ? e.variant.blurb : e.game.blurb)[locale]}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}

          {guides.length > 0 && (
            <section className={x.sec} aria-labelledby="xm-guides">
              <h2 id="xm-guides">
                <span aria-hidden="true">📜</span> {w.guidesH2}
              </h2>
              <ul className={x.guides}>
                {guides.slice(0, 8).map((a) => (
                  <li key={a.slug}>
                    <Link href={localizedArticlePath(a)}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className={x.letter} aria-labelledby="xm-faq">
            <div className={x.stamp} aria-hidden="true">
              🎅
            </div>
            <p className={x.dear}>{w.xm.dear}</p>
            <h2 id="xm-faq">{w.faqH2}</h2>
            {w.faq.map(([q, a]) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        </div>
        <Village />
      </main>
    </SiteShell>
  );
}
