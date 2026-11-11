/**
 * The drawing on this device, kept between visits (IndexedDB: a drawing can be bigger than localStorage
 * allows). Only the strokes still showing are kept, plus a picture of them (`pic`, showing exactly the
 * first `picN` strokes), so the drawing comes back at once instead of being drawn again stroke by stroke.
 */
import type { PaperId, StrokeOp } from "./engine";

export type Saved = { paper: PaperId; strokes: StrokeOp[]; pic?: Blob; picN?: number };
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
