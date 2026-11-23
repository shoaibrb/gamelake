import { IntentLink as Link } from "@/components/IntentLink";
import {
  couplesAlternates,
  couplesGames,
  couplesGroups,
  couplesOnline,
  couplesPath,
  couplesTag,
  couplesWords,
  couplesAll,
  moodWords,
} from "@/lib/couples";
import { CATEGORIES, categoryPath, categoryWords } from "@/lib/categories";
import { countLine } from "@/lib/countLine";
import { byPopularity } from "@/lib/popular";
import { CouplesHero } from "./CouplesHero";
import { CouplesSeason } from "./CouplesSeason";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { getDictionary, hreflang, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { CategoryIcon, catColors } from "./CategoryIcon";
import { GameCard, gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import c from "./couples.module.css";
import g from "./guides.module.css";
import s from "./site.module.css";

/** English slugs of guides written for couples, shown first on the couples page. */
const COUPLES_GUIDES = ["36-questions-to-fall-in-love", "would-you-rather-questions-for-couples", "first-date-questions", "deep-questions-for-couples", "this-or-that-questions-for-couples", "how-well-do-you-know-your-partner", "card-games-for-couples", "relationship-questions-for-couples", "questions-to-ask-your-boyfriend", "questions-to-ask-your-girlfriend", "questions-to-ask-your-crush", "love-language-quiz-for-couples", "long-distance-relationship-games"];

export function couplesMetadata(locale: Locale) {
  const w = couplesWords[locale];
  const m = moodWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: couplesAlternates, share: "couples" });
}

/** **bold** in the intro line. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
        p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function CouplesView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const w = couplesWords[locale];
  const m = moodWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${couplesPath(locale)}`;
  const all = couplesAll();
  // couples guides first, then the games' own guides
  const guides = all
    .flatMap((game) => localizedArticlesForGame(locale, game.id).map((a) => ({ a, game })))
    .sort((x, y) => Number(COUPLES_GUIDES.includes(y.a.source)) - Number(COUPLES_GUIDES.includes(x.a.source)));
  const plain = w.intro.replace(/\*\*/g, "");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: w.h1,
      description: w.description,
      url,
      inLanguage: hreflang[locale],
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: all.length,
        itemListElement: all.map((game, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteUrl}${gameHref(locale, game)}`,
          name: game.name[locale],
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: w.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GameLake", item: `${siteUrl}${home}` },
        { "@type": "ListItem", position: 2, name: w.nav, item: url },
      ],
    },
  ];
  return (
    <SiteShell locale={locale} alternates={couplesAlternates}>
      <PageTracker page="couples" locale={locale} />
      <main className={c.wrap}>
        <CouplesHero
          locale={locale}
          crumbs={
            <nav aria-label={w.breadcrumb}>
              <Link href={home}>GameLake</Link>
              <span aria-hidden="true"> › </span>
              <span aria-current="page">{w.nav}</span>
            </nav>
          }
          kicker={countLine(locale, all, false)}
          title={w.h1}
          intro={<Rich text={w.intro} />}
          buttons={
            <>
              <a href="#cp-quick" className={c.cta}>{m.cta}</a>
              <a href="#cp-how" className={c.ghost}>{m.how}</a>
            </>
          }
          ranked={byPopularity(all)}
          mostPlayed={categoryWords[locale].mostPlayed}
          play={categoryWords[locale].play}
        />
        <div className={g.main}>

        <CouplesSeason locale={locale} className={c.valBanner} />

        {couplesGroups.map((grp) => (
          <section key={grp.id} className={`${s.section} ${c.group}`} aria-labelledby={`cp-${grp.id}`}>
            <div className={s.sectionHead}>
              <h2 id={`cp-${grp.id}`} className={s.sectionTitle}>{w.groups[grp.id].title}</h2>
            </div>
            <p className={c.groupText}>{w.groups[grp.id].text}</p>
            <div className={c.grid}>
              {couplesGames(grp.ids).map((game) => (
                <div key={game.id} className={c.item}>
                  <GameCard game={game} locale={locale} badge={couplesOnline(game) ? w.online.toUpperCase() : undefined} />
                  <p className={c.tag}>{couplesTag(game.id, locale)}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className={s.section} aria-labelledby="cp-how">
          <div className={s.sectionHead}>
            <h2 id="cp-how" className={s.sectionTitle}>{w.howTitle}</h2>
          </div>
          <ol className={c.steps} style={{ listStyle: "none", paddingLeft: 0 }}>
            {w.how.map((step, i) => (
              <li key={step} className={c.step}>
                <span className={c.stepNum}>{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {guides.length > 0 && (
          <section className={s.section} aria-labelledby="cp-guides">
            <div className={s.sectionHead}>
              <h2 id="cp-guides" className={s.sectionTitle}>{w.guidesH2}</h2>
            </div>
            <ul className={g.cards}>
              {guides.slice(0, 8).map(({ a, game }) => (
                <li key={a.slug}>
                  <Link href={localizedArticlePath(a)} className={g.card}>
                    <strong>{a.title}</strong>
                    <span>{game.name[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={s.section} aria-labelledby="cp-faq">
          <div className={s.sectionHead}>
            <h2 id="cp-faq" className={s.sectionTitle}>{w.faqH2}</h2>
          </div>
          <div className={g.faq}>
            {w.faq.map(([q, a]) => (
              <div key={q} className={g.faqItem}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={s.section} aria-labelledby="cp-more">
          <div className={s.sectionHead}>
            <h2 id="cp-more" className={s.sectionTitle}>{w.moreH2}</h2>
          </div>
          <div className={s.cats}>
            {CATEGORIES.map((x) => (
              <Link key={x} href={categoryPath(locale, x)} className={s.cat}>
                <span className={s.catIcon} style={{ background: catColors[x] }}>
                  <CategoryIcon category={x} />
                </span>
                {t.footer.cats[x]}
              </Link>
            ))}
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        </div>
      </main>
    </SiteShell>
  );
}
