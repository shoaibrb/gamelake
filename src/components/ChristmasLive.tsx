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

/**
 * "Sleeps till Christmas" sign with the days left on two cards; on Christmas Day the greeting. From 26 Dec it counts down
 * to New Year instead, and from 1 Jan (to the season's end) it wishes a happy New Year.
 */
export function Countdown({
  to,
  label,
  merry,
  labelNy,
  hny,
}: {
  to: [number, number];
  label: string;
  merry: string;
  labelNy: string;
  hny: string;
}) {
  const now = useToday();
  let days: number | null = null;
  let sign = label;
  let greet = merry;
  if (now) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const jan = now.getMonth() === 0;
    const afterXmas = (now.getMonth() === 11 && now.getDate() >= 26) || jan;
    // the next target date: 25 Dec, or 1 Jan (Turkey always; everyone else after Christmas)
    const ny = to[0] === 0 || afterXmas;
    if (ny) {
      sign = labelNy;
      greet = hny;
    }
    const target = ny ? new Date(now.getFullYear() + (jan ? 0 : 1), 0, 1) : new Date(now.getFullYear(), to[0], to[1]);
    days = jan ? 0 : Math.round((target.getTime() - today.getTime()) / 86400000);
  }
  if (days !== null && days <= 0) {
    return (
      <div className={x.count}>
        <span className={x.sign}>{greet}</span>
      </div>
    );
  }
  const digits = days === null ? ["❄", "❄"] : String(days).padStart(2, "0").split("");
  return (
    <div className={x.count}>
      <span className={x.sign}>{sign}</span>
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
