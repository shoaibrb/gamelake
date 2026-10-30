import { botMove, type State } from "./engine";

self.onmessage = (e: MessageEvent<{ id: number; state: State; level: "easy" | "medium" | "hard" }>) => {
  const { id, state, level } = e.data;
  const move = botMove(state, level);
  (self as unknown as Worker).postMessage({ id, move });
};
