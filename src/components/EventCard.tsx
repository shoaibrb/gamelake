"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { daysLeft, eventDays, eventOn } from "@/lib/events";
import { eventStrings } from "@/lib/eventStrings";
import { REWARDS, owns, type Reward } from "@/lib/rewards";
import { RewardUnlock } from "@/games/shared/RewardUnlock";
import { dailyHubPath } from "@/lib/dailyRoute";
import { todayKey } from "@/games/shared/dailies";
import { REWARDS_EVENT, equippedOf, levelFromXp, loadProfile, uncelebratedEventPrizes, type Profile } from "@/games/shared/profile";
import { ACH_EVENT } from "@/games/shared/achievements";
import { RewardSwatch } from "./Flair";
import { rewardName, rewardsStrings } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import r from "./rewards.module.css";
import { BundleBrand } from "@/games/shared/SponsorMark";

/** Snowflakes for the card: fixed positions so the page and the browser draw the same. */
const FLAKES = Array.from({ length: 14 }, (_, i) => ({ left: (i * 37) % 100, dur: 6 + (i % 5), delay: -i * 0.7, size: 8 + (i % 4) * 3 }));

/**
 * The running event's card (Me and the Daily hub): days played, the prizes on a progress bar, a calendar of the
 * event's days, a countdown and a button to today's dailies. Shows nothing when no event is running.
 */
export function EventCard({ locale, onRewards, compact }: { locale: Locale; onRewards?: () => void; compact?: boolean }) {
  const [p, setP] = useState<Profile | null>(null);
  const [today, setToday] = useState<string | null>(null);
  // prizes earned since this browser last celebrated them (e.g. the day counted on the Daily hub or another device)
  const [fresh, setFresh] = useState<Reward[]>([]);
  useEffect(() => {
    const prof = loadProfile();
    setFresh(uncelebratedEventPrizes(prof));
  }, []);
  useEffect(() => {
    const load = () => (setP(loadProfile()), setToday(todayKey()));
    load();
    addEventListener(REWARDS_EVENT, load);
    addEventListener(ACH_EVENT, load);
    addEventListener("focus", load);
    return () => {
      removeEventListener(REWARDS_EVENT, load);
      removeEventListener(ACH_EVENT, load);
      removeEventListener("focus", load);
    };
  }, []);
  if (!p || !today) return null;
  const e = eventOn(today);
  const t = e ? eventStrings[e.id]?.[locale] : undefined;
  if (!e || !t) return null;
  const rs = rewardsStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const n = eventDays(p.ev, e.id);
  const goal = e.milestones[e.milestones.length - 1];
  const prizes = REWARDS.filter((x) => x.limited === e.id).sort(
    (a, b) => ("event" in a.unlock ? a.unlock.days : 0) - ("event" in b.unlock ? b.unlock.days : 0),
  );
  const earned = { level: levelFromXp(p.xp).level, ach: p.ach, ev: p.ev };
  const played = new Set(p.ev?.[e.id] ?? []);
  const todayDone = played.has(today);
  // the event's calendar
  const days: string[] = [];
  for (let d = new Date(`${e.from}T12:00:00`); todayKey(d) <= e.to; d.setDate(d.getDate() + 1)) days.push(todayKey(d));
  const style = { "--ev-from": e.look.from, "--ev-via": e.look.via, "--ev-to": e.look.to, "--ev-accent": e.look.accent } as CSSProperties;

  return (
    <section className={`${r.ev} ${compact ? r.evCompact : ""}`} style={style} aria-label={t.kicker}>
      <div className={r.evSnow} aria-hidden="true">
        {FLAKES.map((f, i) => (
          <i key={i} style={{ left: `${f.left}%`, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, fontSize: f.size }}>
            ❄
          </i>
        ))}
      </div>
      <div className={r.evTop}>
        <span className={r.evKicker}>❄ {t.kicker}</span>
        <span className={r.evEnds}>{t.endsIn(daysLeft(e, today))}</span>
      </div>
      <BundleBrand id="event" place="card" locale={locale} className={r.evSponsor} />
      <h2 className={r.evTitle}>{t.title(goal)}</h2>
      <p className={r.evSub}>{t.soFar(n)}</p>

      <div className={r.evTrack}>
        <div className={r.evRail} />
        <div className={r.evFill} style={{ width: `${Math.min(100, (n / goal) * 100)}%` }} />
        {prizes.map((x) => {
          const need = "event" in x.unlock ? x.unlock.days : 0;
          const have = owns(x, earned);
          return (
            <div key={`${x.kind}-${x.id}`} className={`${r.evMs} ${have ? r.evMsDone : ""}`} style={{ left: `${(need / goal) * 100}%` }}>
              <span className={r.evMsArt} title={rewardName(rs, x.kind, x.id, badges)}>
                {x.kind === "title" ? <span aria-hidden="true">🎄</span> : <RewardSwatch r={x} name="★" avatar={equippedOf(p).avatar} size={0.62} />}
              </span>
              <small>
                {t.days(need)}
                {have ? " ✓" : ""}
              </small>
            </div>
          );
        })}
      </div>

      {!compact && (
        <ol className={r.evCal} aria-hidden="true">
          {days.map((d) => (
            <li key={d} className={played.has(d) ? r.evOn : d === today ? r.evNow : d < today ? r.evMissed : undefined}>
              {Number(d.slice(8))}
            </li>
          ))}
        </ol>
      )}

      {fresh.length > 0 && <RewardUnlock locale={locale} items={fresh} />}

      <div className={r.evActs}>
        {todayDone ? (
          <span className={r.evDone}>{t.doneToday}</span>
        ) : (
          <a className={r.evCta} href={`${dailyHubPath(locale)}`}>
            {t.cta} ▶
          </a>
        )}
        {onRewards ? (
          <button type="button" className={r.evGhost} onClick={onRewards}>
            {t.rewards}
          </button>
        ) : (
          <a className={r.evGhost} href={`${localePath(locale, "me/")}#rewards`}>
            {t.rewards}
          </a>
        )}
      </div>
    </section>
  );
}
