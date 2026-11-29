import type { Locale } from "./i18n";
import { COUPLE_IDS } from "@/games/couples/ids";

/*
 * Covers and art ids, apart from the game list (games.ts): the list carries every game's names, slugs and blurbs in
 * twelve languages, and client code that only needs a cover's address or its alt text (search, game art, cards) used
 * to pull all of it into every page.
 */

export type GameArt =
  | "karuta"
  | "shogi"
  | "go"
  | "daifugo"
  | "tarot"
  | "koikoi"
  | "drift"
  | "stickragdoll"
  | "rooftop"
  | "tabletennis"
  | "starbattle"
  | "wordhive"
  | "tangram"
  | "fruitmerge"
  | "applegame"
  | "spotdiff"
  | "hidden"
  | "reaction"
  | "typing"
  | "maze"
  | "hardest"
  | "scribble"
  | "armory"
  | "riftpatrol"
  | "puddle"
  | "starseed"
  | "candycounter"
  | "lanternnight"
  | "wordchain"
  | "wordtiles"
  | "stop"
  | "colorbynumber"
  | "colorlines"
  | "footballgrid"
  | "guessfootballer"
  | "footballbingo"
  | "footballquiz"
  | "gkquiz"
  | "goalkeeper"
  | "yutnori"
  | "janggi"
  | "shogi"
  | "crossword"
  | "arrowwords"
  | "sudoku"
  | "minesweeper"
  | "chess"
  | "snake"
  | "tictactoe"
  | "wordsearch"
  | "connect4"
  | "gomoku"
  | "isolation"
  | "goose"
  | "towerdefense"
  | "dirtflip"
  | "solitaire"
  | "spider"
  | "freecell"
  | "mahjong"
  | "2048"
  | "battleship"
  | "bubbleshooter"
  | "blockpuzzle"
  | "checkers"
  | "jigsaw"
  | "wordguess"
  | "lingle"
  | "wordquad"
  | "flags"
  | "mapquiz"
  | "reversi"
  | "ludo"
  | "watersort"
  | "rivercrossing"
  | "nonograms"
  | "dominoes"
  | "spacerocks"
  | "minigolf"
  | "pool"
  | "penalty"
  | "streetfootball"
  | "brickbreaker"
  | "pinball"
  | "whackamole"
  | "airhockey"
  | "dinorun"
  | "pingpong"
  | "mancala"
  | "scramble"
  | "groups"
  | "hearts"
  | "crazyeights"
  | "spades"
  | "belote"
  | "klaverjassen"
  | "toepen"
  | "plump"
  | "pyramid"
  | "chinesecheckers"
  | "batak"
  | "farkle"
  | "okey"
  | "okey101"
  | "wordladder"
  | "golf"
  | "tripeaks"
  | "backgammon"
  | "hangman"
  | "yatzy"
  | "dotsandboxes"
  | "cribbage"
  | "memory"
  | "pinochle"
  | "burraco"
  | "scala40"
  | "machiavelli"
  | "briscola"
  | "scopa"
  | "tressette"
  | "shutthebox"
  | "morris"
  | "truco"
  | "thisorthat"
  | "drawtogether"
  | "hopsketch"
  | "xmasquiz"
  | "bingo"
  | "redgreen"
  | "wouldyourather"
  | "knowme"
  | "neverhaveiever"
  | "hottakes"
  | "lovelanguage"
  | "fallinlove"
  | "deepquestions"
  | "datenight"
  | "truthordare"
  | "flirty"
  | "longdistance"
  | "firstdate"
  | "mostlikely"
  | "memories"
  | "compatibility"
  | "twentyone"
  | "lovetester"
  | "minddial"
  | "mash"
  | "heartstring"
  | "seesaw"
  | "duet"
  | "fortune"
  | "coupleshow"
  | "twotruths"
  | "escaperoom"
  | "cindercove"
  | "huddleup"
  | "goosquad"
  | "kitefight"
  | "fireflychoir"
  | "shadowtag"
  | "dominorush"
  | "threelegged";

