"use client";

import { useState } from "react";
import { REWARDS, unlockedBetween, type Reward } from "@/lib/rewards";
import { rewardName, rewardsStrings } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { localePath, type Locale } from "@/lib/i18n";
import { RewardSwatch } from "@/components/Flair";
import { equip, equippedOf, levelFromXp, loadProfile } from "./profile";
import r from "@/components/rewards.module.css";

/** Rewards a finished game just unlocked: by the level it reached, or by the badges it earned. Wearables first. */
export function newRewards(xpNow: number, xpGained: number, badges: string[]): Reward[] {
  const before = levelFromXp(Math.max(0, xpNow - xpGained)).level;
  const now = levelFromXp(xpNow).level;
  const got = [...unlockedBetween(before, now), ...REWARDS.filter((x) => "ach" in x.unlock && badges.includes(x.unlock.ach))];
  return got.sort((a, b) => Number(a.kind === "title") - Number(b.kind === "title"));
}

/** The end card's unlock: the new reward big, with "Use it now" (and a link to all rewards when there are more). */
export function RewardUnlock({ locale, items, name }: { locale: Locale; items: Reward[]; name?: string }) {
  const t = rewardsStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const [used, setUsed] = useState(false);
  const first = items[0];
  if (!first) return null;
  const wearing = used || equippedOf(loadProfile())[first.kind] === first.id;
  return (
    <div className={r.unlock}>
      <span className={r.unlockArt}>
        <RewardSwatch r={first} name={name ?? "?"} />
      </span>
      <span className={r.unlockText}>
        <small>{t.newUnlock}</small>
        <b>{rewardName(t, first.kind, first.id, badges)}</b>
        <span>{t.tabs[first.kind]}</span>
      </span>
      <span className={r.unlockActs}>
        <button type="button" className={r.unlockUse} disabled={wearing} onClick={() => (equip(first.kind, first.id), setUsed(true))}>
          {wearing ? `✓ ${t.equipped}` : t.useNow}
        </button>
        {items.length > 1 && (
          <a className={r.unlockMore} href={`${localePath(locale, "me/")}#rewards`}>
            +{items.length - 1} · {t.open}
          </a>
        )}
      </span>
    </div>
  );
}
