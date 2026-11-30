"use client";

/**
 * Mancala's start screen (the approved "Village Rain on the mat" canvas, 30 Nov 2026): the name over the plum desk, the
 * carved board set for a new game on its woven mat, the brass Play (finds an opponent), a cream ticket with a friend code
 * made as the screen opens, and Friends here / Daily puzzle. Sound, full screen and the ✕ back to a match float top right.
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { MancalaBoard } from "./art";
import { mcUi } from "./ui";
import s from "./mancala.module.css";

const OPENING = [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0];
const ALL = new Set([0, 1, 2, 3, 4, 5]);

export function MancalaStart({
  api,
  locale,
  title,
  table,
  canOnline,
  dailyDone,
  onPlay,
  onFriends,
  onDaily,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  dailyDone: boolean;
  onPlay: () => void;
  onFriends: () => void;
  onDaily: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = mcUi[locale];
  const w = FRIEND_WORDS[locale];
  const options = useMemo(() => ({}), []);
  const fc = useFriendCode({ table, locale, on: canOnline, seats: 2, options, name: title, onJoined });
  // the screen goes away without the friend (Play, ✕): the waiting table goes too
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
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.peg} />
        <button type="button" className={s.peg} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.peg} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
        <div className={s.startHead}>
          <span className={s.kicker}>{u.kicker}</span>
          <h2 className={s.startTitle}>{title}</h2>
        </div>
        <div className={s.startMat} aria-hidden="true">
          <div className={s.matIn}>
            <MancalaBoard orient="h" b={OPENING} uid="st" legal={ALL} />
          </div>
        </div>
        <p className={s.startLead}>{u.lead}</p>
        <div className={s.startPlay}>
          <button type="button" className={`${s.brass} ${s.play}`} data-gl-play="" onClick={leave(onPlay)}>
            {c.play}
          </button>
          <small>{u.finds}</small>
        </div>
        {canOnline && (
          <div className={s.ticket} aria-live="polite">
            <div className={s.ticketHead}>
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
                  <button type="button" className={s.inkBtn} onClick={fc.retry}>
                    {w.retry}
                  </button>
                </div>
              ) : (
                <div className={s.ticketBtns}>
                  <button type="button" className={s.inkGhost} onClick={fc.copy} disabled={!code} aria-label={fc.copied ? w.copied : w.copy}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15V5a1 1 0 011-1h10" />
                    </svg>
                    <span data-long="">{fc.copied ? w.copied : w.copy}</span>
                  </button>
                  <button type="button" className={s.inkBtn} onClick={fc.send} disabled={!code}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                    </svg>
                    {w.send}
                  </button>
                </div>
              )}
            </div>
            <small className={s.ticketSub}>
              <span data-long="">{w.ready}</span>
            </small>
          </div>
        )}
        <div className={s.startMore}>
          <button type="button" className={s.ghost} onClick={leave(onFriends)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.2" />
              <path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5M16 4.6a3 3 0 010 6.2M18.5 15c1.6.6 2.4 2.2 2.6 5" />
            </svg>
            {u.friendsHere}
          </button>
          <button type="button" className={s.ghost} onClick={leave(onDaily)} data-done={dailyDone || undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5 9-10" />
            </svg>
            <span data-long="">{dailyDone ? `${u.daily} · ${u.dailyDone}` : u.dailyLong}</span>
            <span data-short="">{u.daily}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
