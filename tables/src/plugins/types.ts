/**
 * What a game needs to provide to be played at an online table. One file per game in this folder,
 * registered in ./index.ts. Plug-ins import the game's own engine from src/games, so the rules the
 * server checks are exactly the rules the browser plays by.
 */
import type { TableOptions } from "../../../src/games/shared/tableProtocol";
import type { Locale } from "../../../src/lib/i18n";

export type Rand = () => number;

/** What the table tells a turn game about itself. */
export type TableCtx = {
  /** Seats Hops plays right now (empty seats he filled, people who left). */
  bots: boolean[];
  /** Party rooms started with "Fill seats" off: seats nobody holds, which stay out of the game (no bot plays them). */
  absent?: boolean[];
  rand: Rand;
  /** The host's seat, or -1. */
  host: number;
  /** The table's options (see GameMeta.options). */
  options: TableOptions;
  locale: Locale;
  /** A private table (made by inviting someone), not a quick match with a stranger. */
  invite?: boolean;
  /** The players' names, per seat ("Hops" for his seats). */
  names?: string[];
  /** How well each seat's bot plays (0 Easy … 4 Hard; 2 = Medium, Hops himself): fillers by their badge's level. */
  band?: number[];
};

/** A bot's strength for one move, picked by the table from the seat's band (src/games/shared/persona.ts moveLevel). */
export type BotLevel = "easy" | "medium" | "hard";

/** Players take turns on one shared game. */
export interface TurnPlugin<S = unknown, M = unknown> {
  kind: "turn";
  /** A fresh game for `seats` players. `round` (1, 2, …) lets seats take turns going first. `ctx.prev` is
   *  the round before (null in the first), for games that carry something on (Hangman's word-setter). */
  init(seats: number, rand: Rand, round: number, ctx: TableCtx & { prev: S | null }): S;
  /** Seat to move, or null while everyone acts at once (e.g. placing ships). */
  turn(s: S): number | null;
  /** While turn is null: the seats that still have to act. */
  pending?(s: S): number[];
  /** Apply `m` for `seat` if it's legal; null if not. */
  move(s: S, seat: number, m: M, rand: Rand, ctx: TableCtx): S | null;
  /** Set once the game is decided. */
  result(s: S): { winner: number | "draw" } | null;
  /** The game as `seat` may see it (hide other seats' secrets here). */
  view(s: S, seat: number): unknown;
  /** Hops' move for `seat`: used for empty seats Hops fills, and for timeouts at bigger tables. */
  bot?(s: S, seat: number, rand: Rand, lv?: BotLevel): M | null;
  /** The seat to move is partway through a turn of several moves (Ludo: rolled, still has to pick a
   * token). When Hops plays a timed-out turn he keeps going until this is false. */
  midTurn?(s: S): boolean;
  /** Something a seat may do at any time while the round is on, not only on its turn (resign, offer a
   * draw). Null if it isn't allowed. `bots` says which seats Hops plays, so he can answer at once. */
  act?(s: S, seat: number, d: unknown, ctx: TableCtx): S | null;
  /** `seat` ran out of time. Return the game after it (e.g. the turn passes on), or null for the table's
   *  usual rule: Hops moves for them at a bigger table, a 2-player game is lost. */
  onTimeout?(s: S, seat: number, ctx: TableCtx): S | null;
  /** Games that score points (Hangman): the round's points per seat, added to the table score when the
   *  round ends, instead of one per round won. */
  points?(s: S): number[];
  /** Games with their own clocks (Chess): when the seat to move runs out of time (epoch ms), or null
   * for the table's normal turn limit. */
  deadline?(s: S): number | null;
  /** Seconds the current step may take, instead of the game's `turnS` (doubled while everyone acts at once): Toepen's
   *  "Next hand", which used to hold the whole table for a minute when one person didn't tap it. */
  waitS?(s: S): number | null;
}

