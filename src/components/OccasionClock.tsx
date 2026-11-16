"use client";

import { useEffect, useState } from "react";
import { clockAt, type ClockTarget } from "@/lib/occasionClock";

export type ClockClasses = { box: string; head: string; label: string; note?: string; units: string; unit: string; greet: string };

const HEART = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";
const CANDY = ["#ffd1de", "#fff1b8", "#d9f5e4", "#e6dcff"];

/**
 * The occasion pages' live clock: "Christmas 2026 · 38 days 04 h 12 min 09 s", ticking every second, the greeting on the
 * day, then next year's date (see occasionClock.ts). Each page brings its own classes; `hearts` draws each number on a
 * candy heart (Valentine's).
 */
export function OccasionClock({ targets, units, cls, note, hearts = false }: { targets: ClockTarget[]; units: [string, string, string, string]; cls: ClockClasses; note?: string; hearts?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const st = now ? clockAt(now, targets) : null;
  if (st?.kind === "greet") {
    return (
      <div className={cls.box}>
        <p className={cls.greet}>{st.text}</p>
      </div>
    );
  }
  const p = st?.parts ?? [0, 0, 0, 0];
  const cells = units.map((u, i) => [p[i], u] as const).filter((_, i) => i > 0 || !st || p[0] > 0);
  // before the clock starts (static HTML), the label shows the first target's name without a year
  const label = st?.label ?? targets[0].name.replace(" {y}", "").replace("{y}", "");
  return (
    <div className={cls.box}>
      <div className={cls.head}>
        <span className={cls.label}>{label}</span>
        {note && cls.note && <span className={cls.note}>{note}</span>}
      </div>
      <div className={cls.units} role="timer" aria-live="off" style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}>
        {cells.map(([n, u], i) => (
          <div key={u} className={cls.unit}>
            {hearts ? (
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={HEART} fill={CANDY[i % 4]} />
                  <ellipse cx="8" cy="9" rx="2.4" ry="1.2" fill="#fff" opacity=".6" transform="rotate(-30 8 9)" />
                </svg>
                <b>{st ? String(n).padStart(2, "0") : "··"}</b>
              </span>
            ) : (
              <b>{st ? String(n).padStart(2, "0") : "··"}</b>
            )}
            <small>{u}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
