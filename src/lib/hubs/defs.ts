import type { HubLink } from "./registry";

/**
 * The hub and category pages' shape (5 Dec 2026, Shoaib approved the 21 boards of "GameLake hub and category pages"). Every page
 * has the same parts: title and chips, the cover wall, one card, its own special sections, Keep exploring, More, and the long copy
 * with its guides. This file says which games and sections each page has; the words for each language are in
 * src/content/hubs/<hub>/<locale>.ts (same order as the arrays here).
 */
export type HubId = "quiz" | "football" | "cards" | "puzzle" | "multi" | "solitaire" | "sports";

/** a section's shape; its words come from the page's text in the same position */
export type Section =
  /** a card of games with one line each and a button (Play / Invite / Challenge); `clock` = "new in hh:mm:ss" to local midnight */
  | { type: "today"; games: string[]; btn: "play" | "invite" | "challenge"; clock?: boolean; cols?: number }
  /** today's dailies as ticks (done today) with the clock */
  | { type: "strip"; games: string[] }
  /** big cards that each show three covers fanned out and lead to another page or game */
  | { type: "fans"; items: { to?: HubLink; game?: string; covers: string[]; color: string }[]; cols?: number }
  /** games people are waiting in: Take it starts at once (an open challenge), else it posts one (live in the browser) */
  | { type: "looking"; games: string[] }
  /** how hard: the solitaire games and their variation pages, a small picture and 1–3 dots each */
  | { type: "levels"; items: { game?: string; variant?: string; art: "t1" | "t3" | "s1" | "s2" | "s4" | "fc"; dots: 1 | 2 | 3 }[] }
  /** a row of tiles: a cover, a title and a line (scrolls sideways on phones) */
  | { type: "tiles"; games: string[] }
  /** two big cards, each a mood with four covers ("Switch your brain on" / "Switch it off") */
  | { type: "moods"; items: { games: string[]; tone: "on" | "off" }[] }
  /** card games from around the world: a cover, the country's flag, its name, the game and a line */
  | { type: "world"; items: { game: string; flag: string }[] };

export type HubDef = {
  id: HubId;
  /** every game the wall shows, before ordering (admin pins first, then this week's most played) */
  games: string[];
  /** the chips after "All": each picks some of the wall's games ("daily" = its daily games, "online" = the ones you can play online) */
  chips: (string[] | "daily" | "online")[];
  /** what the line under a cover says: the game's genre, or how many can play */
  caption: "genre" | "seats";
  card: Section;
  special: Section[];
  keep: HubLink[];
  more: string[];
  /** the page's two backdrop glows */
  glow: [string, string];
};

const SOLO = ["solitaire", "spider", "freecell", "pyramid", "golf", "tripeaks"];
const TRICKS = ["hearts", "spades", "belote", "klaverjassen", "toepen", "plump", "batak", "pinochle", "briscola", "tarot"];
const RUMMY = ["burraco", "scala40", "machiavelli", "okey101"];
const FOR_TWO = ["cribbage", "scopa", "briscola", "koikoi", "karuta", "tressette", "truco"];
const WORLD = ["tarot", "belote", "klaverjassen", "toepen", "plump", "batak", "burraco", "scala40", "briscola", "tressette", "truco", "daifugo", "koikoi", "karuta", "scopa", "machiavelli"];

