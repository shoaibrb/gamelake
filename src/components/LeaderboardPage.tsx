"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ACCOUNT_EVENT,
  SCORE_EVENT,
  countryRanks,
  hasBoards,
  history as playHistory,
  league,
  leaderboard,
  leagueFriends,
  leagueHall,
  nudgeFriend,
  ranks,
  vsGames,
  type Board,
  type CountryRanks,
  type Hall,
  type History,
  type League,
  type LeagueFriend,
  type Ranks,
} from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { boardWords } from "@/lib/boardWords";
import { games } from "@/lib/games";
import { gameHref } from "@/lib/gameRoute";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { dailyHubPath } from "@/lib/dailyRoute";
import { useAccount, useSignupPrompt } from "@/lib/useAccount";
import { useRecent } from "@/lib/recent";
import { REWARDS_EVENT, equippedOf, loadProfile, type Profile } from "@/games/shared/profile";
import { DAILY_BITS, DAILY_IDS, isDailyDone, todayKey } from "@/games/shared/dailies";
import { isTableGame } from "@/games/shared/tableProtocol";
import { BOARD_TABS, NO_ONLINE_BOARD } from "@/lib/boardModes";
import { flairCode, parseFlair } from "@/lib/rewards";
import { LEAGUE_NAMES, PLACE } from "@/lib/leagueNames";
import { fill, leagueStrings, type LeagueWords } from "@/lib/leagueStrings";
import { meStrings } from "@/lib/meStrings";
import { FramedAvatar, frameOf } from "./Flair";
import { Leaderboard } from "./Leaderboard";
import { AchievementsGrid } from "./AchievementsGrid";
import { PageTracker } from "./PageTracker";
import { SignUpSheet } from "./SignUpSheet";
import { Sheet } from "./Sheet";
import { LeagueBadge } from "./leaderboard/LeagueBadge";
import { LEAGUE_INK } from "./leaderboard/leagueKeys";
import { LeaguePodium, type PodiumPlace } from "./leaderboard/LeaguePodium";
import s from "./leaderboard/lb.module.css";

type Tab = "league" | "everyone" | "friends" | "countries" | "crowns" | "hof";
const TABS: Tab[] = ["league", "everyone", "friends", "countries", "crowns", "hof"];
const SEEN = "gl-lb-seen";

