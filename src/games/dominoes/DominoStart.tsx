"use client";

/**
 * Dominoes' start screen, drawn on the game itself (Shoaib approved the canvas "Dominoes: start, game, online and chat",
 * 30 Nov 2026, like Street Football and Rooftop Scramble): the table fills the frame with a line of play on it, the title
 * top left with the choices under it, round sound and full-screen buttons top right with the online ticket under them,
 * and one big Play bottom right (phones: stacked, Play along the bottom). No bar and no card while it shows.
 */

import type { ReactElement } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import { ROOM_STRINGS } from "../shared/cardroom/strings";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import { dominoStrings } from "./strings";
import { onlineStrings } from "../shared/onlineStrings";
import s from "./dominoes.module.css";

/** The line of play behind the title: 3|5, the 5|5 double across, 5|2, 2|6 (drawn as plain tiles, no game state). */
const LINE: [number, number, boolean][] = [
  [3, 5, false],
  [5, 5, true],
  [5, 2, false],
  [2, 6, false],
];

export function DominoStart({
  api,
  locale,
  title,
  target,
  block,
  onRules,
  Tile,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  target: number;
  block: boolean;
  onRules: (block: boolean) => void;
  Tile: (p: { a: number; b: number; vert?: boolean; className?: string }) => ReactElement;
}) {
  const x = dominoStrings[locale];
  const c = COZY[locale];
  const t = ROOM_STRINGS[locale];
  const modeLabel = api.modes.find((m) => m.id === api.pick)?.label ?? "";
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startScene} aria-hidden="true">
        <div className={s.startLine}>
          {LINE.map(([a, b, v], i) => (
            <span key={i} className={v ? s.startTileV : s.startTileH}>
              <Tile a={a} b={b} vert={v} />
            </span>
          ))}
        </div>
      </div>
      <div className={s.startHead}>
        <span className={s.startTag}>{x.target(target)}</span>
        <h2 className={s.startTitle}>{title}</h2>
      </div>
      <div className={s.startTools}>
        <div className={s.startRound}>
          <AudioMenu locale={locale} className={s.roundBtn} track={t.tracks.dominoes} />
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
              <b>{onlineStrings[locale].playFriend}</b>
              <small>{onlineStrings[locale].postOpen}</small>
            </span>
            <span className={s.ticketGo}>{x.getCode}</span>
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
        <div className={s.choiceGroup}>
          <span className={s.choiceLabel}>{x.rules}</span>
          <div className={s.chips} role="radiogroup" aria-label={x.rules}>
            {[false, true].map((b) => (
              <button key={String(b)} type="button" role="radio" aria-checked={block === b} className={s.chip} onClick={() => onRules(b)}>
                {b ? x.blockRules : x.drawRules}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button type="button" className={s.bigPlay} onClick={api.play} data-gl-play="">
        <b>{c.play}</b>
        <small>
          {modeLabel} · {block ? x.blockRules : x.drawRules}
        </small>
      </button>
    </section>
  );
}
