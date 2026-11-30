"use client";

/**
 * Word Tiles start screen ("Print room", Shoaib approved the canvas, 30 Nov 2026): the name set in tiles, one line, Players 2–4,
 * PLAY spelled in pink tiles (it finds the other players), a ticket with a friend code made as the screen opens, Same device,
 * and a board from a game in progress on the right.
 */

import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import { CELLS, N, PREM, dictLocale, pointsOf } from "./engine";
import { wtStrings } from "./strings";
import { wtUi } from "./ui";
import s from "./wordtiles.module.css";

/** A game in progress for the picture: [row, col, across?, word]. */
const SAMPLE: [number, number, boolean, string][] = [
  [7, 4, true, "PLANET"],
  [4, 9, false, "MINT"],
  [7, 4, false, "PRINT"],
  [11, 4, true, "TIGER"],
];

export function Tile({ l, p, k, pink }: { l: string; p?: number; k?: number; pink?: boolean }) {
  return (
    <span className={s.tile} data-pink={pink || undefined} style={k !== undefined ? ({ "--k": k } as CSSProperties) : undefined}>
      {l}
      {p !== undefined && p > 0 && <small>{p}</small>}
    </span>
  );
}

export function WtStart({
  api,
  locale,
  table,
  canOnline,
  players,
  onPlayers,
  onPlay,
  onSame,
  onJoined,
  loading,
}: {
  api: RoomStartApi;
  locale: Locale;
  table: TableApi;
  canOnline: boolean;
  players: number;
  onPlayers: (n: number) => void;
  onPlay: () => void;
  onSame: () => void;
  onJoined: () => void;
  /** 0–1 while the word list is on its way (Play fills with it), else null. */
  loading: number | null;
}) {
  const c = COZY[locale];
  const t = wtStrings[locale];
  const u = wtUi[locale];
  const w = FRIEND_WORDS[locale];
  const options = useMemo(() => ({}), []);
  const fc = useFriendCode({ table, locale, on: canOnline, seats: players, options, name: t.title, onJoined });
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
  const leave = (go: () => void) => () => {
    fc.drop();
    go();
  };
  const code = fc.code;
  const pts = pointsOf(dictLocale(locale));
  const sample = useMemo(() => {
    const at = new Map<number, string>();
    for (const [r, col, across, word] of SAMPLE)
      Array.from(word).forEach((ch, k) => at.set(across ? r * N + col + k : (r + k) * N + col, ch));
    return at;
  }, []);
  const titleWords = t.title.toUpperCase().split(/\s+/);
  const playWord = Array.from(c.play.toUpperCase());

  return (
    <section className={s.start} aria-label={t.title}>
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.sq} noMusic />
        <button type="button" className={s.sq} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.sq} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
        <div className={s.startHead}>
          <h2 className={s.startTitle} aria-label={t.title}>
            {titleWords.map((word, wi) => (
              <span key={wi} className={s.titleWord} aria-hidden="true">
                {Array.from(word).map((ch, k) => (
                  <Tile key={k} l={ch} p={pts[ch] ?? 1} k={wi * 7 + k} />
                ))}
              </span>
            ))}
          </h2>
          <p className={s.startLead}>{t.help}</p>
        </div>
        <div className={s.seg}>
          <span className={s.segLabel}>{u.players}</span>
          <div className={s.segRow} role="radiogroup" aria-label={u.players}>
            {[2, 3, 4].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={n === players} className={s.segBtn} data-on={n === players || undefined} onClick={() => onPlayers(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={s.playTiles}
          data-gl-play=""
          data-wt="start"
          onClick={leave(onPlay)}
          aria-label={c.play}
          style={loading !== null ? ({ "--p": loading } as CSSProperties) : undefined}
          data-loading={loading !== null || undefined}
        >
          {playWord.map((ch, k) => (
            <Tile key={k} l={ch} p={pts[ch] ?? 0} k={k} pink />
          ))}
          <span className={s.playSheen} aria-hidden="true" />
        </button>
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
              <button type="button" className={s.blueBtn} onClick={fc.retry}>
                {w.retry}
              </button>
            ) : (
              <div className={s.ticketBtns}>
                <button type="button" className={s.sqBtn} onClick={fc.copy} disabled={!code} aria-label={fc.copied ? w.copied : w.copy} title={fc.copied ? w.copied : w.copy}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {fc.copied ? (
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    ) : (
                      <>
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15V5a1 1 0 011-1h10" />
                      </>
                    )}
                  </svg>
                </button>
                <button type="button" className={s.blueBtn} onClick={fc.send} disabled={!code}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                  </svg>
                  {w.send}
                </button>
              </div>
            )}
          </div>
        )}
        <div className={s.startMore}>
          <button type="button" className={s.whiteBtn} onClick={leave(onSame)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.2" />
              <path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5M16 4.6a3 3 0 010 6.2M18.5 15c1.6.6 2.4 2.2 2.6 5" />
            </svg>
            {u.sameDevice}
          </button>
        </div>
        <div className={s.startBoard} aria-hidden="true">
          <div className={s.board} data-preview="">
            {Array.from({ length: CELLS }, (_, i) => {
              const ch = sample.get(i);
              const prem = PREM[i];
              return ch ? (
                <span key={i} className={s.btile}>
                  {ch}
                  <small>{pts[ch] ?? 1}</small>
                </span>
              ) : (
                <span key={i} className={s.cell} data-p={prem || undefined}>
                  {prem === 5 ? "★" : prem ? t.sq[prem - 1] : ""}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