function Icon({ d, size = 16, color = "currentColor" }: { d: string; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const I = {
  up: "M12 19V5M5 12l7-7 7 7",
  down: "M12 5v14M5 12l7 7 7-7",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  users: "M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 21h8M9 17h6",
  pillar: "M4 20h16M6 20V9M18 20V9M10 20V9M14 20V9M3 9l9-5 9 5z",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  swords: "M14.5 3.5h6v6L10 20l-6-6zM7 17l-3 3",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  play: "M7 4l13 8-13 8z",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
};

function Flag({ cc, name }: { cc: string | null; name?: string }) {
  if (!cc) return null;
  // eslint-disable-next-line @next/next/no-img-element -- static export
  return <img className={s.flag} src={`/flags/${cc.toLowerCase()}.svg`} alt={name ?? ""} width={17} height={13} loading="lazy" />;
}

function Move({ m }: { m: number | null }) {
  if (m === null) return <span className={`${s.mv} ${s.eq}`}>–</span>;
  if (m > 0)
    return (
      <span className={`${s.mv} ${s.up}`}>
        <Icon d={I.up} size={11} />
        {m}
      </span>
    );
  if (m < 0)
    return (
      <span className={`${s.mv} ${s.dn}`}>
        <Icon d={I.down} size={11} />
        {-m}
      </span>
    );
  return <span className={`${s.mv} ${s.eq}`}>–</span>;
}

function Days({ bits }: { bits: number }) {
  return (
    <span className={s.days} aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((d) => (
        <i key={d} className={bits & (1 << d) ? s.on : undefined} />
      ))}
    </span>
  );
}

/** The ISO week number of a Monday (YYYY-MM-DD) and its days, for the kicker ("Week 49 · Dec 1–7"). */
function weekLabel(wk: string, locale: Locale) {
  const d = new Date(`${wk}T00:00:00Z`);
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 3));
  const jan4 = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  const n = 1 + Math.round(((t.getTime() - jan4.getTime()) / 86_400_000 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
  const end = new Date(d.getTime() + 6 * 86_400_000);
  let range = "";
  try {
    range = new Intl.DateTimeFormat(hreflang[locale], { month: "short", day: "numeric", timeZone: "UTC" }).formatRange(d, end);
  } catch {
    range = `${wk}`;
  }
  return { n, range };
}

/** The board a game's crown is held on: the same first tab the game's own leaderboard opens on. */
function mainMode(game: string) {
  const vs = (vsGames as readonly string[]).includes(game);
  const tabs = [...(BOARD_TABS[game] ?? [{ id: "easy" }, { id: "medium" }, { id: "hard" }, ...((DAILY_BITS as readonly string[]).includes(game) ? [{ id: "daily" }] : [])]), ...(isTableGame(game) && !NO_ONLINE_BOARD.has(game) ? [{ id: "online" }] : [])];
  const ids = tabs.map((b) => b.id);
  return vs && ids.includes("hard") ? "hard" : ids.includes("medium") ? "medium" : (ids[0] ?? "medium");
}

const CROWN_FALLBACK = ["sudoku", "2048", "minesweeper", "wordguess", "blockpuzzle", "chess"];

export function LeaderboardPage({ locale }: { locale: Locale }) {
  const t = leagueStrings[locale];
  const a = accountStrings[locale];
  const names = LEAGUE_NAMES[locale];
  const words = boardWords(locale);
  const fmt = useCallback((v: number) => v.toLocaleString(hreflang[locale]), [locale]);
  const regions = useMemo(() => {
    try {
      return new Intl.DisplayNames([hreflang[locale]], { type: "region" });
    } catch {
      return null;
    }
  }, [locale]);
  const country = (cc: string) => regions?.of(cc) ?? cc;

  const { user, online, sync } = useAccount();
  const prompt = useSignupPrompt(user, online);
  const claimed = !!user?.claimed;
  const [tab, setTab] = useState<Tab>("league");
  const [lg, setLg] = useState<League | null>(null);
  const [lgState, setLgState] = useState<"loading" | "ok" | "offline">("loading");
  const [profile, setProfile] = useState<Profile | null>(null);
  // 0 until the page is in the browser: the clock and the week's dates never differ from the server's copy
  const [now, setNow] = useState(0);
  const [moves, setMoves] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<{ name: string; rank: number; by: number; hat: string } | null>(null);

  // the hash picks a tab (#everyone …); #badges still opens the trophies below
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1) as Tab;
      if (TABS.includes(h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const go = (x: Tab) => {
    setTab(x);
    history.replaceState(null, "", x === "league" ? location.pathname : `#${x}`);
  };

  const loadLeague = useCallback(() => {
    if (!online || !claimed) return;
    league()
      .then((r) => {
        setLg(r);
        setLgState("ok");
        if (r.won?.length) void sync();
      })
      .catch(() => setLgState("offline"));
  }, [online, claimed, sync]);
  useEffect(() => {
    if (online === null) return;
    if (!online) return setLgState("offline");
    loadLeague();
    window.addEventListener(SCORE_EVENT, loadLeague);
    window.addEventListener(ACCOUNT_EVENT, loadLeague);
    return () => {
      window.removeEventListener(SCORE_EVENT, loadLeague);
      window.removeEventListener(ACCOUNT_EVENT, loadLeague);
    };
  }, [online, user?.claimed, loadLeague]);

  useEffect(() => {
    const p = () => setProfile(loadProfile());
    p();
    setNow(Date.now());
    window.addEventListener(REWARDS_EVENT, p);
    const tick = setInterval(() => document.visibilityState === "visible" && setNow(Date.now()), 1000);
    return () => {
      window.removeEventListener(REWARDS_EVENT, p);
      clearInterval(tick);
    };
  }, []);

  // ↑ / ↓ beside each name: places moved since this browser last looked at the group (this week)
  useEffect(() => {
    if (!lg?.rows.length) return;
    let seen: { week: string; ranks: Record<string, number> } | null = null;
    try {
      seen = JSON.parse(localStorage.getItem(SEEN) ?? "null");
    } catch {
      seen = null;
    }
    const before = seen?.week === lg.week ? seen.ranks : null;
    const m: Record<string, number> = {};
    let best: { name: string; rank: number; by: number; hat: string } | null = null;
    for (const r of lg.rows) {
      const was = before?.[r.key];
      if (was === undefined) continue;
      m[r.key] = was - r.rank;
      if (!r.me && was - r.rank > 0 && (!best || was - r.rank > best.by)) best = { name: r.name, rank: r.rank, by: was - r.rank, hat: r.hat };
    }
    setMoves(m);
    setToast(best);
    const id = setTimeout(() => {
      try {
        localStorage.setItem(SEEN, JSON.stringify({ week: lg.week, ranks: Object.fromEntries(lg.rows.map((r) => [r.key, r.rank])) }));
      } catch {
        /* storage blocked */
      }
    }, 2500);
    return () => clearTimeout(id);
  }, [lg]);

  const myFlair = profile ? flairCode(equippedOf(profile)) : "";
  const meRow = lg?.rows.find((r) => r.me) ?? null;
  const leagueNow = lg && !lg.guest ? lg.league : 0;
  const ends = lg?.ends ?? nextMonday();
  const left = Math.max(0, ends - now);
  const wl = now ? weekLabel(lg?.week ?? thisMonday(now), locale) : null;

  // what's next: the first daily not done today, the games not tried yet
  const today = todayKey();
  const dailiesLeft = profile ? DAILY_IDS.filter((id) => !isDailyDone(profile, id, today)) : [...DAILY_IDS];
  const nextDaily = games.find((g) => g.id === dailiesLeft[0]);
  const climbHref = nextDaily ? `${gameHref(locale, nextDaily)}#daily` : localePath(locale, "");
  const untried = profile ? games.filter((g) => !profile.played?.includes(g.id)).length : games.length;

  // the gap to going up: the last promotion place's points (and the league's minimum)
  const goal = useMemo(() => {
    if (!lg || lg.guest || !meRow || lg.league >= 6 || !lg.up) return null;
    const lastUp = lg.rows[lg.up - 1];
    const inZone = meRow.rank <= lg.up && meRow.pts >= lg.need;
    const target = Math.max(lg.need, meRow.rank <= lg.up ? 0 : (lastUp?.pts ?? 0) + 1);
    const above = meRow.rank > 1 ? lg.rows[meRow.rank - 2] : null;
    return { inZone, gap: Math.max(0, target - meRow.pts), target, lastUp, above };
  }, [lg, meRow]);

  const fx = (r: { name: string; hat: string; me: boolean }) => (r.me && myFlair ? myFlair : r.hat);

  const [help, setHelp] = useState(false);
  const header = (
    <>
      <div className={s.head}>
        <div>
          <div className={`${s.cap} ${s.kicker}`}>{wl ? fill(t.week, { n: wl.n, range: wl.range }) : "\u00a0"}</div>
          <div className={s.titleRow}>
            <h1 className={`${s.title} ${s.disp}`}>{t.title}</h1>
            <button type="button" className={s.help} onClick={() => setHelp(true)} aria-label={t.howItWorks} title={t.howItWorks}>
              ?
            </button>
          </div>
        </div>
        <div className={s.count} role="timer" aria-label={t.endsIn} style={now ? undefined : { visibility: "hidden" }}>
          <span className={s.cap}>{t.endsIn}</span>
          {[Math.floor(left / 86_400_000), Math.floor((left / 3_600_000) % 24), Math.floor((left / 60_000) % 60), Math.floor((left / 1000) % 60)].map((v, i) => (
            <span key={i} className={s.unit}>
              <b className={s.disp}>{String(v).padStart(i ? 2 : 1, "0")}</b>
              <small className={s.cap}>{t.units[i]}</small>
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const tabIcon = (x: Tab, size = 15) =>
    x === "league" ? (
      <LeagueBadge league={leagueNow} size={size + 1} />
    ) : x === "everyone" || x === "countries" ? (
      <Icon d={I.globe} size={size} />
    ) : x === "friends" ? (
      <Icon d={I.users} size={size} />
    ) : x === "crowns" ? (
      <Icon d={I.trophy} size={size} />
    ) : (
      <Icon d={I.pillar} size={size} />
    );
  const idx = TABS.indexOf(tab);
  const tabsRow = (
    <div className={s.tabsRow}>
      <nav className={s.tabs} aria-label={t.title} role="tablist">
        {TABS.map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} className={s.tab} onClick={() => go(x)}>
            {tabIcon(x)}
            <span>{t.tabs[x]}</span>
          </button>
        ))}
      </nav>
      <div>
        <nav className={s.ptabs} aria-label={t.title}>
          <button type="button" className={s.parr} disabled={idx === 0} aria-label={t.prev} onClick={() => idx > 0 && go(TABS[idx - 1])}>
            <Icon d={I.left} />
          </button>
          {idx > 0 ? (
            <button type="button" className={s.pside} onClick={() => go(TABS[idx - 1])}>
              <span>{t.tabs[TABS[idx - 1]]}</span>
            </button>
          ) : (
            <span />
          )}
          <span className={s.pcur} aria-current="page">
            {tabIcon(tab, 14)}
            {t.tabs[tab]}
          </span>
          {idx < TABS.length - 1 ? (
            <button type="button" className={s.pside} onClick={() => go(TABS[idx + 1])}>
              <span>{t.tabs[TABS[idx + 1]]}</span>
            </button>
          ) : (
            <span />
          )}
          <button type="button" className={s.parr} disabled={idx === TABS.length - 1} aria-label={t.next} onClick={() => idx < TABS.length - 1 && go(TABS[idx + 1])}>
            <Icon d={I.right} />
          </button>
        </nav>
        <div className={s.pdots} aria-hidden="true">
          {TABS.map((x) => (
            <i key={x} className={x === tab ? s.on : undefined} />
          ))}
        </div>
      </div>
      {toast && tab === "league" && (
        <span className={s.toast}>
          <span className={s.live} />
          <FramedAvatar name={toast.name} frame={frameOf(toast.hat)} avatar={parseFlair(toast.hat).avatar} size="sm" coin={false} />
          <span>
            {fill(t.climbed, { name: toast.name, n: toast.rank })} <span className={s.up}>↑{toast.by}</span>
          </span>
        </span>
      )}
    </div>
  );

  const guestCard = (
    <div className={`${s.card} ${s.signup}`}>
      <LeagueBadge league={0} size={64} />
      <h2 className={s.disp}>{t.guestTitle}</h2>
      <p>{t.guestBody}</p>
      <button type="button" className={`${s.btn} ${s.bp}`} onClick={prompt.show}>
        {t.signUp}
      </button>
    </div>
  );

  const guest = !!online && !claimed;

  return (
    <div className={s.page}>
      <PageTracker page="leaderboard" locale={locale} />
      {header}
      {tabsRow}
      <div className={s.grid}>
        <div className={s.main}>
          {tab === "league" &&
            (guest || lg?.guest ? (
              guestCard
            ) : lgState === "offline" ? (
              <div className={`${s.card} ${s.empty}`}>{a.offline}</div>
            ) : !lg ? (
              <div className={`${s.card} ${s.empty}`}>{a.loading}</div>
            ) : (
              <LeagueTab locale={locale} t={t} lg={lg} moves={moves} fmt={fmt} fx={fx} names={names} climbHref={climbHref} />
            ))}
          {tab === "everyone" && <EveryoneTab locale={locale} t={t} fmt={fmt} myFlair={myFlair} guest={!!guest} onSignUp={prompt.show} online={online} />}
          {tab === "friends" && (guest ? guestCard : <FriendsTab locale={locale} t={t} fmt={fmt} myFlair={myFlair} online={online} />)}
          {tab === "countries" && <CountriesTab t={t} fmt={fmt} country={country} online={online} />}
          {tab === "crowns" && <CrownsTab locale={locale} t={t} words={words} online={online} />}
          {tab === "hof" && <HallTab locale={locale} t={t} fmt={fmt} names={names} online={online} myFlair={myFlair} userName={user?.name ?? ""} guest={!!guest} />}
        </div>
        {!guest && lg && !lg.guest && (
          <aside className={s.side}>
            <div className={s.card}>
              <div className={s.cap}>{t.yourWeek}</div>
              <div className={s.weekTop}>
                <FramedAvatar name={user?.name ?? "?"} frame={frameOf(myFlair)} avatar={parseFlair(myFlair).avatar} size="lg" coin={false} />
                <div>
                  <div className={`${s.big} ${s.disp}`}>{meRow ? `#${meRow.rank}` : "–"}</div>
                  <div className={s.mut} style={{ fontSize: 13, fontWeight: 700 }}>
                    {meRow && moves[meRow.key] ? (
                      <>
                        <Move m={moves[meRow.key]} />{" "}
                      </>
                    ) : null}
                    {fill(t.ptsN, { n: fmt(meRow?.pts ?? 0) })}
                  </div>
                </div>
              </div>
              {goal && (
                <div className={s.goal}>
                  <b>{goal.inZone ? t.inZone : fill(t.toUp, { n: fmt(goal.gap), league: names[lg.league + 1] })}</b>
                  <div className={s.bar}>
                    <i style={{ width: `${goal.inZone ? 100 : Math.min(100, Math.round(((meRow?.pts ?? 0) / Math.max(1, goal.target)) * 100))}%` }} />
                  </div>
                  {goal.lastUp && !goal.inZone && (
                    <div className={s.goalLegend}>
                      <span>#{meRow?.rank} · {fmt(meRow?.pts ?? 0)}</span>
                      <span>
                        #{goal.lastUp.rank} {goal.lastUp.name} · {fmt(goal.lastUp.pts)}
                      </span>
                    </div>
                  )}
                </div>
              )}
              <div className={s.cap} style={{ marginTop: 16 }}>
                {t.fastest}
              </div>
              <div className={s.ways}>
                <a className={s.way} href={dailyHubPath(locale)}>
                  <span className={s.gi} style={{ background: "#14243f" }}>
                    <Icon d={I.cal} size={18} color="#8fb8ff" />
                  </span>
                  <span>
                    <b>{t.dailies}</b>
                    <small>{fill(t.dailiesLeft, { n: dailiesLeft.length, m: DAILY_IDS.length })}</small>
                  </span>
                  <em>+{dailiesLeft.length * 75}</em>
                </a>
                <a className={s.way} href={localePath(locale, "together/")}>
                  <span className={s.gi} style={{ background: "#0c2a1a" }}>
                    <Icon d={I.swords} size={18} color="#83ee80" />
                  </span>
                  <span>
                    <b>{t.onlineWin}</b>
                    <small>{t.onlineSub}</small>
                  </span>
                  <em>+60</em>
                </a>
                <a className={s.way} href={localePath(locale, "")}>
                  <span className={s.gi} style={{ background: "#2a1a08" }}>
                    <Icon d={I.grid} size={18} color="#ffb35a" />
                  </span>
                  <span>
                    <b>{t.newGame}</b>
                    <small>{fill(t.newGameLeft, { n: untried })}</small>
                  </span>
                  <em>+30</em>
                </a>
              </div>
              <a className={`${s.btn} ${s.bp} ${s.full}`} href={climbHref}>
                {t.playClimb} <Icon d={I.play} size={14} color="#06140a" />
              </a>
            </div>
            {meRow && (
              <div className={s.card}>
                <div className={s.cap}>{t.rival}</div>
                {goal?.above ? (
                  <>
                    <div className={s.rivalRow}>
                      <div className={s.who}>
                        <FramedAvatar name={goal.above.name} frame={frameOf(goal.above.hat)} avatar={parseFlair(goal.above.hat).avatar} size="lg" coin={false} />
                        <span>
                          {goal.above.name} <Flag cc={goal.above.country} />
                        </span>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div className={s.disp} style={{ fontSize: 28 }}>
                          +{fmt(goal.above.pts - meRow.pts)}
                        </div>
                        <small className={s.mut}>{t.ahead}</small>
                      </div>
                      <div className={s.who}>
                        <FramedAvatar name={user?.name ?? "?"} frame={frameOf(myFlair)} avatar={parseFlair(myFlair).avatar} size="lg" coin={false} />
                        <span>{a.you}</span>
                      </div>
                    </div>
                    <p className={s.mut} style={{ margin: "12px 0 0", fontSize: 13, textAlign: "center" }}>
                      {t.rivalLine}
                    </p>
                  </>
                ) : (
                  <p style={{ margin: "12px 0 0", fontSize: 14 }}>{t.youLead}</p>
                )}
              </div>
            )}
            <div className={s.card}>
              <div className={s.cap}>{t.path}</div>
              <div className={s.pathList}>
                {[6, 5, 4, 3, 2, 1, 0].map((i) => {
                  const st = i < lg.league ? "passed" : i === lg.league ? "on" : i === lg.league + 1 ? "next" : "lock";
                  return (
                    <div key={i} className={`${s.rung} ${st === "on" ? s.on : st === "next" ? s.next : st === "lock" ? s.lock : ""}`}>
                      <LeagueBadge league={i} size={30} />
                      <b style={{ color: LEAGUE_INK[i] }}>{names[i]}</b>
                      <small>
                        {st === "passed" ? t.passed : st === "on" ? `${t.here}${meRow ? ` · #${meRow.rank}` : ""}` : st === "next" ? fill(t.nextUp, { n: lg.up || 0 }) : t.locked}
                      </small>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        )}
      </div>

      <section id="badges" className={s.section} style={{ scrollMarginTop: "var(--header-h)" }}>
        <AchievementsGrid locale={locale} profile={profile} bare />
      </section>

      {tab === "league" && lg && !lg.guest && meRow && (
        <div className={s.dock}>
          <FramedAvatar name={user?.name ?? "?"} frame={frameOf(myFlair)} avatar={parseFlair(myFlair).avatar} size="md" coin={false} />
          <span className={s.disp} style={{ fontSize: 26 }}>
            #{meRow.rank}
          </span>
          <div>
            <b>{goal ? (goal.inZone ? t.inZone : fill(t.toUp, { n: fmt(goal.gap), league: names[lg.league + 1] })) : fill(t.ptsN, { n: fmt(meRow.pts) })}</b>
            {goal?.lastUp && !goal.inZone && (
              <>
                <br />
                <span className={s.mut}>{fill(t.pass, { name: goal.lastUp.name })}</span>
              </>
            )}
          </div>
          <a className={`${s.btn} ${s.bp} ${s.sm}`} style={{ height: 40 }} href={climbHref}>
            {t.climb} <Icon d={I.play} size={12} color="#06140a" />
          </a>
        </div>
      )}

      <SignUpSheet locale={locale} open={prompt.open} onClose={prompt.later} onDone={() => (prompt.close(), void sync())} />
      <Sheet open={help} onClose={() => setHelp(false)} title={t.howItWorks} closeLabel={meStrings[locale].close} look="abyss" size="medium">
        <RulesBody t={t} names={names} fmt={fmt} mine={leagueNow} />
      </Sheet>
    </div>
  );
}

function thisMonday(t = Date.now()) {
  const d = new Date(t);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}
function nextMonday() {
  return Date.parse(`${thisMonday()}T00:00:00Z`) + 7 * 86_400_000;
}

/* ---------------------------------------------------------------------------------------------------------------- */

function LeagueTab({
  locale,
  t,
  lg,
  moves,
  fmt,
  fx,
  names,
  climbHref,
}: {
  locale: Locale;
  t: LeagueWords;
  lg: League;
  moves: Record<string, number>;
  fmt: (n: number) => string;
  fx: (r: { name: string; hat: string; me: boolean }) => string;
  names: string[];
  climbHref: string;
}) {
  const a = accountStrings[locale];
  const [all, setAll] = useState(false);
  const rows = lg.rows;
  const n = rows.length;
  const dropFrom = lg.down ? n - lg.down + 1 : n + 1;
  // long groups fold their middle: the top 12, the drop zone and you
  const shown = all || n <= 16 ? rows : rows.filter((r) => r.rank <= 12 || r.rank >= dropFrom || r.me);
  const hiddenCount = n - shown.length;
  const banner =
    lg.won?.length > 0
      ? lg.won.map((w) => fill(t.wonPrize, { place: PLACE[locale][w.place - 1], league: names[w.league], xp: w.xp }))
      : lg.last?.move === 1
        ? [fill(t.movedUp, { league: names[lg.league] })]
        : lg.last?.move === -1
          ? [fill(t.movedDown, { league: names[lg.league] })]
          : [];
  const place = (r: (typeof rows)[number], p: 1 | 2 | 3): PodiumPlace => {
    const f = fx(r);
    return {
      place: p,
      avatar: <FramedAvatar name={r.name} frame={frameOf(f, p)} avatar={parseFlair(f).avatar} size={p === 1 ? "xxl" : "xl"} coin />,
      name: (
        <>
          <span>{r.me ? a.you : r.name}</span>
          <Flag cc={r.country} />
        </>
      ),
      sub: (
        <>
          {a.level} {r.level} · <Move m={moves[r.key] ?? null} />
        </>
      ),
      pts: fmt(r.pts),
    };
  };
  let lastShown = 0;
  const top = lg.league >= 6;
  return (
    <>
      {banner.map((b) => (
        <div key={b} className={`${s.banner} ${lg.last?.move === -1 && !lg.won?.length ? s.down : ""}`}>
          <LeagueBadge league={lg.league} size={30} />
          {b}
        </div>
      ))}
      <div className={s.card}>
        <div className={s.ch}>
          <LeagueBadge league={lg.league} size={56} />
          <div>
            <h2 className={s.disp}>{fill(t.leagueName, { league: names[lg.league] })}</h2>
            <p>{lg.grp ? fill(t.groupLine, { g: lg.grp, n: n }) : top ? t.topLeague : fill(t.upTo, { n: lg.up || 0, league: names[lg.league + 1] })}</p>
          </div>
        </div>
        <div className={s.chips}>
          <span className={s.chip}>
            <i style={{ background: "#2e2208" }}>
              <Icon d={I.star} size={14} color="#ffd15a" />
            </i>
            {t.chipCrown}
          </span>
          {!top && lg.up > 0 && (
            <span className={s.chip}>
              <i style={{ background: "#0b2433" }}>
                <LeagueBadge league={lg.league + 1} size={20} />
              </i>
              {fill(t.chipUp, { n: lg.up })}
            </span>
          )}
          <span className={s.chip}>
            <i style={{ background: "#1d1638" }}>
              <Icon d={I.star} size={14} color="#c09bff" />
            </i>
            {fill(t.chipPrizes, { a: lg.prizes[0], b: lg.prizes[1], c: lg.prizes[2] })}
          </span>
        </div>
        {!n ? (
          <div className={s.empty}>
            <p style={{ margin: "0 0 14px" }}>{fill(t.notJoined, { league: names[lg.league] })}</p>
            <a className={`${s.btn} ${s.bp}`} href={climbHref}>
              {t.playNow}
            </a>
          </div>
        ) : (
          <>
            <LeaguePodium league={lg.league} pointsWord={t.points.toLowerCase()} places={([1, 2, 3] as const).filter((p) => rows[p - 1]).map((p) => place(rows[p - 1], p))} />
            {n > 3 && (
              <>
                <div className={s.thead} role="presentation">
                  <span>#</span>
                  <span />
                  <span />
                  <span>{t.player}</span>
                  <span>{t.days}</span>
                  <span>{t.points}</span>
                </div>
                <div className={s.rows}>
                  {shown
                    .filter((r) => r.rank > 3)
                    .map((r) => {
                      const out: ReactNode[] = [];
                      if (r.rank - lastShown > 1 && lastShown >= 3 && hiddenCount > 0) {
                        out.push(
                          <button key={`g${r.rank}`} type="button" className={s.gap} style={{ border: 0, background: "none", cursor: "pointer", font: "inherit", color: "inherit" }} onClick={() => setAll(true)}>
                            {fill(t.more, { n: r.rank - lastShown - 1 })}
                          </button>,
                        );
                      }
                      if (r.rank === dropFrom && lg.down > 0)
                        out.push(
                          <div key={`d${r.rank}`} className={`${s.zone} ${s.dn}`}>
                            <Icon d={I.down} size={12} /> {fill(t.drop, { n: lg.down, league: names[Math.max(0, lg.league - 1)] })}
                          </div>,
                        );
                      const f = fx(r);
                      const cls = r.me ? s.me : r.rank <= lg.up && !top ? s.promo : r.rank >= dropFrom ? s.demo : "";
                      out.push(
                        <div key={r.key} className={`${s.row} ${cls}`}>
                          <span className={s.rk}>{r.rank}</span>
                          <Move m={moves[r.key] ?? null} />
                          <FramedAvatar name={r.name} frame={frameOf(f, r.crown)} avatar={parseFlair(f).avatar} size="md" coin={false} />
                          <div className={s.nm}>
                            <b>
                              <span>{r.me ? a.you : r.name}</span>
                              <Flag cc={r.country} />
                            </b>
                            <small>
                              {a.level} {r.level}
                            </small>
                          </div>
                          <Days bits={r.days} />
                          <span className={s.pts}>{fmt(r.pts)}</span>
                        </div>,
                      );
                      if (r.rank === lg.up && !top && lg.up >= 3)
                        out.push(
                          <div key={`u${r.rank}`} className={`${s.zone} ${s.up}`}>
                            <Icon d={I.up} size={12} /> {fill(t.promo, { n: lg.up, league: names[lg.league + 1] })}
                          </div>,
                        );
                      lastShown = r.rank;
                      return out;
                    })}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </>
  );
}

/** How points and leagues work: opened from the ? beside the title (it used to sit under the league table). */
function RulesBody({ t, names, fmt, mine }: { t: LeagueWords; names: string[]; fmt: (n: number) => string; mine: number }) {
  return (
    <div className={s.rulesSheet}>
      <div className={s.card}>
        <div className={s.cap}>{t.howEarn}</div>
        <div className={s.earnGrid}>
          {t.earn.map(([x, v]) => (
            <div key={x} className={s.earnTile}>
              <b>{x}</b>
              <div>{v}</div>
            </div>
          ))}
        </div>
        <div className={s.note}>
          <b>{t.fair}</b> {t.fairBody}
        </div>
      </div>
      <div className={s.card}>
        <div className={s.cap}>{t.leaguesCap}</div>
        <table className={s.rules}>
          <thead>
            <tr>
              {t.heads.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <tr key={i} className={i === mine ? s.mine : undefined}>
                <td>
                  <span>
                    <LeagueBadge league={i} size={24} />
                    {names[i]}
                  </span>
                </td>
                <td>{i === 6 ? t.isTop : fill(t.topN, { n: [10, 7, 6, 5, 4, 3][i] })}</td>
                <td>{i === 0 ? t.nobody : fill(t.bottomN, { n: [0, 5, 5, 5, 6, 7, 10][i] })}</td>
                <td>{i === 6 ? "–" : fill(t.ptsN, { n: fmt([100, 300, 600, 1000, 1500, 2200][i]) })}</td>
                <td>{PRIZE_ROWS[i].map((x) => fmt(x)).join(" · ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.rulesNote}>{t.rulesNote}</div>
      </div>
    </div>
  );
}

const PRIZE_ROWS = [
  [150, 100, 60],
  [225, 150, 90],
  [300, 200, 120],
  [375, 250, 150],
  [450, 300, 180],
  [600, 400, 240],
  [750, 500, 300],
];

/* ---------------------------------------------------------------------------------------------------------------- */

function EveryoneTab({ locale, t, fmt, myFlair, guest, onSignUp, online }: { locale: Locale; t: LeagueWords; fmt: (n: number) => string; myFlair: string; guest: boolean; onSignUp: () => void; online: boolean | null }) {
  const a = accountStrings[locale];
  const [period, setPeriod] = useState<"week" | "all">("week");
  const [b, setB] = useState<Ranks | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "offline">("loading");
  useEffect(() => {
    if (online === null) return;
    if (!online) return setState("offline");
    setState("loading");
    ranks(period)
      .then((r) => (setB(r), setState("ok")))
      .catch(() => setState("offline"));
  }, [period, online]);
  const rows = b?.rows ?? [];
  const flair = (r: { hat: string; me: boolean }) => (r.me && myFlair ? myFlair : r.hat);
  return (
    <div className={s.card}>
      <div className={s.ch} style={{ flexWrap: "wrap" }}>
        <span className={s.icon} style={{ background: "#0b2433" }}>
          <Icon d={I.globe} size={24} color="#6fd8ff" />
        </span>
        <div>
          <h2 className={s.disp}>{t.tabs.everyone}</h2>
          <p>{t.everyoneSub}</p>
        </div>
        <div className={s.seg}>
          {(["week", "all"] as const).map((p) => (
            <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)}>
              {p === "week" ? t.thisWeek : t.allTime}
            </button>
          ))}
        </div>
      </div>
      {state === "offline" ? (
        <div className={s.empty}>{a.offline}</div>
      ) : state === "loading" && !b ? (
        <div className={s.empty}>{a.loading}</div>
      ) : !rows.length ? (
        <div className={s.empty}>{meStrings[locale].empty}</div>
      ) : (
        <>
          <LeaguePodium
            league={2}
            pointsWord={t.points.toLowerCase()}
            places={([1, 2, 3] as const)
              .filter((p) => rows[p - 1])
              .map((p) => {
                const r = rows[p - 1];
                const f = flair(r);
                return {
                  place: p,
                  avatar: <FramedAvatar name={r.name} frame={frameOf(f, p)} avatar={parseFlair(f).avatar} size={p === 1 ? "xxl" : "xl"} coin />,
                  name: (
                    <>
                      <span>{r.me ? a.you : r.name}</span>
                      <Flag cc={r.country} />
                    </>
                  ),
                  sub: (
                    <>
                      {a.level} {r.level}
                    </>
                  ),
                  pts: fmt(r.value),
                };
              })}
          />
          <div className={s.rows} style={{ marginTop: 16 }}>
            {rows.slice(3).map((r) => {
              const f = flair(r);
              return (
                <div key={r.rank} className={`${s.row} ${r.me ? s.me : ""}`}>
                  <span className={s.rk}>{r.rank}</span>
                  <span />
                  <FramedAvatar name={r.name} frame={frameOf(f, r.crown)} avatar={parseFlair(f).avatar} size="md" coin={false} />
                  <div className={s.nm}>
                    <b>
                      <span>{r.me ? a.you : r.name}</span>
                      <Flag cc={r.country} />
                    </b>
                    <small>
                      {a.level} {r.level}
                    </small>
                  </div>
                  <span className={s.days} />
                  <span className={s.pts}>{fmt(r.value)}</span>
                </div>
              );
            })}
            {b?.me && !rows.some((r) => r.me) && (
              <>
                <div className={s.gap}>…</div>
                <div className={`${s.row} ${s.me}`}>
                  <span className={s.rk}>{fmt(b.me.rank)}</span>
                  <span />
                  <FramedAvatar name={a.you} frame={frameOf(myFlair)} avatar={parseFlair(myFlair).avatar} size="md" coin={false} />
                  <div className={s.nm}>
                    <b>
                      <span>{a.you}</span>
                      <Flag cc={b.me.country} />
                    </b>
                    <small>{t.yourPlace}</small>
                  </div>
                  <span className={s.days} />
                  <span className={s.pts}>{fmt(b.me.value)}</span>
                </div>
              </>
            )}
          </div>
        </>
      )}
      {guest && (
        <div className={s.note}>
          <b>{t.guestTitle}.</b> {t.guestBody}{" "}
          <button type="button" className={`${s.btn} ${s.bp} ${s.sm}`} style={{ marginLeft: 6 }} onClick={onSignUp}>
            {t.signUp}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------- */

function FriendsTab({ locale, t, fmt, myFlair, online }: { locale: Locale; t: LeagueWords; fmt: (n: number) => string; myFlair: string; online: boolean | null }) {
  const a = accountStrings[locale];
  const [rows, setRows] = useState<LeagueFriend[] | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "offline">("loading");
  const [sent, setSent] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (online === null) return;
    if (!online) return setState("offline");
    leagueFriends()
      .then((r) => (setRows(r.rows), setState("ok")))
      .catch(() => setState("offline"));
  }, [online]);
  const me = rows?.find((r) => r.me);
  const leader = rows?.[0];
  const nudge = (id: string) => {
    setSent((x) => new Set(x).add(id));
    void nudgeFriend(id).catch(() => setSent((x) => (x.delete(id), new Set(x))));
  };
  const friendsPath = localePath(locale, "together/");
  return (
    <div className={s.card}>
      <div className={s.ch}>
        <span className={s.icon} style={{ background: "#0c2a1a" }}>
          <Icon d={I.users} size={24} color="#83ee80" />
        </span>
        <div>
          <h2 className={s.disp}>{t.tabs.friends}</h2>
          <p>{t.friendsSub}</p>
        </div>
      </div>
      {state === "offline" ? (
        <div className={s.empty}>{a.offline}</div>
      ) : !rows ? (
        <div className={s.empty}>{a.loading}</div>
      ) : rows.length <= 1 ? (
        <div className={s.empty}>
          <p style={{ margin: "0 0 14px" }}>{t.noFriends}</p>
          <a className={`${s.btn} ${s.bp}`} href={friendsPath}>
            {t.findFriends}
          </a>
        </div>
      ) : (
        <>
          <div className={`${s.thead} ${s.frow}`}>
            <span>#</span>
            <span />
            <span>{t.friend}</span>
            <span style={{ textAlign: "center" }}>{t.youVsThem}</span>
            <span style={{ textAlign: "right" }}>{t.points}</span>
            <span />
          </div>
          <div className={s.rows}>
            {rows.map((r) => {
              const f = r.me && myFlair ? myFlair : r.hat;
              const days = [0, 1, 2, 3, 4, 5, 6].filter((d) => r.days & (1 << d)).length;
              const ahead = !r.me && me && r.pts > me.pts;
              const done = r.nudged || sent.has(r.id);
              return (
                <div key={r.id} className={`${s.row} ${s.frow} ${r.me ? s.me : ""}`}>
                  <span className={s.rk}>{r.rank}</span>
                  <FramedAvatar name={r.name} frame={frameOf(f)} avatar={parseFlair(f).avatar} size="md" coin={false} />
                  <div className={s.nm}>
                    <b>
                      <span>{r.me ? a.you : r.name}</span>
                      <Flag cc={r.country} />
                    </b>
                    <small>{r.me ? fill(t.ptsN, { n: fmt(r.pts) }) : days ? fill(t.playedDays, { n: days }) : t.notThisWeek}</small>
                  </div>
                  <span className={s.h2h}>{r.me ? "" : `${r.w}–${r.l}`}</span>
                  <span className={s.pts}>{fmt(r.pts)}</span>
                  <span className={s.act}>
                    {r.me ? null : ahead || !me ? (
                      <a className={`${s.btn} ${s.bp} ${s.sm}`} href={`${friendsPath}?challenge=${encodeURIComponent(r.id)}&name=${encodeURIComponent(r.name)}`}>
                        <Icon d={I.swords} size={14} color="#06140a" />
                        {t.challenge}
                      </a>
                    ) : (
                      <button type="button" className={`${s.btn} ${s.bs} ${s.sm}`} disabled={done} onClick={() => nudge(r.id)}>
                        <Icon d={I.bell} size={14} />
                        {done ? t.nudged : t.nudge}
                      </button>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
          {me && leader && (
            <div className={s.note}>{leader.me ? t.youLead : fill(t.aheadOfYou, { name: leader.name, n: fmt(leader.pts - me.pts) })}</div>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------- */

function CountriesTab({ t, fmt, country, online }: { t: LeagueWords; fmt: (n: number) => string; country: (cc: string) => string; online: boolean | null }) {
  const [b, setB] = useState<CountryRanks | null>(null);
  const [period, setPeriod] = useState<"week" | "all">("week");
  const [state, setState] = useState<"loading" | "ok" | "offline">("loading");
  useEffect(() => {
    if (online === null) return;
    if (!online) return setState("offline");
    countryRanks(period)
      .then((r) => (setB(r), setState("ok")))
      .catch(() => setState("offline"));
  }, [period, online]);
  const max = Math.max(1, ...(b?.rows ?? []).map((r) => r.value));
  const colours = ["#ffd15a", "#c3cad6", "#e09a62"];
  const compact = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : fmt(n));
  return (
    <div className={s.card}>
      <div className={s.ch} style={{ flexWrap: "wrap" }}>
        <span className={s.icon} style={{ background: "#1a1426" }}>
          {b?.country ? <Flag cc={b.country} /> : <Icon d={I.globe} size={24} color="#c09bff" />}
        </span>
        <div>
          <h2 className={s.disp}>{t.tabs.countries}</h2>
          <p>{b?.country ? fill(t.countriesSub, { country: country(b.country) }) : t.everyoneSub}</p>
        </div>
        <div className={s.seg}>
          {(["week", "all"] as const).map((p) => (
            <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)}>
              {p === "week" ? t.thisWeek : t.allTime}
            </button>
          ))}
        </div>
      </div>
      {state === "offline" ? (
        <div className={s.empty}>—</div>
      ) : !b ? (
        <div className={s.empty}>…</div>
      ) : (
        <div className={s.rows} style={{ marginTop: 18, gap: 6 }}>
          {b.rows.map((r) => (
            <div key={r.country} className={`${s.row} ${s.crow} ${r.me ? s.me : ""}`}>
              <span className={s.rk}>{r.rank}</span>
              <Flag cc={r.country} name={country(r.country)} />
              <div style={{ minWidth: 0 }}>
                <b style={{ fontSize: 15 }}>{country(r.country)}</b>
                <div className={s.cbar}>
                  <i style={{ width: `${Math.max(3, Math.round((r.value / max) * 100))}%`, background: r.me ? "#83ee80" : (colours[r.rank - 1] ?? "#3a4a66") }} />
                </div>
              </div>
              <span className={`${s.mut} ${s.cpl}`} style={{ fontSize: 12.5, textAlign: "right" }}>
                {fill(t.players, { n: fmt(r.players) })}
              </span>
              <span className={s.pts} style={{ fontSize: 17 }}>
                {compact(r.value)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------- */

type Crown = { game: string; board: Board };

function CrownsTab({ locale, t, words, online }: { locale: Locale; t: LeagueWords; words: ReturnType<typeof boardWords>; online: boolean | null }) {
  const a = accountStrings[locale];
  const [hist, setHist] = useState<History | null>(null);
  const recent = useRecent();
  const [crowns, setCrowns] = useState<Crown[] | null>(null);
  const [pick, setPick] = useState<string>("");
  // a game page's "See the full leaderboard" link opens this tab with its game picked (?game=<id>#crowns)
  useEffect(() => {
    const g = new URLSearchParams(location.search).get("game");
    if (g) setPick(g);
  }, []);
  const asked = useRef(false);
  useEffect(() => {
    if (online) void playHistory().then(setHist).catch(() => setHist({ recent: [], totals: [] } as unknown as History));
    else if (online === false) setHist({ recent: [], totals: [] } as unknown as History);
  }, [online]);
  const ids = useMemo(() => {
    const out: string[] = [];
    for (const id of [...(hist?.recent.map((r) => r.game) ?? []), ...recent, ...CROWN_FALLBACK]) {
      if (!out.includes(id) && hasBoards(id) && games.some((g) => g.id === id)) out.push(id);
      if (out.length === 6) break;
    }
    return out;
  }, [hist, recent]);
  useEffect(() => {
    if (!hist || !online || asked.current) return;
    asked.current = true;
    void Promise.all(ids.map((g) => leaderboard(g, mainMode(g), "all", todayKey()).then((board) => ({ game: g, board })).catch(() => null))).then((r) => setCrowns(r.filter((x): x is Crown => !!x)));
  }, [hist, online, ids]);
  const value = (b: Board, v: number) =>
    b.kind === "time" ? `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}` : b.kind === "ms" ? `${fmt0(v)} ms` : b.kind === "stars" ? `★ ${fmt0(v)}` : b.kind === "wins" ? `${fmt0(v)} ${v === 1 ? words.win : words.wins}` : fmt0(v);
  const fmt0 = (v: number) => v.toLocaleString(hreflang[locale]);
  const boardGames = useMemo(() => games.filter((g) => hasBoards(g.id)).sort((x, y) => x.name[locale].localeCompare(y.name[locale], hreflang[locale])), [locale]);
  return (
    <div className={s.card}>
      <div className={s.ch}>
        <span className={s.icon} style={{ background: "#2e2208" }}>
          <Icon d={I.trophy} size={24} color="#ffd15a" />
        </span>
        <div>
          <h2 className={s.disp}>{t.tabs.crowns}</h2>
          <p>{t.crownsSub}</p>
        </div>
      </div>
      {!crowns ? (
        <div className={s.empty}>{online === false ? a.offline : a.loading}</div>
      ) : (
        <div className={s.crowns}>
          {crowns.map(({ game, board }) => {
            const g = games.find((x) => x.id === game)!;
            const top = board.rows[0];
            const mine = !!top?.me;
            return (
              <div key={game} className={`${s.crownCard} ${mine ? s.mine : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src={`/covers/${g.id}.webp`} alt="" loading="lazy" />
                <div>
                  <b>{g.name[locale]}</b>
                  {top ? (
                    <div className={s.holder}>
                      <FramedAvatar name={top.name} frame="crown" avatar={parseFlair(top.hat).avatar} size="sm" coin={false} />
                      <span>
                        <b>{mine ? a.you : top.name}</b> · {value(board, top.value)}
                      </span>
                    </div>
                  ) : (
                    <div className={s.holder}>
                      <span className={s.mut}>{t.noCrown}</span>
                    </div>
                  )}
                  <small className={s.mut} style={{ fontSize: 12 }}>
                    {mine ? t.yourCrown : board.me ? fill(t.yourRank, { n: board.me.rank }) : t.notRanked}
                  </small>
                </div>
                {mine ? null : (
                  <a className={`${s.btn} ${s.bs} ${s.sm}`} href={gameHref(locale, g)}>
                    {t.beatIt}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
      <div className={s.boardPick}>
        <select className={s.select} value={pick} onChange={(e) => setPick(e.target.value)} aria-label={t.allGames}>
          <option value="">{t.allGames}</option>
          {boardGames.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name[locale]}
            </option>
          ))}
        </select>
        {pick && (
          <button type="button" className={`${s.btn} ${s.bs} ${s.sm}`} onClick={() => setPick("")}>
            {t.hideBoard}
          </button>
        )}
      </div>
      {pick && (
        <div className={s.boardWrap}>
          <Leaderboard key={pick} locale={locale} game={pick} t={words} bare />
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------- */

function HallTab({ locale, t, fmt, names, online, myFlair, userName, guest }: { locale: Locale; t: LeagueWords; fmt: (n: number) => string; names: string[]; online: boolean | null; myFlair: string; userName: string; guest: boolean }) {
  const a = accountStrings[locale];
  const [h, setH] = useState<Hall | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "offline">("loading");
  useEffect(() => {
    if (online === null) return;
    if (!online || guest) return setState(guest ? "ok" : "offline");
    leagueHall()
      .then((r) => (setH(r), setState("ok")))
      .catch(() => setState("offline"));
  }, [online, guest]);
  const person = (p: { name: string; hat: string; country: string | null } | null, sub: string) =>
    p ? (
      <div className={s.recWho}>
        <FramedAvatar name={p.name} frame={frameOf(p.hat)} avatar={parseFlair(p.hat).avatar} size="sm" coin={false} />
        <span>{p.name}</span>
        <Flag cc={p.country} />
        {sub && <small className={s.mut}>{sub}</small>}
      </div>
    ) : (
      <div className={s.recWho}>
        <span className={s.mut}>{t.nobodyYet}</span>
      </div>
    );
  const mine = h?.mine;
  return (
    <div className={s.card}>
      <div className={s.ch}>
        <span className={s.icon} style={{ background: "#1d1638" }}>
          <LeagueBadge league={6} size={34} />
        </span>
        <div>
          <h2 className={s.disp}>{t.tabs.hof}</h2>
          <p>{t.hofSub}</p>
        </div>
      </div>
      {state === "offline" ? (
        <div className={s.empty}>{a.offline}</div>
      ) : guest ? null : !h ? (
        <div className={s.empty}>{a.loading}</div>
      ) : (
        <>
          <div className={s.lineCard}>
            <FramedAvatar name={userName || "?"} frame={frameOf(myFlair)} avatar={parseFlair(myFlair).avatar} size="lg" coin={false} />
            <div>
              <div className={s.cap} style={{ color: "#83ee80" }}>
                {t.yourLine}
              </div>
              <b style={{ fontSize: 16 }}>{mine && mine.weeks ? fill(t.lineBest, { league: names[mine.best], place: mine.place >= 1 && mine.place <= 3 ? PLACE[locale][mine.place - 1] : `#${mine.place}` }) : t.lineNone}</b>
              {mine && mine.weeks > 0 && (
                <div className={s.mut} style={{ fontSize: 13, marginTop: 2 }}>
                  {t.weeksBy}:{" "}
                  {mine.per
                    .map((n, i) => (n ? `${names[i]} ${n}` : ""))
                    .filter(Boolean)
                    .join(" · ")}
                </div>
              )}
            </div>
            <div className={s.lineBadges}>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span key={i} style={{ opacity: mine && i <= mine.best ? 1 : 0.3 }}>
                  <LeagueBadge league={i} size={30} />
                </span>
              ))}
            </div>
          </div>
          <div className={s.cap} style={{ marginTop: 22 }}>
            {t.champions}
          </div>
          {h.champions.length ? (
            <div className={s.champs}>
              {h.champions.slice(0, 4).map((c) => (
                <div key={c.week} className={s.champ}>
                  <div className={s.cap} style={{ color: LEAGUE_INK[c.league] }}>
                    {fill(t.weekN, { n: weekLabel(c.week, locale).n })} · {names[c.league]}
                  </div>
                  <div className={s.champAv}>
                    <FramedAvatar name={c.name} frame="crown" avatar={parseFlair(c.hat).avatar} size="xl" coin={false} />
                  </div>
                  <b>
                    {c.name} <Flag cc={c.country} />
                  </b>
                  <div className={s.mut} style={{ fontSize: 12.5 }}>
                    {fill(t.ptsN, { n: fmt(c.pts) })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={s.note}>{t.noChamps}</div>
          )}
          <div className={s.records}>
            <div className={s.record}>
              <div className={s.cap}>{t.mostWeek}</div>
              <span className={s.disp}>{h.most ? fmt(h.most.pts) : "–"}</span>
              {person(h.most, "")}
            </div>
            <div className={s.record}>
              <div className={s.cap}>{t.legendWeeks}</div>
              <span className={s.disp}>{h.legend ? fmt(h.legend.n) : "–"}</span>
              {person(h.legend, "")}
            </div>
            <div className={s.record}>
              <div className={s.cap}>{t.mostWins}</div>
              <span className={s.disp}>{h.wins ? fmt(h.wins.n) : "–"}</span>
              {person(h.wins, "")}
            </div>
            <div className={s.record}>
              <div className={s.cap}>{t.firstLegend}</div>
              <span className={s.disp}>{h.first ? fill(t.weekN, { n: weekLabel(h.first.week, locale).n }) : "–"}</span>
              {person(h.first, "")}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
