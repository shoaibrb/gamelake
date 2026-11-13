"use client";

import { useSwipeDown } from "@/lib/useSwipeDown";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contributeStrings } from "@/lib/contributeStrings";
import { CONTRIBUTE_MAX } from "@/lib/contribute";
import { getAccount } from "@/lib/account";
import type { Game } from "@/lib/games";
import type { Locale } from "@/lib/i18n";
import { Sent, useSend } from "./ContributeForms";
import c from "./contribute.module.css";

/** The four problem kinds: the first two are bugs; wrong translation and wrong rule arrive as corrections. */
const KIND_FOR = ["bug", "bug", "correction", "correction"] as const;

/** The event the end card's "Report a problem" link sends; the host below opens the sheet. */
const REPORT_EVENT = "gl:report";

/**
 * Mounted once on a game page: opens the report sheet when the strip under the guide, or the link on the end
 * card inside the game, asks for it. The game, language, device and browser go with the report automatically.
 * Wrong-translation and wrong-rule reports arrive as corrections (with the game and the page) so staff can fix
 * the guide or the locale file.
 */
export function ReportProblemHost({ locale, game }: { locale: Locale; game: Game }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(REPORT_EVENT, on);
    return () => window.removeEventListener(REPORT_EVENT, on);
  }, []);
  return open ? <ReportSheet locale={locale} game={game} onClose={() => setOpen(false)} /> : null;
}

/** "Something not working in this game? Report a problem": the quiet line after the page's guide. */
export function ReportProblemStrip({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale].report;
  return (
    <div className={c.reportStrip}>
      <span>{t.strip}</span>
      <button type="button" className={c.reportLink} onClick={() => window.dispatchEvent(new Event(REPORT_EVENT))}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
        </svg>
        {t.button}
      </button>
    </div>
  );
}

function ReportSheet({ locale, game, onClose }: { locale: Locale; game: Game; onClose: () => void }) {
  const t = contributeStrings[locale].report;
  const { status, send, reset } = useSend(locale);
  const [kind, setKind] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const signed = typeof window !== "undefined" && !!getAccount()?.user.claimed;

  useSwipeDown(box, onClose);
  useEffect(() => {
    box.current?.querySelector<HTMLElement>("button, textarea")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("text") ?? "").trim();
    const label = t.kinds[kind];
    // the kind of problem leads the text, so staff see it at a glance in every tab
    void send(
      { kind: KIND_FOR[kind], game: game.id, text: `${label}: ${text}`.slice(0, CONTRIBUTE_MAX.text) },
      { game: game.name[locale], text: t.what },
    );
  };

  return (
    <div className={c.scrim} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} className={c.sheet} role="dialog" aria-modal="true" aria-labelledby="gl-report-title">
        <span className={c.grip} aria-hidden="true" />
        <div className={c.sheetHead}>
          <h2 id="gl-report-title">{t.title}</h2>
          <span className={c.gameTag}>{game.name[locale]}</span>
        </div>
        {status.kind === "done" ? (
          <>
            <Sent locale={locale} onAgain={reset} />
            <button type="button" className={`${c.btn} ${c.btnGhost}`} onClick={onClose}>
              {t.close}
            </button>
          </>
        ) : (
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className={c.chips} role="group" aria-label={t.title}>
              {t.kinds.map((k, i) => (
                <button key={k} type="button" className={c.chip} aria-pressed={kind === i} onClick={() => setKind(i)}>
                  {k}
                </button>
              ))}
            </div>
            <label className={c.field}>
              {t.what}
              <textarea name="text" required minLength={5} maxLength={CONTRIBUTE_MAX.text - 40} placeholder={t.whatHelp} />
            </label>
            <p className={c.hint}>{signed ? t.noteSigned : t.note}</p>
            <div className={c.hp} aria-hidden="true">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" className={`${c.btn} ${c.btnPrimary}`} disabled={status.kind === "sending"}>
              {status.kind === "sending" ? contributeStrings[locale].form.sending : t.send}
            </button>
            {status.kind === "error" && (
              <p className={c.error} role="alert">
                {status.message}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
