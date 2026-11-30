"use client";

/**
 * Isolation start screen (the approved "Tile frieze" canvas, 30 Nov 2026): the board is the setup, Play is a turquoise glazed
 * piece in its middle (a slow bob, a glint runs across it); beside it the name, the match length, a glazed ticket with a friend
 * code made as the screen opens, and Same device.
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { CELLS, START } from "./engine";
import { isoStrings } from "./strings";
import { isoUi } from "./ui";
import { Board } from "./Board";
import s from "./isolation.module.css";

const KEY = "gl-isolation-sets";
export function readSets(): number {
  try {
    const b = Number(localStorage.getItem(KEY));
    return b === 1 || b === 3 || b === 5 ? b : 3;
  } catch {
    return 3;
  }
}
export function saveSets(n: number) {
  try {
    localStorage.setItem(KEY, String(n));
  } catch {
    /* storage unavailable */
  }
}

const PREVIEW = (() => {
  const c = new Array(CELLS).fill(0);
  for (const i of [16, 32, 22, 12]) c[i] = 1;
  return c;
})();

export function IsoStart({
  api,
  locale,
  title,
  table,
  canOnline,
  sets,
  onSets,
  onPlay,
  onSame,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  sets: number;
  onSets: (n: number) => void;
  onPlay: () => void;
  onSame: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = isoUi[locale];
  const r = isoStrings[locale];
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
        <AudioMenu locale={locale} className={s.tileBtn} noMusic />
        <button type="button" className={s.tileBtn} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.tileBtn} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
        <div className={s.startHead}>
          <span className={s.kicker}>Abluka</span>
          <h2 className={s.startTitle}>{title}</h2>
          <p className={s.startLead}>{u.lead}</p>
        </div>
        <div className={s.startBoard}>
          <Board cells={PREVIEW} pos={[START[0], START[1]]} label={title} />
          <button type="button" className={s.playDome} data-gl-play="" onClick={leave(onPlay)}>
            <span className={s.playShine} aria-hidden="true" />
            <span className={s.playWord}>{c.play}</span>
          </button>
          <small className={s.finds}>{u.finds}</small>
        </div>
        <div className={s.startOpts}>
          <span className={s.optLabel}>{r.setsLabel}</span>
          <div className={s.chips} role="radiogroup" aria-label={r.setsLabel}>
            {[1, 3, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={sets === n} className={s.chip} onClick={() => onSets(n)}>
                {r.sets(n)}
              </button>
            ))}
          </div>
        </div>
        {canOnline && (
          <div className={s.ticket} aria-live="polite">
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
                <button type="button" className={s.cobaltBtn} onClick={fc.retry}>
                  {w.retry}
                </button>
              </div>
            ) : (
              <div className={s.ticketBtns}>
                <button type="button" className={s.ringBtn} onClick={fc.copy} disabled={!code} aria-label={fc.copied ? w.copied : w.copy}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V5a1 1 0 011-1h10" />
                  </svg>
                </button>
                <button type="button" className={s.cobaltBtn} onClick={fc.send} disabled={!code}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                  </svg>
                  {w.send}
                </button>
              </div>
            )}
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
