"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useMemo, useState } from "react";
import {
  ACCOUNT_EVENT,
  SCORE_EVENT,
  countryRanks,
  hasBoards,
  history,
  leaderboard,
  ranks,
  scoreGames,
  vsGames,
  type CountryRanks,
  type History,
  type Ranks,
} from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { boardWords } from "@/lib/boardWords";
import { meStrings } from "@/lib/meStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { games } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { hreflang, type Locale } from "@/lib/i18n";
import { useAccount, useSignupPrompt } from "@/lib/useAccount";
import { useRecent } from "@/lib/recent";
import { ACH_EVENT, ACHIEVEMENTS, progressOf } from "@/games/shared/achievements";
import { DAILY_IDS, todayKey } from "@/games/shared/dailies";
import { REWARDS_EVENT, achCtx, equippedOf, loadProfile, type Profile } from "@/games/shared/profile";
import { flairCode, parseFlair } from "@/lib/rewards";
import { SupporterBadge } from "./SupporterBadge";
import { titleName } from "@/lib/rewardsStrings";
import { FramedAvatar, frameOf, nameClass, nameColour, titleClass } from "./Flair";
import { gameHref } from "@/lib/gameRoute";
import { GameArt } from "./GameArt";
import { Leaderboard } from "./Leaderboard";
import { AchievementsGrid } from "./AchievementsGrid";
import { PageTracker } from "./PageTracker";
import { SignUpSheet } from "./SignUpSheet";
import m from "./me.module.css";
import rw from "./rewards.module.css";

type Tab = "everyone" | "games" | "daily" | "countries";
type Period = "week" | "all";

const DAILY_BOARDS = DAILY_IDS.filter((id) => (scoreGames as readonly string[]).includes(id) && !(vsGames as readonly string[]).includes(id));

function Flag({ cc, name }: { cc: string | null; name?: string }) {
  if (!cc) return null;
  // eslint-disable-next-line @next/next/no-img-element -- static export
  return <img className={m.flag} src={`/flags/${cc.toLowerCase()}.svg`} alt={name ?? ""} width={18} height={13} loading="lazy" />;
}


