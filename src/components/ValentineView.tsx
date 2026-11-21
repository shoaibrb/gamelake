import { IntentLink as Link } from "@/components/IntentLink";
import { countLine } from "@/lib/countLine";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { clockWords, valentineDay } from "@/lib/occasionClock";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { variantCoverUrl } from "@/lib/variants";
import { CHOCOLATES, VAL_BALLOONS, VAL_MORE, VAL_NEW, valEntries, valHref, valentineAlternates, valentinePath, valentineWords } from "@/lib/valentine";
import type { XEntry } from "@/lib/christmas";
import { GameArt } from "./GameArt";
import { SiteShell } from "./SiteShell";
import { PageTracker } from "./PageTracker";
import { OccasionClock } from "./OccasionClock";
import { Chocolates } from "./ValentineLive";
import v from "./valentine.module.css";
import g from "./guides.module.css";
import { BundleBrand } from "@/games/shared/SponsorMark";

const H = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";

export function valentineMetadata(locale: Locale) {
  const w = valentineWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: valentineAlternates, share: "valentine" });
}

/** A small seeded random, so the hearts fall in the same places on every build. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A loose band of hearts floating across the top, each bobbing and glowing out of step (no string: Shoaib, 16 Nov). */
function Garland() {
  const r = rng(7);
  const n = 22;
  const cols = ["#ff4f7b", "#ffd1de", "#ff8fb1", "#ffcf5a", "#c8174a", "#ffffff"];
  return (
    <div className={v.garland} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const s = 16 + r() * 20;
        return (
          <span
            key={i}
            className={v.swing}
            style={{ left: `${((i + 0.2 + r() * 0.6) / n) * 100}%`, top: `${8 + r() * 56}px`, animationDelay: `${-r() * 6}s`, animationDuration: `${4 + r() * 3}s` }}
          >
            <svg viewBox="0 0 24 24" width={s} height={s}>
              <path d={H} fill={cols[i % cols.length]} className={v.glow} style={{ animationDelay: `${-i * 0.5}s` }} />
              <path d="M7 7c1-1 3-1 4 0" stroke="rgba(255,255,255,.7)" strokeWidth="1.4" fill="none" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}

/** Hearts and petals drifting down, and soft bokeh behind them. */
function Drift() {
  const r = rng(14);
  const cols = ["#ff8fb1", "#ffd1de", "#ff4f7b", "#ffb3c9", "#ffffff"];
  return (
    <div className={v.drift} aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const size = 20 + r() * 70;
        return (
          <i
            key={`k${i}`}
            className={v.bokeh}
            style={{ left: `${r() * 100}%`, top: `${r() * 100}%`, width: size, height: size, background: ["rgba(255,120,170,.5)", "rgba(255,200,220,.4)", "rgba(200,80,160,.4)"][i % 3], animationDelay: `${-r() * 5}s` }}
          />
        );
      })}
      {Array.from({ length: 46 }, (_, i) => {
        const s = 10 + r() * 18;
        const petal = r() < 0.35;
        const c = cols[Math.floor(r() * cols.length)];
        const dl = -r() * 26;
        return (
          <b key={i} style={{ left: `${r() * 100}%`, animationDuration: `${12 + r() * 14}s`, animationDelay: `${dl}s`, opacity: 0.25 + r() * 0.45 }}>
            <svg width={s} height={s} viewBox="0 0 24 24" style={{ animationDelay: `${dl / 3}s` }}>
              {petal ? <ellipse cx="12" cy="12" rx="6" ry="11" fill={c} /> : <path d={H} fill={c} />}
            </svg>
          </b>
        );
      })}
    </div>
  );
}

/** The bouquet: one heart balloon per game (positions in a 600 × 640 box), strings to a bow. */
const SPOTS: [number, number, string][] = [
  [70, 40, "#ff4f7b"],
  [300, 10, "#ff8fb1"],
  [410, 170, "#ffcf5a"],
  [40, 230, "#ffb3c9"],
  [220, 190, "#c8174a"],
  [150, 360, "#ff6b8a"],
];
const KNOT: [number, number] = [312, 570];

