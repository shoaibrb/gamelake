"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import ms from "../minesweeper/minesweeper.module.css";
import { Mascot } from "./Mascot";
import { onlineStrings } from "./onlineStrings";
import { WAIT_FOR_PLAYER_S } from "./tableProtocol";
import type { TableApi } from "./useTable";
import o from "./online.module.css";

/** The card over the board while choosing how to play online, looking for someone, or waiting for a friend. */
export function OnlineOverlay({ table, locale, race }: { table: TableApi; locale: Locale; race?: boolean }) {
  const t = onlineStrings[locale];
  const [copied, setCopied] = useState(false);
  const { phase, problem } = table;
  if (phase === "live") return null;

  if (phase === "idle")
    return (
      <div className={ms.end} role="dialog" aria-label={race ? t.pickRaceTitle : t.pickTitle}>
        <div className={`${ms.card} ${o.card}`}>
          <Mascot mood="happy" size={84} />
          <h2 className={o.title}>{race ? t.pickRaceTitle : t.pickTitle}</h2>
          {race && <p className={ms.endBody}>{t.raceIntro}</p>}
          {problem && (
            <p className={o.problem} role="alert">
              {problem === "full" ? t.tableFull : problem === "gone" ? t.tableGone : t.unavailable}
            </p>
          )}
          <button type="button" className={o.choice} onClick={() => void table.quickMatch()}>
            <span className={o.choiceIcon} aria-hidden="true">⚡</span>
            <span>
              <b>{t.quickMatch}</b>
              <small>{t.quickMatchBody}</small>
            </span>
          </button>
          <button type="button" className={o.choice} onClick={() => void table.invite()}>
            <span className={o.choiceIcon} aria-hidden="true">🔗</span>
            <span>
              <b>{t.playFriend}</b>
              <small>{t.playFriendBody}</small>
            </span>
          </button>
        </div>
      </div>
    );

  const friend = phase === "waiting" && !table.isQuick && table.inviteUrl;
  const share = async () => {
    if (!table.inviteUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({ text: t.shareText, url: table.inviteUrl });
        return;
      } catch {
        /* closed the sheet: fall back to copying */
      }
    }
    try {
      await navigator.clipboard.writeText(table.inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the link is on screen to select */
    }
  };

  return (
    <div className={ms.end} role="dialog" aria-label={friend ? t.inviteTitle : t.looking}>
      <div className={`${ms.card} ${o.card}`}>
        <Mascot mood="think" size={84} />
        {friend ? (
          <>
            <h2 className={o.title}>{t.inviteTitle}</h2>
            <p className={ms.endBody}>{t.inviteBody}</p>
            <input
              className={o.link}
              readOnly
              value={table.inviteUrl ?? ""}
              aria-label={t.inviteTitle}
              onFocus={(e) => e.currentTarget.select()}
            />
            <div className={ms.endActions}>
              <button
                type="button"
                className={ms.ghost}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(table.inviteUrl ?? "");
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  } catch {
                    /* select the field instead */
                  }
                }}
              >
                {copied ? t.copied : t.copy}
              </button>
              <button type="button" className={ms.play} onClick={() => void share()}>
                {t.share}
              </button>
            </div>
            <p className={o.waiting}>
              <span className={o.dots} aria-hidden="true" /> {t.waitingFriend}
            </p>
          </>
        ) : (
          <>
            <h2 className={o.title}>{phase === "joining" ? t.joining : t.looking}</h2>
            {table.waitLeft !== null && (
              <>
                <div className={o.wait} aria-hidden="true">
                  <span style={{ width: `${(table.waitLeft / WAIT_FOR_PLAYER_S) * 100}%` }} />
                </div>
                <p className={ms.endBody}>{t.lookingBody(table.waitLeft)}</p>
              </>
            )}
          </>
        )}
        <button type="button" className={o.cancel} onClick={table.leave}>
          {t.cancel}
        </button>
      </div>
    </div>
  );
}

/** Who's at the table, whose turn it is, the table score, emotes and connection notices. */
export function OnlineBar({
  table,
  locale,
  myColor,
  theirColor,
  showTurn = true,
}: {
  table: TableApi;
  locale: Locale;
  myColor: string;
  theirColor: string;
  showTurn?: boolean;
}) {
  const t = onlineStrings[locale];
  const v = table.view;
  const [, tick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 500);
    return () => clearInterval(id);
  }, []);
  if (!v || table.phase !== "live") return null;
  const me = v.seats[v.you];
  const them = v.seats[v.you === 0 ? 1 : 0];
  const left = v.turnEnds ? Math.max(0, Math.ceil((table.local(v.turnEnds) - Date.now()) / 1000)) : null;
  const myTurn = v.status === "playing" && v.turn === v.you;
  const theirs = v.status === "playing" && v.turn !== v.you;

  return (
    <div className={o.bar}>
      <div className={o.players}>
        <div className={`${o.player} ${showTurn && myTurn ? o.active : ""}`}>
          <span className={o.disc} style={{ background: myColor }} aria-hidden="true" />
          <span className={o.who}>
            <b>{t.you}</b>
            <small>Lv {me?.level ?? 1}</small>
          </span>
          {showTurn && myTurn && left !== null && <span className={`${o.clock} ${left <= 10 ? o.hurry : ""}`}>{t.secs(left)}</span>}
        </div>
        <span className={o.score} aria-label={t.tableScore}>
          <b>{v.score[v.you]}</b>–<b>{v.score[v.you === 0 ? 1 : 0]}</b>
        </span>
        <div className={`${o.player} ${o.right} ${showTurn && theirs ? o.active : ""}`}>
          {showTurn && theirs && left !== null && <span className={`${o.clock} ${left <= 10 ? o.hurry : ""}`}>{t.secs(left)}</span>}
          <span className={o.who}>
            <b>{them?.name ?? "…"}</b>
            <small>Lv {them?.level ?? 1}</small>
          </span>
          <span className={`${o.disc} ${them && !them.here ? o.gone : ""}`} style={{ background: theirColor }} aria-hidden="true" />
        </div>
      </div>
      {!table.connected && <p className={o.notice}>{t.reconnecting}</p>}
      {table.connected && them && !them.here && v.status === "playing" && <p className={o.notice}>{t.away(them.name)}</p>}
      <div className={o.emotes} role="group" aria-label="Emotes">
        {t.emotes.map((e, i) => (
          <button key={i} type="button" className={o.emote} onClick={() => table.send({ t: "emote", id: i })}>
            {e}
          </button>
        ))}
      </div>
      <button type="button" className={o.leave} onClick={table.leave}>
        {t.leave}
      </button>
    </div>
  );
}

/** A speech bubble that pops over the board when someone sends an emote. */
export function EmoteBubble({ text, mine }: { text: string | null; mine: boolean }) {
  if (!text) return null;
  return (
    <div className={`${o.bubble} ${mine ? o.bubbleMine : o.bubbleTheirs}`} role="status">
      {text}
    </div>
  );
}
