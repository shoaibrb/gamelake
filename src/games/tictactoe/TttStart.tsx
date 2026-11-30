"use client";

/**
 * Tic-Tac-Toe's start screen, chalked on the board itself (the approved canvas, 30 Nov 2026): a finished grid on the left
 * (on phones under the title), the name and the rules, one big yellow Play, the friend code made as the screen opens, and
 * Friends here under it. The sound and full-screen magnets sit top right; the chalk tray runs along the bottom.
 */

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { tttUi } from "./strings";
import s from "./tictactoe.module.css";

/** The finished game behind the title (a picture only): X wins down the left column. */
const PREVIEW = "xo.xo.x..";

export function TttStart({
  api,
  locale,
  title,
  table,
  canOnline,
  onPlay,
  onFriends,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  onPlay: () => void;
  onFriends: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = tttUi[locale];
  const w = FRIEND_WORDS[locale];
  const fc = useFriendCode({ table, locale, on: canOnline, seats: 2, name: title, onJoined });
  // the screen goes away without the friend (Play, Friends here, ✕): the waiting table goes too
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
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startSlate}>
        <div className={s.startTools}>
          <AudioMenu locale={locale} className={`${s.mag} ${s.magBlue}`} noMusic />
          <button
            type="button"
            className={`${s.mag} ${s.magYellow}`}
            onClick={api.toggleFull}
            aria-label={api.full ? c.exitFull : c.full}
            title={api.full ? c.exitFull : c.full}
          >
            <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
          </button>
          {api.peek && <MenuClose locale={locale} className={`${s.mag} ${s.magWhite}`} onClose={api.close} />}
        </div>
        <div className={s.startGrid} aria-hidden="true">
          <svg className={`${s.grid} ${s.chalk}`} viewBox="0 0 300 300">
            <g stroke="#f4f1e6" strokeWidth="5.5" strokeLinecap="round" fill="none">
              <path d="M101 10 Q99 150 102 291" />
              <path d="M200 9 Q202 152 199 290" />
              <path d="M9 100 Q150 98 291 101" />
              <path d="M10 200 Q152 202 290 199" />
            </g>
          </svg>
          {PREVIEW.split("").map((m, i) => (
            <span key={i} className={s.startCell}>
              {m === "x" && (
                <svg viewBox="0 0 100 100" className={`${s.mark} ${s.chalk}`}>
                  <g stroke="#fbfaf4" strokeWidth="11" strokeLinecap="round" fill="none">
                    <path d="M22 20 Q50 47 79 81" />
                    <path d="M78 21 Q49 52 21 80" />
                  </g>
                </svg>
              )}
              {m === "o" && (
                <svg viewBox="0 0 100 100" className={`${s.mark} ${s.chalk}`}>
                  <path d="M80 44 A31 31 0 1 0 77 63" stroke="#f6d36b" strokeWidth="11" strokeLinecap="round" fill="none" />
                </svg>
              )}
            </span>
          ))}
        </div>
        <div className={s.startHead}>
          <h2 className={s.startTitle}>{title}</h2>
          <svg className={`${s.underline} ${s.chalk}`} viewBox="0 0 330 16" aria-hidden="true">
            <path d="M4 9 Q160 2 326 10" stroke="#f6d36b" strokeWidth="5" strokeLinecap="round" fill="none" />
          </svg>
          <p className={s.startTag} data-long="">
            {u.tag}
          </p>
          <p className={s.startTag} data-short="">
            {u.tagShort}
          </p>
        </div>
        <div className={s.startPlay}>
          <button
            type="button"
            className={s.bigPlay}
            onClick={() => {
              fc.drop();
              onPlay();
            }}
            data-gl-play=""
          >
            {c.play}
          </button>
          <small>{u.finds}</small>
        </div>
        <div className={s.startMore}>
          {canOnline && (
            <div className={s.codeBox} aria-live="polite">
              <div className={s.codeHead}>
                <span className={s.codeLabel}>{w.label}</span>
                {fc.state === "ready" && code ? (
                  <b className={s.code} aria-label={code}>
                    {code}
                  </b>
                ) : fc.state === "joined" ? (
                  <b className={s.codeJoined}>{w.arrived.replace("{n}", fc.partner ?? "")}</b>
                ) : fc.state === "failed" ? (
                  <span className={s.codeNote}>{w.fail}</span>
                ) : (
                  <span className={s.codeNote}>{w.making}</span>
                )}
              </div>
              {fc.state === "failed" ? (
                <div className={s.codeBtns}>
                  <button type="button" className={s.codeBtn} onClick={fc.retry}>
                    {w.retry}
                  </button>
                </div>
              ) : (
                <div className={s.codeBtns}>
                  <button type="button" className={s.codeBtn} onClick={fc.copy} disabled={!code}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15V5a1 1 0 011-1h10" />
                    </svg>
                    <span data-long="">{fc.copied ? w.copied : w.copy}</span>
                    <span data-short="">{fc.copied ? w.copied : w.copyShort}</span>
                  </button>
                  <button type="button" className={`${s.codeBtn} ${s.codeSend}`} onClick={fc.send} disabled={!code}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                    </svg>
                    {w.send}
                  </button>
                </div>
              )}
              <small className={s.codeSub}>{w.ready}</small>
            </div>
          )}
          <button
            type="button"
            className={s.friendsHere}
            onClick={() => {
              fc.drop();
              onFriends();
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.3 3.3 0 010 6.4M18.5 14.8c1.6.9 2.7 2.6 3 5.2" />
            </svg>
            <span data-long="">{u.hereDevice}</span>
            <span data-short="">{u.herePhone}</span>
          </button>
        </div>
      </div>
      <div className={s.tray} aria-hidden="true">
        <div className={s.sticks}>
          <span className={s.stick} />
          <span className={`${s.stick} ${s.stickO}`} />
        </div>
      </div>
    </section>
  );
}
