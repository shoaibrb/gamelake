/**
 * The browser's own "PLAY A MATCH" rivals (the football games, General Knowledge Quiz): same scale as the tables'
 * fillers (src/games/shared/persona.ts, approved 30 Nov 2026). This browser keeps the player's last 10 match results
 * per game (finishVs records them), and a new rival's level, and so how well it plays, comes from that record.
 */
import { bandOf, bandOfLevel, levelForPick, type Band } from "./persona";

const KEY = "gl-rival-rec";

function read(): Record<string, number[]> {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

/** A finished match against a rival (or anyone online) in `game`: newest first, the last 10 kept. */
export function noteRival(game: string, result: "won" | "lost" | "draw") {
  try {
    const all = read();
    const list = Array.isArray(all[game]) ? all[game].filter((x) => x === 0 || x === 0.5 || x === 1) : [];
    all[game] = [result === "won" ? 1 : result === "draw" ? 0.5 : 0, ...list].slice(0, 10);
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* private mode: rivals stay at the new-player level */
  }
}

/** The level a new rival in `game` should have, from this browser's record there. */
export function rivalLevel(game: string, rand: () => number = Math.random): number {
  const list = read()[game];
  return levelForPick(rand, bandOf(Array.isArray(list) ? list : []));
}

/** How well a rival of this level plays: 0 Easy … 4 Hard. */
export const rivalBand = (level: number): Band => bandOfLevel(level);

/** A knob per band (Medium = the value the game always used). */
export const byBand = <T>(level: number, values: readonly [T, T, T, T, T]): T => values[rivalBand(level)];
