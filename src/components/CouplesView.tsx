import Link from "next/link";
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
import { CATEGORIES, categoryPath } from "@/lib/categories";
import { games } from "@/lib/games";
import { variantById } from "@/lib/variants";
import { VAL_PICKS, valentineWords } from "@/lib/valentineHub";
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
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: couplesAlternates });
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
  const vw = valentineWords[locale];
  const valPicks = VAL_PICKS.flatMap((id) => {
    const v = variantById(id);
    const game = v ? games.find((x) => x.id === v.parent) : games.find((x) => x.id === id);
    return game ? [{ id, game, v }] : [];
  });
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
      <main className={`${g.main} ${c.wrap}`}>
        <nav aria-label={w.breadcrumb} className={g.crumbs}>
          <Link href={home}>GameLake</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{w.nav}</span>
        </nav>
        <section className={c.hero} aria-labelledby="cp-title">
          <div className={c.heroText}>
            <span className={`${c.chip} ${c.offSeason}`}>{w.nav}</span>
            <span className={`${c.chip} ${c.inSeason}`}>💘 {vw.chip}</span>
            <h1 id="cp-title" className={c.heroTitle}>{w.h1}</h1>
            <p className={c.heroAnswer} aria-label={plain}>
              <Rich text={w.intro} />
            </p>
            <div className={c.heroBtns}>
              <a href="#cp-val" className={`${c.cta} ${c.inSeason}`}>{vw.cta}</a>
              <a href="#cp-quick" className={`${c.cta} ${c.offSeason}`}>{m.cta}</a>
              <a href="#cp-how" className={c.ghost}>{m.how}</a>
            </div>
          </div>
          <div className={c.fall} aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i * 1.7) % 12}s`, animationDuration: `${9 + (i % 5) * 1.6}s`, fontSize: `${12 + (i % 4) * 6}px` }}>
                ♥
              </i>
            ))}
          </div>
          <div className={c.heroArt} aria-hidden="true">
            <svg className={c.hearts} viewBox="0 0 400 300">
              <path transform="translate(40 -50) scale(14)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="none" stroke="rgba(238,246,238,0.28)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              <path transform="translate(70 -17) scale(11.4)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="none" stroke="var(--cp-second)" strokeWidth="4" vectorEffect="non-scaling-stroke" opacity="0.85" />
              <path transform="translate(100 18) scale(8.6)" d="M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z" fill="var(--cp-rose)" />
              <circle cx="186" cy="128" r="22" fill="none" stroke="var(--cp-on)" strokeWidth="6" />
              <circle cx="220" cy="128" r="22" fill="none" stroke="var(--cp-on)" strokeWidth="6" />
            </svg>
            <div className={c.hops}>
              <svg className={c.wings} viewBox="-128 -40 768 560">
                <g fill="var(--cp-wing)" stroke="var(--cp-wingline)" strokeWidth="6">
                  <g transform="translate(78 250) rotate(58)"><ellipse cx="-78" cy="0" rx="82" ry="26" /></g>
                  <g transform="translate(78 250) rotate(32)"><ellipse cx="-86" cy="0" rx="92" ry="28" /></g>
                  <g transform="translate(78 250) rotate(6)"><ellipse cx="-80" cy="0" rx="84" ry="26" /></g>
                  <g transform="translate(512 0) scale(-1 1)">
                    <g transform="translate(78 250) rotate(58)"><ellipse cx="-78" cy="0" rx="82" ry="26" /></g>
                    <g transform="translate(78 250) rotate(32)"><ellipse cx="-86" cy="0" rx="92" ry="28" /></g>
                    <g transform="translate(78 250) rotate(6)"><ellipse cx="-80" cy="0" rx="84" ry="26" /></g>
                  </g>
                </g>
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hop/happy.webp" alt={m.hops} width={84} height={84} />
              <svg viewBox="0 0 512 512">
                <ellipse cx="256" cy="66" rx="74" ry="16" fill="none" stroke="#FFD76A" strokeWidth="12" />
              </svg>
            </div>
            <p className={c.bubble}>{w.how[1]}</p>
          </div>
        </section>

        <section id="cp-val" className={`${s.section} ${c.valBand} ${c.inSeason}`} aria-labelledby="cp-val-title">
          <div className={c.valHead}>
            <div>
              <h2 id="cp-val-title" className={s.sectionTitle}>{vw.title}</h2>
              <p className={c.groupText}>{vw.text}</p>
            </div>
            <CouplesSeason locale={locale} className={c.valDays} />
          </div>
          <div className={c.grid}>
            {valPicks.map(({ id, game, v }) => (
              <div key={id} className={c.item}>
                <GameCard game={game} locale={locale} variant={v} />
              </div>
            ))}
          </div>
        </section>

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
      </main>
    </SiteShell>
  );
}
