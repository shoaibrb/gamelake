"use client";

import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import type { Game } from "@/lib/games";
import type { Locale } from "@/lib/i18n";
import { accentTokens, gamePageUrl, homeUrl, parseEmbedOptions, type EmbedOptions } from "@/lib/embed";
import { embedBarStrings } from "@/lib/developerStrings";
import { setEmbedded } from "@/lib/account";
import { EmbedContext, type EmbedInfo } from "@/games/shared/EmbedContext";
import e from "./embed.module.css";

/** Hostname of the page this embed sits in, or null when opened on its own. */
function hostPage(): string | null {
  try {
    if (window.top === window) return null;
  } catch {
    /* cross-origin parent: we're framed */
  }
  try {
    const h = new URL(document.referrer).hostname.toLowerCase();
    return /^[a-z0-9.-]{1,253}$/.test(h) ? h : null;
  } catch {
    return null;
  }
}

/**
 * A GameLake game embedded on another site (/embed/<id>/). The GameLake bar is part of
 * this component and no option turns it off; it lives inside our cross-origin iframe, so
 * the host page's CSS and scripts can't reach it. Options (language, theme, accent,
 * background, corner radius) come from the query string, so one static page per game
 * serves every combination.
 */
export function EmbedFrame({ game, variants }: { game: Game; variants: Record<Locale, ReactNode> }) {
  const [opts, setOpts] = useState<EmbedOptions | null>(null);
  const [host, setHost] = useState<string | null>(null);

  useEffect(() => {
    const o = parseEmbedOptions(location.search);
    const h = hostPage();
    setEmbedded();
    const root = document.documentElement;
    root.lang = o.lang === "pt" ? "pt-BR" : o.lang;
    const theme = root.dataset.embedTheme === "light" ? "light" : "dark";
    if (o.accent) for (const [k, v] of Object.entries(accentTokens(o.accent, theme))) root.style.setProperty(k, v);
    document.title = `${game.name[o.lang]} | GameLake`;
    setHost(h);
    setOpts(o);
    // count embed loads per host site (not our own previews)
    if (h && h !== location.hostname && !h.endsWith(".gamelake.com")) {
      fetch("/api/embed", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ game: game.id, host: h }),
        keepalive: true,
      }).catch(() => {});
    }
  }, [game]);

  const lang: Locale = opts?.lang ?? "en";
  const b = embedBarStrings[lang];
  const info: EmbedInfo = useMemo(
    () => ({ gameUrl: gamePageUrl(game, lang, host), homeUrl: homeUrl(lang, host, game.id) }),
    [game, lang, host],
  );
  const radius = opts?.radius ?? 12;

  return (
    <div className={e.root} style={{ "--embed-radius": `${radius}px` } as CSSProperties}>
      <div className={e.bar}>
        <a className={e.brand} href={info.homeUrl} target="_blank" rel="noopener" aria-label="GameLake">
          <svg width="20" height="20" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="18" fill="#C8F53B" />
            <path d="M26 12 L48 25 L26 38 Z" fill="#0A1F2B" stroke="#0A1F2B" strokeWidth="5" strokeLinejoin="round" />
            <path d="M10 51 q5.5 -5 11 0 t11 0 t11 0 t11 0" fill="none" stroke="#0A1F2B" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
          <span className={e.word}>GameLake</span>
        </a>
        <span className={e.links}>
          <a href={info.gameUrl} target="_blank" rel="noopener">
            {b.fullScreen} <span aria-hidden="true">↗</span>
          </a>
          <a className={e.more} href={info.homeUrl} target="_blank" rel="noopener">
            {b.moreGames} <span aria-hidden="true">↗</span>
          </a>
        </span>
      </div>
      <div className={e.game} data-player>
        {opts ? (
          <EmbedContext.Provider value={info}>{variants[opts.lang]}</EmbedContext.Provider>
        ) : (
          <p className={e.loading}>{b.loading}</p>
        )}
      </div>
    </div>
  );
}

/**
 * Runs before first paint (inline in the page): applies the theme and background
 * so a light or transparent embed never flashes the dark lake first.
 */
export const EMBED_BOOT = `(function(){try{var q=new URLSearchParams(location.search),h=document.documentElement,t=q.get("theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";h.setAttribute("data-embed","");h.setAttribute("data-embed-theme",t);var b=(q.get("bg")||"").toLowerCase().replace(/^#/,"");if(b==="transparent")h.setAttribute("data-embed-bg","transparent");else if(/^[0-9a-f]{6}$/.test(b))h.style.setProperty("--embed-bg","#"+b)}catch(e){}})();`;
