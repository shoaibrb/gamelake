/**
 * Every game with a Daily mode, and the shared "did you play today's daily?"
 * record behind the Daily hub, the home page's Today strip and the daily streak.
 *
 * A day is stored as a bitmask (bit = index in DAILY_BITS), so the order of
 * DAILY_BITS must never change: only append new games at the end.
 * DAILY_IDS is the shorter list of dailies actually offered and counted today.
 */
import { locales } from "@/lib/i18n";
import type { Profile } from "./profile";
import { noteEventDay } from "@/lib/events";

/**
 * Local calendar day, e.g. "2026-10-30": the same key every daily uses
 * (kept in step with todayKey in minesweeper/engine, without loading that engine).
 */
export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Daily number shown to players (#1 = launch day). The same as minesweeper/engine's, kept here so GameShell (on every
 *  game page) doesn't pull Minesweeper's whole engine into the shared scripts. */
export function dailyNumber(key = todayKey()): number {
  const launch = Date.UTC(2026, 9, 30);
  const [y, m, d] = key.split("-").map(Number);
  return Math.floor((Date.UTC(y, m - 1, d) - launch) / 86400000) + 1;
}

export const DAILY_BITS = [
  "crossword",
  "sudoku",
  "minesweeper",
  "wordsearch",
  "solitaire",
  "spider",
  "freecell",
  "mahjong",
  "jigsaw",
  "2048",
  "blockpuzzle",
  "nonograms",
  "bubbleshooter",
  "watersort",
  "wordguess",
  "spacerocks",
  "minigolf",
  "brickbreaker",
  "pinball",
  "whackamole",
  "dinorun",
  "mancala",
  "scramble",
  "groups",
  "hearts",
  "spades",
  "pyramid",
  "batak",
  "farkle",
  "wordladder",
  "golf",
  "tripeaks",
  "hangman",
  "yatzy",
  "memory",
  "shutthebox",
  "thisorthat",
  "rivercrossing",
  "wordquad",
  "flags",
  "mapquiz",
  "xmasquiz",
  "starbattle",
  "wordhive",
  "tangram",
  "fruitmerge",
  "applegame",
  "typing",
  "maze",
  "wordchain",
  "spotdiff",
  "hidden",
  "stop",
  "colorbynumber",
  "colorlines",
  "dirtflip",
  "arrowwords",
  "lingle",
  "footballgrid",
  "guessfootballer",
  "footballbingo",
  "footballquiz",
  "goalkeeper",
  "gkquiz",
] as const;

/**
 * The dailies offered each day (Daily hub, Today strip, streak, perfect day),
 * one per kind of game. Change this list to swap them; never touch DAILY_BITS.
 */
export const DAILY_IDS = ["crossword", "wordguess", "sudoku", "solitaire", "2048", "mancala", "spacerocks", "rivercrossing"] as const satisfies readonly (typeof DAILY_BITS)[number][];
export type DailyId = (typeof DAILY_IDS)[number];

export function bitOf(game: string): number {
  const i = (DAILY_BITS as readonly string[]).indexOf(game);
  // Bits fit in a 32-bit int: games past index 30 have no bit (they aren't in DAILY_IDS).
  return i < 0 || i > 30 ? 0 : 1 << i;
}

/** Every daily finished on one day. */
export const ALL_DAILIES = DAILY_IDS.reduce((m, id) => m | bitOf(id), 0);

/**
 * Score-attack dailies are one attempt a day: finishing counts even without
 * reaching the target (the game itself marks them done either way).
 */
const ONE_SHOT = new Set<string>(["blockpuzzle", "2048", "bubbleshooter", "wordguess", "spacerocks", "pinball", "whackamole", "dinorun", "hearts", "spades", "batak", "fruitmerge", "applegame", "typing", "maze", "wordchain", "spotdiff", "hidden", "stop", "colorlines", "dirtflip", "lingle"]);

/** How many days of daily history are kept (enough for the 7-day strip). */
const KEEP_DAYS = 35;

/** "sudoku-hard" → ["sudoku", "hard"]; Minesweeper predates the "game-mode" naming. */
export function splitDifficulty(difficulty: string): [string, string] {
  const i = difficulty.indexOf("-");
  return i > 0 ? [difficulty.slice(0, i), difficulty.slice(i + 1)] : ["minesweeper", difficulty];
}

export function dayBefore(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  return todayKey(new Date(y, m - 1, d - 1));
}

/** The last n day keys, oldest first, ending today. */
export function lastDays(n: number, today = todayKey()): string[] {
  const out = [today];
  while (out.length < n) out.unshift(dayBefore(out[0]));
  return out;
}

