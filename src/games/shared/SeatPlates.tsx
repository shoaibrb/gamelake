"use client";

/**
 * Player plates on the board's edges (Shoaib approved the "Board games batch 1" mockups, 29 Nov 2026): the other players
 * above the board, you below it. Each plate shows the avatar in its frame, name, flag, level (or "Your turn" while it's
 * yours), the piece you play, the game's own number (pips, pieces, boxes …) and the turn clock; the active plate glows in
 * the frame's accent. A line typed at the table pops up under its writer's plate while the chat is shut. Colours come from
 * the frame's look (--surface-raised, --ink, --ink-muted, --splash), so each game keeps its own.
 */

import { useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { onlineStrings } from "./onlineStrings";
import type { TableApi } from "./useTable";
import { useTick } from "./Online";
import { FRAME_LOOK, parseFlair } from "@/lib/rewards";
import { FramedAvatar, nameClass } from "@/components/Flair";
import { SupporterBadge } from "@/components/SupporterBadge";
import { HopsBadge } from "@/components/HopsBadge";
import { chatOpen } from "./roomSlots";
import s from "./seatPlates.module.css";

export function SeatPlates({
  table,
  locale,
  colors,
  who,
  piece,
  stat,
  clock,
  showTurn = true,
  children,
  className,
}: {
  table: TableApi;
  locale: Locale;
  /** Colour per seat, for the plain piece dot when the game draws no piece of its own. */
  colors: string[];
  /** "them": every other seat (above the board); "me": your own plate (below it). */
  who: "them" | "me";
  /** The piece a seat plays, drawn small (a disc, a king, an X …). */
  piece?: (seat: number) => ReactNode;
  /** The game's own number for a seat (pips 142, 9 pieces …). */
  stat?: (seat: number) => ReactNode;
  /** The game's own clock for a seat (Chess's time control); without it the table's turn clock shows on the active plate. */
  clock?: (seat: number) => string | null;
  showTurn?: boolean;
  /** Your own controls (Resign, Undo …), at the end of your plate. */
  children?: ReactNode;
  className?: string;
}) {
  const t = onlineStrings[locale];
  const v = table.view;
  useTick(!!v && v.status === "playing", 500);
  // a line from someone else while the chat is shut: a bubble under their plate for a few seconds
  const last = table.chat[table.chat.length - 1];
  const [bubble, setBubble] = useState<{ seat: number; text: string; id: number } | null>(null);
  const you = v?.you;
  useEffect(() => {
    if (!last || last.seat === you || chatOpen.now || Date.now() - last.at > 10_000) return;
    setBubble({ seat: last.seat, text: last.text, id: last.id });
    const id = setTimeout(() => setBubble(null), 4000);
    return () => clearTimeout(id);
  }, [last, you]);
  if (!v || table.phase !== "live") return null;
  const left = v.turnEnds ? Math.max(0, Math.ceil((table.local(v.turnEnds) - Date.now()) / 1000)) : null;
  const seats = who === "me" ? [v.you] : v.seats.map((_, i) => i).filter((i) => i !== v.you);

  const plate = (i: number) => {
    const p = v.seats[i];
    const me = i === v.you;
    const fl = p && !p.bot ? parseFlair(p.hat) : null;
    const look = fl ? FRAME_LOOK[fl.frame] : undefined;
    const active = showTurn && v.status === "playing" && v.turn === i;
    const gone = !!p && !p.here && !p.bot;
    const own = clock?.(i) ?? null;
    const time = own ?? (active && left !== null ? t.secs(left) : null);
    const name = me ? t.you : p?.bot ? t.hop : (p?.name ?? "…");
    const num = stat?.(i);
    // a game with no pieces of its own (Mancala's stones are shared) passes piece={() => null}
    const pc = piece ? piece(i) : <i className={s.dot} style={{ background: colors[i % colors.length] }} aria-hidden="true" />;
    return (
      <div key={i} className={s.plate} data-active={active || undefined} data-gone={gone || undefined} aria-current={active ? "true" : undefined}>
        <span className={s.face} aria-hidden="true">
          {fl && p ? <FramedAvatar name={p.name} frame={fl.frame} avatar={fl.avatar} size="sm" /> : <span className={s.disc} style={{ background: colors[i % colors.length] }} />}
        </span>
        <span className={s.who}>
          <span className={s.name}>
            <b className={fl ? nameClass(fl.frame) : undefined} style={look ? { color: look.name } : undefined}>
              {name}
            </b>
            {p && !p.bot && p.cc && /^[A-Z]{2}$/.test(p.cc) && (
              <img className={s.flag} src={`/flags/${p.cc.toLowerCase()}.svg`} alt={p.cc} title={p.cc} width={16} height={12} loading="lazy" />
            )}
            {fl && <SupporterBadge sup={fl.sup} locale={locale} icon />}
          </span>
          {active ? (
            me ? (
              <small className={s.turn}>{t.yourTurn}</small>
            ) : (
              <small className={s.turn} aria-label={t.theirTurn(name)}>
                <i className={s.dots} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </i>
              </small>
            )
          ) : (
            <small className={s.lv}>{p?.bot ? <HopsBadge size={14} /> : `Lv ${p?.level ?? 1}`}</small>
          )}
        </span>
        {pc !== null && <span className={s.piece}>{pc}</span>}
        {num !== undefined && num !== null && num !== "" && <span className={s.stat}>{num}</span>}
        {me && children ? <span className={s.ctl}>{children}</span> : null}
        {time && (
          <span className={s.clock} data-on={active || undefined} data-hurry={active && !own && left !== null && left <= 10 ? "" : undefined}>
            {time}
          </span>
        )}
        {bubble && bubble.seat === i && (
          <p key={bubble.id} className={s.bubble} role="status">
            {bubble.text}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className={`${s.row} ${className ?? ""}`} data-n={seats.length} data-who={who}>
      {seats.map(plate)}
    </div>
  );
}
