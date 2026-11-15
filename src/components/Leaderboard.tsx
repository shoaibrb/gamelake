"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { meStrings } from "@/lib/meStrings";
import {
  ACCOUNT_EVENT,
  SCORE_EVENT,
  getAccount,
  leaderboard,
  vsGames,
  type Board,
} from "@/lib/account";
import { accountStrings } from "@/lib/accountStrings";
import { FramedAvatar, frameOf, nameClass, nameColour } from "./Flair";
import { parseFlair } from "@/lib/rewards";
import { localePath, type Locale } from "@/lib/i18n";
import { todayKey } from "@/games/minesweeper/engine";
import { isTableGame } from "@/games/shared/tableProtocol";
import s from "./account.module.css";

type Period = "today" | "week" | "all";

/** Score games with no Daily mode (no empty Daily tab). Rooftop Scramble's Easy/Medium/Hard are 2-4, 6 and 8 runners. */
const NO_DAILY = new Set(["rooftop"]);

export function Leaderboard({
  locale,
  game,
  fixedMode,
  bare,
}: {
  locale: Locale;
  game: string;
  /** Only this board (the Leaderboard page's Daily tab): no mode or period buttons. */
  fixedMode?: string;
  /** No heading (the Leaderboard page has its own). */
  bare?: boolean;
}) {
  const t = accountStrings[locale];
  const vs = (vsGames as readonly string[]).includes(game);
  // games with online tables get an "Online" board: wins against other people, recorded by the table server
  const modes = [
    ...(vs || NO_DAILY.has(game) ? (["easy", "medium", "hard"] as const) : (["easy", "medium", "hard", "daily"] as const)),
    ...(isTableGame(game) ? (["online"] as const) : []),
  ];
  const [mode, setMode] = useState<string>(fixedMode ?? (vs ? "hard" : "medium"));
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
  const meOnBoard = board?.rows.some((r) => r.me);

  return (
    <section className={s.board} aria-labelledby={bare ? undefined : "lb-title"}>
      <div className={s.boardHead}>
        {!bare && <h2 id="lb-title">🏆 {t.leaderboard}</h2>}
        {!fixedMode && <div className={s.pills} role="group" aria-label={t.leaderboard}>
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              className={s.pill}
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {t[m]}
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
                {r.me && <em> · {t.you}</em>}
              </span>
              <span className={s.lvl}>
                {t.level} {r.level}
              </span>
              <b className={s.value}>
                {r.value.toLocaleString(locale)} <small>{unit(r.value)}</small>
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
              {board.me.value.toLocaleString(locale)} {unit(board.me.value)}
            </>
          ) : guest ? (
            <Link href={localePath(locale, "me/")} rel="nofollow">
              {meStrings[locale].guestCardBody}
            </Link>
          ) : (
            t.notRanked
          )}
        </p>
      )}
    </section>
  );
}
