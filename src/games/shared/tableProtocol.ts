/**
 * Online tables: the messages the browser and the table server (tables/ Worker) send each other.
 * Imported by both sides, so keep it free of React and browser APIs.
 *
 * Two kinds of table:
 *  - "turn": players take turns on one shared game (4 in a Row, Chess, Ludo…). The server keeps the
 *    game state, checks every move and decides the result. Hidden information (ships, hands) stays
 *    on the server; each seat gets its own view.
 *  - "race": everyone gets the same puzzle or deal at the same moment. "first" races end when the
 *    first player finishes; "score" races run on a clock and the best score wins.
 *  - "live": a real-time game (Ping Pong). The table runs the game on a clock (`hz` times a second),
 *    sends each player a small "live" message every tick and judges every touch itself.
 */

import { coupleTableGames } from "../couples/tableMeta";
import type { Locale } from "../../lib/i18n";

export type TableKind = "turn" | "race" | "live";

/**
 * A setting the host picks when creating a private table ("Play a friend"), and may change between
 * games: one of a few fixed values. Quick-match tables always use `default`.
 */
export type OptionSpec = {
  values: readonly string[];
  /** Used at quick-match tables, and preselected on the invite screen unless `invite` says otherwise. */
  default: string;
  /** Preselected on the invite screen, when it differs from `default`. */
  invite?: string;
  /** The value is shown as it is (e.g. Chess "5+0") in the online bar and the invite preview. */
  tag?: boolean;
  /** The default for tables made from a page in this language (Crazy Eights: Mau Mau in German). */
  byLang?: Partial<Record<Locale, string>>;
  /** Values the table accepts but no picker offers (a map still in playtest); a choice with one value left isn't shown. */
  hidden?: readonly string[];
};
/** A table's chosen options: option key → value. */
export type TableOptions = Record<string, string>;

export type GameMeta = {
  kind: TableKind;
  /** Seats at the table. A table is created for `seats` players (Ludo can be 2–4). */
  seats: { min: number; max: number };
  /** Table sizes a host may pick, when not every size from min to max works (Chinese Checkers: 2, 3, 4 or 6). */
  sizes?: number[];
  /** Race: "first" to finish wins, or best "score" when the clock runs out. */
  race?: "first" | "score";
  /** Score races: how long the clock runs, seconds. */
  duration?: number;
  /** Quick match only pairs players reading the same language (word games). */
  byLocale?: boolean;
  /** Seconds per turn (turn games). Default TURN_S. */
  turnS?: number;
  /** Partnership game (Spades): seats across the table, i and i + 2, win together. `result` names
   *  either seat of the winning pair; the round counts as a win for both. */
  partners?: boolean;
  /** No quick match with strangers: the table is made by inviting someone (couples games). */
  friendsOnly?: boolean;
  /** Settings the host chooses for a private table (Chess: the time control). */
  options?: Record<string, OptionSpec>;
  /** Teams of two in seat order (seats 0+1, 2+3, …) while this option has this value (Rooftop Scramble Duos). */
  pairsWhen?: { key: string; value: string };
  /** Partners across the table (seats 0 + 2 against 1 + 3) when this option has this value (101 Okey's teams). */
  partnersWhen?: { key: string; value: string };
  /** People pick their own seat while the table waits, and the host can shuffle the seats (party games). */
  pickSeats?: boolean;
  /** Teams of this many in seat order, always (Goo Squad, Kite Fight: seats 0+1, 2+3, …). With pickSeats the waiting card
   *  shows the teams so people choose who they play with; a team short of people gets Hops. */
  squads?: number;
  /** Hops never takes an empty seat at the start: the table plays with the people at it (Mind Dial, Two Truths and a Lie). */
  noHops?: boolean;
  /** The option that, set to "1" on a private table, makes it a table for one (Escape Room's solo game): one seat, it starts
   *  as soon as its person sits down and stays open while their phone sleeps. */
  solo?: string;
  /**
   * io games (Goo Squad): a round runs on with Hops in every free seat, a person can take one of his seats in a running round
   * and gives it back when they leave, and the round only ends when the last person has left. Public rooms of these games are
   * found or opened by POST /rt/room (no quick match: you drop straight into a room near you).
   */
  dropIn?: boolean;
  /** Typed chat at its quick-match tables too (same filter, account and age gates, reports): Ludo, whose Play is a 4-seat quick table. */
  quickChat?: boolean;
  /** No typed chat at any of its tables, private ones included (Air Hockey, Shoaib 3 Dec 2026: reactions only). */
  noChat?: boolean;
};

