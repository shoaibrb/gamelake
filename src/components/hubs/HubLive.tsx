"use client";

import { useEffect, useState } from "react";
import { ensureSession, getAccount } from "@/lib/account";
import { listChallenges, takeChallenge, wantPost } from "@/lib/social";
import { isDailyDone } from "@/games/shared/dailies";
import { loadProfile } from "@/games/shared/profile";
import type { Locale } from "@/lib/i18n";
import h from "./hub.module.css";

export type LiveRow = { id: string; href: string; name: string; img: string | null; line: string };

/**
 * Multiplayer › people looking for a game. Open challenges are read only for someone who already has a session (a page
 * view never makes one); the button takes a waiting challenge when there is one, else posts one from the game's page.
 * No names or counts: strangers' challenges carry neither (functions/rt `challenges`).
 */
export function HubLooking({ rows, locale, words }: { rows: LiveRow[]; locale: Locale; words: { waiting: string; take: string; post: string } }) {
  const [waiting, setWaiting] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState("");
  useEffect(() => {
    if (!getAccount()) return;
    listChallenges()
      .then((r) => setWaiting(r.games ?? {}))
      .catch(() => null);
  }, []);
  const go = async (r: LiveRow) => {
    if (busy) return;
    setBusy(r.id);
    try {
      await ensureSession();
      const t = await takeChallenge({ game: r.id, locale });
      if (t.code) {
        location.href = `/t/${t.code}`;
        return;
      }
    } catch {
      /* no table server or nobody waiting: post one instead */
    }
    wantPost(r.id, 0);
    location.href = `${r.href}?play=invite`;
  };
  return (
    <div className={h.tds} style={{ ["--cols" as string]: 3 }}>
      {rows.map((r) => {
        const on = (waiting[r.id] ?? 0) > 0;
        return (
          <button key={r.id} type="button" className={`${h.td} ${h.tdBtn}`} data-game={r.id} onClick={() => go(r)} aria-busy={busy === r.id || undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            {r.img ? <img className={h.tdImg} src={r.img} alt="" width={96} height={96} loading="lazy" decoding="async" /> : <span className={h.tdImg} />}
            <span>
              <b>{r.name}</b>
              <i>{on ? words.waiting : r.line}</i>
            </span>
            <em>{on ? words.take : words.post}</em>
          </button>
        );
      })}
    </div>
  );
}

/** Solitaire › today's deals as ticks: done today in this browser (the player's own profile). */
export function HubStrip({ games }: { games: { id: string; name: string; href: string }[] }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => {
    const p = loadProfile();
    setDone(new Set(games.filter((g) => isDailyDone(p, g.id)).map((g) => g.id)));
  }, [games]);
  return (
    <div className={h.dps}>
      {games.map((g) => (
        <a key={g.id} href={`${g.href}#daily`} className={`${h.dp} ${done.has(g.id) ? h.dpOk : ""}`} data-game={g.id}>
          <i aria-hidden="true">{done.has(g.id) ? "✓" : ""}</i>
          {g.name}
        </a>
      ))}
    </div>
  );
}