function Bouquet({ locale, list, short }: { locale: Locale; list: XEntry[]; short: Record<string, string> }) {
  return (
    <div className={v.bouquet}>
      <svg className={v.strings} viewBox="0 0 600 640" preserveAspectRatio="none" aria-hidden="true">
        {list.map((_, i) => {
          const [x, y] = SPOTS[i];
          return <path key={i} d={`M${x + 75} ${y + 138} Q ${(x + 75 + KNOT[0]) / 2 + 20} ${(y + 138 + KNOT[1]) / 2 + 40} ${KNOT[0]} ${KNOT[1]}`} stroke="rgba(255,220,232,.55)" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" />;
        })}
      </svg>
      {list.map((e, i) => {
        const [x, y, col] = SPOTS[i];
        const id = e.variant?.id ?? e.game.id;
        const cv = variantCoverUrl(e.variant) ?? coverUrl(e.game.art);
        return (
          <Link key={id} href={valHref(locale, e)} className={v.ball} style={{ left: `${(x / 600) * 100}%`, top: `${(y / 640) * 100}%`, animationDelay: `${-i * 0.8}s`, animationDuration: `${3.4 + i * 0.35}s` }}>
            <svg viewBox="0 0 24 24" className={v.hb} aria-hidden="true">
              <defs>
                <radialGradient id={`vb-${i}`} cx="35%" cy="30%" r="80%">
                  <stop offset="0" stopColor="#fff" stopOpacity=".75" />
                  <stop offset=".35" stopColor={col} />
                  <stop offset="1" stopColor={col} stopOpacity=".85" />
                </radialGradient>
              </defs>
              <path d={H} fill={`url(#vb-${i})`} />
            </svg>
            {cv ? (
              // eslint-disable-next-line @next/next/no-img-element -- static export
              <img src={cv} alt={coverAlt(locale, e.name[locale])} width={96} height={96} loading="eager" decoding="async" />
            ) : null}
            <span>{short[id] ?? e.name[locale]}</span>
          </Link>
        );
      })}
      <svg className={v.bow} style={{ left: `${(KNOT[0] / 600) * 100}%`, top: `${(KNOT[1] / 640) * 100}%` }} width="80" height="60" viewBox="0 0 80 60" aria-hidden="true">
        <path d="M40 30 C20 5 0 10 6 30 C0 50 20 55 40 30 C60 55 80 50 74 30 C80 10 60 5 40 30Z" fill="#ff3d6e" />
        <circle cx="40" cy="30" r="8" fill="#c8174a" />
        <path d="M36 36 L28 60 M44 36 L52 60" stroke="#ff3d6e" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith("**") ? <em key={i}>{p.slice(2, -2)}</em> : <span key={i}>{p}</span>))}
    </>
  );
}

