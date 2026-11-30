/**
 * First-party visit tracking for the admin (server/insights.ts, POST /api/visit). No cookies.
 *
 * A visit (session) lasts as long as the tab: its id lives in sessionStorage. It records pages seen, active
 * time (tab visible and someone touched, clicked, typed or scrolled in the last minute), and every game round:
 * opened, started, finished or quit, active time, and whether it was a "play again"; where it came from (the linking
 * site, the Android app that opened the link, or a link's utm tags) and the page it started on. Shares, invites, joins,
 * quick matches and rematches are counted too, each with the online table's code when there is one, so the admin can
 * follow an invite from the share to the friend sitting down (or see why they couldn't) and tell who played with who.
 *
 * Nothing is sent until a real person shows up (a tap, click, key, scroll or mouse move), so bots that only
 * load the page count as "no sign of a person". The owner, staff and test browsers send one flag and nothing
 * else (src/lib/consent.ts isIgnored).
 *
 * Return visits: the server keeps a random browser id in a first-party cookie (`gl_v`, path /api/, 13 months,
 * HttpOnly; server/insights.ts). The page only says whether that's allowed (`c`): where no opt-in is needed or
 * after "yes" on the cookie banner, never with Global Privacy Control; otherwise the server deletes the cookie.
 * A server-set cookie, unlike storage written by the page, isn't cut to 7 days by Safari. Signed-in players are
 * counted by their account.
 */
import { getConsent, globalPrivacyControl, isIgnored, mustAsk } from "./consent";
import { reportCopy } from "./copySeen";

// tp = taps and keys inside the game during the round (how far people get before they leave); mn = left while the start card
// (a [data-gl-play] button) was still showing
type Play = { seq: number; g: string; m: string; op: 0 | 1; st: 0 | 1; r: "" | "finish" | "quit"; ag: 0 | 1; act: number; at: number; tp: number; mn: 0 | 1; dirty: boolean };
// c = the online table's code, i = a detail (how it was shared, why a join failed, seconds waited), t = when (unix seconds)
type Act = { k: string; g: string; c?: string; i?: string; t: number };
// one page seen in this visit: n = its place in the visit (1 = the page the visit arrived on), p = path, k = kind
// (g guide, p game, c category, h home, u hub, o other), r = what it is (guide's English slug, game id, category, hub), at = when
type Pg = { n: number; p: string; k: string; r: string; at: number; act: number; dirty: boolean };

let on = false;
let sid = "";
let allowed = false;
let human = false;
let staff = false;
let views = 0;
let active = 0;
let lastInput = 0;
let dirty = false;
// Rounds are keyed (visit, seq) on the server, and a visit outlives a page load (gl-sid is per tab), so each load numbers
// its rounds from its own random base. Counting from 0 on every load made a reload's rounds overwrite the visit's first ones
// (30 Nov 2026: a player's 41 rows kept the first load's times with later rounds' durations). Fits the server's 32-bit clamp.
let seq = (1 + Math.floor(Math.random() * 2_000_000)) * 1000;
let src = "";
let landing = "";
let locale = "en";
const plays: Play[] = [];
const acts: Act[] = [];
const pages: Pg[] = [];
let page: Pg | null = null;
let cur: Play | null = null;
let armed: (() => void) | null = null;

const rand = (n: number) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, "0")).join("");

/** Swap a browser method for our wrapper; where the browser won't allow it, share counting just stays off. */
function hook(obj: object, key: string, fn: unknown) {
  try {
    (obj as Record<string, unknown>)[key] = fn;
    if ((obj as Record<string, unknown>)[key] === fn) return;
  } catch {
    /* read-only: try an own property below */
  }
  try {
    Object.defineProperty(obj, key, { value: fn, configurable: true, writable: true });
  } catch {
    /* frozen: leave it */
  }
}

function store(kind: "s" | "l", key: string, val?: string): string | null {
  try {
    const s = kind === "s" ? sessionStorage : localStorage;
    if (val !== undefined) s.setItem(key, val);
    return s.getItem(key);
  } catch {
    return null;
  }
}

function account(): string {
  try {
    const a = JSON.parse(localStorage.getItem("gl-account") || "null") as { user?: { id?: string } } | null;
    return a?.user?.id ?? "";
  } catch {
    return "";
  }
}

