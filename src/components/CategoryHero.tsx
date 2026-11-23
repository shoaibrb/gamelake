import { IntentLink } from "@/components/IntentLink";
import type { Category, Game } from "@/lib/games";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { hasPopular } from "@/lib/popular";
import type { Locale } from "@/lib/i18n";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import x from "./categoryHero.module.css";
import g from "./guides.module.css";

/**
 * The banner on every category page (16 Nov 2026, Shoaib: "be consistent", like the parkour page): the category's own
 * sky with one motif, the badge, title and intro, and this week's most played game in the category with its Play
 * button, plus the next four (src/lib/popular.ts). Without play data it shows the category's first game and no ranking.
 */
const THEME: Record<Category, { top: string; mid: string; accent: string }> = {
  board: { top: "#3a2a12", mid: "#6b4a1c", accent: "#ffc93c" },
  cards: { top: "#3a1530", mid: "#7a2a4f", accent: "#ff8fb1" },
  puzzle: { top: "#10304a", mid: "#1d5a72", accent: "#5fe3ff" },
  word: { top: "#24205a", mid: "#3f3a8f", accent: "#c8f53b" },
  arcade: { top: "#2a1050", mid: "#5a1f78", accent: "#ff5fa2" },
  io: { top: "#123a2c", mid: "#1d5a40", accent: "#7be0a8" },
  couples: { top: "#3a1530", mid: "#7a2a4f", accent: "#ffb8c9" },
};

