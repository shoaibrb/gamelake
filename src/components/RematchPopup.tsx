"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { togetherStrings } from "@/lib/togetherStrings";
import { socialStrings } from "@/lib/socialStrings";
import { parseFlair } from "@/lib/rewards";
import { FramedAvatar, nameClass } from "./Flair";
import type { InboxNote } from "./RematchInbox";
import p from "./rematch.module.css";

function token(): string | null {
  try {
    return (JSON.parse(localStorage.getItem("gl-account") ?? "null") as { token?: string } | null)?.token ?? null;
  } catch {
    return null;
  }
}

/** The sentence with the sender's name drawn in their frame's name style. */
function line(fn: (n: string) => string, name: string, frame: string) {
  const [a, b = ""] = fn("\u0000").split("\u0000");
  return (
    <>
      {a}
      <span className={frame !== "none" ? nameClass(frame) : undefined}>{name}</span>
      {b}
    </>
  );
}

/** The rematch pop-up (and the short "can't play now" note back to the one who asked). */
export function RematchPopup({ locale, notes, onDone }: { locale: Locale; notes: InboxNote[]; onDone: (n: InboxNote) => void }) {
  const t = togetherStrings[locale];
  const so = socialStrings[locale];
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    // game names only load when a request comes in, so other pages stay light
    void import("@/lib/games").then(({ games }) => setNames(Object.fromEntries(games.map((g) => [g.id, g.name[locale]]))));
  }, [locale]);
  // "can't play now" notes go away on their own
  useEffect(() => {
    const ids = notes.filter((n) => n.t === "declined").map((n) => setTimeout(() => onDone(n), 7000));
    return () => ids.forEach(clearTimeout);
  }, [notes, onDone]);

  const decline = (n: InboxNote) => {
    onDone(n);
    const tok = token();
    // a filler who took your challenge has nobody to tell
    if (!tok || !n.from.id) return;
    void fetch("/rt/ping", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${tok}` },
      body: JSON.stringify({ kind: "declined", code: n.code, to: [n.from.id] }),
    }).catch(() => null);
  };

  return (
    <div className={p.stack} aria-live="polite">
      {notes.map((n) => {
        const fl = parseFlair(n.from.hat);
        if (n.t === "declined")
          return (
            <div key={`d${n.code}`} className={`${p.card} ${p.small}`} role="status">
              <FramedAvatar name={n.from.name} frame={fl.frame} avatar={fl.avatar} size="sm" />
              <span className={p.text}>{t.declined(n.from.name)}</span>
              <button type="button" className={p.x} onClick={() => onDone(n)} aria-label={t.close}>
                ×
              </button>
            </div>
          );
        const say = n.t === "challenge" ? so.challengesYou : n.t === "taken" ? so.tookYours : n.many ? t.invitesYou : t.wantsRematch;
        return (
          <div key={`r${n.t}${n.code}`} className={p.card} role="alertdialog" aria-label={say(n.from.name)}>
            <FramedAvatar name={n.from.name} frame={fl.frame} avatar={fl.avatar} size="md" />
            <span className={p.text}>
              <b>{line(say, n.from.name, fl.frame)}</b>
              {n.game && names[n.game] && <small>{names[n.game]}</small>}
            </span>
            <span className={p.btns}>
              <button type="button" className={p.later} onClick={() => decline(n)}>
                {t.later}
              </button>
              <a className={p.join} href={`/t/${n.code}`} onClick={() => onDone(n)}>
                {n.t === "rematch" ? t.join : so.playNow}
              </a>
            </span>
          </div>
        );
      })}
    </div>
  );
}
