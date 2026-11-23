"use client";

import { useEffect, useRef } from "react";
import d from "./drawerBack.module.css";

/**
 * Admin drawers on phones (23 Nov 2026, Shoaib: opening a player filled the screen with no way back). Every drawer puts this
 * first inside itself:
 * - phones get a bar stuck to the top of the drawer, below the status bar, with "Back" (the drawer's own ✕ scrolled away with
 *   its content and sat under the iPhone clock in the installed app);
 * - the phone's Back gesture / the browser's Back button closes the drawer instead of leaving the admin.
 * Drawers opened from a drawer (a player's activity) share one history entry: Back closes the top one.
 */
const open: { close: () => void }[] = [];
let mine = false; // the entry on top of the history is ours

function onPop() {
  if (!mine || !open.length) return;
  mine = false;
  open[open.length - 1].close();
  // another drawer is still open under it: give it its own Back again
  queueMicrotask(() => {
    if (open.length && !mine) {
      history.pushState({ glDrawer: 1 }, "", location.href);
      mine = true;
    }
  });
}

export function useDrawerBack(onClose: () => void) {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    const me = { close: () => ref.current() };
    open.push(me);
    window.addEventListener("popstate", onPop);
    if (!mine) {
      history.pushState({ glDrawer: 1 }, "", location.href);
      mine = true;
    }
    return () => {
      const i = open.indexOf(me);
      if (i >= 0) open.splice(i, 1);
      // closed with a button: take our history entry back off, unless another drawer took over in the same render
      setTimeout(() => {
        if (open.length) return;
        window.removeEventListener("popstate", onPop);
        if (!mine) return;
        mine = false;
        if ((history.state as { glDrawer?: number } | null)?.glDrawer) history.back();
      }, 0);
    };
  }, []);
}

export function DrawerBack({ onClose, label = "Back", title }: { onClose: () => void; label?: string; title?: string }) {
  useDrawerBack(onClose);
  return (
    <div className={d.bar}>
      <button type="button" className={d.back} onClick={onClose}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        {label}
      </button>
      {title && <span className={d.title}>{title}</span>}
    </div>
  );
}
