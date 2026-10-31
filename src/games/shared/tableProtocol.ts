/**
 * Online tables: the messages the browser and the table server (tables/ Worker) send each other.
 * Imported by both sides, so keep it free of React and browser APIs.
 */

export type TableGame = "connect4" | "crossword";
export const TABLE_GAMES: readonly TableGame[] = ["connect4", "crossword"];

/** Seconds a quick-match player waits for someone before Hop takes the seat. */
export const WAIT_FOR_PLAYER_S = 20;
/** Seconds a player has for one turn in a board game. */
export const TURN_S = 45;
/** Seconds a disconnected player has to come back before the game is theirs to lose. */
export const AWAY_S = 30;
/** Seconds of countdown before a race starts. */
export const COUNTDOWN_S = 3;
/** How many preset emotes there are (labels live in onlineStrings). */
export const EMOTES = 6;

export type SeatInfo = {
  name: string;
  hat: string;
  level: number;
  /** false while the player's connection is lost. */
  here: boolean;
};

/** A crossword with the letters taken out, so the browser can't read the answers. */
export type RacePuzzle = {
  rows: number;
  cols: number;
  /** true where a letter goes. */
  open: boolean[];
  entries: { num: number; dir: "across" | "down"; row: number; col: number; clue: string; cells: number[] }[];
  numbers: Record<number, number>;
};

export type TableView = {
  code: string;
  game: TableGame;
  /** Which seat (0 or 1) this browser holds. */
  you: 0 | 1;
  seats: [SeatInfo | null, SeatInfo | null];
  status: "waiting" | "playing" | "over";
  round: number;
  /** Rounds won so far at this table, per seat. */
  score: [number, number];
  /** Winning seat, or "draw". Set when status is "over". */
  winner: 0 | 1 | "draw" | null;
  reason: "line" | "full" | "solved" | "timeout" | "left" | null;
  rematch: [boolean, boolean];
  /** Server clock (ms) when the view was sent, for countdowns. */
  now: number;
  // 4 in a Row
  grid?: number[];
  turn?: 0 | 1;
  /** Seat 0 plays disc 1, seat 1 plays disc 2. */
  last?: number | null;
  line?: number[] | null;
  turnEnds?: number | null;
  // crossword race
  puzzle?: RacePuzzle;
  startsAt?: number;
  progress?: [number, number];
  /** Solve time in ms per seat, once finished. */
  times?: [number | null, number | null];
};

export type ClientMsg =
  | { t: "move"; col: number }
  | { t: "progress"; pct: number }
  | { t: "solve"; letters: string[] }
  | { t: "emote"; id: number }
  | { t: "rematch" }
  | { t: "leave" };

export type ServerMsg =
  | { t: "state"; view: TableView }
  | { t: "emote"; seat: 0 | 1; id: number }
  | { t: "wrong"; cells: number }
  | { t: "error"; error: "full" | "gone" | "bad" };

const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newCode(): string {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(b, (x) => CODE_CHARS[x % CODE_CHARS.length]).join("");
}
export const validCode = (c: string) => /^[A-HJ-NP-Z2-9]{6}$/.test(c);
