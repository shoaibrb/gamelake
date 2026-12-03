"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { onlineStrings } from "@/games/shared/onlineStrings";
import { togetherStrings } from "@/lib/togetherStrings";
import { toastWords } from "@/lib/toastWords";
import { gameName } from "@/lib/gameNames";
import { parseFlair } from "@/lib/rewards";
import type { TableNote } from "@/games/shared/useTable";
import { FramedAvatar } from "./Flair";
import { CoverBadge, Ico, SHOW } from "./RematchPopup";
import p from "./rematch.module.css";
import n from "./tableNotices.module.css";

type Note = TableNote & { at: number };

const AMB = "#ffc861";
const LIM = "#83ee80";

/** The pop-ups for TableNotices: a host whose friend left gets a card with the table's link; the rest are pills that leave by themselves. */
export function TableNoticeCards({ locale, notes, onDone }: { locale: Locale; notes: Note[]; onDone: (at: number) => void }) {
  const t = onlineStrings[locale];
  const w = toastWords[locale];
  const close = togetherStrings[locale].close;
  const [copied, setCopied] = useState<number | null>(null);
  const life = (x: Note) => (x.kind === "back" ? 5000 : x.kind === "cant" ? 9000 : 7000);
  const invite = (x: Note) => x.kind === "left" && x.host && x.back;
  // a note with nothing to do goes away by itself; the host's "bring them back" card stays until closed
  useEffect(() => {
    const ids = notes.filter((x) => !invite(x)).map((x) => setTimeout(() => onDone(x.at), life(x)));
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

  const shown = notes.slice(-SHOW);
  const hidden = notes.length - shown.length;
  return (
    <div className={n.stack} aria-live="polite">
      {shown.map((x) => {
        const fl = parseFlair(x.hat ?? "");
        const left = x.kind === "left";
        const k = left || x.kind === "cant" ? AMB : LIM;
        const game = x.game ? gameName(x.game, locale) : "";
        if (invite(x))
          return (
            <div key={x.at} className={p.card} style={{ "--k": k } as React.CSSProperties} role="status">
              <span className={p.glow} />
              <div className={p.body}>
                <span className={p.who}>
                  <FramedAvatar name={x.name} frame={fl.frame} avatar={fl.avatar} size="lg" />
                  <i className={p.ring} />
                  <CoverBadge game={x.game} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <span className={p.chip}>
                    <Ico n="door" s={12} />
                    {w.left}
                  </span>
                  <div className={p.title}>{t.leftNote(x.name)}</div>
                  <div className={p.meta}>
                    {x.cc && (
                      // eslint-disable-next-line @next/next/no-img-element -- static export
                      <img className={p.flag} src={`/flags/${x.cc.toLowerCase()}.svg`} alt="" />
                    )}
                    {x.lv ? <span>Lv {x.lv}</span> : null}
                    {x.lv && game ? <i /> : null}
                    {game && <span>{game}</span>}
                  </div>
                </div>
                <button type="button" className={p.x} onClick={() => onDone(x.at)} aria-label={close}>
                  <Ico n="x" s={15} />
                </button>
                <div className={p.line}>{t.leftBack}</div>
                <div className={p.btns}>
                  {canShare && (
                    <button type="button" className={p.ghost} onClick={() => void share(x)}>
                      <Ico n="share" s={13} />
                      {t.share}
                    </button>
                  )}
                  <button type="button" className={p.join} onClick={() => void copy(x)}>
                    <Ico n="link" s={13} />
                    {copied === x.at ? t.copied : t.copy}
                  </button>
                </div>
              </div>
            </div>
          );
        if (x.kind === "cant")
          return (
            <div key={x.at} className={p.pill} style={{ "--k": k } as React.CSSProperties} role="alert">
              <span className={p.pillText}>
                {x.problem === "self" ? t.selfJoin : x.problem === "started" ? t.tableStarted : x.problem === "full" ? t.tableFull : t.tableGone}
              </span>
              <button type="button" className={p.x} onClick={() => onDone(x.at)} aria-label={close}>
                <Ico n="x" s={14} />
              </button>
              <span className={p.bar} style={{ "--life": `${life(x)}ms` } as React.CSSProperties}>
                <i />
              </span>
            </div>
          );
        return (
          <div key={x.at} className={p.pill} style={{ "--k": k } as React.CSSProperties} role="status">
            <span className={p.pillWho}>
              <FramedAvatar name={x.name} frame={fl.frame} avatar={fl.avatar} size="sm" />
              <span className={p.ico}>
                <Ico n={left ? "door" : "back"} s={11} />
              </span>
            </span>
            <span className={p.pillText}>
              {left ? t.leftNote(x.name) : t.backNote(x.name)}
              {game && <small>{game}</small>}
            </span>
            <button type="button" className={p.x} onClick={() => onDone(x.at)} aria-label={close}>
              <Ico n="x" s={14} />
            </button>
            <span className={p.bar} style={{ "--life": `${life(x)}ms` } as React.CSSProperties}>
              <i />
            </span>
          </div>
        );
      })}
      {hidden > 0 && <span className={p.more}>{w.more(hidden)}</span>}
    </div>
  );
}
