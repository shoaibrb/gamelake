import { legalSet } from "@/content/legal";
import { orgGraph, orgRef } from "@/lib/orgSchema";
import { hreflang, locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { games } from "@/lib/games";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import { SupportOnly } from "./SupportOnly";
import s from "./site.module.css";

export type LegalKind = "about" | "privacy" | "terms";

/** The About page's {games} {online} {daily}, counted from the game list so they never go stale. */
const COUNTS: Record<string, string> = {
  games: String(games.length),
  online: String(games.filter((g) => g.id in TABLE_GAMES).length),
  daily: String(games.filter((g) => g.daily).length),
};
const fill = (t: string) => t.replace(/\{(games|online|daily)\}/g, (_, k: string) => COUNTS[k]);

export const legalAlternates = (kind: LegalKind) => Object.fromEntries(locales.map((l) => [l, localePath(l, `${kind}/`)])) as Record<Locale, string>;

export function legalMetadata(locale: Locale, kind: LegalKind) {
  const page = legalSet(locale)[kind];
  return pageMetadata({ locale, title: `${page.title} | GameLake`, description: fill(page.description), alternates: legalAlternates(kind) });
}

export function LegalView({ locale, kind }: { locale: Locale; kind: LegalKind }) {
  const set = legalSet(locale);
  const page = set[kind];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": kind === "about" ? "AboutPage" : "WebPage",
    name: page.title,
    description: fill(page.description),
    url: `${siteUrl}${localePath(locale, `${kind}/`)}`,
    inLanguage: hreflang[locale],
    ...(page.updated ? { dateModified: page.updated } : {}),
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
    publisher: orgRef,
  };
  // The About page carries the full Organization node too (who GameLake is, which profiles are ours)
  const ld = kind === "about" ? [jsonLd, orgGraph(jsonLd.url, hreflang[locale])] : jsonLd;
  return (
    <SiteShell locale={locale} alternates={legalAlternates(kind)}>
      <PageTracker page="legal" locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <main className={s.main}>
        <article className={s.legal}>
          <h1>{page.title}</h1>
          {page.updated && (
            <p className={s.muted}>
              {set.updatedLabel}: {new Date(`${page.updated}T12:00:00Z`).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" })}
            </p>
          )}
          {page.sections.map((sec) => {
            const el = (
              <section key={sec.heading} id={sec.id}>
                <h2>{fill(sec.heading)}</h2>
                {sec.body.map((p) => (
                  <p key={p}>{withLinks(fill(p))}</p>
                ))}
              </section>
            );
            return sec.onlyWhen === "support" ? <SupportOnly key={sec.heading}>{el}</SupportOnly> : el;
          })}
        </article>
      </main>
    </SiteShell>
  );
}

/** Turns "[text](https://…)" and "[text](mailto:…)" in legal copy into a link (web links open in a new tab). */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)\s]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)$/);
    if (!m) return part;
    return m[2].startsWith("mailto:") ? (
      <a key={i} href={m[2]}>
        {m[1]}
      </a>
    ) : (
      <a key={i} href={m[2]} target="_blank" rel="noopener">
        {m[1]}
      </a>
    );
  });
}
