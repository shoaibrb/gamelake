"use client";

import { useMemo } from "react";

import { IntentLink } from "@/components/IntentLink";
import { coverUrl, type GameArt as Art } from "@/lib/gameCovers";
import { activeFeature, FEATURE_WORDS, type FeaturedSetting, type FeaturePick } from "@/lib/featured";
import type { Locale } from "@/lib/i18n";
import { useFeaturedConfig } from "@/lib/siteConfig";
import { GameArt } from "./GameArt";
import x from "./categoryHero.module.css";

/** One game of the category, most played first (the category page passes only what the card draws). */
export type FeatureItem = { id: string; href: string; name: string; alt: string; art: Art };

function Cover({ it, className }: { it: FeatureItem; className: string }) {
  const cv = coverUrl(it.art);
  return cv ? (
    // eslint-disable-next-line @next/next/no-img-element -- static export
    <img className={className} src={cv} alt={it.alt} width={720} height={720} decoding="async" />
  ) : (
    <span className={className}>
      <GameArt art={it.art} alt={it.alt} />
    </span>
  );
}

const today = () => new Date().toISOString().slice(0, 10);

/**
 * The featured card of a category page (src/lib/featured.ts): this week's most played game, or the game picked in Admin ›
 * Home spotlight › Home rows (a kind's row) with its label ("New on GameLake" …). `built` is the pick baked in at build time, so the
 * HTML is right without a request; once /api/config answers, a pick made (or ended) since the build takes its place.
 */
export function CategoryFeature({
  locale,
  category,
  items,
  ranked,
  built,
  mostPlayed,
  play,
}: {
  locale: Locale;
  category: string;
  items: FeatureItem[];
  /** there is a real most-played ranking (src/lib/popular.ts) */
  ranked: boolean;
  built: FeaturedSetting;
  mostPlayed: string;
  /** "Play {name}", already filled for every item */
  play: Record<string, string>;
}) {
  const live = useFeaturedConfig();
  const pick: FeaturePick | null = useMemo(() => {
    const p = live ? activeFeature(live, category, today()) : activeFeature(built, category, today());
    return p && items.some((it) => it.id === p.game) ? p : null;
  }, [live, built, category, items]);

  const first = pick ? items.find((it) => it.id === pick.game)! : items[0];
  if (!first) return null;
  const rest = items.filter((it) => it.id !== first.id);
  const next = ranked ? rest.slice(0, 4) : [];
  const words = FEATURE_WORDS[locale];

  return (
    <div className={x.card}>
      {pick ? (
        <p className={x.cardHead} data-pick="">
          {words[pick.tag]}
        </p>
      ) : (
        ranked && <p className={x.cardHead}>{mostPlayed}</p>
      )}
      <IntentLink href={first.href} className={x.feature} data-game={first.id}>
        <Cover it={first} className={x.featureImg} />
        {pick ? <span className={x.tag}>{words.badge[pick.tag]}</span> : ranked && <span className={x.rank}>1</span>}
      </IntentLink>
      <IntentLink href={first.href} className={x.cta} data-game={first.id}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7 4.5v15l12.5-7.5z" />
        </svg>
        {play[first.id]}
      </IntentLink>
      {next.length > 0 && (
        <>
          {pick && <p className={x.nextHead}>{mostPlayed}</p>}
          <ol className={x.next} start={pick ? 1 : 2}>
            {next.map((it, i) => (
              <li key={it.id}>
                <IntentLink href={it.href} className={x.nextRow} data-game={it.id}>
                  <span className={x.nextRank}>{i + (pick ? 1 : 2)}</span>
                  <Cover it={it} className={x.thumb} />
                  <span className={x.nextName}>{it.name}</span>
                </IntentLink>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
