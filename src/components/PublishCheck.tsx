"use client";

import { useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { devPageStrings, fillDev } from "@/lib/developerPageStrings";
import { developersStrings } from "@/lib/developerStrings";
import { SubmitGameForm } from "./SubmitGameForm";
import d from "./developers.module.css";

/**
 * "Quick check before you send": six things every accepted game is. The form below stays shut until all six
 * are ticked, so people find out what we need before they spend time on it (most submissions weren't a fit).
 * `aside` (what you get, the licence) sits beside the check on wide screens.
 */
export function PublishCheck({ locale, aside }: { locale: Locale; aside: ReactNode }) {
  const t = devPageStrings[locale].publish;
  const [on, setOn] = useState<boolean[]>(() => t.checks.map(() => false));
  const done = on.filter(Boolean).length;
  const all = done === on.length;
  return (
    <>
      <div className={d.pubRow}>
        <div className={`${d.panelCard} ${d.checkCard}`}>
          <h3>{t.checkH3}</h3>
          <p className={d.cardSub}>{t.checkSub}</p>
          <ul className={d.checkList}>
            {t.checks.map((c, i) => (
              <li key={c.t}>
                <button
                  type="button"
                  className={d.checkRow}
                  aria-pressed={on[i]}
                  onClick={() => setOn((v) => v.map((x, j) => (j === i ? !x : x)))}
                >
                  <span className={d.box} aria-hidden="true">
                    {on[i] && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    )}
                  </span>
                  <span className={d.checkText}>
                    <b>{c.t}</b>
                    <span>{c.d}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className={d.meter}>
            <div className={d.meterBar}>
              <span style={{ width: `${Math.round((done / on.length) * 100)}%` }} />
            </div>
            <b>{fillDev(t.of, { n: done })}</b>
          </div>
        </div>
        <div className={d.asideCol}>{aside}</div>
      </div>

      <section id="submit" className={`${d.panelCard} ${d.formCard}`} aria-labelledby="dev-form">
        <div className={d.formHead}>
          <h3 id="dev-form">{t.formH3}</h3>
          <span>{developersStrings[locale].form.intro}</span>
        </div>
        {!all && (
          <p className={d.lockNote}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
            {fillDev(t.locked, { n: on.length - done })}
          </p>
        )}
        <SubmitGameForm locale={locale} locked={!all} takes={t.takes} />
      </section>
    </>
  );
}