/** Every game that can be played at an online table. */
export const TABLE_GAMES = {
  ...coupleTableGames,
  connect4: { kind: "turn", seats: { min: 2, max: 2 } },
  gomoku: { kind: "turn", seats: { min: 2, max: 2 } },
  isolation: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 40 },
  checkers: { kind: "turn", seats: { min: 2, max: 2 } },
  // time control "minutes+seconds per move"; quick match keeps 10+5
  chess: {
    kind: "turn",
    seats: { min: 2, max: 2 },
    turnS: 90,
    options: { tc: { values: ["1+0", "3+2", "5+0", "10+0", "10+5", "30+0"], default: "10+5", tag: true } },
  },
  // the full-grid crossword (29 Nov 2026): Challenge (own copies, first right grid wins) or Together (one shared grid)
  crossword: {
    kind: "live",
    seats: { min: 2, max: 2 },
    byLocale: true,
    friendsOnly: true,
    options: {
      mode: { values: ["challenge", "together"], default: "challenge" },
      diff: { values: ["easy", "medium", "hard"], default: "medium" },
      hops: { values: ["1", "0"], default: "1" },
    },
  },
  tictactoe: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 30 },
  reversi: { kind: "turn", seats: { min: 2, max: 2 } },
  wordguess: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  // Endless Lingle Challenge: the same words for both (the table keeps them and colours every guess); the longest run wins
  lingle: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 900, byLocale: true },
  wordsearch: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  scramble: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  groups: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  wordladder: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  // 2–6 people: one sets the word (the role moves round the table), the others take turns guessing on
  // one shared drawing. Quick-match tables get words from the game's lists, never typed by a stranger.
  hangman: {
    kind: "turn",
    seats: { min: 2, max: 6 },
    turnS: 30,
    byLocale: true,
    options: { words: { values: ["table", "host"], default: "table", invite: "host" } },
  },
  sudoku: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  minesweeper: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  nonograms: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  battleship: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 30 },
  dominoes: { kind: "turn", seats: { min: 2, max: 2 } },
  ludo: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 20, quickChat: true },
  watersort: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  jigsaw: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  "2048": { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 180 },
  spacerocks: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 180 },
  // Mini Golf party: up to 8 on the same hole at once on the 3D Lake Course (the table runs the physics)
  minigolf: {
    kind: "live",
    seats: { min: 2, max: 8 },
    options: { course: { values: ["lily", "neon", "canyon", "frost"], default: "lily", tag: true } },
  },
  brickbreaker: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 150 },
  pinball: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 180 },
  // a 60-second round, plus a second for the last hits to arrive
  whackamole: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 61 },
  // Apple Game: a 2-minute round on the same crate, plus a second for the last box to arrive
  applegame: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 121 },
  // Puddle to Sea: a fresh valley each, 3 minutes of rain, most drops wins (the table replays each log)
  puddle: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 181 },
  starseed: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 181 },
  candycounter: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 181 },
  lanternnight: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 181 },
  // Reaction Time: five signals at fixed moments (at most ~35 s), then a second for the last tap to arrive
  reaction: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 37 },
  // Typing: the same three sentences, first to finish; only people reading the same language are paired
  typing: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  // Maze: the same Normal maze for both, first through the moon gate wins
  maze: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  arrowwords: { kind: "race", seats: { min: 2, max: 2 }, race: "first", byLocale: true },
  // Dirt Flip: the same Pine Ridge level for both, the table replays each run from its keys, first over the line wins
  dirtflip: { kind: "race", seats: { min: 2, max: 2 }, race: "first" },
  // Yut Nori: 2–4 seats, the table throws the sticks
  // Karuta: two people, the table reads the poems and judges who touched the card first (Hops plays an empty seat)
  karuta: { kind: "live", seats: { min: 2, max: 2 } },
  // Spot the Difference: 2–4 people on one picture, the table judges every tap; Hops finds one now and then in an empty seat
  spotdiff: { kind: "live", seats: { min: 2, max: 4 } },
  hidden: { kind: "live", seats: { min: 2, max: 4 } },
  goose: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  yutnori: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 25, options: { pieces: { values: ["4", "2"], default: "4", tag: true }, backdo: { values: ["on", "off"], default: "on" } } },
  // Janggi (Korean chess): 1v1, a minute a move
  janggi: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 60 },
  go: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 45, options: { size: { values: ["9", "13", "19"], default: "9", tag: true } } },
  // Word Chain: 2–4 people in the table's language (quick match pairs the same language), 15 s a word, last one standing wins
  wordchain: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 15, byLocale: true },
  // Word Tiles: 2–4 people, 90 s a turn (running out passes the turn), the table holds the bag and the racks
  wordtiles: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 90, byLocale: true },
  // Stop! (categories): 2–8 people write at once in the table's language; the table keeps the words hidden until the pens are down
  stop: { kind: "live", seats: { min: 2, max: 8 }, byLocale: true, options: { length: { values: ["3", "5"], default: "3", tag: true } } },
  // Color by Number: 2–4 paint one picture together (co-op, nobody wins); Hops paints a patch now and then in an empty seat
  colorbynumber: { kind: "live", seats: { min: 2, max: 4 }, options: { diff: { values: ["easy", "medium", "hard"], default: "medium", tag: true } } },
  // Football Grid: a 1v1 match of names; the table judges every name against the player list
  footballgrid: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 25 },
  guessfootballer: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 300 },
  goalkeeper: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 360 },
  footballbingo: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 420 },
  footballquiz: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 180 },
  gkquiz: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 200 },
  colorlines: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 900 },
  // Shogi: 1v1, a minute a move (resigning is an act)
  shogi: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 60 },
  // Koi-Koi: 1v1, a match of 3 / 6 / 12 months (the table hides the other hand and the pile)
  // Daifugō / President: 2–4 people (Hops plays the other seats of the four), a match of 3 or 5 games
  daifugo: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30, options: { length: { values: ["3", "5"], default: "5", tag: true } } },
  // French Tarot: 2–5 people (a table of two plays the three-player game with Hops), a match of 3 / 5 / 10 deals
  tarot: { kind: "turn", seats: { min: 2, max: 5 }, turnS: 40, options: { deals: { values: ["3", "5", "10"], default: "5", tag: true } } },
  koikoi: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 40, options: { length: { values: ["3", "6", "12"], default: "6", tag: true } } },
  // Penalty Shootout: 1v1, both choose at once (shot vs dive) with a ~12 s clock (a pending turn gets twice turnS), the table judges with the engine
  penalty: { kind: "live", seats: { min: 2, max: 2 } },
  // Street Football (playtest): the host's page runs the match, the table relays; friends only (Hops can't take an online seat)
  streetfootball: { kind: "live", seats: { min: 2, max: 2 }, friendsOnly: true, noHops: true },
  dinorun: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 180 },
  pingpong: { kind: "live", seats: { min: 2, max: 2 } },
  airhockey: { kind: "live", seats: { min: 2, max: 2 }, noChat: true, options: { to: { values: ["5", "7", "10"], default: "7", tag: true } } },
  tabletennis: { kind: "live", seats: { min: 2, max: 2 } },
  // up to 8 cars; Hops drives the empty seats
  // Rooftop Scramble party: up to 8 runners, Duos (teams of two) or every runner for themselves; seats picked
  rooftop: {
    kind: "live",
    seats: { min: 2, max: 8 },
    friendsOnly: true,
    pickSeats: true,
    pairsWhen: { key: "mode", value: "duos" },
    options: { mode: { values: ["duos", "solo"], default: "duos", tag: true }, map: { values: ["day", "harbour"], default: "day" } },
  },
  drift: { kind: "live", seats: { min: 2, max: 8 }, options: { circuit: { values: ["midnight", "sakura"], default: "midnight", tag: true } } },
  // Ragdoll Ruckus: 1v1, the table runs the fight; the host picks the stage and weapons
  stickragdoll: { kind: "live", seats: { min: 2, max: 2 }, options: { stage: { values: ["street", "garden", "dusk", "moon"], default: "street", tag: true }, weapons: { values: ["on", "off"], default: "on" } } },
  crazyeights: {
    kind: "turn",
    seats: { min: 2, max: 4 },
    turnS: 30,
    options: { rules: { values: ["classic", "action", "maumau", "makao"], default: "classic", tag: true, byLang: { es: "action", pt: "action", tr: "action", fr: "action", it: "action", de: "maumau", pl: "makao", nl: "action", sv: "classic" } } },
  },
  mancala: { kind: "turn", seats: { min: 2, max: 2 } },
  // 2–4 people; bots play the hands nobody sits at
  hearts: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  spades: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30, partners: true },
  belote: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30, partners: true },
  toepen: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30, options: { limit: { values: ["10", "15"], default: "10", tag: true } } },
  plump: {
    kind: "turn",
    seats: { min: 2, max: 4 },
    turnS: 30,
    options: {
      rules: { values: ["ohhell", "plump", "boeren"], default: "ohhell", tag: true, byLang: { sv: "plump", nl: "boeren" } },
      length: { values: ["10", "19"], default: "10" },
    },
  },
  klaverjassen: {
    kind: "turn",
    seats: { min: 2, max: 4 },
    turnS: 30,
    partners: true,
    options: { rules: { values: ["rotterdam", "amsterdam"], default: "rotterdam", tag: true }, deals: { values: ["8", "16"], default: "8", tag: true } },
  },
  // 2, 3, 4 or 6 marble camps; Hops' pond friends play the camps nobody sits at
  chinesecheckers: { kind: "turn", seats: { min: 2, max: 6 }, sizes: [2, 3, 4, 6], turnS: 30 },
  batak: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  farkle: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  // 2–4 people; Hops' pond friends play the racks nobody sits at
  okey: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 35 },
  okey101: {
    kind: "turn",
    seats: { min: 2, max: 4 },
    turnS: 75,
    partnersWhen: { key: "rules", value: "teams" },
    options: { rules: { values: ["solo", "teams"], default: "solo", tag: true }, length: { values: ["3", "5", "11"], default: "5", tag: true } },
  },
  // one round is a match to 3 points; a turn is the roll and the whole move
  backgammon: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 60 },
  // one shot per move; the table plays it with the browsers' engine (tables/src/plugins/pool.ts)
  pool: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 60 },
  // 2–4 people; a turn is up to three rolls and a score
  yatzy: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  // 2–4 people on the 5×5 grid; Hops' pond friends play the seats nobody sits at. A turn is one line.
  // the grid is picked on the start screen; Play's quick tables match people who picked the same grid and seats
  dotsandboxes: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30, options: { size: { values: ["3", "5", "7"], default: "5", tag: true } } },
  morris: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 30 },
  // one round is a match to 15 (quick match) or 30; a turn is one card, call or answer
  truco: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 30, options: { points: { values: ["15", "30"], default: "15", tag: true } } },
  // one round is a game to 121; both pick their crib cards at the same time
  cribbage: { kind: "turn", seats: { min: 2, max: 2 }, turnS: 30 },
  // 2–4 people; a turn is one card, so the clock is short
  memory: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  // partners across the table; bots play the hands nobody sits at
  pinochle: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30, partners: true },
  // 2 people, or 4 in partners (0 + 2 against 1 + 3); a turn is several moves, so the clock is longer
  burraco: { kind: "turn", seats: { min: 2, max: 4 }, sizes: [2, 4], turnS: 45, partners: true },
  // 2–4 people, one at a time; a turn is several moves, so the clock is longer
  scala40: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 45 },
  machiavelli: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 90 },
  // 2 people, or 4 in partners (0 + 2 against 1 + 3); one card per turn
  briscola: { kind: "turn", seats: { min: 2, max: 4 }, sizes: [2, 4], turnS: 30, partners: true },
  scopa: { kind: "turn", seats: { min: 2, max: 4 }, sizes: [2, 4], turnS: 30, partners: true },
  tressette: { kind: "turn", seats: { min: 2, max: 4 }, sizes: [2, 4], turnS: 30, partners: true },
  // Bingo: 2–8 cards, the table calls the balls and checks every claim; Hops plays the empty seats
  bingo: {
    kind: "live",
    seats: { min: 2, max: 8 },
    options: {
      style: { values: ["75", "90"], default: "90", tag: true, byLang: { en: "75", pt: "75" } },
      pace: { values: ["slow", "normal", "fast"], default: "normal" },
    },
  },
  // Christmas Quiz: 2–8 people answer the same question at once (texts in each player's own language). Option host "1"
  // (Host for a group, 5 Dec 2026): seat 0 is a big screen that shows the questions and runs the quiz; the others answer
  // on their phones. Never offered on the invite card: the game's own Host for a group makes that table.
  xmasquiz: {
    kind: "turn",
    seats: { min: 2, max: 8 },
    turnS: 25,
    options: {
      pack: { values: ["mix", "general", "movies", "songs", "riddles", "emoji", "newyear"], default: "mix" },
      rounds: { values: ["10", "15", "20"], default: "10" },
      host: { values: ["0", "1"], default: "0", hidden: ["1"] },
    },
  },
  // Mind Dial: 2 to 8 friends by invite (players type clues, so never with strangers)
  minddial: {
    kind: "turn",
    seats: { min: 2, max: 8 },
    turnS: 150,
    friendsOnly: true,
    noHops: true,
    options: { cards: { values: ["6", "10"], default: "10" } },
  },
  // Two Truths and a Lie: 2 to 8 friends by invite (players write about themselves, so never with strangers)
  // Escape room for two: two people, two rooms, one shared case; friends only (Shoaib, 5 Dec 2026: an open challenge
  // for a partner game did nothing, so it's gone with Quick match; the case files' "Play with a friend" opens the table).
  // The engine still refuses free text at a quick-match table (`q`), should one ever be made again.
  // `solo` "1": a private table for one person who plays both rooms (never offered in the invite card: `hidden`)
  escaperoom: {
    kind: "live",
    seats: { min: 2, max: 2 },
    friendsOnly: true,
    noHops: true,
    solo: "solo",
    options: { case: { values: ["clockmaker", "sleeper", "suite", "gallery"], default: "clockmaker" }, solo: { values: ["0", "1"], default: "0", hidden: ["1"] } },
  },
  twotruths: {
    kind: "turn",
    seats: { min: 2, max: 8 },
    turnS: 240,
    friendsOnly: true,
    noHops: true,
    options: { pack: { values: ["tt_us", "tt_know", "tt_child", "tt_travel", "tt_party"], default: "tt_us" }, tells: { values: ["1", "2", "3"], default: "2" } },
  },
  // Love Tester: two people tap to the same beat on their own phones; the table only sets the start time
  lovetester: {
    kind: "turn",
    seats: { min: 2, max: 2 },
    turnS: 120,
    friendsOnly: true,
    options: { track: { values: ["slow", "pop", "speed"], default: "slow" } },
  },
  // two people, invited by link; both answer at the same time, so the clock is relaxed
  thisorthat: {
    kind: "turn",
    seats: { min: 2, max: 2 },
    turnS: 120,
    friendsOnly: true,
    options: {
      pack: { values: ["mix", "everyday", "date", "travel", "food", "dreams"], default: "mix" },
      rounds: { values: ["8", "12"], default: "8" },
    },
  },
  // 2–4 people, one round each on tiles 1–9; a move is one roll or one set of tiles
  shutthebox: { kind: "turn", seats: { min: 2, max: 4 }, turnS: 30 },
  // two people painting one canvas at the same time, invited by link; nobody wins
  drawtogether: { kind: "live", seats: { min: 2, max: 2 }, friendsOnly: true },
  // Heartstring: two people, one lantern each on their own device, invited by link; the host picks the first level
  heartstring: {
    kind: "live",
    seats: { min: 2, max: 2 },
    friendsOnly: true,
    options: { level: { values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "25", "37"], default: "1" } },
  },
  // Cinder Cove: two people, Wick and Drip, one each on their own device; friends by invite or strangers by quick match (Hops can't
  // play a platformer partner, so he never sits in); either of you opens levels from the strip under the game
  cindercove: { kind: "live", seats: { min: 2, max: 2 }, noHops: true },
  // Scribble Scuffle: 2–6 doodles; everyone draws at once, the table runs the fight; Hops' seats get shape-named doodles
  scribble: { kind: "live", seats: { min: 2, max: 6 } },
  // Armory Range Challenge: the same crew and loaner gun for both, most points in 2 minutes (kills, headshots, a clear bonus)
  armory: { kind: "race", seats: { min: 2, max: 2 }, race: "score", duration: 150 },
  // mode "race" (each their own castle, same endless waves) is opened from the game's Race card, never picked on the invite card
  towerdefense: { kind: "live", seats: { min: 2, max: 2 }, noHops: true, options: { mode: { values: ["together", "race"], default: "together", hidden: ["race"] } } },
  // Huddle Up: 2–8 friends, one each; Hops can't play it, so a table plays with the people at it
  huddleup: { kind: "live", seats: { min: 2, max: 8 }, noHops: true },
  // Goo Squad party rooms: up to 16 people in squads of two (seats 0+1, 2+3 …), Hops fills every empty seat; the room never ends
  goosquad: { kind: "live", seats: { min: 2, max: 16 }, friendsOnly: true, pickSeats: true, squads: 2, dropIn: true },
  // Kite Fight party rooms: up to 16 people in squads of two (seats 0+1, 2+3 …), Hops flies every empty seat; the sky never closes
  kitefight: { kind: "live", seats: { min: 2, max: 16 }, friendsOnly: true, pickSeats: true, squads: 2, dropIn: true },
  // Firefly Choir party rooms: up to 16 people, every choir for itself, Hops sings every empty seat; the garden never closes
  dominorush: { kind: "live", seats: { min: 2, max: 16 }, friendsOnly: true, pickSeats: true, dropIn: true },
  shadowtag: { kind: "live", seats: { min: 2, max: 16 }, friendsOnly: true, pickSeats: true, dropIn: true },
  fireflychoir: { kind: "live", seats: { min: 2, max: 16 }, friendsOnly: true, pickSeats: true, dropIn: true },
  // Three-Legged Dash: 2–8 people, two to a pair, one runner each on their own device; Hops runs the empty seats (a whole
  // pair, or the partner of someone who came alone)
  threelegged: { kind: "live", seats: { min: 2, max: 8 } },
  // Seesaw: two people, one friend each on their own device, invited by link; the host picks the world to start in
  seesaw: {
    kind: "live",
    seats: { min: 2, max: 2 },
    friendsOnly: true,
    options: { world: { values: ["1", "2", "3"], default: "1" } },
  },
  // Duet Rhythm: two people, one part each on their own device, invited by link; the host picks the song and difficulty
  duet: {
    kind: "live",
    seats: { min: 2, max: 2 },
    friendsOnly: true,
    options: {
      song: { values: Array.from({ length: 24 }, (_, i) => String(i + 1)), default: "1" },
      diff: { values: ["easy", "medium", "hard"], default: "medium" },
    },
  },
  // 2–8 friends take turns drawing while the others type guesses; invited by link (typed guesses are shown to everyone)
  hopsketch: {
    kind: "live",
    seats: { min: 2, max: 8 },
    friendsOnly: true,
    options: { laps: { values: ["1", "2", "3"], default: "2", tag: true }, secs: { values: ["60", "80", "100"], default: "80", tag: true }, theme: { values: ["all", "xmas"], default: "all" } },
  },
} satisfies Record<string, GameMeta>;

