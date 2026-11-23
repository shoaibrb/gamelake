"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { warmGame, warmShared } from "@/lib/navWarm";
import { startEarlyReplay } from "@/lib/earlyTap";
import s from "./navProgress.module.css";

/**
 * Shows that a tap worked. A tap on a link to another page used to change nothing on screen until that page's files
 * had arrived (about 2 s on a phone), so people thought nothing happened. Now the link dims at once and a thin bar
 * runs along the top until the new page is shown (the path changes). Also warms what the next page needs:
 * see lib/navWarm.ts (a game's files on pointerdown over a `data-game` link, the game page's frame when idle).
 * Programmatic moves (search's Enter) send `gl-nav-start`.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [run, setRun] = useState<"off" | "on" | "end">("off");
  const busy = useRef<HTMLElement | null>(null);
  const timer = useRef(0);

  useEffect(() => {
    const clear = () => {
      busy.current?.removeAttribute("data-nav-busy");
      busy.current = null;
    };
    const start = (el?: HTMLElement) => {
      clear();
      if (el) {
        el.setAttribute("data-nav-busy", "");
        busy.current = el;
      }
      setRun("on");
      window.clearTimeout(timer.current);
      // the page never came (offline, a stalled file): don't leave the bar running
      timer.current = window.setTimeout(() => {
        clear();
        setRun("off");
      }, 15000);
    };
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      // same page with another query or hash (home filters, in-page anchors): nothing to wait for
      if (url.pathname === location.pathname) return;
      start(a);
    };
    const onIntent = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-game]") as HTMLElement | null;
      const id = el?.getAttribute("data-game");
      if (id) warmGame(id);
    };
    const onProgrammatic = () => start();
    // taps on a game's buttons that came before the game could answer (lib/earlyTap.ts)
    startEarlyReplay();
    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", onIntent, { passive: true });
    document.addEventListener("pointerover", onIntent, { passive: true });
    window.addEventListener("gl-nav-start", onProgrammatic);
    // the game page's frame, once this page has settled
    const idle = (cb: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 2500);
    const t = window.setTimeout(() => idle(() => warmShared(document.documentElement.lang || "en")), 1500);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", onIntent);
      document.removeEventListener("pointerover", onIntent);
      window.removeEventListener("gl-nav-start", onProgrammatic);
      window.clearTimeout(t);
      window.clearTimeout(timer.current);
    };
  }, []);

  // the new page is in: finish the bar
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.clearTimeout(timer.current);
    document.querySelectorAll("[data-nav-busy]").forEach((el) => el.removeAttribute("data-nav-busy"));
    setRun((r) => (r === "on" ? "end" : r));
    const t = window.setTimeout(() => setRun("off"), 400);
    return () => window.clearTimeout(t);
  }, [pathname]);

  if (run === "off") return null;
  return <div className={`${s.bar} ${run === "end" ? s.end : ""}`} aria-hidden="true" />;
}
