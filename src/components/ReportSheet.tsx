"use client";

import { useSwipeDown } from "@/lib/useSwipeDown";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { reportStrings } from "@/lib/reportStrings";
import { REPORT_MAX, sendReport } from "@/lib/report";
import type { Locale } from "@/lib/i18n";
import c from "./report.module.css";

/** The five problem kinds: the first two are bugs, wrong translation and wrong rule are corrections, the last is anything else. */
const KIND_FOR = ["bug", "bug", "correction", "correction", "other"] as const;

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

/**
 * The "Report a problem" sheet of a game page: what players send lands in Admin › Player reports. Its own file,
 * loaded when someone opens it (ReportProblem.tsx).
 */
export default function ReportSheet({ locale, game, onClose }: { locale: Locale; game: { id: string; name: string }; onClose: () => void }) {
  const t = reportStrings[locale];
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const shownAt = useRef(0);
  const [kind, setKind] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useSwipeDown(box, onClose);
  // latest onClose without re-running the effect (a parent re-render would steal focus again)
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    shownAt.current = performance.now();
    box.current?.querySelector<HTMLElement>("button, textarea")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const text = String(fd.get("text") ?? "").trim();
    // the kind of problem leads the text, so staff see it at a glance
    const body = { kind: KIND_FOR[kind], game: game.id, text: `${t.kinds[kind]}: ${text}`.slice(0, REPORT_MAX), locale, page: location.pathname };
    setStatus({ kind: "sending" });
    void sendReport({ ...body, website: String(fd.get("website") ?? ""), elapsed: Math.round(performance.now() - shownAt.current) }).then((r) => {
      if (r.ok) setStatus({ kind: "done" });
      else if (r.reason === "slow") setStatus({ kind: "error", message: t.errorSlow });
      else if (r.reason === "field") setStatus({ kind: "error", message: `${t.errorField} ${r.field === "game" ? game.name : t.what}` });
      else setStatus({ kind: "error", message: t.errorGeneric });
    });
  };
  const again = () => {
    shownAt.current = performance.now();
    setStatus({ kind: "idle" });
  };

  return (
    <div className={c.scrim} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} className={c.sheet} role="dialog" aria-modal="true" aria-labelledby="gl-report-title">
        <span className={c.grip} aria-hidden="true" />
        <div className={c.sheetHead}>
          <h2 id="gl-report-title">{t.title}</h2>
          <span className={c.gameTag}>{game.name}</span>
        </div>
        {status.kind === "done" ? (
          <>
            <div className={c.sent} role="status">
              <h3>{t.sent}</h3>
              <p className={c.muted}>{t.sentBody}</p>
              <button type="button" className={`${c.btn} ${c.btnGhost}`} onClick={again}>
                {t.again}
              </button>
            </div>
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
              <textarea name="text" required minLength={5} maxLength={REPORT_MAX - 40} placeholder={t.whatHelp} />
            </label>
            <p className={c.hint}>{t.note}</p>
            <div className={c.hp} aria-hidden="true">
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" className={`${c.btn} ${c.btnPrimary}`} disabled={status.kind === "sending"}>
              {status.kind === "sending" ? t.sending : t.send}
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
