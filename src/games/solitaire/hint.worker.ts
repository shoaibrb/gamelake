/// <reference lib="webworker" />
import { winningHint, type State } from "./engine";

/** Finds a move that keeps the deal winnable, off the main thread. */
self.onmessage = (e: MessageEvent<{ id: number; state: State }>) => {
  const res = winningHint(e.data.state);
  (self as unknown as Worker).postMessage({ id: e.data.id, res });
};