function source(): string {
  const q = new URLSearchParams(location.search);
  if (q.get("app") === "android") return "app";
  if (q.get("table") || location.pathname.startsWith("/t/")) return "shared";
  const utm = q.get("utm_source");
  // a tagged link: source, medium and campaign (some sites and assistants tag the links they show)
  if (utm) return `utm:${[utm, q.get("utm_medium") ?? "", q.get("utm_campaign") ?? ""].map((x) => x.replace(/[^\w.\-+ ]/g, "").slice(0, 32)).join("|")}`;
  let host = "";
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    // Chrome on Android names the app that opened the link (android-app://com.whatsapp/)
    host = !r ? "" : r.protocol === "android-app:" ? `android:${r.hostname}` : r.hostname.replace(/^www\./, "");
  } catch {
    host = "";
  }
  if (!host || host.endsWith("gamelake.com")) return "direct";
  return `ref:${host.slice(0, 80)}`;
}

function send(final = false) {
  if (!on) return;
  if (staff) {
    if (!dirty) return;
    dirty = false;
    beacon({ sid, staff: 1 });
    return;
  }
  if (!human && !final) return;
  const changed = plays.filter((p) => p.dirty);
  const seen = pages.filter((p) => p.dirty);
  if (!dirty && !changed.length && !seen.length && !acts.length && !final) return;
  const body = {
    sid,
    c: allowed ? 1 : 0,
    uid: account(),
    h: human ? 1 : 0,
    src,
    lp: landing,
    loc: locale,
    views,
    // the device's time zone (minutes east of UTC), so the team sees play times in the player's own hours
    tz: -new Date().getTimezoneOffset(),
    act: Math.round(active),
    plays: changed.map((p) => ({ seq: p.seq, g: p.g, m: p.m, op: p.op, st: p.st, r: p.r, ag: p.ag, act: Math.round(p.act), at: p.at, tp: p.tp, mn: p.mn })),
    pg: seen.map((p) => ({ n: p.n, p: p.p, k: p.k, r: p.r, at: p.at, act: Math.round(p.act) })),
    acts: acts.splice(0, 50),
  };
  changed.forEach((p) => (p.dirty = false));
  seen.forEach((p) => (p.dirty = false));
  dirty = false;
  beacon(body);
}

function beacon(body: unknown) {
  const s = JSON.stringify(body);
  try {
    if (navigator.sendBeacon?.("/api/visit", new Blob([s], { type: "application/json" }))) return;
  } catch {
    /* fall through */
  }
  fetch("/api/visit", { method: "POST", headers: { "content-type": "application/json" }, body: s, keepalive: true }).catch(() => {});
}

function touch(e: Event) {
  lastInput = Date.now();
  if (cur && cur.st && !cur.r && cur.tp < 9999 && (e.type === "pointerdown" || e.type === "keydown") && (e.target as Element | null)?.closest?.("[data-player]")) {
    cur.tp++;
    cur.dirty = true;
  }
  if (!human) {
    human = true;
    dirty = true;
    // the visit counts as soon as someone's there, not at the next regular report (short visits never reach it)
    setTimeout(() => send(), 8000);
  }
}

/** Start once per page load (gamelake.com only; not embeds, previews or local runs). */
/** How often a page sends its running totals while someone is on it. */
const REPORT_MS = 180_000;