export type TableGame = keyof typeof TABLE_GAMES;
export const isTableGame = (g: string): g is TableGame => Object.prototype.hasOwnProperty.call(TABLE_GAMES, g);
export const metaOf = (g: TableGame): GameMeta => TABLE_GAMES[g];
/** A party room (the io games): no seat count up front. The host opens a room for up to `seats.max`, people press Ready,
 *  the host starts whenever they like (with "Fill seats" on, bots make the room busy), and the link keeps working while the
 *  room runs, so friends who come late or drop out get in. */
export const isPartyRoom = (g: TableGame): boolean => !!metaOf(g).dropIn;
/** The host's seat in a view (older tables without `host`: the first person). */
export const hostOf = (v: TableView) => (typeof v.host === "number" ? v.host : v.seats.findIndex((p) => p && !p.bot));
/**
 * Can Hops take an empty seat in this game? Not in two-seat invite-only games (the table only starts once the friend
 * is in, so there is never a seat for him) and not where the game says so (`noHops`).
 */
export const hopsCanFill = (g: TableGame): boolean => {
  const m = metaOf(g);
  return !m.noHops && !(m.friendsOnly && m.seats.max <= 2);
};
/** Does a round won by `winner` count as won for `seat`? (Partners across the table win together.) */
export const wonBy = (g: TableGame, winner: number | "draw" | null, seat: number, options?: TableOptions) => {
  if (typeof winner !== "number") return false;
  if (winner === seat) return true;
  const m = metaOf(g);
  if ((m.partners || (m.partnersWhen && options?.[m.partnersWhen.key] === m.partnersWhen.value)) && winner % 2 === seat % 2) return true;
  // teams of two in seat order (0+1, 2+3…)
  return !!m.pairsWhen && options?.[m.pairsWhen.key] === m.pairsWhen.value && Math.floor(winner / 2) === Math.floor(seat / 2);
};

