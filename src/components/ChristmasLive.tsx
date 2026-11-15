"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import x from "./christmas.module.css";

/** The visitor's own date (the page is static, so nothing date-based is baked in at build time). */
function useToday(): Date | null {
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => setD(new Date()), []);
  return d;
}

/** "Sleeps till Christmas" sign with the days left on two cards; on the day and after, the greeting. */
export function Countdown({ to, label, merry }: { to: [number, number]; label: string; merry: string }) {
  const now = useToday();
  let days: number | null = null;
  if (now) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    // the next target date (25 Dec, or 1 Jan); from 26 Dec to 7 Jan the greeting stays
    let year = now.getFullYear();
    if (to[0] === 0 && now.getMonth() > 0) year += 1;
    const target = new Date(year, to[0], to[1]);
    days = Math.round((target.getTime() - today.getTime()) / 86400000);
    if (to[0] === 11 && now.getMonth() === 0) days = 0;
  }
  if (days !== null && days <= 0) {
    return (
      <div className={x.count}>
        <span className={x.sign}>{merry}</span>
      </div>
    );
  }
  const digits = days === null ? ["❄", "❄"] : String(days).padStart(2, "0").split("");
  return (
    <div className={x.count}>
      <span className={x.sign}>{label}</span>
      <span className={x.digits} aria-label={days === null ? undefined : String(days)}>
        {digits.map((c, i) => (
          <span key={i} aria-hidden="true">
            {c}
          </span>
        ))}
      </span>
    </div>
  );
}

/** 24 doors: days gone are ticked, today's glows and opens the quiz's Daily, the rest wait. */
export function Advent({ href, open, soon }: { href: string; open: string; soon: string }) {
  const now = useToday();
  const day = now && now.getMonth() === 11 ? now.getDate() : now && now.getMonth() === 0 ? 25 : 0;
  return (
    <>
      {now && day === 0 && (
        <p className={x.adventSoon}>
          <Link href={href}>{soon}</Link>
        </p>
      )}
      <ol className={x.doors}>
        {Array.from({ length: 24 }, (_, i) => i + 1).map((n) =>
          n === day ? (
            <li key={n}>
              <Link href={href} className={`${x.door} ${x.today}`}>
                {n}
                <small>{open}</small>
              </Link>
            </li>
          ) : (
            <li key={n}>
              <span className={`${x.door} ${n < day ? x.past : ""}`}>{n}</span>
            </li>
          ),
        )}
      </ol>
    </>
  );
}
