import { botMove, teach, type Board, type Level, type Side } from "./engine";

type Req = {
  id: number;
  kind: "bot" | "teach";
  board: Board;
  who: Side;
  level: Level;
};

self.onmessage = (e: MessageEvent<Req>) => {
  const { id, kind, board, who, level } = e.data;
  const result =
    kind === "bot" ? botMove(board, who, level) : teach(board, who);
  (self as unknown as Worker).postMessage({ id, result });
};
