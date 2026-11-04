/// <reference lib="webworker" />
import { teachMove, type Plan, type State } from "./engine";

// the winning line Hops is following, kept between lessons
const cache: { plan: Plan | null } = { plan: null };

/** Finds the move "Teach me" shows (checked by the solver), off the main thread. */
self.onmessage = (
  e: MessageEvent<{ id: number; state: State; seen: string[] }>,
) => {
  const res = teachMove(e.data.state, e.data.seen, cache);
  (self as unknown as Worker).postMessage({ id: e.data.id, res });
};
