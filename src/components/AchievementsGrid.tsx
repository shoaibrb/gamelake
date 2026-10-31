"use client";

import { hreflang, type Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { ACHIEVEMENTS, progressOf } from "@/games/shared/achievements";
import { achCtx, type Profile } from "@/games/shared/profile";
import s from "./retention.module.css";

/** Badge wall on My games: unlocked ones in colour with the day, locked ones with progress. */
export function AchievementsGrid({ locale, profile }: { locale: Locale; profile: Profile | null }) {
  const t = retentionStrings[locale].ach;
  const ctx = profile ? achCtx(profile) : null;
  const rows = ACHIEVEMENTS.map((a) => ({ a, pr: ctx ? progressOf(a, ctx) : null }));
  const got = rows.filter((r) => r.pr?.done).length;
  const fmt = (day: string) => {
    const [y, m, d] = day.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], { month: "short", day: "numeric" }).format(new Date(y, m - 1, d));
  };

  return (
    <section className={s.achSection} aria-labelledby="ach-title">
      <div className={s.achHead}>
        <h2 id="ach-title" className={s.sectionTitle}>
          🏅 {t.title}
        </h2>
        <span className={s.achCount}>{ctx ? t.count(got, ACHIEVEMENTS.length) : " "}</span>
      </div>
      <ul className={s.achGrid}>
        {rows.map(({ a, pr }) => {
          const [name, desc] = t.items[a.id] ?? [a.id, ""];
          const done = !!pr?.done;
          const day = profile?.ach?.[a.id];
          return (
            <li key={a.id} className={`${s.ach} ${done ? s.achOn : s.achOff}`}>
              <span className={s.achIcon} aria-hidden="true">
                {a.icon}
                {!done && <span className={s.achLock}>🔒</span>}
              </span>
              <span className={s.achText}>
                <b className={s.achName}>{name}</b>
                <span className={s.achDesc}>{desc}</span>
                {/* always present, so nothing moves when the profile loads */}
                {!pr ? (
                  <span className={s.achMeta}>{" "}</span>
                ) : (
                  <span className={s.achMeta}>
                    {done ? (
                      <>
                        <span className="sr-only">{t.unlocked}. </span>✓ {day ? fmt(day) : t.unlocked}
                      </>
                    ) : (
                      <>
                        <span className="sr-only">{t.locked}. </span>
                        <span className={s.achBar} aria-hidden="true">
                          <span style={{ width: `${Math.round((pr.n / pr.of) * 100)}%` }} />
                        </span>
                        {pr.n}/{pr.of}
                      </>
                    )}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
