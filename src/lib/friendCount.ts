import { api, getAccount, ACCOUNT_EVENT } from "./account";

/**
 * Friend requests you haven't looked at yet: the count on Friends (header, tab bar, Me's friends icon) and a dot on
 * Me. Seen = the Friends page or Me showed them (`gl-fr-seen`, the newest request's time in seconds). Asked at most
 * once a minute per tab (sessionStorage), one indexed COUNT on the server.
 */
const SEEN = "gl-fr-seen";
const CACHE = "gl-fr-n";
export const FR_EVENT = "gl-fr";

function show(n: number) {
  const h = document.documentElement;
  if (n > 0) {
    h.dataset.fr = n > 9 ? "many" : String(n);
    h.style.setProperty("--gl-fr", String(n));
  } else {
    delete h.dataset.fr;
    h.style.removeProperty("--gl-fr");
  }
  window.dispatchEvent(new CustomEvent(FR_EVENT, { detail: n }));
}

const seenAt = () => {
  try {
    return Number(localStorage.getItem(SEEN)) || 0;
  } catch {
    return 0;
  }
};

/** The page showed requests up to `at` (seconds): the count goes back to zero. */
export function markRequestsSeen(at: number) {
  try {
    if (at > seenAt()) localStorage.setItem(SEEN, String(at));
    sessionStorage.removeItem(CACHE);
  } catch {
    /* storage blocked */
  }
  show(0);
}

export async function checkFriendCount(fresh = false) {
  const acc = getAccount();
  if (!acc?.user.username) return show(0);
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE) ?? "null") as { n: number; t: number; u: string } | null;
    if (!fresh && c && c.u === acc.user.id && Date.now() - c.t < 60_000) return show(c.n);
  } catch {
    /* no cache */
  }
  const r = await api<{ n: number }>(`social/count?since=${seenAt()}`).catch(() => null);
  if (!r) return;
  try {
    sessionStorage.setItem(CACHE, JSON.stringify({ n: r.n, t: Date.now(), u: acc.user.id }));
  } catch {
    /* storage blocked */
  }
  show(r.n);
}

export function watchFriendCount(): () => void {
  void checkFriendCount();
  const again = () => void checkFriendCount(true);
  const vis = () => document.visibilityState === "visible" && void checkFriendCount();
  window.addEventListener(ACCOUNT_EVENT, again);
  document.addEventListener("visibilitychange", vis);
  return () => {
    window.removeEventListener(ACCOUNT_EVENT, again);
    document.removeEventListener("visibilitychange", vis);
  };
}
