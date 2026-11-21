import type { GameMeta } from "../shared/tableProtocol";
import type { CoupleId } from "./ids";
import { COUPLE_TABLE } from "./tableIds";

/** Table settings of each couples game: a pack and a number of cards, invited by link only. */
export const coupleTableGames = Object.fromEntries(
  Object.entries(COUPLE_TABLE).map(([id, d]) => [
    id,
    {
      kind: "turn" as const,
      seats: { min: 2 as const, max: 2 as const },
      turnS: 120,
      friendsOnly: true,
      options: {
        pack: { values: ["mix", ...d.packs] as readonly string[], default: "mix" },
        ...(d.rounds.length > 1 ? { rounds: { values: d.rounds.map(String) as readonly string[], default: String(d.rounds[0]) } } : {}),
      },
    },
  ]),
) as unknown as Record<CoupleId, GameMeta>;
