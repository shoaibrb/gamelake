"use client";

/**
 * 4 in a Row's start screen, drawn on the game itself (Shoaib approved the canvas "4 in a Row: start, game, online and chat",
 * 30 Nov 2026): centred on the yellow desk, the title, how hard, a big round red disc to play, then 2 players and online; the
 * board rises from the bottom edge with a disc about to drop. Round sound and full-screen buttons top right. No bar while it shows.
 */

import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import { onlineStrings } from "../shared/onlineStrings";
import { c4Ui } from "./strings";
import s from "./connect4.module.css";

/** The board behind (a picture only): its top rows, R red, Y yellow; a red disc waits over the middle column. */
const ROWS = ["..Y.R..", ".RYRYR.", ".YRYRY.", "RYRYRYR", "YRYRYRY", "RYRYRYR"];

export function C4Start({ api, locale, title }: { api: RoomStartApi; locale: Locale; title: string }) {
  const ui = c4Ui[locale];
  const c = COZY[locale];
  const ol = onlineStrings[locale];
  const modeLabel = api.modes.find((m) => m.id === api.pick)?.label ?? "";
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startBoard} aria-hidden="true">
        <div className={s.preview}>
          {Array.from({ length: 7 }, (_, col) => (
            <span key={col} className={`${s.ghost} ${s.lime} ${col === 3 ? s.ghostOn : ""}`} />
          ))}
        </div>
        <div className={s.frame}>
          {Array.from({ length: 7 }, (_, col) => (
            <span key={col} className={s.col}>
              {ROWS.map((row, r) => (
                <span key={r} className={s.hole}>
                  {row[col] !== "." && <span className={`${s.disc} ${row[col] === "R" ? s.lime : s.orange}`} />}
                </span>
              ))}
            </span>
          ))}
          <span className={s.face} />
        </div>
      </div>
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.round} noMusic />
        <button type="button" className={`${s.round} ${s.roundOn}`} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.round} onClose={api.close} />}
      </div>
      <div className={s.startMain}>
        <h2 className={s.startTitle}>{title}</h2>
        <p className={s.startHint}>{ui.tagline}</p>
        {api.modes.length > 1 && (
          <div className={s.seg} role="radiogroup" aria-label={c.howHard}>
            {api.modes.map((m) => (
              <button key={m.id} type="button" role="radio" aria-checked={api.pick === m.id} className={s.segBtn} onClick={() => api.choose(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        )}
        <div className={s.playWrap}>
          <button type="button" className={`${s.playDisc} ${s.lime}`} onClick={api.play} data-gl-play="" aria-label={`${c.play}, ${ui.vsHops} · ${modeLabel}`}>
            <b>{c.play}</b>
          </button>
          <span className={s.playSub}>
            {ui.vsHops} · {modeLabel}
          </span>
        </div>
        <div className={s.chips}>
          {api.goTwo && (
            <button type="button" className={s.chip} onClick={api.goTwo}>
              <Icon d={ICONS.users} />
              <span>
                <b>{ui.twoHere}</b>
              </span>
            </button>
          )}
          {api.goOnline && (
            <button type="button" className={s.chip} onClick={api.goOnline}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21M12 3C9.5 5.6 8.3 8.6 8.3 12s1.2 6.4 3.7 9" />
              </svg>
              <span>
                <b>{ui.playOnline}</b>
                <small>{ol.postOpen}</small>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
