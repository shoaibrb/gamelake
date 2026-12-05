"use client";

import { hubCommon } from "@/lib/hubs/common";
import { NoticeBell, OPEN_SETTINGS } from "./notices/NoticeBell";
import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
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
import { ALL_DAILIES, DAILY_IDS, andMask, bitOf, countBits, hasBits, orMask, currentStreak, lastDays, legacyDone, todayKey } from "@/games/shared/dailies";
import { REWARDS_EVENT, achCtx, equippedOf, levelFromXp, loadProfile, loadProfileForDailies, saveProfile, xpForLevel, type Profile } from "@/games/shared/profile";
import { CHEST_GOALS, CHEST_XP, QUESTS, QUEST_BONUS, chestReady, chestShare, claimQuest, fixPrizes, openChest, prizeReward, questDay, questProgress, weekOf, type Prize } from "@/games/shared/chest";
import { ChestOpen } from "./ChestOpen";
import { equip } from "@/games/shared/profile";
import { SHIELD_MAX, shieldsAtWork } from "@/games/shared/dailies";
import { meQuestStrings } from "@/lib/meQuestStrings";
import { accountStrings } from "@/lib/accountStrings";
import { authStart } from "@/lib/account";
import { useOfflineState, useOnline } from "@/lib/offline";
import { tierOf, type Reward, type Tier } from "@/lib/rewards";
import s from "./meStage.module.css";
import { REWARDS, levelTrack, ownedCount } from "@/lib/rewards";
import { rewardName, rewardsStrings, titleName } from "@/lib/rewardsStrings";
import { Medal, emblemFor, MEDAL_TIER } from "./Medal";
import { FramedAvatar, RewardSwatch, nameClass, titleClass } from "./Flair";
import { EventCard } from "./EventCard";
import { AwayCard, RecapCard, RivalCard, recapDue } from "./MeMore";
import { noteMonthRank } from "@/games/shared/month";
import { gameHref } from "@/lib/gameRoute";
import { GameArt } from "./GameArt";
import { PageTracker } from "./PageTracker";
import { SettingsSheet, type Section } from "./SettingsSheet";
import { RewardsSheet, lockerKindOf, type LockerKind } from "./Rewards";
import { SignUpSheet } from "./SignUpSheet";
import { SupporterBadge } from "./SupporterBadge";
import m from "./meNew.module.css";

