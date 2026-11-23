"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useRef, useState } from "react";
import { games, type Game } from "@/lib/games";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { Mascot } from "@/games/shared/Mascot";
import { downloadAll, formatBytes, offlineSupported, removeGame, savedBytes, useOfflineState, type OfflineState } from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import { gameHref } from "@/lib/gameRoute";
import { CheckIcon, Cover, DownloadIcon, TrashIcon } from "./Offline";
import o from "./offline.module.css";

/* The lists of saved games (Me › Downloads, the /offline/ page). Apart from Offline.tsx because they need every game's
   name and page (games.ts), which a game page's Download button doesn't. */

const byId = (id: string) => games.find((g) => g.id === id);

/* ------------------------------------------------------------------ */
/* My games › Downloads                                                */
/* ------------------------------------------------------------------ */

export function OfflineDownloads({ locale }: { locale: Locale }) {
  const t = offlineStrings[locale];
  const state = useOfflineState();
  const [supported, setSupported] = useState<boolean | null>(null);
  const [all, setAll] = useState<{ game: number; games: number } | null>(null);
  const [failed, setFailed] = useState(false);
  const abort = useRef<AbortController | null>(null);
  useEffect(() => setSupported(offlineSupported()), []);
  useEffect(() => () => abort.current?.abort(), []);
  if (supported === null) return null;

  const saved = Object.entries(state.games)
    .map(([id, s]) => ({ game: byId(id), s }))
    .filter((x): x is { game: Game; s: OfflineState["games"][string] } => !!x.game)
    .sort((a, b) => b.s.at - a.s.at);

  const startAll = async () => {
    setFailed(false);
    abort.current = new AbortController();
    setAll({ game: saved.length, games: games.length });
    try {
      await downloadAll(locale, (p) => setAll({ game: p.game, games: p.games }), abort.current.signal);
    } catch {
      setFailed(true);
    }
    setAll(null);
  };

  return (
    <section className={o.section} aria-labelledby="gl-downloads">
      <h2 id="gl-downloads" className={o.sectionTitle}>
        {t.downloads}
      </h2>
      <div className={o.summary}>
        <div className={o.summaryHead}>
          <Mascot mood="happy" size={56} />
          <div>
            <div className={o.summaryTitle}>{supported ? t.readyCount(saved.length) : t.unsupported}</div>
            {supported && (
              <p className={o.muted}>{saved.length ? t.onPhone(formatBytes(savedBytes(state), locale)) : t.noneYet}</p>
            )}
          </div>
        </div>
        {supported && all && (
          <div aria-live="polite">
            <div className={o.progressHead}>
              <span>{t.downloadingAll}</span>
              <span style={{ color: "var(--ink-muted)" }}>{t.ofGames(all.game, all.games)}</span>
            </div>
            <div className={o.bar} style={{ marginTop: 6 }}>
              <div className={o.barFill} style={{ width: `${Math.max(3, (all.game / Math.max(1, all.games)) * 100)}%` }} />
            </div>
          </div>
        )}
        {failed && (
          <p className={o.error} role="alert">
            {t.failed}
          </p>
        )}
        {supported &&
          (all ? (
            <button type="button" className={o.secondary} onClick={() => abort.current?.abort()}>
              {t.pause}
            </button>
          ) : (
            saved.length < games.length && (
              <button type="button" className={o.primary} onClick={startAll}>
                <DownloadIcon size={20} />
                {t.downloadAll}
              </button>
            )
          ))}
      </div>
      {saved.length > 0 && (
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
      )}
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
      <Mascot mood="think" size={140} />
      <h1>{t.offlineTitle}</h1>
      {ready.length > 0 ? (
        <>
          <p className={o.muted}>{t.offlineBody}</p>
          <div className={`${o.readyGrid} ${o.offlineGrid}`}>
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
        <p className={o.muted}>{t.noneYet}</p>
      )}
      <a href={localePath(locale)} className={o.secondary} style={{ padding: "0 24px" }}>
        {t.backHome}
      </a>
    </div>
  );
}