/** The options a table starts with: every option's default (quick match), or the invite preselection. */
export function defaultOptions(g: TableGame, invite = false, locale?: Locale): TableOptions {
  const o: TableOptions = {};
  for (const [k, spec] of Object.entries(metaOf(g).options ?? {})) o[k] = (invite && spec.invite) || (locale && spec.byLang?.[locale]) || spec.default;
  return o;
}

/**
 * Options sent by a browser, checked against the game's: unknown keys or values make the whole set
 * invalid (null). Keys left out keep their value from `base` (or the default).
 */
export function checkOptions(g: TableGame, raw: unknown, base?: TableOptions): TableOptions | null {
  const specs = metaOf(g).options ?? {};
  const out: TableOptions = { ...defaultOptions(g), ...(base ?? {}) };
  if (raw === undefined || raw === null) return out;
  if (typeof raw !== "object" || Array.isArray(raw)) return null;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const spec = Object.prototype.hasOwnProperty.call(specs, k) ? specs[k] : undefined;
    if (!spec || typeof v !== "string" || !spec.values.includes(v)) return null;
    out[k] = v;
  }
  return out;
}

/** Chess time control "5+2" → base and increment in ms. */
export function parseTc(tc: string | undefined): { base: number; inc: number } {
  const m = /^(\d{1,3})\+(\d{1,2})$/.exec(tc ?? "");
  return m ? { base: Number(m[1]) * 60_000, inc: Number(m[2]) * 1000 } : { base: 10 * 60_000, inc: 5000 };
}

