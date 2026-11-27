import { legalSet } from "@/content/legal";
import { hreflang, locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { games } from "@/lib/games";
import { creditStrings } from "@/lib/developerStrings";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import { SupportOnly } from "./SupportOnly";
import s from "./site.module.css";

export type LegalKind = "about" | "privacy" | "terms";

export const legalAlternates = (kind: LegalKind) => Object.fromEntries(locales.map((l) => [l, localePath(l, `${kind}/`)])) as Record<Locale, string>;

export function legalMetadata(locale: Locale, kind: LegalKind) {
  const page = legalSet(locale)[kind];
  return pageMetadata({ locale, title: `${page.title} | GameLake`, description: page.description, alternates: legalAlternates(kind) });
}

export function LegalView({ locale, kind }: { locale: Locale; kind: LegalKind }) {
  const set = legalSet(locale);
  const page = set[kind];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": kind === "about" ? "AboutPage" : "WebPage",
    name: page.title,
    description: page.description,
    url: `${siteUrl}${localePath(locale, `${kind}/`)}`,
    inLanguage: hreflang[locale],
    ...(page.updated ? { dateModified: page.updated } : {}),
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: "GameLake",
      url: siteUrl,
      parentOrganization: { "@type": "Organization", name: "Escenders", url: "https://escenders.com" },
    },
  };
  return (
    <SiteShell locale={locale} alternates={legalAlternates(kind)}>
      <PageTracker page="legal" locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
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
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.body.map((p) => (
                  <p key={p}>{withLinks(p)}</p>
                ))}
              </section>
            );
            return sec.onlyWhen === "support" ? <SupportOnly key={sec.heading}>{el}</SupportOnly> : el;
          })}
          {kind === "about" && (
            <section>
              <h2>{creditStrings[locale].gameCredits}</h2>
              {games
                .filter((g) => g.credit)
                .map((g) => (
                  <p key={g.id}>
                    {g.name[locale]}: {creditStrings[locale].madeBy}{" "}
                    {g.credit?.url ? (
                      <a href={g.credit.url} target="_blank" rel="noopener">
                        {g.credit.name}
                      </a>
                    ) : (
                      g.credit?.name
                    )}
                  </p>
                ))}
              {/* CC BY 4.0 needs a visible credit: on the About page rather than the game's start card (Shoaib, 27 Nov 2026) */}
              <p>
                <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener">
                  {creditStrings[locale].assets}
                </a>
              </p>
            </section>
          )}
        </article>
      </main>
    </SiteShell>
  );
}

/** Turns "[text](https://…)" in legal copy into a link. */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noopener">
        {m[1]}
      </a>
    ) : (
      part
    );
  });
}
