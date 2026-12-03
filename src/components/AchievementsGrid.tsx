"use client";

import { hreflang, type Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { trophyStrings } from "@/lib/trophyStrings";
import { ACHIEVEMENTS, progressOf } from "@/games/shared/achievements";
import { achCtx, type Profile } from "@/games/shared/profile";
import { Medal, emblemFor, MEDAL_TIER } from "./Medal";
import s from "./retention.module.css";

/** The trophy room (Leaderboard and Rewards): won ones as lit medals with the day and their title, the rest locked with progress. */
export function AchievementsGrid({ locale, profile, bare }: { locale: Locale; profile: Profile | null; /** under a heading of its own (Leaderboard, Rewards): no second "Trophies" title */ bare?: boolean }) {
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
      <div className={s.achHead} hidden={bare}>
        <h2 id="ach-title" className={s.sectionTitle}>
          {t.title}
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
                <Medal tier={MEDAL_TIER[a.id] ?? "c"} emblem={emblemFor(a.id)} locked={!done} size={56} />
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
                        <span className="sr-only">{t.unlocked}. </span>{day ? fmt(day) : t.unlocked} · {trophyStrings[locale].ready}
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
