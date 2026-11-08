import { legalSet } from "@/content/legal";
import { locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { games } from "@/lib/games";
import { creditStrings } from "@/lib/developerStrings";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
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
  return (
    <SiteShell locale={locale} alternates={legalAlternates(kind)}>
      <PageTracker page="legal" locale={locale} />
      <main className={s.main}>
        <article className={s.legal}>
          <h1>{page.title}</h1>
          {page.updated && (
            <p className={s.muted}>
              {set.updatedLabel}: {new Date(`${page.updated}T12:00:00Z`).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" })}
            </p>
          )}
          {page.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.body.map((p) => (
                <p key={p}>{withLinks(p)}</p>
              ))}
            </section>
          ))}
          {kind === "about" && games.some((g) => g.credit) && (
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
