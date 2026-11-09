/**
 * The painting on this device, kept between visits (IndexedDB: a painting can be bigger than
 * localStorage allows). Only the strokes still showing are kept, so it replays exactly as it looked.
 */
import type { PaperId, ShapeId, StrokeOp } from "./engine";

export type Saved = { shape: ShapeId; paper: PaperId; strokes: StrokeOp[] };
const DB = "gl-drawtogether";
const KEY = "here";

function open(): Promise<IDBDatabase | null> {
  return new Promise((res) => {
    try {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore("p");
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch {
      res(null);
    }
  });
}

export async function loadLocal(): Promise<Saved | null> {
  const db = await open();
  if (!db) return null;
  return new Promise((res) => {
    try {
      const r = db.transaction("p").objectStore("p").get(KEY);
      r.onsuccess = () => res((r.result as Saved) ?? null);
      r.onerror = () => res(null);
    } catch {
      res(null);
    }
  });
}

export async function saveLocal(v: Saved): Promise<void> {
  const db = await open();
  if (!db) return;
  await new Promise<void>((res) => {
    try {
      const tx = db.transaction("p", "readwrite");
      tx.objectStore("p").put(v, KEY);
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    } catch {
      res();
    }
  });
}