export function startVisit(loc: string) {
  if (on || typeof window === "undefined") return;
  const h = location.hostname;
  if ((h !== "gamelake.com" && h !== "www.gamelake.com") || document.documentElement.hasAttribute("data-embed")) {
    if (!document.documentElement.hasAttribute("data-embed")) reportCopy();
    return;
  }
  on = true;
  locale = loc;
  staff = isIgnored();
  sid = store("s", "gl-sid") || store("s", "gl-sid", rand(8)) || rand(8);
  src = store("s", "gl-src") || store("s", "gl-src", source()) || "direct";
  // the page the visit started on, without its query (invite codes in /t/<code> are left out)
  const path = location.pathname.startsWith("/t/") ? "/t/" : location.pathname;
  landing = store("s", "gl-lp") || store("s", "gl-lp", path.slice(0, 100)) || path.slice(0, 100);
  dirty = true;
  if (staff) {
    send();
    return;
  }
  // the old page-written id (17 Nov 2026 only) is no longer used
  try {
    localStorage.removeItem("gl-vid");
  } catch {
    /* storage blocked */
  }
  const check = async () => {
    const ok = !globalPrivacyControl() && getConsent() !== "no" && (getConsent() === "yes" || !(await mustAsk()));
    if (ok !== allowed) {
      allowed = ok;
      dirty = true;
      send();
    }
  };
  void check();
  addEventListener("gl-consent-change", () => void check());
  for (const ev of ["pointerdown", "keydown", "scroll", "touchstart", "mousemove", "wheel"]) addEventListener(ev, touch, { passive: true, capture: true });
  setInterval(() => {
    if (document.visibilityState !== "visible" || Date.now() - lastInput > 60_000) return;
    active += 5;
    if (cur && cur.st && !cur.r) cur.act += 5;
    if (cur) cur.dirty = true;
    if (page) {
      page.act += 5;
      page.dirty = true;
    }
    dirty = true;
  }, 5000);
  // Running totals every 3 minutes (was 30 s: at ~200k players that was thousands of writes a second to the one main
  // database). Leaving the page, table acts, sponsor clicks and notices still send at once, so only the active-seconds of
  // a tab killed without a "hidden" event can be up to 3 minutes short.
  setInterval(() => send(), REPORT_MS);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && send(true));
  // shares: the system share sheet, or copying a gamelake.com link. Some browsers (Firefox with privacy add-ons) make these
  // read-only and an assignment throws: it used to stop startVisit before the hide and pagehide handlers were set (30 Nov 2026).
  const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
  if (nav.share) {
    const orig = nav.share.bind(nav);
    // (a share the person closed without picking an app rejects, so it isn't counted)
    hook(nav, "share", (d: ShareData) => orig(d).then(() => visitAct("share", "", tableCode(`${d.url ?? ""} ${d.text ?? ""}`), "sheet")));
  }
  const clip = navigator.clipboard;
  if (clip?.writeText) {
    const orig = clip.writeText.bind(clip);
    hook(clip, "writeText", (t: string) => {
      if (/gamelake\.com/.test(t)) visitAct("share", "", tableCode(t), "copy");
      return orig(t);
    });
  }
  addEventListener("pagehide", () => {
    // a start card is up: its Play ([data-gl-play]) or, on cards without one (Velvet, Escape Room's case files), `data-gl-menu`
    const menu = document.querySelector("[data-player] [data-gl-play], [data-player] [data-gl-menu]") ? 1 : 0;
    for (const p of plays) if (p.st && !p.r) {
      p.r = "quit";
      if (p === cur) p.mn = menu;
      p.dirty = true;
    }
    send(true);
  });
}

/** Page kinds for Admin › Pages: the tracker's page names that are hubs (lists of games) and other site pages. */
const HUBS = new Set(["daily", "io", "idle", "football", "parkour", "twoplayer", "friends", "couples", "christmas", "newyear", "valentine", "guides"]);

/**
 * A page was seen: `kind` is the tracker's page name ("guide", "home", "cat-board", a game id …), `ref` the guide's
 * English slug on guide pages. Each page keeps its own active seconds, so the admin sees how long people stay on it
 * and whether they went on to play. Its place in the visit survives full page loads (sessionStorage `gl-pvn`).
 */
export function visitView(kind = "", game = false, ref = "") {
  if (!on || staff) return;
  views++;
  dirty = true;
  if (!kind) return;
  const n = Number(store("s", "gl-pvn") ?? 0) + 1;
  store("s", "gl-pvn", String(n));
  const path = location.pathname.startsWith("/t/") ? "/t/" : location.pathname.slice(0, 100);
  const k = game ? "p" : kind === "guide" ? "g" : kind === "home" ? "h" : kind.startsWith("cat-") ? "c" : HUBS.has(kind) ? "u" : "o";
  const r = game ? kind : kind === "guide" ? ref : kind.startsWith("cat-") ? kind.slice(4) : kind;
  page = { n, p: path, k, r: r.slice(0, 100), at: Math.floor(Date.now() / 1000), act: 0, dirty: true };
  pages.push(page);
  if (pages.length > 40) pages.shift();
}

function newPlay(g: string, op: 0 | 1, ag: 0 | 1): Play {
  const p: Play = { seq: ++seq, g, m: "", op, st: 0, r: "", ag, act: 0, at: Math.floor(Date.now() / 1000), tp: 0, mn: 0, dirty: true };
  plays.push(p);
  if (plays.length > 60) plays.shift();
  cur = p;
  return p;
}

/** A game page opened. */
export function visitOpen(g: string) {
  if (!on || staff) return;
  newPlay(g, 1, 0);
}

