import { mulberry32 } from "../../../src/games/minesweeper/engine";
import { MISTAKES, generate, judge, type Group } from "../../../src/games/groups/engine";
import type { RacePlugin } from "./types";

type Sec = { groups: Group[] };
/** The groups this seat has found and its mistakes so far. */
type Mine = { groups: Group[]; mistakes: number; tried: string[] };

/**
 * Both players get the same sixteen words. The groups stay on the server: a player sends four words,
 * the table says whether they're a group (and which), or a miss ("one away" when three were right).
 * Four misses and that player is out; the other races on.
 */
export const groups: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(locale, rand) {
    const p = generate(locale, "medium", mulberry32(Math.floor(rand() * 2 ** 32)));
    return { secret: { groups: p.groups }, pub: { tiles: p.tiles } };
  },
  seat: () => ({ groups: [], mistakes: 0, tried: [] }),
  act(sec, mine, d) {
    const words = (d as { words?: unknown } | null)?.words;
    const have = mine ?? { groups: [], mistakes: 0, tried: [] };
    if (have.mistakes >= MISTAKES) return null;
    if (!Array.isArray(words) || words.length !== 4 || !words.every((w) => typeof w === "string")) return null;
    const all = sec.groups.flatMap((g) => g.words);
    if (new Set(words).size !== 4 || !words.every((w) => all.includes(w as string))) return null;
    const key = [...(words as string[])].sort().join("|");
    if (have.tried.includes(key)) return null;
    const { group, oneAway } = judge({ groups: sec.groups, tiles: [] }, words as string[], have.groups.map((g) => g.id));
    if (!group) {
      const mistakes = have.mistakes + 1;
      return {
        mine: { ...have, mistakes, tried: [...have.tried, key] },
        reply: { miss: true, oneAway, mistakes },
        ...(mistakes >= MISTAKES ? { out: true } : {}),
      };
    }
    const next = { ...have, groups: [...have.groups, group], tried: [...have.tried, key] };
    return {
      mine: next,
      reply: { ok: group },
      pct: next.groups.length * 25,
      ...(next.groups.length === 4 ? { done: true } : {}),
    };
  },
  view: (_sec, mine) => ({ groups: mine.groups, mistakes: mine.mistakes }),
  reveal: (sec) => ({ groups: sec.groups }),
};
