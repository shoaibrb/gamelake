"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { REWARDS, tierOf, unlockedBetween, type Reward } from "@/lib/rewards";
import { rewardName, rewardsStrings } from "@/lib/rewardsStrings";
import { eventStrings } from "@/lib/eventStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { localePath, type Locale } from "@/lib/i18n";
import { RewardSwatch } from "@/components/Flair";
import { equip, equippedOf, levelFromXp, loadProfile, markEventSeen, recentEventUnlocks } from "./profile";
import r from "@/components/rewards.module.css";

/** Rewards a finished game just unlocked: by the level it reached, or by the badges it earned. Wearables first. */
export function newRewards(xpNow: number, xpGained: number, badges: string[]): Reward[] {
  const before = levelFromXp(Math.max(0, xpNow - xpGained)).level;
  const now = levelFromXp(xpNow).level;
  const got = [...recentEventUnlocks(), ...unlockedBetween(before, now), ...REWARDS.filter((x) => "ach" in x.unlock && badges.includes(x.unlock.ach))];
  // limited (event) prizes first, then wearables, titles last
  return got.sort((a, b) => Number(!a.limited) - Number(!b.limited) || Number(a.kind === "title") - Number(b.kind === "title"));
}

/** The end card's unlock: the new reward big, with "Use it now" (and a link to all rewards when there are more). */
export function RewardUnlock({ locale, items, name }: { locale: Locale; items: Reward[]; name?: string }) {
  const t = rewardsStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const [used, setUsed] = useState(false);
  const first = items[0];
  // epic and legendary unlocks get the whole screen first (once), then the small card stays on the end card
  const big = !!first && (tierOf(first) === "e" || tierOf(first) === "l" || !!first.limited);
  const [show, setShow] = useState(big);
  // event prizes get their big moment once (here or on Me)
  useEffect(() => {
    const ev = items.filter((x) => x.limited);
    if (ev.length) markEventSeen(ev);
  }, [items]);
  useEffect(() => {
    if (!show) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [show]);
  if (!first) return null;
  const wearing = used || equippedOf(loadProfile())[first.kind] === first.id;
  const use = () => (equip(first.kind, first.id), setUsed(true));
  const tier = tierOf(first);
  const es = first.limited ? eventStrings[first.limited]?.[locale] : undefined;
  const why =
    "level" in first.unlock
      ? t.unlockedAt(first.unlock.level)
      : "ach" in first.unlock
        ? t.earn(badges[first.unlock.ach]?.[0] ?? "")
        : "event" in first.unlock && es
          ? `${es.name} · ${es.days(first.unlock.days)}`
          : "";
  const overlay =
    show && typeof document !== "undefined"
      ? createPortal(
          <div className={`${r.bigUnlock} ${r[`big_${es ? "x" : tier}`]}`} role="dialog" aria-modal="true" aria-label={t.newUnlock}>
            <div className={r.bigRays} aria-hidden="true" />
            <div className={r.bigBody}>
              <p className={r.bigKicker}>{es ? `${es.limited} · ${es.name}` : `${t.newUnlock} · ${t.tiers[tier]}`}</p>
              <h2 className={r.bigName}>{rewardName(t, first.kind, first.id, badges)}</h2>
              <p className={r.bigWhy}>
                {t.tabs[first.kind]} · {why}
              </p>
              <div className={r.bigArt}>
                <RewardSwatch r={first} name={name || "★"} avatar={equippedOf(loadProfile()).avatar} size={2} />
                <span className={r.bigStar} style={{ top: "-6%", left: "-4%" }}>✦</span>
                <span className={r.bigStar} style={{ top: "22%", right: "-12%", animationDelay: ".5s" }}>✦</span>
                <span className={r.bigStar} style={{ bottom: "-4%", left: "8%", animationDelay: "1s" }}>✦</span>
              </div>
            </div>
            <div className={r.bigActs}>
              <button type="button" className={r.bigUse} onClick={() => (use(), setShow(false))} autoFocus>
                {t.useNow}
              </button>
              <button type="button" className={r.bigLater} onClick={() => setShow(false)}>
                {t.later}
              </button>
            </div>
          </div>,
          document.body,
        )
      : null;
  return (
    <>
    {overlay}
    <div className={r.unlock} data-skin-unlock>
      <span className={r.unlockArt}>
        <RewardSwatch r={first} name={name || "★"} avatar={equippedOf(loadProfile()).avatar} />
      </span>
      <span className={r.unlockText}>
        <small>{t.newUnlock}</small>
        <b>{rewardName(t, first.kind, first.id, badges)}</b>
        <span>{t.tabs[first.kind]}</span>
      </span>
      <span className={r.unlockActs}>
        <button type="button" className={r.unlockUse} disabled={wearing} onClick={use}>
          {wearing ? `✓ ${t.equipped}` : t.useNow}
        </button>
        {items.length > 1 && (
          <a className={r.unlockMore} href={`${localePath(locale, "me/")}#rewards`}>
            +{items.length - 1} · {t.open}
          </a>
        )}
      </span>
    </div>
    </>
  );
}
