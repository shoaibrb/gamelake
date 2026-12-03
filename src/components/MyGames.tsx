"use client";

import { NoticeBell } from "./notices/NoticeBell";
import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { SCORE_EVENT, history, ranks, vsGames, type History, type Ranks } from "@/lib/account";
import { meStrings } from "@/lib/meStrings";
import { meLookStrings } from "@/lib/meLookStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { games, type Game } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { getDictionary, hreflang, localePath, type Locale } from "@/lib/i18n";
import { useRecent } from "@/lib/recent";
import { useAccount, useSignupPrompt } from "@/lib/useAccount";
import { useSupport } from "@/lib/useSupport";
import { supportMe } from "@/lib/supportMe";
import type { DailyItem } from "@/lib/dailyItems";
import { ACH_EVENT, ACHIEVEMENTS, progressOf } from "@/games/shared/achievements";
import { ALL_DAILIES, DAILY_IDS, bitOf, countBits, currentStreak, lastDays, legacyDone, todayKey } from "@/games/shared/dailies";
import { REWARDS_EVENT, achCtx, equippedOf, levelFromXp, loadProfile, loadProfileForDailies, type Profile } from "@/games/shared/profile";
import { REWARDS, levelTrack, ownedCount } from "@/lib/rewards";
import { rewardName, rewardsStrings, titleName } from "@/lib/rewardsStrings";
import { Medal, emblemFor } from "./Medal";
import { FramedAvatar, RewardSwatch, nameClass, nameColour, titleClass } from "./Flair";
import { EventCard } from "./EventCard";
import { gameHref } from "@/lib/gameRoute";
import { GameArt } from "./GameArt";
import { PageTracker } from "./PageTracker";
import { SettingsSheet } from "./SettingsSheet";
import { RewardsSheet } from "./Rewards";
import { SignUpSheet } from "./SignUpSheet";
import { SupporterBadge } from "./SupporterBadge";
import m from "./meNew.module.css";

