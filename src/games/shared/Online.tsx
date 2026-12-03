"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRoomSlots } from "./roomSlots";
import type { Locale } from "@/lib/i18n";
import ms from "../minesweeper/minesweeper.module.css";
import { fmtTime, onlineStrings, onlineWords, optionLabel, optionText, type OnlineStrings } from "./onlineStrings";
import {
  cleanCode,
  defaultOptions,
  hopsCanFill,
  hostOf,
  metaOf,
  showCode,
  validCode,
  WAIT_FOR_PLAYER_S,
  LONG_WAIT_S,
  EMOTE_LEVELS,
  type TableGame,
  type TableOptions,
  type TableView,
  checkOptions,
  isPartyRoom,
} from "./tableProtocol";
import { partyWords } from "./partyWords";
import type { TableApi } from "./useTable";
import { takePlayLink } from "./playLink";
import { postWished, wantPost } from "@/lib/social";
import { getAccount } from "@/lib/account";
import { rematchWords } from "./rematchWords";
import o from "./online.module.css";
import { HopsBadge } from "@/components/HopsBadge";
import { FRAME_LOOK, parseFlair } from "@/lib/rewards";
import { SupporterBadge } from "@/components/SupporterBadge";
import { FramedAvatar, nameClass } from "@/components/Flair";
import { useRewardsWords } from "@/lib/rewardsWordsLazy";
import { retentionStrings } from "@/lib/retentionStrings";
import { useOnline } from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import { OfflineOnlineNotice } from "@/components/Offline";
import dynamic from "next/dynamic";
import { withSlices } from "@/lib/localeSlices";

/** Typed chat, only at private tables: loaded when one has it. */
// the chat text comes in the page's language only (withSlices)
const TableChat = dynamic(() => withSlices(import("./TableChat")).then((x) => x.TableChat), { ssr: false });

/** Asks the game to leave Online/Race mode for its normal mode (GameShell and the games with their own frame listen). */
export const ONLINE_CLOSE_EVENT = "gl-online-close";
export const closeOnline = () => window.dispatchEvent(new CustomEvent(ONLINE_CLOSE_EVENT));
/** A game with its own start card goes back to it when the online card's × is pressed (GameShell's own handler only
 *  switches modes, and own-frame games keep their phase themselves). The latest `back` is always the one called. */
export function useOnlineClose(back: () => void) {
  const ref = useRef(back);
  ref.current = back;
  useEffect(() => {
    const on = () => ref.current();
    window.addEventListener(ONLINE_CLOSE_EVENT, on);
    return () => window.removeEventListener(ONLINE_CLOSE_EVENT, on);
  }, []);
}

/** Seat colours for games that don't have their own (races, the bar's dots). */
export const SEAT_COLORS = ["#C8F53B", "#FF8A57", "#1FD1C1", "#B79CFF"];

/** Re-render every `ms` while `on`, for countdowns. */
export function useTick(on: boolean, ms = 250) {
  const [, tick] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => tick((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [on, ms]);
}

/** The host's seat (a table server from before hosts existed: the first person at the table). */

/** The seat sizes a host can pick for a game. */
/** The seat count and options of the last table you opened per game, so a Together Invite can skip asking again. */
type Setup = { size?: number; opts?: TableOptions };
const SETUP_KEY = "gl-table-setup";
function lastSetup(game: TableGame): Setup | null {
  try {
    return (JSON.parse(localStorage.getItem(SETUP_KEY) ?? "{}") as Record<string, Setup>)[game] ?? null;
  } catch {
    return null;
  }
}
function saveSetup(game: TableGame, v: Setup) {
  try {
    const all = JSON.parse(localStorage.getItem(SETUP_KEY) ?? "{}") as Record<string, Setup>;
    all[game] = v;
    localStorage.setItem(SETUP_KEY, JSON.stringify(all));
  } catch {
    /* storage blocked: the picker just asks again */
  }
}

const sizesOf = (game: TableGame) => {
  const meta = metaOf(game);
  return meta.sizes ?? Array.from({ length: meta.seats.max - meta.seats.min + 1 }, (_, k) => meta.seats.min + k);
};

/**
 * A table's options as rows of pills (radio buttons), for the invite screen and, between games, for the
 * host. `onPick` null: read-only (shows the chosen value and what it means).
 */
export function OptionPills({
  game,
  t,
  value,
  onPick,
}: {
  game: TableGame;
  t: OnlineStrings;
  value: TableOptions;
  onPick: ((key: string, v: string) => void) | null;
}) {
  const specs = Object.entries(metaOf(game).options ?? {}).filter(([, sp]) => sp.values.filter((v) => !sp.hidden?.includes(v)).length > 1);
  if (!specs.length) return null;
  return (
    <div className={o.opts}>
      {specs.map(([key, spec]) => {
        const cur = value[key] ?? spec.default;
        const about = optionText(t, key, cur).about;
        if (!onPick)
          return (
            <p key={key} className={o.optLine}>
              <span>{optionLabel(t, key)}</span> <b>{optionText(t, key, cur).pill}</b>
              {about && <small>{about}</small>}
            </p>
          );
        return (
          <div key={key} className={o.optGroup} role="radiogroup" aria-label={optionLabel(t, key)}>
            <span className={o.optName} data-ol="optname">{optionLabel(t, key)}</span>
            <div className={o.pills}>
              {spec.values.filter((v) => !spec.hidden?.includes(v)).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={v === cur}
                  className={`${o.pill} ${v === cur ? o.pillOn : ""}`}
                  data-ol="pill"
                  onClick={() => onPick(key, v)}
                >
                  {optionText(t, key, v).pill}
                </button>
              ))}
            </div>
            {about && <small className={o.optAbout}>{about}</small>}
          </div>
        );
      })}
    </div>
  );
}

/** Device setting for the "Hops fills empty seats" switch ("0" = real players only). */
const HOPS_FILL_KEY = "gl-hops-fill";
/** Whether a table of this game can be played with exactly n people. */
const canSeat = (game: TableGame, n: number) => {
  const m = metaOf(game);
  return n >= m.seats.min && n <= m.seats.max && (!m.sizes || m.sizes.includes(n));
};