/** First tap or key in the game: the round started (a round after a finished one is a "play again"). */
export function visitStart(g: string) {
  if (!on || staff) return;
  if (!cur || cur.g !== g) newPlay(g, 0, 0);
  else if (cur.r) newPlay(g, 0, 1);
  if (cur && !cur.st) {
    cur.st = 1;
    cur.dirty = true;
  }
}

/**
 * How far a round has got (a case and its last lock, a level): kept as the round's mode until it finishes, so a quit round
 * shows WHERE people stopped in Admin › Games › a game › Modes (28 Nov 2026: Escape Room's quitters left no trace of which
 * lock stopped them). A finish writes its own mode over it. Game progress only, nothing about the person.
 */
export function visitStage(g: string, stage: string) {
  if (!on || staff || !cur || cur.g !== g || !cur.st || cur.r) return;
  const m = stage.slice(0, 16);
  if (cur.m === m) return;
  cur.m = m;
  cur.dirty = true;
}

/** A round ended with a result (won or lost: the player saw it through). */
export function visitFinish(g: string, mode: string) {
  if (!on || staff) return;
  if (!cur || cur.g !== g) newPlay(g, 0, 0);
  const p = cur!;
  p.st = 1;
  p.r = "finish";
  p.m = mode.slice(0, 16);
  p.dirty = true;
  // the next tap in the game starts another round
  armed?.();
  const el = document.querySelector("[data-player]");
  if (!el) return;
  // taps on the end card itself (share, the new reward, close, see the board) are not a new round: only a tap in the game is
  const again = (e: Event) => {
    const t = e.target as Element | null;
    if (t?.closest?.('[role="dialog"], [data-end-peek]')) return;
    armed?.();
    visitStart(g);
  };
  el.addEventListener("pointerdown", again, true);
  addEventListener("keydown", again, true);
  armed = () => {
    el.removeEventListener("pointerdown", again, true);
    removeEventListener("keydown", again, true);
    armed = null;
  };
}

/**
 * A sponsor's spot was seen ("sv") or clicked ("sc"), or its reward unlocked ("sr") or worn ("sw"): counted for the
 * sponsor's report (admin › Sponsors › Report). `where` is the game id or the bundle (daily, event, valentine, xmas).
 */
export function visitSponsor(k: "sv" | "sc" | "sr" | "sw", sponsor: string, place: string, where: string) {
  if (!on || staff || !/^[a-z0-9]{6,12}$/.test(sponsor) || !/^[a-z0-9]{2,24}$/.test(where)) return;
  acts.push({ k, g: `${sponsor}:${place}:${where}`, t: Math.floor(Date.now() / 1000) });
  dirty = true;
  if (k !== "sv") send();
}

/** A site notification was shown ("nv"), closed ("nc") or its button tapped ("nt"): counted in Admin › Notifications. */
export function visitNotice(k: "nv" | "nc" | "nt", id: number) {
  if (!on || staff || !(id > 0)) return;
  acts.push({ k, g: `n${id}`, t: Math.floor(Date.now() / 1000) });
  dirty = true;
  if (k !== "nv") send();
}

/** A table code in a shared link (/t/<code> or ?table=<code>), or "". */
function tableCode(text: string): string {
  const m = /\/t\/([A-HJ-NP-Z2-9]{6})\b|[?&]table=([A-HJ-NP-Z2-9]{6})\b/.exec(text);
  return m ? (m[1] ?? m[2]) : "";
}

/**
 * What happened with sharing and online tables, for the admin's player log and invite numbers:
 * share (i: sheet | copy) · invite (made a table for friends) · open (opened a table's link or typed its code; i: link | code)
 * · join (sat down at someone's table) · jfail (couldn't get in; i: the reason) · friend (someone sat down at your table;
 * i: seconds after you made it) · gaveup (left your table with nobody come; i: seconds waited) · quick · rematch.
 */
export type ActKind = "share" | "invite" | "open" | "join" | "jfail" | "friend" | "gaveup" | "quick" | "rematch";
export function visitAct(k: ActKind, g = "", c = "", i = "") {
  if (!on || staff) return;
  acts.push({ k, g: g || cur?.g || "", ...(c ? { c } : {}), ...(i ? { i: i.slice(0, 16) } : {}), t: Math.floor(Date.now() / 1000) });
  dirty = true;
  send();
}
