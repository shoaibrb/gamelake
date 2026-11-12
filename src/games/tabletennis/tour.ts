/**
 * The Tour: an endless ladder of opponents for the realistic mode. Each has a style (a crab that curves
 * everything, an owl that gets everything back, a frog that smashes, a fox that plays short, a penguin
 * that does a bit of all), they get better as the level climbs, and every 5th level is DJ Octo, the boss,
 * over the best of 3 games. Pure: level n is the same for everyone.
 */
import { STYLES, type Style } from "./engine";

export type Rival = { id: "crab" | "owl" | "frog" | "fox" | "penguin" | "octo"; name: string; face: string; color: string };
export const RIVALS: Rival[] = [
  { id: "penguin", name: "Pip", face: "🐧", color: "#7FB2FF" },
  { id: "crab", name: "Pinch", face: "🦀", color: "#FF5A6A" },
  { id: "owl", name: "Hoot", face: "🦉", color: "#FFB03E" },
  { id: "frog", name: "Zap", face: "🐸", color: "#3EFF8A" },
];
export const FOX: Rival = { id: "fox", name: "Dash", face: "🦊", color: "#FF7A3E" };
export const BOSS: Rival = { id: "octo", name: "DJ Octo", face: "🐙", color: "#FF3EC8" };

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export const isBossLevel = (n: number) => n % 5 === 0;
export const stageOf = (n: number) => Math.ceil(n / 5);

/** Who you play at level n, and how they play. */
export function rivalAt(n: number): { rival: Rival; style: Style; bestOf: number } {
  const k = Math.min(1, (n - 1) / 28);
  const e = STYLES.easy;
  const h = STYLES.hard;
  const base: Style = {
    speed: mix(e.speed, h.speed, k),
    react: mix(e.react, h.react, k),
    reach: mix(e.reach, h.reach, k),
    err: mix(e.err, h.err * 0.9, k),
    wide: mix(e.wide, h.wide, k),
    spin: mix(e.spin, h.spin, k),
    curve: mix(e.curve, h.curve, k),
    pace: mix(e.pace, h.pace, k),
    drop: mix(e.drop, h.drop, k),
    smash: mix(e.smash, h.smash, k),
  };
  if (isBossLevel(n)) {
    // the boss: quick, sharp and a big smash, over 3 games
    return { rival: BOSS, style: { ...base, speed: base.speed * 1.08, err: base.err * 0.8, wide: Math.min(0.9, base.wide + 0.1), smash: Math.min(0.7, base.smash + 0.25), curve: base.curve + 80 }, bestOf: 3 };
  }
  // the first four in order, then Dash joins and they come round in turn
  const j = n - 1 - Math.floor((n - 1) / 5);
  const cycle = [FOX, RIVALS[1], RIVALS[2], RIVALS[3], RIVALS[0]];
  const rival = j < RIVALS.length ? RIVALS[j] : cycle[(j - RIVALS.length) % cycle.length];
  const s = { ...base };
  // each rival's quirk grows in over the first stages, so the early matches stay friendly
  const q = Math.min(1, (n - 1) / 12);
  if (rival.id === "crab") {
    s.curve += 150 * q;
    s.spin = Math.min(0.8, s.spin + 0.2 * q);
  } else if (rival.id === "owl") {
    s.err *= 1 - 0.4 * q;
    s.pace += 0.08;
    s.wide *= 0.8;
    s.speed *= 1 + 0.08 * q;
  } else if (rival.id === "frog") {
    s.smash = Math.min(0.7, s.smash + 0.3 * q);
    s.pace -= 0.05 * q;
    s.err *= 1.3;
  } else if (rival.id === "fox") {
    s.drop = Math.min(0.3, s.drop + 0.18 * q);
    s.wide = Math.min(0.9, s.wide + 0.12 * q);
  }
  return { rival, style: s, bestOf: 1 };
}

/** Stars for a Tour win: 3 if they averaged 3 points or fewer a game, 2 for 6 or fewer, else 1. */
export function tourStars(won: boolean, theirPoints: number, games: number) {
  if (!won) return 0;
  const avg = theirPoints / Math.max(1, games);
  return avg <= 3 ? 3 : avg <= 6 ? 2 : 1;
}