/** One small motif per category, standing on a ground line at the bottom left: under the text on wide screens, under the card on phones, never behind it. */
function Motif({ category, accent }: { category: Category; accent: string }) {
  const ink = "#0d1420";
  const tile = "#1a2238";
  let art: React.ReactNode = null;
  if (category === "board") {
    art = (
      <g fill={ink}>
        <path d="M70 400 h60 l-7 -12 h-12 l-5 -42 a15 15 0 1 0 -12 0 l-5 42 h-12 z" />
        <path d="M160 400 h70 l-7 -14 h-9 v-50 h7 v-22 h-11 v10 h-8 v-10 h-11 v10 h-8 v-10 h-11 v22 h7 v50 h-9 z" />
        <path d="M262 400 h66 l-7 -14 h-7 c0 -26 16 -35 16 -61 c0 -24 -21 -38 -44 -31 l-16 9 l4 10 l12 -2 c-10 16 -14 26 -9 38 c-9 9 -10 23 -10 37 h-7 z" />
      </g>
    );
  } else if (category === "cards") {
    art = (
      <>
        {[-22, -8, 6, 20].map((r, i) => (
          <g key={r} transform={`translate(${170 + i * 26} 404) rotate(${r})`}>
            <rect x={-34} y={-100} width={68} height={96} rx={8} fill={i === 3 ? "#fff8e1" : tile} stroke={accent} strokeWidth="2.5" />
          </g>
        ))}
        <g transform="translate(248 404) rotate(20)">
          <path d="M0 -70 c-11 -14 -27 -5 -21 8 l21 21 l21 -21 c6 -13 -10 -22 -21 -8z" fill="#e2445c" />
        </g>
      </>
    );
  } else if (category === "puzzle") {
    art = (
      <>
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={60 + i * 58} y={350} width={50} height={50} rx={9} fill={i === 2 ? "none" : tile} stroke={i === 2 ? accent : "none"} strokeWidth="2.5" strokeDasharray={i === 2 ? "6 6" : undefined} />
        ))}
        <path d="M178 290 h18 a10 10 0 1 1 15 0 h17 v17 a10 10 0 1 0 0 15 v17 h-50 z" fill={accent} transform="rotate(-10 203 314)" />
      </>
    );
  } else if (category === "word") {
    art = (
      <>
        {["P", "L", "A", "Y"].map((ch, i) => (
          <g key={ch} transform={`translate(${60 + i * 66} ${342 + (i % 2) * 6}) rotate(${[-6, 4, -3, 7][i]})`}>
            <rect width={54} height={54} rx={9} fill="#fff8e1" />
            <text x={27} y={38} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="32" fill="#24205a">
              {ch}
            </text>
          </g>
        ))}
      </>
    );
  } else {
    art = (
      <>
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${60 + i * 50} 340 L${-60 + i * 80} 400`} stroke={accent} strokeWidth="1.5" opacity="0.35" />
        ))}
        {[358, 378].map((y) => (
          <path key={y} d={`M0 ${y} H520`} stroke={accent} strokeWidth="1.5" opacity="0.3" />
        ))}
        <g transform="translate(420 330)">
          <rect x={-46} y={40} width={92} height={28} rx={9} fill={tile} />
          <path d="M-5 40 L-11 4 h22 L5 40 z" fill="#3a4766" />
          <circle cx={0} cy={0} r={14} fill={accent} />
          <circle cx={28} cy={54} r={6} fill="#ffd36b" />
        </g>
      </>
    );
  }
  return (
    <svg className={x.sky} viewBox="0 0 1200 420" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <path d="M0 400 H1200 V420 H0 Z" fill={ink} />
      <path d="M0 400 H1200" stroke={accent} strokeWidth="3" opacity="0.6" />
      {art}
    </svg>
  );
}

function Cover({
  game,
  locale,
  className,
}: {
  game: Game;
  locale: Locale;
  className?: string;
}) {
  const cv = coverUrl(game.art);
  return cv ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img
      className={className}
      src={cv}
      alt={coverAlt(locale, game.name[locale])}
      width={720}
      height={720}
      decoding="async"
    />
  ) : (
    <span className={className}>
      <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
    </span>
  );
}

export function CategoryHero({
  locale,
  category,
  crumbs,
  kicker,
  title,
  intro,
  ranked,
  mostPlayed,
  play,
}: {
  locale: Locale;
  category: Category;
  crumbs: React.ReactNode;
  kicker: string;
  title: string;
  intro: string;
  /** the category's games, most played first */
  ranked: Game[];
  mostPlayed: string;
  play: (name: string) => string;
}) {
  const th = THEME[category];
  const first = ranked[0];
  const next = hasPopular ? ranked.slice(1, 5) : [];
  return (
    <section
      className={x.hero}
      aria-labelledby="cat-title"
      style={
        {
          "--cat-top": th.top,
          "--cat-mid": th.mid,
          "--cat-accent": th.accent,
        } as React.CSSProperties
      }
    >
      <Motif category={category} accent={th.accent} />
      <div className={x.inner}>
        <div className={`${g.crumbs} ${x.crumbs}`}>{crumbs}</div>
        <div className={x.grid}>
          <div className={x.text}>
            <p className={x.kicker}>{kicker}</p>
            <h1 id="cat-title" className={x.title}>
              {title}
            </h1>
            <p className={x.lead}>{intro}</p>
          </div>
          {first && (
            <div className={x.card}>
              {hasPopular && <p className={x.cardHead}>{mostPlayed}</p>}
              <IntentLink href={gameHref(locale, first)} className={x.feature} data-game={first.id}>
                <Cover game={first} locale={locale} className={x.featureImg} />
                {hasPopular && <span className={x.rank}>1</span>}
              </IntentLink>
              <IntentLink href={gameHref(locale, first)} className={x.cta} data-game={first.id}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7 4.5v15l12.5-7.5z" />
                </svg>
                {play(first.name[locale])}
              </IntentLink>
              {next.length > 0 && (
                <ol className={x.next} start={2}>
                  {next.map((gm, i) => (
                    <li key={gm.id}>
                      <IntentLink href={gameHref(locale, gm)} className={x.nextRow} data-game={gm.id}>
                        <span className={x.nextRank}>{i + 2}</span>
                        <Cover game={gm} locale={locale} className={x.thumb} />
                        <span className={x.nextName}>{gm.name[locale]}</span>
                      </IntentLink>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
