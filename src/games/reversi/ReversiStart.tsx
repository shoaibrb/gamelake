"use client";

/**
 * Reversi's start screen, drawn on the game itself (Shoaib approved the canvas "Reversi: start, game, online and chat",
 * 30 Nov 2026, built like Chess'): the green desk fills the frame with a tilted board on it, the title top left with the
 * choices under it, round sound and full-screen buttons top right with the online ticket under them, and one big Play
 * bottom right (phones: one column, Play along the bottom). No bar and no card while it shows.
 */

import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import { onlineStrings } from "../shared/onlineStrings";
import { DiscArt } from "./Disc";
import { reversiUi, rvStrings } from "./strings";
import s from "./reversi.module.css";

/** The board behind the title (a picture only, no game state): b = black, w = white (the mockup's position). */
const ROWS = ["........", "...w....", "..bwwb..", "..bwwb..", "..bwwb..", ".wbwbb..", "..bwwb..", "..b..w.."];

export function ReversiStart({ api, locale, title }: { api: RoomStartApi; locale: Locale; title: string }) {
  const ui = reversiUi[locale];
  const c = COZY[locale];
  const ol = onlineStrings[locale];
  const modeLabel = api.modes.find((m) => m.id === api.pick)?.label ?? "";
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startScene} aria-hidden="true">
        <div className={s.startBoard}>
          {ROWS.join("").split("").map((p, i) => (
            <span key={i} className={s.startSq}>
              {p !== "." && <DiscArt black={p === "b"} className={s.startDisc} />}
            </span>
          ))}
        </div>
      </div>
      <div className={s.startHead}>
        <span className={s.startTag}>{ui.playBlack}</span>
        <h2 className={s.startTitle}>{title}</h2>
        <p className={s.startHint}>{rvStrings[locale].help}</p>
      </div>
      <div className={s.startTools}>
        <div className={s.startRound}>
          <AudioMenu locale={locale} className={s.roundBtn} noMusic />
          <button
            type="button"
            className={`${s.roundBtn} ${s.roundOn}`}
            onClick={api.toggleFull}
            aria-label={api.full ? c.exitFull : c.full}
            title={api.full ? c.exitFull : c.full}
          >
            <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
          </button>
          {api.peek && <MenuClose locale={locale} className={s.roundBtn} onClose={api.close} />}
        </div>
        {api.goOnline && (
          <button type="button" className={s.ticket} onClick={api.goOnline}>
            <span className={s.ticketText}>
              <b>{ol.playFriend}</b>
              <small>{ol.postOpen}</small>
            </span>
            <span className={s.ticketGo}>{ui.getCode}</span>
          </button>
        )}
      </div>
      <div className={s.startChoices}>
        {api.modes.length > 1 && (
          <div className={s.choiceGroup}>
            <span className={s.choiceLabel}>{c.howHard}</span>
            <div className={s.chips} role="radiogroup" aria-label={c.howHard}>
              {api.modes.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={api.pick === m.id} className={s.chip} onClick={() => api.choose(m.id)}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        )}
        {api.goTwo && (
          <button type="button" className={s.twoHere} onClick={api.goTwo}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.3 3.3 0 010 6.4M18.5 14.8c1.6.9 2.7 2.6 3 5.2" />
            </svg>
            {ui.twoHere}
          </button>
        )}
      </div>
      <button type="button" className={s.bigPlay} onClick={api.play} data-gl-play="">
        <b>{c.play}</b>
        <small>
          {ui.vsHops} · {modeLabel}
        </small>
      </button>
    </section>
  );
}
