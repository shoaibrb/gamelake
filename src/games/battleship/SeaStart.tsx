"use client";

/**
 * Sea Battle's start screen (the approved "Chart Room" canvas, 30 Nov 2026): the navy chart table under a brass lamp, the
 * stencil name, one line of rules, the brass Play, and a parchment ticket with a friend code made as the screen opens.
 * A chart with a few boats lies on the table (a compass on it on computers). Sound, full screen and the ✕ back to a match
 * float top right; no bar.
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { N, type Boat } from "./engine";
import { Chart } from "./art";
import { bsUi } from "./ui";
import s from "./battleship.module.css";

const HERO: Boat[] = [
  { len: 5, r: 1, c: 1, vertical: false },
  { len: 4, r: 3, c: 7, vertical: true },
  { len: 3, r: 6, c: 2, vertical: false },
  { len: 2, r: 8, c: 6, vertical: false },
];
const HERO_BOATS = HERO.map((b, i) => ({ b, kind: i === 2 ? 1 : 0 }));

function Compass() {
  return (
    <svg className={s.compass} viewBox="-60 -60 120 120" aria-hidden="true">
      <circle r="54" fill="#1b3a52" stroke="#c9a45a" strokeWidth="4" />
      <circle r="44" fill="none" stroke="#c9a45a" strokeWidth="1.2" opacity=".6" />
      {Array.from({ length: 12 }, (_, k) => (
        <line key={k} x1="0" y1="-44" x2="0" y2="-38" stroke="#ecd49a" strokeWidth="2" transform={`rotate(${k * 30})`} />
      ))}
      <path d="M0 -36 L7 0 L0 36 L-7 0Z" fill="#ecd49a" />
      <path d="M0 -36 L7 0 L-7 0Z" fill="#d8452b" />
      <circle r="5" fill="#1b3a52" stroke="#ecd49a" strokeWidth="2" />
      <text y="-48" textAnchor="middle" fontFamily="Figtree, system-ui, sans-serif" fontWeight="800" fontSize="11" fill="#ecd49a">
        N
      </text>
    </svg>
  );
}

const TIP_ICONS = [
  <svg key="a" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="7" />
    <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
  </svg>,
  <svg key="b" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2l2.4 6.2L21 9l-5 4.4L17.5 21 12 17.3 6.5 21 8 13.4 3 9l6.6-.8z" />
  </svg>,
  <svg key="c" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="5" r="2.5" />
    <path d="M12 7.5V21M7 11h10M4 15c0 3.5 3.6 6 8 6s8-2.5 8-6" />
  </svg>,
];

export function SeaStart({
  api,
  locale,
  title,
  table,
  canOnline,
  onPlay,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  table: TableApi;
  canOnline: boolean;
  onPlay: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = bsUi[locale];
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
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.lamp} aria-hidden="true" />
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.round} />
        <button type="button" className={s.round} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.round} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
      <div className={s.startHero} aria-hidden="true">
        <div className={s.heroChart}>
          <Chart uid="hero" boats={HERO_BOATS} hits={[3 * N + 7]} misses={[7, 5 * N + 4]} />
        </div>
        <Compass />
      </div>
      <div className={s.startCopy}>
        <span className={s.kicker}>{u.kicker}</span>
        <h2 className={s.startTitle}>{title}</h2>
        <p className={s.lead}>
          <span data-long="">{u.lead}</span>
          <span data-short="">{u.leadShort}</span>
        </p>
      </div>
      <div className={s.startPlay}>
        <button
          type="button"
          className={`${s.brass} ${s.play}`}
          data-gl-play=""
          onClick={() => {
            fc.drop();
            onPlay();
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 21V4h11l-2 4 2 4H5" />
          </svg>
          {c.play}
        </button>
        <small>
          <span data-long="">{u.finds}</span>
          <span data-short="">{u.findsShort}</span>
        </small>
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
                <b className={s.codeJoined}>{w.arrived.replace("{n}", fc.partner ?? "")}</b>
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
          <small className={s.ticketSub}>{w.ready}</small>
        </div>
      )}
      <ul className={s.tips}>
        {u.tips.map((x, i) => (
          <li key={x}>
            {TIP_ICONS[i]}
            {x}
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
