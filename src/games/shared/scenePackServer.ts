/**
 * Server only (GameBody): the scenes and card-room looks one game page may use, for ScenePackProvider. A game's own
 * entries are its id plus its looks and seasonal copies (`belongsTo`); EXTRA lists the few that borrow another
 * game's. Never import this from browser code: it carries every game's table.
 */
import { ART, SCENES, artFor, sceneId, type Prim, type Scene } from "./scenes";
import { ROOMS, type RoomId } from "./cardroom/rooms";
import { belongsTo } from "./sceneId";
import type { RoomData, ScenePack } from "./scenePack";

/** Scenes a game shows that aren't its own (its `scene` fallback or another game's backdrop). */
const EXTRA: Record<string, string[]> = { bingo: ["newyear"], xmasquiz: ["newyear"], okey101: ["mahjong"] };

export function scenePack(game: string, variant?: string): ScenePack {
  const keys = Object.keys(SCENES);
  const want = new Set<string>(["lake", sceneId(game), ...(EXTRA[game] ?? [])]);
  for (const k of keys) if (belongsTo(k, game) || (variant && belongsTo(k, variant))) want.add(k);
  const scenes: Record<string, Scene> = {};
  const art: Record<string, Prim[]> = {};
  for (const k of want) {
    const sc = SCENES[k];
    if (!sc) continue;
    scenes[k] = sc;
    for (const [a] of sc.marks ?? []) if (!a.startsWith("ltr:") && ART[a]) art[a] = artFor(a);
  }
  const rooms: Partial<Record<RoomId, RoomData>> = {};
  for (const k of Object.keys(ROOMS) as RoomId[]) if (belongsTo(k, game)) rooms[k] = ROOMS[k];
  return { keys, scenes, art, rooms };
}
