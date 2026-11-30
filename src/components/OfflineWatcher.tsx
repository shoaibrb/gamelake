"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { useOfflineRefresh, useOfflineState, useOnline } from "@/lib/offline";
import { offlineStrings } from "@/lib/offlineStrings";
import o from "./offline.module.css";

/**
 * Every page: the no-internet banner, and game links that weren't saved dimmed. In its own file (21 Nov 2026):
 * inside Offline.tsx it brought the whole game list and every variation page, in every language, to every page.
 * The list of game pages is only fetched once the browser is offline.
 */
export function OfflineWatcher({ locale }: { locale: Locale }) {
  const t = offlineStrings[locale];
  const online = useOnline();
  const state = useOfflineState();
  const pathname = usePathname();
  const [gamePaths, setGamePaths] = useState<Set<string> | null>(null);
  useOfflineRefresh();

  useEffect(() => {
    if (online || gamePaths) return;
    import("@/lib/offlinePaths")
      .then((m) => setGamePaths(m.allGamePaths()))
      .catch(() => {}); // offline and not saved: links just stay as they are
  }, [online, gamePaths]);

  useEffect(() => {
    if (!gamePaths) return;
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
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M3 3l18 18M8.5 12.5a6 6 0 0 1 3.5-1.4M5 9a11 11 0 0 1 4-2.4M16.5 9.8A11 11 0 0 1 19 11.5M12 18h.01" />
      </svg>
      {t.banner}
    </div>
  );
}
