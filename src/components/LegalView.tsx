import { legalSet } from "@/content/legal";
import { orgRef } from "@/lib/orgSchema";
import { hreflang, locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import { SupportOnly } from "./SupportOnly";
import { guideStrings } from "@/lib/guideStrings";
import l from "./legal.module.css";

export type LegalKind = "privacy" | "terms";

export const legalAlternates = (kind: LegalKind) => Object.fromEntries(locales.map((l) => [l, localePath(l, `${kind}/`)])) as Record<Locale, string>;

export function legalMetadata(locale: Locale, kind: LegalKind) {
  const page = legalSet(locale)[kind];
  return pageMetadata({ locale, title: `${page.title} | GameLake`, description: page.description, alternates: legalAlternates(kind) });
}

export function LegalView({ locale, kind }: { locale: Locale; kind: LegalKind }) {
  const set = legalSet(locale);
  const page = set[kind];
  const other: LegalKind = kind === "privacy" ? "terms" : "privacy";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: `${siteUrl}${localePath(locale, `${kind}/`)}`,
    inLanguage: hreflang[locale],
    ...(page.updated ? { dateModified: page.updated } : {}),
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
    publisher: orgRef,
  };
  return (
    <SiteShell locale={locale} alternates={legalAlternates(kind)}>
      <PageTracker page="legal" locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className={l.page}>
        <nav aria-label={guideStrings[locale].breadcrumb} className={l.crumbs}>
          <a href={localePath(locale)}>GameLake</a>
          <span aria-hidden="true">/</span>
          <span>{page.title}</span>
        </nav>
        <header className={l.head}>
          <div className={l.headText}>
            <h1>{page.title}</h1>
            <p className={l.lead}>{page.description}</p>
          </div>
          <div className={l.meta}>
            {page.updated && (
              <span className={l.updated}>
                {set.updatedLabel}: {new Date(`${page.updated}T12:00:00Z`).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" })}
              </span>
            )}
            <a className={l.other} href={localePath(locale, `${other}/`)}>
              {set[other].title}
            </a>
          </div>
        </header>
        <article className={l.text}>
          {page.sections.map((sec) => {
            const labelled = sec.body.filter((p) => LABEL.test(p)).length >= 3;
            const el = (
              <section key={sec.heading} id={sec.id}>
                <h2>{sec.heading}</h2>
                {sec.body.map((p) => (
                  <p key={p}>{labelled ? withLabel(p) : withLinks(p)}</p>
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

/** "Player profile: a random …" → the label before the colon in bold, in sections made of such paragraphs
 *  (3 or more), so the long "stored on our servers" list reads as labelled paragraphs. */
const LABEL = /^([^:：.。\[\]]{2,56}?)(\s?[:：]\s?)([\s\S]+)$/;
function withLabel(text: string) {
  const m = text.match(LABEL);
  if (!m) return withLinks(text);
  return (
    <>
      <strong>{m[1]}</strong>
      {m[2]}
      {withLinks(m[3])}
    </>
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
