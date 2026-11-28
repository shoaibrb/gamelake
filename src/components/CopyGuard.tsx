"use client";

import { useEffect, useState, type ReactNode } from "react";
import { isCopiedHost } from "@/lib/copySeen";
import { embedBlockedStrings } from "@/lib/developerStrings";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import type { Game } from "@/lib/games";
import s from "./copyGuard.module.css";

/**
 * Domain lock (28 Nov 2026): the games only run on GameLake and inside embeds served from gamelake.com. On a copy of the files
 * on someone else's server (`isCopiedHost`) the game is swapped for a "Play on GameLake" card, so the copy is useless.
 * Translation proxies and local runs play as normal. The server render and the first client render always show the game (there
 * is no host on the server), so hydration matches; the swap happens in the first effect, so on a copy the game unmounts at once
 * (a game that imports its scene on mount may still start that download; it never runs). This stops copies, not a determined
 * person who edits the check out of the minified files: nothing in a browser can.
 */
export function CopyGuard({ locale, game, children }: { locale: Locale; game: Game; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (isCopiedHost()) setCopied(true);
  }, []);
  if (!copied) return <>{children}</>;
  const t = embedBlockedStrings[locale] ?? embedBlockedStrings.en;
  const q = new URLSearchParams({ utm_source: "copy", utm_medium: "lock", utm_campaign: game.id });
  const href = `${siteUrl}${localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`)}?${q}`;
  return (
    <div className={s.wrap} role="status">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" width={48} height={48} alt="" draggable={false} />
      <p className={s.game}>{game.name[locale]}</p>
      <h2 className={s.title}>{t.title}</h2>
      <p className={s.body}>{t.body}</p>
      <a className={s.cta} href={href} rel="noopener">
        {t.cta} ↗
      </a>
    </div>
  );
}
