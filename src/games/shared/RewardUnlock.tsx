"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { REWARDS, tierOf, unlockedBetween, type Reward } from "@/lib/rewards";
import { rewardName, rewardsStrings } from "@/lib/rewardsStrings";
import { eventStrings } from "@/lib/eventStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { localePath, type Locale } from "@/lib/i18n";
import { RewardSwatch } from "@/components/Flair";
import { equip, equippedOf, levelFromXp, loadProfile, markEventSeen, recentEventUnlocks } from "./profile";
import { unlockSound } from "./unlockSfx";
import r from "@/components/rewards.module.css";

/** The full legendary moment plays at most once a day for a player; later legendary unlocks that day get a shorter one. */
const LEGEND_KEY = "gl-legend-day";
function legendToday(): boolean {
  try {
    const day = new Date().toDateString();
    if (localStorage.getItem(LEGEND_KEY) === day) return false;
    localStorage.setItem(LEGEND_KEY, day);
    return true;
  } catch {
    return false;
  }
}

/** Bits of the moments: sparks round a ring, embers, confetti. Positions are fixed (no random numbers in render). */
const SPARKS = Array.from({ length: 12 }, (_, i) => i * 30);
const BITS = Array.from({ length: 18 }, (_, i) => ({ x: (i * 37) % 100, d: ((i * 53) % 30) / 10, k: i % 3 }));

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
  const firstTier = first ? tierOf(first) : "c";
  // decided once when the card mounts: the full legendary moment, or the shorter one
  const [legend] = useState(() => big && !first?.limited && firstTier === "l" && typeof window !== "undefined" && legendToday());
  const played = useRef(false);
  useEffect(() => {
    if (!first || played.current) return;
    played.current = true;
    unlockSound(legend ? "legend" : firstTier);
  }, [first, legend, firstTier]);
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
          <div
            className={`${r.bigUnlock} ${r[`big_${es ? "x" : legend ? "lg" : tier}`]}`}
            role="dialog"
            aria-modal="true"
            aria-label={t.newUnlock}
          >
            <div className={r.bigRays} aria-hidden="true" />
            {(legend || tier === "l") && <div className={`${r.bigRays} ${r.bigRays2}`} aria-hidden="true" />}
            {legend && (
              <div className={r.lgFx} aria-hidden="true">
                <span className={r.lgBeam} />
                <span className={r.lgFlash} />
                {BITS.map((b, i) => (
                  <span key={`e${i}`} className={r.lgEmber} style={{ left: `${b.x}%`, animationDelay: `${1.4 + b.d}s` }} />
                ))}
                {BITS.map((b, i) => (
                  <span key={`c${i}`} className={r.lgBit} data-k={b.k} style={{ left: `${(b.x * 7) % 100}%`, animationDelay: `${1.3 + b.d * 0.7}s` }} />
                ))}
              </div>
            )}
            <div className={r.bigBody}>
              <p className={r.bigKicker}>
                {es ? `${es.limited} · ${es.name}` : legend || tier === "l" ? `${t.tiers[tier]} · ${t.tabs[first.kind]}` : `${t.newUnlock} · ${t.tiers[tier]}`}
              </p>
              <h2 className={r.bigName}>{rewardName(t, first.kind, first.id, badges)}</h2>
              <p className={r.bigWhy}>
                {t.tabs[first.kind]} · {why}
              </p>
              <div className={r.bigArt}>
                {!es && (
                  <span className={r.moRing} aria-hidden="true">
                    {SPARKS.map((a) => (
                      <i key={a} style={{ "--a": `${a}deg` } as CSSProperties} />
                    ))}
                  </span>
                )}
                <span className={r.bigItem}>
                  <RewardSwatch r={first} name={name || "★"} avatar={equippedOf(loadProfile()).avatar} size={2} />
                </span>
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
    <div className={r.unlock} data-skin-unlock data-tier={tier}>
      <span className={r.unlockArt}>
        {tier === "r" && !big && (
          <span className={r.moRing} aria-hidden="true">
            {SPARKS.map((a) => (
              <i key={a} style={{ "--a": `${a}deg` } as CSSProperties} />
            ))}
          </span>
        )}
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
