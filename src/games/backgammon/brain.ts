import { botDoubles, botPlay, botTakes, teach, teachCube, type Cube, type Half, type Level, type MatchInfo, type Side } from "./engine";

/** What the board asks Hops (in a Web Worker when there is one). */
export type BrainReq =
  | { kind: "play"; me: Half; op: Half; dice: number[]; level: Level }
  | { kind: "double"; me: Half; op: Half; m: MatchInfo; cube: Cube; side: Side; level: Level }
  | { kind: "take"; me: Half; op: Half; m: MatchInfo; cube: Cube; side: Side; level: Level }
  | { kind: "teach"; me: Half; op: Half; dice: number[] }
  | { kind: "teachCube"; me: Half; op: Half; m: MatchInfo; cube: Cube; side: Side };

export function think(r: BrainReq): unknown {
  switch (r.kind) {
    case "play":
      return botPlay(r.me, r.op, r.dice, r.level);
    case "double":
      return botDoubles(r.me, r.op, r.m, r.cube, r.side, r.level);
    case "take":
      return botTakes(r.me, r.op, r.m, r.cube, r.side, r.level);
    case "teach":
      return teach(r.me, r.op, r.dice);
    case "teachCube":
      return teachCube(r.me, r.op, r.m, r.cube, r.side);
  }
}