/** Seconds a quick-match player waits for someone before Hops takes the seat. */
export const WAIT_FOR_PLAYER_S = 20;
/** Seconds a quick-match player who switched "Hops fills empty seats" off keeps looking for a real person. */
export const LONG_WAIT_S = 60;
/** Seconds a player has for one turn in a board game. */
export const TURN_S = 45;
/** Seconds a disconnected player has to come back before the game is theirs to lose. */
export const AWAY_S = 30;
/** Seconds of countdown before a race starts. */
export const COUNTDOWN_S = 3;
/** How many preset emotes there are (labels live in onlineStrings). */
export const EMOTES = 10;
/** Level a player needs for each emote: the first six are free, the last four unlock with levels (rewards, 15 Nov 2026). */
export const EMOTE_LEVELS = [0, 0, 0, 0, 0, 0, 5, 8, 12, 16];

export type SeatInfo = {
  /** The person's user id (people only), so Together can send them a rematch request. */
  id?: string;
  name: string;
  hat: string;
  level: number;
  /** false while the player's connection is lost. */
  here: boolean;
  /** Hops is playing this seat (an empty seat filled when the game started, or a player who left). */
  bot?: boolean;
  /** The player's country (two letters, from their connection), shown as a small flag beside the name. */
  cc?: string;
  /** Turns in a row this player let run out; in a 2-player game Hops covered the first, a second loses. */
  missed?: number;
  /** Party rooms (io games), before the start: this person pressed Ready. */
  ready?: boolean;
};

