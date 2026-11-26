"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { socialStrings } from "@/lib/socialStrings";
import { confirmAge, type Age } from "@/lib/social";
import { Sheet } from "./Sheet";
import x from "./social.module.css";

const CHEVRON = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6l4 4 4-4" />
  </svg>
);

/** A select with its arrow drawn inside the box. */
export function Select({ value, onChange, label, children }: { value: string; onChange: (v: string) => void; label: string; children: React.ReactNode }) {
  return (
    <span className={x.selWrap}>
      <select className={x.sel} value={value} aria-label={label} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
      {CHEVRON}
    </span>
  );
}

/**
 * "Before you chat": the year someone was born, asked once before chat or friends. Only the 13+ answer is kept
 * (on this browser and the account); under 13 shows what's still theirs. `onDone` gets the answer.
 */
export function AgeCheck({ locale, open, onClose, onDone }: { locale: Locale; open: boolean; onClose: () => void; onDone: (a: Age) => void }) {
  const t = socialStrings[locale];
  const [year, setYear] = useState("");
  const [busy, setBusy] = useState(false);
  const [young, setYoung] = useState(false);
  const years = useMemo(() => {
    const y = new Date().getFullYear();
    return Array.from({ length: 100 }, (_, i) => y - 3 - i);
  }, []);

  const confirm = async () => {
    if (!year) return;
    setBusy(true);
    const a = await confirmAge(Number(year));
    setBusy(false);
    if (a === 2) setYoung(true);
    else {
      onDone(a);
      onClose();
    }
  };

  if (young)
    return (
      <Sheet open={open} onClose={() => (onDone(2), onClose())} title={t.youngTitle} closeLabel={t.notNow} hideTitle>
        <div className={x.shield} aria-hidden="true">
          🛡️
        </div>
        <h2 className={x.ageTitle}>{t.youngTitle}</h2>
        <p className={x.body}>{t.youngBody}</p>
        <p className={x.keep}>{t.youngFix}</p>
        <div className={x.acts}>
          <button type="button" className={x.go} onClick={() => (onDone(2), onClose())}>
            {t.backToGame}
          </button>
        </div>
      </Sheet>
    );

  return (
    <Sheet open={open} onClose={onClose} title={t.ageTitle} closeLabel={t.notNow} hideTitle>
      <p className={x.kicker}>{t.ageKicker}</p>
      <h2 className={x.ageTitle}>{t.ageTitle}</h2>
      <p className={x.body}>{t.ageBody}</p>
      <label className={x.label} htmlFor="gl-age-year">
        {t.ageLabel}
      </label>
      <span className={x.selWrap}>
        <select id="gl-age-year" className={x.sel} value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="" disabled>
            {t.ageChoose}
          </option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        {CHEVRON}
      </span>
      <p className={x.keep}>{t.ageKeep}</p>
      <div className={x.acts}>
        <button type="button" className={x.quiet} onClick={onClose}>
          {t.notNow}
        </button>
        <button type="button" className={x.go} disabled={!year || busy} onClick={() => void confirm()}>
          {t.confirm}
        </button>
      </div>
    </Sheet>
  );
}
