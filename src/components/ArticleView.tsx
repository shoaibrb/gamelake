import Link from "next/link";
import type { ReactNode } from "react";
import {
  articlePath,
  findArticle,
  gameOf,
  guidesPath,
} from "@/content/articles";
import type { Article, Block } from "@/content/articles/types";
import { coverUrl } from "@/lib/games";
import { locales, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { Diagram } from "./diagrams/Diagram";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import g from "./guides.module.css";

/** Guides are English only: the language switcher sends other languages to their home page. */
export function englishOnlyAlternates(path: string) {
  return Object.fromEntries(
    locales.map((l) => [l, l === "en" ? path : localePath(l)]),
  ) as Record<Locale, string>;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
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
        <Link key={m.index} href={m[3]}>
          {m[2]}
        </Link>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function BlockView({ b }: { b: Block }) {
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
        <div className={g.tableWrap}>
          <table className={g.table}>
            {b.caption && <caption>{b.caption}</caption>}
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
                      <td key={i}>
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "diagram":
      return (
        <figure className={g.figure}>
          <Diagram spec={b.diagram} alt={b.alt} />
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
              <Diagram spec={it.diagram} alt={it.alt} />
              <figcaption>
                <Inline text={it.caption} />
              </figcaption>
            </figure>
          ))}
        </div>
      );
  }
}

function PlayButton({ article }: { article: Article }) {
  const game = gameOf(article);
  return (
    <Link href={gameHref("en", game)} className={g.play}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 4 L20 12 L7 20 Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      Play {game.name.en} free
    </Link>
  );
}

export function ArticleView({ article }: { article: Article }) {
  const game = gameOf(article);
  const path = articlePath(article);
  const url = `${siteUrl}${path}`;
  const cover = coverUrl(game.art);
  const related = article.related
    .map(findArticle)
    .filter((a): a is Article => !!a);
  const publisher = {
    "@type": "Organization",
    name: "GameLake",
    url: siteUrl,
    logo: { "@type": "ImageObject", url: `${siteUrl}/icon-512.png` },
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      url,
      mainEntityOfPage: url,
      inLanguage: "en",
      datePublished: article.published,
      dateModified: article.updated,
      author: { "@type": "Organization", name: "GameLake", url: siteUrl },
      publisher,
      ...(cover ? { image: `${siteUrl}${cover}` } : {}),
      about: {
        "@type": "VideoGame",
        name: game.name.en,
        url: `${siteUrl}${gameHref("en", game)}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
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
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guides",
          item: `${siteUrl}${guidesPath}`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <SiteShell locale="en" alternates={englishOnlyAlternates(path)}>
      <main className={g.main}>
        <article className={g.article}>
          <nav aria-label="Breadcrumb" className={g.crumbs}>
            <Link href="/">GameLake</Link>
            <span aria-hidden="true">›</span>
            <Link href={guidesPath}>Guides</Link>
            <span aria-hidden="true">›</span>
            <Link href={gameHref("en", game)}>{game.name.en}</Link>
          </nav>
          <h1 className={g.title}>{article.title}</h1>
          <p className={g.answer}>
            <Inline text={article.answer} />
          </p>
          <div className={g.ctaRow}>
            <PlayButton article={article} />
            <p className={g.byline}>
              By the GameLake team · Published{" "}
              <time dateTime={article.published}>
                {formatDate(article.published)}
              </time>
              {article.updated !== article.published && (
                <>
                  {" "}
                  · Updated{" "}
                  <time dateTime={article.updated}>
                    {formatDate(article.updated)}
                  </time>
                </>
              )}
            </p>
          </div>

          <nav className={g.toc} aria-label="In this guide">
            <p className={g.tocTitle}>In this guide</p>
            <ul>
              {article.sections.map((sec) => (
                <li key={sec.heading}>
                  <a href={`#${slugify(sec.heading)}`}>{sec.heading}</a>
                </li>
              ))}
              <li>
                <a href="#faq">Frequently asked questions</a>
              </li>
            </ul>
          </nav>

          {article.sections.map((sec) => (
            <section
              key={sec.heading}
              className={g.section}
              aria-labelledby={slugify(sec.heading)}
            >
              <h2 id={slugify(sec.heading)}>{sec.heading}</h2>
              {sec.blocks.map((b, i) => (
                <BlockView key={i} b={b} />
              ))}
            </section>
          ))}

          <aside className={g.playCard} aria-label={`Play ${game.name.en}`}>
            <span className={g.playArt}>
              <GameArt art={game.art} />
            </span>
            <span className={g.playText}>
              <strong>Try it now on GameLake</strong>
              <span>{game.blurb.en} Free in your browser, no download.</span>
              <PlayButton article={article} />
            </span>
          </aside>

          <section className={g.section} aria-labelledby="faq">
            <h2 id="faq">Frequently asked questions</h2>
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

          {related.length > 0 && (
            <section className={g.section} aria-labelledby="related">
              <h2 id="related">Related guides</h2>
              <ul className={g.related}>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={articlePath(r)} className={g.relatedCard}>
                      <span className={g.relatedGame}>{gameOf(r).name.en}</span>
                      <strong>{r.title}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className={g.allGuides}>
                <Link href={guidesPath}>All game guides →</Link>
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
