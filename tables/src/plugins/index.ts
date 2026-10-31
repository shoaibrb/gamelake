/** Every game the table server can run. Add a line per game (and its meta in tableProtocol.ts). */
import type { TableGame } from "../../../src/games/shared/tableProtocol";
import { checkers } from "./checkers";
import { chess } from "./chess";
import { connect4 } from "./connect4";
import { crossword } from "./crossword";
import { reversi } from "./reversi";
import { tictactoe } from "./tictactoe";
import type { Plugin } from "./types";

export const PLUGINS: Record<TableGame, Plugin> = {
  connect4,
  checkers,
  chess,
  crossword,
  tictactoe,
  reversi,
};
