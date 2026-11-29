import { IntentLink as Link } from "@/components/IntentLink";
import { orgRef } from "@/lib/orgSchema";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { categoryPath } from "@/lib/categories";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { guideStrings } from "@/lib/guideStrings";
import { bigFor } from "@/lib/footballHub";
import { QUIZ_IDS, QUIZ_KIND, QUIZ_VARIANTS, quizAlternates, quizNav, quizPath, type QuizId } from "@/lib/quizHub";
import { quizPage } from "@/lib/quizPage";
import { isNewGame } from "@/lib/newGames";
import { byPopularity } from "@/lib/popular";
import { variantCoverUrl, variantHref, variants } from "@/lib/variants";
import { isTableGame } from "@/games/shared/tableProtocol";
import { partialMetadata, siteUrl } from "@/lib/seo";
import { FootballWall, type WallTile } from "./FootballWall";
import { QuizToday } from "./QuizToday";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import q from "./quiz.module.css";

export function quizMetadata(locale: Locale) {
  const p = quizPage[locale];
  return partialMetadata({ locale, title: p.title, description: p.description, alternates: quizAlternates, share: "quiz" });
}

const href = (l: Locale, g: Game) => localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`);
const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.5v15l12.5-7.5z" />
  </svg>
);
const ICONS = {
  solo: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6" />,
  online: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />,
  room: <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c.8-3 3-5 6-5s5.2 2 6 5m0-5c3 0 5.2 2 6 5" />,
  daily: <path d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4m8-4v4" />,
};
const Icon = ({ k }: { k: keyof typeof ICONS }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    {ICONS[k]}
  </svg>
);
const MORE = ["wordhive", "crossword", "wordguess", "groups", "hangman"];

/**
 * The quiz games hub (30 Nov 2026), built to the canvas Shoaib approved ("GameLake quiz games page"): a quiz-show hero with a
 * question card, the cover wall with chips (the football hub's), today's daily rounds, a card per quiz, a table to pick the first one,
 * challenging a friend and a quiz night in one room, tips, what quiz games are, guides, an FAQ and more games for trivia fans.
 * Words in src/lib/quizPage.ts ({id} = that game's name in the page's language), terms in src/lib/quizHub.ts.
 */
export function QuizGamesView({ locale }: { locale: Locale }) {
  const p = quizPage[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${quizPath(locale)}`;
  const list = byPopularity(QUIZ_IDS.flatMap((id) => games.filter((g) => g.id === id)));
  const nameOf = (id: string) => games.find((g) => g.id === id)?.name[locale] ?? id;
  const fill = (s: string) => s.replace(/\{(\w+)\}/g, (m, id: string) => ((QUIZ_IDS as readonly string[]).includes(id) ? nameOf(id) : m));
  const gw = (g: Game) => p.games[g.id as QuizId];
  const kindName = { trivia: p.chips[2], geo: p.chips[3], football: p.chips[4], party: p.chips[5] };
  const kindOf = (id: QuizId) => kindName[QUIZ_KIND[id]];
  const vars = QUIZ_VARIANTS.flatMap((id) => variants.filter((v) => v.id === id));
  const wallItems: Omit<WallTile, "big">[] = [
    ...list.map((g) => ({
      id: g.id,
      href: href(locale, g),
      img: coverUrl(g.art),
      alt: coverAlt(locale, g.name[locale]),
      name: g.name[locale],
      meta: `${kindOf(g.id as QuizId)} · ${gw(g).time}`,
      tag: g.daily ? p.dailyTag : isNewGame(g.id) ? p.newTag : "",
      kinds: [QUIZ_KIND[g.id as QuizId], ...(g.daily ? ["daily"] : [])],
    })),
    ...vars.map((v) => {
      const parent = games.find((g) => g.id === v.parent)!;
      return {
        id: v.id,
        href: variantHref(locale, v),
        img: variantCoverUrl(v) ?? coverUrl(parent.art),
        alt: coverAlt(locale, v.name[locale]),
        name: v.name[locale],
        meta: `${kindOf(parent.id as QuizId)} · ${gw(parent).time}`,
        tag: "",
        kinds: [QUIZ_KIND[parent.id as QuizId]],
      };
    }),
  ];
  const big = new Set(bigFor(wallItems.length));
  // one card per quiz, then the New Year pack (its own page), so the two columns end even
  type Card = { key: string; game: string; href: string; img: string | null; name: string; line: string; time: string; modes: (keyof typeof ICONS)[] };
  const nyv = variants.find((v) => v.id === "xmasquiz-newyear");
  const xq = list.find((g) => g.id === "xmasquiz");
  const tiles: WallTile[] = wallItems.map((t, i) => ({ ...t, big: big.has(i) }));
  const online = list.filter((g) => isTableGame(g.id));
  const daily = list.filter((g) => g.daily);
  const badge = p.badge.replace("{n}", String(list.length)).replace("{o}", String(online.length)).replace("{d}", String(daily.length));
  const lead = list[0];
  const duel = online[0];
  const guides = list.flatMap((g) => localizedArticlesForGame(locale, g.id)).filter((a, i, all) => all.findIndex((b) => b.slug === a.slug) === i);
  const more = MORE.flatMap((id) => games.filter((g) => g.id === id));
  const words = categoryPath(locale, "word");
  const modesOf = (g: Game, daily = !!g.daily) => {
    const m: (keyof typeof ICONS)[] = ["solo"];
    if (isTableGame(g.id)) m.push("online");
    if (g.id === "xmasquiz") m.push("room");
    if (daily) m.push("daily");
    return m;
  };
  const cards: Card[] = [
    ...list.map((g) => ({ key: g.id, game: g.id, href: href(locale, g), img: coverUrl(g.art), name: g.name[locale], line: gw(g).line, time: gw(g).time, modes: modesOf(g) })),
    ...(nyv && xq && list.length % 2
      ? [{ key: nyv.id, game: xq.id, href: variantHref(locale, nyv), img: variantCoverUrl(nyv) ?? coverUrl(xq.art), name: nyv.name[locale], line: nyv.blurb[locale], time: gw(xq).time, modes: modesOf(xq, false) }]
      : []),
  ];
  const modeName = { solo: p.modes[0], online: p.modes[1], room: p.modes[2], daily: p.modes[3] };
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
      mainEntity: p.faq.map(([qq, a]) => ({ "@type": "Question", name: fill(qq), acceptedAnswer: { "@type": "Answer", text: fill(a) } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GameLake", item: `${siteUrl}${home}` },
        { "@type": "ListItem", position: 2, name: quizNav[locale], item: url },
      ],
    },
  ];
  return (
    <SiteShell locale={locale} alternates={quizAlternates}>
      <PageTracker page="quiz" locale={locale} />
      <main className={q.page}>
        <section className={q.hero} aria-labelledby="qz-title">
          <span className={q.beam} aria-hidden="true" />
          <span className={`${q.beam} ${q.beam2}`} aria-hidden="true" />
          <div className={q.inner}>
            <div className={q.heroRow}>
              <div className={q.heroText}>
                <nav aria-label={guideStrings[locale].breadcrumb} className={q.crumbs}>
                  <Link href={home}>GameLake</Link>
                  <span aria-hidden="true">›</span>
                  <span aria-current="page">{quizNav[locale]}</span>
                </nav>
                <p className={q.badge}>{badge}</p>
                <h1 id="qz-title" className={q.title}>
                  {p.h1}
                </h1>
                <p className={q.lead}>{p.lead}</p>
                <div className={q.ctas}>
                  {lead && (
                    <Link href={href(locale, lead)} className={q.play} data-game={lead.id}>
                      <PlayIcon />
                      {p.play.replace("{name}", lead.name[locale])}
                    </Link>
                  )}
                  {duel && (
                    <Link href={`${href(locale, duel)}?play=invite`} className={q.ghost} data-game={duel.id}>
                      {p.friend}
                    </Link>
                  )}
                </div>
                <dl className={q.stats}>
                  {[list.length, daily.length, 12].map((n, i) => (
                    <div key={p.stats[i]}>
                      <dt>{n}</dt>
                      <dd>{p.stats[i]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={q.stage} aria-hidden="true">
                <div className={q.qcard}>
                  <div className={q.qtop}>
                    <span>{p.card.label}</span>
                    <span className={q.ring}>
                      <span>6</span>
                    </span>
                  </div>
                  <p className={q.qq}>{p.card.q}</p>
                  <div className={q.ans}>
                    {p.card.a.map((a, i) => (
                      <span key={a} className={q.an} data-a={i}>
                        <i>{"ABCD"[i]}</i>
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
                <span className={q.note}>{p.card.note}</span>
              </div>
            </div>
          </div>
        </section>

        <div className={q.inner}>
          <section className={q.wallSec} aria-label={p.h1}>
            <FootballWall tiles={tiles} chips={p.chips} show={p.show} keys={["all", "daily", "trivia", "geo", "football", "party"]} />
          </section>

          <section className={q.sec} aria-labelledby="qz-today">
            <div className={q.head}>
              <h2 id="qz-today">{p.todayH2}</h2>
              <span>{p.todaySub}</span>
            </div>
            <QuizToday
              items={daily.map((g) => ({ id: g.id, href: href(locale, g), img: coverUrl(g.art), name: g.name[locale], sub: gw(g).today }))}
              play={p.playNow}
              played={p.played}
              resetIn={p.resetIn}
            />
          </section>

          <section className={q.sec} aria-labelledby="qz-all">
            <div className={q.head}>
              <h2 id="qz-all">{p.cardsH2}</h2>
              <span>{p.cardsSub}</span>
            </div>
            <div className={q.cards}>
              {cards.map((c) => (
                <Link key={c.key} href={c.href} className={q.card} data-game={c.game}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  {c.img && <img src={c.img} alt="" width={720} height={720} loading="lazy" decoding="async" data-thumb="" />}
                  <span className={q.cardText}>
                    <b>{c.name}</b>
                    <span>{c.line}</span>
                    <span className={q.pills}>
                      <span className={`${q.pill} ${q.time}`}>{c.time}</span>
                      {c.modes.map((m) => (
                        <span key={m} className={q.pill}>
                          <Icon k={m} />
                          {modeName[m]}
                        </span>
                      ))}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className={q.sec} aria-labelledby="qz-first">
            <h2 id="qz-first" className={q.h2}>
              {p.tableH2}
            </h2>
            <div className={q.tableWrap}>
              <table className={q.table}>
                <thead>
                  <tr>
                    {p.heads.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                    <th scope="col">
                      <span className={q.sr}>{p.playBtn}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((g) => (
                    <tr key={g.id}>
                      <td className={q.if}>{gw(g).if}</td>
                      <th scope="row">
                        <Link href={href(locale, g)} className={q.game} data-game={g.id}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                          {coverUrl(g.art) && <img src={coverUrl(g.art)!} alt="" width={720} height={720} loading="lazy" decoding="async" data-thumb="" />}
                          {g.name[locale]}
                        </Link>
                      </th>
                      <td data-h={p.heads[2]}>{gw(g).time}</td>
                      <td data-h={p.heads[3]}>{gw(g).friend}</td>
                      <td className={q.go}>
                        <Link href={href(locale, g)} className={q.goBtn} data-game={g.id} tabIndex={-1} aria-hidden="true">
                          {p.playBtn}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className={`${q.sec} ${q.two}`}>
            <section className={q.box} aria-labelledby="qz-friend">
              <h2 id="qz-friend">{p.friendH2}</h2>
              <p>{p.friendSub}</p>
              <ol className={q.steps}>
                {p.friendSteps.map((s, i) => (
                  <li key={s}>
                    <b>{i + 1}</b>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className={q.code} aria-hidden="true">
                {"K7QM2X".split("").map((c) => (
                  <i key={c}>{c}</i>
                ))}
              </div>
            </section>
            <section className={q.box} aria-labelledby="qz-room">
              <h2 id="qz-room">{p.roomH2}</h2>
              <p>{fill(p.roomSub)}</p>
              <ol className={q.steps}>
                {p.roomSteps.map(([k, s], i) => (
                  <li key={k}>
                    <b>{i + 1}</b>
                    <span>
                      <strong>{k}:</strong> {s}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className={q.sec} aria-labelledby="qz-tips">
            <h2 id="qz-tips" className={q.h2}>
              {p.tipsH2}
            </h2>
            <div className={q.tips}>
              {p.tips.map(([h, t], i) => (
                <div key={h} className={q.tip}>
                  <span className={q.n} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{fill(h)}</h3>
                  <p>{fill(t)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={`${q.sec} ${q.prose}`} aria-labelledby="qz-what">
            <div>
              <h2 id="qz-what" className={q.h2}>
                {p.whatH2}
              </h2>
              {p.what.map((t) => (
                <p key={t.slice(0, 24)}>{fill(t)}</p>
              ))}
            </div>
            <div className={q.facts}>
              {p.facts.map(([n, t]) => (
                <div key={t} className={q.fact}>
                  <b>{n}</b>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </section>

          {guides.length > 0 && (
            <section className={q.sec} aria-labelledby="qz-guides">
              <h2 id="qz-guides" className={q.h2}>
                {p.guidesH2}
              </h2>
              <div className={q.guides}>
                {guides.slice(0, 8).map((a) => (
                  <Link key={a.slug} href={localizedArticlePath(a)}>
                    {a.title}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className={q.sec} aria-labelledby="qz-faq">
            <h2 id="qz-faq" className={q.h2}>
              {p.faqH2}
            </h2>
            <div className={q.faq}>
              {p.faq.map(([qq, a], i) => (
                <details key={qq} open={i < 2}>
                  <summary>{fill(qq)}</summary>
                  <p>{fill(a)}</p>
                </details>
              ))}
            </div>
          </section>

          {more.length > 0 && (
            <section className={q.sec} aria-labelledby="qz-more">
              <div className={q.head}>
                <h2 id="qz-more">{p.moreH2}</h2>
                <Link href={words} className={q.all}>
                  {p.moreAll}
                </Link>
              </div>
              <div className={q.more}>
                {more.map((g) => {
                  const cv = coverUrl(g.art);
                  return (
                    <Link key={g.id} href={href(locale, g)} className={q.tile} data-game={g.id}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      {cv && <img src={cv} alt={coverAlt(locale, g.name[locale])} width={720} height={720} loading="lazy" decoding="async" data-thumb="" />}
                      <span className={q.name}>{g.name[locale]}</span>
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
