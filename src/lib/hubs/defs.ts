import type { HubLink } from "./registry";

/**
 * The hub and category pages' shape (5 Dec 2026, Shoaib approved the 21 boards of "GameLake hub and category pages"). Every page
 * has the same parts: title and chips, the cover wall, one card, its own special sections, Keep exploring, More, and the long copy
 * with its guides. This file says which games and sections each page has; the words for each language are in
 * src/content/hubs/<hub>/<locale>.ts (same order as the arrays here).
 */
export type HubId = "quiz" | "football" | "cards" | "puzzle" | "multi" | "solitaire" | "sports" | "board" | "word" | "arcade" | "io" | "idle" | "couples" | "two" | "friends" | "parkour" | "daily";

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
  | { type: "world"; items: { game: string; flag: string }[] }
  /** io: how a party room works (three steps) and a ticket that opens one in `game` */
  | { type: "party"; game: string }
  /** 2 player: you vs your friend, and a button down to the wall */
  | { type: "vs" }
  /** friends: a game night in three games, each one invites */
  | { type: "plan"; games: string[] }
  /** parkour: a game's two maps and two runners (pictures from public/) */
  | { type: "maps"; game: string; maps: string[]; runners: string[] }
  /** couples: today's question of a deck (the same for everyone, new at local midnight) */
  | { type: "qday"; deck: string }
  /** daily: your last seven days, streak and shields (read in the browser) */
  | { type: "week" };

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
  /** which covers on the wall are big (2 × 2), for short walls; else the wall works it out (hubBigs) */
  bigs?: number[];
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

HUBS.board = {
  id: "board",
  games: [
    "chess", "ludo", "checkers", "backgammon", "reversi", "dominoes", "connect4", "battleship", "mancala", "yatzy", "chinesecheckers", "go", "shogi", "janggi",
    "gomoku", "tictactoe", "dotsandboxes", "isolation", "morris", "yutnori", "goose", "okey", "okey101", "farkle", "shutthebox", "bingo",
  ],
  chips: [
    ["chess", "checkers", "backgammon", "reversi", "go", "dominoes", "connect4"],
    ["ludo", "yatzy", "goose", "bingo", "yutnori", "chinesecheckers", "battleship", "shutthebox"],
    ["ludo", "backgammon", "yatzy", "farkle", "shutthebox", "yutnori", "goose"],
    ["shogi", "go", "janggi", "mancala", "okey", "okey101", "morris", "yutnori"],
    ["tictactoe", "connect4", "dotsandboxes", "gomoku", "isolation", "reversi"],
    "online",
  ],
  caption: "genre",
  card: { type: "today", games: ["tictactoe", "connect4", "checkers", "backgammon", "chess", "go"], btn: "play", cols: 3 },
  special: [{ type: "tiles", games: ["shogi", "go", "janggi", "mancala", "okey", "morris"] }],
  keep: ["two", "cards", "puzzle", "multi"],
  more: ["shogi", "gomoku", "janggi", "yutnori", "morris", "tictactoe", "dotsandboxes", "isolation"],
  glow: ["rgba(210,150,80,.16)", "rgba(124,196,255,.10)"],
};
HUBS.word = {
  id: "word",
  games: [
    "wordguess", "crossword", "wordsearch", "wordhive", "wordtiles", "hangman", "wordladder", "groups", "arrowwords", "stop", "scramble", "typing", "wordquad",
    "lingle", "wordchain", "hopsketch", "twotruths", "gkquiz",
  ],
  chips: [
    "daily",
    ["wordguess", "wordquad", "lingle", "hangman", "wordladder", "scramble"],
    ["crossword", "arrowwords"],
    ["wordsearch", "wordhive", "groups"],
    ["wordtiles", "stop", "hopsketch", "wordchain", "twotruths"],
    ["typing"],
  ],
  caption: "genre",
  card: { type: "strip", games: ["wordguess", "crossword", "wordhive", "arrowwords", "typing"] },
  special: [
    {
      type: "fans",
      items: [
        { game: "wordguess", covers: ["wordguess", "wordquad", "lingle"], color: "#83ee80" },
        { game: "crossword", covers: ["crossword", "arrowwords"], color: "#f2b84b" },
        { game: "wordsearch", covers: ["wordsearch", "wordhive", "groups"], color: "#7cc4ff" },
        { to: "friends", covers: ["wordtiles", "stop", "hopsketch"], color: "#e58fd0" },
      ],
    },
  ],
  keep: ["quiz", "puzzle", "daily", "friends"],
  more: ["wordquad", "lingle", "wordchain", "hopsketch", "gkquiz", "sudoku", "flags", "mapquiz"],
  glow: ["rgba(201,166,58,.15)", "rgba(90,164,105,.12)"],
};
HUBS.arcade = {
  id: "arcade",
  games: [
    "snake", "bubbleshooter", "towerdefense", "dinorun", "hardest", "stickragdoll", "pinball", "armory", "brickbreaker", "rooftop", "spacerocks", "scribble",
    "whackamole", "riftpatrol", "reaction", "dirtflip", "drift", "huddleup", "threelegged", "airhockey", "pingpong", "tabletennis", "pool", "minigolf", "penalty",
    "streetfootball", "goalkeeper",
  ],
  chips: [
    ["snake", "bubbleshooter", "pinball", "brickbreaker", "spacerocks", "whackamole", "dinorun"],
    ["dinorun", "rooftop", "dirtflip", "hardest", "threelegged"],
    ["hardest", "reaction", "armory", "towerdefense"],
    ["armory", "riftpatrol", "spacerocks", "bubbleshooter"],
    ["stickragdoll", "scribble"],
    "online",
  ],
  caption: "genre",
  card: { type: "today", games: ["dinorun", "reaction", "snake", "whackamole", "hardest", "spacerocks"], btn: "play", cols: 3 },
  special: [{ type: "tiles", games: ["hardest", "bubbleshooter", "towerdefense", "brickbreaker", "dirtflip", "armory"] }],
  keep: ["io", "parkour", "sports", "football"],
  more: ["whackamole", "riftpatrol", "reaction", "airhockey", "minigolf", "penalty", "drift", "dirtflip"],
  glow: ["rgba(255,110,170,.14)", "rgba(124,196,255,.12)"],
};

