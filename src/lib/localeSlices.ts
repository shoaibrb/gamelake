/**
 * Game text in the page's language only. In the browser build, scripts/i18n/slice-loader.cjs rewrites the text records listed
 * in scripts/i18n/slices.json (objects keyed by the twelve locales): the record becomes an empty holder (`__glReg`) and each
 * language is its own small file (/gl/<hash>.js, made by scripts/i18n/build.mjs) that fills it (`__glFill`). The module says how to load its languages
 * (`__glFile`); `withSlices` (GameSwitch) loads the page's language for every such module the game brought in before the game
 * renders. The server build keeps every language, so the HTML is complete. scripts/i18n/preload.mjs names each page's language
 * files in its HTML, so they arrive with the game's own code instead of after it.
 */
import * as jsxRuntime from "react/jsx-runtime";
import type { Locale } from "./i18n";

type Load = Partial<Record<string, () => Promise<unknown>>>;
type FileSlices = { load: Load; done: Set<string>; busy: Map<string, Promise<void>> };

const records = new Map<string, Record<string, unknown>>();
const files = new Map<string, FileSlices>();
let pageLocale: Locale | null = null;

/** The holder of one record; filled by its language files. */
export function __glReg(key: string): Record<string, unknown> {
  let r = records.get(key);
  if (!r) records.set(key, (r = {}));
  return r;
}

/** A language file adding its part of a record. */
export function __glFill(key: string, part: Record<string, unknown>): void {
  Object.assign(__glReg(key), part);
}

/** A module a text file imports, handed to its language files so they use the page's copy (scripts/i18n/transform.cjs). */
const shared: Record<string, unknown> = { "react/jsx-runtime": jsxRuntime };
export function __glShare(key: string, mod: unknown): void {
  shared[key] = mod;
}

// language files are plain ES modules outside webpack (scripts/i18n/build.mjs): they reach the holders and the page's modules
// through these two globals
if (typeof window !== "undefined") Object.assign(globalThis, { __glFill, __glShared: shared });

/** A sliced module telling how to load each of its languages (runs once, when the module loads). */
export function __glFile(file: string, load: Load): void {
  if (!files.has(file)) files.set(file, { load, done: new Set(), busy: new Map() });
}

/** GameSwitch sets the page's language while it renders, before any game loads (elsewhere: <html lang>). */
export function setSliceLocale(l: Locale): void {
  pageLocale = l;
}

/** The page's language for every sliced module loaded so far. */
export function loadSlices(locale: string): Promise<void> {
  const waits: Promise<void>[] = [];
  for (const f of files.values()) {
    if (f.done.has(locale)) continue;
    let w = f.busy.get(locale);
    if (!w) {
      const load = f.load[locale];
      if (!load) continue;
      w = load().then(() => {
        f.done.add(locale);
      });
      f.busy.set(locale, w);
      // a failed load (offline, a new release) may be retried by the next game opened
      w.catch(() => f.busy.delete(locale));
    }
    waits.push(w);
  }
  return Promise.all(waits).then(() => undefined);
}

/** Every sliced module loaded so far has this language (false after a client-side switch to another language). */
export function slicesReady(locale: string): boolean {
  for (const f of files.values()) if (!f.done.has(locale) && f.load[locale]) return false;
  return true;
}

/**
 * next/dynamic loader wrapper: the game's module, then its text in the page's language. A page opened before a release can ask
 * for a language file the new release no longer has: the page reloads once (a page that is itself a reload doesn't, so it
 * never loops) instead of failing.
 */
export function withSlices<T>(mod: Promise<T>): Promise<T> {
  if (typeof window === "undefined") return mod;
  return mod.then((m) =>
    loadSlices(pageLocale ?? (document.documentElement.lang || "en").slice(0, 2)).then(
      () => m,
      (e) => {
        const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
        if (navigator.onLine && nav?.type !== "reload") {
          location.reload();
          return new Promise<T>(() => {});
        }
        throw e;
      },
    ),
  );
}