export function LeaderboardPage({ locale }: { locale: Locale }) {
  const t = meStrings[locale];
  const a = accountStrings[locale];
  const words = boardWords(locale);
  const ach = retentionStrings[locale].ach;
  const fmt = (v: number) => v.toLocaleString(hreflang[locale]);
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
  const [tab, setTab] = useState<Tab>("everyone");
  const [period, setPeriod] = useState<Period>("week");
  const [board, setBoard] = useState<Ranks | null>(null);
  const [cBoard, setCBoard] = useState<CountryRanks | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "offline">("loading");
  const [hist, setHist] = useState<History | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [spots, setSpots] = useState<{ game: string; mode: string; period: "today" | "week" | "all"; rank: number }[]>([]);
  const [allBadges, setAllBadges] = useState(false);

  // the game picked on the Games tab: the one played most recently that has a board
  const recentBoardGame = hist?.recent.find((r) => hasBoards(r.game))?.game;
  const [game, setGame] = useState<string | null>(null);
  const [daily, setDaily] = useState<string>(DAILY_BOARDS[0] ?? "wordguess");
  const recentLocal = useRecent().find((id) => hasBoards(id));
  const shownGame = game ?? recentBoardGame ?? recentLocal ?? "2048";
  const boardGames = useMemo(
    () => games.filter((g) => hasBoards(g.id)).sort((x, y) => x.name[locale].localeCompare(y.name[locale], hreflang[locale])),
    [locale],
  );

  useEffect(() => {
    if (online === null) return;
    if (!online) return setState("offline");
    const load = () => {
      setState("loading");
      const p = tab === "countries" ? countryRanks(period).then(setCBoard) : ranks(period).then(setBoard);
      p.then(() => setState("ok")).catch(() => setState("offline"));
    };
    if (tab === "everyone" || tab === "countries") load();
    window.addEventListener(SCORE_EVENT, load);
    window.addEventListener(ACCOUNT_EVENT, load);
    return () => {
      window.removeEventListener(SCORE_EVENT, load);
      window.removeEventListener(ACCOUNT_EVENT, load);
    };
  }, [tab, period, online, user?.claimed]);

  useEffect(() => {
    const p = () => setProfile(loadProfile());
    p();
    window.addEventListener(ACH_EVENT, p);
    window.addEventListener(REWARDS_EVENT, p);
    return () => {
      window.removeEventListener(ACH_EVENT, p);
      window.removeEventListener(REWARDS_EVENT, p);
    };
  }, []);
  useEffect(() => {
    if (online) void history().then(setHist).catch(() => {});
  }, [online, user?.claimed]);

  // your best spots: the boards of the games you played most recently
  useEffect(() => {
    if (!hist || !user?.claimed) return setSpots([]);
    const seen = new Set<string>();
    const picks: { game: string; mode: string }[] = [];
    for (const r of hist.recent) {
      if (!hasBoards(r.game) || seen.has(r.game) || r.mode === "online") continue;
      seen.add(r.game);
      picks.push({ game: r.game, mode: r.mode });
      if (picks.length === 4) break;
    }
    let live = true;
    void Promise.all(
      picks.map(async (p) => {
        const period = p.mode === "daily" ? "today" : "week";
        try {
          const b = await leaderboard(p.game, p.mode, period, todayKey());
          return b.me ? { ...p, period: period as "today" | "week", rank: b.me.rank } : null;
        } catch {
          return null;
        }
      }),
    ).then((rows) => live && setSpots(rows.filter((x): x is NonNullable<typeof x> => !!x).sort((x, y) => x.rank - y.rank).slice(0, 3)));
    return () => {
      live = false;
    };
  }, [hist, user?.claimed]);

  const ctx = profile ? achCtx(profile) : null;
  // your own flair comes from this device (the board catches up on the next sync)
  const myFlair = profile ? flairCode(equippedOf(profile)) : "";
  const flairOf = (r: { hat: string; me: boolean }) => (r.me && myFlair ? myFlair : r.hat);
  const titleTag = (code: string, _frame?: string) => {
    const id = parseFlair(code).title;
    if (id === "none") return null;
    return (
      <span className={titleClass(id)}>{titleName(locale, id, ach.items)}</span>
    );
  };
  const badgeRows = ACHIEVEMENTS.map((x) => ({ a: x, pr: ctx ? progressOf(x, ctx) : null }));
  const got = badgeRows.filter((r) => r.pr?.done).length;
  const next = badgeRows.filter((r) => r.pr && !r.pr.done).sort((x, y) => y.pr!.n / y.pr!.of - x.pr!.n / x.pr!.of)[0];

  const reset = (period === "week" && (tab === "everyone" ? board?.reset : cBoard?.reset)) || null;
  const left = reset ? Math.max(0, reset - Date.now()) : 0;
  const guest = online && user && !user.claimed;
  const rows = board?.rows ?? [];
  const meIn = rows.some((r) => r.me);
  const modeName = (mode: string) => (mode in a ? (a[mode as "easy"] as string) : mode);
  const periodName = (p: string) => (p === "today" ? a.today : p === "week" ? a.week : a.allTime);

  return (
    <div className={m.page}>
      <PageTracker page="leaderboard" locale={locale} />
      <div className={m.titleRow}>
        <h1 className={m.title}>{t.leaderboard}</h1>
      </div>

      <div className={m.seg} role="tablist">
        {(["everyone", "games", "daily", "countries"] as Tab[]).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}>
            {t[x]}
          </button>
        ))}
      </div>

      {(tab === "everyone" || tab === "countries") && (
        <div className={m.periodRow}>
          {(["week", "all"] as Period[]).map((p) => (
            <button key={p} type="button" className={m.chip} aria-pressed={period === p} onClick={() => setPeriod(p)}>
              {p === "week" ? t.thisWeek : t.allTime}
            </button>
          ))}
          {reset && <span className={m.resets}>{t.resets(Math.floor(left / 86_400_000), Math.floor((left % 86_400_000) / 3_600_000))}</span>}
        </div>
      )}

      {tab === "everyone" && (
        <>
          {guest ? (
            <button type="button" className={m.you} onClick={prompt.show}>
              <span className={m.youRank}>#?</span>
              <span className={m.youText}>
                <b>{t.guestCard}</b>
                <span>{t.guestCardBody}</span>
              </span>
              <span className={m.btn}>{a.createAccount}</span>
            </button>
          ) : board?.me ? (
            <div className={m.you}>
              <span className={m.youRank}>#{board.me.rank}</span>
              <span className={m.youText}>
                <b>
                  {a.you} · {user?.name}
                </b>
                <span>
                  {a.level} {board.me.level} · {period === "week" ? t.ptsWeek(fmt(board.me.value)) : t.ptsTotal(fmt(board.me.value))}
                </span>
                <em>{board.me.next ? `▲ ${t.toPass(fmt(board.me.next.value - board.me.value + 1), board.me.next.name)}` : t.topSpot}</em>
              </span>
            </div>
          ) : user?.claimed && state === "ok" ? (
            <div className={m.you}>
              <span className={m.youRank}>–</span>
              <span className={m.youText}>
                <b>{a.you}</b>
                <span>{t.getRanked}</span>
              </span>
            </div>
          ) : null}

          {state === "loading" && !board ? (
            <p className={m.note}>{a.loading}</p>
          ) : state === "offline" ? (
            <p className={m.note}>{a.offline}</p>
          ) : !rows.length ? (
            <p className={m.note}>{t.empty}</p>
          ) : (
            <>
              <ol className={m.podium}>
                {[1, 0, 2].map((i) => {
                  const r = rows[i];
                  if (!r) return <li key={i} aria-hidden="true" />;
                  const fl = flairOf(r);
                  const fr = frameOf(fl, r.crown);
                  return (
                    <li key={i} className={`${i === 0 ? m.first : ""} ${r.me ? m.podMe : ""}`}>
                      <span className={m.medal} data-n={r.rank}>
                        {r.rank}
                      </span>
                      <span className={m.podAv}>
                        <FramedAvatar name={r.name} frame={fr} avatar={parseFlair(fl).avatar} size={i === 0 ? "xl" : "lg"} coin={false} />
                        <Flag cc={r.country} name={r.country ? country(r.country) : undefined} />
                      </span>
                      <b className={nameClass(fr)} style={{ color: nameColour(fr) }}>
                        {r.name}
                        <SupporterBadge sup={parseFlair(r.hat).sup} locale={locale} icon />
                      </b>
                      {titleTag(fl, fr)}
                      <span>
                        {fmt(r.value)} {t.pts}
                      </span>
                    </li>
                  );
                })}
              </ol>
              {rows.length > 3 && (
                <ol className={m.table} start={4}>
                  {rows.slice(3).map((r) => {
                    const fl = flairOf(r);
                    const fr = frameOf(fl, r.crown);
                    return (
                      <li key={r.rank} className={r.me ? m.trMe : undefined}>
                        <span className={m.trN}>{r.rank}</span>
                        <FramedAvatar name={r.name} frame={fr} avatar={parseFlair(fl).avatar} />
                        <span className={m.trName}>
                          <span className={nameClass(fr)} style={{ color: nameColour(fr) }}>
                            {r.me ? a.you : r.name}
                            <SupporterBadge sup={parseFlair(r.hat).sup} locale={locale} icon />
                          </span>
                          <small>
                            <Flag cc={r.country} name={r.country ? country(r.country) : undefined} /> {a.level} {r.level}
                          </small>
                          {titleTag(fl, fr)}
                        </span>
                        <b>{fmt(r.value)}</b>
                      </li>
                    );
                  })}
                  {board?.me && !meIn && (
                    <>
                      <li className={m.gap} aria-hidden="true">
                        • • •
                      </li>
                      <li className={m.trMe}>
                        <span className={m.trN}>{board.me.rank}</span>
                        <FramedAvatar name={user?.name ?? "?"} frame={frameOf(myFlair)} avatar={parseFlair(myFlair).avatar} />
                        <span className={m.trName}>
                          {a.you}
                          <small>
                            <Flag cc={board.me.country} /> {a.level} {board.me.level}
                          </small>
                          {titleTag(myFlair, frameOf(myFlair))}
                        </span>
                        <b>{fmt(board.me.value)}</b>
                      </li>
                    </>
                  )}
                </ol>
              )}
            </>
          )}
          <p className={m.how}>{t.howPoints}</p>
        </>
      )}

      {tab === "countries" &&
        (state === "loading" && !cBoard ? (
          <p className={m.note}>{a.loading}</p>
        ) : state === "offline" ? (
          <p className={m.note}>{a.offline}</p>
        ) : !cBoard?.rows.length ? (
          <p className={m.note}>{t.empty}</p>
        ) : (
          <>
            <ol className={m.table}>
              {cBoard.rows.map((r) => (
                <li key={r.country} className={r.me ? m.trMe : undefined}>
                  <span className={m.trN}>{r.rank}</span>
                  <Flag cc={r.country} />
                  <span className={m.trName}>
                    {country(r.country)}
                    <small>{t.players(r.players)}</small>
                  </span>
                  <b>{fmt(r.value)}</b>
                </li>
              ))}
            </ol>
            <p className={m.how}>{t.howPoints}</p>
          </>
        ))}

      {tab === "games" && (
        <div className={m.section}>
          <label className={m.pick}>
            <span>{t.game}</span>
            <select className={m.select} value={shownGame} onChange={(e) => setGame(e.target.value)}>
              {boardGames.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name[locale]}
                </option>
              ))}
            </select>
          </label>
          <Leaderboard key={shownGame} locale={locale} game={shownGame} t={words} bare />
        </div>
      )}

      {tab === "daily" && (
        <div className={m.section}>
          <div className={m.chips}>
            {DAILY_BOARDS.map((id) => (
              <button key={id} type="button" className={m.chip} aria-pressed={daily === id} onClick={() => setDaily(id)}>
                {games.find((g) => g.id === id)?.name[locale] ?? id}
              </button>
            ))}
          </div>
          <Leaderboard key={daily} locale={locale} game={daily} t={words} fixedMode="daily" bare />
        </div>
      )}

      {spots.length > 0 && (
        <section className={m.section}>
          <div className={m.sh}>
            <h2>{t.bestSpots}</h2>
          </div>
          <div className={m.list}>
            {spots.map((sp) => {
              const g = games.find((x) => x.id === sp.game);
              if (!g) return null;
              return (
                <Link key={sp.game} href={gameHref(locale, g)} className={m.li}>
                  <span className={m.liArt}>
                    <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                  </span>
                  <span className={m.liText}>
                    {g.name[locale]}
                    <small>
                      {modeName(sp.mode)} · {periodName(sp.period)}
                    </small>
                  </span>
                  <b className={sp.rank <= 3 ? m.rankTop : m.rankN}>#{sp.rank}</b>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section id="badges" className={m.section} style={{ scrollMarginTop: "var(--header-h)" }}>
        <div className={m.sh}>
          <h2>{t.badges}</h2>
          <button type="button" className={m.more} onClick={() => setAllBadges(!allBadges)} aria-expanded={allBadges}>
            {ctx ? t.badgeCount(got, ACHIEVEMENTS.length) : ""} {allBadges ? "▴" : "▾"}
          </button>
        </div>
        {allBadges ? (
          <AchievementsGrid locale={locale} profile={profile} bare />
        ) : (
          <>
            <ul className={m.badges}>
              {badgeRows.map(({ a: x, pr }) => (
                <li key={x.id} className={pr?.done ? undefined : m.badgeOff} title={ach.items[x.id]?.[0]}>
                  <span aria-hidden="true">{x.icon}</span>
                  <span className={m.sr}>{ach.items[x.id]?.[0]}</span>
                </li>
              ))}
            </ul>
            {next && <p className={m.how}>{t.nextBadge(ach.items[next.a.id]?.[0] ?? next.a.id, ach.items[next.a.id]?.[1] ?? "")}</p>}
          </>
        )}
      </section>

      <SignUpSheet locale={locale} open={prompt.open} onClose={prompt.later} onDone={() => (prompt.close(), void sync())} />
    </div>
  );
}
