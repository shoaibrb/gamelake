"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { SCORE_EVENT, history, ranks, vsGames, type History, type Ranks } from "@/lib/account";
import { meStrings } from "@/lib/meStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { games, type Game } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { useRecent } from "@/lib/recent";
import { useAccount, useSignupPrompt } from "@/lib/useAccount";
import { Mascot } from "@/games/shared/Mascot";
import { ACH_EVENT, ACHIEVEMENTS, progressOf } from "@/games/shared/achievements";
import { DAILY_IDS, currentStreak, isDailyDone, lastDays, todayKey } from "@/games/shared/dailies";
import { REWARDS_EVENT, achCtx, equippedOf, levelFromXp, loadProfile, loadProfileForDailies, type Profile } from "@/games/shared/profile";
import { ownedCount } from "@/lib/rewards";
import { FramedAvatar } from "./Flair";
import { EventCard } from "./EventCard";
import rwc from "./rewards.module.css";
import { gameHref } from "@/lib/gameRoute";
import { GameArt } from "./GameArt";
import { OfflineDownloads } from "./OfflineLists";
import { PageTracker } from "./PageTracker";
import { SettingsSheet } from "./SettingsSheet";
import { RewardTrack, RewardsSheet } from "./Rewards";
import { rewardsStrings } from "@/lib/rewardsStrings";
import { seasonHat } from "@/games/shared/seasonHat";
import { SignUpSheet } from "./SignUpSheet";
import m from "./me.module.css";

/** Shown to someone who hasn't played anything yet. */
const STARTERS = ["solitaire", "2048", "wordguess", "chess", "minigolf", "sudoku"];
const byId = (id: string) => games.find((g) => g.id === id);
const isVs = (id: string) => (vsGames as readonly string[]).includes(id);

export function GearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function Shelf({ title, link, children }: { title: string; link?: ReactNode; children: ReactNode }) {
  return (
    <section className={m.section}>
      <div className={m.sh}>
        <h2>{title}</h2>
        {link}
      </div>
      {children}
    </section>
  );
}

