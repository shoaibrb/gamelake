"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "./i18n";
import { APP_LANG_KEY } from "./appModeScript";

/* App mode (the Android app): see appModeScript.ts. */

const read = () => typeof document !== "undefined" && document.documentElement.dataset.app === "android";

/** True inside the Android app (false during the server render and on the website). */
export function useAppMode(): boolean {
  return useSyncExternalStore(
    () => () => {},
    read,
    () => false,
  );
}

/** Remembers the language picked in the app's My games. */
export function rememberAppLanguage(l: Locale) {
  try {
    localStorage.setItem(APP_LANG_KEY, l);
  } catch {
    /* ignore */
  }
}
