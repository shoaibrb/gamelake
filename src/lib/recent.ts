import { useEffect, useState } from "react";

/** Recently played game ids, newest first. Kept on this device only, apart from the synced profile. */
const RECENT = "gl-recent";

export function noteRecent(id: string) {
  try {
    const list: string[] = JSON.parse(localStorage.getItem(RECENT) ?? "[]");
    localStorage.setItem(RECENT, JSON.stringify([id, ...list.filter((x) => x !== id)].slice(0, 8)));
  } catch {
    /* storage unavailable */
  }
}

/** The recent list, read after mount (empty during the server render). */
export function useRecent(): string[] {
  const [list, setList] = useState<string[]>([]);
  useEffect(() => {
    try {
      setList(JSON.parse(localStorage.getItem(RECENT) ?? "[]"));
    } catch {
      setList([]);
    }
  }, []);
  return list;
}
