/**
 * Anonymous usage counters (page opened, game started, game finished).
 * Nothing identifies the player: the server only adds 1 to a daily total for
 * the page, language and device type. No cookies, so no consent is needed.
 */
export type TrackKind = "view" | "start" | "finish";

export function pageLocale(): string {
  if (typeof document === "undefined") return "en";
  return (document.documentElement.lang || "en").slice(0, 2);
}

export function track(page: string, kind: TrackKind, locale = pageLocale()) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({ page, kind, locale });
  try {
    if (navigator.sendBeacon?.("/api/event", new Blob([body], { type: "application/json" }))) return;
  } catch {
    /* fall through */
  }
  fetch("/api/event", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
}
