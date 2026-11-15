"use client";

import { useEffect, useState } from "react";
import x from "./newyear.module.css";

/**
 * The countdown to the visitor's own New Year's midnight: days, hours, minutes, seconds (days drop off on the
 * last day). From midnight to 7 January it wishes a happy New Year. The page is static, so the visitor's own
 * clock and time zone decide everything here.
 */
export function NyCountdown({ label, yourTime, units, happy }: { label: string; yourTime: string; units: [string, string, string, string]; happy: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const jan = now ? now.getMonth() === 0 && now.getDate() <= 7 : false;
  if (now && jan) {
    return (
      <div className={x.count}>
        <p className={x.happy}>{happy}</p>
      </div>
    );
  }
  let parts: [number, string][] = [];
  if (now) {
    const ny = new Date(now.getFullYear() + 1, 0, 1);
    const left = Math.max(0, Math.floor((ny.getTime() - now.getTime()) / 1000));
    const d = Math.floor(left / 86400);
    const h = Math.floor((left % 86400) / 3600);
    const m = Math.floor((left % 3600) / 60);
    const s = left % 60;
    parts = d > 0 ? [[d, units[0]], [h, units[1]], [m, units[2]], [s, units[3]]] : [[h, units[1]], [m, units[2]], [s, units[3]]];
  } else {
    parts = [[0, units[0]], [0, units[1]], [0, units[2]], [0, units[3]]];
  }
  return (
    <div className={x.count}>
      <div className={x.countHead}>
        <span>{label}</span>
        <span className={x.countNote}>{yourTime}</span>
      </div>
      <div className={x.units} style={{ gridTemplateColumns: `repeat(${parts.length}, minmax(0, 1fr))` }} role="timer" aria-live="off">
        {parts.map(([n, u]) => (
          <div key={u} className={x.unit}>
            <b>{now ? String(n).padStart(2, "0") : "··"}</b>
            <small>{u}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
