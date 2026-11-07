import type { GameMeta } from "../shared/tableProtocol";
import { DECKS, type CoupleId } from "./decks";

/** Table settings of each couples game: a pack and a number of cards, invited by link only. */
export const coupleTableGames = Object.fromEntries(
  DECKS.map((d) => [
    d.id,
    {
      kind: "turn" as const,
      seats: { min: 2 as const, max: 2 as const },
      turnS: 120,
      friendsOnly: true,
      options: {
        pack: { values: ["mix", ...d.packs.map((p) => p.id)] as readonly string[], default: "mix" },
        ...(d.rounds.length > 1 ? { rounds: { values: d.rounds.map(String) as readonly string[], default: String(d.rounds[0]) } } : {}),
      },
    },
  ]),
) as unknown as Record<CoupleId, GameMeta>;