export const HUBS: Record<HubId, HubDef> = {} as Record<HubId, HubDef>;
Object.assign(HUBS, {
  quiz: {
    id: "quiz",
    games: ["gkquiz", "flags", "mapquiz", "footballquiz", "guessfootballer", "xmasquiz", "footballgrid", "footballbingo"],
    chips: [
      "daily",
      ["gkquiz", "xmasquiz"],
      ["flags", "mapquiz"],
      ["footballquiz", "guessfootballer", "footballgrid", "footballbingo"],
      ["xmasquiz", "gkquiz"],
    ],
    caption: "genre",
    card: { type: "today", games: ["gkquiz", "flags", "mapquiz", "footballquiz", "guessfootballer", "footballgrid", "footballbingo", "xmasquiz"], btn: "play", clock: true },
    special: [],
    keep: ["football", "word", "puzzle", "friends"],
    more: ["hangman", "wordsearch", "stop", "hopsketch", "crossword", "wordguess", "penalty", "streetfootball"],
    glow: ["rgba(229,143,208,.14)", "rgba(124,140,255,.12)"],
  },
  football: {
    id: "football",
    games: ["penalty", "streetfootball", "goalkeeper", "footballgrid", "guessfootballer", "footballbingo", "footballquiz"],
    chips: [
      ["penalty", "streetfootball", "goalkeeper"],
      ["footballgrid", "guessfootballer", "footballbingo", "footballquiz"],
      "daily",
      "online",
    ],
    caption: "genre",
    card: { type: "today", games: ["guessfootballer", "footballgrid", "footballbingo", "footballquiz", "goalkeeper"], btn: "play", clock: true, cols: 3 },
    special: [],
    keep: ["quiz", "two", "arcade", "friends"],
    more: ["tabletennis", "airhockey", "pingpong", "pool", "minigolf", "dirtflip", "drift", "gkquiz"],
    glow: ["rgba(62,207,142,.16)", "rgba(124,196,255,.12)"],
  },
  cards: {
    id: "cards",
    games: [
      "solitaire", "spider", "freecell", "hearts", "spades", "scopa", "cribbage", "tripeaks", "pyramid", "koikoi", "crazyeights", "belote",
      "golf", "tarot", "klaverjassen", "toepen", "plump", "batak", "pinochle", "briscola", "burraco", "scala40", "machiavelli", "tressette", "truco", "daifugo", "karuta",
    ],
    chips: [SOLO, FOR_TWO, TRICKS, RUMMY, WORLD, "daily"],
    caption: "genre",
    card: { type: "today", games: ["solitaire", "spider", "freecell", "tripeaks", "pyramid", "golf"], btn: "play", clock: true, cols: 3 },
    special: [
      {
        type: "world",
        items: [
          { game: "tarot", flag: "fr" },
          { game: "klaverjassen", flag: "nl" },
          { game: "plump", flag: "se" },
          { game: "batak", flag: "tr" },
          { game: "burraco", flag: "it" },
          { game: "truco", flag: "es" },
          { game: "daifugo", flag: "jp" },
        ],
      },
    ],
    keep: ["two", "board", "puzzle", "daily"],
    more: ["mahjong", "chess", "ludo", "sudoku", "2048", "battleship", "dotsandboxes", "connect4"],
    glow: ["rgba(30,140,90,.18)", "rgba(230,190,110,.10)"],
  },
  puzzle: {
    id: "puzzle",
    games: [
      "sudoku", "minesweeper", "2048", "jigsaw", "blockpuzzle", "watersort", "mahjong", "nonograms", "starbattle", "fruitmerge", "colorbynumber", "spotdiff",
      "hidden", "tangram", "applegame", "colorlines", "maze", "rivercrossing", "memory", "escaperoom", "flags", "mapquiz",
    ],
    chips: [
      ["sudoku", "minesweeper", "nonograms", "starbattle", "maze", "rivercrossing", "escaperoom"],
      ["2048", "blockpuzzle", "fruitmerge", "applegame", "colorlines", "mahjong", "tangram"],
      ["jigsaw", "watersort", "colorbynumber", "spotdiff", "hidden", "memory", "maze"],
      ["sudoku", "nonograms", "starbattle", "memory", "2048", "minesweeper", "flags", "mapquiz"],
      "daily",
    ],
    caption: "genre",
    card: { type: "today", games: ["sudoku", "minesweeper", "nonograms", "mahjong", "jigsaw", "watersort"], btn: "play", clock: true, cols: 3 },
    special: [
      {
        type: "moods",
        items: [
          { games: ["sudoku", "minesweeper", "nonograms", "starbattle"], tone: "on" },
          { games: ["jigsaw", "colorbynumber", "watersort", "maze"], tone: "off" },
        ],
      },
    ],
    keep: ["quiz", "word", "cards", "daily"],
    more: ["tangram", "applegame", "colorlines", "hidden", "maze", "rivercrossing", "memory", "escaperoom"],
    glow: ["rgba(124,196,255,.16)", "rgba(131,238,128,.10)"],
  },
} satisfies Partial<Record<HubId, HubDef>>);

