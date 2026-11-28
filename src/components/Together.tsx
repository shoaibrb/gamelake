"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { type Locale } from "@/lib/i18n";
import { games, type Game } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { togetherStrings } from "@/lib/togetherStrings";
import { socialStrings } from "@/lib/socialStrings";
import { ensureSession, getAccount, ACCOUNT_EVENT } from "@/lib/account";
import { parseFlair } from "@/lib/rewards";
import {
  acceptFriend,
  cancelChallenge,
  declineFriend,
  listChallenges,
  loadSocial,
  myAge,
  onlineFriends,
  requestByName,
  SOCIAL_EVENT,
  takeChallenge,
  wantChallenge,
  wantPost,
  type Age,
  type ChallengeList,
  type Social,
} from "@/lib/social";
import { isTableGame, metaOf, TABLE_GAMES } from "@/games/shared/tableProtocol";
import { askRematch, recentTables, type RecentTable } from "@/games/shared/recentTables";
import { FramedAvatar, nameClass } from "./Flair";
import { gameHref } from "@/lib/gameRoute";
import { GameArt } from "./GameArt";
import { JoinWithCode } from "./JoinWithCode";
import { PageTracker } from "./PageTracker";
import { Sheet } from "./Sheet";
import { AgeCheck } from "./AgeCheck";
import { PlayerCard } from "./PlayerCard";
import { SignUpForm, SignUpSheet } from "./SignUpSheet";
import { markRequestsSeen } from "@/lib/friendCount";
import t2 from "./together.module.css";
import x from "./social.module.css";

/**
 * Friends (was "Play together"; Shoaib approved the canvas, 26 Nov 2026): your friends with who's online and a
 * Challenge button, requests, open challenges anyone can take (they replaced Quick match, which left people waiting
 * for nobody) and Play again. The address stays /together/.
 */

/** Games anyone can post a challenge for: online tables that strangers may join. */
const challengeable = (): Game[] =>
  Object.keys(TABLE_GAMES)
    .filter((id) => isTableGame(id) && !metaOf(id).friendsOnly)
    .map((id) => games.find((g) => g.id === id))
    .filter((g): g is Game => !!g);

const TILES = 8;

function favourites(list: Game[]): Game[] {
  const score = new Map<string, number>();
  for (const r of recentTables()) score.set(r.game, (score.get(r.game) ?? 0) + 3);
  try {
    (JSON.parse(localStorage.getItem("gl-recent") ?? "[]") as string[]).forEach((id, i) => score.set(id, (score.get(id) ?? 0) + (8 - i) / 4));
  } catch {
    /* no history */
  }
  return [...score.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => list.find((g) => g.id === id))
    .filter((g): g is Game => !!g);
}

const agoDay = (locale: Locale, at: number) => {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  return days < 7 ? rtf.format(-days, "day") : new Date(at).toLocaleDateString(locale, { day: "numeric", month: "short" });
};