export function MyGames({ locale, today }: { locale: Locale; today?: ReactNode }) {
  const t = meStrings[locale];
  const ach = retentionStrings[locale].ach;
  const fmt = (v: number) => v.toLocaleString(hreflang[locale]);
  const { user, online, sync } = useAccount();
  const prompt = useSignupPrompt(user, online);
  const [settings, setSettings] = useState(false);
  const [rewards, setRewardsOpen] = useState(false);

  const [profile, setProfile] = useState<Profile | null>(null);
  // rewards unlocked since the sheet was last opened (the dot on the Rewards button)
  const [seen, setSeen] = useState<number | null>(null);
  useEffect(() => {
    try {
      setSeen(Number(localStorage.getItem("gl-rewards-seen") ?? "0") || 0);
    } catch {
      setSeen(0);
    }
  }, []);
  const owned = profile ? ownedCount({ level: levelFromXp(profile.xp).level, ach: profile.ach, ev: profile.ev }) : 0;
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
  };  const [hist, setHist] = useState<History | null>(null);
  const [board, setBoard] = useState<Ranks | null>(null);
  const recent = useRecent();
  const lbHref = localePath(locale, "leaderboard/");

  useEffect(() => {
    setProfile(loadProfileForDailies());
    const load = () => {
      setProfile(loadProfile());
      void history().then(setHist).catch(() => {});
    };
    const mine = () => setProfile(loadProfile());
    window.addEventListener(SCORE_EVENT, load);
    window.addEventListener(ACH_EVENT, load);
    window.addEventListener(REWARDS_EVENT, mine);
    // a link to /me/#rewards opens the sheet (the end card's "See all rewards", the Today strip's chip)
    const hash = () => location.hash === "#rewards" && setRewards(true);
    hash();
    window.addEventListener("hashchange", hash);
    return () => {
      window.removeEventListener(SCORE_EVENT, load);
      window.removeEventListener(ACH_EVENT, load);
      window.removeEventListener(REWARDS_EVENT, mine);
      window.removeEventListener("hashchange", hash);
    };
  }, []);
  useEffect(() => {
    if (!online) return;
    setProfile(loadProfile());
    void history().then(setHist).catch(() => {});
    if (user?.claimed) void ranks("week").then(setBoard).catch(() => {});
    else setBoard(null);
  }, [online, user?.claimed]);

  // today comes from the visitor's clock after load, so the page built on another day doesn't disagree with it
  const [day, setDay] = useState("");
  useEffect(() => setDay(todayKey()), []);
  const left = profile ? DAILY_IDS.filter((id) => !isDailyDone(profile, id, day)).length : DAILY_IDS.length;
  const streak = profile ? currentStreak(profile, day) : 0;
  const week = useMemo(() => (day ? lastDays(7, day) : Array.from({ length: 7 }, (_, i) => `-${i}`)), [day]);
  const dayLetter = (key: string) => {
    if (key.startsWith("-")) return "\u00a0";
    const [y, mo, d] = key.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], { weekday: "narrow" }).format(new Date(y, mo - 1, d));
  };

  // games to jump back into: recently played, with the best result next to each
  const totals = new Map((hist?.totals ?? []).map((x) => [x.game, x]));
  const jump = (recent.length ? recent : STARTERS).map(byId).filter((g): g is Game => !!g).slice(0, 8);
  const resultLine = (g: Game) => {
    const x = totals.get(g.id);
    if (!x) return null;
    if (isVs(g.id)) return x.won ? t.wins(x.won) : null;
    return x.best ? t.best(fmt(x.best)) : null;
  };

  // the badge closest to unlocking
  const nextBadge = useMemo(() => {
    if (!profile) return null;
    const ctx = achCtx(profile);
    return (
      ACHIEVEMENTS.map((a) => ({ a, pr: progressOf(a, ctx) }))
        .filter((x) => !x.pr.done)
        .sort((x, y) => y.pr.n / y.pr.of - x.pr.n / x.pr.of)[0] ?? null
    );
  }, [profile]);

  // collection: what's played, and a few untried games from the category played most
  const played = new Set(profile?.played ?? []);
  const catCount = new Map<string, number>();
  for (const id of played) {
    const c = byId(id)?.category;
    if (c) catCount.set(c, (catCount.get(c) ?? 0) + 1);
  }
  const topCat = [...catCount.entries()].sort((x, y) => y[1] - x[1])[0]?.[0];
  const untried = games.filter((g) => !played.has(g.id) && (!topCat || g.category === topCat)).slice(0, 3);
  const untriedAll = untried.length ? untried : games.filter((g) => !played.has(g.id)).slice(0, 3);

  const guest = online && user && !user.claimed;

  return (
    <div className={m.page}>
      <PageTracker page="me" locale={locale} />
      <div className={m.titleRow}>
        <h1 className={m.title}>{t.title}</h1>
        {profile && (
          <button type="button" className={rwc.rwBtn} onClick={() => setRewards(true)}>
            <span className={rwc.rwGift} aria-hidden="true">
              🎁
            </span>
            {rewardsStrings[locale].title}
            {fresh > 0 && <span className={rwc.rwDot}>{fresh}</span>}
          </button>
        )}
        {/* owners, admins and moderators: one tap to the admin (Cloudflare Access still asks for its code first) */}
        {user?.staff && (
          // eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load, so Cloudflare Access can ask for its code
          <a href="/admin/" className={m.iconBtn} aria-label={t.admin} title={t.admin}>
            <ShieldIcon />
          </a>
        )}
        <button type="button" className={m.iconBtn} onClick={() => setSettings(true)} aria-label={t.settings} title={t.settings}>
          <GearIcon />
        </button>
      </div>

      {/* a limited-time event (Holiday Event 2026: December) */}
      <EventCard locale={locale} onRewards={() => setRewards(true)} />

      {/* hello, streak and level */}
      <section className={m.hero}>
        {profile && equippedOf(profile).avatar !== "letter" ? (
          <FramedAvatar name={user?.name ?? ""} frame={equippedOf(profile).frame} avatar={equippedOf(profile).avatar} size="xl" />
        ) : (
          <Mascot mood="happy" size={72} hat={seasonHat()} />
        )}
        <div className={m.heroText}>
          <p className={m.heroSay}>
            {t.hello(user?.name ?? "…")} {streak ? t.streak(streak) : t.noStreak}
          </p>
          <p className={m.muted}>{left ? t.dailiesLeft(left) : t.dailiesDone}</p>
          <ol className={m.week} aria-hidden="true">
            {week.map((k) => {
              const done = !!profile?.dailyDays?.[k];
              return (
                <li key={k} className={done ? m.dayOn : k === day ? m.dayNow : undefined}>
                  {dayLetter(k)}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {today}

      <Shelf title={recent.length ? t.jumpBack : t.startHere}>
        <div className={m.row}>
          {jump.map((g) => {
            const line = resultLine(g);
            return (
              <Link key={g.id} href={gameHref(locale, g)} className={m.tile}>
                <span className={m.tileArt}>
                  <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                </span>
                <span className={m.tileName}>{g.name[locale]}</span>
                <span className={m.tileMeta}>
                  {line ? (
                    <>
                      {line} · <b>{t.beatIt}</b>
                    </>
                  ) : (
                    <b>{t.play} ›</b>
                  )}
                </span>
              </Link>
            );
          })}
        </div>
      </Shelf>

      <Shelf
        title={t.upNext}
        link={
          <Link href={lbHref} className={m.more}>
            {t.leaderboard} ›
          </Link>
        }
      >
        <div className={m.grid2}>
          <div className={m.box}>
            <span className={m.boxIcon} aria-hidden="true">
              {nextBadge?.a.icon ?? "🏅"}
            </span>
            <p className={m.k}>{nextBadge ? t.almostThere : ach.title}</p>
            <p className={m.v}>{nextBadge ? (ach.items[nextBadge.a.id]?.[0] ?? nextBadge.a.id) : t.allBadges}</p>
            {nextBadge && (
              <>
                <p className={m.small}>{ach.items[nextBadge.a.id]?.[1]}</p>
                <div className={m.bar}>
                  <i style={{ width: `${Math.round((nextBadge.pr.n / nextBadge.pr.of) * 100)}%`, background: "var(--ripple)" }} />
                </div>
              </>
            )}
          </div>
          <Link href={lbHref} className={m.box}>
            <span className={m.boxIcon} aria-hidden="true">
              🏆
            </span>
            <p className={m.k}>{t.thisWeek}</p>
            {board?.me ? (
              <>
                <p className={m.v}>{t.rankLine(board.me.rank)}</p>
                <p className={m.small}>{board.me.next ? t.toPass(fmt(board.me.next.value - board.me.value + 1), board.me.next.name) : t.topSpot}</p>
              </>
            ) : (
              <>
                <p className={m.v}>{t.playToRank}</p>
                <p className={m.small}>{guest ? t.guestCardBody : t.getRanked}</p>
              </>
            )}
          </Link>
        </div>
      </Shelf>

      {profile && (
        <Shelf
          title={rewardsStrings[locale].title}
          link={
            <button type="button" className={m.more} onClick={() => setRewards(true)}>
              {rewardsStrings[locale].open} ›
            </button>
          }
        >
          <RewardTrack locale={locale} profile={profile} name={user?.name ?? ""} />
          <button type="button" className={`${m.btnGhost} ${m.rwOpen}`} onClick={() => setRewards(true)}>
            🎁 {rewardsStrings[locale].open}
          </button>
        </Shelf>
      )}

      <Shelf
        title={t.collection}
        link={
          <Link href={`${localePath(locale)}#new`} className={m.more}>
            {t.allGames} ›
          </Link>
        }
      >
        <div className={m.box}>
          <p className={m.count}>
            <b>{played.size}</b> {t.triedOf(games.length)}
          </p>
          <div className={m.dots} aria-hidden="true">
            {games.map((g) => (
              <i key={g.id} className={played.has(g.id) ? m.dotOn : undefined} />
            ))}
          </div>
          {untriedAll.length > 0 && (
            <>
              <p className={m.k}>{t.notTried}</p>
              <div className={m.mini}>
                {untriedAll.map((g) => (
                  <Link key={g.id} href={gameHref(locale, g)} className={m.miniCard}>
                    <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                    <span>{g.name[locale]}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </Shelf>

      <div id="downloads" className={m.section} style={{ scrollMarginTop: "var(--header-h)" }}>
        <OfflineDownloads locale={locale} />
      </div>

      {guest && (
        <button type="button" className={m.keepSafe} onClick={prompt.show}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--splash)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span className={m.keepText}>
            <b>{t.keepSafe}</b>
            {t.keepSafeBody}
          </span>
          <span className={m.btn}>{t.save}</span>
        </button>
      )}

      <SettingsSheet
        locale={locale}
        open={settings}
        onClose={() => setSettings(false)}
        user={user}
        profile={profile}
        onProfile={setProfile}
        onSignUp={() => (setSettings(false), prompt.show())}
        onAccountChange={() => (setSettings(false), void sync())}
      />
      <RewardsSheet
        locale={locale}
        open={rewards}
        onClose={() => setRewards(false)}
        profile={profile}
        name={user?.name ?? ""}
        onProfile={setProfile}
      />
      <SignUpSheet locale={locale} open={prompt.open} onClose={prompt.later} onDone={() => (prompt.close(), void sync())} />
    </div>
  );
}
