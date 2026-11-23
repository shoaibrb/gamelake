"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { homeStrings } from "@/lib/homeStrings";
import { minutesOf, pickSpot, type Spot } from "@/lib/homeSpotlight";
import { useHomeConfig } from "@/lib/siteConfig";
import { useRecent } from "@/lib/recent";
import s from "./homeSpotlight.module.css";

/** What the card needs of a game, worked out on the server for this page's language. `duo`: it needs a second person. */
export type SpotGame = { name: string; href: string; cover: string | null; alt: string; kind: string; duo?: boolean };

/** "Continue" row for people who have played here before (gl-recent, this device only). */
const BACK: Record<Locale, string> = {
  en: "Continue",
  es: "Seguir jugando",
  pt: "Continuar jogando",
  tr: "Kaldığın yerden",
  fr: "Reprendre",
  de: "Weiterspielen",
  pl: "Graj dalej",
  it: "Continua a giocare",
  nl: "Verder spelen",
  sv: "Fortsätt spela",
  ja: "続きから遊ぶ",
  ko: "이어서 하기",
};

/** How long the card waits for /api/config before it shows the build-time pick anyway (a hung request never leaves a skeleton). */
const WAIT_MS = 3500;

/**
 * The home page's spotlight (option A of the approved canvas): one big game with Play now and four quick games under it.
 * Until /api/config answers the card is a skeleton of the same size (23 Nov 2026, Shoaib: the big game showed the build-time
 * pick first and then jumped to the one picked in the admin). Then Admin › Home spotlight and the automatic pick of the last
 * 7 days decide (src/lib/homeSpotlight.ts). The admin may pin any game; one that needs a friend opens its invite step.
 */
export function HomeSpotlight({ locale, first, info, total, popular }: { locale: Locale; first: Spot; info: Record<string, SpotGame>; total: number; popular: readonly string[] }) {
  const t = homeStrings[locale].spot;
  const conf = useHomeConfig();
  const [late, setLate] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setLate(true), WAIT_MS);
    return () => clearTimeout(id);
  }, []);
  const spot = useMemo(() => {
    if (!conf) return late ? first : null;
    const day = new Date().toISOString().slice(0, 10);
    const x = pickSpot(conf.set, conf.auto, locale, day, popular, (id) => !!info[id] && !info[id].duo, (id) => id in info);
    return info[x.hero] ? x : first;
  }, [conf, late, first, info, locale, popular]);
  const hero = spot ? info[spot.hero] : null;
  const sub = (id: string) => {
    const m = minutesOf(conf?.auto ?? null, id);
    return m ? `${info[id].kind} · ${t.mins(m)}` : info[id].kind;
  };
  // a game that needs a friend opens its invite step (src/lib/playLink.ts) instead of a solo round
  const [countHead, countTail] = t.count(total).split(" · ");
  const hrefOf = (id: string) => (info[id].duo ? `${info[id].href}?play=invite` : info[id].href);
  // returning visitors get their own games first (23 Nov 2026: returning players are the ones who stay)
  const recent = useRecent().filter((id) => id in info).slice(0, 4);

  return (
    <section className={s.spot} aria-labelledby="spot-title" aria-busy={!spot || undefined}>
      <div className={s.head}>
        <span className={s.count}>
          {countHead}
          {/* "free in your browser" means nothing inside the Android app */}
          {countTail && <span data-app-hide> · {countTail}</span>}
        </span>
        <h2 id="spot-title" className={s.title}>
          {t.title}
        </h2>
      </div>
      {recent.length > 0 && (
        <nav className={s.back} aria-label={BACK[locale]}>
          <span className={s.backLabel}>{BACK[locale]}</span>
          <ul>
            {recent.map((id) => (
              <li key={id}>
                <Link href={info[id].href} className={s.backItem} data-game={id}>
                  {info[id].cover && (
                    // eslint-disable-next-line @next/next/no-img-element -- static export
                    <img src={info[id].cover!} alt="" width={40} height={40} decoding="async" />
                  )}
                  <b>{info[id].name}</b>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {!spot || !hero ? (
        <div className={s.grid} aria-hidden="true">
          <div className={s.hero}>
            <div className={`${s.heroPic} gl-shimmer`} />
            <div className={s.heroText}>
              <div className={s.heroName}>
                <span className={`${s.skLine} gl-shimmer`} style={{ width: "46%" }} />
              </div>
              <span className={`${s.skPlay} gl-shimmer`} />
            </div>
          </div>
          <div className={s.side}>
            <span className={`${s.skLine} gl-shimmer`} style={{ width: "40%" }} />
            <ul className={s.quick}>
              {[0, 1, 2, 3].map((i) => (
                <li key={i}>
                  <span className={`${s.skItem} gl-shimmer`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className={s.grid}>
          <div className={s.hero}>
            <Link href={hrefOf(spot.hero)} className={s.heroPic} tabIndex={-1} aria-hidden="true" data-game={spot.hero}>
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
              <Link href={hrefOf(spot.hero)} className={s.play} data-game={spot.hero}>
                {hero.duo ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="9" cy="8" r="3.2" />
                    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                    <circle cx="17" cy="9" r="2.6" />
                    <path d="M16 14.2c2.8 0 5 2.3 5 5.3" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4.5v15l13-7.5z" />
                  </svg>
                )}
                {hero.duo ? t.friend : t.play}
                <span className="sr-only">: {hero.name}</span>
              </Link>
            </div>
          </div>
          <div className={s.side}>
            <h3 className={s.more}>{t.more}</h3>
            <ul className={s.quick}>
              {spot.quick.map((id) => (
                <li key={id}>
                  <Link href={hrefOf(id)} className={s.item} data-game={id}>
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
                      {info[id].duo ? t.friend : t.play}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