export function Together({ locale }: { locale: Locale }) {
  const tg = togetherStrings[locale];
  const t = socialStrings[locale];
  const list = useMemo(challengeable, []);
  const [signed, setSigned] = useState(false);
  const [ready, setReady] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [allFriends, setAllFriends] = useState(false);
  const [age, setAge] = useState<Age>(0);
  const [social, setSocial] = useState<Social | null>(null);
  const [online, setOnline] = useState<Set<string>>(() => new Set());
  const [ch, setCh] = useState<ChallengeList | null>(null);
  const [recent, setRecent] = useState<RecentTable[]>([]);
  const [away, setAway] = useState<{ code: string; text: string } | null>(null);
  const [favs, setFavs] = useState<Game[]>([]);
  const [chip, setChip] = useState<"mine" | "most" | "all" | null>(null);
  const [allOpen, setAllOpen] = useState(false);
  const [showOff, setShowOff] = useState(false);
  const [card, setCard] = useState<string | null>(null);
  const [asking, setAsking] = useState<null | (() => void)>(null);
  const [signing, setSigning] = useState(false);
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [sentNote, setSentNote] = useState(false);
  // the game picker: posting an open challenge, or challenging one friend
  const [pick, setPick] = useState<null | { to?: { id: string; name: string } }>(null);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [scope, setScope] = useState<0 | 1>(0);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const href = (g: Game, play: string) => `${gameHref(locale, g)}?play=${play}`;

  const refresh = useCallback(() => {
    const acc = getAccount();
    const s = !!acc?.user.username;
    setSigned(s);
    setReady(true);
    setAge(myAge());
    if (!s) return setSocial(null);
    loadSocial()
      .then((r) => {
        setSocial(r);
        if (r.age) setAge(r.age);
        // the requests are on screen now: the count on Friends and Me goes back to zero
        markRequestsSeen(Math.max(0, ...r.incoming.map((p) => p.at ?? 0)));
        if (r.friends.length) void onlineFriends(r.friends.map((f) => f.id)).then(setOnline).catch(() => null);
      })
      .catch(() => null);
  }, []);
  const loadCh = useCallback(() => {
    // guests take challenges too: they get a guest session first
    void ensureSession()
      .then(() => listChallenges())
      .then(setCh)
      .catch(() => null);
  }, []);

  useEffect(() => {
    refresh();
    loadCh();
    setFavs(favourites(list));
    const seen = new Set<string>();
    setRecent(
      recentTables()
        .filter((r) => isTableGame(r.game) && games.some((g) => g.id === r.game))
        .filter((r) => {
          const k = `${r.game}|${r.others.map((o) => o.name).sort().join(",")}`;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .slice(0, 4),
    );
    // a link from a player card: "Challenge" opens the game picker for that friend
    const q = new URLSearchParams(location.search);
    const to = q.get("challenge");
    if (to) {
      setPick({ to: { id: to, name: q.get("name") ?? "" } });
      history.replaceState(null, "", location.pathname);
    }
    const tick = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setNowMs(Date.now());
    }, 1000);
    const poll = setInterval(() => document.visibilityState === "visible" && loadCh(), 10_000);
    const again = () => (refresh(), loadCh());
    window.addEventListener(SOCIAL_EVENT, refresh);
    window.addEventListener(ACCOUNT_EVENT, again);
    return () => {
      clearInterval(tick);
      clearInterval(poll);
      window.removeEventListener(SOCIAL_EVENT, refresh);
      window.removeEventListener(ACCOUNT_EVENT, again);
    };
  }, [list, refresh, loadCh]);

  /** Friends need "13 or older": ask first, then do it. */
  const needAge = (fn: () => void) => (age === 1 ? fn() : age === 2 ? undefined : setAsking(() => fn));
  const needAccount = (fn: () => void) => (signed ? fn() : setSigning(true));

  const addByName = (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    needAge(() =>
      void requestByName(n)
        .catch(() => null)
        .then(() => (setName(""), setSentNote(true))),
    );
  };

  const take = async (q: { game?: string; code?: string }) => {
    setMsg("");
    const r = await takeChallenge({ ...q, locale }).catch(() => ({ code: null }));
    if (r.code) location.href = `/t/${r.code}`;
    else {
      setMsg(t.gone);
      loadCh();
    }
  };

  // tiles: games with people waiting, your games, everything
  const waiting = ch?.games ?? {};
  const totalWaiting = Object.values(waiting).reduce((a, b) => a + b, 0);
  const byWaiting = (a: Game, b: Game) => (waiting[b.id] ?? 0) - (waiting[a.id] ?? 0) || (ch?.last[b.id] ?? 0) - (ch?.last[a.id] ?? 0);
  const mineList = favs.length ? favs : [];
  const activeChip = chip ?? (totalWaiting > 0 ? "most" : mineList.length ? "mine" : "all");
  const tiles = useMemo(() => {
    if (activeChip === "mine") return [...mineList].sort(byWaiting);
    if (activeChip === "most") return list.filter((g) => waiting[g.id]).sort(byWaiting);
    return [...list].sort(byWaiting);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChip, mineList, list, ch]);
  const shownTiles = allOpen ? tiles : tiles.slice(0, TILES);

  const tileNote = (g: Game) => {
    const n = waiting[g.id] ?? 0;
    if (n) return null;
    const last = ch?.last[g.id];
    return last ? t.playedAgo(t.ago(((ch?.now ?? nowMs) - last) / 1000)) : t.noOneYet;
  };

  const friends = social?.friends ?? [];
  const on = friends.filter((f) => online.has(f.id));
  const off = friends.filter((f) => !online.has(f.id));
  const mine = ch?.mine && (ch.mine.until ?? 0) > nowMs ? ch.mine : null;
  const fromFriends = (ch?.friends ?? []).filter((e) => !mine || e.code !== mine.code);
  const left = (until: number) => {
    const s = Math.max(0, Math.round((until - nowMs) / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  const personRow = (f: Social["friends"][number], isOn: boolean) => {
    const fl = parseFlair(f.hat);
    return (
      <li key={f.id} className={x.person}>
        <button type="button" className={x.who} onClick={() => setCard(f.id)}>
          <span className={isOn ? x.dot : undefined}>
            <FramedAvatar name={f.name} frame={fl.frame} avatar={fl.avatar} size="md" />
          </span>
          <span className={x.whoText}>
            <b className={fl.frame !== "none" ? nameClass(fl.frame) : undefined}>{f.name}</b>
            <small className={isOn ? x.on : undefined}>{isOn ? t.online : f.seen ? t.lastSeen(t.ago(Date.now() / 1000 - f.seen)) : t.level(f.level)}</small>
          </span>
        </button>
        <button type="button" className={`${x.out} ${x.small}`} onClick={() => setPick({ to: { id: f.id, name: f.name } })}>
          {t.challenge}
        </button>
      </li>
    );
  };

  const pickList = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale);
    const pool = pick?.to ? [...list] : list;
    return pool
      .filter((g) => !q || g.name[locale].toLocaleLowerCase(locale).includes(q) || g.name.en.toLowerCase().includes(q))
      .sort((a, b) => (favs.indexOf(a) + 1 || 999) - (favs.indexOf(b) + 1 || 999));
  }, [list, query, locale, favs, pick]);
  const pickedGame = list.find((g) => g.id === picked);

  const go = () => {
    if (!pickedGame) return;
    if (pick?.to) wantChallenge(pickedGame.id, pick.to.id, pick.to.name);
    else wantPost(pickedGame.id, scope);
    location.href = href(pickedGame, "invite");
  };

  const icon = (d: React.ReactNode, size = 18) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
  const addIcon = icon(
    <>
      <circle cx="10" cy="8" r="4" />
      <path d="M3 20c1-4 4-6 7-6s6 2 7 6M19 8v6M16 11h6" />
    </>,
  );
  const chevron = icon(<path d="M9 6l6 6-6 6" />, 14);

  // not signed in: nothing but the sign-up card (Shoaib, 26 Nov 2026)
  if (ready && !signed)
    return (
      <div className={`${t2.page} ${x.gatePage}`}>
        <PageTracker page="together" locale={locale} />
        <section className={x.gate} aria-labelledby="fr-gate">
          <div className={x.gateFaces} aria-hidden="true">
            <span style={{ background: "#ff7aa2" }}>M</span>
            <span style={{ background: "var(--splash)" }}>S</span>
            <span style={{ background: "var(--ripple)" }}>A</span>
          </div>
          <h1 id="fr-gate" className={x.gateTitle}>
            {t.gateTitle}
          </h1>
          <p className={x.gateSub}>{t.gateSub}</p>
          <ul className={x.gatePerks}>
            {t.gatePerks.map((p) => (
              <li key={p}>
                <span aria-hidden="true">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <SignUpForm locale={locale} onDone={() => (refresh(), loadCh())} />
          <p className={x.gateNote}>{t.noEmail}</p>
        </section>
      </div>
    );

  const faceList = [...on, ...off];
  const shownFriends = allFriends ? faceList : faceList.slice(0, 7);
  return (
    <div className={`${t2.page} ${x.fpage}`}>
      <PageTracker page="together" locale={locale} />
      <div className={x.titleRow}>
        <h1 className={t2.title}>{t.title}</h1>
        {signed && age !== 2 && (
          <button type="button" className={`${x.out} ${x.addBtn}`} onClick={() => needAge(() => (setSentNote(false), setAddOpen(true)))}>
            {addIcon}
            <span>{t.addFriend}</span>
          </button>
        )}
      </div>

      <JoinWithCode locale={locale} />

      <div className={x.cols}>
        <div className={x.left}>
          {age === 2 ? (
            <p className={x.empty}>{t.youngBody}</p>
          ) : (
            <>
              {!!social?.incoming.length && (
                <section className={`${x.card} ${x.reqCard}`} aria-labelledby="fr-req">
                  <p id="fr-req" className={x.sub}>
                    {t.requests(social.incoming.length).toUpperCase()}
                  </p>
                  <ul className={x.people}>
                    {social.incoming.map((p) => {
                      const fl = parseFlair(p.hat);
                      return (
                        <li key={p.id} className={x.person}>
                          <button type="button" className={x.who} onClick={() => setCard(p.id)}>
                            <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="md" />
                            <span className={x.whoText}>
                              <b>{p.name}</b>
                              <small>{p.game ? t.playedTogether(games.find((g) => g.id === p.game)?.name[locale] ?? p.game) : t.level(p.level)}</small>
                            </span>
                          </button>
                          <button type="button" className={`${x.out} ${x.small}`} onClick={() => needAge(() => void acceptFriend(p.id).catch(() => null))}>
                            {t.accept}
                          </button>
                          <button type="button" className={`${x.out} ${x.small} ${x.iconOnly}`} aria-label={tg.later} title={tg.later} onClick={() => void declineFriend(p.id).catch(() => null)}>
                            {icon(<path d="M6 6l12 12M18 6L6 18" />, 14)}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {/* phones: friends as a row of faces, online first */}
              <section className={x.facesSec} aria-label={t.title}>
                <div className={x.facesHead}>
                  <p className={x.sub}>{on.length ? `${t.title} · ${t.onlineNow(on.length)}`.toUpperCase() : t.title.toUpperCase()}</p>
                  {faceList.length > 7 && (
                    <button type="button" className={x.linkBtn} onClick={() => setAllFriends((v) => !v)} aria-expanded={allFriends}>
                      {allFriends ? tg.close : t.seeAll(faceList.length)}
                    </button>
                  )}
                </div>
                <ul className={x.faces} data-all={allFriends ? "" : undefined}>
                  <li>
                    <button type="button" className={x.face} onClick={() => (setSentNote(false), setAddOpen(true))}>
                      <span className={x.faceAdd}>{addIcon}</span>
                      <small>{t.addShort}</small>
                    </button>
                  </li>
                  {shownFriends.map((f) => {
                    const fl = parseFlair(f.hat);
                    const isOn = online.has(f.id);
                    return (
                      <li key={f.id}>
                        <button type="button" className={x.face} onClick={() => setCard(f.id)}>
                          <span className={isOn ? x.dot : undefined}>
                            <FramedAvatar name={f.name} frame={fl.frame} avatar={fl.avatar} size="md" />
                          </span>
                          <small className={isOn ? undefined : x.faceOff}>{f.name}</small>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {friends.length === 0 && <p className={x.empty}>{t.noFriends}</p>}
              </section>

              {/* computers: the list with Challenge on each */}
              <section className={`${x.card} ${x.listSec}`} aria-labelledby="fr-friends">
                <h2 id="fr-friends" className={x.srOnly}>
                  {t.title}
                </h2>
                {friends.length === 0 ? (
                  <p className={x.empty}>{t.noFriends}</p>
                ) : (
                  <>
                    {on.length > 0 && (
                      <>
                        <p className={x.sub}>{t.onlineNow(on.length).toUpperCase()}</p>
                        <ul className={x.people}>{on.map((f) => personRow(f, true))}</ul>
                      </>
                    )}
                    {off.length > 0 && (
                      <>
                        <button type="button" className={x.fold} aria-expanded={showOff || on.length === 0} onClick={() => setShowOff((v) => !v)}>
                          {t.offline(off.length).toUpperCase()} {showOff || on.length === 0 ? "▾" : "▸"}
                        </button>
                        {(showOff || on.length === 0) && <ul className={x.people}>{off.map((f) => personRow(f, false))}</ul>}
                      </>
                    )}
                  </>
                )}
              </section>
            </>
          )}
        </div>

        <div className={x.right}>
          <section aria-labelledby="fr-open">
            <div className={x.head}>
              <h2 id="fr-open" className={x.h2}>
                {totalWaiting > 0 && <span className={t2.live} aria-hidden="true" />}
                {t.openTitle}
              </h2>
              <button type="button" className={`${x.out} ${x.small}`} onClick={() => needAccount(() => (setPicked(null), setPick({})))}>
                + {t.post}
              </button>
            </div>

            {fromFriends.map((e) => {
              const g = games.find((y) => y.id === e.game);
              const fl = parseFlair(e.hat);
              return (
                <div key={e.code} className={`${x.banner} ${x.bannerHot}`}>
                  <FramedAvatar name={e.name} frame={fl.frame} avatar={fl.avatar} size="md" />
                  <span className={x.whoText} style={{ flex: 1 }}>
                    <b>{t.friendPosted(e.name, g?.name[locale] ?? e.game)}</b>
                    <small>{t.timeLeft(left(e.until ?? e.at + 600_000))}</small>
                  </span>
                  <button type="button" className={`${x.go} ${x.small}`} onClick={() => void take({ code: e.code })}>
                    {t.playNow}
                  </button>
                </div>
              );
            })}

            {mine && (
              <div className={`${x.banner} ${x.bannerMine}`}>
                <span className={x.bannerArt}>{(() => { const g = games.find((y) => y.id === mine.game); return g ? <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} /> : null; })()}</span>
                <span className={x.whoText} style={{ flex: 1 }}>
                  <b>{t.yourChallenge(games.find((g) => g.id === mine.game)?.name[locale] ?? mine.game)}</b>
                  <small>{t.timeLeft(left(mine.until ?? 0))}</small>
                </span>
                <span className={x.bannerActs}>
                  <button type="button" className={`${x.quiet} ${x.small}`} onClick={() => void cancelChallenge().catch(() => null).then(loadCh)}>
                    {t.cancelIt}
                  </button>
                  <a className={`${x.out} ${x.small}`} href={`/t/${mine.code}`}>
                    {t.backToMine}
                  </a>
                </span>
              </div>
            )}

            {ch && totalWaiting === 0 && !fromFriends.length && !mine && (
              <div className={x.quietCard}>
                <p>
                  <b>{t.quiet}</b>
                  {t.quietBody}
                </p>
              </div>
            )}

            {ch && (
              <>
                <div className={x.chips} role="radiogroup" aria-label={t.openTitle}>
                  {totalWaiting > 0 && (
                    <button type="button" role="radio" aria-checked={activeChip === "most"} className={x.chip} onClick={() => (setChip("most"), setAllOpen(false))}>
                      {t.mostWaiting}
                    </button>
                  )}
                  {mineList.length > 0 && (
                    <button type="button" role="radio" aria-checked={activeChip === "mine"} className={x.chip} onClick={() => (setChip("mine"), setAllOpen(false))}>
                      {t.yourGames}
                    </button>
                  )}
                  <button type="button" role="radio" aria-checked={activeChip === "all"} className={x.chip} onClick={() => (setChip("all"), setAllOpen(false))}>
                    {t.allChip}
                  </button>
                </div>
                <div className={x.tiles}>
                  {shownTiles.map((g) => {
                    const n = waiting[g.id] ?? 0;
                    const note = tileNote(g);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        className={x.tile}
                        onClick={() => (n > 0 ? void take({ game: g.id }) : needAccount(() => (setPicked(g.id), setScope(0), setPick({}))))}
                      >
                        <span className={x.tileArt}>
                          <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                          {n > 0 && (
                            <span className={x.count}>
                              <i aria-hidden="true" />
                              {t.waiting(n)}
                            </span>
                          )}
                        </span>
                        <span className={x.tileBody}>
                          <b>{g.name[locale]}</b>
                          <span className={x.tileRow}>
                            <small>{note ?? ""}</small>
                            <span className={n > 0 ? x.tileGo : x.tileAct}>
                              {n > 0 ? t.playNow : t.postOne}
                              {chevron}
                            </span>
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                {!allOpen && tiles.length > TILES && (
                  <button type="button" className={x.linkBtn} onClick={() => setAllOpen(true)}>
                    {activeChip === "most" ? t.allGames(tiles.length) : `${t.allChip} · ${tiles.length}`}
                    {chevron}
                  </button>
                )}
              </>
            )}
            {msg && (
              <p className={x.err} role="status">
                {msg}
              </p>
            )}
          </section>

          {recent.length > 0 && (
            <section className={t2.sec} aria-labelledby="tg-again">
              <h2 id="tg-again" className={x.h2}>
                {tg.playAgain}
              </h2>
              <ul className={t2.again}>
                {recent.map((r) => {
                  const g = games.find((y) => y.id === r.game)!;
                  const first = r.others[0];
                  const fl = parseFlair(first.hat);
                  const names = r.others.length > 2 ? `${r.others.slice(0, 2).map((o) => o.name).join(", ")} ${tg.more(r.others.length - 2)}` : r.others.map((o) => o.name).join(", ");
                  const result = r.you > r.them ? tg.won(r.you, r.them) : r.you < r.them ? tg.lost(r.you, r.them) : r.you + r.them > 0 ? tg.tied(r.you, r.them) : "";
                  const one = r.others.length === 1;
                  return (
                    <li key={r.code} className={t2.row}>
                      <FramedAvatar name={first.name} frame={fl.frame} avatar={fl.avatar} size="md" />
                      <span className={t2.rowText}>
                        <b className={one && fl.frame !== "none" ? nameClass(fl.frame) : undefined}>{names}</b>
                        <small>{[g.name[locale], result, agoDay(locale, r.at)].filter(Boolean).join(" · ")}</small>
                      </span>
                      <a
                        className={`${x.out} ${x.small}`}
                        href={`${href(g, "invite")}${r.size > 2 ? `&seats=${r.size}` : ""}`}
                        rel="nofollow"
                        onClick={(e) => {
                          const people = r.others.filter((o) => o.id);
                          if (people.length) askRematch({ game: r.game, to: people.map((o) => o.id!), names: people.map((o) => o.name), hats: people.map((o) => o.hat) });
                          else if (one) {
                            // nobody at that table can be asked (they had no account): they're busy or gone, like anyone who left
                            e.preventDefault();
                            setAway({ code: r.code, text: (Math.random() < 0.5 ? tg.busyNow : tg.offlineNow)(first.name) });
                          }
                        }}
                      >
                        {one ? tg.rematch : tg.inviteAgain}
                      </a>
                      {away?.code === r.code && (
                        <small className={t2.awayNote} role="status">
                          {away.text}
                        </small>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </div>

      {/* add a friend by username */}
      <Sheet open={addOpen} onClose={() => setAddOpen(false)} title={t.addFriend} closeLabel={tg.close}>
        <form className={x.add} onSubmit={addByName}>
          <input
            className={x.input}
            value={name}
            maxLength={20}
            autoComplete="off"
            autoCapitalize="none"
            placeholder={t.addByName}
            aria-label={t.addFriend}
            onChange={(e) => (setName(e.target.value), setSentNote(false))}
          />
          <button type="submit" className={x.go} disabled={!name.trim()}>
            {t.send}
          </button>
        </form>
        {sentNote && (
          <p className={x.addNote} role="status">
            {t.sentNote}
          </p>
        )}
      </Sheet>

      {/* post a challenge / challenge a friend */}
      <Sheet
        open={!!pick}
        onClose={() => setPick(null)}
        title={pick?.to ? `${t.challenge} · ${pick.to.name}` : t.postTitle}
        closeLabel={tg.close}
        footer={
          <div className={x.foot}>
            <button type="button" className={x.go} disabled={!pickedGame} onClick={go}>
              {pickedGame ? (pick?.to ? `${t.challenge} · ${pickedGame.name[locale]}` : t.postGame(pickedGame.name[locale])) : pick?.to ? t.challenge : t.post}
            </button>
            {!pick?.to && <small>{t.staysUp}</small>}
          </div>
        }
      >
        {!pick?.to && (
          <>
            <span className={x.label}>{t.whoCan}</span>
            <div className={x.scope} role="radiogroup" aria-label={t.whoCan}>
              <button type="button" role="radio" aria-checked={scope === 0} className={x.chip} onClick={() => setScope(0)}>
                {t.anyone}
              </button>
              <button type="button" role="radio" aria-checked={scope === 1} className={x.chip} onClick={() => setScope(1)}>
                {t.friendsOnly}
              </button>
            </div>
          </>
        )}
        <div className={t2.pickTop}>
          <input className={`${t2.search} ${x.input}`} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.findGame} aria-label={t.findGame} />
        </div>
        <ul className={x.pickList} role="radiogroup" aria-label={t.findGame}>
          {pickList.map((g) => (
            <li key={g.id}>
              <button type="button" role="radio" aria-checked={picked === g.id} className={x.pickRow} onClick={() => setPicked(g.id)}>
                <span className={x.pickThumb}>
                  <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                </span>
                <span className={x.whoText} style={{ flex: 1 }}>
                  <b>{g.name[locale]}</b>
                  {(waiting[g.id] ?? 0) > 0 && <small className={x.on}>{t.waiting(waiting[g.id])}</small>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Sheet>

      {card && <PlayerCard locale={locale} id={card} onClose={() => (setCard(null), refresh())} />}
      {asking && (
        <AgeCheck
          locale={locale}
          open
          onClose={() => setAsking(null)}
          onDone={(a) => {
            setAge(a);
            const fn = asking;
            setAsking(null);
            if (a === 1) fn();
          }}
        />
      )}
      {signing && <SignUpSheet locale={locale} open={signing} onClose={() => setSigning(false)} onDone={() => (setSigning(false), refresh(), loadCh())} />}
    </div>
  );
}
