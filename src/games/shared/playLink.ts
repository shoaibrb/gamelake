/**
 * Links from the Together page open a game straight into online play: `?play=online` (the online card),
 * `?play=match` (quick match at once) or `?play=invite` (the "Play a friend" step, `&seats=n` preselected).
 * Read once per page, then dropped from the address so a refresh doesn't start another search.
 */
export type PlayLink = { kind: "online" | "match" | "invite"; seats?: number };

let read = false;
let pending: PlayLink | null = null;

export function peekPlayLink(): PlayLink | null {
  if (read || typeof window === "undefined") return pending;
  read = true;
  const u = new URL(window.location.href);
  const k = u.searchParams.get("play");
  if (k === "online" || k === "match" || k === "invite") {
    const n = Number(u.searchParams.get("seats"));
    pending = { kind: k, ...(n >= 2 && n <= 8 ? { seats: n } : {}) };
  }
  if (u.searchParams.has("play")) {
    u.searchParams.delete("play");
    u.searchParams.delete("seats");
    window.history.replaceState(null, "", u.toString());
  }
  return pending;
}

/** The online card takes the link once. */
export function takePlayLink(): PlayLink | null {
  const p = peekPlayLink();
  pending = null;
  return p;
}

/** A button in the game asks for the same step a link would (the couples start card's "Partner not with you?"). */
export function setPlayLink(p: PlayLink) {
  read = true;
  pending = p;
}