/** The card over the board while choosing how to play online, looking for someone, or waiting for friends. */
export function OnlineOverlay({
  table,
  locale,
  game,
  intro: gameIntro,
  noHops = false,
  look,
  peopleOnly = false,
  heading,
  preset,
}: {
  table: TableApi;
  locale: Locale;
  game: TableGame;
  /** Options preselected on the invite screen (a variation page: Hopsketch's Christmas words). */
  preset?: TableOptions;
  intro?: string;
  /** Hops doesn't sit in for missing players in this game (the start button says so). */
  noHops?: boolean;
  /** A class that restyles the lobby in the game's own look (its parts carry `data-ol`); Hops isn't shown. */
  look?: string;
  /** A straight 1v1 between people (Ragdoll Ruckus): quick match only ever finds a real player, no Hops switch. */
  peopleOnly?: boolean;
  /** The game's own heading for the first screen. */
  heading?: string;
}) {
  const t = onlineWords(locale, game);
  const meta = metaOf(game);
  const [copied, setCopied] = useState<"link" | "code" | null>(null);
  // the posted challenge's time left ticks on its waiting card
  const [nowMs, setNowMs] = useState(() => Date.now());
  const postedUntil = table.posted?.until;
  useEffect(() => {
    if (!postedUntil) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [postedUntil]);
  const clock = (ms: number) => {
    const sec = Math.ceil(ms / 1000);
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  };
  const [picking, setPicking] = useState(false);
  /** Posting an open challenge: the card asks only how many players (fillers take every seat nobody takes). */
  const [posting, setPosting] = useState(false);
  /** Invite screen of a game with options: the host's choices so far. */
  const [opts, setOpts] = useState<TableOptions>(() => ({ ...defaultOptions(game, true, locale), ...preset }));
  const [size, setSize] = useState(meta.seats.min);
  /** Typing in a friend's table code. */
  const [entering, setEntering] = useState(false);
  const [typed, setTyped] = useState("");
  const [badCode, setBadCode] = useState(false);
  /** "Hops fills empty seats" switch (on by default), remembered on this device. */
  const [realOnlySaved, setRealOnly] = useState(() => {
    try {
      return localStorage.getItem(HOPS_FILL_KEY) === "0";
    } catch {
      return false;
    }
  });
  const flipHops = () =>
    setRealOnly((v) => {
      try {
        localStorage.setItem(HOPS_FILL_KEY, v ? "1" : "0");
      } catch {
        /* storage blocked: the switch still works for this visit */
      }
      return !v;
    });
  /** Hops can never take a seat here (two-seat invite games, Mind Dial, Two Truths): no switch, tables start with the people in them. */
  const hopsless = !hopsCanFill(game);
  /** A one-on-one game: quick match falls back to Hops after the wait (the wait card also offers him), no switch to explain. */
  const duel = meta.seats.max <= 2;
  const realOnly = peopleOnly || hopsless || (!duel && realOnlySaved);
  const netOnline = useOnline();
  const { phase, problem, view } = table;
  // opened from Together (?play=match / invite): start that step at once
  useEffect(() => {
    if (phase !== "idle" || table.available !== true) return;
    const link = takePlayLink();
    if (!link) return;
    if (link.kind === "match" && !meta.friendsOnly) void table.quickMatch(realOnly);
    else if (link.kind === "invite") {
      // skip "How many players?" / the options when the last table you opened for this game already answers them
      const last = lastSetup(game);
      const multi = sizesOf(game).length > 1;
      const n = link.seats && sizesOf(game).includes(link.seats) ? link.seats : last?.size && sizesOf(game).includes(last.size) ? last.size : undefined;
      const hasOpts = !!meta.options && Object.keys(meta.options).length > 0;
      const o2 = last?.opts && checkOptions(game, last.opts) ? last.opts : undefined;
      // posting a challenge (Friends › Post one) never stops on the setup: the defaults do
      const posting = postWished(game);
      // a party room has no seat count: the host opens the room and anyone with the link comes in
      if (isPartyRoom(game) && !posting) void table.invite(meta.seats.max, o2 ?? opts);
      else if (posting || ((!multi || n) && (!hasOpts || o2))) void table.invite(multi ? (n ?? meta.seats.min) : undefined, o2 ?? opts);
      else {
        if (n) setSize(n);
        if (o2) setOpts(o2);
        setPicking(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, table.available]);
  // Together › Rematch: the waiting card is about the people asked; the link is a backup, opened by hand or
  // by itself when nobody has come after 30 s
  const [showLink, setShowLink] = useState(false);
  const [noAnswer, setNoAnswer] = useState(false);
  const askedKey = table.asked?.map((x) => x.name).join(",") ?? "";
  useEffect(() => {
    setShowLink(false);
    setNoAnswer(false);
    if (!askedKey || phase !== "waiting") return;
    const id = setTimeout(() => {
      setNoAnswer(true);
      setShowLink(true);
    }, 30_000);
    return () => clearTimeout(id);
  }, [askedKey, phase]);
  if (phase === "live") return null;
  if (!netOnline && phase === "idle")
    return (
      <div className={`${ms.end} ${o.onBoard}${look ? ` ${look}` : ""}`} role="dialog" aria-label={offlineStrings[locale].onlineTitle}>
        <div className={`${ms.card} ${o.card}`} data-ol="card">
          <OfflineOnlineNotice locale={locale} onBack={closeOnline} />
        </div>
      </div>
    );
  const race = meta.kind === "race";
  const title = heading ?? (race ? t.pickRaceTitle : t.pickTitle);
  const intro = race ? (meta.race === "score" ? t.scoreRace(Math.round((meta.duration ?? 180) / 60)) : t.raceIntro) : (gameIntro ?? null);
  const hasOptions = !!meta.options && Object.keys(meta.options).length > 0;
  /** Opened from an invite whose table has closed: name who sent it and lead with inviting them back. */
  const closed = table.closedInvite;
  const post = (n: number | undefined) => {
    const last = lastSetup(game);
    const o2 = last?.opts && checkOptions(game, last.opts) ? last.opts : undefined;
    if (n) saveSetup(game, { size: n, opts: last?.opts });
    wantPost(game, 0);
    setPosting(false);
    void table.invite(n, o2 ?? opts);
  };
  const inviteFriend = () =>
    isPartyRoom(game) ? void table.invite(meta.seats.max) : meta.seats.max > meta.seats.min || hasOptions ? setPicking(true) : void table.invite();

  if (phase === "idle")
    return (
      <div className={`${ms.end} ${o.onBoard}${look ? ` ${look}` : ""}`} role="dialog" aria-label={title}>
        <div className={`${ms.card} ${o.card}`} data-ol="card">
          <button type="button" className={o.close} onClick={closeOnline} aria-label={t.close} data-ol="close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <h2 className={o.title} data-ol="title">{posting ? t.postOpen : picking ? (hasOptions ? t.playFriend : t.seatsTitle) : entering ? t.codeTitle : closed ? t.closedTitle(closed.host) : title}</h2>
          {!picking && !posting && !entering && (closed ? <p className={ms.endBody}>{t.closedBody(closed.host)}</p> : intro && <p className={ms.endBody}>{intro}</p>)}
          {((problem && !(closed && !picking && !entering)) || badCode) && (
            <p className={o.problem} role="alert">
              {badCode
                ? t.badCode
                : problem === "full"
                  ? t.tableFull
                  : problem === "started"
                    ? t.tableStarted
                  : problem === "self"
                    ? t.selfJoin
                  : problem === "gone"
                    ? entering
                      ? t.codeGone
                      : t.tableGone
                    : t.unavailable}
            </p>
          )}
          {entering ? (
            <form
              className={o.codeForm}
              onSubmit={(e) => {
                e.preventDefault();
                const c = cleanCode(typed);
                table.setProblem(null);
                if (!validCode(c)) {
                  setBadCode(true);
                  return;
                }
                setBadCode(false);
                void table.join(c, { anyGame: true }).then((ok) => {
                  if (ok) {
                    setEntering(false);
                    setTyped("");
                  }
                });
              }}
            >
              <input
                className={o.codeInput}
                data-ol="input"
                value={typed}
                onChange={(e) => {
                  setBadCode(false);
                  // shown as "K7Q M2X" while typing; spaces and dashes are ignored
                  const c = cleanCode(e.target.value).slice(0, 6);
                  setTyped(showCode(c));
                }}
                placeholder="K7Q M2X"
                aria-label={t.codeLabel}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                enterKeyHint="go"
                maxLength={7}
                autoFocus
              />
              <p className={o.codeHelp}>{t.codeHelp}</p>
              <button type="submit" className={`${ms.play} ${o.codeJoin}`} data-ol="go" disabled={cleanCode(typed).length !== 6}>
                {t.join}
              </button>
              <button
                type="button"
                className={o.cancel} data-ol="cancel"
                onClick={() => {
                  setEntering(false);
                  setBadCode(false);
                  table.setProblem(null);
                }}
              >
                {t.cancel}
              </button>
            </form>
          ) : posting ? (
            <>
              <div className={o.optGroup} role="radiogroup" aria-label={t.seatsTitle}>
                <span className={o.optName} data-ol="optname">{t.seatsTitle}</span>
                <div className={o.pills}>
                  {sizesOf(game).map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={n === size}
                      className={`${o.pill} ${n === size ? o.pillOn : ""}`}
                      data-ol="pill"
                      onClick={() => setSize(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className={`${ms.play} ${o.create}`} data-ol="go" data-post-go="" onClick={() => post(size)}>
                {t.postOpen}
              </button>
              <button type="button" className={o.cancel} data-ol="cancel" onClick={() => setPosting(false)}>
                {t.cancel}
              </button>
            </>
          ) : picking && hasOptions ? (
            <>
              {sizesOf(game).length > 1 && (
                <div className={o.optGroup} role="radiogroup" aria-label={t.seatsTitle}>
                  <span className={o.optName} data-ol="optname">{t.seatsTitle}</span>
                  <div className={o.pills}>
                    {sizesOf(game).map((n) => (
                      <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={n === size}
                        className={`${o.pill} ${n === size ? o.pillOn : ""}`}
                        data-ol="pill"
                        onClick={() => setSize(n)}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <OptionPills game={game} t={t} value={opts} onPick={(k, v) => setOpts((x) => ({ ...x, [k]: v }))} />
              <button
                type="button"
                className={`${ms.play} ${o.create}`} data-ol="go"
                onClick={() => {
                  saveSetup(game, { size: sizesOf(game).length > 1 ? size : undefined, opts });
                  void table.invite(sizesOf(game).length > 1 ? size : undefined, opts);
                }}
              >
                {t.createTable}
              </button>
              <button type="button" className={o.cancel} data-ol="cancel" onClick={() => setPicking(false)}>
                {t.cancel}
              </button>
            </>
          ) : picking ? (
            <>
              <div className={o.sizes}>
                {sizesOf(game).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={o.size}
                    data-ol="choice"
                    onClick={() => {
                      saveSetup(game, { size: n });
                      void table.invite(n);
                    }}
                  >
                    {t.players(n)}
                  </button>
                ))}
              </div>
              <button type="button" className={o.cancel} data-ol="cancel" onClick={() => setPicking(false)}>
                {t.cancel}
              </button>
            </>
          ) : (
            <>
              {closed && (
                <>
                  <button type="button" className={`${o.choice} ${o.choicePrimary}`} data-ol="choice" data-hot="" onClick={inviteFriend}>
                    <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">🔗</span>
                    <span>
                      <b>{t.inviteBack(closed.host)}</b>
                      <small>{t.playFriendBody}</small>
                    </span>
                  </button>
                  {table.canHops && !hopsless && (
                    <button type="button" className={o.choice} data-ol="choice" onClick={table.playHopsInstead}>
                      <span className={o.choiceIcon} aria-hidden="true" data-ol="ico"><HopsBadge size={22} /></span>
                      <span><b>{t.playHopsInstead}</b></span>
                    </button>
                  )}
                </>
              )}
              {!closed && (
                <button
                  type="button"
                  className={`${o.choice} ${o.choicePrimary}`} data-ol="choice" data-hot=""
                  onClick={inviteFriend}
                >
                  <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">🔗</span>
                  <span>
                    <b>{t.playFriend}</b>
                    <small>{t.playFriendBody}</small>
                  </span>
                </button>
              )}
              {/* Quick match is gone (26 Nov 2026): strangers meet through open challenges on the Friends tab */}
              {!meta.friendsOnly && !closed && (
                <button
                  type="button"
                  className={o.choice}
                  data-ol="choice"
                  onClick={() => {
                    // a challenge asks only "How many players?" (games with a choice); the options are the last
                    // ones used for this game, else the defaults
                    const last = lastSetup(game);
                    if (sizesOf(game).length > 1) {
                      setSize(last?.size && sizesOf(game).includes(last.size) ? last.size : meta.seats.min);
                      setPosting(true);
                      return;
                    }
                    post(undefined);
                  }}
                >
                  <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">⚔</span>
                  <span>
                    <b>{t.postOpen}</b>
                    <small>{t.postOpenBody}</small>
                  </span>
                </button>
              )}
              <button
                type="button"
                className={o.choice}
                data-ol="choice"
                onClick={() => {
                  table.setProblem(null);
                  setEntering(true);
                }}
              >
                <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">#</span>
                <span>
                  <b>{t.haveCode}</b>
                  <small>{t.haveCodeBody}</small>
                </span>
              </button>
              {false && !noHops && !peopleOnly && !hopsless && !duel && (
                <button type="button" role="switch" aria-checked={!realOnly} className={o.hopsSwitch} data-ol="hops" onClick={flipHops}>
                  <span className={o.choiceIcon} aria-hidden="true" data-ol="ico"><HopsBadge size={22} /></span>
                  <span>
                    <b>{t.hopsFill}</b>
                    <small>{realOnly ? t.hopsFillOff : t.hopsFillOn}</small>
                  </span>
                  <span className={`${o.toggle} ${realOnly ? "" : o.toggleOn}`} aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    );

  const friend = phase === "waiting" && !table.isQuick && table.inviteUrl;
  const copy = async (what: "link" | "code" = "link") => {
    try {
      await navigator.clipboard.writeText((what === "code" ? table.code : table.inviteUrl) ?? "");
      setCopied(what);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard blocked: the link and code are on screen to select */
    }
  };
  const share = async () => {
    if (!table.inviteUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({ text: t.shareText, url: table.inviteUrl });
        return;
      } catch {
        /* closed the sheet: fall back to copying */
      }
    }
    await copy();
  };
  const seated = view ? view.seats.filter(Boolean).length : 1;
  const isHost = view ? hostOf(view) === view.you : false;
  const shownOptions = hasOptions ? (view?.options ?? (phase === "joining" ? table.joinOptions : null)) : null;
  const big = !!view && view.size > 2;
  const party = isPartyRoom(game) && !table.isQuick;
  const pw = partyWords[locale];
  /** our own new table after Rematch on Together, with the people asked */
  const rematch = !!friend && !!table.asked?.length && (!view || hostOf(view) === view.you);
  /** A friend who opened the link while the host's phone was away from the page: the table waits for them. */
  const hostSeat = view && !isHost ? view.seats[hostOf(view)] : null;
  const away = !!friend && !rematch && !!hostSeat && !hostSeat.here && !hostSeat.bot ? hostSeat.name : null;
  const tg = rematchWords[locale];

  return (
    <div className={`${ms.end} ${o.onBoard}${look ? ` ${look}` : ""}`} role="dialog" aria-label={friend ? t.inviteTitle : t.looking}>
      <div className={`${ms.card} ${o.card}`} data-ol="card">
        {friend ? (
          <>
            {/* a friend who joined a bigger table: they're in, and the host starts the game */}
            {away ? (
              <>
                <h2 className={o.title} data-ol="title">{t.awayTitle(away)}</h2>
                <p className={ms.endBody}>{t.awayBody(away)}</p>
                <button type="button" className={`${o.choice} ${o.choicePrimary}`} data-ol="choice" data-hot="" onClick={() => void share()}>
                  <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">🔗</span>
                  <span><b>{copied === "link" ? t.copied : t.nudge(away)}</b></span>
                </button>
                {table.canHops && !hopsless && (
                  <button type="button" className={o.choice} data-ol="choice" onClick={table.playHopsInstead}>
                    <span className={o.choiceIcon} aria-hidden="true" data-ol="ico"><HopsBadge size={22} /></span>
                    <span><b>{t.playHopsInstead}</b></span>
                  </button>
                )}
                <p className={o.waiting} data-ol="waiting">
                  <span className={o.dots} aria-hidden="true" /> {t.awayWaiting(away)}
                </p>
              </>
            ) : rematch ? (
              <>
                <span className={o.askedFaces} aria-hidden="true">
                  {table.asked!.map((x) => {
                    const fl = parseFlair(x.hat);
                    return <FramedAvatar key={x.name} name={x.name} frame={fl.frame} avatar={fl.avatar} size="lg" />;
                  })}
                </span>
                <h2 className={o.title} data-ol="title">{tg.waitingFor(table.asked!.map((x) => x.name).join(", "))}</h2>
                <p className={ms.endBody}>{tg.requestSent}</p>
                {noAnswer && (
                  <p className={o.asked} role="status">
                    {tg.notByLake}
                  </p>
                )}
                {!showLink && (
                  <button type="button" className={o.linkToggle} onClick={() => setShowLink(true)}>
                    {tg.sendLink}
                  </button>
                )}
              </>
            ) : (
              table.posted ? (
              <>
                <h2 className={o.title} data-ol="title">{t.postedTitle}</h2>
                <p className={ms.endBody}>{t.postedBody(clock(Math.max(0, table.posted.until - nowMs)))}</p>
                {/* a posted challenge is for anyone: no code or link here (that's Play a friend). Leaving its card needs the
                    "taken" pop-up or notification, which reach accounts only */}
                {table.canHops && !hopsless && !!getAccount()?.user.username && (
                  <button type="button" className={`${o.choice} ${o.choicePrimary}`} data-ol="choice" data-hot="" onClick={() => table.park()}>
                    <span className={o.choiceIcon} aria-hidden="true" data-ol="ico"><HopsBadge size={22} /></span>
                    <span><b>{t.hopsMeanwhile}</b></span>
                  </button>
                )}
                {!!getAccount()?.user.username && (
                  <button type="button" className={o.choice} data-ol="choice" onClick={() => (table.park(false), closeOnline())}>
                    <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">←</span>
                    <span><b>{t.goBack}</b></span>
                  </button>
                )}
              </>
              ) : (
              <>
                <h2 className={o.title} data-ol="title">{party ? (view && !isHost ? t.joinedTitle : pw.roomTitle) : big && view && !isHost ? t.joinedTitle : t.inviteTitle}</h2>
                <p className={ms.endBody}>
                  {party
                    ? view && !isHost
                      ? pw.joinedBody(view.seats[hostOf(view)]?.name ?? t.host)
                      : pw.roomBody
                    : big && view && !isHost
                      ? t.joinedBody(view.seats[hostOf(view)]?.name ?? t.host)
                      : t.inviteBody}
                </p>
              </>
              )
            )}
            {!away && !table.posted && (!rematch || showLink) && (table.code ? (
              <div className={o.codeBox} data-ol="code">
                <span className={o.codeText}>
                  <small>{t.codeLabel}</small>
                  <b aria-label={table.code.split("").join(" ")}>{showCode(table.code)}</b>
                </span>
                <button type="button" className={o.codeCopy} onClick={() => void copy("code")} data-ol="ghost">
                  {copied === "code" ? t.copied : t.copyCode}
                </button>
              </div>
            ) : (
              <input
                className={o.link}
                readOnly
                value={table.inviteUrl ?? ""}
                aria-label={t.inviteTitle}
                onFocus={(e) => e.currentTarget.select()}
              />
            ))}
            {!away && !table.posted && (!rematch || showLink) && (
              <div className={ms.endActions}>
                <button type="button" className={ms.ghost} onClick={() => void copy()} data-ol="ghost">
                  {copied === "link" ? t.copied : t.copy}
                </button>
                <button type="button" className={ms.play} onClick={() => void share()} data-ol="go">
                  {t.share}
                </button>
              </div>
            )}
            {shownOptions && <OptionPills game={game} t={t} value={shownOptions} onPick={null} />}
            {party && view && !away && <PartyLobby view={view} table={table} locale={locale} isHost={isHost} squads={meta.squads} look={o} />}
            {!party && !away && !(rematch && !big) && !(table.posted && !big) && (
              <p className={o.waiting} data-ol="waiting">
                <span className={o.dots} aria-hidden="true" /> {big ? t.atTable(seated, view!.size) : t.waitingFriend}
              </p>
            )}
            {party ? null : big && view && meta.squads && meta.pickSeats ? (
              <div className={o.teams} data-ol="teams">
                {Array.from({ length: Math.ceil(view.size / meta.squads) }, (_, k) => (
                  <div key={k} className={o.team}>
                    <small>{t.team(k + 1)}</small>
                    {Array.from({ length: meta.squads! }, (_, j) => {
                      const i = k * meta.squads! + j;
                      if (i >= view.size) return <span key={j} className={o.teamHops}>{t.hopsMate}</span>;
                      const p = view.seats[i];
                      if (p && !p.bot) {
                        return (
                          <span key={j} className={i === view.you ? o.teamMe : undefined}>
                            {i === view.you ? t.you : p.name}
                            {i === hostOf(view) && <em className={o.hostTag}>{t.host}</em>}
                          </span>
                        );
                      }
                      return (
                        <button key={j} type="button" className={o.teamSit} onClick={() => table.send({ t: "seat", seat: i })}>
                          {t.sitHere}
                        </button>
                      );
                    })}
                  </div>
                ))}
                {isHost && seated >= 2 && (
                  <button type="button" className={ms.ghost} data-ol="ghost" onClick={() => table.send({ t: "shuffle" })}>
                    {t.shuffleTeams}
                  </button>
                )}
              </div>
            ) : big && view && (
              <ul className={o.seated} aria-label={t.atTable(seated, view.size)}>
                {view.seats.map((p, i) =>
                  p ? (
                    <li key={i}>
                      {i === view.you ? t.you : p.name}
                      {i === hostOf(view) && <span className={o.hostTag}>{t.host}</span>}
                    </li>
                  ) : null,
                )}
              </ul>
            )}
            {!party && big && isHost && seated >= 2 && realOnly && !noHops && canSeat(game, seated) && (
              <button type="button" className={`${o.choice} ${o.choicePrimary}`} data-ol="choice" data-hot="" onClick={() => table.start(false)}>
                <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">▶</span>
                <span>
                  <b>{t.startWith(seated)}</b>
                </span>
              </button>
            )}
            {!party && big && isHost && seated >= 2 && !hopsless && (
              <button type="button" className={o.choice} data-ol="choice" onClick={() => table.start()}>
                <span className={o.choiceIcon} aria-hidden="true" data-ol="ico"><HopsBadge size={22} /></span>
                <span>
                  <b>{noHops ? t.startNowPlain : realOnly ? t.letHopsFill : t.startNow}</b>
                </span>
              </button>
            )}
          </>
        ) : (
          <>
            <h2 className={o.title} data-ol="title">{table.hopsTook ? t.hopsTookTitle : table.waitedOut ? t.nobodyYet : phase === "joining" ? t.joining : table.creating ? t.creating : t.looking}</h2>
            {table.hopsTook && (
              <p className={ms.endBody}>
                <HopsBadge size={22} /> {t.hopSits}
              </p>
            )}
            {table.waitedOut && (
              <>
                <p className={ms.endBody}>{t.nobodyYetBody}</p>
                <button type="button" className={`${o.choice} ${o.choicePrimary}`} data-ol="choice" data-hot="" onClick={() => void table.quickMatch(true)}>
                  <span className={o.choiceIcon} aria-hidden="true" data-ol="ico">⚡</span>
                  <span><b>{t.keepLooking}</b></span>
                </button>
                {!peopleOnly && <button type="button" className={o.choice} data-ol="choice" onClick={table.playHopsInstead}>
                  <span className={o.choiceIcon} aria-hidden="true" data-ol="ico"><HopsBadge size={22} /></span>
                  <span><b>{t.playHopsInstead}</b></span>
                </button>}
              </>
            )}
            {shownOptions && <OptionPills game={game} t={t} value={shownOptions} onPick={null} />}
            {big && phase === "waiting" && <p className={ms.endBody}>{t.atTable(seated, view!.size)}</p>}
            {table.waitLeft !== null && (
              <>
                <div className={o.wait} aria-hidden="true">
                  <span style={{ width: `${(table.waitLeft / (realOnly ? LONG_WAIT_S : WAIT_FOR_PLAYER_S)) * 100}%` }} />
                </div>
                <p className={ms.endBody}>{realOnly ? t.lookingReal(table.waitLeft) : t.lookingBody(table.waitLeft)}</p>
              </>
            )}
          </>
        )}
        <button type="button" className={o.cancel} data-ol="cancel" onClick={table.leave}>
          {t.cancel}
        </button>
      </div>
    </div>
  );
}

/** Who's at the table, whose turn it is, the table score, emotes and connection notices. */
export function OnlineBar({
  table,
  locale,
  colors = SEAT_COLORS,
  showTurn = true,
  coop = false,
  ownChat = false,
  plates = false,
}: {
  table: TableApi;
  locale: Locale;
  /** Colour per seat (seat 0 first). */
  colors?: string[];
  showTurn?: boolean;
  /** Co-op games (the pair wins or loses together): no score between the two seats. */
  coop?: boolean;
  /** The game draws the players as plates on the board's edges (SeatPlates): no seat chips here, and the score,
   *  reactions, chat and table menu go in the frame's bar (RoomSlots), the chat panel beside the table. */
  plates?: boolean;
  /** The game shows the table chat in its own sheet (Escape Room): no second Chat button here. */
  ownChat?: boolean;
}) {
  const slots = useRoomSlots();
  const rw = useRewardsWords(locale);
  const t = onlineStrings[locale];
  const achNames = retentionStrings[locale].ach.items;
  const v = table.view;
  useTick(!!v && v.status === "playing", 500);
  /** The host's list of people to hand the role to is open. */
  const [handing, setHanding] = useState(false);
  /** "Ana is the host now", for a few seconds after the role moves. */
  const [hostNote, setHostNote] = useState<string | null>(null);
  const prevHost = useRef<number | null>(null);
  const hostNow = v && table.phase === "live" ? hostOf(v) : null;
  useEffect(() => {
    const was = prevHost.current;
    prevHost.current = hostNow;
    if (was === null || hostNow === null || was === hostNow || hostNow < 0 || !v || !(v.invite || v.size > 2)) return;
    setHanding(false);
    setHostNote(hostNow === v.you ? t.youHostNow : t.hostNow(v.seats[hostNow]?.name ?? ""));
    const id = setTimeout(() => setHostNote(null), 5000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hostNow]);
  if (!v || table.phase !== "live") return null;
  const left = v.turnEnds ? Math.max(0, Math.ceil((table.local(v.turnEnds) - Date.now()) / 1000)) : null;
  // you first, then the others in seat order
  const order = [v.you, ...v.seats.map((_, i) => i).filter((i) => i !== v.you)];
  const two = v.size === 2;
  const away = v.seats.find((p, i) => i !== v.you && p && !p.here && !p.bot);
  const host = hostOf(v);
  const isHost = host === v.you;
  /** The host role only does something at private tables and bigger ones; elsewhere it isn't shown. */
  const hostMatters = !!v.invite || v.size > 2;
  const opts = v.options ?? defaultOptions(v.game);
  /** Other people at the table, who could be made host (an account or guest with an id: a filler player has none). */
  const people = v.seats.map((p, i) => (i !== v.you && p && !p.bot && p.id ? i : -1)).filter((i) => i >= 0);
  const specs = metaOf(v.game).options ?? {};
  const hasOptions = Object.keys(specs).length > 0;
  /** Options worth showing during a game (Chess: the time control). */
  const tags = Object.keys(specs).filter((k) => specs[k].tag);

  const chip = (i: number) => {
    const p = v.seats[i];
    // what the player wears (Me → Rewards): a ring of their frame round the seat disc, name colour and title
    const fl = p && !p.bot ? parseFlair(p.hat) : null;
    const look = fl ? FRAME_LOOK[fl.frame] : undefined;
    const ring = look ? { boxShadow: `0 0 0 2px var(--surface-raised), 0 0 0 4px ${look.name}` } : undefined;
    const title = fl && fl.title !== "none" ? (achNames[fl.title]?.[0] ?? rw?.names[fl.title] ?? fl.title) : "";
    const active = showTurn && v.status === "playing" && v.turn === i;
    const right = two && i !== v.you;
    const gone = p && !p.here && !p.bot ? o.gone : "";
    // people show their avatar in their frame, with their piece colour as a dot; Hops and empty seats the plain disc
    const face =
      fl && p ? (
        <span className={`${o.face} ${gone}`} aria-hidden="true">
          <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="sm" />
          <i className={o.faceDot} style={{ background: colors[i % colors.length] }} />
        </span>
      ) : (
        <span className={`${o.disc} ${gone}`} style={{ background: colors[i % colors.length], ...ring }} aria-hidden="true" />
      );
    return (
      <div key={i} className={`${o.player} ${right ? o.right : ""} ${active ? o.active : ""}`}>
        {!right && face}
        {right && active && left !== null && <span className={`${o.clock} ${left <= 10 ? o.hurry : ""}`}>{t.secs(left)}</span>}
        <span className={o.who}>
          <span className={o.nameLine}>
            <b className={fl ? nameClass(fl.frame) : undefined} style={look ? { color: look.name } : undefined}>{i === v.you ? t.you : p?.bot ? t.hop : (p?.name ?? "…")}</b>
            {p && !p.bot && p.cc && /^[A-Z]{2}$/.test(p.cc) && (
              <img className={o.flag} src={`/flags/${p.cc.toLowerCase()}.svg`} alt={p.cc} title={p.cc} width={16} height={12} loading="lazy" />
            )}
            {fl && <SupporterBadge sup={fl.sup} locale={locale} icon />}
          </span>
          <small>
            {/* the host tag sits on this line so the name keeps the room it needs */}
            {hostMatters && i === host && <span className={o.hostTag}>{t.host}</span>}
            {p?.bot ? <HopsBadge size={14} /> : title ? `${title} · Lv ${p?.level ?? 1}` : `Lv ${p?.level ?? 1}`}
          </small>
        </span>
        {!right && active && left !== null && <span className={`${o.clock} ${left <= 10 ? o.hurry : ""}`}>{t.secs(left)}</span>}
        {two && !right && null}
        {right && face}
        {!two && <span className={o.chipScore}>{v.score[i]}</span>}
      </div>
    );
  };

  if (plates) {
    const notes: ReactNode[] = [];
    if (!table.connected) notes.push(t.reconnecting);
    else if (away && v.status === "playing") notes.push(t.away(away.name));
    if (v.status === "playing" && v.size === 2 && v.seats[v.you]?.missed === 1) notes.push(t.missedOnce);
    if (hostNote) notes.push(hostNote);
    const tools = (
      <>
        {two && !coop && (
          <span className={o.barScore} data-bar-score aria-label={t.tableScore}>
            <b>{v.score[v.you]}</b>
            <i aria-hidden="true">–</i>
            <b>{v.score[order[1]]}</b>
          </span>
        )}
        <EmotePicker table={table} locale={locale} className={o.barTool} down />
        {v.chat && !ownChat && <TableChat table={table} locale={locale} colors={colors} slot={slots?.chat} bar={o.barTool} />}
      </>
    );
    const strip = (
      <>
        {notes.map((n, i) => (
          <p key={i} className={o.notice} role="status">
            {n}
          </p>
        ))}
        {hasOptions && v.status === "over" && v.invite && (
          <div className={o.settings}>
            <span className={o.optName} data-ol="optname">{t.settings}</span>
            <OptionPills game={v.game} t={t} value={opts} onPick={isHost ? (k, val) => table.setOptions({ [k]: val }) : null} />
          </div>
        )}
      </>
    );
    return (
      <>
        <TableMenu table={table} locale={locale} people={hostMatters && isHost ? people : []} startNext={isHost && v.status === "over" && v.size > 2} />
        {slots?.tools ? createPortal(tools, slots.tools) : <div className={o.actions}>{tools}</div>}
        {(notes.length > 0 || (hasOptions && v.status === "over" && v.invite)) && <div className={`${o.bar} ${o.plateStrip}`} data-ol="strip">{strip}</div>}
      </>
    );
  }

  return (
    <div className={o.bar}>
      {two ? (
        <div className={o.players}>
          {chip(order[0])}
          {coop ? (
            <span className={o.score} aria-hidden="true">&amp;</span>
          ) : (
            <span className={o.score} aria-label={t.tableScore}>
              <b>{v.score[order[0]]}</b>–<b>{v.score[order[1]]}</b>
            </span>
          )}
          {chip(order[1])}
        </div>
      ) : (
        <div className={o.grid}>{order.map(chip)}</div>
      )}
      {!table.connected && <p className={o.notice}>{t.reconnecting}</p>}
      {table.connected && away && v.status === "playing" && <p className={o.notice}>{t.away(away.name)}</p>}
      {v.status === "playing" && v.size === 2 && v.seats[v.you]?.missed === 1 && (
        <p className={o.notice} role="status">
          {t.missedOnce}
        </p>
      )}
      {hostNote && (
        <p className={o.notice} role="status">
          {hostNote}
        </p>
      )}
      {/* the table's settings: the time control during a game; between games the host may change them */}
      {hasOptions && v.status === "playing" && tags.length > 0 && <OptionPills game={v.game} t={t} value={opts} onPick={null} />}
      {hasOptions && v.status === "over" && v.invite && (
        <div className={o.settings}>
          <span className={o.optName} data-ol="optname">{t.settings}</span>
          <OptionPills game={v.game} t={t} value={opts} onPick={isHost ? (k, val) => table.setOptions({ [k]: val }) : null} />
        </div>
      )}
      {isHost && v.status === "over" && v.size > 2 && (
        <button type="button" className={`${ms.ghost} ${o.startNext}`} onClick={() => table.start()}>
          {t.startNext}
        </button>
      )}
      {hostMatters && isHost && people.length > 0 && (
        <div className={o.hostRow}>
          <span>{t.youHost}</span>
          <button type="button" className={o.hostBtn} aria-expanded={handing} onClick={() => setHanding((x) => !x)}>
            {t.makeHost}
          </button>
          {handing && (
            <div className={o.pills}>
              {people.map((i) => (
                <button key={i} type="button" className={o.pill} aria-label={t.makeHostOf(v.seats[i]?.name ?? "")} onClick={() => table.makeHost(i)}>
                  {v.seats[i]?.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {/* one row: the quick emotes behind one button, typed chat (private tables), Leave (Shoaib, 18 Nov 2026: no rows) */}
      <div className={o.actions}>
        <EmotePicker table={table} locale={locale} />
        {v.chat && !ownChat && <TableChat table={table} locale={locale} colors={colors} />}
        <button type="button" className={o.leave} onClick={table.leave}>
          {t.leave}
        </button>
      </div>
    </div>
  );
}

/** The table's menu, opened from the frame's own Menu button while a table is live (Shoaib, 30 Nov 2026: no ⋯ button in the
 *  bar). A frame marks its Menu button `data-gl-menu-btn`; while this is mounted a tap on it opens Leave (and, for the host,
 *  start the next game and hand the host role on) in a list under the button, instead of the frame's start card. */
function TableMenu({ table, locale, people, startNext }: { table: TableApi; locale: Locale; people: number[]; startNext: boolean }) {
  const t = onlineStrings[locale];
  const v = table.view;
  const [at, setAt] = useState<HTMLElement | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest?.("[data-gl-menu-btn]") as HTMLElement | null;
      if (!btn || !btn.parentElement) return;
      e.preventDefault();
      e.stopPropagation();
      setAt((cur) => (cur ? null : btn.parentElement));
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);
  useEffect(() => {
    if (!at) return;
    const off = (e: PointerEvent) => {
      const el = e.target as Node;
      if (!box.current?.contains(el) && !(el instanceof Element && el.closest("[data-gl-menu-btn]"))) setAt(null);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setAt(null);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", key);
    };
  }, [at]);
  if (!v || !at) return null;
  return createPortal(
    <div className={`${o.tableMenu} ${o.menuUnder}`} role="menu" ref={box}>
      {startNext && (
        <button type="button" role="menuitem" onClick={() => (setAt(null), table.start())}>
          {t.startNext}
        </button>
      )}
      {people.length > 0 && <span className={o.menuLabel}>{t.makeHost}</span>}
      {people.map((i) => (
        <button key={i} type="button" role="menuitem" aria-label={t.makeHostOf(v.seats[i]?.name ?? "")} onClick={() => (setAt(null), table.makeHost(i))}>
          {v.seats[i]?.name}
        </button>
      ))}
      <button type="button" role="menuitem" className={startNext || people.length > 0 ? o.menuLeave : undefined} onClick={() => (setAt(null), table.leave())}>
        {t.leave}
      </button>
    </div>,
    at,
  );
}

/** The quick emotes: one smiley button that opens them as a small grid over the game (like chess.com). */
export function EmotePicker({
  table,
  locale,
  className,
  down,
  quick,
}: {
  table: TableApi;
  locale: Locale;
  className?: string;
  down?: boolean;
  /** io games: the game's quick lines above the emotes (fixed phrases, every room). */
  quick?: readonly string[];
}) {
  const t = onlineStrings[locale];
  const rw = useRewardsWords(locale);
  const v = table.view;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  // keep the card on the screen (in a bar the button can sit anywhere: a phone's io bar put it off the left edge)
  useLayoutEffect(() => {
    const g = grid.current;
    if (!open || !g) return;
    g.style.translate = "";
    const r = g.getBoundingClientRect();
    const w = document.documentElement.clientWidth;
    const dx = r.left < 8 ? 8 - r.left : r.right > w - 8 ? w - 8 - r.right : 0;
    if (dx) g.style.translate = `${Math.round(dx)}px 0`;
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  if (!v) return null;
  const level = v.seats[v.you]?.level ?? 1;
  return (
    <div className={o.emoteBox} ref={box}>
      <button type="button" className={className ?? o.roundBtn} aria-label={t.quickChat} title={t.quickChat} aria-expanded={open} data-on={open && className ? "" : undefined} onClick={() => setOpen((x) => !x)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" />
          <path d="M9 9.5h.01M15 9.5h.01" />
        </svg>
      </button>
      {open && (
        <div ref={grid} className={`${o.emoteGrid} ${down ? o.emoteDown : ""} ${quick ? o.emoteWide : ""}`} role="group" aria-label={t.quickChat}>
          {quick?.map((q, i) => (
            <button
              key={`q${i}`}
              type="button"
              className={o.quickLine}
              onClick={() => {
                table.send({ t: "quick", q: i });
                setOpen(false);
              }}
            >
              {q}
            </button>
          ))}
          {t.emotes.map((e, i) => {
            // the last few unlock with levels (Me → Rewards); the table checks the level too
            const need = EMOTE_LEVELS[i] ?? 0;
            const locked = level < need;
            return (
              <button
                key={i}
                type="button"
                className={`${o.emote} ${locked ? o.emoteLocked : ""}`}
                disabled={locked}
                title={locked && rw ? rw.level(need) : undefined}
                aria-label={locked ? `${e}${rw ? ` · ${rw.level(need)}` : ""}` : undefined}
                onClick={() => {
                  table.send({ t: "emote", id: i });
                  setOpen(false);
                }}
              >
                {e}
                {locked && <small className={o.emoteNeed}>{need}</small>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Race clock helpers: countdown before the start, time since the start, time left in a score race. */
export function useRaceClock(table: TableApi, active: boolean) {
  const r = active ? table.view?.race : undefined;
  const playing = active && table.view?.status === "playing";
  useTick(playing);
  const startsAt = r ? table.local(r.startsAt) : 0;
  const endsAt = r?.endsAt ? table.local(r.endsAt) : null;
  const now = Date.now();
  return {
    race: r,
    /** Still counting down: keep the puzzle covered. */
    counting: !!r && playing && now < startsAt,
    countdown: r ? Math.max(1, Math.ceil((startsAt - now) / 1000)) : 0,
    /** Seconds since the start. */
    elapsed: r && now >= startsAt ? Math.floor((now - startsAt) / 1000) : 0,
    /** Score races: seconds left on the clock. */
    left: endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : null,
    /** The race has started and is still on. */
    running: !!r && playing && now >= startsAt,
  };
}

/** "Get ready… 3" over the board before a race starts. */
export function RaceCountdown({ table, locale, game }: { table: TableApi; locale: Locale; game: TableGame }) {
  const t = onlineStrings[locale];
  const clock = useRaceClock(table, metaOf(game).kind === "race");
  if (!clock.counting) return null;
  return (
    <div className={o.countdown} role="status">
      <span>{t.getReady}</span>
      <b>{clock.countdown}</b>
    </div>
  );
}

/** Everyone's progress (or score) during a race, plus the clock in a score race. */
/** `scoreOf`: score races whose table score packs a tie-break show the number people should see (Goalkeeper: saves). */
export function RaceStrip({ table, locale, emotes, scoreOf = (n: number) => n }: { table: TableApi; locale: Locale; emotes?: boolean; scoreOf?: (n: number) => number }) {
  const t = onlineStrings[locale];
  const v = table.view;
  const clock = useRaceClock(table, true);
  if (!v?.race || table.phase !== "live") return null;
  const r = v.race;
  const order = [v.you, ...v.seats.map((_, i) => i).filter((i) => i !== v.you)];
  const best = Math.max(1, ...r.scores.map((x) => x ?? 0));
  return (
    <div className={o.raceBars}>
      {clock.left !== null && v.status === "playing" && (
        <div className={o.raceClock}>
          <span>{t.timeLeft}</span>
          <b className={clock.left <= 15 ? o.hurry : ""}>{fmtTime(clock.left * 1000)}</b>
        </div>
      )}
      {order.map((i) => {
        const p = v.seats[i];
        const pct = r.mode === "score" ? ((r.scores[i] ?? 0) / best) * 100 : r.progress[i];
        return (
          <div key={i} className={o.raceRow}>
            <span>{i === v.you ? t.you : p?.bot ? t.hop : (p?.name ?? "…")}</span>
            <span className={o.raceBar}>
              <span style={{ width: `${Math.round(pct)}%`, background: SEAT_COLORS[order.indexOf(i) % SEAT_COLORS.length] }} />
            </span>
            {r.mode === "score" && <b>{scoreOf(r.scores[i] ?? 0).toLocaleString(locale)}</b>}
          </div>
        );
      })}
      {/* races without an OnlineBar (the idle games) still get the emotes */}
      {emotes && (
        <div className={o.raceEmote}>
          <EmotePicker table={table} locale={locale} />
        </div>
      )}
    </div>
  );
}

/** A speech bubble that pops over the board when someone sends an emote. */
export function EmoteBubble({ text, mine }: { text: string | null; mine: boolean }) {
  if (!text) return null;
  return (
    <div className={`${o.bubble} ${mine ? o.bubbleMine : o.bubbleTheirs}`} role="status">
      {text}
    </div>
  );
}

/**
 * A party room's lobby (the io games, Shoaib 2 Dec 2026): who is in, who pressed Ready, and for the host the "Fill seats"
 * switch (on by default: bots make the room busy; off: only the people here play, on a smaller map) and Start, which works
 * at any time. In squad games the people sit in teams (Sit here moves you); with Fill seats off a person without a partner
 * plays alone.
 */
function PartyLobby({ view, table, locale, isHost, squads, look }: { view: TableView; table: TableApi; locale: Locale; isHost: boolean; squads?: number; look: typeof o }) {
  const t = onlineStrings[locale];
  const pw = partyWords[locale];
  const [fill, setFill] = useState(true);
  const host = hostOf(view);
  const people = view.seats.map((p, i) => ({ p, i })).filter((x): x is { p: NonNullable<typeof x.p>; i: number } => !!x.p && !x.p.bot);
  const readyN = people.filter((x) => x.i === host || x.p.ready).length;
  const meReady = !!view.seats[view.you]?.ready;
  const canStart = fill || people.length >= 2;
  const chip = (x: { p: NonNullable<TableView["seats"][number]>; i: number }) => (
    <>
      {x.i === view.you ? t.you : x.p.name}
      {x.i === host && <span className={look.hostTag}>{t.host}</span>}
      {x.i !== host && x.p.ready && <span className={look.readyTag} aria-label={pw.ready}>✓</span>}
    </>
  );
  let teams: number[] = [];
  if (squads) {
    const taken = new Set(people.map((x) => Math.floor(x.i / squads)));
    teams = [...taken].sort((a, b) => a - b);
    // one more team to sit in, while there is room
    for (let k = 0; k * squads < view.size; k++)
      if (!taken.has(k)) {
        teams.push(k);
        break;
      }
  }
  return (
    <>
      <p className={look.waiting} data-ol="waiting">
        <span className={look.dots} aria-hidden="true" /> {pw.inRoom(people.length, readyN)}
      </p>
      {squads ? (
        <div className={look.teams} data-ol="teams">
          {teams.map((k) => (
            <div key={k} className={look.team}>
              <small>{t.team(k + 1)}</small>
              {Array.from({ length: squads }, (_, j) => {
                const i = k * squads + j;
                const p = view.seats[i];
                if (p && !p.bot)
                  return (
                    <span key={j} className={i === view.you ? look.teamMe : undefined}>
                      {chip({ p, i })}
                    </span>
                  );
                return (
                  <button key={j} type="button" className={look.teamSit} onClick={() => table.send({ t: "seat", seat: i })}>
                    {t.sitHere}
                  </button>
                );
              })}
            </div>
          ))}
          {isHost && people.length >= 2 && (
            <button type="button" className={ms.ghost} data-ol="ghost" onClick={() => table.send({ t: "shuffle" })}>
              {t.shuffleTeams}
            </button>
          )}
        </div>
      ) : (
        <ul className={look.seated} aria-label={pw.inRoom(people.length, readyN)}>
          {people.map((x) => (
            <li key={x.i}>{chip(x)}</li>
          ))}
        </ul>
      )}
      {isHost ? (
        <>
          <button type="button" role="switch" aria-checked={fill} className={look.hopsSwitch} data-ol="hops" onClick={() => setFill((v) => !v)}>
            <span>
              <b>{pw.fill}</b>
              <small>{fill ? pw.fillOn : pw.fillOff}</small>
            </span>
            <span className={`${look.toggle} ${fill ? look.toggleOn : ""}`} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${look.choice} ${look.choicePrimary}`}
            data-ol="choice"
            data-hot=""
            disabled={!canStart}
            onClick={() => table.start(fill)}
          >
            <span className={look.choiceIcon} aria-hidden="true" data-ol="ico">▶</span>
            <span>
              <b>{pw.start}</b>
              {!canStart && <small>{pw.needTwo}</small>}
            </span>
          </button>
        </>
      ) : (
        <button
          type="button"
          className={`${look.choice} ${meReady ? "" : look.choicePrimary}`}
          data-ol="choice"
          data-hot={meReady ? undefined : ""}
          aria-pressed={meReady}
          onClick={() => table.send({ t: "ready", on: !meReady })}
        >
          <span className={look.choiceIcon} aria-hidden="true" data-ol="ico">{meReady ? "✓" : "✋"}</span>
          <span>
            <b>{meReady ? pw.ready : pw.imReady}</b>
            {meReady && <small>{pw.notReady}</small>}
          </span>
        </button>
      )}
    </>
  );
}

/**
 * Party rooms during play: Invite sends the room's link again (share sheet, else copy), so friends who come late, or who
 * dropped out, get in while the room runs. Nothing at public rooms (strangers) or tables that aren't party rooms.
 */
export function RoomInvite({ table, locale, className }: { table: TableApi; locale: Locale; className?: string }) {
  const pw = partyWords[locale];
  const [done, setDone] = useState(false);
  const v = table.view;
  if (!v || !v.invite || !isPartyRoom(v.game) || !table.inviteUrl) return null;
  const url = table.inviteUrl;
  const go = async () => {
    table.noteInvite?.();
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ url });
        return;
      }
    } catch {
      /* closed the sheet: copy instead */
    }
    try {
      await navigator.clipboard.writeText(url);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <button type="button" className={className ?? o.roundBtn} aria-label={done ? pw.copied : pw.invite} title={done ? pw.copied : pw.invite} onClick={() => void go()}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {done ? (
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        ) : (
          <>
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
            <path d="M19 8v6M16 11h6" />
          </>
        )}
      </svg>
    </button>
  );
}