export function ValentineView({ locale }: { locale: Locale }) {
  const w = valentineWords[locale];
  const home = localePath(locale);
  const url = `${siteUrl}${valentinePath(locale)}`;
  const balloons = valEntries(VAL_BALLOONS);
  const fresh = valEntries(VAL_NEW);
  const more = valEntries(VAL_MORE);
  const all = [...fresh, ...more];
  const cover = (e: XEntry) => variantCoverUrl(e.variant) ?? coverUrl(e.game.art);
  const first = fresh.find((e) => e.game.id === "twentyone");
  const show = fresh.find((e) => e.game.id === "coupleshow");
  const [vm, vd] = valentineDay(locale);
  const fmt = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });
  const labels = Array.from({ length: 14 }, (_, i) => fmt.format(new Date(Date.UTC(2027, vm - 1, vd - 13 + i))));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${w.h1[0]} ${w.h1[1]}`.replace("- ", "-"),
      description: w.description,
      url,
      inLanguage: hreflang[locale],
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: all.length,
        itemListElement: all.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${valHref(locale, e)}`, name: e.name[locale] })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: w.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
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
    <SiteShell locale={locale} alternates={valentineAlternates} look="val">
      <PageTracker page="valentine" locale={locale} />
      <main className={v.page}>
        <Garland />
        <div className={v.moon} aria-hidden="true" />
        <Drift />
        <div className={v.inner}>
          <nav aria-label={w.breadcrumb} className={`${g.crumbs} ${v.crumbs}`}>
            <Link href={home}>GameLake</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{w.nav}</span>
          </nav>
          <section className={v.hero} aria-labelledby="vl-title">
            <div className={v.heroText}>
              <p className={v.chip}>{countLine(locale, all.map((e) => e.game), false)}</p>
              <h1 id="vl-title" className={v.title}>
                <span>{w.h1[0]}</span> <span>{w.h1[1]}</span>
              </h1>
              <p className={v.lead}>
                <Rich text={w.intro} />
              </p>
              <div className={v.btns}>
                {first && (
                  <Link href={valHref(locale, first)} className={v.go}>
                    <span aria-hidden="true">💌</span> {w.cta}
                  </Link>
                )}
                {show && (
                  <Link href={valHref(locale, show)} className={v.ghost}>
                    <span aria-hidden="true">📺</span> {w.cta2}
                  </Link>
                )}
              </div>
              <BundleBrand id="valentine" place="page" locale={locale} className={v.sponsor} />
              <OccasionClock
                targets={[{ m: vm, d: vd, name: clockWords[locale].val, greet: CHOCOLATES[13][1][locale].split(/[!！]/)[0] + "!", days: 1 }]}
                units={clockWords[locale].units}
                hearts
                cls={{ box: v.clk, head: v.clkHead, label: v.plate, units: v.clkUnits, unit: v.clkUnit, greet: v.clkGreet }}
              />
            </div>
            <Bouquet locale={locale} list={balloons} short={w.short} />
          </section>

          <section className={v.box} aria-labelledby="vl-box">
            <span className={v.ribbon}>{w.ribbon}</span>
            <h2 id="vl-box">
              <span aria-hidden="true">🍫</span> {w.boxH2}
            </h2>
            <BundleBrand id="valentine" place="box" locale={locale} className={v.boxSponsor} />
            <Chocolates
              day={[vm, vd]}
              labels={labels}
              items={CHOCOLATES.map(([k, t]) => [k, t[locale]])}
              kinds={w.kinds}
              today={w.today}
              pick={w.pick}
              textOn={w.boxOn}
              textOff={w.boxOff}
            />
          </section>

          <section className={v.sec} aria-labelledby="vl-new">
            <h2 id="vl-new">
              <span aria-hidden="true">💘</span> {w.newH2}
            </h2>
            <p className={v.sub}>{w.newText}</p>
            <div className={v.cards}>
              {fresh.map((e) => {
                const id = e.variant?.id ?? e.game.id;
                const cv = cover(e);
                return (
                  <Link key={id} href={valHref(locale, e)} className={v.card}>
                    <span className={v.flap} aria-hidden="true" />
                    <span className={v.seal} aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24">
                        <path d={H} fill="#ffd1de" />
                      </svg>
                    </span>
                    <span className={v.new}>{w.newTag}</span>
                    {cv ? (
                      // eslint-disable-next-line @next/next/no-img-element -- static export
                      <img src={cv} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading="lazy" decoding="async" />
                    ) : (
                      <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
                    )}
                    <h3>{e.name[locale]}</h3>
                    <p>{(e.variant ? e.variant.blurb : e.game.blurb)[locale]}</p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className={v.sec} aria-labelledby="vl-more">
            <h2 id="vl-more">
              <span aria-hidden="true">💞</span> {w.moreH2}
            </h2>
            <p className={v.sub}>{w.moreText}</p>
            <div className={`${v.cards} ${v.cards6}`}>
              {more.map((e) => {
                const id = e.variant?.id ?? e.game.id;
                const cv = cover(e);
                return (
                  <Link key={id} href={valHref(locale, e)} className={v.card}>
                    {cv ? (
                      // eslint-disable-next-line @next/next/no-img-element -- static export
                      <img src={cv} alt={coverAlt(locale, e.name[locale])} width={720} height={720} loading="lazy" decoding="async" />
                    ) : (
                      <GameArt art={e.game.art} alt={coverAlt(locale, e.name[locale])} />
                    )}
                    <h3>{e.name[locale]}</h3>
                    <p>{(e.variant ? e.variant.blurb : e.game.blurb)[locale]}</p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className={`${v.sec} ${v.faq}`} aria-labelledby="vl-faq">
            <h2 id="vl-faq">{w.faqH2}</h2>
            {w.faq.map(([q, a]) => (
              <div key={q} className={v.qa}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        </div>
      </main>
    </SiteShell>
  );
}
