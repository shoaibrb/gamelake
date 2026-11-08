"use client";

import { useEffect, useMemo, useState } from "react";
import { contributeStrings } from "@/lib/contributeStrings";
import { sendContribution } from "@/lib/contribute";
import { localeNames, prefixedLocales, type Locale } from "@/lib/i18n";
import c from "./contribute.module.css";

type Line = { id: string; en: string; text: string };

/** How many lines one review round shows. */
const ROUND = 10;

/** A line is fine to review when the translation differs from English (a few brand words are identical on purpose). */
function pick(lines: Line[], seed: number): Line[] {
  const pool = lines.filter((l) => l.en.length >= 12 && l.text.length >= 8);
  // a small deterministic shuffle so a round is stable while the page is open
  const out = [...pool];
  let s = seed;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, ROUND);
}

/**
 * "Does it sound right in your language?" Reads the lines for one language from
 * /contribute-lines/<lang>.json (built from the dictionary and the how-to-play cards), shows ten at a time
 * with the original beside the current translation, and sends a vote or a fix to /api/contributions.
 */
export function TranslationReview({ locale }: { locale: Locale }) {
  const t = contributeStrings[locale];
  const [lang, setLang] = useState<Locale>(locale === "en" ? "es" : locale);
  const [lines, setLines] = useState<Line[] | null>(null);
  const [round, setRound] = useState(0);
  const [i, setI] = useState(0);
  const [fix, setFix] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [seed] = useState(() => Math.floor(Math.random() * 1e9));

  useEffect(() => {
    let alive = true;
    setLines(null);
    setI(0);
    fetch(`/contribute-lines/${lang}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("lines"))))
      .then((d: { lines: Line[] }) => alive && setLines(d.lines))
      .catch(() => alive && setLines([]));
    return () => {
      alive = false;
    };
  }, [lang]);

  const set = useMemo(() => (lines ? pick(lines, seed + round) : []), [lines, seed, round]);
  const line = set[i];
  const finished = lines !== null && set.length > 0 && i >= set.length;

  const next = () => {
    setFix("");
    setErr("");
    setI((n) => n + 1);
  };

  const send = async (vote: "ok" | "fix") => {
    if (!line) return;
    if (vote === "fix" && fix.trim().length < 2) {
      setErr(t.tr.yoursHelp);
      return;
    }
    setBusy(true);
    setErr("");
    const r = await sendContribution({
      kind: "translation",
      locale,
      target: lang,
      ref: line.id,
      vote,
      text: vote === "fix" ? fix.trim() : "",
      original: line.en,
      current: line.text,
      page: location.pathname,
    });
    setBusy(false);
    if (r.ok) return next();
    setErr(r.reason === "slow" ? t.form.errorSlow : t.form.errorGeneric);
  };

  return (
    <section id="translations" className={c.panel} aria-labelledby="tr-title">
      <div className={c.panelText}>
        <span className={c.eyebrowTeal}>{t.tr.eyebrow}</span>
        <h2 id="tr-title">{t.tr.title}</h2>
        <p className={c.muted}>{t.tr.body}</p>
        <div className={c.chips} role="group" aria-label={t.tr.langLabel}>
          {prefixedLocales.map((l) => (
            <button key={l} type="button" className={c.chip} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {localeNames[l]}
            </button>
          ))}
        </div>
        <ol className={c.steps}>
          {t.tr.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>

      <div className={c.review} aria-live="polite">
        {lines === null && <p className={c.muted}>{t.tr.loading}</p>}
        {lines !== null && set.length === 0 && <p className={c.muted}>{t.tr.empty}</p>}
        {finished && (
          <>
            <p className={c.line}>{t.tr.done}</p>
            <div className={c.reviewActions}>
              <button
                type="button"
                className={`${c.btn} ${c.btnPrimary}`}
                onClick={() => {
                  setRound((n) => n + 1);
                  setI(0);
                }}
              >
                {t.form.again}
              </button>
            </div>
          </>
        )}
        {line && (
          <>
            <div className={c.reviewHead}>
              <span>{localeNames[lang]}</span>
              <span>{t.tr.line.replace("{n}", String(i + 1)).replace("{total}", String(set.length))}</span>
            </div>
            <div>
              <span className={c.label}>{t.tr.original}</span>
              <p className={c.line} lang="en">
                {line.en}
              </p>
            </div>
            <div className={c.current}>
              <span className={c.label}>{t.tr.current}</span>
              <p className={c.line} lang={lang}>
                {line.text}
              </p>
            </div>
            <label className={c.field}>
              {t.tr.yours}
              <textarea value={fix} onChange={(e) => setFix(e.target.value)} maxLength={600} rows={3} placeholder={t.tr.yoursHelp} lang={lang} />
            </label>
            {err && (
              <p className={c.error} role="alert">
                {err}
              </p>
            )}
            <div className={c.reviewActions}>
              <button type="button" className={`${c.btn} ${c.btnPrimary}`} disabled={busy} onClick={() => void send("ok")}>
                {t.tr.ok}
              </button>
              <button type="button" className={`${c.btn} ${c.btnGhost}`} disabled={busy || fix.trim().length < 2} onClick={() => void send("fix")}>
                {t.tr.fix}
              </button>
              <button type="button" className={`${c.btn} ${c.btnGhost}`} disabled={busy} onClick={next}>
                {t.tr.skip}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
