import { bestMove, type Level, type State } from "./engine";

/** Hops thinks here, so the page never freezes while a Hard search runs. */
type Req = { id: number; s: State; level: Level };

self.onmessage = (e: MessageEvent<Req>) => {
  const { id, s, level } = e.data;
  (self as unknown as Worker).postMessage({ id, move: bestMove(s, level) });
};