/** Does this finished game count as completing its daily? */
export function countsAsDaily(game: string, won: boolean): boolean {
  return (DAILY_IDS as readonly string[]).includes(game) && (won || ONE_SHOT.has(game));
}

export function countBits(mask: number): number {
  let n = 0;
  for (let m = mask; m; m &= m - 1) n++;
  return n;
}

/**
 * Mark a daily as done on the profile: day bitmask, shared streak, perfect days.
 * Returns true when this is the first time the daily was finished that day.
 */
export function markDaily(p: Profile, game: string, day: string, category?: string): boolean {
  const bit = bitOf(game);
  if (!bit) return false;
  const before = p.dailyDays[day] ?? 0;
  if (before & bit) return false;
  const after = before | bit;
  p.dailyDays = { ...p.dailyDays, [day]: after };
  // a limited-time event counts every day with a daily played
  if (!before) p.ev = noteEventDay(p.ev, day).ev;
  if (p.dailyLast !== day) {
    p.dailyStreak = p.dailyLast === dayBefore(day) ? p.dailyStreak + 1 : 1;
    p.dailyBestStreak = Math.max(p.dailyBestStreak, p.dailyStreak);
    p.dailyLast = day;
  }
  if ((after & ALL_DAILIES) === ALL_DAILIES && (before & ALL_DAILIES) !== ALL_DAILIES) p.perfectDays++;
  if (category && !p.dailyCats.includes(category)) p.dailyCats = [...p.dailyCats, category];
  // keep only the recent days
  const keys = Object.keys(p.dailyDays).sort();
  if (keys.length > KEEP_DAYS) {
    const keep = Object.fromEntries(keys.slice(-KEEP_DAYS).map((k) => [k, p.dailyDays[k]]));
    p.dailyDays = keep;
  }
  return true;
}

/** Streak still alive today: finished a daily today or yesterday. */
export function currentStreak(p: Profile, today = todayKey()): number {
  if (!p.dailyLast) return 0;
  return p.dailyLast === today || p.dailyLast === dayBefore(today) ? p.dailyStreak : 0;
}

function stored(key: string): boolean {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

/**
 * Flags the games wrote themselves before the shared record existed (and
 * still write). Used so today's dailies played before an update still count.
 */
export function legacyDone(game: string, day: string): boolean {
  const own: Record<string, string> = {
    jigsaw: "jig",
    blockpuzzle: "blockpuzzle",
    spider: "spider",
    solitaire: "sol",
    watersort: "watersort",
    bubbleshooter: "bubble",
    nonograms: "nonograms",
    "2048": "2048",
    freecell: "fc",
    mahjong: "mj",
    spacerocks: "spacerocks",
    pinball: "pinball",
    whackamole: "whackamole",
    dinorun: "dinorun",
    hearts: "hearts",
    pyramid: "pyr",
    golf: "golf",
    tripeaks: "tp",
  };
  if (own[game]) return stored(`gl-${own[game]}-daily-${day}`);
  if (game === "wordguess") {
    for (const l of locales) {
      try {
        const raw = localStorage.getItem(`gl-wg-daily-${l}-${day}`);
        if (raw && (JSON.parse(raw) as { done?: boolean }).done) return true;
      } catch {
        /* ignore */
      }
    }
  }
  return false;
}

/** Fold in today's per-game flags; returns true if the profile changed. */
export function absorbLegacy(p: Profile, categoryOf: (id: string) => string | undefined, day = todayKey()): boolean {
  let changed = false;
  for (const id of DAILY_IDS) {
    if (!((p.dailyDays[day] ?? 0) & bitOf(id)) && legacyDone(id, day)) {
      markDaily(p, id, day, categoryOf(id));
      changed = true;
    }
  }
  return changed;
}

/** Has this daily been finished today? */
export function isDailyDone(p: Profile, game: string, day = todayKey()): boolean {
  return !!((p.dailyDays?.[day] ?? 0) & bitOf(game));
}

/** Milliseconds until the next local midnight, when every daily changes. */
export function msToReset(now = new Date()): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return next.getTime() - now.getTime();
}

/**
 * Deep link from the Daily hub: a game page opened with #daily (or ?mode=daily)
 * starts straight in its Daily mode. Read once on mount; the marker is removed
 * so a reload restores the saved game as usual.
 */
export function takeDailyLink(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const u = new URL(window.location.href);
    const hit = u.hash === "#daily" || u.searchParams.get("mode") === "daily";
    if (hit) {
      u.hash = "";
      u.searchParams.delete("mode");
      window.history.replaceState(window.history.state, "", u.pathname + u.search);
    }
    return hit;
  } catch {
    return false;
  }
}