export type RaceView = {
  mode: "first" | "score";
  /** What the race hands every player: a seed, or a puzzle without its answers. */
  pub: unknown;
  /** This seat's own race state, when the game keeps one on the server (e.g. Word Guess rows). */
  mine?: unknown;
  /** 0–100 per seat. */
  progress: number[];
  /** Score per seat (score races), or null. */
  scores: (number | null)[];
  /** Finish time in ms per seat ("first" races), or null. */
  times: (number | null)[];
  /** Seats that can't finish any more ("first" races, e.g. Word Guess out of rows). */
  out?: boolean[];
  /** Once the round is over: what the game reveals to everyone (e.g. the Word Guess answer). */
  reveal?: unknown;
  startsAt: number;
  /** Score races: when the clock stops. */
  endsAt: number | null;
};

export type TableView = {
  code: string;
  game: TableGame;
  /** Which seat this browser holds. */
  you: number;
  /** Seats at this table (2 for most games, up to 4 for Ludo, 6 for Chinese Checkers). */
  size: number;
  seats: (SeatInfo | null)[];
  status: "waiting" | "playing" | "over";
  round: number;
  /** Rounds won so far at this table, per seat. */
  score: number[];
  /** Winning seat, or "draw". Set when status is "over". */
  winner: number | "draw" | null;
  reason: "win" | "draw" | "solved" | "score" | "timeout" | "left" | null;
  rematch: boolean[];
  /** The host's seat (-1 if nobody can be host): starts a bigger table early, picks the options between
   *  games and can hand the role to someone else. The table's creator to begin with; when the host
   *  leaves, the next person round the table. */
  host: number;
  /** The table's options (Chess time control, who sets the Hangman words). */
  options: TableOptions;
  /** A private table ("Play a friend"): only these let the host change the options. */
  invite: boolean;
  /** Server clock (ms) when the view was sent, for countdowns. */
  now: number;
  /** Turn games: whose turn it is (null when both act at once, e.g. placing ships). */
  turn?: number | null;
  turnEnds?: number | null;
  /** Turn games: the game as this seat may see it (the plug-in's view). */
  g?: unknown;
  race?: RaceView;
  /** Private tables: whether you may type (absent at quick-match tables: emotes only). */
  chat?: ChatGate;
  /** Party rooms started with "Fill seats" off: only the people in the room play (absent = filled). */
  fill?: false;
};

