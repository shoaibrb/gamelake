/** Which games keep leaderboards (no browser code: server components and the account library both read it). */

/** Games that have leaderboards: best score, or wins against Hops. */
export const scoreGames = [
  "minesweeper",
  "sudoku",
  "wordsearch",
  "crossword",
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
  // co-op games for two (17 Nov 2026): Duet's song score, Heartstring's and Seesaw's stars, Escape Room's fastest escape
  "duet",
  "heartstring",
  "seesaw",
  "escaperoom",
] as const;
export const vsGames = ["tictactoe", "connect4", "gomoku", "chess", "battleship", "checkers", "reversi", "ludo", "dominoes", "airhockey", "pingpong", "tabletennis", "pool", "stickragdoll", "mancala", "hearts", "crazyeights", "spades", "belote", "klaverjassen", "toepen", "plump", "chinesecheckers", "batak", "farkle", "okey", "backgammon", "yatzy", "dotsandboxes", "cribbage", "memory", "pinochle", "shutthebox", "morris", "truco", "burraco", "scala40", "machiavelli", "briscola", "scopa", "tressette", "hopsketch", "xmasquiz", "bingo"] as const;
export const boardGames = new Set<string>([...scoreGames, ...vsGames]);
/** Does this game have leaderboards at all? Games that never send a score show none (no empty Easy/Medium/Hard boards). */
export const hasBoards = (game: string) => boardGames.has(game);