/** Shown to someone who hasn't played anything yet. */
const STARTERS = ["solitaire", "2048", "wordguess", "chess", "minigolf", "sudoku"];
/** Rewards that can be earned (not the starters): the "40 of 55". */
const REWARD_TOTAL = REWARDS.filter((r) => !("start" in r.unlock)).length;
const byId = (id: string) => games.find((g) => g.id === id);
const isVs = (id: string) => (vsGames as readonly string[]).includes(id);
/** A badge's medal metal: how hard it is to earn (Shoaib approved the trophy cabinet, 3 Dec 2026). */
const MEDAL_TIER: Record<string, "c" | "r" | "e" | "l"> = {
  "streak-30": "l", "wins-50": "l", "games-all": "l",
  "streak-7": "e", "win-streak-5": "e", "hard-win": "e", "level-10": "e", "perfect-day": "e",
  "wins-10": "r", "streak-3": "r", "teach-10": "r", "daily-cats": "r", "hats-5": "r", "sol-fast": "r",
};
const levelOf = (r: { unlock: object }) => ("level" in r.unlock ? (r.unlock as { level: number }).level : 0);
/** Time to the visitor's next midnight, as "5h 12m". */
function untilMidnight(now: Date) {
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const mins = Math.max(1, Math.round((end.getTime() - now.getTime()) / 60000));
  return mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`;
}

export function GearIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" />
    </svg>
  );
}
const GiftIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="8" width="18" height="13" rx="2" />
    <path d="M12 8v13M3 12h18M12 8S10 3 7.5 3a2.5 2.5 0 0 0 0 5H12zM12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5H12z" />
  </svg>
);
const Heart = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="var(--ripple)"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z" />
  </svg>
);
const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink-muted)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M9 5l7 7-7 7" />
  </svg>
);

/** Me (Shoaib approved the "Me makeover" mockups, 23 Nov 2026): who you are, today, back in, your numbers, what's next. */
export function MyGames({ locale, dailies, hubHref }: { locale: Locale; dailies: DailyItem[]; hubHref: string }) {
  const t = meStrings[locale];
  const l = meLookStrings[locale];
  const strip = retentionStrings[locale].strip;
  const rw = rewardsStrings[locale];
  const sup = supportMe[locale];
  const badgeNames = retentionStrings[locale].ach.items;
  const fmt = (v: number) => v.toLocaleString(hreflang[locale]);
  const { user, online, sync } = useAccount();
  const prompt = useSignupPrompt(user, online);
  const support = useSupport();
  const [settings, setSettings] = useState(false);
  const [rewards, setRewardsOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [hist, setHist] = useState<History | null>(null);
  const [board, setBoard] = useState<Ranks | null>(null);
  const recent = useRecent();

  // rewards unlocked since the sheet was last opened (the dot on the Rewards entries)
  const [seen, setSeen] = useState<number | null>(null);
  useEffect(() => {
    try {
      setSeen(Number(localStorage.getItem("gl-rewards-seen") ?? "0") || 0);
    } catch {
      setSeen(0);
    }
  }, []);
  const owned = profile
    ? ownedCount({
        level: levelFromXp(profile.xp).level,
        ach: profile.ach,
        ev: profile.ev,
      })
    : 0;
  const fresh = seen === null ? 0 : Math.max(0, owned - seen);
  const setRewards = (open: boolean) => {
    setRewardsOpen(open);
    if (open) {
      setSeen(owned);
      try {
        localStorage.setItem("gl-rewards-seen", String(owned));
      } catch {
        /* storage unavailable */
      }
    } else if (location.hash === "#rewards") window.history.replaceState(null, "", location.pathname + location.search);
  };

  useEffect(() => {
    setProfile(loadProfileForDailies());
    const load = () => {
      setProfile(loadProfile());
      void history()
        .then(setHist)
        .catch(() => {});
    };
    const mine = () => setProfile(loadProfile());
    window.addEventListener(SCORE_EVENT, load);
    window.addEventListener(ACH_EVENT, load);
    window.addEventListener(REWARDS_EVENT, mine);
    window.addEventListener("pageshow", mine);
    // a link to /me/#rewards opens the sheet (the end card's "See all rewards")
    const hash = () => location.hash === "#rewards" && setRewards(true);
    hash();
    window.addEventListener("hashchange", hash);
    return () => {
      window.removeEventListener(SCORE_EVENT, load);
      window.removeEventListener(ACH_EVENT, load);
      window.removeEventListener(REWARDS_EVENT, mine);
      window.removeEventListener("pageshow", mine);
      window.removeEventListener("hashchange", hash);
    };
    // setRewards only touches state and storage
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!online) return;
    setProfile(loadProfile());
    void history()
      .then(setHist)
      .catch(() => {});
    if (user?.claimed)
      void ranks("week")
        .then(setBoard)
        .catch(() => {});
    else setBoard(null);
  }, [online, user?.claimed]);

  // today comes from the visitor's clock after load, so a page built on another day doesn't disagree with it
  const [day, setDay] = useState("");
  useEffect(() => setDay(todayKey()), []);
  const week = useMemo(() => (day ? lastDays(7, day) : Array.from({ length: 7 }, (_, i) => `-${i}`)), [day]);
  const dayLetter = (key: string) => {
    if (key.startsWith("-")) return " ";
    const [y, mo, d] = key.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], {
      weekday: "narrow",
    }).format(new Date(y, mo - 1, d));
  };
  // today's dailies (legacy saves included) and the next one to play
  let mask = (day && profile?.dailyDays?.[day]) || 0;
  if (day) for (const id of DAILY_IDS) if (!(mask & bitOf(id)) && legacyDone(id, day)) mask |= bitOf(id);
  const done = countBits(mask & ALL_DAILIES);
  const next = profile ? (dailies.find((it) => !(mask & bitOf(it.id))) ?? null) : null;
  const streak = profile && day ? currentStreak(profile, day) : 0;
  // the big Play button: your favourite daily not done yet, else one you've never tried, else the first not done
  const [clock, setClock] = useState<Date | null>(null);
  useEffect(() => {
    setClock(new Date());
    const id = window.setInterval(() => setClock(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);
  const undone = profile ? dailies.filter((it) => !(mask & bitOf(it.id))) : [];
  const fav = undone.filter((it) => recent.includes(it.id)).sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
  const ctaDaily =
    fav[0] ??
    undone.find((it) => !(profile?.played ?? []).includes(it.id)) ??
    undone[0] ??
    null;
  const atRisk = streak >= 2 && done === 0;

  const lv = levelFromXp(profile?.xp ?? 0);
  const eq = profile ? equippedOf(profile) : null;
  const name = user?.name ?? "";
  const achDone = useMemo(() => (profile ? ACHIEVEMENTS.filter((a) => progressOf(a, achCtx(profile)).done).length : 0), [profile]);
  const played = new Set(profile?.played ?? []);

  // games to jump back into: recently played, with the best result next to each
  const totals = new Map((hist?.totals ?? []).map((x) => [x.game, x]));
  const jump = (recent.length ? recent : STARTERS)
    .map(byId)
    .filter((g): g is Game => !!g)
    .slice(0, 8);
  const resultLine = (g: Game) => {
    const x = totals.get(g.id);
    if (!x) return null;
    if (isVs(g.id)) return x.won ? t.wins(x.won) : null;
    return x.best ? t.best(fmt(x.best)) : null;
  };
  // untried games from the category played most (wide screens)
  const catCount = new Map<string, number>();
  for (const id of played) {
    const c = byId(id)?.category;
    if (c) catCount.set(c, (catCount.get(c) ?? 0) + 1);
  }
  const topCat = [...catCount.entries()].sort((x, y) => y[1] - x[1])[0]?.[0];
  const untried = games.filter((g) => !played.has(g.id) && (!topCat || g.category === topCat)).slice(0, 5);
  const fresh5 = untried.length >= 5 ? untried : [...untried, ...games.filter((g) => !played.has(g.id) && !untried.includes(g))].slice(0, 5);

  // Reward Road: the last level reward you got, then the next ones; the next one charges as you level
  const earned = REWARDS.filter((r) => levelOf(r) > 0 && levelOf(r) <= lv.level).sort((a, b) => levelOf(a) - levelOf(b));
  const road = [...earned.slice(-1), ...levelTrack(lv.level, 4)];
  const charge = (at: number, prev: number) => Math.max(0, Math.min(100, Math.round(((lv.level - prev + lv.into / lv.need) / Math.max(1, at - prev)) * 100)));
  // the trophy cabinet: earned badges first, then the closest to earning
  const medals = profile
    ? ACHIEVEMENTS.map((a) => ({ a, p: progressOf(a, achCtx(profile)) }))
        .sort((x, y) => Number(y.p.done) - Number(x.p.done) || y.p.n / y.p.of - x.p.n / x.p.of)
        .slice(0, 8)
    : [];

  const guest = online && user && !user.claimed;
  const meCard = !!support.pieces?.me && !!support.pieces.page;
  const supporter = !!support.me?.active && !!support.pieces;

  const look = (
    <button type="button" className={m.avatarBtn} onClick={() => setRewards(true)} aria-label={l.changeLook}>
      {eq ? <FramedAvatar name={name} frame={eq.frame} avatar={eq.avatar} size="xxl" /> : <span className={m.avatarBlank} />}
      <span className={m.pencil} aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h4L19 9l-4-4L4 16v4z" />
        </svg>
      </span>
    </button>
  );
  const levelBar = (
    <div className={m.level}>
      <div className={m.levelTop}>
        <span>{rw.level(lv.level)}</span>
        <span className={m.levelNext}>{profile ? rw.toLevel(fmt(lv.need - lv.into), lv.level + 1) : " "}</span>
      </div>
      <div className={m.bar} role="progressbar" aria-valuemin={0} aria-valuemax={lv.need} aria-valuenow={lv.into} aria-label={rw.level(lv.level)}>
        <i style={{ width: `${Math.round((lv.into / lv.need) * 100)}%` }} />
      </div>
    </div>
  );
  const supportCard =
    meCard &&
    (supporter ? (
      <div className={`${m.card} ${m.supCard} ${m.supOn}`} data-app-hide="">
        <span className={m.supIcon}>
          <Heart />
        </span>
        <span className={m.supText}>
          <b>{sup.thanks}</b>
          <span>{sup.meThanks}</span>
        </span>
      </div>
    ) : (
      <Link href={localePath(locale, "support/")} className={`${m.card} ${m.supCard}`} data-app-hide="">
        <span className={m.supIcon}>
          <Heart />
        </span>
        <span className={m.supText}>
          <b>{sup.meTitle}</b>
          <span>{sup.meSub}</span>
        </span>
        <Chevron />
      </Link>
    ));

  return (
    <div className={m.page}>
      <PageTracker page="me" locale={locale} />
      <div className={m.layout}>
        <aside className={m.side}>
          <section className={m.hero}>
            <div className={m.tools}>
              {/* owners, admins and moderators: one tap to the admin (Cloudflare Access still asks for its code first) */}
              {user?.staff && (
                // eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load, so Cloudflare Access can ask for its code
                <a href="/admin/" className={m.iconBtn} aria-label={t.admin} title={t.admin}>
                  <ShieldIcon />
                </a>
              )}
              {user?.username && (
                <Link href={localePath(locale, "together/")} className={`${m.iconBtn} ${m.frBtn}`} aria-label={getDictionary(locale).tabs.together} title={getDictionary(locale).tabs.together}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="9" cy="8.5" r="3.2" />
                    <path d="M3 19.5c.8-3.2 3.1-5 6-5s5.2 1.8 6 5" />
                    <circle cx="16.5" cy="9" r="2.6" />
                    <path d="M15.6 14.6c2.6-.3 4.6 1.3 5.4 4.4" />
                  </svg>
                  <span className={m.frCount} aria-hidden="true" />
                </Link>
              )}
              <NoticeBell locale={locale} className={m.iconBtn} ring />
              <button type="button" className={m.iconBtn} onClick={() => setSettings(true)} aria-label={t.settings} title={t.settings}>
                <GearIcon />
              </button>
            </div>
            <div className={m.who}>
              {look}
              <div className={m.whoText}>
                <h1 className={`${m.name} ${eq ? nameClass(eq.frame) : ""}`} style={eq ? { color: nameColour(eq.frame) } : undefined}>
                  {name || "\u00a0"}
                </h1>
                {(supporter || (eq && eq.title !== "none")) && (
                  <div className={m.tags}>
                    <SupporterBadge sup={supporter} locale={locale} />
                    {eq && eq.title !== "none" && <span className={`${m.titlePill} ${titleClass(eq.title)}`}>{titleName(locale, eq.title, badgeNames)}</span>}
                  </div>
                )}
              </div>
            </div>
            {levelBar}
            {profile &&
              (ctaDaily ? (
                <Link href={`${ctaDaily.href}#daily`} className={m.cta} data-risk={atRisk || undefined}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>{atRisk ? l.keepStreak(streak) : l.playToday(ctaDaily.name)}</span>
                </Link>
              ) : (
                <Link href={hubHref} className={`${m.cta} ${m.ctaDone}`}>
                  <span>{clock ? l.newIn(untilMidnight(clock)) : l.allDone}</span>
                </Link>
              ))}
            <button type="button" className={m.heroRewards} onClick={() => setRewards(true)}>
              <GiftIcon />
              {rw.title} · {l.collected(owned, REWARD_TOTAL)}
              {fresh > 0 && <span className={m.dot}>{fresh}</span>}
            </button>
          </section>
          <div className={m.wideOnly}>{supportCard}</div>
        </aside>

        <div className={m.mainCol}>
          {/* a limited-time event (Holiday Event 2026: December) */}
          <EventCard locale={locale} onRewards={() => setRewards(true)} />

          <section className={`${m.card} ${m.today}`} aria-label={strip.today}>
            <div className={m.todayInfo}>
              <div className={m.todayHead}>
                <div>
                  <p className={m.cap}>{strip.today}</p>
                  <p className={m.todayTitle}>{l.dailiesOf(done, DAILY_IDS.length)}</p>
                </div>
                <span className={m.streak}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--buoy)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 4.5-5 8 0 4.3 3 7 7 7z" />
                  </svg>
                  {streak ? strip.streak(streak) : l.noStreak}
                </span>
              </div>
              <ol className={m.week} aria-hidden="true">
                {week.map((k) => {
                  const on = !!profile?.dailyDays?.[k];
                  return (
                    <li key={k} data-on={on || undefined} data-now={k === day || undefined}>
                      {dayLetter(k)}
                      <i />
                    </li>
                  );
                })}
              </ol>
            </div>
            {profile && !next ? (
              <Link href={hubHref} className={m.nextDaily} data-done="">
                <span className={m.nextText}>
                  <b>🎉 {strip.allDone}</b>
                </span>
              </Link>
            ) : (
              <Link href={next ? `${next.href}#daily` : hubHref} className={m.nextDaily} aria-label={next ? `${l.nextDaily}: ${next.name}` : strip.today}>
                <span className={m.nextCover} aria-hidden="true">
                  {next?.cover && (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                    <img src={next.cover} alt="" width={56} height={56} decoding="async" />
                  )}
                </span>
                <span className={m.nextText}>
                  <small>{l.nextDaily}</small>
                  <b>{next?.name ?? " "}</b>
                </span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </Link>
            )}
          </section>

          <section className={m.statsBlock}>
            <h2 className={`${m.sh} ${m.phoneHead}`}>{l.stats}</h2>
            <div className={m.stats}>
              <Link href={localePath(locale, "leaderboard/")} className={`${m.card} ${m.tile}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5c451" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
                </svg>
                <span>
                  <b>{board?.me ? `#${fmt(board.me.rank)}` : "–"}</b>
                  <small>{board?.me ? t.thisWeek : t.playToRank}</small>
                </span>
              </Link>
              <Link href={`${localePath(locale, "leaderboard/")}#badges`} className={`${m.card} ${m.tile}`}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--ripple)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
                </svg>
                <span>
                  <b>
                    {achDone}/{ACHIEVEMENTS.length}
                  </b>
                  <small>{retentionStrings[locale].ach.title}</small>
                </span>
              </Link>
              <Link href={`${localePath(locale)}#new`} className={`${m.card} ${m.tile}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b794f6" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>
                  <b>
                    {played.size}/{games.length}
                  </b>
                  <small>{l.tried}</small>
                </span>
              </Link>
            </div>
          </section>

          <section className={m.jumpBlock}>
            <h2 className={m.sh}>{recent.length ? t.jumpBack : t.startHere}</h2>
            <div className={m.rail}>
              {jump.map((g) => {
                const line = resultLine(g);
                return (
                  <Link key={g.id} href={gameHref(locale, g)} className={m.game}>
                    <span className={m.gameArt}>
                      <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                    </span>
                    <b>{g.name[locale]}</b>
                    <small>{line ?? t.play}</small>
                  </Link>
                );
              })}
            </div>
          </section>

          {profile && road.length > 0 && (
            <section className={m.late}>
              <div className={m.shRow}>
                <h2 className={m.sh}>{l.road}</h2>
                <button type="button" className={m.more} onClick={() => setRewards(true)}>
                  {rw.open}
                  {fresh > 0 && <span className={m.dot}>{fresh}</span>}
                </button>
              </div>
              <p className={m.roadSub}>{l.roadSub}</p>
              <ol className={m.road}>
                {road.map((r, i) => {
                  const at = levelOf(r);
                  const lit = at <= lv.level;
                  const prev = i === 0 ? 1 : levelOf(road[i - 1]);
                  const isNext = !lit && (i === 0 || levelOf(road[i - 1]) <= lv.level);
                  const pct = isNext ? charge(at, Math.min(prev, lv.level)) : 0;
                  return (
                    <li key={r.id}>
                      <button type="button" className={m.roadCard} data-tier={r.tier} data-state={lit ? "lit" : isNext ? "next" : "locked"} style={isNext ? ({ "--charge": `${pct}%` } as CSSProperties) : undefined} onClick={() => setRewards(true)}>
                        <span className={m.roadArt} aria-hidden="true">
                          <RewardSwatch r={r} name={name} avatar={eq?.avatar} size={0.8} />
                        </span>
                        <b>{rewardName(rw, r.kind, r.id, badgeNames)}</b>
                        <small>{lit ? "✓ " + rw.level(at) : isNext ? l.charged(pct) : rw.level(at)}</small>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className={m.roadCount}>{l.collected(owned, REWARD_TOTAL)}</p>
            </section>
          )}

          {medals.length > 0 && (
            <section className={m.late}>
              <div className={m.shRow}>
                <h2 className={m.sh}>{l.trophies}</h2>
                <Link href={`${localePath(locale, "leaderboard/")}#badges`} className={m.more}>
                  {achDone}/{ACHIEVEMENTS.length}
                </Link>
              </div>
              <ul className={m.cabinet}>
                {medals.map(({ a, p }) => (
                  <li key={a.id} title={badgeNames[a.id]?.[1]}>
                    <Medal tier={MEDAL_TIER[a.id] ?? "c"} emblem={emblemFor(a.id)} locked={!p.done} size={64} />
                    <b>{badgeNames[a.id]?.[0] ?? a.id}</b>
                    {!p.done && (
                      <span className={m.thinBar}>
                        <i style={{ width: `${Math.round((p.n / Math.max(1, p.of)) * 100)}%` }} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className={`${m.phoneOnly} ${m.late}`}>{supportCard}</div>

          {fresh5.length > 0 && (
            <section className={`${m.wideOnly} ${m.late}`}>
              <div className={m.shRow}>
                <h2 className={m.sh}>{l.trySomething}</h2>
                <Link href={`${localePath(locale)}#new`} className={m.more}>
                  {t.allGames}
                </Link>
              </div>
              <div className={m.grid5}>
                {fresh5.map((g) => (
                  <Link key={g.id} href={gameHref(locale, g)} className={m.game}>
                    <span className={m.gameArt}>
                      <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                    </span>
                    <b>{g.name[locale]}</b>
                    <small>{t.notTried}</small>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {guest && (
            <button type="button" className={`${m.card} ${m.keepSafe} ${m.late}`} onClick={prompt.show}>
              <span className={m.supIcon}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--splash)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span className={m.supText}>
                <b>{t.keepSafe}</b>
                <span>{t.keepSafeBody}</span>
              </span>
              <span className={m.save}>{t.save}</span>
            </button>
          )}
        </div>
      </div>

      <SettingsSheet
        locale={locale}
        open={settings}
        onClose={() => setSettings(false)}
        user={user}
        profile={profile}
        onProfile={setProfile}
        onSignUp={() => (setSettings(false), prompt.show())}
        onAccountChange={() => (setSettings(false), void sync())}
        onLook={() => (setSettings(false), setRewards(true))}
      />
      <RewardsSheet locale={locale} open={rewards} onClose={() => setRewards(false)} profile={profile} name={name} onProfile={setProfile} />
      <SignUpSheet locale={locale} open={prompt.open} onClose={prompt.later} onDone={() => (prompt.close(), void sync())} />
    </div>
  );
}
