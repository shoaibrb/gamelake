import {
  botMove,
  dailyPuzzle,
  perfectMove,
  teach,
  type Board,
  type Level,
  type Side,
} from "./engine";

type Req =
  | { id: number; kind: "bot"; board: Board; who: Side; level: Level }
  | { id: number; kind: "perfect"; board: Board; who: Side }
  | { id: number; kind: "teach"; board: Board; who: Side }
  | { id: number; kind: "daily"; day: string };

self.onmessage = (e: MessageEvent<Req>) => {
  const r = e.data;
  const result =
    r.kind === "bot"
      ? botMove(r.board, r.who, r.level)
      : r.kind === "perfect"
        ? perfectMove(r.board, r.who)
        : r.kind === "teach"
          ? teach(r.board, r.who)
          : dailyPuzzle(r.day);
  (self as unknown as Worker).postMessage({ id: r.id, result });
};
