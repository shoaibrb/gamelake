"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useMemo } from "react";
import type { Locale } from "@/lib/i18n";
import { homeStrings } from "@/lib/homeStrings";
import { minutesOf, pickSpot, type Spot } from "@/lib/homeSpotlight";
import { useHomeConfig } from "@/lib/siteConfig";
import s from "./homeSpotlight.module.css";

/** What the card needs of a game, worked out on the server for this page's language. */
export type SpotGame = { name: string; href: string; cover: string | null; alt: string; kind: string };

/**
 * The home page's spotlight (option A of the approved canvas): one big game with Play now and four quick games under it.
 * The page is built with the build-time pick (`first`); once /api/config answers, Admin › Home spotlight and the
 * automatic pick of the last 7 days take over (src/lib/homeSpotlight.ts).
 */
export function HomeSpotlight({ locale, first, info, total, popular }: { locale: Locale; first: Spot; info: Record<string, SpotGame>; total: number; popular: readonly string[] }) {
  const t = homeStrings[locale].spot;
  const conf = useHomeConfig();
  const spot = useMemo(() => {
    if (!conf) return first;
    const day = new Date().toISOString().slice(0, 10);
    // `info` holds exactly the games one person can start alone, so it doubles as the solo check
    const x = pickSpot(conf.set, conf.auto, locale, day, popular, (id) => id in info);
    return info[x.hero] ? x : first;
  }, [conf, first, info, locale, popular]);
  const hero = info[spot.hero];
  if (!hero) return null;
  const sub = (id: string) => {
    const m = minutesOf(conf?.auto ?? null, id);
    return m ? `${info[id].kind} · ${t.mins(m)}` : info[id].kind;
  };

  return (
    <section className={s.spot} aria-labelledby="spot-title">
      <div className={s.head}>
        <span className={s.count}>{t.count(total)}</span>
        <h2 id="spot-title" className={s.title}>
          {t.title}
        </h2>
      </div>
      <div className={s.grid}>
        <div className={s.hero}>
          <Link href={hero.href} className={s.heroPic} tabIndex={-1} aria-hidden="true" data-game={spot.hero}>
            {hero.cover && (
              // eslint-disable-next-line @next/next/no-img-element -- static export
              <img src={hero.cover} alt="" width={720} height={720} decoding="async" fetchPriority="high" />
            )}
            {!spot.pinned && <span className={s.badge}>{t.mostPlayed}</span>}
          </Link>
          <div className={s.heroText}>
            <div className={s.heroName}>
              <b>{hero.name}</b>
              <span>{sub(spot.hero)}</span>
            </div>
            <Link href={hero.href} className={s.play} data-game={spot.hero}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
              {t.play}
              <span className="sr-only">: {hero.name}</span>
            </Link>
          </div>
        </div>
        <div className={s.side}>
          <h3 className={s.more}>{t.more}</h3>
          <ul className={s.quick}>
            {spot.quick.map((id) => (
              <li key={id}>
                <Link href={info[id].href} className={s.item} data-game={id}>
                  {info[id].cover && (
                    // eslint-disable-next-line @next/next/no-img-element -- static export
                    <img src={info[id].cover!} alt="" width={64} height={64} loading="lazy" decoding="async" />
                  )}
                  <span className={s.itemText}>
                    <b>{info[id].name}</b>
                    <small>
                      {minutesOf(conf?.auto ?? null, id) ? (
                        <>
                          <span className={s.kind}>{info[id].kind} · </span>
                          {t.mins(minutesOf(conf?.auto ?? null, id)!)}
                        </>
                      ) : (
                        info[id].kind
                      )}
                    </small>
                  </span>
                  <span className={s.pill} aria-hidden="true">
                    {t.play}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
