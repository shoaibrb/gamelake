"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import { games, type Game } from "@/lib/games";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { formatBytes, removeGame, savedBytes, useOfflineState, type OfflineState } from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import { gameHref } from "@/lib/gameRoute";
import { CheckIcon, Cover, TrashIcon } from "./Offline";
import o from "./offline.module.css";

/* The lists of saved games (Me › Downloads, the /offline/ page). Apart from Offline.tsx because they need every game's
   name and page (games.ts), which a game page's Download button doesn't. */

const byId = (id: string) => games.find((g) => g.id === id);

/* ------------------------------------------------------------------ */
/* Me › Settings: games saved for offline play                          */
/* ------------------------------------------------------------------ */

/** The games saved on this device, each with Remove. Nothing when none are saved: Me lost its Downloads shelf and its
 *  "Download all" button in the Me makeover (Shoaib, 23 Nov 2026); saving is the Download pill on each game's page. */
export function SavedGames({ locale }: { locale: Locale }) {
  const t = offlineStrings[locale];
  const state = useOfflineState();
  const saved = Object.entries(state.games)
    .map(([id, s]) => ({ game: byId(id), s }))
    .filter((x): x is { game: Game; s: OfflineState["games"][string] } => !!x.game)
    .sort((a, b) => b.s.at - a.s.at);
  if (!saved.length) return null;
  return (
    <section className={o.section} aria-labelledby="gl-downloads">
      <h3 id="gl-downloads" className={o.sectionTitle}>
        {t.downloads}
      </h3>
      <p className={o.muted}>{t.onPhone(formatBytes(savedBytes(state), locale))}</p>
      <ul className={o.rows}>
        {saved.map(({ game }) => (
          <li key={game.id} className={o.row}>
            <Link href={gameHref(locale, game)} className={o.rowLink}>
              <Cover game={game} className={o.rowCover} />
              <span>
                <span className={o.rowName}>{game.name[locale]}</span>
                <br />
                <span className={o.muted}>{t.readyRow}</span>
              </span>
            </Link>
            <button type="button" className={o.iconBtn} onClick={() => void removeGame(game.id)} aria-label={t.removeGame(game.name[locale])} title={t.remove}>
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* /offline/: shown for a page that wasn't saved, with no internet      */
/* ------------------------------------------------------------------ */

export function OfflineView() {
  const [locale, setLocale] = useState<Locale>("en");
  useEffect(() => {
    const first = location.pathname.split("/")[1] as Locale;
    if ((locales as readonly string[]).includes(first)) setLocale(first);
  }, []);
  const t = offlineStrings[locale];
  const state = useOfflineState();
  const ready = Object.keys(state.games)
    .map(byId)
    .filter((g): g is Game => !!g);
  return (
    <div className={o.offlinePage} lang={locale}>
      <h1>{t.offlineTitle}</h1>
      {ready.length > 0 ? (
        <>
          <p className={o.offlineLead}>{t.offlineBody}</p>
          <div className={o.offlineGrid}>
            {ready.map((g) => (
              <a key={g.id} href={gameHref(locale, g)} className={o.readyItem}>
                <Cover game={g} className={o.readyCover} />
                <span className={o.check} aria-hidden="true">
                  <CheckIcon size={12} width={3.5} />
                </span>
                {g.name[locale]}
              </a>
            ))}
          </div>
        </>
      ) : (
        <p className={o.offlineLead}>{t.noneYet}</p>
      )}
      <p className={o.offlineNote}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </svg>
        <span>{t.offlineNote}</span>
      </p>
      <div className={o.offlineActs}>
        <button type="button" className={o.primary} onClick={() => location.reload()}>
          {t.tryAgain}
        </button>
        <a href={localePath(locale)} className={o.secondary}>
          {t.backHome}
        </a>
      </div>
    </div>
  );
}

