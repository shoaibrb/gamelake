"use client";

import type { Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { trophyStrings } from "@/lib/trophyStrings";
import { ACHIEVEMENTS } from "@/games/shared/achievements";
import { Medal, emblemFor, MEDAL_TIER } from "./Medal";
import { localePath } from "@/lib/i18n";
import s from "./retention.module.css";

/** The toast itself (strings, Hops): loaded only when an achievement unlocks. */
export default function AchievementToastView({ locale, current, onClose }: { locale: Locale; current: string; onClose: () => void }) {
  const t = retentionStrings[locale].ach;
  const a = ACHIEVEMENTS.find((x) => x.id === current);
  const name = t.items[current]?.[0] ?? current;

  return (
    <>
      {a && (
        <div key={current} className={s.toast}>
          <div className={s.toastHop} aria-hidden="true">
            <Medal tier={MEDAL_TIER[current] ?? "c"} emblem={emblemFor(current)} size={60} />
          </div>
          <div className={s.toastText}>
            <span className={s.toastKicker}>{t.toast}</span>
            <b className={s.toastName}>
              {name}
            </b>
            <span className={s.toastHopLine}>{trophyStrings[locale].line}</span>
            <a className={s.toastWear} href={`${localePath(locale, "me/")}#rewards`} onClick={onClose}>
              {trophyStrings[locale].wear}
            </a>
          </div>
          <button
            type="button"
            className={s.toastClose}
            aria-label={t.close}
            onClick={onClose}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
