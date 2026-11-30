import { IntentLink as Link } from "@/components/IntentLink";
import { authorsData, creditsFor, type Person } from "@/content/authors";
import { gameOf } from "@/content/articles";
import { guidesIndexPath, localizedArticlePath, localizedArticles, translationOf, type LocalizedArticle } from "@/lib/guides";
import { mergedInto } from "@/lib/indexPlan";
import { locales, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { ProfileIcon, profileLinks } from "./ProfileIcons";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import a from "./author.module.css";

/**
 * An author's page (/authors/<id>/, English): who they are, where else to find them (their site and profiles, rel="me" and
 * schema.org sameAs) and the guides they wrote, reviewed, playtested or translated. Bylines on every guide link here (src/content/authors.ts).
 */

/** One entry per guide (English, or the first language it exists in for guides written only for another market). */
function allGuides(): LocalizedArticle[] {
  const seen = new Set<string>();
  const out: LocalizedArticle[] = [];
  for (const l of locales) {
    for (const g of localizedArticles(l)) {
      if (seen.has(g.source) || mergedInto(localizedArticlePath(g))) continue;
      seen.add(g.source);
      out.push(g);
    }
  }
  return out;
}

type Done = { written: LocalizedArticle[]; playtested: LocalizedArticle[]; reviewed: LocalizedArticle[]; translated: LocalizedArticle[] };

/**
 * What a person did: each guide once under their biggest role across its languages (wrote > playtested; wrote = on any
 * language's page), and every page
 * they reviewed or translated (in its own language: those roles are per page language).
 */
export function guidesOf(id: string): Done {
  const out: Done = { written: [], playtested: [], reviewed: [], translated: [] };
  const has = (ps: Person[]) => ps.some((p) => p.id === id);
  for (const g of allGuides()) {
    // a page may name its own writer: the guide counts as written if any of its languages credits them
    if (locales.some((l) => has(creditsFor(g.source, l).written))) out.written.push(g);
    else if (has(creditsFor(g.source).playtested)) out.playtested.push(g);
  }
  for (const l of locales) {
    for (const g of localizedArticles(l)) {
      if (mergedInto(localizedArticlePath(g))) continue;
      const c = creditsFor(g.source, l);
      if (has(c.reviewed)) out.reviewed.push(g);
      if (has(c.translated)) out.translated.push(g);
    }
  }
  return out;
}

const doneCount = (d: Done) => d.written.length + d.playtested.length + d.reviewed.length + d.translated.length;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** Guides grouped under their game, in the order the site lists them. */
function ByGame({ list }: { list: LocalizedArticle[] }) {
  const groups = new Map<string, LocalizedArticle[]>();
  for (const g of list) {
    const name = gameOf(g).name.en;
    groups.set(name, [...(groups.get(name) ?? []), g]);
  }
  return (
    <div className={a.groups}>
      {[...groups].map(([game, gs]) => (
        <section key={game} className={a.group}>
          <h3>{game}</h3>
          <ul>
            {gs.map((g) => (
              <li key={localizedArticlePath(g)}>
                <Link href={localizedArticlePath(g)}>{g.title}</Link>
                {g.locale !== "en" && <span className={a.lang}> ({g.locale.toUpperCase()})</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export const authorAlternates = (id: string) =>
  Object.fromEntries(locales.map((l) => [l, l === "en" ? `/authors/${id}/` : localePath(l, "")])) as Record<Locale, string>;

export function AuthorView({ person }: { person: Person }) {
  const p = person.author;
  const done = guidesOf(person.id);
  const url = `${siteUrl}${person.path}`;
  const translations = (list: LocalizedArticle[]) => list.reduce((n, g) => n + locales.filter((l) => l !== g.locale && translationOf(g.source, l)).length, 0);
  const total = doneCount(done);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: p.name,
      url,
      ...(p.role ? { jobTitle: p.role } : {}),
      ...(p.bio ? { description: p.bio.split("\n")[0] } : {}),
      ...(p.photo ? { image: `${siteUrl}${p.photo}` } : {}),
      ...(person.sameAs.length ? { sameAs: person.sameAs } : {}),
      ...(p.knows.length ? { knowsAbout: p.knows } : {}),
    },
  };
  const links = profileLinks(p.links);
  const sections: [keyof Done, string][] = [
    ["written", `Guides written by ${p.name}`],
    ["reviewed", `Guides reviewed by ${p.name}`],
    ["playtested", `Guides playtested by ${p.name}`],
    ["translated", `Guides translated by ${p.name}`],
  ];
  // reviews and translations are per page; writing and playtesting count for the guide in every language
  const perPage = (k: keyof Done) => k === "reviewed" || k === "translated";

  return (
    <SiteShell locale="en" alternates={authorAlternates(person.id)}>
      <PageTracker page="guides" locale="en" />
      <main className={a.main}>
        <nav aria-label="Breadcrumb" className={a.crumbs}>
          <Link href="/">GameLake</Link>
          <span aria-hidden="true">›</span>
          <Link href={guidesIndexPath("en")}>Guides</Link>
          <span aria-hidden="true">›</span>
          <span>{p.name}</span>
        </nav>
        <header className={a.head}>
          {p.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={a.photo} src={p.photo} alt={p.name} width={120} height={120} />
          ) : (
            <span className={a.initials} aria-hidden="true">
              {initials(p.name)}
            </span>
          )}
          <div>
            <h1 className={a.name}>{p.name}</h1>
            {p.role && <p className={a.role}>{p.role}</p>}
            {links.length > 0 && (
              <ul className={a.links} aria-label={`${p.name} elsewhere`}>
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="me noopener noreferrer" aria-label={`${p.name} on ${l.name}`} title={l.name}>
                      <ProfileIcon kind={l.kind} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>
        {p.bio && (
          <div className={a.bio}>
            {p.bio.split("\n").filter(Boolean).map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        )}
        {p.knows.length > 0 && (
          <ul className={a.knows} aria-label="Knows about">
            {p.knows.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        )}
        {sections.map(([k, title]) => {
          const list = done[k];
          if (!list.length) return null;
          const more = perPage(k) ? 0 : translations(list);
          return (
            <section key={k} className={a.list}>
              <h2>{title}</h2>
              <p className={a.count}>
                {list.length} {perPage(k) ? (list.length === 1 ? "page" : "pages") : list.length === 1 ? "guide" : "guides"}
                {more > 0 && `, plus ${more} translations`}
              </p>
              <ByGame list={list} />
            </section>
          );
        })}
        {total === 0 && <p className={a.count}>No guides yet.</p>}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </SiteShell>
  );
}

/** Authors with at least one guide: indexed and in the sitemap (an author with none gets a noindex page). */
export function creditedAuthors(): string[] {
  return Object.keys(authorsData.people).filter((id) => {
    return doneCount(guidesOf(id)) > 0;
  });
}
