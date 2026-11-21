"use client";

import { useSwipeDown } from "@/lib/useSwipeDown";
import { IntentLink as Link } from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { coverUrl, games, type Game } from "@/lib/games";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { variantHref, variants } from "@/lib/variants";
import { Mascot } from "@/games/shared/Mascot";
import {
  downloadAll,
  downloadGame,
  downloadSize,
  formatBytes,
  offlineSupported,
  removeGame,
  savedBytes,
  useOfflineRefresh,
  useOfflineState,
  useOnline,
  useRecent,
  type OfflineState,
} from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import { gameHref } from "./GameCard";
import o from "./offline.module.css";

const DownloadIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);
const CheckIcon = ({ size = 18, width = 3 }: { size?: number; width?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5 9-10" />
  </svg>
);
const TrashIcon = () => (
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
function Cover({ game, className }: { game: Game; className: string }) {
  const src = coverUrl(game.art);
  // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
  return src ? <img src={src} alt="" className={className} loading="lazy" /> : <span className={className} style={{ background: "var(--deep)" }} />;
}

const byId = (id: string) => games.find((g) => g.id === id);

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
  useEffect(() => {
    box.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      abort.current?.abort();
    };
  }, [onClose]);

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
/* Every page: no-internet banner, dim games that aren't saved          */
/* ------------------------------------------------------------------ */

/** Every game page path (variations too), in every language. */
function allGamePaths(): Set<string> {
  const set = new Set<string>();
  for (const l of locales) {
    for (const g of games) set.add(gameHref(l, g));
    for (const v of variants) set.add(variantHref(l, v));
  }
  return set;
}

export function OfflineWatcher({ locale }: { locale: Locale }) {
  const t = offlineStrings[locale];
  const online = useOnline();
  const state = useOfflineState();
  const pathname = usePathname();
  const gamePaths = useMemo(allGamePaths, []);
  useOfflineRefresh();

  useEffect(() => {
    const savedPages = new Set(Object.values(state.games).flatMap((g) => g.pages));
    const links = document.querySelectorAll<HTMLAnchorElement>("a[href]");
    for (const a of links) {
      const path = new URL(a.href, location.href).pathname;
      const off = !online && gamePaths.has(path) && !savedPages.has(path);
      if (off) {
        a.dataset.needsNet = "1";
        a.style.opacity = "0.4";
        a.title = t.needsNet;
      } else if (a.dataset.needsNet) {
        delete a.dataset.needsNet;
        a.style.opacity = "";
        a.removeAttribute("title");
      }
    }
  }, [online, state, pathname, gamePaths, t.needsNet]);

  if (online) return null;
  return (
    <div className={o.banner} role="status">
      <NoWifiIcon />
      {t.banner}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home: Continue playing + Ready offline                              */
/* ------------------------------------------------------------------ */

export function HomeTop({ locale }: { locale: Locale }) {
  const t = offlineStrings[locale];
  const recent = useRecent()
    .map(byId)
    .filter((g): g is Game => !!g);
  const state = useOfflineState();
  const ready = Object.entries(state.games)
    .sort((a, b) => b[1].at - a[1].at)
    .map(([id]) => byId(id))
    .filter((g): g is Game => !!g);
  if (!recent.length && !ready.length) return null;
  const [last, ...more] = recent;
  return (
    <div className={o.homeTop}>
      {last && (
        <section className={o.section} aria-labelledby="gl-continue">
          <h2 id="gl-continue" className={o.sectionTitle}>
            {t.continuePlaying}
          </h2>
          <Link href={gameHref(locale, last)} className={o.lastCard}>
            <Cover game={last} className={o.lastCover} />
            <span className={o.lastName}>{last.name[locale]}</span>
            <span className={o.playDot} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 4l13 8-13 8z" />
              </svg>
            </span>
          </Link>
          {more.length > 0 && (
            <div className={o.smallGrid}>
              {more.slice(0, 4).map((g) => (
                <Link key={g.id} href={gameHref(locale, g)} className={o.smallCard}>
                  <Cover game={g} className={o.smallCover} />
                  {g.name[locale]}
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
      {ready.length > 0 && (
        <section className={o.section} aria-labelledby="gl-ready">
          <div className={o.homeHead}>
            <h2 id="gl-ready" className={o.sectionTitle}>
              {t.readyOffline}
            </h2>
            <Link href={`${localePath(locale, "me/")}#downloads`} className={o.link}>
              {t.manage}
            </Link>
          </div>
          <div className={o.readyGrid}>
            {ready.slice(0, 4).map((g) => (
              <Link key={g.id} href={gameHref(locale, g)} className={o.readyItem}>
                <Cover game={g} className={o.readyCover} />
                <span className={o.check} aria-hidden="true">
                  <CheckIcon size={12} width={3.5} />
                </span>
                {g.name[locale]}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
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
