"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLoadProgress } from "./loadProgress";

/**
 * Play stays a loading bar until the game's picture is really on screen (23 Nov 2026, Shoaib: on an iPhone the io games showed an
 * empty frame with a bare Play while the renderer was still being set up). `mark()` goes in the game's frame loop; Play pressed
 * before that is kept and runs the moment the first frame is drawn. A renderer that never starts gives up waiting after 8 s.
 */
export function useFirstFrame(game: string) {
  const [drawn, setDrawn] = useState(false);
  const done = useRef(false);
  const queued = useRef<(() => void) | null>(null);
  const mark = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setDrawn(true);
  }, []);
  useEffect(() => {
    const t = setTimeout(mark, 8000);
    return () => clearTimeout(t);
  }, [mark]);
  useEffect(() => {
    if (!drawn || !queued.current) return;
    const f = queued.current;
    queued.current = null;
    f();
  }, [drawn]);
  const p = useLoadProgress({ game, on: !drawn, all: true });
  const whenReady = useCallback((f: () => void) => {
    if (done.current) f();
    else queued.current = f;
  }, []);
  return { drawn, mark, whenReady, loading: drawn ? null : Math.min(0.92, Math.max(0.06, p ?? 0.06)) };
}