HUBS.io = {
  id: "io",
  games: ["goosquad", "kitefight", "fireflychoir", "shadowtag", "dominorush"],
  chips: [["goosquad", "kitefight"], ["fireflychoir", "shadowtag", "dominorush"], ["fireflychoir"], ["goosquad", "kitefight", "dominorush", "shadowtag"]],
  caption: "seats",
  bigs: [0],
  card: { type: "party", game: "goosquad" },
  special: [{ type: "tiles", games: ["goosquad", "kitefight", "fireflychoir", "shadowtag", "dominorush"] }],
  keep: ["multi", "arcade", "friends", "two"],
  more: ["rooftop", "minigolf", "drift", "hopsketch", "stop", "huddleup", "ludo", "chinesecheckers"],
  glow: ["rgba(60,200,120,.16)", "rgba(124,196,255,.14)"],
};
HUBS.idle = {
  id: "idle",
  games: ["puddle", "starseed", "candycounter", "lanternnight"],
  chips: [["puddle", "starseed"], ["starseed", "candycounter"], ["lanternnight"]],
  caption: "genre",
  bigs: [0, 1, 2, 3],
  card: { type: "today", games: ["puddle", "starseed", "candycounter", "lanternnight"], btn: "challenge", cols: 2 },
  special: [{ type: "tiles", games: ["puddle", "starseed", "candycounter", "lanternnight"] }],
  keep: ["puzzle", "daily", "arcade", "io"],
  more: ["watersort", "jigsaw", "colorbynumber", "mahjong", "solitaire", "wordsearch", "2048", "fireflychoir"],
  glow: ["rgba(150,120,255,.16)", "rgba(120,200,255,.12)"],
};
const TALK = ["deepquestions", "twentyone", "datenight", "fallinlove", "firstdate", "longdistance", "flirty", "memories", "hottakes", "lovelanguage"];
const GUESS = ["coupleshow", "compatibility", "thisorthat", "knowme", "mostlikely", "wouldyourather", "neverhaveiever", "redgreen"];
const SIDE = ["heartstring", "seesaw", "duet", "drawtogether", "cindercove", "minddial"];
HUBS.couples = {
  id: "couples",
  games: [...TALK, ...GUESS, ...SIDE, "lovetester", "mash", "fortune", "truthordare"],
  chips: [TALK, GUESS, SIDE, ["lovetester", "mash", "fortune", "truthordare", "wouldyourather"], "online"],
  caption: "genre",
  card: { type: "qday", deck: "deepquestions" },
  special: [
    {
      type: "fans",
      items: [
        { game: "deepquestions", covers: ["twentyone", "deepquestions", "datenight"], color: "#e58fd0" },
        { game: "coupleshow", covers: ["coupleshow", "compatibility", "thisorthat"], color: "#f2b84b" },
        { game: "heartstring", covers: ["heartstring", "seesaw", "duet"], color: "#7cc4ff" },
        { game: "lovetester", covers: ["lovetester", "mash", "wouldyourather"], color: "#ff9b7a" },
      ],
    },
  ],
  keep: ["two", "valentine", "friends", "quiz"],
  more: ["twotruths", "escaperoom", "chess", "pool", "connect4", "hopsketch", "minigolf", "battleship"],
  glow: ["rgba(229,143,208,.18)", "rgba(150,120,255,.12)"],
};
HUBS.two = {
  id: "two",
  games: ["chess", "pool", "escaperoom", "connect4", "battleship", "cindercove", "tabletennis", "checkers", "stickragdoll", "heartstring", "backgammon", "pingpong", "cribbage", "scopa", "airhockey"],
  chips: [
    ["pingpong", "connect4", "chess", "checkers", "backgammon"],
    ["chess", "pool", "battleship", "tabletennis", "checkers", "backgammon", "pingpong", "stickragdoll", "cribbage", "scopa"],
    ["escaperoom", "cindercove", "heartstring"],
    ["chess", "connect4", "battleship", "checkers", "backgammon"],
    ["cribbage", "scopa"],
    ["pool", "tabletennis", "pingpong", "stickragdoll", "airhockey"],
  ],
  caption: "genre",
  card: { type: "vs" },
  special: [
    {
      type: "fans",
      cols: 3,
      items: [
        { game: "pingpong", covers: ["pingpong", "connect4", "tictactoe"], color: "#f2b84b" },
        { game: "chess", covers: ["chess", "pool", "battleship"], color: "#83ee80" },
        { game: "escaperoom", covers: ["escaperoom", "cindercove", "heartstring"], color: "#e58fd0" },
      ],
    },
  ],
  keep: ["board", "couples", "multi", "cards"],
  more: ["reversi", "mancala", "gomoku", "isolation", "dotsandboxes", "tictactoe", "penalty", "threelegged"],
  glow: ["rgba(131,238,128,.13)", "rgba(124,196,255,.13)"],
};
HUBS.friends = {
  id: "friends",
  games: ["hopsketch", "stop", "minigolf", "ludo", "drift", "huddleup", "rooftop", "spades", "twotruths", "goosquad", "chinesecheckers", "wordtiles"],
  chips: [
    ["hopsketch", "stop", "minigolf", "drift", "rooftop", "twotruths"],
    ["ludo", "spades", "chinesecheckers", "wordtiles"],
    ["huddleup"],
    ["goosquad"],
    ["ludo", "chinesecheckers", "wordtiles", "huddleup", "hopsketch", "twotruths"],
  ],
  caption: "seats",
  card: { type: "plan", games: ["stop", "huddleup", "minigolf"] },
  special: [{ type: "today", games: ["hopsketch", "stop", "minigolf", "drift", "rooftop", "twotruths"], btn: "invite", cols: 3 }],
  keep: ["two", "io", "multi", "cards"],
  more: ["yutnori", "hearts", "escaperoom", "cindercove", "kitefight", "yatzy", "connect4", "threelegged"],
  glow: ["rgba(242,184,75,.14)", "rgba(229,143,208,.13)"],
};
HUBS.parkour = {
  id: "parkour",
  games: ["rooftop", "dinorun", "dirtflip", "stickragdoll", "threelegged", "hardest"],
  chips: [["rooftop"], ["dinorun", "dirtflip", "threelegged", "hardest"], "online"],
  caption: "genre",
  bigs: [0, 1],
  card: { type: "maps", game: "rooftop", maps: ["/rooftop/map_day.webp", "/rooftop/map_harbour.webp"], runners: ["/rooftop/char_boy.webp", "/rooftop/char_girl.webp"] },
  special: [{ type: "today", games: ["rooftop", "threelegged", "dirtflip"], btn: "invite", cols: 3 }],
  keep: ["arcade", "io", "sports", "friends"],
  more: ["drift", "minigolf", "goosquad", "kitefight", "armory", "riftpatrol", "snake", "spacerocks"],
  glow: ["rgba(255,155,122,.16)", "rgba(124,196,255,.12)"],
};
HUBS.daily = {
  id: "daily",
  games: ["wordguess", "crossword", "sudoku", "minesweeper", "jigsaw", "starbattle", "wordhive", "nonograms", "spotdiff", "fruitmerge", "solitaire", "2048", "mancala", "spacerocks", "rivercrossing"],
  chips: [
    ["wordguess", "crossword", "wordhive"],
    ["sudoku", "minesweeper", "starbattle", "nonograms", "2048", "rivercrossing"],
    ["jigsaw", "spotdiff"],
    ["fruitmerge", "spacerocks", "mancala"],
    ["solitaire", "mancala"],
  ],
  caption: "genre",
  card: { type: "strip", games: ["crossword", "wordguess", "sudoku", "solitaire", "2048", "mancala", "spacerocks", "rivercrossing"] },
  special: [{ type: "week" }],
  keep: ["puzzle", "word", "quiz", "solitaire"],
  more: ["hidden", "colorbynumber", "colorlines", "applegame", "maze", "arrowwords", "typing", "footballgrid"],
  glow: ["rgba(131,238,128,.12)", "rgba(242,184,75,.12)"],
};

/** category pages already on the new layout */
export const isHubCategory = (c: string): c is HubId => c in HUBS;
