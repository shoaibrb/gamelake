"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import x from "./christmas.module.css";

/** The visitor's own date (the page is static, so nothing date-based is baked in at build time). */
function useToday(): Date | null {
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => setD(new Date()), []);
  return d;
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
