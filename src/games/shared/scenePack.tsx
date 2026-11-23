"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Prim, Scene } from "./scenes";
import type { ROOMS, RoomId } from "./cardroom/rooms";

/**
 * The backdrops and card-room looks a game page can use, picked on the server (scenePackServer.ts, by GameBody) and
 * handed down with the page. The full tables (scenes.ts, cardroom/rooms.ts) hold every game's entry; loading them
 * on every game page cost ~15 KB gzip of first scripts for one game's few lines. A game that asks for an entry it
 * wasn't given still gets it: the full table loads on demand (and the console says which, so its id can be fixed).
 */
export type RoomData = (typeof ROOMS)[RoomId];
export type ScenePack = {
  /** Every scene id (so the page picks exactly the scene the full table would). */
  keys: string[];
  scenes: Record<string, Scene>;
  /** The motif drawings those scenes use. */
  art: Record<string, Prim[]>;
  rooms: Partial<Record<RoomId, RoomData>>;
};

const PackContext = createContext<ScenePack | null>(null);

export function ScenePackProvider({ pack, children }: { pack: ScenePack; children: ReactNode }) {
  return <PackContext.Provider value={pack}>{children}</PackContext.Provider>;
}

export const useScenePack = () => useContext(PackContext);

/* ---------- the full tables, only when a page needs one it wasn't given ---------- */
type Scenes = typeof import("./scenes");
type Rooms = typeof import("./cardroom/rooms");
let scenesMod: Scenes | null = null;
let roomsMod: Rooms | null = null;
let scenesLoading: Promise<Scenes> | null = null;
let roomsLoading: Promise<Rooms> | null = null;
export const loadScenes = () => (scenesLoading ??= import("./scenes").then((m) => (scenesMod = m)));
const loadRooms = () => (roomsLoading ??= import("./cardroom/rooms").then((m) => (roomsMod = m)));
export const scenesNow = () => scenesMod;

const warned = new Set<string>();
export function warnMissing(kind: string, id: string) {
  if (warned.has(kind + id)) return;
  warned.add(kind + id);
  console.warn(`GameLake: ${kind} "${id}" wasn't in this page's scene pack (scenePackServer.ts); loaded the full table instead.`);
}

/** Felt while a room's look loads (only seen if a page wasn't given its room: a plain green table). */
const PLAIN_ROOM: RoomData = { felt: ["#2a7350", "#173f2c"] };

/** A card-room game's felt, theme and tune. */
export function useRoomData(id: RoomId | undefined): RoomData {
  const pack = useScenePack();
  const given = id ? pack?.rooms[id] : undefined;
  const [, redraw] = useState(0);
  useEffect(() => {
    if (!id || given || roomsMod) return;
    if (pack) warnMissing("room", id);
    let live = true;
    void loadRooms().then(() => live && redraw((n) => n + 1));
    return () => {
      live = false;
    };
  }, [id, given, pack]);
  if (!id) return PLAIN_ROOM;
  return given ?? roomsMod?.ROOMS[id] ?? PLAIN_ROOM;
}
