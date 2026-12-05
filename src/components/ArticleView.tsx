import { IntentLink as Link } from "@/components/IntentLink";
import { ORG_ID, orgRef } from "@/lib/orgSchema";
import { Fragment, type ReactNode } from "react";
import { gameOf } from "@/content/articles";
import { creditsFor, type Credits, type Person } from "@/content/authors";
import { bylineParts } from "@/lib/authorsData";
import type { Block } from "@/content/articles/types";
import { coverUrl, coverAlt } from "@/lib/gameCovers";
import { guideStrings, roleLabel } from "@/lib/guideStrings";
import {
  articleSwitcher,
  guidesIndexPath,
  localizedArticlePath,
  relatedGuides,
  type LocalizedArticle,
} from "@/lib/guides";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { mergedInto } from "@/lib/indexPlan";
import { Diagram } from "./diagrams/Diagram";
import { GameArt } from "./GameArt";
import { GuideAd, GuideRail } from "./GuideAd";
import { gameHref } from "./GameCard";
import { variantForGuide, variantHref } from "@/lib/variants";
import { PageTracker } from "./PageTracker";
import { GuideToc } from "./GuideToc";
import { GuideStickyPlay } from "./GuideStickyPlay";
import { guidePageWords } from "@/lib/guidePageStrings";
import { guideKind, readMinutes } from "@/lib/guideKind";
import { SiteShell } from "./SiteShell";
import g from "./guides.module.css";

/**
 * Heading anchor: "Cómo jugar: fichas" -> "como-jugar-fichas" (accents dropped). Kana, kanji and Hangul stay ("체스-규칙"):
 * they used to be dropped too, which left Japanese and Korean headings with an empty id and the contents links dead.
 */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/ß/g, "ss")
    .normalize("NFC")
    .replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Strip the inline markup for plain-text uses (JSON-LD, meta). */
export function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[(.+?)\]\((.+?)\)/g, "$1");
}