export type ClientMsg =
  | { t: "move"; m: unknown }
  | { t: "race"; d: unknown }
  /** Turn games: something a seat may do at any time while the round is on (resign, offer a draw). */
  | { t: "act"; d: unknown }
  /** Host: start a bigger table now (Hops fills the empty seats, or with `fill: false` the table shrinks to the
   *  people at it), or the next round without waiting for everyone. */
  | { t: "start"; fill?: boolean }
  /** Party rooms (io games), before the start: Ready, or not ready after all. */
  | { t: "ready"; on: boolean }
  /** Host: hand the host role to another person's seat. */
  | { t: "host"; seat: number }
  /** Host, between games at a private table: change the options for the next round. */
  | { t: "options"; o: TableOptions }
  | { t: "emote"; id: number }
  | { t: "rematch" }
  | { t: "leave" }
  /** Live games: input for the game's clock (paddle positions, clock sync). */
  | { t: "live"; d: unknown }
  /** Party tables (pickSeats), before a round: move to another seat (an empty one, or swap with Hops'). */
  | { t: "seat"; seat: number }
  /** Party tables, host, before a round: shuffle who sits where (and so the teams). */
  | { t: "shuffle" }
  /** Private tables: a typed message (signed-up players with 3 online games; see TableView.chat). */
  | { t: "chat"; text: string; team?: boolean }
  /** io games: a quick line (a fixed phrase, `QUICK_LINES` per game, shown in each reader's own language). Every room,
   *  public ones too: like emotes, nothing typed. */
  | { t: "quick"; q: number }
  /** Report a person at the table to the moderators (a copy of the chat goes with it). */
  | { t: "report"; seat: number; reason: string };

