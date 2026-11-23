"use client";

import { useCallback, useEffect, useState } from "react";
import { IntentLink as Link } from "@/components/IntentLink";
import {
  ACCOUNT_EVENT,
  SCORE_EVENT,
  getAccount,
  leaderboard,
  vsGames,
  type Board,
} from "@/lib/account";
import type { BoardWords } from "@/lib/boardWords";
import { FramedAvatar, frameOf, nameClass, nameColour } from "./Flair";
import { parseFlair } from "@/lib/rewards";
import { SupporterBadge } from "./SupporterBadge";
import { localePath, type Locale } from "@/lib/i18n";
import { todayKey } from "@/games/shared/dailies";
import { isTableGame } from "@/games/shared/tableProtocol";
import { DAILY_BITS } from "@/games/shared/dailies";
import { BOARD_TABS, NO_ONLINE_BOARD, type BoardTab } from "@/lib/boardModes";
import s from "./account.module.css";

type Period = "today" | "week" | "all";


export function Leaderboard({
  locale,
  game,
  fixedMode,
  bare,
  t,
}: {
  locale: Locale;
  /** Its words in this language (boardWords in lib/boardWords.ts). */
  t: BoardWords;
  game: string;
  /** Only this board (the Leaderboard page's Daily tab): no mode or period buttons. */
  fixedMode?: string;
  /** No heading (the Leaderboard page has its own). */
  bare?: boolean;
}) {
  const vs = (vsGames as readonly string[]).includes(game);
  // games with online tables get an "Online" board: wins against other people, recorded by the table server
  // only the boards this game really has (lib/boardModes.ts): a game's own tabs, or Easy/Medium/Hard plus its Daily
  const tabs: BoardTab[] = [
    ...(BOARD_TABS[game] ?? [{ id: "easy" }, { id: "medium" }, { id: "hard" }, ...((DAILY_BITS as readonly string[]).includes(game) ? [{ id: "daily" }] : [])]),
    ...(isTableGame(game) && !NO_ONLINE_BOARD.has(game) ? [{ id: "online" }] : []),
  ];
  const ids = tabs.map((b) => b.id);
  const first = vs && ids.includes("hard") ? "hard" : ids.includes("medium") ? "medium" : ids[0] ?? "medium";
  const [mode, setMode] = useState<string>(fixedMode ?? first);
  const guest = !getAccount()?.user.claimed;
  const [period, setPeriod] = useState<Period>("week");
  const [board, setBoard] = useState<Board | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "offline">("loading");

  const load = useCallback(() => {
    leaderboard(game, mode, mode === "daily" ? "today" : period, todayKey())
      .then((b) => {
        setBoard(b);
        setState("ok");
      })
      .catch(() => setState("offline"));
  }, [game, mode, period]);

  useEffect(() => {
    load();
    window.addEventListener(SCORE_EVENT, load);
    window.addEventListener(ACCOUNT_EVENT, load);
    return () => {
      window.removeEventListener(SCORE_EVENT, load);
      window.removeEventListener(ACCOUNT_EVENT, load);
    };
  }, [load]);

  const unit = (n: number) => (board?.kind === "wins" ? (n === 1 ? t.win : t.wins) : t.points);
  /** A board's value as shown: a time (Escape Room) as m:ss, stars with a star, the rest with their unit. */
  const shown = (n: number) =>
    board?.kind === "time" ? (
      `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`
    ) : board?.kind === "ms" ? (
      `${n.toLocaleString(locale)} ms`
    ) : board?.kind === "stars" ? (
      `${n.toLocaleString(locale)} ★`
    ) : (
      <>
        {n.toLocaleString(locale)} <small>{unit(n)}</small>
      </>
    );
  const meOnBoard = board?.rows.some((r) => r.me);

  return (
    <section className={s.board} aria-labelledby={bare ? undefined : "lb-title"}>
      <div className={s.boardHead}>
        {!bare && <h2 id="lb-title">🏆 {t.leaderboard}</h2>}
        {!fixedMode && <div className={s.pills} role="group" aria-label={t.leaderboard}>
          {tabs.map((b) => (
            <button
              key={b.id}
              type="button"
              className={s.pill}
              aria-pressed={mode === b.id}
              onClick={() => setMode(b.id)}
            >
              {b.label ? b.label[locale] : t[b.id as "easy" | "medium" | "hard" | "daily" | "online"]}
            </button>
          ))}
        </div>}
      </div>
      {mode !== "daily" && !fixedMode && (
        <div className={s.periods} role="group">
          {(["today", "week", "all"] as Period[]).map((p) => (
            <button
              key={p}
              type="button"
              className={s.period}
              aria-pressed={period === p}
              onClick={() => setPeriod(p)}
            >
              {p === "today" ? t.today : p === "week" ? t.week : t.allTime}
            </button>
          ))}
        </div>
      )}
      {state === "loading" ? (
        <p className={s.note}>{t.loading}</p>
      ) : state === "offline" ? (
        <p className={s.note}>{t.offline}</p>
      ) : !board?.rows.length ? (
        <p className={s.note}>{t.empty}</p>
      ) : (
        <ol className={s.rows}>
          {board.rows.slice(0, 10).map((r) => (
            <li key={r.rank} className={`${s.row} ${r.me ? s.rowMe : ""}`}>
              <span className={s.rank}>
                {r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : r.rank}
              </span>
              <FramedAvatar name={r.name} frame={frameOf(r.hat)} avatar={parseFlair(r.hat).avatar} size="sm" />
              <span className={`${s.name} ${nameClass(frameOf(r.hat))}`} style={{ color: nameColour(frameOf(r.hat)) }}>
                {r.name}
                <SupporterBadge sup={parseFlair(r.hat).sup} locale={locale} icon />
                {r.me && <em> · {t.you}</em>}
              </span>
              <span className={s.lvl}>
                {t.level} {r.level}
              </span>
              <b className={s.value}>
                {shown(r.value)}
              </b>
            </li>
          ))}
        </ol>
      )}
      {state === "ok" && !meOnBoard && (
        <p className={s.mine}>
          {board?.me ? (
            <>
              {t.you}: <b>#{board.me.rank}</b> ·{" "}
              {shown(board.me.value)}
            </>
          ) : guest ? (
            <Link href={localePath(locale, "me/")} rel="nofollow">
              {t.guest}
            </Link>
          ) : (
            t.notRanked
          )}
        </p>
      )}
    </section>
  );
}
