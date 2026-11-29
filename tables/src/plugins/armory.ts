import type { RacePlugin } from "./types";

/** The Challenge crew: mission 15's size (`missionPlan` in public/armory-range/js/game.js, `DUEL_M`). */
export const ARMORY_CREW = 15;
/** No one drops crew faster than this (the first ones walk in after about a second). */
const KILLS_PER_S = 2.5;

type Mine = { kills: number; heads: number; done: boolean; score: number };

/** 100 a kill, 50 more for a headshot; clearing the whole crew adds 3 a point of health left and up to 600 for speed. */
export function armoryScore(kills: number, heads: number, done: boolean, hp: number, ms: number) {
  let s = kills * 100 + heads * 50;
  if (done && kills >= ARMORY_CREW) s += Math.round(Math.max(0, Math.min(100, hp)) * 3) + Math.max(0, 600 - Math.floor(ms / 100));
  return s;
}

/**
 * Armory Range Challenge: both players get the same crew (the table's seed picks it in the frame) and the same loaner gun
 * with no upgrades. The frame sends its kills, headshots and health after every kill and at the end; the table only lets
 * the counts grow, never past the crew or faster than a person can shoot, and keeps the score.
 */
export const armory: RacePlugin<{ seed: number }, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const seed = Math.floor(rand() * 100000);
    return { secret: { seed }, pub: { seed } };
  },
  seat: () => ({ kills: 0, heads: 0, done: false, score: 0 }),
  act(_sec, mine, d, _locale, ms) {
    const m = d as { kills?: unknown; heads?: unknown; hp?: unknown; done?: unknown } | null;
    if (!mine || mine.done || !m || typeof m !== "object") return null;
    const kills = Number(m.kills), heads = Number(m.heads), hp = Number(m.hp);
    if (![kills, heads].every((n) => Number.isInteger(n) && n >= 0)) return null;
    if (kills < mine.kills || heads < mine.heads || heads > kills || kills > ARMORY_CREW) return null;
    if (kills > 1 + Math.floor((ms / 1000) * KILLS_PER_S)) return null;
    const done = m.done === true;
    const score = armoryScore(kills, heads, done, Number.isFinite(hp) ? hp : 0, ms);
    return { mine: { kills, heads, done, score }, score, pct: Math.round((kills / ARMORY_CREW) * 100), ...(done ? { done: true } : {}) };
  },
  view: (_sec, mine) => mine,
};