/** One chat line at a private table. */
export type ChatItem = {
  id: number;
  seat: number;
  name: string;
  text: string;
  at: number;
  /** Squad games (`squads`): a line only that squad sees (its index, seat / squads). */
  team?: number;
  /** A quick line (io games): its index; `text` is empty, each page shows it in its own language. Local only. */
  q?: number;
};

/** Quick lines per io game (Shoaib approved the "io games: players and chat inside the frame" canvas, 2 Dec 2026). */
export const QUICK_LINES = 4;

/** Longest chat message (characters). */
export const CHAT_MAX = 200;

/**
 * Whether this seat may type at a private table (quick-match tables have no typed chat, only emotes).
 * `guest`: no account yet (sign up to chat); `new`: fewer than 3 online games finished (`games` so far);
 * `muted`: a mute or ban until `until` (s; a held mute waits for a moderator), with the step's `action` id for an appeal.
 */
export type ChatGate = { can: "ok" | "guest" | "new" | "muted" | "age" | "young"; games?: number; until?: number; reason?: string; action?: number };

/** Why a message or report didn't go through, or that a report did. */
export type ChatNote =
  | { k: "blocked"; why: "rude" | "safety" }
  | { k: "slow" | "again" | "long" | "reported" | "dupe" | "limit" }
  | { k: "muted"; until: number; reason: string; action: number };

export type ServerMsg =
  | { t: "state"; view: TableView }
  | { t: "emote"; seat: number; id: number }
  | { t: "quick"; seat: number; q: number }
  /** A reply meant only for this player (e.g. "3 letters are wrong", Word Guess marks). */
  | { t: "reply"; d: unknown }
  /** `self`: the same account is already at this waiting table on another device or tab (the code is for a friend). */
  | { t: "error"; error: "full" | "started" | "gone" | "bad" | "self" }
  /** Someone left the table. `back: "code"`: the table's code still brings them back (private tables). */
  | { t: "left"; name: string; back: "code" | null }
  /** Someone who left (or dropped off) is back in their seat. */
  | { t: "back"; name: string }
  /** Live games: the game's state at this tick (or a clock-sync answer). */
  | { t: "live"; d: unknown }
  /** A chat line at a private table, and the last lines when you sit down. */
  | { t: "chat"; m: ChatItem }
  | { t: "chatlog"; items: ChatItem[] }
  /** Only to the sender: a message that wasn't sent, a mute, or a report received. */
  | { t: "chatnote"; n: ChatNote };

const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newCode(): string {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(b, (x) => CODE_CHARS[x % CODE_CHARS.length]).join("");
}
export const validCode = (c: string) => /^[A-HJ-NP-Z2-9]{6}$/.test(c);

/**
 * A code as someone typed it ("k7q m2x", "K7Q-M2X") → "K7QM2X". Codes never use 0, O, 1, I or L,
 * so a code with one of those fails validCode and gets a friendly "check the code" message.
 */
export const cleanCode = (input: string) => input.toUpperCase().replace(/[^A-Z0-9]/g, "");
/** "K7QM2X" → "K7Q M2X": easier to read out loud and to copy by eye. */
export const showCode = (c: string) => (c.length === 6 ? `${c.slice(0, 3)} ${c.slice(3)}` : c);

/** A private table made for one person (`GameMeta.solo`). */
export const soloTable = (g: TableGame, invite: boolean, options: TableOptions | null | undefined) => {
  const k = metaOf(g).solo;
  return !!(k && invite && options?.[k] === "1");
};