HUBS.multi = {
  id: "multi",
  games: ["goosquad", "chess", "pool", "ludo", "hopsketch", "minigolf", "escaperoom", "drift", "kitefight", "airhockey", "spades", "battleship"],
  chips: [
    ["chess", "pool", "airhockey", "battleship", "escaperoom"],
    ["ludo", "spades", "hopsketch", "minigolf", "drift"],
    ["hopsketch", "minigolf", "drift", "ludo"],
    ["goosquad", "kitefight"],
    ["escaperoom"],
    ["airhockey", "drift", "goosquad", "kitefight", "minigolf"],
  ],
  caption: "seats",
  card: { type: "looking", games: ["chess", "pool", "hopsketch", "airhockey", "ludo", "battleship"] },
  special: [
    {
      type: "fans",
      items: [
        { to: "two", covers: ["chess", "pool", "connect4"], color: "#83ee80" },
        { to: "board", covers: ["ludo", "spades", "chinesecheckers"], color: "#f2b84b" },
        { to: "friends", covers: ["hopsketch", "minigolf", "drift"], color: "#e58fd0" },
        { to: "io", covers: ["goosquad", "kitefight", "fireflychoir"], color: "#7cc4ff" },
      ],
    },
  ],
  keep: ["cards", "board", "football", "sports"],
  more: ["cindercove", "huddleup", "connect4", "crazyeights", "stop", "penalty", "pingpong", "tabletennis"],
  glow: ["rgba(124,196,255,.16)", "rgba(229,143,208,.12)"],
};
HUBS.solitaire = {
  id: "solitaire",
  games: SOLO,
  chips: [["solitaire", "freecell"], ["spider", "freecell"], ["pyramid", "tripeaks", "golf"], "daily"],
  caption: "genre",
  card: { type: "strip", games: SOLO },
  special: [
    {
      type: "levels",
      items: [
        { game: "solitaire", art: "t1", dots: 1 },
        { variant: "solitaire-turn-3", art: "t3", dots: 2 },
        { variant: "spider-1-suit", art: "s1", dots: 1 },
        { game: "spider", art: "s2", dots: 2 },
        { variant: "spider-4-suits", art: "s4", dots: 3 },
        { game: "freecell", art: "fc", dots: 2 },
      ],
    },
  ],
  keep: ["cards", "puzzle", "daily", "two"],
  more: ["mahjong", "hearts", "spades", "cribbage", "crazyeights", "klaverjassen", "sudoku", "minesweeper"],
  glow: ["rgba(30,140,90,.18)", "rgba(230,190,110,.10)"],
};
HUBS.sports = {
  id: "sports",
  games: ["pool", "penalty", "tabletennis", "airhockey", "minigolf", "streetfootball", "goalkeeper", "pingpong", "footballgrid", "guessfootballer", "footballbingo", "footballquiz"],
  chips: [
    ["penalty", "streetfootball", "goalkeeper", "footballgrid", "guessfootballer", "footballbingo", "footballquiz"],
    ["pool"],
    ["tabletennis", "pingpong"],
    ["airhockey"],
    ["minigolf"],
    "online",
  ],
  caption: "genre",
  card: { type: "today", games: ["pool", "airhockey", "tabletennis", "pingpong", "minigolf", "penalty"], btn: "invite", cols: 3 },
  special: [
    {
      type: "fans",
      cols: 5,
      items: [
        { to: "football", covers: ["penalty", "streetfootball", "goalkeeper"], color: "#3ecf8e" },
        { game: "pool", covers: ["pool"], color: "#7cc4ff" },
        { game: "tabletennis", covers: ["tabletennis", "pingpong"], color: "#e58fd0" },
        { game: "airhockey", covers: ["airhockey"], color: "#ff9b7a" },
        { game: "minigolf", covers: ["minigolf", "golf"], color: "#f2b84b" },
      ],
    },
  ],
  keep: ["football", "two", "multi", "quiz"],
  more: ["dirtflip", "drift", "goosquad", "kitefight", "connect4", "golf", "battleship", "chess"],
  glow: ["rgba(62,207,142,.14)", "rgba(124,196,255,.12)"],
};

/** category pages already on the new layout */
export const isHubCategory = (c: string): c is HubId => c in HUBS;
