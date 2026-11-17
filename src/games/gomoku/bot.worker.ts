import { botMove, teach, type Grid, type Level, type Stone } from "./engine";

type Req = { id: number; kind: "bot" | "teach"; grid: Grid; who: Stone; level: Level };

self.onmessage = (e: MessageEvent<Req>) => {
  const { id, kind, grid, who, level } = e.data;
  const result = kind === "bot" ? botMove(grid, who, level) : teach(grid, who);
  (self as unknown as Worker).postMessage({ id, result });
};
