import { IntentLink as Link } from "@/components/IntentLink";
import { ORG_ID, orgRef } from "@/lib/orgSchema";
import { Fragment, type ReactNode } from "react";
import { gameOf } from "@/content/articles";
import { creditsFor, type Credits, type Person } from "@/content/authors";
import type { Block } from "@/content/articles/types";
import { coverUrl, coverAlt } from "@/lib/gameCovers";
import { guideStrings } from "@/lib/guideStrings";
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

function PlayButton({ article }: { article: LocalizedArticle }) {
  const game = gameOf(article);
  const { locale } = article;
  const variant = variantForGuide(article.source);
  return (
    <Link
      href={variant ? variantHref(locale, variant) : gameHref(locale, game)}
      className={g.play}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 4 L20 12 L7 20 Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      {guideStrings[locale].playGame(
        variant ? variant.name[locale] : game.name[locale],
      )}
    </Link>
  );
}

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

/** "Written by … · Reviewed by … · Edited by … · Translated by …"; the team line when nobody is named. */
function Credits({ credit, t }: { credit: Credits; t: (typeof guideStrings)[Locale] }) {
  const parts = (
    [
      [t.writtenBy, credit.written],
      [t.reviewedBy, credit.reviewed],
      [t.editedBy, credit.edited],
      [t.translatedBy, credit.translated],
    ] as const
  ).filter(([, p]) => p.length > 0);
  if (!parts.length) return <>{t.byTeam}</>;
  return parts.map(([label, people], i) => (
    <span key={label}>
      {i > 0 && " · "}
      {label} <Names people={people} />
    </span>
  ));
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
      ...(credit.edited.length ? { editor: credit.edited.map(person) } : {}),
      ...(credit.translated.length ? { translator: credit.translated.map(person) } : {}),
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

  return (
    <SiteShell locale={locale} alternates={articleSwitcher(article.source)}>
      <PageTracker page="guide" locale={locale} item={article.source} />
      <main className={g.main}>
        <article className={g.article}>
          <nav aria-label={t.breadcrumb} className={g.crumbs}>
            <Link href={home}>GameLake</Link>
            <span aria-hidden="true">›</span>
            <Link href={indexPath}>{t.guides}</Link>
            <span aria-hidden="true">›</span>
            <Link href={gameHref(locale, game)}>{gameName}</Link>
          </nav>
          <h1 className={g.title}>{article.title}</h1>
          <p className={g.answer}>
            <Inline text={article.answer} />
          </p>
          <div className={g.ctaRow}>
            <PlayButton article={article} />
            <p className={g.byline}>
              <Credits credit={credit} t={t} /> · {t.published}{" "}
              <time dateTime={article.published}>
                {formatDate(article.published, locale)}
              </time>
              {article.updated !== article.published && (
                <>
                  {" "}
                  · {t.updated}{" "}
                  <time dateTime={article.updated}>
                    {formatDate(article.updated, locale)}
                  </time>
                </>
              )}
            </p>
          </div>

          <div className={g.body}>
            <GuideRail locale={locale} label={t.advertisement} />
            <nav className={g.toc} aria-label={t.inThisGuide}>
              <p className={g.tocTitle}>{t.inThisGuide}</p>
              <ul>
                {article.sections.map((sec) => (
                  <li key={sec.heading}>
                    <a href={`#${slugify(sec.heading)}`}>{sec.heading}</a>
                  </li>
                ))}
                <li>
                  <a href="#faq">{t.faq}</a>
                </li>
              </ul>
            </nav>

            {article.sections.map((sec, n) => (
              <Fragment key={sec.heading}>
                <section
                  className={g.section}
                  aria-labelledby={slugify(sec.heading)}
                >
                  <h2 id={slugify(sec.heading)}>{sec.heading}</h2>
                  {sec.blocks.map((b, i) => (
                    <BlockView key={i} b={b} locale={locale} />
                  ))}
                </section>
                {/* ads keep at least one section between them and the Play card (approved canvas, 20 Nov 2026) */}
                {n === 1 && article.sections.length >= 3 && (
                  <GuideAd slot="g1" locale={locale} label={t.advertisement} />
                )}
                {n === 4 && article.sections.length >= 6 && (
                  <GuideAd slot="g2" locale={locale} label={t.advertisement} />
                )}
              </Fragment>
            ))}

            <aside className={g.playCard} aria-label={t.playAria(gameName)}>
              <span className={g.playArt}>
                <GameArt
                  art={game.art}
                  alt={coverAlt(locale, game.name[locale])}
                />
              </span>
              <span className={g.playText}>
                <strong>{t.tryItNow}</strong>
                <span>
                  {game.blurb[locale]} {t.freeInBrowser}
                </span>
                <PlayButton article={article} />
              </span>
            </aside>

            <section className={g.section} aria-labelledby="faq">
              <h2 id="faq">{t.faq}</h2>
              <div className={g.faq}>
                {article.faq.map(([q, a]) => (
                  <div key={q} className={g.faqItem}>
                    <h3>{q}</h3>
                    <p>
                      <Inline text={a} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <GuideAd slot="g3" locale={locale} label={t.advertisement} />
          </div>

          {related.length > 0 && (
            <section className={g.section} aria-labelledby="related">
              <h2 id="related">{t.relatedGuides}</h2>
              <ul className={g.related}>
                {related.map(({ article: r, english }) => (
                  <li key={r.source}>
                    <Link
                      href={localizedArticlePath(r)}
                      className={g.relatedCard}
                      hrefLang={english ? "en" : undefined}
                    >
                      <span className={g.relatedGame}>
                        {gameOf(r).name[locale]}
                        {english && ` ${t.inEnglish}`}
                      </span>
                      <strong lang={english ? "en" : undefined}>
                        {r.title}
                      </strong>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className={g.allGuides}>
                <Link href={indexPath}>{t.allGuides}</Link>
              </p>
            </section>
          )}
        </article>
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
