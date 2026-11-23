import { botAction, teach, type Level, type State } from "./engine";

type Req = { id: number; kind: "bot" | "teach"; s: State; level: Level };

self.onmessage = (e: MessageEvent<Req>) => {
  const { id, kind, s, level } = e.data;
  const result = kind === "bot" ? botAction(s, level) : teach(s);
  (self as unknown as Worker).postMessage({ id, result });
};
