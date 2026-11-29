import { IntentLink as Link } from "@/components/IntentLink";
import { orgRef } from "@/lib/orgSchema";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { GENRES, categoryPath } from "@/lib/categories";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { getDictionary, hreflang, localePath, type Locale } from "@/lib/i18n";
import { guideStrings } from "@/lib/guideStrings";
import { FOOTBALL_IDS, PITCH_IDS, bigFor, footballAlternates, footballNav, footballPath, type FootballId } from "@/lib/footballHub";
import { footballPage } from "@/lib/footballPage";
import { isNewGame } from "@/lib/newGames";
import { byPopularity } from "@/lib/popular";
import { isTableGame } from "@/games/shared/tableProtocol";
import { partialMetadata, siteUrl } from "@/lib/seo";
import { FootballWall, type WallTile } from "./FootballWall";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import f from "./football.module.css";

export function footballMetadata(locale: Locale) {
  const p = footballPage[locale];
  return partialMetadata({ locale, title: p.title, description: p.description, alternates: footballAlternates, share: "football" });
}

const href = (l: Locale, g: Game) => localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`);
const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.5v15l12.5-7.5z" />
  </svg>
);


/**
 * The football games hub (29 Nov 2026), built to the canvas Shoaib approved ("GameLake football games hub"): the pitch-stripe hero
 * with this week's most played football game, the homepage-style cover wall with chips, the games on the pitch (and the two coming
 * next), the trivia games, a table to pick the first one, what football games are, how to play with a friend, tips, guides, an
 * FAQ and more sports games. Words in src/lib/footballPage.ts, terms in src/lib/footballHub.ts.
 */
export function FootballGamesView({ locale }: { locale: Locale }) {
  const p = footballPage[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${footballPath(locale)}`;
  const list = byPopularity(FOOTBALL_IDS.flatMap((id) => games.filter((g) => g.id === id)));
  const pitch = list.filter((g) => PITCH_IDS.includes(g.id as FootballId));
  const trivia = list.filter((g) => !PITCH_IDS.includes(g.id as FootballId));
  const lead = list[0];
  const gw = (g: Game) => p.games[g.id as FootballId];
  const kindOf = (g: Game) => (PITCH_IDS.includes(g.id as FootballId) ? p.chips[1] : p.chips[2]);
  const big = new Set(bigFor(list.length));
  const tiles: WallTile[] = list.map((g, i) => ({
    id: g.id,
    href: href(locale, g),
    img: coverUrl(g.art),
    alt: coverAlt(locale, g.name[locale]),
    name: g.name[locale],
    meta: `${kindOf(g)} · ${gw(g).time}`,
    big: big.has(i),
    tag: g.daily ? p.dailyTag : isNewGame(g.id) ? p.newTag : "",
    kinds: [PITCH_IDS.includes(g.id as FootballId) ? "pitch" : "trivia", ...(g.daily ? ["daily"] : [])],
  }));
  const online = list.filter((g) => isTableGame(g.id)).length;
  const daily = list.filter((g) => g.daily).length;
  const badge = p.badge.replace("{n}", String(list.length)).replace("{o}", String(online)).replace("{d}", String(daily));
  const sports = GENRES.find((ge) => ge.id === "sports");
  const more = (sports?.games ?? []).filter((id) => !FOOTBALL_IDS.includes(id as FootballId)).flatMap((id) => games.filter((g) => g.id === id));
  const guides = list.flatMap((g) => localizedArticlesForGame(locale, g.id)).filter((a, i, all) => all.findIndex((b) => b.slug === a.slug) === i);
  const arcade = categoryPath(locale, "arcade");
  const arcadeName = getDictionary(locale).footer.cats.arcade;
  const card = (g: Game) => {
    const cv = coverUrl(g.art);
    return (
      <Link key={g.id} href={href(locale, g)} className={f.card} data-game={g.id}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        {cv && <img src={cv} alt="" width={720} height={720} loading="lazy" decoding="async" data-thumb="" />}
        <span className={f.cardText}>
          <b>{g.name[locale]}</b>
          <span>{gw(g).line}</span>
          <span className={f.cardMeta}>{`${g.daily ? `${p.dailyTag} · ` : ""}${gw(g).time}`}</span>
        </span>
      </Link>
    );
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: p.h1,
      description: p.description,
      url,
      inLanguage: hreflang[locale],
      publisher: orgRef,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: list.length,
        itemListElement: list.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${href(locale, g)}`, name: g.name[locale] })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GameLake", item: `${siteUrl}${home}` },
        { "@type": "ListItem", position: 2, name: arcadeName, item: `${siteUrl}${arcade}` },
        { "@type": "ListItem", position: 3, name: footballNav[locale], item: url },
      ],
    },
  ];
  return (
    <SiteShell locale={locale} alternates={footballAlternates}>
      <PageTracker page="football" locale={locale} />
      <main className={f.page}>
        <section className={f.hero} aria-labelledby="fb-title">
          <div className={f.inner}>
            <nav aria-label={guideStrings[locale].breadcrumb} className={f.crumbs}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">›</span>
              <Link href={arcade}>{arcadeName}</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{footballNav[locale]}</span>
            </nav>
            <div className={f.heroRow}>
              <div className={f.heroText}>
                <p className={f.badge}>{badge}</p>
                <h1 id="fb-title" className={f.title}>
                  {p.h1}
                </h1>
                <p className={f.lead}>{p.lead}</p>
              </div>
              {lead && (
                <div className={f.ctas}>
                  <Link href={href(locale, lead)} className={f.play} data-game={lead.id}>
                    <PlayIcon />
                    {p.play.replace("{name}", lead.name[locale])}
                  </Link>
                  <Link href={`${href(locale, lead)}?play=invite`} className={f.ghost} data-game={lead.id}>
                    {p.friend}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className={f.inner}>
          <section className={f.wallSec} aria-label={p.h1}>
            <FootballWall tiles={tiles} chips={p.chips} show={p.show} />
          </section>

          <section className={f.sec} aria-labelledby="fb-pitch">
            <div className={f.head}>
              <h2 id="fb-pitch">{p.pitchH2}</h2>
              <span>{p.pitchSub}</span>
            </div>
            <div className={f.cards}>
              {pitch.map(card)}
              {p.soonGames.map(([name, line]) => (
                <div key={name} className={`${f.card} ${f.soon}`}>
                  <span className={f.soonArt} aria-hidden="true">
                    {p.soon}
                  </span>
                  <span className={f.cardText}>
                    <b>{name}</b>
                    <span>{line}</span>
                    <span className={f.cardMeta}>{p.soon}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className={f.sec} aria-labelledby="fb-trivia">
            <div className={f.head}>
              <h2 id="fb-trivia">{p.triviaH2}</h2>
              <span>{p.triviaSub}</span>
            </div>
            <div className={`${f.cards} ${f.trivia}`}>{trivia.map(card)}</div>
          </section>

          <section className={f.sec} aria-labelledby="fb-first">
            <h2 id="fb-first">{p.tableH2}</h2>
            <div className={f.tableWrap}>
              <table className={f.table}>
                <thead>
                  <tr>
                    {p.heads.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {list.map((g) => (
                    <tr key={g.id}>
                      <th scope="row">
                        <Link href={href(locale, g)}>{g.name[locale]}</Link>
                      </th>
                      <td data-h={p.heads[1]}>{kindOf(g)}</td>
                      <td data-h={p.heads[2]}>{gw(g).time}</td>
                      <td data-h={p.heads[3]}>{gw(g).pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className={f.split}>
            <div className={f.prose}>
              <section aria-labelledby="fb-what">
                <h2 id="fb-what">{p.whatH2}</h2>
                <p>{p.what}</p>
              </section>
              <section aria-labelledby="fb-how">
                <h2 id="fb-how">{p.howH2}</h2>
                <ol>
                  {p.how.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </section>
              <section aria-labelledby="fb-tips">
                <h2 id="fb-tips">{p.tipsH2}</h2>
                <ul>
                  {p.tips.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>
            </div>
            {guides.length > 0 && (
              <aside className={f.guides} aria-labelledby="fb-guides">
                <h2 id="fb-guides">{p.guidesH2}</h2>
                {guides.slice(0, 8).map((a) => (
                  <Link key={a.slug} href={localizedArticlePath(a)}>
                    {a.title}
                  </Link>
                ))}
              </aside>
            )}
          </div>

          <section className={f.faq} aria-labelledby="fb-faq">
            <h2 id="fb-faq">{p.faqH2}</h2>
            {p.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </section>

          {more.length > 0 && (
            <section className={f.sec} aria-labelledby="fb-more">
              <h2 id="fb-more">{p.moreH2}</h2>
              <div className={f.more}>
                {more.map((g) => {
                  const cv = coverUrl(g.art);
                  return (
                    <Link key={g.id} href={href(locale, g)} className={f.tile} data-game={g.id}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      {cv && <img src={cv} alt={coverAlt(locale, g.name[locale])} width={720} height={720} loading="lazy" decoding="async" data-thumb="" />}
                      <span className={f.name}>{g.name[locale]}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        </div>
      </main>
    </SiteShell>
  );
}