/** Shown to someone who hasn't played anything yet. */
const STARTERS = ["solitaire", "2048", "wordguess", "chess", "minigolf", "sudoku"];
/** Rewards that can be earned (not the starters): the "40 of 55". */
/** The chest-only rewards (the chest overlay counts how many you have). */
const CHEST_ONLY = REWARDS.filter((r) => "chest" in r.unlock);
const REWARD_TOTAL = REWARDS.filter((r) => !("start" in r.unlock)).length;
const byId = (id: string) => games.find((g) => g.id === id);
const isVs = (id: string) => (vsGames as readonly string[]).includes(id);
/** A badge's medal metal: how hard it is to earn (Shoaib approved the trophy cabinet, 3 Dec 2026). */
const levelOf = (r: { unlock: object }) => ("level" in r.unlock ? (r.unlock as { level: number }).level : 0);
/** Time to the visitor's next midnight as 7:12:40. */
function clockTo(now: Date) {
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const t = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
  return `${Math.floor(t / 3600)}:${String(Math.floor((t % 3600) / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
/** Time to next Monday's midnight as "4d 7h". */
function untilMonday(now: Date) {
  const dow = (now.getDay() + 6) % 7;
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7 - dow);
  const h = Math.max(1, Math.round((end.getTime() - now.getTime()) / 3600000));
  return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : `${h}h`;
}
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
  const [setPart, setSetPart] = useState<Section | null>(null);
  // the bell's cog opens Settings straight on its notifications part
  useEffect(() => {
    const on = (e: Event) => {
      setSetPart(((e as CustomEvent).detail as Section) ?? null);
      setSettings(true);
    };
    window.addEventListener(OPEN_SETTINGS, on);
    return () => window.removeEventListener(OPEN_SETTINGS, on);
  }, []);
  const [rewards, setRewardsOpen] = useState(false);
  const [rewardsKind, setRewardsKind] = useState<LockerKind | undefined>(undefined);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [hist, setHist] = useState<History | null>(null);
  const [board, setBoard] = useState<Ranks | null>(null);
  const gameLink = (id: string) => {
    const g = games.find((x) => x.id === id);
    return g ? { href: gameHref(locale, g), name: g.name[locale] } : null;
  };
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
  if (day) for (const id of DAILY_IDS) if (!hasBits(mask, bitOf(id)) && legacyDone(id, day)) mask = orMask(mask, bitOf(id));
  const done = countBits(andMask(mask, ALL_DAILIES));
  const next = profile ? (dailies.find((it) => !hasBits(mask, bitOf(it.id))) ?? null) : null;
  const streak = profile && day ? currentStreak(profile, day) : 0;
  // the big Play button: your favourite daily not done yet, else one you've never tried, else the first not done
  const [clock, setClock] = useState<Date | null>(null);
  useEffect(() => {
    setClock(new Date());
    const id = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const undone = profile ? dailies.filter((it) => !hasBits(mask, bitOf(it.id))) : [];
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
  const charge = (at: number, prev: number) => Math.max(0, Math.min(100, Math.round(((lv.level - prev + lv.into / lv.need) / Math.max(1, at - prev)) * 100)));
  // the trophy cabinet: earned badges first, then the closest to earning
  const medals = profile
    ? ACHIEVEMENTS.map((a) => ({ a, p: progressOf(a, achCtx(profile)) }))
        .sort((x, y) => Number(y.p.done) - Number(x.p.done) || y.p.n / y.p.of - x.p.n / x.p.of)
        .slice(0, 8)
    : [];

  // places climbed this week: against the first place Me saw this week (gl-me-rank0, this device)
  const [climb, setClimb] = useState(0);
  useEffect(() => {
    const r = board?.me?.rank;
    if (!r || !board?.reset) return;
    // the best weekly place of the month, for the monthly recap
    const pr = loadProfile();
    if (noteMonthRank(pr, r)) saveProfile(pr);
    try {
      const o = JSON.parse(localStorage.getItem("gl-me-rank0") ?? "null") as { w: number; r: number } | null;
      if (o && o.w === board.reset) setClimb(o.r - r);
      else localStorage.setItem("gl-me-rank0", JSON.stringify({ w: board.reset, r }));
    } catch {
      /* storage blocked */
    }
  }, [board]);
  const guest = online && user && !user.claimed;
  const meCard = !!support.pieces?.me && !!support.pieces.page;
  const supporter = !!support.me?.active && !!support.pieces;
  const q = meQuestStrings[locale];
  const netOn = useOnline();
  const offline = useOfflineState();

  // the hero's numbers
  const nextReward = levelTrack(lv.level, 1)[0];
  const nextAt = nextReward ? levelOf(nextReward) : 0;
  let toNext = lv.need - lv.into;
  for (let l = lv.level + 1; l < nextAt; l++) toNext += xpForLevel(l);
  const nextName = nextReward ? rewardName(rw, nextReward.kind, nextReward.id, badgeNames) : "";
  const mostPlayed = recent.map(byId).find((g): g is Game => !!g && !(DAILY_IDS as readonly string[]).includes(g.id)) ?? recent.map(byId).find((g): g is Game => !!g) ?? byId("solitaire");
  const allDone = !!profile && !ctaDaily;

  // Reward Road (the approved board): the last rewards you got, then the next ones; the next one charges
  // near the end of the road there are few rewards left: more of the earned ones fill the row, so it's always 8 cards
  // the whole road, level 1 to the last reward (5 Dec 2026, Shoaib: it showed a few cards, so nobody could see what comes at
  // which level); it scrolls on every screen and opens on where you are
  const roadCards = useMemo(() => REWARDS.filter((r) => levelOf(r) > 0).sort((a, b) => levelOf(a) - levelOf(b)), []);
  const roadRef = useRef<HTMLOListElement>(null);
  const roadAt = roadCards.findIndex((r) => levelOf(r) > lv.level);
  useEffect(() => {
    const el = roadRef.current;
    const card = el?.children[Math.max(0, (roadAt < 0 ? roadCards.length : roadAt) - 1)] as HTMLElement | undefined;
    if (el && card) el.scrollLeft = Math.max(0, card.offsetLeft - el.clientWidth * 0.3);
  }, [roadAt, roadCards.length, !!profile]);
  const roadGo = (d: number) => roadRef.current?.scrollBy({ left: d * roadRef.current.clientWidth * 0.8, behavior: "smooth" });

  // today's quests and the weekly chest
  const dq = profile && day ? questDay(profile, day) : null;
  const wk = profile && day ? weekOf(profile, day) : null;
  const [paid, setPaid] = useState<{ at: string; text: string } | null>(null);
  // the chest being opened (its moment over the page): which chest and what came out
  const [opening, setOpening] = useState<{ kind: "wood" | "blue" | "red" | "gold"; got: { xp: number; gift: Reward | null; shield: boolean } } | null>(null);
  // each chest's prize is fixed the first time it is shown (kept on the profile, so it never changes that day or week)
  useEffect(() => {
    if (!day || !profile) return;
    const p = loadProfile();
    if (fixPrizes(p, day)) (saveProfile(p), setProfile(p));
  }, [day, profile]);
  const claim = (i: number) => {
    const p = loadProfile();
    const got = claimQuest(p, i, done, day);
    if (!got) return;
    saveProfile(p);
    setProfile(p);
    setOpening({ kind: (["wood", "blue", "red"] as const)[i], got });
  };
  const openWeek = () => {
    const p = loadProfile();
    const got = openChest(p, day);
    if (!got) return;
    saveProfile(p);
    setProfile(p);
    setOpening({ kind: "gold", got });
    const gname = got.gift ? rewardName(rw, got.gift.kind, got.gift.id, badgeNames) : undefined;
    setPaid({ at: "wk", text: q.chestGot(got.xp, gname) });
  };
  // how a prize looks before and after opening: its picture, name and tier
  const TIER_INK: Record<Tier, string> = { c: "#c3cad6", r: "#5ad1ff", e: "#b48cff", l: "#ffcf4a" };
  const prizeView = (pz: Prize | undefined, size: number): { art: ReactNode; label: string; tier: Tier; chest?: boolean } => {
    const r = prizeReward(pz);
    if (r)
      return { art: <RewardSwatch r={r} name={name} avatar={eq?.avatar} size={size} />, label: rewardName(rw, r.kind, r.id, badgeNames), tier: tierOf(r), chest: "chest" in r.unlock };
    if (pz === "s")
      return {
        art: (
          <svg width={40 * size} height={40 * size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6l8-3z" fill="#5ad1ff" fillOpacity=".25" stroke="#5ad1ff" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12.6 7l-3.4 5.4h3l-1 4.6 3.6-6h-3z" fill="#ffb35a" />
          </svg>
        ),
        label: q.shieldPrize,
        tier: "r",
      };
    return {
      art: <b style={{ font: `800 ${Math.round(20 * size)}px Figtree, sans-serif`, color: "#83ee80" }}>2×</b>,
      label: q.doubleXp,
      tier: "c",
    };
  };

  // streak shields
  const shields = profile?.sh ?? 0;
  const pending = profile && day ? shieldsAtWork(profile, day) : 0;
  const savedThisWeek = (profile?.shd ?? []).filter((k) => week.includes(k));
  const weekday = (key: string) => {
    const [y, mo, d] = key.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], { weekday: "long" }).format(new Date(y, mo - 1, d));
  };

  // your bests: the newest few, with when they were set and how close the last game came
  const monthName = (key: string) => {
    const [y, mo] = key.split("-").map(Number);
    return new Intl.DateTimeFormat(hreflang[locale], { month: "short" }).format(new Date(y, mo - 1, 1));
  };
  const bestRows = Object.entries(profile?.pb ?? {})
    .reverse()
    .map(([key, [at, last]]) => {
      const [gid, mode] = key.includes("-") ? [key.slice(0, key.indexOf("-")), key.slice(key.indexOf("-") + 1)] : ["minesweeper", key];
      const g = byId(gid);
      const best = profile?.bestScore[key] ?? 0;
      return g && best ? { key, g, mode, best, at, last, close: last < best && last >= best * 0.9 } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x)
    .slice(0, 3);
  const modeLabel = (mode: string) => {
    const a = accountStrings[locale];
    return mode === "easy" ? a.easy : mode === "medium" ? a.medium : mode === "hard" ? a.hard : mode === "daily" ? a.daily : "";
  };

  // a brand-new player's first steps
  const firstDaily = !!profile?.dailyLast;
  const pickedAvatar = !!eq && eq.avatar !== "letter";
  const starter = !!profile && lv.level <= 3 && !(firstDaily && pickedAvatar);

  // saved games for offline
  const savedGames = Object.entries(offline.games)
    .sort((a, b) => b[1].at - a[1].at)
    .map(([id]) => byId(id))
    .filter((g): g is Game => !!g)
    .slice(0, 4);

  const supportCard =
    meCard &&
    (supporter ? (
      <div className={`${s.panel} ${s.supCard}`} data-app-hide="">
        <span className={m.supIcon}>
          <Heart />
        </span>
        <span className={m.supText}>
          <b>{sup.thanks}</b>
          <span>{sup.meThanks}</span>
        </span>
      </div>
    ) : (
      <Link href={localePath(locale, "support/")} className={`${s.panel} ${s.supCard}`} data-app-hide="">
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

  const chestArt = (kind: "wood" | "blue" | "red" | "gold", state: "wait" | "ready" | "open") => <Chest kind={kind} state={state} />;

  return (
    <div className={`${m.page} ${s.page}`}>
      <PageTracker page="me" locale={locale} />
      <i className={s.aurora} aria-hidden="true" />

      {/* ---- the stage: you, your level, your numbers and the big Play ---- */}
      <section className={s.stage}>
        <div className={s.tools}>
          {user?.staff && (
            // eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load, so Cloudflare Access can ask for its code
            <a href="/admin/" className={s.toolBtn} aria-label={t.admin} title={t.admin}>
              <ShieldIcon />
            </a>
          )}
          {user?.username && (
            <Link href={localePath(locale, "together/")} className={`${s.toolBtn} ${m.frBtn}`} aria-label={getDictionary(locale).tabs.together} title={getDictionary(locale).tabs.together}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="9" cy="8.5" r="3.2" />
                <path d="M3 19.5c.8-3.2 3.1-5 6-5s5.2 1.8 6 5" />
                <circle cx="16.5" cy="9" r="2.6" />
                <path d="M15.6 14.6c2.6-.3 4.6 1.3 5.4 4.4" />
              </svg>
              <span className={m.frCount} aria-hidden="true" />
            </Link>
          )}
          <NoticeBell locale={locale} className={s.toolBtn} ring next={!allDone && next ? { name: next.name, href: `${next.href}#daily` } : null}
            beat={(() => {
              const nb = board?.me?.next;
              const gl = nb?.beat ? gameLink(nb.beat.game) : null;
              return nb?.beat && gl ? { who: nb.name, hat: nb.hat ?? "", game: gl.name, score: nb.beat.score, href: gl.href, key: `${nb.name}:${nb.beat.game}:${nb.beat.score}` } : null;
            })()}
          />
          <button type="button" className={s.toolBtn} onClick={() => (setSetPart(null), setSettings(true))} aria-label={t.settings} title={t.settings}>
            <GearIcon />
          </button>
        </div>

        <div className={s.stageAv}>
          <i className={s.platform} aria-hidden="true" />
          <i className={s.platRim} aria-hidden="true" />
          <button type="button" className={s.avBtn} onClick={() => setRewards(true)} aria-label={l.changeLook}>
            <i className={s.orbit} aria-hidden="true" />
            <i className={s.spark} style={{ left: -30, top: 40 }} aria-hidden="true" />
            <i className={s.spark} style={{ right: -26, top: 8, width: 12, height: 12, animationDelay: ".8s" }} aria-hidden="true" />
            <i className={s.spark} style={{ right: -40, bottom: 70, animationDelay: "1.5s" }} aria-hidden="true" />
            <i className={s.spark} style={{ left: 10, bottom: -6, width: 6, height: 6, animationDelay: ".4s" }} aria-hidden="true" />
            {eq ? <FramedAvatar name={name} frame={eq.frame} avatar={eq.avatar} size="xxl" /> : <span className={s.avBlank} />}
            <span className={s.lvBadge} style={{ "--p": `${Math.round((lv.into / lv.need) * 100)}%` } as CSSProperties}>
              <span>
                <small>{rw.level(lv.level).replace(/\d+/, "").trim() || "LV"}</small>
                <b>{lv.level}</b>
              </span>
            </span>
          </button>
        </div>

        <div className={s.stageInfo}>
          {(supporter || (eq && eq.title !== "none")) && (
            <div className={s.tags}>
              {eq && eq.title !== "none" && <span className={`${m.titlePill} ${titleClass(eq.title)}`}>{titleName(locale, eq.title, badgeNames)}</span>}
              <SupporterBadge sup={supporter} locale={locale} />
            </div>
          )}
          <h1 className={`${s.name} ${eq ? nameClass(eq.frame) : ""}`}>{name || " "}</h1>
          <div className={s.xp}>
            <div className={s.xpTop}>
              <span>
                {fmt(lv.into)} <em>/ {fmt(lv.need)} XP</em>
              </span>
              {nextReward && (
                <span className={s.xpNext}>
                  <span className={s.wideTxt}>{q.xpTo(fmt(toNext), nextName)}</span>
                  <span className={s.phoneTxt}>{q.xpToShort(fmt(toNext), nextName)}</span>
                </span>
              )}
            </div>
            <div className={s.xpBar} role="progressbar" aria-valuemin={0} aria-valuemax={lv.need} aria-valuenow={lv.into} aria-label={rw.level(lv.level)}>
              <i style={{ width: `${Math.max(2, Math.round((lv.into / lv.need) * 100))}%` }} />
            </div>
          </div>
          <div className={s.chips}>
            <span className={`${s.chip} ${s.chipFire}`}>
              <Flame />
              <span>
                <b>{q.days(streak)}</b>
                <small>{profile?.dailyBestStreak ? q.streakBest(profile.dailyBestStreak) : q.streak}</small>
              </span>
            </span>
            <Link href={localePath(locale, "leaderboard/")} className={`${s.chip} ${s.chipRank}`}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.6" aria-hidden="true">
                <path d="M4 16l6-6 4 4 6-8M14 6h6v6" />
              </svg>
              <span>
                <b>{board?.me ? `#${fmt(board.me.rank)}` : "–"}</b>
                <small>{board?.me ? (climb ? `${q.thisWeek} · ${climb > 0 ? "▲" : "▼"}${fmt(Math.abs(climb))}` : q.thisWeek) : t.playToRank}</small>
              </span>
            </Link>
            <Link href={`${localePath(locale, "leaderboard/")}#badges`} className={`${s.chip} ${s.chipCup}`}>
              <Cup />
              <span>
                <b>
                  {achDone}
                  <em>/{ACHIEVEMENTS.length}</em>
                </b>
                <small>{q.trophies}</small>
              </span>
            </Link>
          </div>
          {profile && (
            <div className={s.goRow}>
              {ctaDaily ? (
                <Link href={`${ctaDaily.href}#daily`} className={s.go} data-risk={atRisk || undefined}>
                  <span>{atRisk ? l.keepStreak(streak) : l.playToday(ctaDaily.name)}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </Link>
              ) : (
                mostPlayed && (
                  <Link href={gameHref(locale, mostPlayed)} className={s.go}>
                    <span>{q.playGame(mostPlayed.name[locale])}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 4l13 8-13 8z" />
                    </svg>
                  </Link>
                )
              )}
              <Link href={hubHref} className={s.dots}>
                <span aria-hidden="true">
                  {DAILY_IDS.map((id, i) => (
                    <i key={id} data-on={i < done || undefined} />
                  ))}
                </span>
                <small>{q.dailiesLine(done, DAILY_IDS.length, clock ? untilMidnight(clock) : "…")}</small>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* offline: what still works */}
      {!netOn && (
        <section className={`${s.panel} ${s.offline}`}>
          <p className={s.ban}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M2 8a15 15 0 0120 0M5 12a10 10 0 0114 0M8.5 15.5a5 5 0 017 0M3 3l18 18" />
            </svg>
            {q.offline}
          </p>
          {savedGames.length ? (
            savedGames.map((g) => (
              <div key={g.id} className={s.mini}>
                <p>{g.name[locale]}</p>
                <Link href={gameHref(locale, g)} className={`${s.btn} ${s.btnP} ${s.sm}`}>
                  {q.play}
                </Link>
              </div>
            ))
          ) : (
            <p className={s.note}>{q.offlineNone}</p>
          )}
          <p className={s.note}>{q.offlineNote}</p>
        </section>
      )}

      {/* a guest: keep it all with an account */}
      {guest && netOn && (
        <section className={`${s.panel} ${s.guest}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src="/icon.svg" alt="" width={52} height={52} />
          <div className={s.guestText}>
            <h2 className={s.ttl}>{q.guestTitle}</h2>
            <p className={s.pm}>{q.guestBody(lv.level)}</p>
          </div>
          <div className={s.guestBtns}>
            <button type="button" className={`${s.btn} ${s.google}`} onClick={() => void authStart("google").catch(() => prompt.show())}>
              {q.google}
            </button>
            <button type="button" className={`${s.btn} ${s.discord}`} onClick={() => void authStart("discord").catch(() => prompt.show())}>
              {q.discord}
            </button>
            <button type="button" className={`${s.btn} ${s.btnO}`} onClick={prompt.show}>
              {q.userPass}
            </button>
          </div>
        </section>
      )}

      {/* ---- last month as a story card (the 1st to the 7th) ---- */}
      {profile?.mp && clock && eq && recapDue(profile.mp, clock) && <RecapCard locale={locale} mp={profile.mp} name={name} avatar={eq.avatar} frame={eq.frame} />}

      {/* ---- Reward Road ---- */}
      {profile && roadCards.length > 0 && (
        <section id="road" className={`${s.panel} ${s.roadPanel}`}>
          <div className={s.head}>
            <h2 className={s.h2}>{l.road}</h2>
            <button type="button" className={s.headLink} onClick={() => setRewards(true)}>
              {q.allRewards(REWARD_TOTAL)}
              {fresh > 0 && <span className={m.dot}>{fresh > 9 ? "9+" : fresh}</span>}
            </button>
          </div>
          <div className={s.roadWrap}>
          <button type="button" className={`${s.roadAr} ${s.roadArL}`} aria-label={hubCommon[locale].back} onClick={() => roadGo(-1)}>
            ‹
          </button>
          <ol className={s.road} ref={roadRef}>
            {roadCards.map((r, i) => {
              const at = levelOf(r);
              const lit = at <= lv.level;
              const cur = lit && i === roadCards.findLastIndex((x) => levelOf(x) <= lv.level) && at === lv.level;
              const isNext = !lit && (i === 0 || levelOf(roadCards[i - 1]) <= lv.level);
              const prev = i === 0 ? 1 : levelOf(roadCards[i - 1]);
              const pct = isNext ? charge(at, Math.min(prev, lv.level)) : 0;
              const state = lit ? "lit" : isNext ? "charge" : "off";
              return (
                <li key={`${r.kind}-${r.id}`} className={s.rcol}>
                  {i < roadCards.length - 1 && <i className={s.seg} data-lit={lit || undefined} aria-hidden="true" />}
                  <button
                    type="button"
                    className={s.rc}
                    data-state={state}
                    data-tier={r.tier}
                    style={{ "--pp": `${pct}%` } as CSSProperties}
                    onClick={() => (setRewardsKind(lockerKindOf(r.kind)), setRewards(true))}
                    aria-label={`${rewardName(rw, r.kind, r.id, badgeNames)}, ${rw.level(at)}`}
                  >
                    <span className={s.rcin}>
                      {state === "charge" && <i className={s.rcfill} aria-hidden="true" />}
                      <span className={s.rctier} style={cur ? { visibility: "hidden" } : undefined}>
                        {rw.tiers[r.tier ?? "c"]}
                      </span>
                      <span className={s.rcart} aria-hidden="true">
                        <RewardSwatch r={r} name={name} avatar={eq?.avatar} size={1.3} />
                      </span>
                      <b className={s.rcname}>{rewardName(rw, r.kind, r.id, badgeNames)}</b>
                      <small className={s.rckind}>{q.kind[r.kind]}</small>
                      {cur && <span className={s.newb}>NEW</span>}
                      {state === "lit" && !cur && <span className={s.tick} aria-hidden="true">✓</span>}
                      {state === "off" && (
                        <span className={s.lock} aria-hidden="true">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M7 10V8a5 5 0 0110 0v2h1v11H6V10zm2 0h6V8a3 3 0 00-6 0z" />
                          </svg>
                        </span>
                      )}
                    </span>
                  </button>
                  <span className={s.pill} data-state={cur ? "cur" : state}>
                    {cur ? q.you(at) : state === "charge" ? `Lv ${at} · ${pct}%` : `Lv ${at}`}
                  </span>
                </li>
              );
            })}
          </ol>
          <button type="button" className={`${s.roadAr} ${s.roadArR}`} aria-label={hubCommon[locale].more} onClick={() => roadGo(1)}>
            ›
          </button>
          </div>
        </section>
      )}

      <div className={s.cols}>
        <div className={s.colL}>
          {profile && (
            <AwayCard
              locale={locale}
              board={board}
              reward={nextReward && toNext <= lv.need ? { name: nextName, xp: toNext } : null}
              onRoad={() => document.getElementById("road")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className={s.oA}
            />
          )}
          {starter && (
            <section className={`${s.panel} ${s.o0}`}>
              <h2 className={s.h3}>{q.starter}</h2>
              <div className={s.mini}>
                <p data-done={firstDaily || undefined}>{q.firstDaily}</p>
                {firstDaily ? (
                  <b data-ok="">✓</b>
                ) : (
                  <Link href={ctaDaily ? `${ctaDaily.href}#daily` : hubHref} className={`${s.btn} ${s.btnP} ${s.sm}`}>
                    {q.play}
                  </Link>
                )}
              </div>
              <div className={s.mini}>
                <p data-done={pickedAvatar || undefined}>{q.pickAvatar}</p>
                {pickedAvatar ? (
                  <b data-ok="">✓</b>
                ) : (
                  <button type="button" className={`${s.btn} ${s.btnG} ${s.sm}`} onClick={() => setRewards(true)}>
                    {q.choose}
                  </button>
                )}
              </div>
            </section>
          )}

          {/* ---- today's quests ---- */}
          {dq && (
            <section className={`${s.panel} ${s.o2} ${s.featured}`}>
              <div className={s.head}>
                <h2 className={s.h2}>{q.quests}</h2>
                <span className={s.headRight}>{clock ? q.freshIn(clockTo(clock)) : ""}</span>
              </div>
              <div className={s.quests}>
                {QUESTS.map((x, i) => {
                  const n = questProgress(dq, i, done);
                  const ok = n >= x.of;
                  const got = !!(dq.c & (1 << i));
                  const kind = (["wood", "blue", "red"] as const)[i];
                  const pv = prizeView(dq.p?.[i], 0.48);
                  return (
                    <div key={x.id} className={s.quest} data-ready={(ok && !got) || undefined} data-got={got || undefined}>
                      <span className={s.qIcon} data-k={x.id} aria-hidden="true">
                        <QuestIcon id={x.id} />
                      </span>
                      <div className={s.qBody}>
                        <p>{i === 0 ? q.q[0](x.of) : (q.q[i] as string)}</p>
                        <span className={s.qPrize} style={{ ["--tc" as string]: TIER_INK[pv.tier] }}>
                          {q.inside} <b>{pv.label}</b>
                          {pv.chest && <em className={s.qOnly}> · {rw.chestOnly}</em>}
                        </span>
                        <div className={s.qBar}>
                          <span>
                            <i style={{ width: `${Math.max(4, Math.round((n / x.of) * 100))}%` }} data-k={x.id} />
                          </span>
                          <b>
                            {n}/{x.of}
                          </b>
                        </div>
                      </div>
                      <button type="button" className={s.qChest} disabled={!ok || got} onClick={() => claim(i)} aria-label={`${q.open}: ${pv.label}, +${x.xp} XP`}>
                        <span className={s.qPeek} data-t={pv.tier} style={{ ["--tc" as string]: TIER_INK[pv.tier] }} aria-hidden="true">
                          {pv.art}
                        </span>
                        {chestArt(kind, got ? "open" : ok ? "ready" : "wait")}
                        <small>+{x.xp} XP</small>
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className={s.qFoot}>{dq.x ? q.questsDone : q.questBonus(QUEST_BONUS)}</p>
            </section>
          )}

          {/* ---- the weekly chest ---- */}
          {wk && clock && (
            <section className={`${s.panel} ${s.o3} ${chestReady(wk) && !wk.c ? s.goldPanel : ""}`}>
              <div className={s.head}>
                <h2 className={s.h3}>{q.chest}</h2>
                <span className={s.headRight}>{q.resets(untilMonday(clock))}</span>
              </div>
              {([
                [q.wk[0](CHEST_GOALS.o), wk.o, CHEST_GOALS.o],
                [q.wk[1](CHEST_GOALS.n), wk.n, CHEST_GOALS.n],
                [q.wk[2](CHEST_GOALS.d), wk.d, CHEST_GOALS.d],
              ] as const).map(([label, n, of]) => (
                <div key={label} className={s.mini}>
                  <p>{label}</p>
                  <b data-ok={n >= of || undefined}>
                    {Math.min(n, of)}/{of}
                    {n >= of ? " ✓" : ""}
                  </b>
                </div>
              ))}
              <div className={s.chg}>
                <i style={{ width: `${Math.round(chestShare(wk) * 100)}%` }} />
                <span>{q.chestPct(Math.round(chestShare(wk) * 100))}</span>
              </div>
              {!wk.c && wk.p && (() => {
                const pv = prizeView(wk.p, 0.62);
                return (
                  <p className={s.wkPrize} style={{ ["--tc" as string]: TIER_INK[pv.tier] }}>
                    <span className={s.wkPrizeArt} aria-hidden="true">{pv.art}</span>
                    <span>
                      {q.inside} <b>{pv.label}</b>
                      {pv.chest && <em className={s.qOnly}> · {rw.chestOnly}</em>}
                      <small>+{CHEST_XP} XP</small>
                    </span>
                  </p>
                );
              })()}
              {chestReady(wk) && !wk.c ? (
                <button type="button" className={`${s.btn} ${s.btnGold}`} onClick={openWeek}>
                  {chestArt("gold", "ready")}
                  {q.chestOpen}
                </button>
              ) : wk.c ? (
                <p className={s.note}>{paid?.at === "wk" ? `${paid.text} · ` : ""}{q.chestDone}</p>
              ) : (
                <p className={s.note}>{q.chestNote(CHEST_XP)}</p>
              )}
            </section>
          )}

        </div>

        <div className={s.colR}>
          {/* ---- today: streak, the week, shields ---- */}
          <section className={`${s.panel} ${s.o1}`} aria-label={strip.today}>
            {allDone ? (
              <>
                <p className={s.cap}>{strip.today}</p>
                <h2 className={s.ttl}>{q.sweep}</h2>
                <p className={s.pm}>
                  {profile?.she === day ? q.sweepShield : shields >= SHIELD_MAX ? q.sweepFull : ""} {q.newIn}
                </p>
                <p className={s.big}>{clock ? clockTo(clock) : " "}</p>
              </>
            ) : (
              <>
                <div className={s.head}>
                  <h2 className={s.ttl}>{strip.today}</h2>
                  <span className={s.streakTag}>
                    <Flame small />
                    {streak ? strip.streak(streak) : l.noStreak}
                  </span>
                </div>
                <p className={s.pm}>{l.dailiesOf(done, DAILY_IDS.length)}</p>
              </>
            )}
            <ol className={s.days} aria-hidden="true">
              {week.map((k) => {
                const on = !!profile?.dailyDays?.[k];
                const saved = (profile?.shd ?? []).includes(k);
                return (
                  <li key={k} data-on={on || undefined} data-sh={(!on && saved) || undefined} data-now={k === day || undefined}>
                    {dayLetter(k)}
                  </li>
                );
              })}
            </ol>
            <div className={s.shieldBox}>
              <span className={s.shieldIcons} aria-hidden="true">
                {Array.from({ length: SHIELD_MAX }, (_, i) => (
                  <ShieldArt key={i} on={i < shields} />
                ))}
              </span>
              <p>
                <b>{q.shields(shields)}</b> {shields > 0 ? q.shieldUse : ""} {pending ? q.savesToday : savedThisWeek.length ? q.savedBy(weekday(savedThisWeek[savedThisWeek.length - 1])) : ""}
              </p>
            </div>
            <p className={s.note}>{q.shieldNote(DAILY_IDS.length)}</p>
            {!allDone && next && (
              <Link href={`${next.href}#daily`} className={s.nextDaily}>
                <span className={s.nextCover} aria-hidden="true">
                  {next.cover && (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                    <img src={next.cover} alt="" width={44} height={44} decoding="async" />
                  )}
                </span>
                <span>
                  <small>{l.nextDaily}</small>
                  <b>{next.name}</b>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </Link>
            )}
          </section>

          {/* ---- this week's rival ---- */}
          {profile && eq && user?.claimed && online && netOn && (
            <RivalCard
              locale={locale}
              board={board}
              onlineGames={profile.counts?.on ?? 0}
              you={{ name, frame: eq.frame, avatar: eq.avatar }}
              play={mostPlayed ? { href: gameHref(locale, mostPlayed), name: mostPlayed.name[locale] } : null}
              beatLink={gameLink}
              className={s.o3}
            />
          )}

          {/* ---- the trophy cabinet ---- */}
          {medals.length > 0 && (
            <section className={`${s.panel} ${s.o4}`}>
              <div className={s.head}>
                <h2 className={s.h3}>{l.trophies}</h2>
                <Link href={`${localePath(locale, "leaderboard/")}#badges`} className={s.headLink}>
                  {achDone} / {ACHIEVEMENTS.length}
                </Link>
              </div>
              <ul className={s.shelf}>
                {medals.slice(0, 5).map(({ a, p }) => (
                  <li key={a.id} title={badgeNames[a.id]?.[1]}>
                    <Medal tier={MEDAL_TIER[a.id] ?? "c"} emblem={emblemFor(a.id)} locked={!p.done} size={58} />
                    <b>{badgeNames[a.id]?.[0] ?? a.id}</b>
                  </li>
                ))}
              </ul>
              {(() => {
                const nx = medals.find((x) => !x.p.done);
                return nx ? <p className={s.pm}>{q.next(badgeNames[nx.a.id]?.[0] ?? nx.a.id, nx.p.n, nx.p.of)}</p> : null;
              })()}
            </section>
          )}

          {/* ---- your bests ---- */}
          {bestRows.length > 0 && (
            <section className={`${s.panel} ${s.o5}`}>
              <h2 className={s.h3}>{q.bests}</h2>
              <p className={s.pm}>{q.bestsSub}</p>
              {bestRows.map((b) => (
                <Link key={b.key} href={gameHref(locale, b.g)} className={s.mini} data-close={b.close || undefined}>
                  <p>
                    {b.g.name[locale]}
                    {modeLabel(b.mode) ? ` · ${modeLabel(b.mode)}` : ""}
                  </p>
                  <b>{fmt(b.best)}</b>
                  <span className={s.bchip} data-k={b.close ? "close" : b.at && week.includes(b.at) ? "week" : "since"}>
                    {b.close ? q.lastGame(fmt(b.last)) : b.at && week.includes(b.at) ? q.bestThisWeek : b.at ? q.bestSince(monthName(b.at)) : q.lastGame(fmt(b.last))}
                  </span>
                </Link>
              ))}
            </section>
          )}
        </div>
      </div>

      {/* a limited-time event (Holiday Event 2026: December) */}
      <div className={s.full}>
        <EventCard locale={locale} onRewards={() => setRewards(true)} compact />
      </div>

      <section className={s.full}>
        <div className={s.head}>
          <h2 className={s.h3}>{recent.length ? t.jumpBack : t.startHere}</h2>
        </div>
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

      {fresh5.length > 0 && (
        <section className={`${s.full} ${m.wideOnly}`}>
          <div className={s.head}>
            <h2 className={s.h3}>{l.trySomething}</h2>
            <Link href={`${localePath(locale)}#new`} className={s.headLink}>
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

      {supportCard && <div className={s.full}>{supportCard}</div>}

      {opening &&
        (() => {
          const g = opening.got;
          const pv = g.gift ? prizeView(`${g.gift.kind}:${g.gift.id}`, 1) : g.shield ? prizeView("s", 1.6) : prizeView("x", 1.6);
          const wearable = g.gift;
          return (
            <ChestOpen
              chest={(st) => chestArt(opening.kind, st)}
              prize={pv.art}
              label={pv.label}
              sub={pv.chest ? `${rw.chestOnly} ${CHEST_ONLY.filter((r) => profile?.ach?.[`gift:${r.kind}:${r.id}`]).length}/${CHEST_ONLY.length} · +${g.xp} XP` : `+${g.xp} XP`}
              tier={pv.tier}
              youGot={q.youGot}
              collect={q.collect}
              wear={wearable ? { label: rw.use, on: () => setProfile(equip(wearable.kind, wearable.id)) } : undefined}
              onClose={() => setOpening(null)}
            />
          );
        })()}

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
        section={setPart}
      />
      <RewardsSheet locale={locale} open={rewards} initial={rewardsKind} onClose={() => (setRewards(false), setRewardsKind(undefined))} profile={profile} name={name} onProfile={setProfile} />
      <SignUpSheet locale={locale} open={prompt.open} onClose={prompt.later} onDone={() => (prompt.close(), void sync())} />
    </div>
  );
}

function Flame({ small }: { small?: boolean }) {
  return (
    <svg width={small ? 16 : 30} height={small ? 18 : 34} viewBox="0 0 24 28" aria-hidden="true" className={small ? undefined : s.flick}>
      <path d="M12 1c1 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 5 3 5-2-5 0-9 1-13z" fill="#ff6b2c" />
      <path d="M12 13c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1 1 2 2 2-1-2 0-4 0-6z" fill="#ffd166" />
    </svg>
  );
}
function Cup() {
  return (
    <svg width="30" height="32" viewBox="0 0 30 32" aria-hidden="true">
      <defs>
        <linearGradient id="me-gb" x1="0" x2="1">
          <stop offset="0" stopColor="#8a5a08" />
          <stop offset=".3" stopColor="#ffe48a" />
          <stop offset=".6" stopColor="#e0a020" />
          <stop offset="1" stopColor="#7a4c06" />
        </linearGradient>
        <radialGradient id="me-gold" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff6c9" />
          <stop offset=".35" stopColor="#ffd35a" />
          <stop offset=".75" stopColor="#d18f12" />
          <stop offset="1" stopColor="#6e4204" />
        </radialGradient>
      </defs>
      <path d="M6 6C1 6 1 14 8 15" stroke="url(#me-gb)" strokeWidth="2.4" fill="none" />
      <path d="M24 6C29 6 29 14 22 15" stroke="url(#me-gb)" strokeWidth="2.4" fill="none" />
      <path d="M6 3H24V10A9 9 0 0 1 6 10Z" fill="url(#me-gold)" />
      <path d="M9 6Q9 12 13 15" stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" fill="none" />
      <rect x="13" y="18" width="4" height="5" fill="url(#me-gb)" />
      <rect x="8" y="23" width="14" height="5" rx="1.5" fill="url(#me-gb)" />
      <rect x="8" y="27" width="14" height="2" fill="#5e3a04" />
    </svg>
  );
}
function ShieldArt({ on }: { on: boolean }) {
  return (
    <svg width="28" height="32" viewBox="0 0 30 34" aria-hidden="true" style={{ opacity: on ? 1 : 0.28 }}>
      <defs>
        <linearGradient id="me-shg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d4f4ff" />
          <stop offset=".5" stopColor="#3b8bff" />
          <stop offset="1" stopColor="#123a85" />
        </linearGradient>
      </defs>
      <path d="M15 1l13 5v10c0 9-6 14-13 17C8 30 2 25 2 16V6z" fill={on ? "url(#me-shg)" : "#1a2438"} stroke={on ? "#9fe8ff" : "#3a4a66"} strokeWidth="1.2" />
      {on && <path d="M15 6l8 3v7c0 5-3 9-8 11" stroke="#fff" strokeOpacity=".55" strokeWidth="2" fill="none" />}
    </svg>
  );
}
function QuestIcon({ id }: { id: string }) {
  const p =
    id === "d"
      ? "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5M8 14l2.5 2.5L16 13"
      : id === "o"
        ? "M5 19L19 5M14 5h5v5M9 15l-4 4M5 5l14 14M10 5H5v5"
        : "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3";
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={p} />
    </svg>
  );
}
const CHEST_COL = {
  wood: ["#b8763a", "#5e300e", "#e09a52", "#8a4a18"],
  blue: ["#3f74d8", "#132a63", "#6b9cff", "#22449a"],
  red: ["#c8452c", "#55170a", "#f06a45", "#8c2a12"],
  gold: ["#e0a020", "#7a4c06", "#ffe48a", "#c78a00"],
};
/** The quest and weekly chests, drawn like the approved board's (wood, blue, red, gold). */
function Chest({ kind, state }: { kind: keyof typeof CHEST_COL; state: "wait" | "ready" | "open" }) {
  const [w0, w1, l0, l1] = CHEST_COL[kind];
  const id = `ch-${kind}`;
  return (
    <svg width="56" height="50" viewBox="0 0 72 64" aria-hidden="true" className={state === "ready" ? s.wig : undefined} style={{ overflow: "visible", opacity: state === "open" ? 0.55 : 1 }}>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={w0} />
          <stop offset="1" stopColor={w1} />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={l0} />
          <stop offset="1" stopColor={l1} />
        </linearGradient>
        <linearGradient id="ch-band" x1="0" x2="1">
          <stop offset="0" stopColor="#8a5a08" />
          <stop offset=".3" stopColor="#ffe48a" />
          <stop offset=".6" stopColor="#e0a020" />
          <stop offset="1" stopColor="#7a4c06" />
        </linearGradient>
        <radialGradient id="ch-glow">
          <stop offset="0" stopColor="#ffd166" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>
      {state === "ready" && <circle cx="36" cy="32" r="34" fill="url(#ch-glow)" />}
      <ellipse cx="37" cy="58" rx="29" ry="4" fill="#000" opacity=".55" />
      <rect x="8" y="30" width="50" height="25" rx="3" fill={`url(#${id}w)`} />
      <path d="M58 30L66 25V49L58 55Z" fill={`url(#${id}w)`} />
      <path d="M58 30L66 25V49L58 55Z" fill="#000" opacity=".38" />
      <path d="M9 38.5H57M9 46.5H57" stroke="#000" strokeOpacity=".28" />
      <g transform={state === "open" ? "translate(0 -10) rotate(-14 8 30)" : undefined}>
        <path d="M8 30V24Q8 10 33 10Q58 10 58 24V30Z" fill={`url(#${id}l)`} />
        <path d="M58 30V24Q58 10 33 10L41 5Q66 5 66 19V25Z" fill={`url(#${id}l)`} />
        <path d="M58 30V24Q58 10 33 10L41 5Q66 5 66 19V25Z" fill="#000" opacity=".3" />
        <path d="M14 23Q16 14.5 30 13.2" stroke="#fff" strokeOpacity=".5" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <rect x="15" y="14.5" width="5" height="15.5" fill="url(#ch-band)" />
        <rect x="46" y="14.5" width="5" height="15.5" fill="url(#ch-band)" />
      </g>
      <rect x="15" y="30" width="5" height="25" fill="url(#ch-band)" />
      <rect x="46" y="30" width="5" height="25" fill="url(#ch-band)" />
      <rect x="7" y="27.5" width="52" height="5" rx="1.5" fill="url(#ch-band)" />
      <rect x="27.5" y="24.5" width="11" height="14" rx="2.5" fill="url(#ch-band)" stroke="#5e3a04" strokeWidth=".9" />
      <circle cx="33" cy="30" r="2" fill="#2a1a04" />
    </svg>
  );
}
