/**
 * Note helpers for the games' own quiet sounds (word games and calm puzzles, Shoaib 25 Nov 2026): the n-th step of a
 * major pentatonic scale above a base pitch, so "the next good thing" climbs gently instead of repeating one pitch.
 */
const PENT = [0, 2, 4, 7, 9];
export function pent(base: number, n: number): number {
  const i = Math.max(0, Math.floor(n));
  const semi = PENT[i % 5] + 12 * Math.floor(i / 5);
  return base * Math.pow(2, semi / 12);
}
