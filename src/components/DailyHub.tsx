"use client";

import { EventCard } from "./EventCard";
import { coverAlt } from "@/lib/gameCovers";
import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import { hreflang, type Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import type { DailyItem } from "@/lib/dailyItems";
import { Mascot, type Mood } from "@/games/shared/Mascot";
import { loadProfileForDailies, type Hat } from "@/games/shared/profile";
import {
  ALL_DAILIES,
  andMask,
  hasBits,
  DAILY_IDS,
  bitOf,
  countBits,
  currentStreak,
  lastDays,
  msToReset,
  todayKey,
} from "@/games/shared/dailies";
import { DailyReminder } from "./DailyReminder";
import { Ring } from "./Ring";
import { PageTracker } from "./PageTracker";
import s from "./retention.module.css";
import { BundleBrand } from "@/games/shared/SponsorMark";


type View = {
  day: string;
  mask: number;
  streak: number;
  best: number;
  perfect: number;
  week: { day: string; mask: number }[];
  hat: Hat;
};

function read(): View {
  const p = loadProfileForDailies();
  const day = todayKey();
  return {
    day,
    mask: p.dailyDays[day] ?? 0,
    streak: currentStreak(p, day),
    best: p.dailyBestStreak,
    perfect: p.perfectDays,
    week: lastDays(7, day).map((d) => ({ day: d, mask: p.dailyDays[d] ?? 0 })),
    hat: p.hat,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");
function clock(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(t % 60)}`;
}

export function DailyHub({ locale, items }: { locale: Locale; items: DailyItem[] }) {
  const t = retentionStrings[locale].hub;
  const [v, setV] = useState<View | null>(null);
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    setV(read());
    setLeft(msToReset());
    const id = setInterval(() => {
      const ms = msToReset();
      setLeft(ms);
      // midnight passed while the page was open: a new set of dailies
      setV((cur) => (cur && cur.day !== todayKey() ? read() : cur));
    }, 1000);
    // back from a game (bfcache / another tab): refresh the checklist
    const refresh = () => setV(read());
    window.addEventListener("pageshow", refresh);
    window.addEventListener("focus", refresh);
    const onStorage = (e: StorageEvent) => e.key === "gl-profile" && refresh();
    window.addEventListener("storage", onStorage);
    return () => {
      clearInterval(id);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const of = DAILY_IDS.length;
  const done = v ? countBits(andMask(v.mask, ALL_DAILIES)) : null;
  const all = done === of;
  const mood: Mood = !v ? "idle" : all ? "win" : done ? "happy" : "idle";
  const line = !v
    ? " "
    : all
      ? t.hopAll
      : done
        ? t.hopSome(of - done)
        : v.streak > 0
          ? t.hopStreak(v.streak)
          : t.hopNone;
  const date = v
    ? new Intl.DateTimeFormat(hreflang[locale], { weekday: "long", month: "long", day: "numeric" }).format(new Date())
    : " ";
  const weekday = (d: string) => {
    const [y, m, dd] = d.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], { weekday: "narrow" }).format(new Date(y, m - 1, dd));
  };
  const longDay = (d: string) => {
    const [y, m, dd] = d.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], { weekday: "long", month: "short", day: "numeric" }).format(new Date(y, m - 1, dd));
  };
  // unfinished first would reorder the list after load; keep it stable and point at the next one instead
  const nextId = v ? items.find((it) => !hasBits(v.mask, bitOf(it.id)))?.id : undefined;

  return (
    <div className={s.hub}>
      <PageTracker page="daily" locale={locale} />
      <EventCard locale={locale} compact />
      <div className={s.hubTop}>
        <section className={`${s.panel} ${s.todayPanel} ${all ? s.todayAll : ""}`} aria-labelledby="hub-title">
          <p className={s.date} suppressHydrationWarning>
            {date}
          </p>
          <h1 id="hub-title" className={s.hubTitle}>
            {t.title}
          </h1>
          <p className={s.hubIntro}>{t.intro}</p>
          <BundleBrand id="daily" place="hub" locale={locale} className={s.hubSponsor} />
          <div className={s.todayRow}>
            <div className={s.hopCol}>
              <div className={all ? s.hopCheer : undefined}>
                <Mascot mood={mood} size={96} hat={v?.hat ?? "none"} />
              </div>
              <p className={s.hopBubble} aria-live="polite">
                {line}
              </p>
            </div>
            <div className={s.ringCol}>
              <Ring done={done} of={of} label={t.progress(done ?? 0, of)} />
              <span className={s.ringLabel}>{t.progress(done ?? 0, of)}</span>
            </div>
          </div>
        </section>

        <section className={`${s.panel} ${s.streakPanel}`} aria-labelledby="streak-title">
          <div className={s.streakHead}>
            <span className={s.flame} aria-hidden="true">
              🔥
            </span>
            <div>
              <h2 id="streak-title" className={s.panelKicker}>
                {t.streak}
              </h2>
              <p className={s.streakBig}>{v ? t.days(v.streak) : " "}</p>
              <p className={s.muted}>{t.streakNote}</p>
            </div>
          </div>
          <div className={s.statPair}>
            <div className={s.stat}>
              <b>{v ? v.best : "–"}</b>
              <span>{t.bestLabel}</span>
            </div>
            <div className={s.stat}>
              <b>{v ? v.perfect : "–"}</b>
              <span title={t.perfectNote}>{t.perfect}</span>
            </div>
          </div>
          <h3 className={s.weekTitle}>{t.week}</h3>
          <ol className={s.week}>
            {(v?.week ?? Array.from({ length: 7 }, (_, i) => ({ day: `x${i}`, mask: 0 }))).map((d, i) => {
              const perfect = hasBits(d.mask, ALL_DAILIES);
              const any = d.mask > 0;
              const isToday = i === 6;
              return (
                <li
                  key={d.day}
                  className={`${s.weekDay} ${isToday ? s.weekToday : ""}`}
                  aria-label={v ? `${longDay(d.day)}: ${perfect ? t.perfect : any ? t.played : "–"}` : undefined}
                >
                  <span className={s.weekLetter} aria-hidden="true">
                    {v ? weekday(d.day) : " "}
                  </span>
                  <span
                    className={`${s.weekDot} ${perfect ? s.dotPerfect : any ? s.dotAny : ""}`}
                    aria-hidden="true"
                  >
                    {perfect ? "★" : any ? "✓" : ""}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className={s.reset}>
            {t.resetIn}{" "}
            <b className={s.clock} suppressHydrationWarning>
              {left === null ? "--:--:--" : clock(left)}
            </b>
          </p>
        </section>
      </div>

      <section className={s.listSection} aria-labelledby="list-title">
        <h2 id="list-title" className={s.sectionTitle}>
          {t.list}
        </h2>
        <ul className={s.list}>
          {items.map((it) => {
            const isDone = v ? !!hasBits(v.mask, bitOf(it.id)) : null;
            return (
              <li key={it.id} className={`${s.item} ${isDone ? s.itemDone : ""} ${it.id === nextId ? s.itemNext : ""}`}>
                <div className={s.itemCover} aria-hidden="true">
                  {it.cover && (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                    <img src={it.cover} alt={coverAlt(locale, it.name)} width={72} height={72} loading="lazy" decoding="async" />
                  )}
                  {isDone && <span className={s.itemCheck}>✓</span>}
                </div>
                <div className={s.itemText}>
                  <h3 className={s.itemName}>{it.name}</h3>
                  <p className={s.itemMeta}>{it.category}</p>
                  <span
                    className={`${s.pill} ${isDone === null ? s.pillWait : isDone ? s.pillDone : s.pillTodo}`}
                  >
                    {isDone === null ? " " : isDone ? `✓ ${t.done}` : t.notYet}
                  </span>
                </div>
                <Link
                  href={`${it.href}#daily`}
                  className={isDone ? s.btnGhost : s.btnPlay}
                  aria-label={`${isDone ? t.again : t.play}: ${it.name}`}
                >
                  {isDone ? t.again : t.play}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`${s.panel} ${s.remindPanel}`}>
        <DailyReminder locale={locale} />
      </section>
    </div>
  );
}
