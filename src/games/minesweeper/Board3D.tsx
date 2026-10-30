"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { LakeScene, type SceneCallbacks } from "./LakeScene";
import type { Board } from "./engine";

export type Board3DHandle = {
  project: (i: number) => { x: number; y: number };
};

type Props = {
  board: Board;
  delays: Record<number, number>;
  boom: number | null;
  hintCell: number | null;
  focus: number | null;
  shakeKey: number;
  callbacks: SceneCallbacks;
  className?: string;
};

/** React wrapper around the Three.js lake. Diffing happens in the scene, so this is thin. */
const Board3D = forwardRef<Board3DHandle, Props>(function Board3D({ board, delays, boom, hintCell, focus, shakeKey, callbacks, className }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<LakeScene | null>(null);
  const cbRef = useRef(callbacks);
  cbRef.current = callbacks;

  useEffect(() => {
    if (!host.current) return;
    const proxy: SceneCallbacks = {
      onDown: (i, e) => cbRef.current.onDown(i, e),
      onMove: (e) => cbRef.current.onMove(e),
      onUp: (i, e) => cbRef.current.onUp(i, e),
      onCancel: () => cbRef.current.onCancel(),
      onContext: (i) => cbRef.current.onContext(i),
    };
    let sc: LakeScene | null = null;
    try {
      sc = new LakeScene(host.current, proxy);
    } catch {
      return;
    }
    scene.current = sc;
    return () => {
      sc?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.setBoard(board, {
      delays,
      boom,
      mineDelay: (i) => (boom !== null && i !== boom ? 200 + ((i * 53) % 900) : 0),
    });
  }, [board, delays, boom]);

  useEffect(() => {
    scene.current?.setHint(hintCell);
  }, [hintCell]);

  useEffect(() => {
    scene.current?.setFocus(focus);
  }, [focus]);

  useEffect(() => {
    if (shakeKey > 0) scene.current?.shake();
  }, [shakeKey]);

  useImperativeHandle(ref, () => ({
    project: (i) => scene.current?.project(i) ?? { x: 0, y: 0 },
  }));

  return <div ref={host} className={className} aria-hidden="true" />;
});

export default Board3D;

/** True when the browser can run the WebGL lake and the user hasn't asked for reduced motion. */
export function canUse3D(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    return !!gl;
  } catch {
    return false;
  }
}
