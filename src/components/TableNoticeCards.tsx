"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { onlineStrings } from "@/games/shared/onlineStrings";
import { togetherStrings } from "@/lib/togetherStrings";
import type { TableNote } from "@/games/shared/useTable";
import p from "./rematch.module.css";
import n from "./tableNotices.module.css";

type Note = TableNote & { at: number };

/** The cards for TableNotices: a host whose friend left gets the table's link to bring them back; the rest fade out. */
export function TableNoticeCards({ locale, notes, onDone }: { locale: Locale; notes: Note[]; onDone: (at: number) => void }) {
  const t = onlineStrings[locale];
  const [copied, setCopied] = useState<number | null>(null);
  // a note with nothing to do goes away by itself; the host's "bring them back" card stays until closed
  useEffect(() => {
    const ids = notes.filter((x) => !(x.kind === "left" && x.host && x.back)).map((x) => setTimeout(() => onDone(x.at), x.kind === "back" ? 5000 : 7000));
    return () => ids.forEach(clearTimeout);
  }, [notes, onDone]);

  const link = (code: string) => `${location.origin}/t/${code}`;
  const copy = async (x: Note) => {
    try {
      await navigator.clipboard.writeText(link(x.code));
      setCopied(x.at);
      setTimeout(() => setCopied((c) => (c === x.at ? null : c)), 2000);
    } catch {
      /* clipboard blocked: the code is in the link anyway */
    }
  };
  const share = async (x: Note) => {
    try {
      await navigator.share({ text: t.shareText, url: link(x.code) });
    } catch {
      /* closed the sheet */
    }
  };
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  return (
    <div className={n.stack} aria-live="polite">
      {notes.map((x) => {
        const invite = x.kind === "left" && x.host && x.back;
        return (
          <div key={x.at} className={`${p.card} ${invite ? "" : p.small}`} role="status">
            <span className={n.icon} aria-hidden="true">
              {x.kind === "left" ? "👋" : "🎉"}
            </span>
            <span className={p.text}>
              <b>{x.kind === "left" ? t.leftNote(x.name) : t.backNote(x.name)}</b>
              {invite && <small>{t.leftBack}</small>}
            </span>
            {invite && (
              <span className={p.btns}>
                {canShare && (
                  <button type="button" className={p.later} onClick={() => void share(x)}>
                    {t.share}
                  </button>
                )}
                <button type="button" className={p.join} onClick={() => void copy(x)}>
                  {copied === x.at ? t.copied : t.copy}
                </button>
              </span>
            )}
            <button type="button" className={p.x} onClick={() => onDone(x.at)} aria-label={togetherStrings[locale].close}>
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
