"use client";

import { coverAlt } from "@/lib/gameCovers";
import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { ACHIEVEMENTS, progressOf } from "@/games/shared/achievements";
import { REWARDS, ownedCount } from "@/lib/rewards";
import { rewardsStrings } from "@/lib/rewardsStrings";
import { levelFromXp } from "@/games/shared/level";
import type { Profile } from "@/games/shared/profile";
import { ALL_DAILIES, DAILY_IDS, bitOf, countBits, currentStreak, legacyDone, todayKey } from "@/games/shared/dailies";
import type { DailyItem } from "@/lib/dailyItems";
import { Ring } from "./Ring";
import s from "./retention.module.css";

/** Rewards that can be earned (not the starters). */
const REWARD_TOTAL = REWARDS.filter((r) => !("start" in r.unlock)).length;

type Snap = { done: number; streak: number; next: DailyItem | null; ach: number; level: number; owned: number };

/** Read straight from storage: the home page stays light (no account or game code). */
function snapshot(items: DailyItem[], allGames: string[], dailyCategories: number): Snap {
  let raw: Partial<Profile> = {};
  try {
    raw = JSON.parse(localStorage.getItem("gl-profile") ?? "{}") as Partial<Profile>;
  } catch {
    /* storage unavailable */
  }
  const p: Profile = {
    id: "",
    xp: 0, wins: 0, losses: 0, streak: 0, bestStreak: 0, hats: ["none"], hat: "none",
    dailyLast: null, dailyStreak: 0, dailyBestStreak: 0, bestScore: {},
    dailyDays: {}, perfectDays: 0, dailyCats: [], played: [], counts: {}, ach: {},
    ...raw,
  };
  const day = todayKey();
  let mask = p.dailyDays?.[day] ?? 0;
  for (const id of DAILY_IDS) if (!(mask & bitOf(id)) && legacyDone(id, day)) mask |= bitOf(id);
  const level = levelFromXp(p.xp).level;
  const ctx = { p, level, allGames, dailyCategories };
  return {
    done: countBits(mask & ALL_DAILIES),
    streak: currentStreak(p, day),
    next: items.find((it) => !(mask & bitOf(it.id))) ?? null,
    ach: ACHIEVEMENTS.filter((a) => progressOf(a, ctx).done).length,
    level,
    owned: ownedCount({ level, ach: p.ach, ev: p.ev }),
  };
}

export function TodayStrip({
  locale,
  items,
  allGames,
  dailyCategories,
  hubHref,
}: {
  locale: Locale;
  items: DailyItem[];
  allGames: string[];
  dailyCategories: number;
  hubHref: string;
}) {
  const t = retentionStrings[locale].strip;
  const [snap, setSnap] = useState<Snap | null>(null);

  useEffect(() => {
    const load = () => setSnap(snapshot(items, allGames, dailyCategories));
    load();
    window.addEventListener("pageshow", load);
    return () => window.removeEventListener("pageshow", load);
  }, [items, allGames, dailyCategories]);

  const of = DAILY_IDS.length;
  const nbsp = " ";
  return (
    <section className={s.strip} aria-label={t.today}>
      <Link href={hubHref} className={s.stripMain}>
        <Ring done={snap ? snap.done : null} of={of} size={56} label={t.dailies(snap?.done ?? 0, of)} />
        <span className={s.stripText}>
          <span className={s.stripKicker}>{t.today}</span>
          <b className={s.stripTitle}>{snap ? t.dailies(snap.done, of) : nbsp}</b>
          <span className={s.stripMeta}>
            <span className={snap?.streak ? s.flameOn : s.flameOff} aria-hidden="true">
              🔥
            </span>{" "}
            {snap ? t.streak(snap.streak) : nbsp}
          </span>
        </span>
      </Link>
      <div className={s.stripSide}>
        {snap && !snap.next ? (
          <Link href={hubHref} className={s.stripDone}>
            🎉 {t.allDone}
          </Link>
        ) : (
          <Link
            href={snap?.next ? `${snap.next.href}#daily` : hubHref}
            className={s.stripNext}
            aria-label={snap?.next ? `${t.next}: ${snap.next.name}` : t.today}
          >
            <span className={s.stripNextCover} aria-hidden="true">
              {snap?.next?.cover && (
                // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                <img src={snap.next.cover} alt={coverAlt(locale, snap.next.name)} width={40} height={40} decoding="async" />
              )}
            </span>
            <span className={s.stripNextText}>
              <small>{t.next}</small>
              <b>{snap?.next?.name ?? nbsp}</b>
            </span>
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className={s.stripPlay}>
              <path d="M5 3 L13 8 L5 13 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
        <p className={s.stripChips}>
          <span>🏅 {snap ? t.achievements(snap.ach, ACHIEVEMENTS.length) : nbsp}</span>
          <span>⭐ {snap ? t.level(snap.level) : nbsp}</span>
          <a className={s.stripRewards} href={`${localePath(locale, "me/")}#rewards`}>
            🎁 {snap ? `${rewardsStrings[locale].title} ${snap.owned}/${REWARD_TOTAL}` : nbsp} ›
          </a>
        </p>
      </div>
    </section>
  );
}
