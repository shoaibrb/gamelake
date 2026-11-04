"use client";

import type { Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { ACHIEVEMENTS } from "@/games/shared/achievements";
import { Mascot } from "@/games/shared/Mascot";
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
            <Mascot mood="win" size={60} />
          </div>
          <div className={s.toastText}>
            <span className={s.toastKicker}>{t.toast}</span>
            <b className={s.toastName}>
              <span aria-hidden="true">{a.icon}</span> {name}
            </b>
            <span className={s.toastHopLine}>{t.hop(name)}</span>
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
