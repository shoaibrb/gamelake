"use client";

import { useEffect, useState } from "react";
import v from "./valentine.module.css";

const HEART = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";

/**
 * "14 days of love": 14 chocolates ending on the day itself ([month, day]). During those days the ones gone by are open,
 * today's glows and is picked, the rest wait; the rest of the year every chocolate is open. The visitor's own date decides.
 */
export function Chocolates({
  day,
  labels,
  items,
  kinds,
  today,
  pick,
  textOn,
  textOff,
}: {
  day: [number, number];
  labels: string[];
  items: [number, string][];
  kinds: [string, string, string];
  today: string;
  pick: string;
  textOn: string;
  textOff: string;
}) {
  // -1 = not known yet (static HTML), 0 = off season (all open), 1…14 = today's chocolate
  const [idx, setIdx] = useState(-1);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(now.getFullYear(), day[0] - 1, day[1]);
    const n = 14 - Math.round((end.getTime() - d0.getTime()) / 86400000);
    const on = n >= 1 && n <= 14;
    setIdx(on ? n : 0);
    if (on) setSel(n - 1);
  }, [day]);
  const off = idx === 0;
  const shown = sel === null ? null : items[sel];
  return (
    <>
      <p className={v.boxText}>{idx > 0 ? textOn : textOff}</p>
      <div className={v.choc}>
        {items.map((_, i) => {
          const n = i + 1;
          const open = off || (idx > 0 && n < idx);
          const isToday = idx === n;
          const locked = idx > 0 && n > idx;
          return (
            <button
              key={i}
              type="button"
              className={`${v.c} ${open ? v.open : ""} ${isToday ? v.today : ""} ${n === 14 ? v.h : ""} ${sel === i ? v.sel : ""}`}
              disabled={idx < 0 || locked}
              data-open={open ? "" : undefined}
              data-today={isToday ? "" : undefined}
              aria-pressed={sel === i}
              aria-label={labels[i]}
              onClick={() => setSel(i)}
            >
              <span className={v.p}>
                {n === 14 ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={HEART} fill="#c8174a" />
                    <text x="12" y="15" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">
                      14
                    </text>
                  </svg>
                ) : open ? (
                  "♥"
                ) : (
                  n
                )}
              </span>
              <i>{labels[i]}</i>
            </button>
          );
        })}
      </div>
      <div className={v.note} aria-live="polite">
        {shown ? (
          <>
            <span className={v.kind}>
              {sel === (idx > 0 ? idx - 1 : -2) ? `${today} · ` : ""}
              {kinds[shown[0]]}
            </span>
            <p>{shown[1]}</p>
          </>
        ) : (
          <p className={v.hint}>{pick}</p>
        )}
      </div>
    </>
  );
}
