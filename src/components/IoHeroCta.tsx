"use client";

import { IntentLink } from "@/components/IntentLink";
import { activeFeature, FEATURE_WORDS, type FeaturedSetting } from "@/lib/featured";
import type { Locale } from "@/lib/i18n";
import { useFeaturedConfig } from "@/lib/siteConfig";
import io from "./io.module.css";

/**
 * The io page's two hero buttons on the io category's featured game (src/lib/featured.ts): the most played io game, or the one
 * picked in Admin › Home spotlight › Category pages, with its label above the buttons.
 */
export function IoHeroCta({
  locale,
  items,
  built,
  play,
  friends,
}: {
  locale: Locale;
  /** the io games, most played first */
  items: { id: string; href: string; name: string }[];
  built: FeaturedSetting;
  /** "Play {name}" */
  play: string;
  friends: string;
}) {
  const live = useFeaturedConfig();
  const day = new Date().toISOString().slice(0, 10);
  const p = activeFeature(live ?? built, "io", day);
  const pick = p && items.some((it) => it.id === p.game) ? p : null;
  const first = pick ? items.find((it) => it.id === pick.game)! : items[0];
  if (!first) return null;
  return (
    <div className={io.ctaWrap}>
      {pick && <p className={io.label}>{FEATURE_WORDS[locale][pick.tag]}</p>}
      <div className={io.ctas}>
        <IntentLink href={first.href} className={io.cta} data-game={first.id}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4.5v15l12.5-7.5z" />
          </svg>
          {play.replace("{name}", first.name)}
        </IntentLink>
        <IntentLink href={`${first.href}?play=invite`} className={io.ghost} data-game={first.id}>
          {friends}
        </IntentLink>
      </div>
    </div>
  );
}