/** Inline markup: **bold** and [text](/path/). */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={m.index}>{m[1]}</strong>);
    else
      out.push(
        // a link to a guide merged into another page goes straight there (no 301 hop)
        <Link key={m.index} href={mergedInto(m[3].split("#")[0]) ?? m[3]}>
          {m[2]}
        </Link>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** "October 31, 2026", "31 de octubre de 2026", "31 Ekim 2026" … */
export function formatDate(iso: string, locale: Locale = "en") {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(
    guideStrings[locale].dateLocale,
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
  );
}

function BlockView({ b, locale }: { b: Block; locale: Locale }) {
  switch (b.type) {
    case "p":
      return (
        <p>
          <Inline text={b.text} />
        </p>
      );
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return (
        <ul>
          {b.items.map((x) => (
            <li key={x}>
              <Inline text={x} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((x) => (
            <li key={x}>
              <Inline text={x} />
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <p className={g.tip}>
          <Inline text={b.text} />
        </p>
      );
    case "table":
      return (
        <>
          {/* the intro line sits above the table (not a <caption>): it may hold links, and a stacked table on phones clips it */}
          {b.caption && (
            <p className={g.tableCaption}>
              <Inline text={b.caption} />
            </p>
          )}
          <div className={g.tableWrap}>
            <table
              className={b.head.length >= 3 ? `${g.table} gl-stack` : g.table}
            >
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          <Inline text={cell} />
                        </th>
                      ) : (
                        <td key={i} data-label={b.head[i]}>
                          {/* one wrapper, so a cell with bold words stays one block in the stacked phone layout */}
                          <span>
                            <Inline text={cell} />
                          </span>
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
    case "diagram":
      return (
        <figure className={g.figure}>
          <Diagram spec={b.diagram} alt={b.alt} locale={locale} />
          <figcaption>
            <Inline text={b.caption} />
          </figcaption>
        </figure>
      );
    case "diagrams":
      return (
        <div className={g.figureRow}>
          {b.items.map((it) => (
            <figure key={it.caption} className={g.figure}>
              <Diagram spec={it.diagram} alt={it.alt} locale={locale} />
              <figcaption>
                <Inline text={it.caption} />
              </figcaption>
            </figure>
          ))}
        </div>
      );
  }
}

function playHref(article: LocalizedArticle) {
  const variant = variantForGuide(article.source);
  return variant ? variantHref(article.locale, variant) : gameHref(article.locale, gameOf(article));
}

function playName(article: LocalizedArticle) {
  const variant = variantForGuide(article.source);
  return variant ? variant.name[article.locale] : gameOf(article).name[article.locale];
}

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
  </svg>
);

/** Bylines link to the person's page on GameLake (their own site and profiles are listed there). */
function Names({ people }: { people: Person[] }) {
  return people.map((p, i) => (
    <span key={p.id}>
      {i > 0 && ", "}
      <Link href={p.path} rel="author">
        {p.name}
      </Link>
    </span>
  ));
}

/** "Written by … · Reviewed and translated by … · Playtested by …"; the team line when nobody is named. */
function Credits({ credit, t }: { credit: Credits; t: (typeof guideStrings)[Locale] }) {
  const parts = bylineParts(credit, (p) => p.id);
  if (!parts.length) return <>{t.byTeam}</>;
  return parts.map(({ roles, people }, i) => (
    <span key={roles.join("+")}>
      {i > 0 && " · "}
      {roleLabel(t, roles)} <Names people={people} />
    </span>
  ));
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** The person's photo, or their initials on a warm disc. */
function Face({ p, size }: { p: Person; size: number }) {
  return p.author.photo ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img className={g.face} src={p.author.photo} alt="" width={size} height={size} style={{ width: size, height: size }} />
  ) : (
    <span className={g.face} style={{ width: size, height: size, fontSize: Math.round(size * 0.34) }} aria-hidden="true">
      {initials(p.name)}
    </span>
  );
}

/** A strategy guide in any language (English or a translation). */
export function ArticleView({ article }: { article: LocalizedArticle }) {
  const { locale } = article;
  const t = guideStrings[locale];
  const game = gameOf(article);
  const gameName = game.name[locale];
  const path = localizedArticlePath(article);
  const url = `${siteUrl}${path}`;
  const indexPath = guidesIndexPath(locale);
  const home = localePath(locale);
  const cover = coverUrl(game.art);
  const related = relatedGuides(article);
  const publisher = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "GameLake",
    url: siteUrl,
    logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png` },
  };
  const credit = creditsFor(article.source, locale);
  const person = (p: Person) => ({
    "@type": "Person",
    "@id": `${siteUrl}${p.path}#person`,
    name: p.name,
    url: `${siteUrl}${p.path}`,
    ...(p.author.role ? { jobTitle: p.author.role } : {}),
    ...(p.sameAs.length ? { sameAs: p.sameAs } : {}),
  });
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      url,
      // reviewedBy belongs to the page (schema.org WebPage), not the article
      mainEntityOfPage: credit.reviewed.length ? { "@type": "WebPage", "@id": url, reviewedBy: credit.reviewed.map(person) } : url,
      inLanguage: hreflang[locale],
      datePublished: article.published,
      dateModified: article.updated,
      author: credit.written.length
        ? credit.written.map(person)
        : orgRef,
      ...(credit.translated.length ? { translator: credit.translated.map(person) } : {}),
      // schema.org has no playtester: they are contributors to the article
      ...(credit.playtested.length ? { contributor: credit.playtested.map(person) } : {}),
      publisher,
      ...(cover ? { image: `${siteUrl}${cover}` } : {}),
      about: {
        "@type": "VideoGame",
        name: gameName,
        url: `${siteUrl}${gameHref(locale, game)}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: hreflang[locale],
      mainEntity: article.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: plain(a) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "GameLake",
          item: `${siteUrl}${home}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t.guides,
          item: `${siteUrl}${indexPath}`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  const w = guidePageWords[locale];
  const kind = guideKind(article.source);
  const minutes = readMinutes(article, locale);
  const writer = credit.written[0] ?? credit.reviewed[0] ?? credit.playtested[0] ?? credit.translated[0] ?? null;
  const lastDate = article.updated !== article.published ? article.updated : article.published;
  const toc = [
    ...article.sections.map((sec) => ({ id: slugify(sec.heading), label: sec.heading })),
    { id: "faq", label: t.faq },
  ];
  const sameGame = related.length > 0 && related.every(({ article: r }) => r.game === article.game);
  const firstName = writer ? writer.name.split(/\s+/)[0] : "";

  return (
    <SiteShell locale={locale} alternates={articleSwitcher(article.source)}>
      <PageTracker page="guide" locale={locale} item={article.source} />
      <main className={g.page}>
        <header className={g.hero}>
          <div className={g.heroText}>
            <nav aria-label={t.breadcrumb} className={g.crumbs}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true">/</span>
              <Link href={indexPath}>{t.guides}</Link>
              <span aria-hidden="true">/</span>
              <Link href={gameHref(locale, game)}>{gameName}</Link>
            </nav>
            <div className={g.pills}>
              <span className={g.kind}>{w.kinds[kind]}</span>
              <span className={g.mins}>{w.minRead(minutes)}</span>
            </div>
            <h1 className={g.title}>{article.title}</h1>
            <div className={g.answer}>
              <p className={g.answerHead}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
                {w.shortAnswer}
              </p>
              <p>
                <Inline text={article.answer} />
              </p>
            </div>
            <div className={g.byline}>
              {writer && <Face p={writer} size={40} />}
              <p>
                {writer ? (
                  <>
                    {w.by}{" "}
                    <Link href={writer.path} rel="author">
                      {writer.name}
                    </Link>
                  </>
                ) : (
                  t.byTeam
                )}
                {" · "}
                {lastDate === article.published ? t.published : t.updated}{" "}
                <time dateTime={lastDate}>{formatDate(lastDate, locale)}</time>
              </p>
            </div>
          </div>
          <aside className={g.gameCard} aria-label={t.playAria(gameName)} data-guide-play>
            <span className={g.gameArt}>
              <GameArt art={game.art} alt={coverAlt(locale, gameName)} priority />
            </span>
            <div className={g.gameText}>
              <p className={g.gameName}>{playName(article)}</p>
              <p className={g.gameBlurb}>
                <span className={g.blurbLong}>{game.blurb[locale]}</span>
                <span className={g.blurbShort}>{w.freeNoDownload}</span>
              </p>
            </div>
            <Link href={playHref(article)} className={g.play}>
              <PlayIcon />
              <span className={g.playLong}>{t.playGame(playName(article))}</span>
              <span className={g.playShort}>{w.play}</span>
            </Link>
          </aside>
        </header>

        <div className={g.body}>
          <GuideToc items={toc} title={t.inThisGuide} back={w.back} more={w.more} />
          <article className={g.article}>
            {article.sections.map((sec, n) => (
              <Fragment key={sec.heading}>
                <section className={g.section} aria-labelledby={slugify(sec.heading)}>
                  <h2 id={slugify(sec.heading)}>{sec.heading}</h2>
                  {sec.blocks.map((b, i) => (
                    <BlockView key={i} b={b} locale={locale} />
                  ))}
                </section>
                {/* ad spots fixed in code (src/lib/adSettings.ts): after the 2nd section, after the 5th in long guides */}
                {n === 1 && article.sections.length >= 3 && (
                  <GuideAd slot="g1" locale={locale} label={t.advertisement} />
                )}
                {n === 4 && article.sections.length >= 6 && (
                  <GuideAd slot="g2" locale={locale} label={t.advertisement} />
                )}
              </Fragment>
            ))}

            <aside className={g.playBand} aria-label={t.playAria(gameName)} data-guide-play>
              <span className={g.bandArt}>
                <GameArt art={game.art} alt="" />
              </span>
              <span className={g.bandText}>
                <strong>{w.nowTry}</strong>
                <span>{t.freeInBrowser}</span>
              </span>
              <Link href={playHref(article)} className={g.bandPlay}>
                {t.playAria(playName(article))}
              </Link>
            </aside>

            <section className={g.section} aria-labelledby="faq">
              <h2 id="faq">{t.faq}</h2>
              <div className={g.faq}>
                {article.faq.map(([q, a], i) => (
                  <details key={q} className={g.faqItem} open={i === 0}>
                    <summary>
                      <h3>{q}</h3>
                    </summary>
                    <p>
                      <Inline text={a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <GuideAd slot="g3" locale={locale} label={t.advertisement} />
          </article>
          <div className={g.railCol}>
            <GuideRail locale={locale} label={t.advertisement} inline />
          </div>
        </div>

        <footer className={g.end}>
          {related.length > 0 && (
            <section aria-labelledby="related">
              <div className={g.endHead}>
                <h2 id="related">{sameGame ? w.moreGuides(gameName) : t.relatedGuides}</h2>
                <Link href={indexPath}>{t.allGuides}</Link>
              </div>
              <ul className={g.related}>
                {related.map(({ article: r, english }) => (
                  <li key={r.source}>
                    <Link
                      href={localizedArticlePath(r)}
                      className={g.relatedCard}
                      hrefLang={english ? "en" : undefined}
                    >
                      <span className={g.cardKind}>
                        {sameGame ? w.kinds[guideKind(r.source)] : gameOf(r).name[locale]}
                        {english && ` ${t.inEnglish}`}
                      </span>
                      <strong lang={english ? "en" : undefined}>{r.title}</strong>
                      <span className={g.cardMins}>{w.minRead(readMinutes(r, r.locale))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className={g.authorBox}>
            {writer && <Face p={writer} size={64} />}
            <div className={g.authorText}>
              {writer && <p className={g.authorName}>{writer.name}</p>}
              <p className={g.authorLine}>
                <Credits credit={credit} t={t} />
              </p>
              {locale === "en" && writer?.author.bio && <p className={g.authorBio}>{writer.author.bio}</p>}
              <p className={g.authorDates}>
                {t.published} <time dateTime={article.published}>{formatDate(article.published, locale)}</time>
                {article.updated !== article.published && (
                  <>
                    {" · "}
                    {t.updated} <time dateTime={article.updated}>{formatDate(article.updated, locale)}</time>
                  </>
                )}
              </p>
            </div>
            {writer && (
              <Link href={writer.path} className={g.authorMore}>
                {w.moreFrom(firstName)}
              </Link>
            )}
          </div>
        </footer>

        {/* phones: Play stays in reach above the tab bar */}
        <GuideStickyPlay>
          <Link href={playHref(article)} className={g.stickyBtn}>
            <PlayIcon />
            {t.playGame(playName(article))}
          </Link>
        </GuideStickyPlay>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </main>
    </SiteShell>
  );
}
