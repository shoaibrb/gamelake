/**
 * A game's own save, kept on the player's account so progress follows them between devices (phone, computer, the app).
 * Accounts only: a guest is one device, so a guest's save stays in the browser. The server keeps one row per account and
 * game (`save` in functions/api, games listed in SAVE_GAMES) and takes at most one write every 10 s, so pushes here are
 * spaced out and the newest copy is sent when the page is hidden. Each game decides which copy is further along.
 */
import { api, getAccount } from "./account";

const GAP_MS = 60_000;

export const cloudReady = () => !!getAccount()?.user?.username;

/** The account's copy of a game's save, or null (no account, nothing saved, offline). */
export async function loadCloud<T>(game: string): Promise<T | null> {
  if (!cloudReady()) return null;
  try {
    const r = await api<{ data: T | null }>(`save?g=${encodeURIComponent(game)}`);
    return r.data ?? null;
  } catch {
    return null;
  }
}

const waiting = new Map<string, unknown>();
const lastSent = new Map<string, number>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function send(game: string, keepalive = false) {
  const data = waiting.get(game);
  const acc = getAccount();
  if (data === undefined || !acc?.user?.username) return;
  waiting.delete(game);
  lastSent.set(game, Date.now());
  if (keepalive) {
    // the page is going away: a plain keepalive request survives it, api() might not
    try {
      fetch("/api/save", {
        method: "PUT",
        keepalive: true,
        headers: { "content-type": "application/json", authorization: `Bearer ${acc.token}` },
        body: JSON.stringify({ g: game, data }),
      }).catch(() => {});
    } catch {
      /* nothing to do */
    }
    return;
  }
  api("save", { method: "PUT", body: { g: game, data } }).catch(() => {});
}

/** Keep `data` as the account's copy: sent at once if a minute has passed, else when the minute is up. */
export function saveCloud(game: string, data: unknown) {
  if (!cloudReady()) return;
  waiting.set(game, data);
  const wait = (lastSent.get(game) ?? 0) + GAP_MS - Date.now();
  if (wait <= 0) send(game);
  else if (!timers.has(game))
    timers.set(
      game,
      setTimeout(() => {
        timers.delete(game);
        send(game);
      }, wait),
    );
}

/** Send what's waiting now (the page is being hidden or closed). */
export function flushCloud(game: string) {
  const t = timers.get(game);
  if (t) clearTimeout(t);
  timers.delete(game);
  send(game, true);
}
