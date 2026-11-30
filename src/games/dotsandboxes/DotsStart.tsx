"use client";

/**
 * Dots and Boxes' start screen: the open notebook (the approved canvas, 30 Nov 2026). Left page: the name, a highlighter
 * stroke under it, the three rules and a little example; right page: Grid and Players ticked like a form, the big blue Play,
 * the friend code made as the screen opens (for the picked grid and players) and Friends here. Phones: one page of a pad.
 * Index tabs along the top edge are Sound, Full screen and the ✕ back to a game in progress.
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import type { Size } from "./engine";
import { COLORS } from "./Board";
import { dbStrings, dbUi } from "./strings";
import s from "./dotsandboxes.module.css";

const SIZES: Size[] = [3, 5, 7];
const COUNTS = [2, 3, 4];

function Check({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" className={s.check} aria-pressed={on} onClick={onClick}>
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <rect x="3" y="3" width="24" height="24" rx="3" fill="none" stroke="#1f2a44" strokeWidth="2.2" />
        {on && <path d="M7 15 L13 22 L27 4" stroke={COLORS[0]} strokeWidth="3.4" strokeLinecap="round" fill="none" />}
      </svg>
      <span>{label}</span>
    </button>
  );
}

/** The 2 × 2 example on the left page: one box closed by its fourth side. */
function Example() {
  const seg = (x1: number, y1: number, x2: number, y2: number, c: number, k: string) => (
    <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={COLORS[c]} strokeWidth={0.14} strokeLinecap="round" />
  );
  return (
    <svg className={s.example} viewBox="-0.5 -0.5 3 3" aria-hidden="true">
      <rect x={0.06} y={0.06} width={0.88} height={0.88} fill={COLORS[0]} opacity={0.12} />
      <line x1={1} y1={0} x2={1} y2={1} stroke={COLORS[0]} strokeWidth={0.36} strokeLinecap="round" opacity={0.22} />
      {seg(0, 0, 1, 0, 0, "a")}
      {seg(0, 0, 0, 1, 1, "b")}
      {seg(0, 1, 1, 1, 0, "c")}
      {seg(1, 0, 1, 1, 0, "d")}
      {seg(1, 0, 2, 0, 1, "e")}
      {seg(2, 0, 2, 1, 1, "f")}
      {[0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={0.12} fill="#1f2a44" />))}
    </svg>
  );
}

export function DotsStart({
  api,
  locale,
  title,
  table,
  canOnline,
  size,
  count,
  onSize,
  onCount,
  onPlay,
  onFriends,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  size: Size;
  count: number;
  onSize: (n: Size) => void;
  onCount: (n: number) => void;
  onPlay: () => void;
  onFriends: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const t = dbStrings[locale];
  const u = dbUi[locale];
  const w = FRIEND_WORDS[locale];
  const options = useMemo(() => ({ size: String(size) }), [size]);
  const fc = useFriendCode({ table, locale, on: canOnline, seats: count, options, name: title, onJoined });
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
      <div className={s.tabs}>
        <AudioMenu locale={locale} className={`${s.tab} ${s.tabBlue}`} noMusic />
        <button type="button" className={`${s.tab} ${s.tabPink}`} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={`${s.tab} ${s.tabYellow}`} onClose={api.close} />}
      </div>
      <div className={s.book} data-start="">
        <div className={s.left}>
          <div className={s.startHead}>
            <h2 className={s.startTitle}>{title}</h2>
            <svg className={s.marker} viewBox="0 0 240 14" aria-hidden="true" preserveAspectRatio="none">
              <path d="M3 9 Q120 2 236 8" stroke="#ffd84d" strokeWidth="9" strokeLinecap="round" fill="none" opacity="0.9" />
            </svg>
          </div>
          <ol className={s.steps}>
            {u.steps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
          <p className={s.short}>{u.short}</p>
          <div className={s.exampleRow}>
            <Example />
            <span className={s.exampleNote}>{u.closeHint}</span>
          </div>
        </div>
        <div className={s.spiral} aria-hidden="true" />
        <div className={s.right}>
          <div className={s.form}>
            <span className={s.formLabel}>{t.grid}</span>
            <div className={s.checks}>
              {SIZES.map((n) => (
                <Check key={n} label={`${n}×${n}`} on={size === n} onClick={() => onSize(n)} />
              ))}
            </div>
            <span className={s.formLabel}>{t.playersLabel}</span>
            <div className={s.checks}>
              {COUNTS.map((n) => (
                <Check key={n} label={String(n)} on={count === n} onClick={() => onCount(n)} />
              ))}
            </div>
          </div>
          <div className={s.playBox}>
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
            <small>
              <span data-long="">{u.finds}</span>
              <span data-short="">{u.findsShort}</span>
            </small>
          </div>
          {canOnline && (
            <div className={s.codeBox} aria-live="polite">
              <div className={s.codeHead}>
                <div className={s.codeLeft}>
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
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15V5a1 1 0 011-1h10" />
                      </svg>
                      <span data-long="">{fc.copied ? w.copied : w.copy}</span>
                      <span data-short="">{fc.copied ? w.copied : w.copyShort}</span>
                    </button>
                    <button type="button" className={`${s.codeBtn} ${s.codeSend}`} onClick={fc.send} disabled={!code}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                      </svg>
                      {w.send}
                    </button>
                  </div>
                )}
              </div>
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
            <span className={s.fhText}>
              <b>{u.here}</b>
              <small data-long="">{u.hereSub}</small>
              <small data-short="">{u.hereSubPhone}</small>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
