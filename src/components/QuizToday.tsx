"use client";

import { useEffect, useState } from "react";
import { IntentLink as Link } from "@/components/IntentLink";
import { msToReset, todayKey } from "@/games/shared/dailies";
import q from "./quiz.module.css";

export type TodayItem = { id: string; href: string; img: string | null; name: string; sub: string };

/** Each quiz's own record of today's daily (written by the game as soon as today's round is played). */
const KEY: Record<string, string> = {
  gkquiz: "gl-gkquiz-daily-",
  flags: "gl-flags-daily-",
  mapquiz: "gl-mapquiz-daily-",
  footballgrid: "gl-fgrid-daily-",
  xmasquiz: "gl-xq-daily-",
  guessfootballer: "gl-gtf-daily-",
  footballbingo: "gl-fbingo-daily-",
  footballquiz: "gl-fquiz-daily-",
};

function playedToday(): Set<string> {
  const day = todayKey();
  const out = new Set<string>();
  for (const [id, k] of Object.entries(KEY)) {
    try {
      if (localStorage.getItem(k + day) !== null) out.add(id);
    } catch {
      /* storage off: nothing marked */
    }
  }
  return out;
}

const pad = (n: number) => String(n).padStart(2, "0");
function clock(ms: number) {
  const m = Math.max(0, Math.floor(ms / 60000));
  return `${Math.floor(m / 60)}h ${pad(m % 60)}m`;
}

/**
 * The quiz hub's "Today's quizzes": every quiz's daily round with a link straight into it (#daily), marked once it was played today
 * on this browser, and the time until the next ones. The server renders the cards unmarked; the browser marks them.
 */
export function QuizToday({ items, play, played, resetIn }: { items: TodayItem[]; play: string; played: string; resetIn: string }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const refresh = () => setDone(playedToday());
    refresh();
    setLeft(msToReset());
    const id = setInterval(() => setLeft(msToReset()), 30000);
    window.addEventListener("pageshow", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(id);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  return (
    <div className={q.today}>
      {items.map((t) => {
        const d = done.has(t.id);
        return (
          <Link key={t.id} href={`${t.href}#daily`} className={q.dcard} data-game={t.id}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            {t.img && <img src={t.img} alt="" width={720} height={720} loading="lazy" decoding="async" data-thumb="" />}
            <span>
              <b>{t.name}</b>
              <span>{t.sub}</span>
              <em data-done={d ? "" : undefined}>{d ? `✓ ${played}` : play}</em>
            </span>
          </Link>
        );
      })}
      <div className={q.next} aria-live="off">
        <b>{resetIn}</b>
        <span>{left === null ? "…" : clock(left)}</span>
      </div>
    </div>
  );
}
