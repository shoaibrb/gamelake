import { IntentLink as Link } from "@/components/IntentLink";
import type { Game } from "@/lib/games";
import { games } from "@/lib/games";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hasPopular } from "@/lib/popular";
import type { Locale } from "@/lib/i18n";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import x from "./couplesHero.module.css";

/**
 * The couples page banner (16 Nov 2026, Shoaib picked mockup A "Starlit date night"): full width like the category and
 * occasion pages, no box. A night sky with twinkling stars and a shooting star, a pink and a blue paper lantern tied by a
 * glowing string, this week's most played couples game between them (like the category pages), and a row of games as
 * polaroids clipped to fairy lights. Everything moving stops under prefers-reduced-motion.
 */
const POLAROIDS = ["thisorthat", "drawtogether", "minigolf", "lovetester", "heartstring", "connect4", "truthordare"];
const BULBS = ["#ffd36b", "#ff8fb8", "#8fd6ff"];

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Lantern({ col }: { col: string }) {
  return (
    <svg viewBox="0 0 86 110" aria-hidden="true">
      <path d="M30 6h26v8H30z" fill="#3b2a55" />
      <path d="M43 14c22 0 34 18 34 42s-12 46-34 46S9 80 9 56s12-42 34-42z" fill={col} />
      <path d="M43 22c14 6 20 22 20 36s-6 30-20 38" stroke="rgba(255,255,255,.35)" strokeWidth="3" fill="none" />
      <path d="M33 52c0-6 5-9 10-4 5-5 10-2 10 4 0 6-10 12-10 12s-10-6-10-12z" fill="#fff" opacity=".9" />
      <ellipse cx="43" cy="102" rx="10" ry="4" fill="#3b2a55" />
    </svg>
  );
}

function Cover({ game, locale, className }: { game: Game; locale: Locale; className?: string }) {
  const cv = coverUrl(game.art);
  return cv ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img className={className} src={cv} alt={coverAlt(locale, game.name[locale])} width={720} height={720} decoding="async" />
  ) : (
    <span className={className}>
      <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
    </span>
  );
}

export function CouplesHero({
  locale,
  crumbs,
  kicker,
  title,
  intro,
  buttons,
  ranked,
  mostPlayed,
  play,
}: {
  locale: Locale;
  crumbs: React.ReactNode;
  kicker?: string;
  title: string;
  intro: React.ReactNode;
  buttons: React.ReactNode;
  ranked: Game[];
  mostPlayed: string;
  play: (name: string) => string;
}) {
  const r = rng(9);
  const first = ranked[0];
  const next = ranked.slice(1, 5);
  const pols = POLAROIDS.map((id) => games.find((g) => g.id === id)).filter((g): g is Game => !!g);
  return (
    <section className={x.hero} aria-labelledby="cp-title">
      <div className={x.sky} aria-hidden="true">
        {Array.from({ length: 80 }, (_, i) => {
          const s = [2, 2, 3, 4][Math.floor(r() * 4)];
          return <i key={i} style={{ left: `${r() * 100}%`, top: `${r() * 92}%`, width: s, height: s, animationDelay: `${-r() * 3}s`, animationDuration: `${1.6 + r() * 2}s` }} />;
        })}
        <b className={x.shoot} />
      </div>
      <div className={x.inner}>
        <div className={x.crumbs}>{crumbs}</div>
        <div className={x.grid}>
          <div className={x.text}>
            {kicker ? <p className={x.kicker}>{kicker}</p> : null}
            <h1 id="cp-title" className={x.title}>
              {title}
            </h1>
            <p className={x.lead}>{intro}</p>
            <div className={x.btns}>{buttons}</div>
          </div>
          <div className={x.stage}>
            <svg className={x.tie} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M12 26 Q 50 70 88 18" />
            </svg>
            <span className={`${x.lan} ${x.lanL}`} aria-hidden="true">
              <Lantern col="#ff6fa3" />
            </span>
            <span className={`${x.lan} ${x.lanR}`} aria-hidden="true">
              <Lantern col="#5fb8ff" />
            </span>
            {first && (
              <div className={x.card}>
                {hasPopular && <p className={x.cardHead}>★ {mostPlayed}</p>}
                <div className={x.top}>
                  <Link href={gameHref(locale, first)} className={x.topCover}>
                    <Cover game={first} locale={locale} />
                  </Link>
                  <div className={x.topText}>
                    <b>{first.name[locale]}</b>
                    <Link href={gameHref(locale, first)} className={x.play}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M7 4.5v15l12.5-7.5z" />
                      </svg>
                      {play(first.name[locale])}
                    </Link>
                  </div>
                </div>
                {next.length > 0 && (
                  <ol className={x.next} start={2}>
                    {next.map((gm) => (
                      <li key={gm.id}>
                        <Link href={gameHref(locale, gm)} title={gm.name[locale]}>
                          <Cover game={gm} locale={locale} />
                        </Link>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={x.line}>
        <div className={x.lights} aria-hidden="true">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
            <path d="M0 12 Q 166 44 333 12 T 666 12 T 1000 12" />
          </svg>
          {Array.from({ length: 28 }, (_, i) => {
            const t = (i + 0.5) / 28;
            return <i key={i} style={{ left: `${t * 100}%`, top: `${8 + 16 * Math.abs(Math.sin(t * Math.PI * 3))}px`, color: BULBS[i % 3], animationDelay: `${-i * 0.3}s` }} />;
          })}
        </div>
        <ul className={x.pols}>
          {pols.map((gm, i) => (
            <li key={gm.id} style={{ ["--r" as string]: `${[-4, 3, -2, 4, -3, 2, -4][i % 7]}deg`, animationDelay: `${-i * 0.7}s` }}>
              <Link href={gameHref(locale, gm)}>
                <Cover game={gm} locale={locale} />
                <span>{gm.name[locale]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
