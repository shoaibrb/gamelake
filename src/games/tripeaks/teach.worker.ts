/// <reference lib="webworker" />
import { teachMove, type State } from "./engine";

/** Finds the move "Teach me" shows (checked by the solver so the peaks stay clearable), off the main thread. */
self.onmessage = (e: MessageEvent<{ id: number; state: State }>) => {
  const res = teachMove(e.data.state);
  (self as unknown as Worker).postMessage({ id: e.data.id, res });
};
