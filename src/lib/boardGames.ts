/** Which games keep leaderboards (no browser code: server components and the account library both read it). */

/** Games that have leaderboards: best score, or wins against Hops. */
export const scoreGames = [
  // Football Grid: the Daily is a score (1000 minus rarity); its matches go to the Online board (browserOnline + the table)
  "footballgrid",
  "guessfootballer",
  "footballbingo",
  "footballquiz",
  // General Knowledge Quiz: the Daily (points over ten questions); matches go to the Online board (browserOnline + the table)
  "gkquiz",
  // Goalkeeper: the Daily (points over 15 shots); matches go to the Online board (browserOnline + the table)
  "goalkeeper",
  "minesweeper",
  "sudoku",
  "wordsearch",
  "crossword",
  "arrowwords",
  "snake",
  "solitaire",
  "spider",
  "freecell",
  "mahjong",
  "2048",
  "bubbleshooter",
  "blockpuzzle",
  "jigsaw",
  "wordguess",
  // Endless Lingle: points for words solved in a row (100 a word + 20 for each guess it left)
  "lingle",
  "wordquad",
  "flags",
  "mapquiz",
  "watersort",
  "nonograms",
  "starbattle",
  "wordhive",
  "tangram",
  "fruitmerge",
  "applegame",
  "spotdiff",
  "hidden",
  "reaction",
  "typing",
  "maze",
  // The Hardest Game: stars over every level cleared (3 with no fails, 2 with up to 3)
  "hardest",
  "armory",
  // Rift Patrol: the best score of a run
  "riftpatrol",
  // Puddle to Sea: the widest lake (metres), recorded each time the water reaches a new stage
  "puddle",
  "starseed",
  // Candy Counter: sugar stars held, recorded at each move to a bigger town
  "candycounter",
  "lanternnight",
  "wordchain",
  "stop",
  "colorbynumber",
  "colorlines",
  "spacerocks",
  "minigolf",
  "brickbreaker",
  "drift",
  "rooftop",
  "pinball",
  "whackamole",
  "dinorun",
  "scramble",
  "groups",
  "pyramid",
  "wordladder",
  "rivercrossing",
  "golf",
  "tripeaks",
  "hangman",
  // Scribble Scuffle: the longest run of ladder wins with your own doodles (rivals beaten in a row)
  "scribble",
  // Goo Squad: the most of the mat a squad held while you were in it (cells)
  "goosquad",
  // Kite Fight: the longest string you held in a run (metres)
  "kitefight",
  // Firefly Choir: the biggest choir you led in a run (fireflies)
  "fireflychoir",
  "shadowtag",
  "dominorush",
  // Tower Defense: stars won over all maps and difficulties
  "towerdefense",
  // Dirt Flip: stars won over all levels; the Daily trail ranks the fastest time
  "dirtflip",
  // co-op games for two (17 Nov 2026): Duet's song score, Heartstring's and Seesaw's stars, Escape Room's fastest escape
  "duet",
  "heartstring",
  "cindercove",
  "huddleup",
  "seesaw",
  "escaperoom",
] as const;
export const vsGames = ["threelegged", "tictactoe", "connect4", "gomoku", "chess", "battleship", "checkers", "reversi", "isolation", "ludo", "yutnori", "janggi", "shogi", "go", "dominoes", "airhockey", "pingpong", "tabletennis", "pool", "penalty", "streetfootball", "stickragdoll", "mancala", "hearts", "crazyeights", "spades", "belote", "klaverjassen", "toepen", "plump", "chinesecheckers", "batak", "farkle", "okey", "okey101", "backgammon", "yatzy", "dotsandboxes", "cribbage", "memory", "pinochle", "shutthebox", "morris", "truco", "burraco", "scala40", "machiavelli", "briscola", "scopa", "koikoi", "daifugo", "tarot", "karuta", "wordtiles", "tressette", "hopsketch", "xmasquiz", "bingo"] as const;
export const boardGames = new Set<string>([...scoreGames, ...vsGames]);
/** Does this game have leaderboards at all? Games that never send a score show none (no empty Easy/Medium/Hard boards). */
export const hasBoards = (game: string) => boardGames.has(game);

/**
 * Boards the table server writes itself, never the browser (functions/api refuses posts for these games): Escape Room keeps one
 * board per case (mode = the case id, fastest escape in seconds with the hint costs), and only a first escape counts, so a
 * replay or a run guided by someone who knows the answers stays off it (tables/src/index.ts `writeBoard`).
 */
export const serverBoards: Record<string, readonly string[]> = {
  escaperoom: ["clockmaker", "sleeper", "suite", "gallery"],
};

/**
 * Games whose Play matches you with a rival that looks like any other player, played in the browser (Street Football: Shoaib,
 * 29 Nov 2026): the browser posts their matches to the Online board, which the table writes for every other game.
 */
export const browserOnline = ["streetfootball", "footballgrid", "guessfootballer", "footballbingo", "footballquiz", "goalkeeper", "gkquiz", "airhockey"] as const;
