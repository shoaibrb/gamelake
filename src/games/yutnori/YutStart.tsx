"use client";

/**
 * Yut Nori start screen ("Madang mat", Shoaib approved the canvas, 30 Nov 2026): the board waits on the straw mat with the red
 * lacquer bundle of sticks in its middle (Play: finds the other players), the name and one line beside it, Players 2–4,
 * Pieces 4/2, the Back-do switch, a hanji ticket with a friend code made as the screen opens, and Same device.
 */

import { useEffect, useMemo, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import type { TableApi } from "../shared/useTable";
import { FRIEND_WORDS, useFriendCode } from "../shared/friendCode";
import type { Rules } from "./engine";
import { BoardCloth, Bundle } from "./Art";
import { yutUi } from "./ui";
import s from "./yutnori.module.css";

export function YutStart({
  api,
  locale,
  title,
  lead,
  table,
  canOnline,
  players,
  onPlayers,
  rules,
  onRules,
  onPlay,
  onSame,
  onJoined,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  lead: string;
  table: TableApi;
  canOnline: boolean;
  players: number;
  onPlayers: (n: number) => void;
  rules: Rules;
  onRules: (r: Rules) => void;
  onPlay: () => void;
  onSame: () => void;
  onJoined: () => void;
}) {
  const c = COZY[locale];
  const u = yutUi[locale];
  const w = FRIEND_WORDS[locale];
  const options = useMemo(() => ({ pieces: String(rules.pieces), backdo: rules.back ? "on" : "off" }), [rules.pieces, rules.back]);
  const fc = useFriendCode({ table, locale, on: canOnline, seats: players, options, name: title, onJoined });
  // the screen goes away without the friends (Play, ✕): the waiting table goes too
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

  const seg = (label: string, opts: number[], on: number, pick: (n: number) => void) => (
    <div className={s.seg}>
      <span className={s.segLabel}>{label}</span>
      <div className={s.segRow} role="radiogroup" aria-label={label}>
        {opts.map((n) => (
          <button key={n} type="button" role="radio" aria-checked={n === on} className={s.segBtn} data-on={n === on || undefined} onClick={() => pick(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section className={s.start} aria-label={title}>
      <div className={s.rope} aria-hidden="true" />
      <div className={s.startTools}>
        <AudioMenu locale={locale} className={s.coin} />
        <button type="button" className={s.coin} onClick={api.toggleFull} aria-label={api.full ? c.exitFull : c.full} title={api.full ? c.exitFull : c.full}>
          <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
        </button>
        {api.peek && <MenuClose locale={locale} className={s.coin} onClose={api.close} />}
      </div>
      <div className={s.startIn}>
        <div className={s.startHead}>
          {locale !== "ko" && <span className={s.brushName}>윷놀이</span>}
          <h2 className={s.startTitle}>{title}</h2>
          {locale !== "ko" && <span className={s.brushInline}>윷놀이</span>}
          <p className={s.startLead}>{lead}</p>
        </div>
        <div className={s.startBoard}>
          <div className={s.board} data-start="">
            <BoardCloth uid="yst" />
            <div className={s.centreDisc} aria-hidden="true" />
            <div className={s.centre}>
              <button type="button" className={s.lacquer} data-gl-play="" onClick={leave(onPlay)} aria-label={c.play}>
                <Bundle />
                <span className={s.sheen} aria-hidden="true" />
              </button>
              <span className={s.lacquerLabel}>{c.play}</span>
            </div>
          </div>
        </div>
        <div className={s.startOpts}>
          {seg(u.players, [2, 3, 4], players, onPlayers)}
          {seg(u.pieces, [4, 2], rules.pieces, (n) => onRules({ ...rules, pieces: n }))}
        </div>
        <button type="button" className={s.switch} role="switch" aria-checked={rules.back} onClick={() => onRules({ ...rules, back: !rules.back })}>
          <span className={s.knob} aria-hidden="true">
            <i />
          </span>
          <span data-long="">{u.backdo}</span>
          <span data-short="">{rules.back ? u.backdoOn : u.backdoOff}</span>
        </button>
        {canOnline && (
          <div className={s.ticket} aria-live="polite">
            <span className={s.ticketSeal} aria-hidden="true">
              윷
            </span>
            <div className={s.ticketRow}>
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
                <button type="button" className={s.inkBtn} onClick={fc.retry}>
                  {w.retry}
                </button>
              ) : (
                <div className={s.ticketBtns}>
                  <button type="button" className={s.ringBtn} onClick={fc.copy} disabled={!code} aria-label={fc.copied ? w.copied : w.copy} title={fc.copied ? w.copied : w.copy}>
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
                  <button type="button" className={s.inkBtn} onClick={fc.send} disabled={!code}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5" />
                    </svg>
                    {w.send}
                  </button>
                </div>
              )}
            </div>
            <span className={s.ticketNote}>{u.ticketNote(players - 1)}</span>
          </div>
        )}
        <div className={s.startMore}>
          <button type="button" className={s.pill} onClick={leave(onSame)}>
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
