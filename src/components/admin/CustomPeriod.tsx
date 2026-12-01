"use client";

/**
 * The admin's "Custom" period (1 Dec 2026, approved admin prototype): pick the first day, the period runs to today. The API takes
 * any period of 1 to 365 days (`rangeOf` in functions/api), counted the same way as the presets: days in UTC, today included.
 */
import { useEffect, useRef, useState } from "react";
import s from "../admin.module.css";

/** First-party visits start on 17 Nov 2026 (server/insights.ts); an earlier day would only add empty days. */
export const DATA_FROM = "2026-11-17";
const DAY = 86_400_000;
const todayKey = () => new Date().toISOString().slice(0, 10);
/** The first day of a period of `n` days ending today. */
export const firstDay = (n: number) => new Date(Date.parse(`${todayKey()}T00:00:00Z`) - (n - 1) * DAY).toISOString().slice(0, 10);
const short = (key: string) => new Date(`${key}T12:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "short", timeZone: "UTC" });

/** "Today", "7 days", or for a custom period "Since 21 Nov". */
export function periodName(n: number, presets: readonly number[] = [1, 7, 30, 90]) {
  if (presets.includes(n)) return n === 1 ? "Today" : `${n} days`;
  return `Since ${short(firstDay(n))}`;
}

export function CustomPeriod({ range, setRange, onClose }: { range: number; setRange: (n: number) => void; onClose: () => void }) {
  const today = todayKey();
  const [from, setFrom] = useState(firstDay(range) < DATA_FROM ? DATA_FROM : firstDay(range));
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && onClose();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("pointerdown", away);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);
  const days = Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY) + 1;
  const ok = /^\d{4}-\d{2}-\d{2}$/.test(from) && days >= 1 && days <= 365;
  return (
    <div ref={box} className={s.customPop} role="dialog" aria-label="Custom period">
      <label>
        <span>From</span>
        <input type="date" value={from} min={DATA_FROM} max={today} onChange={(e) => setFrom(e.target.value)} />
      </label>
      <div className={s.customNote}>
        to today{ok ? ` · ${days} ${days === 1 ? "day" : "days"}` : ""}. Numbers start on {short(DATA_FROM)}; changes compare with the same number of days before.
      </div>
      <div className={s.customActs}>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className={s.customGo} disabled={!ok} onClick={() => (setRange(days), onClose())}>
          Show
        </button>
      </div>
    </div>
  );
}