export type Category = "puzzle" | "word" | "board" | "cards" | "arcade" | "io" | "idle" | "couples";

/** Games that have a cover at /public/covers/<art>.webp (drawn by scripts/covers). */
export const coversAvailable: ReadonlySet<GameArt> = new Set<GameArt>([
  "crossword", "arrowwords", "sudoku", "minesweeper", "chess", "shogi", "go", "snake", "tictactoe", "wordsearch", "connect4", "gomoku", "isolation", "goose", "towerdefense", "dirtflip", "starbattle", "wordhive", "tangram", "fruitmerge", "applegame", "spotdiff", "hidden", "reaction", "typing", "maze", "hardest", "scribble", "armory", "riftpatrol", "puddle", "starseed", "candycounter", "lanternnight", "wordchain", "wordtiles", "stop", "colorbynumber", "colorlines", "footballgrid", "guessfootballer", "footballbingo", "footballquiz", "gkquiz", "goalkeeper", "koikoi", "daifugo", "tarot", "karuta", "yutnori", "janggi",
  "solitaire", "spider", "freecell", "mahjong", "2048", "battleship", "bubbleshooter", "blockpuzzle",
  "checkers", "jigsaw", "wordguess", "lingle", "wordquad", "flags", "mapquiz", "reversi", "ludo", "watersort", "nonograms", "dominoes",
  "spacerocks",
  "rivercrossing",
  "minigolf",
  "pool",
  "penalty",
  "streetfootball",
  "tabletennis",
  "drift",
  "rooftop",
  "stickragdoll",
  "rooftop",
  "brickbreaker",
  "pinball",
  "whackamole",
  "airhockey",
  "dinorun",
  "pingpong",
  "mancala",
  "scramble",
  "groups",
  "hearts",
  "crazyeights",
  "spades",
  "pyramid",
  "belote",
  "klaverjassen",
  "toepen",
  "plump",
  "chinesecheckers",
  "batak",
  "farkle",
  "okey",
  "okey101",
  "wordladder",
  "golf",
  "tripeaks",
  "backgammon",
  "hangman",
  "yatzy",
  "dotsandboxes",
  "cribbage",
  "memory",
  "pinochle",
  "burraco",
  "scala40",
  "machiavelli",
  "briscola",
  "scopa",
  "tressette",
  "shutthebox",
  "morris",
  "truco",
  "thisorthat",
  "drawtogether",
  "hopsketch",
  "xmasquiz",
  "bingo",
  "lovetester",
  "minddial",
  "mash",
  "heartstring",
  "seesaw",
  "duet",
  "fortune",
  "coupleshow",
  "twotruths",
  "escaperoom",
  "cindercove",
  "huddleup",
  "goosquad",
  "kitefight",
  "fireflychoir",
  "shadowtag",
  "dominorush",
  "threelegged",
  ...COUPLE_IDS,
]);

export function coverUrl(art: GameArt): string | null {
  return coversAvailable.has(art) ? `/covers/${art}.webp` : null;
}

/** Covers are drawn square at this size (scripts/covers). */
export const COVER_PX = 720;

/** Alt text for a game's cover picture, in the page's language. */
export function coverAlt(locale: Locale, name: string): string {
  switch (locale) {
    case "es":
      return `Portada del juego ${name}`;
    case "pt":
      return `Capa do jogo ${name}`;
    case "tr":
      return `${name} oyununun kapak resmi`;
    case "fr":
      return `Illustration du jeu ${name}`;
    case "de":
      return `Titelbild des Spiels ${name}`;
    case "pl":
      return `Okładka gry ${name}`;
    case "it":
      return `Copertina del gioco ${name}`;
    case "nl":
      return `Omslag van het spel ${name}`;
    case "sv":
      return `Omslagsbild för spelet ${name}`;
    case "ja":
      return `${name}のカバー画像`;
    case "ko":
      return `${name} 게임 표지`;
    default:
      return `${name} game cover`;
  }
}
