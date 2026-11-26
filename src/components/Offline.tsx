"use client";

import { useSwipeDown } from "@/lib/useSwipeDown";
import { useEffect, useRef, useState } from "react";
import type { Game } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import type { Locale } from "@/lib/i18n";
import { Mascot } from "@/games/shared/Mascot";
import {
  downloadGame,
  downloadSize,
  formatBytes,
  offlineSupported,
  removeGame,
  savedBytes,
  useOfflineState,
} from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import o from "./offline.module.css";

export const DownloadIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);
export const CheckIcon = ({ size = 18, width = 3 }: { size?: number; width?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5 9-10" />
  </svg>
);
export const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
);
const NoWifiIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M3 3l18 18M8.5 12.5a6 6 0 0 1 3.5-1.4M5 9a11 11 0 0 1 4-2.4M16.5 9.8A11 11 0 0 1 19 11.5M12 18h.01" />
  </svg>
);

/** A game's cover, or nothing when it has none yet. */
export function Cover({ game, className }: { game: Game; className: string }) {
  const src = coverUrl(game.art);
  // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
  return src ? <img src={src} alt="" className={className} loading="lazy" /> : <span className={className} style={{ background: "var(--deep)" }} />;
}


/* ------------------------------------------------------------------ */
/* Game page: corner button + sheet                                    */
/* ------------------------------------------------------------------ */

type Phase = "ask" | "busy" | "done" | "error";

/**
 * place: "title" = a labelled pill under the game's title on its page (Shoaib, 21 Nov 2026: the game is its
 * own container, nothing sits on its edge), "bar" = the app's full-screen bar next to sound and Back to games.
 */
export function OfflineDownloadButton({ locale, game, place }: { locale: Locale; game: Game; place: "title" | "bar" }) {
  const t = offlineStrings[locale];
  const state = useOfflineState();
  const [supported, setSupported] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => setSupported(offlineSupported()), []);
  if (!supported) return null;
  const ready = !!state.games[game.id];
  return (
    <>
      <button
        type="button"
        className={place === "title" ? `${o.titleBtn} ${ready ? o.titleReady : ""}` : `${o.cornerBtn} ${o.barBtn} ${ready ? o.cornerReady : ""}`}
        onClick={() => setOpen(true)}
        aria-label={place === "title" ? undefined : ready ? t.ready : t.download}
        title={ready ? t.ready : t.download}
      >
        {ready ? <CheckIcon /> : <DownloadIcon />}
        {place === "title" && <span>{ready ? t.ready : t.downloadBtn}</span>}
      </button>
      {open && <DownloadSheet locale={locale} game={game} ready={ready} onClose={() => setOpen(false)} />}
    </>
  );
}

function DownloadSheet({ locale, game, ready, onClose }: { locale: Locale; game: Game; ready: boolean; onClose: () => void }) {
  const t = offlineStrings[locale];
  const state = useOfflineState();
  const [phase, setPhase] = useState<Phase>(ready ? "done" : "ask");
  const [size, setSize] = useState<number | null>(null);
  const [pct, setPct] = useState(0);
  const abort = useRef<AbortController | null>(null);
  const first = !Object.keys(state.games).length;
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) void downloadSize(game.id, locale).then(setSize, () => setSize(null));
  }, [game.id, locale, ready]);

  useSwipeDown(box, onClose);
  // latest onClose without re-running the effect (a parent re-render would steal focus again)
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    box.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      abort.current?.abort();
    };
  }, []);

  const start = async () => {
    setPhase("busy");
    setPct(0);
    abort.current = new AbortController();
    try {
      await downloadGame(game.id, locale, (p) => setPct(p.total ? p.done / p.total : 0), abort.current.signal);
      setPhase("done");
    } catch (e) {
      if ((e as Error).name !== "AbortError") setPhase("error");
    }
  };

  const name = game.name[locale];
  return (
    <div className={o.scrim} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} className={o.sheet} role="dialog" aria-modal="true" aria-labelledby="gl-dl-title">
        <span className={o.grip} aria-hidden="true" />
        <div className={o.sheetHead}>
          <Cover game={game} className={o.sheetCover} />
          <div>
            <h2 id="gl-dl-title" className={o.sheetTitle}>
              {phase === "done" ? t.ready : t.sheetTitle(name)}
            </h2>
            <p className={o.muted}>
              {phase === "done"
                ? t.onPhone(formatBytes(savedBytes(state), locale))
                : size === null
                  ? " "
                  : first
                    ? t.sizeFirst(formatBytes(size, locale))
                    : t.sizeMore(formatBytes(size, locale))}
            </p>
          </div>
        </div>
        {phase !== "done" && (
          <ul className={o.points}>
            <li>
              <span style={{ color: "var(--ripple)" }}>
                <CheckIcon size={20} width={2.6} />
              </span>
              {t.worksOffline}
            </li>
            <li className={o.pointOff}>
              <NoWifiIcon size={20} />
              {t.onlineNeedsNet}
            </li>
          </ul>
        )}
        {phase === "busy" && (
          <div aria-live="polite">
            <p className={o.muted} style={{ marginBottom: 8 }}>
              {t.downloading} {Math.round(pct * 100)}%
            </p>
            <div className={o.bar} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)}>
              <div className={o.barFill} style={{ width: `${Math.max(4, pct * 100)}%` }} />
            </div>
          </div>
        )}
        {phase === "done" && (
          <p className={`${o.muted} ${o.ok}`} role="status">
            {t.saved}
          </p>
        )}
        {phase === "error" && (
          <p className={o.error} role="alert">
            {t.failed}
          </p>
        )}
        <div className={o.actions}>
          {phase === "done" ? (
            <>
              <button type="button" className={o.primary} onClick={onClose}>
                {t.done}
              </button>
              <button
                type="button"
                className={o.ghost}
                onClick={() => {
                  void removeGame(game.id);
                  onClose();
                }}
              >
                {t.remove}
              </button>
            </>
          ) : (
            <>
              <button type="button" className={o.primary} onClick={start} disabled={phase === "busy"}>
                <DownloadIcon size={20} />
                {phase === "busy" ? t.downloading : t.downloadBtn}
              </button>
              <button type="button" className={o.ghost} onClick={onClose}>
                {t.notNow}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Online tab with no internet                                          */
/* ------------------------------------------------------------------ */

export function OfflineOnlineNotice({ locale, onBack }: { locale: Locale; onBack: () => void }) {
  const t = offlineStrings[locale];
  return (
    <div className={o.onlineOff}>
      <Mascot mood="think" size={96} />
      <h2 style={{ margin: 0, font: "800 24px/28px var(--font-display)", letterSpacing: "-0.02em" }}>{t.onlineTitle}</h2>
      <p className={o.muted} style={{ maxWidth: 300 }}>
        {t.onlineBody}
      </p>
      <button type="button" className={o.primary} style={{ padding: "0 24px", width: "100%", maxWidth: 260 }} onClick={onBack}>
        {t.playOffline}
      </button>
    </div>
  );
}
