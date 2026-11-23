/**
 * Tsume shogi (詰将棋) problems: generated for GameLake by our own mate search (random
 * positions kept only when the mate is exact and unique), never copied from published collections. Each problem: `b` = the 81 squares as base-36 cells
 * (engine values), `h` = sente's hand (counts, pawn to rook), `n` = mate in n, `line` = the main line as engine-encoded moves
 * (sente's moves are the only mating move at each step; gote's are its longest defence). Gote holds every piece not on the
 * board or in sente's hand, as in the standard rules. The JSON is loaded only when the puzzle mode opens.
 */
import { GOTE, SENTE, newGame, type State } from "./engine";

export type Tsume = { b: string; h: number[]; n: 1 | 3 | 5; line: number[] };
export type TsumeSets = Record<"1" | "3" | "5", Tsume[]>;
export const LEVELS = [1, 3, 5] as const;
/** The first day of the daily problem (a 3-move mate). */
export const TSUME_DAILY_FROM = "2026-11-21";

let sets: Promise<TsumeSets> | null = null;
export const loadTsume = () => (sets ??= import("./tsume.json").then((m) => m.default as unknown as TsumeSets));

const TOTAL = [0, 18, 4, 4, 4, 4, 2, 2];
export function tsumeState(p: Tsume): State {
  const s = newGame();
  s.b = [...p.b].map((ch) => parseInt(ch, 36));
  const sente = [0, ...p.h];
  const used = sente.slice();
  for (const v of s.b) {
    const t = v & 15;
    if (v && t !== 8) used[t > 8 ? t - 8 : t]++;
  }
  s.hand = [sente, TOTAL.map((n, t) => (t ? Math.max(0, n - used[t]) : 0))];
  s.hand[GOTE][0] = 0;
  s.turn = SENTE;
  s.keys = [0];
  s.checks = [false];
  return s;
}

/** Index of the day's problem in the 3-move set: a shuffled walk, a new shuffle each time round. */
export function dailyTsume(key: string, pool: number): number {
  const [y, mo, d] = key.split("-").map(Number);
  const [y0, m0, d0] = TSUME_DAILY_FROM.split("-").map(Number);
  const day = Math.max(0, Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(y0, m0 - 1, d0)) / 86_400_000));
  const order = Array.from({ length: pool }, (_, i) => i);
  let seed = (Math.floor(day / pool) * 2654435761 + 97) >>> 0;
  for (let i = pool - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order[day % pool];
}
