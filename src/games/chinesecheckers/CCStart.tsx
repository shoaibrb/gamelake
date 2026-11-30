"use client";

/**
 * Chinese Checkers start screen (the approved "Seats at the points" canvas, 30 Nov 2026): the name and one line on the left,
 * the star on the right with the points in use lit for the chosen number of players and a big glass Play marble in the middle
 * of the star (finds opponents), the players picker 2 / 3 / 4 / 6, a cream ticket with a friend code made as the screen opens,
 * and Same device.
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { COUNTS, SEATS, newGame, playersFor } from "./engine";
import { BoardArt, MarbleArt, pctOf } from "./Board";
import { ccUi } from "./ui";
import s from "./chinesecheckers.module.css";

const KEY = "gl-chinesecheckers-n";
export function readCount(): number {
  try {
    const n = Number(localStorage.getItem(KEY));
    return (COUNTS as readonly number[]).includes(n) ? n : 2;
  } catch {
    return 2;
  }
}
export function saveCount(n: number) {
  try {
    localStorage.setItem(KEY, String(n));
  } catch {
    /* storage unavailable */
  }
}

/** Every camp's marbles, so the star looks ready to play; camps not in use are dimmed. */
const FULL = newGame(playersFor(6, () => "human")).board;

export function CCStart({
  api,
  locale,
  title,
  table,
  canOnline,
  count,
  onCount,
  onPlay,
  onSame,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  count: number;
  onCount: (n: number) => void;
  onPlay: () => void;
  onSame: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = ccUi[locale];
  const w = FRIEND_WORDS[locale];
  const options = useMemo(() => ({}), []);
  const fc = useFriendCode({ table, locale, on: canOnline, seats: count, options, name: title, onJoined });
  // the screen goes away without the friends (Play, ✕): the waiting table goes too
  const state = useRef(fc.state);
  state.current = fc.state;
  const drop = useRef(fc.drop);
  drop.current = fc.drop;
  useEffect(
    () => () => {
      if (state.current !== "joined") drop.current();
    },
    [],
  );
  const code = fc.code;
  const leave = (go: () => void) => () => {
    fc.drop();
    go();
  };

  // camps lit for the players picked: camp c is used by seat i (its colour i); the others stay in pale birch
  const used = SEATS[count] ?? SEATS[2];
  const owners = [-1, -1, -1, -1, -1, -1];
  used.forEach((camp, i) => (owners[camp] = i));
  const all6 = SEATS[6];

  const star = (
    <div className={s.boardWrap}>
      <div className={s.board} aria-hidden="true">
        <div className={s.art}>
          <BoardArt rot={0} owners={owners} />
        </div>
        {FULL.map((p, h) => {
          if (p < 0) return null;
          const camp = all6[p];
          const seat = used.indexOf(camp);
          const [x, y] = pctOf(h, 0);
          return (
            <span key={h} className={`${s.marble} ${seat < 0 ? s.ghostMarble : ""}`} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
              <span className={s.rest}>
                <MarbleArt char={seat < 0 ? p : seat} />
              </span>
            </span>
          );
        })}
      </div>
      <button type="button" className={s.playMarble} data-gl-play="" onClick={leave(onPlay)}>
        <span>{c.play}</span>
      </button>
    </div>
  );

  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.glass} noMusic />
        <button type="button" className={s.glass} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.glass} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
        <div className={s.startHead}>
          <span className={s.kicker}>{u.kicker}</span>
          <h2 className={s.startTitle}>{title}</h2>
          <p className={s.startLead}>{u.lead}</p>
        </div>
        <div className={s.startBoard}>{star}</div>
        <div className={s.startPick}>
          <div className={s.seg} role="radiogroup" aria-label={u.players}>
            <span className={s.segLabel}>{u.players}</span>
            <div className={s.segRow}>
              {COUNTS.map((n) => (
                <button key={n} type="button" role="radio" aria-checked={count === n} className={s.segBtn} onClick={() => onCount(n)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <p className={s.startHint}>
            <span data-long="">{u.findsHint}</span>
            <span data-short="">{u.findsShort}</span>
          </p>
        </div>
        {canOnline && (
          <div className={s.ticket} aria-live="polite">
            <div className={s.ticketTop}>
              <div className={s.ticketLeft}>
                <span className={s.ticketLabel}>{w.label}</span>
                {fc.state === "ready" && code ? (
                  <b className={s.code} aria-label={code}>
                    {code}
                  </b>
                ) : fc.state === "joined" ? (
                  <b className={s.codeNote}>{w.arrived.replace("{n}", fc.partner ?? "")}</b>
                ) : fc.state === "failed" ? (
                  <span className={s.codeNote}>{w.fail}</span>
                ) : (
                  <span className={s.codeNote}>{w.making}</span>
                )}
              </div>
              {fc.state === "failed" ? (
                <div className={s.ticketBtns}>
                  <button type="button" className={s.sendBtn} onClick={fc.retry}>
                    {w.retry}
                  </button>
                </div>
              ) : (
                <div className={s.ticketBtns}>
                  <button type="button" className={s.copyBtn} onClick={fc.copy} disabled={!code} aria-label={fc.copied ? w.copied : w.copy}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15V5a1 1 0 011-1h10" />
                    </svg>
                  </button>
                  <button type="button" className={s.sendBtn} onClick={fc.send} disabled={!code}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                    </svg>
                    {w.send}
                  </button>
                </div>
              )}
            </div>
            {fc.state === "ready" && <span className={s.ticketNote}>{u.ticketNote(count - 1)}</span>}
          </div>
        )}
        <div className={s.startMore}>
          <button type="button" className={s.ghost} onClick={leave(onSame)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.2" />
              <path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5M16 4.6a3 3 0 010 6.2M18.5 15c1.6.6 2.4 2.2 2.6 5" />
            </svg>
            {u.sameDevice}
          </button>
        </div>
      </div>
    </section>
  );
}