export type RaceAct<P> = {
  /** This seat's new race state. */
  mine?: P;
  /** Sent back to this player only. */
  reply?: unknown;
  /** 0–100, shown to everyone. */
  pct?: number;
  /** Score races: this seat's score now. */
  score?: number;
  /** This seat has finished (solved it, or its game is over in a score race). */
  done?: boolean;
  /** "first" races: this seat can't finish any more (e.g. Word Guess out of rows). The others race on;
   *  if every seat is out, the round is a draw. */
  out?: boolean;
};

/** Everyone gets the same puzzle or deal; first to finish, or best score on the clock, wins. */
export interface RacePlugin<Sec = unknown, P = unknown> {
  kind: "race";
  /** `pub` goes to every player; `secret` (answers, solution) stays on the server. */
  setup(locale: Locale, rand: Rand): { pub: unknown; secret: Sec };
  /** Initial per-seat race state, if the game keeps one. */
  seat?(secret: Sec): P;
  /** A message from a player during the race. Return null to ignore it. `ms` is the time since the
   *  race started, for games that cap how fast a score can grow. */
  act(secret: Sec, mine: P | undefined, d: unknown, locale: Locale, ms: number): RaceAct<P> | null;
  /** What a seat sees of its own race state (defaults to the state itself). */
  view?(secret: Sec, mine: P): unknown;
  /** What everyone may see once the round is over (e.g. the Word Guess answer). */
  reveal?(secret: Sec): unknown;
}

/**
 * A real-time game (Ping Pong): the table runs `tick` `hz` times a second while the round is on, and
 * sends every seat `snap` after each tick. Player messages go to `input` and are not saved or
 * broadcast on their own (they arrive many times a second).
 */
export interface LivePlugin<S = unknown> {
  kind: "live";
  /** Ticks a second; 0 = no clock: the table steps the game only when a message comes in, and an idle
   *  table costs nothing (a snap of null then sends nothing to that seat). */
  hz: number;
  /** Clocked games: also step and send right away when a player's message comes in (at most every
   *  `instant` ms), so a button press doesn't wait for the next tick. */
  instant?: number;
  /** Clockless games: when the table should next wake the game (save what's waiting, a timer running out;
   *  epoch ms, 0 = now), or null. */
  flushAt?(s: S): number | null;
  /** `ctx` tells who Hops plays and the table's options (games that need them). */
  init(seats: number, rand: Rand, round: number, now: number, ctx?: TableCtx): S;
  /** A player's message; may return a reply for that player only (e.g. a clock-sync answer). */
  input(s: S, seat: number, d: unknown, now: number): unknown;
  /** Advance to `now`. Return true when something worth saving changed (a point, the end). */
  tick(s: S, now: number, rand: Rand, ctx?: TableCtx): boolean;
  snap(s: S, seat: number, now: number): unknown;
  result(s: S): { winner: number | "draw" } | null;
  /** What goes into the table view (score etc.), sent with the normal state messages. */
  view(s: S, seat: number): unknown;
  /** Games whose board the table writes itself, never the browser (Escape Room's fastest escapes): once a round has a
   *  result for it, its board (`mode`) and `score`; null before that and after `boarded`. The table writes it only when
   *  nobody at the table has a row on that board yet (a first try), then calls `boarded` with what happened. `key` names the round (a new round = a new key). */
  board?(s: S): { mode: string; score: number; key: number } | null;
  boarded?(s: S, how: "on" | "again" | "guest"): void;
  /** Messages that must go out at once, not with the next tick's snapshot (Air Hockey's rollback relays each
   *  player's inputs to the other the moment they arrive). Called after every player message and every tick. */
  drain?(s: S): { seat: number; d: unknown }[];
  /** Drop-in games (GameMeta.dropIn): a person just sat down in `seat` of the running round, taking it from Hops (a newcomer,
   *  or someone coming back). The seat is no longer in `ctx.bots` from now on. */
  seated?(s: S, seat: number): void;
}

export type Plugin = TurnPlugin<any, any> | RacePlugin<any, any> | LivePlugin<any>; // eslint-disable-line @typescript-eslint/no-explicit-any
