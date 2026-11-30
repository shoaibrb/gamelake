"use client";

/**
 * Ludo's start screen and "finding players" board (Shoaib approved the canvas "Ludo: start, game, online and chat", 30 Nov 2026):
 * the board itself is the setup. Your red yard is ready, the other three are open seats, and the red die in the middle is Play:
 * it looks for three other players (people first, then players the table seats). While it looks, players sit down in their yards
 * one by one and a card in the middle counts them. Beside it: Play a friend (the online card) and Friends here (2–4 on this device).
 */

import { useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { AudioMenu } from "../shared/AudioMenu";
import { COZY, Icon, ICONS } from "../shared/cozy/Cozy";
import { MenuClose } from "../shared/MenuClose";
import type { RoomStartApi } from "../shared/cardroom/RoomFrame";
import { onlineStrings } from "../shared/onlineStrings";
import { Board, COLORS, TokenArt } from "./Board";
import { tokenXY } from "./engine";
import { ludoStrings } from "./strings";
import s from "./ludo.module.css";

/** Someone at a yard: their avatar, name, flag and level. */
export type YardSeat = {
  avatar: ReactNode;
  name: string;
  sub: string;
  flag?: string;
};

const DOTS = [0, 2, 6, 8];
/** The red Play die: four white pips and the word over them. */
function PlayDie({
  label,
  sub,
  onPlay,
}: {
  label: string;
  sub: string;
  onPlay: () => void;
}) {
  return (
    <div className={s.playDie}>
      <button
        type="button"
        className={s.dieFace}
        onClick={onPlay}
        data-gl-play=""
        aria-label={`${label}, ${sub}`}
      >
        {Array.from({ length: 9 }, (_, k) => (
          <i key={k} className={DOTS.includes(k) ? s.diePip : undefined} />
        ))}
        <b>{label}</b>
      </button>
      <span className={s.dieSub}>{sub}</span>
    </div>
  );
}

/** The board with its yards: who sits where, open seats (or a spinner while looking), and what goes in the middle. */
export function SetupBoard({
  seats,
  looking,
  centre,
  locale,
}: {
  seats: (YardSeat | null)[];
  looking: boolean;
  centre: ReactNode;
  locale: Locale;
}) {
  const t = ludoStrings[locale];
  // a yard is coloured once someone sits in it; seat i = colour i, as in the game
  const players = seats.flatMap((p, seat) =>
    p ? [{ seat, kind: "human" as const, char: seat }] : [],
  );
  const tag = (seat: number) => {
    const p = seats[seat]!;
    const top = seat === 1 || seat === 2;
    return (
      <span
        key={`t${seat}`}
        className={s.yardTag}
        style={
          {
            left: seat === 2 || seat === 3 ? "80%" : "20%",
            top: top ? "3%" : "63%",
            "--pc": COLORS[seat],
          } as CSSProperties
        }
      >
        <span className={s.yardAv}>{p.avatar}</span>
        <b>{p.name}</b>
        {p.flag && (
          <img
            src={`/flags/${p.flag.toLowerCase()}.svg`}
            alt={p.flag}
            width={16}
            height={11}
            loading="lazy"
          />
        )}
        <small>{p.sub}</small>
      </span>
    );
  };
  return (
    <div className={s.setupBoard}>
      <Board players={players} />
      {players.flatMap((p) =>
        [0, 1, 2, 3].map((k) => {
          const [x, y] = tokenXY(p.seat, k, -1);
          return (
            <span
              key={`${p.seat}-${k}`}
              className={`${s.token} ${s.inBase}`}
              style={{ left: `${(x / 15) * 100}%`, top: `${(y / 15) * 100}%` }}
              aria-hidden="true"
            >
              <span className={s.rest}>
                <TokenArt char={p.char} />
              </span>
            </span>
          );
        }),
      )}
      {seats.map((p, seat) =>
        p ? (
          tag(seat)
        ) : (
          <span
            key={`o${seat}`}
            className={s.openSeat}
            style={{
              left: seat === 2 || seat === 3 ? "80%" : "20%",
              top: seat === 1 || seat === 2 ? "20%" : "80%",
            }}
          >
            {looking ? (
              <span className={s.spin} aria-hidden="true" />
            ) : (
              <span className={s.ask} aria-hidden="true">
                ?
              </span>
            )}
            <span>{looking ? t.findingSeat : t.openSeat}</span>
          </span>
        ),
      )}
      <div className={s.centre}>{centre}</div>
    </div>
  );
}

/** "Finding players… 2 of 3 found" with Cancel, in the middle of the board. */
export function FindingCard({
  n,
  locale,
  onCancel,
}: {
  n: number;
  locale: Locale;
  onCancel: () => void;
}) {
  const t = ludoStrings[locale];
  return (
    <div className={s.findCard} role="status">
      <b>{t.finding}</b>
      <span className={s.findDots} aria-hidden="true">
        {[1, 2, 3].map((k) => (
          <i key={k} style={{ background: k <= n ? COLORS[k] : undefined }} />
        ))}
      </span>
      <span className={s.findCount}>{t.found(n)}</span>
      <button type="button" className={s.findCancel} onClick={onCancel}>
        {onlineStrings[locale].cancel}
      </button>
    </div>
  );
}

/** The frame around the board for both screens: the title and words beside it, the tools top right. */
export function SetupFrame({
  locale,
  title,
  hint,
  hintShort,
  api,
  board,
  side,
}: {
  locale: Locale;
  title: string;
  hint: string;
  hintShort: string;
  api: Pick<RoomStartApi, "full" | "toggleFull" | "peek" | "close">;
  board: ReactNode;
  side?: ReactNode;
}) {
  const c = COZY[locale];
  return (
    <section className={s.start} aria-label={title}>
      <div className={s.startIn}>
        <div className={s.startTools}>
          <AudioMenu locale={locale} className={s.round} noMusic />
          <button
            type="button"
            className={`${s.round} ${s.roundRed}`}
            onClick={api.toggleFull}
            aria-label={api.full ? c.exitFull : c.full}
            title={api.full ? c.exitFull : c.full}
          >
            <Icon d={api.full ? ICONS.exitFull : ICONS.full} />
          </button>
          {api.peek && (
            <MenuClose
              locale={locale}
              className={s.round}
              onClose={api.close}
            />
          )}
        </div>
        <div className={s.startHead}>
          <h2 className={s.startTitle}>{title}</h2>
          <p className={s.startHint}>
            <span className={s.wideOnly}>{hint}</span>
            <span className={s.narrowOnly}>{hintShort}</span>
          </p>
        </div>
        <div className={s.startBoard}>{board}</div>
        {side && <div className={s.startSide}>{side}</div>}
      </div>
    </section>
  );
}

export function LudoStart({
  api,
  locale,
  title,
  me,
  onFriends,
}: {
  api: RoomStartApi;
  locale: Locale;
  title: string;
  me: YardSeat;
  onFriends: (n: number) => void;
}) {
  const t = ludoStrings[locale];
  const c = COZY[locale];
  const [many, setMany] = useState(false);
  const globe = (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21M12 3C9.5 5.6 8.3 8.6 8.3 12s1.2 6.4 3.7 9" />
    </svg>
  );
  const side = (
    <>
      <span className={s.sideLabel}>{t.moreWays}</span>
      <div className={s.sideRow}>
        {api.goOnline && (
          <button type="button" className={s.chip} onClick={api.goOnline}>
            <span className={s.chipIco}>{globe}</span>
            <span>
              <b>{t.friendOnline}</b>
              <small>{t.friendOnlineSub}</small>
            </span>
          </button>
        )}
        {api.goTwo && (
          <div className={s.chipWrap}>
            <button
              type="button"
              className={s.chip}
              onClick={() => setMany((v) => !v)}
              aria-expanded={many}
            >
              <span className={s.chipIco}>
                <Icon d={ICONS.users} />
              </span>
              <span>
                <b>{t.friendsHere}</b>
                <small>{t.friendsHereSub}</small>
              </span>
            </button>
            {many && (
              <div className={s.counts} role="group" aria-label={t.friendsHere}>
                {[2, 3, 4].map((n) => (
                  <button key={n} type="button" onClick={() => onFriends(n)}>
                    {t.playersN(n)}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
  return (
    <SetupFrame
      locale={locale}
      title={title}
      hint={t.tagline}
      hintShort={t.taglineShort}
      api={api}
      side={side}
      board={
        <SetupBoard
          locale={locale}
          looking={false}
          seats={[me, null, null, null]}
          centre={
            <PlayDie
              label={c.play}
              sub={api.goOnline ? t.fourOnline : t.fourPlayers}
              onPlay={api.play}
            />
          }
        />
      }
    />
  );
}
