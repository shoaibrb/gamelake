"use client";

/**
 * Nine Men's Morris start screen (the approved "Riverbank slate" canvas, 30 Nov 2026): the name and one line on the left, the
 * board waiting on the riverbank, the pebble Play (finds an opponent), a slate ticket with a friend code made as the screen
 * opens, Same device, and the Flying switch (on = the usual rule: with three stones left they may jump to any point).
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { XY } from "./engine";
import { morrisUi } from "./ui";
import { Stone } from "./Stone";
import s from "./morris.module.css";

const KEY = "gl-morris-nofly";
export function readFly() {
  try {
    return localStorage.getItem(KEY) !== "1";
  } catch {
    return true;
  }
}
export function saveFly(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "0" : "1");
  } catch {
    /* storage unavailable */
  }
}

const PAD = 8;
const GAP = (100 - 2 * PAD) / 6;
const px = (i: number) => PAD + XY[i][0] * GAP;
const py = (i: number) => PAD + XY[i][1] * GAP;
/** A few stones already down on the preview board: yours (1) and theirs (−1). */
const PREVIEW: [number, number][] = [
  [0, 1],
  [1, 1],
  [22, 1],
  [9, -1],
  [10, -1],
];

export function MorrisStart({
  api,
  locale,
  title,
  table,
  canOnline,
  fly,
  onFly,
  onPlay,
  onSame,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  fly: boolean;
  onFly: (on: boolean) => void;
  onPlay: () => void;
  onSame: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = morrisUi[locale];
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

  const board = (
    <div className={s.frame} aria-hidden="true">
      <div className={s.rail} data-where="top">
        <div className={s.plate}>
          <span className={s.face}>
            <span className={s.letter} data-tone="wait">
              ?
            </span>
          </span>
          <span className={s.who}>
            <span className={s.name}>
              <b>{u.looking}</b>
            </span>
            <small>{u.lookingSub}</small>
          </span>
        </div>
        <span className={s.hollows}>
          {Array.from({ length: 9 }, (_, k) => (
            <i key={k} className={s.hollow}>
              {k < 7 && <Stone v={-1} />}
            </i>
          ))}
        </span>
      </div>
      <div className={s.slate}>
        <svg className={s.lines} viewBox="0 0 100 100">
          <g className={s.chalk}>
            {[0, 1, 2].map((r) => {
              const a = PAD + r * GAP;
              const wd = 100 - 2 * a;
              return <rect key={r} x={a} y={a} width={wd} height={wd} />;
            })}
            <path d={`M50 ${PAD}V${PAD + 2 * GAP}M50 ${100 - PAD}V${100 - PAD - 2 * GAP}M${PAD} 50H${PAD + 2 * GAP}M${100 - PAD} 50H${100 - PAD - 2 * GAP}`} />
          </g>
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} className={s.hole} cx={px(i)} cy={py(i)} r={1.1} />
          ))}
        </svg>
        <div className={s.middle}>
          <b>{u.mill}</b>
        </div>
        <div className={s.pieces}>
          {PREVIEW.map(([i, v]) => (
            <span key={i} className={s.piece} style={{ left: `${px(i)}%`, top: `${py(i)}%` }}>
              <Stone v={v} />
            </span>
          ))}
        </div>
      </div>
      <div className={s.rail} data-where="bottom">
        <div className={s.plate}>
          <span className={s.face}>
            <span className={s.letter} data-tone="me">
              {u.you.slice(0, 1)}
            </span>
          </span>
          <span className={s.who}>
            <span className={s.name}>
              <b>{u.you}</b>
            </span>
            <small>{u.sameDevice === "" ? "" : " "}</small>
          </span>
        </div>
        <span className={s.hollows}>
          {Array.from({ length: 9 }, (_, k) => (
            <i key={k} className={s.hollow}>
              {k < 6 && <Stone v={1} />}
            </i>
          ))}
        </span>
      </div>
    </div>
  );

  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.peb} noMusic />
        <button type="button" className={s.peb} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.peb} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
        <div className={s.startHead}>
          <span className={s.kicker}>{u.kicker}</span>
          <h2 className={s.startTitle}>{title}</h2>
          <p className={s.startLead}>{u.lead}</p>
        </div>
        <div className={s.startBoard}>{board}</div>
        <div className={s.startPlay}>
          <button type="button" className={s.playPebble} data-gl-play="" onClick={leave(onPlay)}>
            <span>{c.play}</span>
          </button>
          <small>{u.finds}</small>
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
                <button type="button" className={s.copperBtn} onClick={fc.retry}>
                  {w.retry}
                </button>
              </div>
            ) : (
              <div className={s.ticketBtns}>
                <button type="button" className={s.chalkBtn} onClick={fc.copy} disabled={!code} aria-label={fc.copied ? w.copied : w.copy}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V5a1 1 0 011-1h10" />
                  </svg>
                </button>
                <button type="button" className={s.copperBtn} onClick={fc.send} disabled={!code}>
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
          <button type="button" className={s.switch} role="switch" aria-checked={fly} onClick={() => onFly(!fly)}>
            <span className={s.knob} aria-hidden="true">
              <i />
            </span>
            <span data-long="">{u.flying}</span>
            <span data-short="">{u.flyingShort}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
