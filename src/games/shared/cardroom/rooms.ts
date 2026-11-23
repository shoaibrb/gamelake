/**
 * The card games' own tables (Shoaib approved the "Card games: own frame" canvas, 21 Nov 2026):
 * every card game shares the walnut bar, Hops, the sound card and full screen,
 * and keeps its own felt and its own music. `felt` = [light middle, deep edge]. No browser code here.
 */
import type { TableSpec } from "./tunes";

export type RoomId =
  | "solitaire" | "spider" | "freecell" | "pyramid" | "tripeaks" | "golf"
  | "hearts" | "spades" | "batak" | "pinochle" | "belote" | "crazyeights" | "cribbage" | "okey" | "okey101"
  | "scopa" | "briscola" | "tressette" | "scala40" | "burraco" | "machiavelli" | "truco"
  | "klaverjassen" | "toepen" | "plump"
  | "chess" | "checkers" | "backgammon" | "ludo" | "reversi" | "connect4" | "battleship" | "dominoes" | "mancala"
  | "chinesecheckers" | "morris" | "isolation" | "dotsandboxes" | "tictactoe"
  | "yatzy" | "farkle" | "shutthebox" | "bingo" | "bingoXmas" | "bingoNy"
  | "crossword" | "crosswordXmas" | "crosswordVal" | "wordladder" | "wordquad" | "scramble" | "scrambleXmas" | "groups"
  | "minesweeper" | "sudoku" | "wordsearch" | "wordsearchXmas" | "wordsearchNy" | "wordsearchVal" | "memory" | "nonograms"
  | "flags" | "mapquiz" | "xmasquiz" | "xmasquizNy"
  | "bubbleshooter"
  | "blockpuzzle"
  | "whackamole"
  | "dinorun"
  | "spacerocks"
  | "rivercrossing"
  | "snake"
  | "brickbreaker"
  | "pinball"
  | "airhockey"
  | "pingpong"
  | "tabletennis";

const HIJAZ = [0, 1, 4, 5, 7, 8, 10];
const PHRYGIAN = [0, 1, 3, 5, 7, 8, 10];
const HARMONIC = [0, 2, 3, 5, 7, 8, 11];
const MINOR_PENT = [0, 3, 5, 7, 10];
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const DORIAN = [0, 2, 3, 5, 7, 9, 10];

/** A board game's own frame colours and title font (Shoaib approved the "Board games: own frame" canvas, 21 Nov 2026):
 *  bar = the top bar and rail, line = brass-like accent lines and buttons, ink/muted = text on the bar and cards,
 *  card = the start/end card, light = a light frame (dark glass becomes light glass), font = its css file. */
export interface RoomTheme {
  bar: [string, string];
  line: string;
  ink: string;
  muted: string;
  card: [string, string];
  serif: string;
  font?: string;
  light?: boolean;
}

/** `tune` is the table's music (`ownMusic`: the game plays its own soundtrack, e.g. Bubble Shooter's); games that need concentration have none (Shoaib, 21 Nov 2026: Chess, Checkers, Reversi,
 *  Backgammon, Mancala), so their speaker card offers Sound only. */
export const ROOMS: Record<RoomId, { felt: [string, string]; tune?: TableSpec; theme?: RoomTheme; ownMusic?: boolean }> = {
  // patience: calm, one player
  solitaire: {
    felt: ["#2a7350", "#173f2c"],
    tune: { key: 53, prog: [[0, "maj7"], [5, "maj9"], [2, "m7"], [7, "9"]], bpm: 72, meter: 4, comp: "piano", pat: "block", bass: "sub", groove: "brush", lead: "flute", pad: true, seed: 11, busy: 0.45, gain: 0.68 },
  },
  spider: {
    felt: ["#3a4790", "#1b2050"],
    tune: { key: 50, prog: [[0, "m9"], [5, "m7"], [10, "maj7"], [7, "7"]], bpm: 88, meter: 4, comp: "vibes", pat: "sparse", bass: "walk", groove: "swing", lead: "trumpet", swing: true, scale: MINOR_PENT, seed: 23, busy: 0.5, gain: 2.19 },
  },
  freecell: {
    felt: ["#2a6f76", "#123a3f"],
    tune: { key: 57, prog: [[0, "maj7"], [9, "m7"], [2, "m9"], [7, "sus"]], bpm: 76, meter: 4, comp: "guitar", pat: "arp", bass: "pluck", groove: "shaker", lead: "whistle", seed: 37, busy: 0.4, gain: 2.44 },
  },
  pyramid: {
    felt: ["#9a5233", "#4a2212"],
    tune: { key: 52, prog: [[0, "7"], [1, "maj7"], [10, "m7"], [0, "7"]], bpm: 92, meter: 4, comp: "kanun", pat: "arp", bass: "pluck", groove: "darbuka", lead: "ney", scale: HIJAZ, seed: 41, busy: 0.5, gain: 1.67 },
  },
  tripeaks: {
    felt: ["#3f6585", "#1b3247"],
    tune: { key: 55, prog: [[0, "add9"], [5, "add9"], [9, "m7"], [7, "sus"]], bpm: 108, meter: 3, comp: "guitar", pat: "strum", bass: "oompah", groove: "waltz", lead: "flute", seed: 53, busy: 0.55, gain: 1.44 },
  },
  golf: {
    felt: ["#6a7b30", "#30380f"],
    tune: { key: 48, prog: [[0, "6"], [9, "7"], [2, "m7"], [7, "7"]], bpm: 116, meter: 4, comp: "piano", pat: "stride", bass: "oompah", groove: "shuffle", lead: "clarinet", swing: true, scale: MAJOR, seed: 61, busy: 0.6, gain: 1.84 },
  },
  // trick-taking and shedding games against Hops or people
  hearts: {
    felt: ["#7a2a3a", "#3e121c"],
    tune: { key: 45, prog: [[0, "m7"], [5, "m7"], [10, "maj7"], [7, "7"]], bpm: 96, meter: 3, comp: "piano", pat: "waltz", bass: "oompah", groove: "waltz", lead: "violin", pad: true, scale: HARMONIC, seed: 71, busy: 0.55, gain: 1.94 },
  },
  spades: {
    felt: ["#2b4170", "#121d38"],
    tune: { key: 46, prog: [[0, "maj7"], [9, "7"], [2, "m7"], [7, "7"]], bpm: 132, meter: 4, comp: "piano", pat: "stride", bass: "walk", groove: "swing", lead: "trumpet", swing: true, seed: 83, busy: 0.55, gain: 1.72 },
  },
  batak: {
    felt: ["#8a2a24", "#40100c"],
    tune: { key: 50, prog: [[0, "7"], [5, "m7"], [3, "maj7"], [0, "7"]], bpm: 104, meter: 4, comp: "saz", pat: "strum", bass: "pluck", groove: "darbuka", lead: "clarinet", scale: HIJAZ, seed: 97, busy: 0.6, gain: 1.68 },
  },
  pinochle: {
    felt: ["#2f5a3d", "#14301d"],
    tune: { key: 46, prog: [[0, "6"], [7, "7"], [7, "7"], [0, "6"], [5, "6"], [0, "6"], [7, "7"], [0, "6"]], bpm: 120, meter: 4, comp: "accordion", pat: "offbeat", bass: "oompah", groove: "polka", lead: "clarinet", scale: MAJOR, seed: 101, busy: 0.6, gain: 2.01 },
  },
  belote: {
    felt: ["#2b5a86", "#112a44"],
    tune: { key: 52, prog: [[0, "m6"], [7, "7"], [7, "7"], [0, "m6"], [5, "m6"], [0, "m6"], [7, "7"], [0, "m6"]], bpm: 150, meter: 3, comp: "guitar", pat: "waltz", bass: "oompah", groove: "waltz", lead: "accordion", scale: HARMONIC, seed: 113, busy: 0.6, gain: 1.8 },
  },
  crazyeights: {
    felt: ["#5a2f72", "#28123a"],
    tune: { key: 52, prog: [[0, "6"], [5, "9"], [9, "m7"], [7, "9"]], bpm: 128, meter: 4, comp: "marimba", pat: "offbeat", bass: "pluck", groove: "pop", lead: "whistle", seed: 127, busy: 0.6, gain: 1.85 },
  },
  cribbage: {
    felt: ["#46603a", "#1f2f18"],
    tune: { key: 50, prog: [[0, "add9"], [7, "add9"], [9, "m7"], [5, "add9"]], bpm: 120, meter: 3, comp: "guitar", pat: "strum", bass: "pluck", groove: "folk", lead: "violin", scale: DORIAN, seed: 131, busy: 0.65, gain: 1.42 },
  },
  okey: {
    felt: ["#2a6a62", "#11332f"],
    tune: { key: 45, prog: [[0, "m7"], [1, "maj7"], [10, "m7"], [0, "m7"]], bpm: 84, meter: 4, comp: "kanun", pat: "arp", bass: "pluck", groove: "darbuka", lead: "ney", scale: PHRYGIAN, seed: 149, busy: 0.45, gain: 1.56 },
  },
  // 101 Okey: a late Bosphorus café, plum baize
  okey101: {
    felt: ["#5a3550", "#2a1626"],
    tune: { key: 47, prog: [[0, "m7"], [5, "m7"], [1, "maj7"], [7, "7"]], bpm: 96, meter: 4, comp: "saz", pat: "strum", bass: "pluck", groove: "darbuka", lead: "ney", scale: HARMONIC, seed: 173, busy: 0.5, gain: 1.5 },
  },
  // the Italian table
  scopa: {
    felt: ["#666230", "#2f2d10"],
    tune: { key: 45, prog: [[0, "m6"], [0, "m6"], [7, "7"], [7, "7"], [0, "m6"], [5, "m6"], [7, "7"], [0, "m6"]], bpm: 300, meter: 6, comp: "mandolin", pat: "strum", bass: "oompah", groove: "tarantella", lead: "accordion", scale: HARMONIC, seed: 151, busy: 0.65, gain: 2.03 },
  },
  briscola: {
    felt: ["#9a4a30", "#461c0f"],
    tune: { key: 50, prog: [[0, "6"], [7, "7"], [7, "7"], [0, "6"], [5, "6"], [0, "6"], [7, "7"], [0, "6"]], bpm: 120, meter: 3, comp: "mandolin", pat: "waltz", bass: "oompah", groove: "waltz", lead: "accordion", scale: MAJOR, seed: 163, busy: 0.55, gain: 2.07 },
  },
  tressette: {
    felt: ["#6a2438", "#2e0c18"],
    tune: { key: 50, prog: [[0, "m7"], [5, "m7"], [7, "7"], [0, "m7"]], bpm: 76, meter: 4, comp: "guitar", pat: "arp", bass: "pluck", groove: "none", lead: "mandolin", scale: HARMONIC, seed: 173, busy: 0.4, gain: 2.55 },
  },
  scala40: {
    felt: ["#36573f", "#16281b"],
    tune: { key: 55, prog: [[0, "maj7"], [4, "m7"], [9, "7"], [2, "m7"], [7, "9"], [0, "6"], [2, "m7"], [7, "7"]], bpm: 112, meter: 4, comp: "piano", pat: "block", bass: "walk", groove: "swing", lead: "clarinet", swing: true, scale: MAJOR, seed: 181, busy: 0.55, gain: 1.6 },
  },
  burraco: {
    felt: ["#296778", "#0f303a"],
    tune: { key: 48, prog: [[0, "maj9"], [2, "m9"], [4, "m7"], [5, "maj7"]], bpm: 98, meter: 4, comp: "ep", pat: "block", bass: "pluck", groove: "bossa", lead: "flute", seed: 191, busy: 0.45, gain: 0.89 },
  },
  machiavelli: {
    felt: ["#8a6a2a", "#3d2c0c"],
    tune: { key: 50, prog: [[0, "min"], [10, "maj"], [8, "maj"], [7, "maj"], [0, "min"], [5, "min"], [7, "7"], [0, "min"]], bpm: 100, meter: 4, comp: "harpsi", pat: "arp", bass: "pluck", groove: "none", lead: "violin", scale: HARMONIC, seed: 197, busy: 0.6, gain: 2.69 },
  },
  truco: {
    felt: ["#4f6a2c", "#222f10"],
    tune: { key: 52, prog: [[0, "min"], [0, "min"], [7, "7"], [7, "7"], [0, "min"], [5, "min"], [7, "7"], [0, "min"]], bpm: 112, meter: 4, comp: "guitar", pat: "milonga", bass: "habanera", groove: "milonga", lead: "accordion", scale: HARMONIC, seed: 211, busy: 0.55, gain: 1.66 },
  },
  // the Dutch and Swedish tables (bruin café baize, the oak bar, a birch table with a blue runner)
  klaverjassen: {
    felt: ["#2f6a42", "#13311d"],
    tune: { key: 53, prog: [[0, "6"], [7, "7"], [7, "7"], [0, "6"], [5, "6"], [0, "6"], [7, "7"], [0, "6"]], bpm: 132, meter: 3, comp: "accordion", pat: "waltz", bass: "oompah", groove: "waltz", lead: "clarinet", scale: MAJOR, seed: 211, busy: 0.55, gain: 2.07 },
  },
  toepen: {
    felt: ["#7a4e2a", "#36210e"],
    tune: { key: 55, prog: [[0, "maj"], [7, "7"], [7, "7"], [0, "maj"], [5, "maj"], [0, "maj"], [7, "7"], [0, "maj"]], bpm: 116, meter: 4, comp: "accordion", pat: "offbeat", bass: "oompah", groove: "polka", lead: "trumpet", scale: MAJOR, seed: 223, busy: 0.5, gain: 2.13 },
  },
  plump: {
    felt: ["#4d6a86", "#1e2c3c"],
    tune: { key: 50, prog: [[0, "min"], [10, "maj"], [3, "maj"], [7, "7"], [0, "min"], [5, "min"], [7, "7"], [0, "min"]], bpm: 126, meter: 3, comp: "guitar", pat: "strum", bass: "pluck", groove: "folk", lead: "violin", scale: DORIAN, seed: 227, busy: 0.6, gain: 1.5 },
  },
  // the board games (Shoaib approved the "Board games: own frame" canvas, 21 Nov 2026): each its own desk (felt) and frame (theme);
  // chess keeps the walnut frame with the Celtic pieces
  chess: {
    felt: ["#4a3020", "#1f140c"],
  },
  checkers: {
    felt: ["#3a1416", "#160607"],
    theme: { bar: ["#7a1f22", "#4a0f12"], line: "#f0d9a8", ink: "#fbefe0", muted: "#e8c9b4", card: ["#4a1416", "#2a0a0b"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
  },
  backgammon: {
    felt: ["#1f4a45", "#0b2220"],
    theme: { bar: ["#6b3a1e", "#3a1d0c"], line: "#e0b05a", ink: "#f8ecd4", muted: "#e2c9a0", card: ["#3e2112", "#25130a"], serif: 'Cinzel, Georgia, serif', font: "/fonts/boardroom.css" },
  },
  ludo: {
    felt: ["#8fd3f5", "#3f9ad8"],
    theme: { bar: ["#fff6e2", "#ffe9bd"], line: "#e5483c", ink: "#262636", muted: "#5b5a6e", card: ["#ffffff", "#fff3da"], serif: '"Lilita One", system-ui, sans-serif', font: "/fonts/applegame.css", light: true },
    tune: { key: 55, prog: [[0, "maj"], [5, "maj"], [7, "7"], [0, "maj"]], bpm: 116, meter: 4, comp: "marimba", pat: "offbeat", bass: "pluck", groove: "pop", lead: "whistle", scale: MAJOR, seed: 313, busy: 0.55, gain: 1.91 },
  },
  reversi: {
    felt: ["#24533b", "#0b2216"],
    theme: { bar: ["#173a2a", "#0c2218"], line: "#d9b45a", ink: "#f4ecd6", muted: "#c9d6c4", card: ["#1d4632", "#0f281b"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
  },
  // Isolation (Abluka) "Iznik Tiles" (Shoaib approved look A, 23 Nov 2026): cobalt bar, gold line, warm glaze. No music: a thinking game.
  isolation: {
    felt: ["#f1e5c9", "#d9c39a"],
    theme: { bar: ["#173a7a", "#0e2550"], line: "#e3b04b", ink: "#fbf3e2", muted: "#c9d4ec", card: ["#173a7a", "#0e2550"], serif: "Fraunces, Georgia, serif", font: "/fonts/letterpress.css" },
  },
  connect4: {
    felt: ["#ffd76f", "#f2a52a"],
    theme: { bar: ["#2448b0", "#172f78"], line: "#ffc533", ink: "#ffffff", muted: "#c9d6ff", card: ["#2448b0", "#172f78"], serif: '"Lilita One", system-ui, sans-serif', font: "/fonts/applegame.css" },
    tune: { key: 57, prog: [[0, "add9"], [7, "add9"], [9, "m7"], [5, "add9"]], bpm: 112, meter: 4, comp: "ep", pat: "offbeat", bass: "pluck", groove: "shaker", lead: "whistle", scale: MAJOR, seed: 331, busy: 0.55, gain: 1.26 },
  },
  battleship: {
    felt: ["#1e4b63", "#0b2333"],
    theme: { bar: ["#22313f", "#121c26"], line: "#c9a45a", ink: "#eef2f4", muted: "#a9b8c2", card: ["#22313f", "#121c26"], serif: '"Bebas Neue", Impact, sans-serif', font: "/fonts/boardroom.css" },
    tune: { key: 48, prog: [[0, "min"], [8, "maj"], [3, "maj"], [10, "maj"]], bpm: 96, meter: 4, comp: "piano", pat: "sparse", bass: "sub", groove: "brush", lead: "trumpet", scale: DORIAN, pad: true, seed: 337, busy: 0.4, gain: 0.72 },
  },
  dominoes: {
    felt: ["#a8723e", "#5a3a1c"],
    theme: { bar: ["#2a8a8c", "#1a5e62"], line: "#ff7a59", ink: "#f7f0dc", muted: "#cfe6e2", card: ["#2a8a8c", "#1a5e62"], serif: '"Baloo 2", system-ui, sans-serif', font: "/fonts/boardroom.css" },
    tune: { key: 50, prog: [[0, "maj"], [5, "maj"], [7, "7"], [0, "maj"]], bpm: 104, meter: 4, comp: "guitar", pat: "strum", bass: "habanera", groove: "bossa", lead: "trumpet", scale: MAJOR, seed: 347, busy: 0.5, gain: 1.65 },
  },
  mancala: {
    felt: ["#5a2a3a", "#1e0e18"],
    theme: { bar: ["#8a3e1e", "#5a2410"], line: "#f0b44a", ink: "#fbeedc", muted: "#e6c6a8", card: ["#6a2e18", "#3e180a"], serif: 'Marcellus, Georgia, serif', font: "/fonts/boardroom.css" },
  },
  // board games part 2 (Shoaib approved the "Board games part 2: own frame" canvas, 21 Nov 2026); Chinese Checkers and Morris are
  // thinking games, so no tune
  chinesecheckers: {
    felt: ["#5f8fbf", "#2a4d78"],
    theme: { bar: ["#20406a", "#152c4c"], line: "#f0b440", ink: "#f6efe0", muted: "#c9d4e4", card: ["#20406a", "#152c4c"], serif: '"Baloo 2", system-ui, sans-serif', font: "/fonts/boardroom.css" },
  },
  morris: {
    felt: ["#6a4a30", "#2a1c12"],
    theme: { bar: ["#2c2f33", "#1b1d20"], line: "#c98a55", ink: "#f1ece4", muted: "#c4beb4", card: ["#2c2f33", "#1b1d20"], serif: 'Cinzel, Georgia, serif', font: "/fonts/boardroom.css" },
  },
  dotsandboxes: {
    felt: ["#b98a5c", "#6e4a2c"],
    theme: { bar: ["#243156", "#18223f"], line: "#ffd84d", ink: "#f5f1e6", muted: "#c6cde0", card: ["#243156", "#18223f"], serif: 'Fraunces, Georgia, serif', font: "/fonts/letterpress.css" },
    tune: { key: 53, prog: [[0, "maj7"], [9, "m7"], [5, "maj7"], [7, "sus"]], bpm: 84, meter: 4, comp: "ep", pat: "arp", bass: "pluck", groove: "brush", lead: "whistle", scale: MAJOR, seed: 401, busy: 0.4, gain: 1.3 },
  },
  tictactoe: {
    felt: ["#9c7650", "#4e3420"],
    theme: { bar: ["#3a2a1e", "#271b12"], line: "#e9c46a", ink: "#f4efe2", muted: "#cfc4b0", card: ["#3a2a1e", "#271b12"], serif: '"Bebas Neue", Impact, sans-serif', font: "/fonts/boardroom.css" },
    tune: { key: 55, prog: [[0, "maj"], [5, "maj"], [9, "min"], [7, "7"]], bpm: 112, meter: 4, comp: "marimba", pat: "offbeat", bass: "pluck", groove: "shaker", lead: "whistle", scale: MAJOR, seed: 409, busy: 0.5, gain: 1.8 },
  },
  // dice and party games (Shoaib approved the "Dice and party games: own frame" canvas, 21 Nov 2026; Bingo = option A "Seaside Pier")
  yatzy: {
    felt: ["#7a4a2c", "#2e1a0e"],
    theme: { bar: ["#1c4a37", "#123326"], line: "#e8c26a", ink: "#f6efdc", muted: "#c9d8cc", card: ["#1c4a37", "#123326"], serif: "Fraunces, Georgia, serif", font: "/fonts/letterpress.css" },
    tune: { key: 51, prog: [[0, "maj7"], [9, "m7"], [2, "m7"], [7, "9"]], bpm: 96, meter: 4, comp: "piano", pat: "block", bass: "walk", groove: "brush", lead: "clarinet", swing: true, scale: MAJOR, seed: 503, busy: 0.45, gain: 1.6 },
  },
  farkle: {
    felt: ["#6b4326", "#22140a"],
    theme: { bar: ["#4a2c18", "#2e1a0c"], line: "#f0a84a", ink: "#f8ead2", muted: "#d9c3a2", card: ["#4a2c18", "#2e1a0c"], serif: "Rye, Georgia, serif", font: "/fonts/hangman.css" },
    tune: { key: 47, prog: [[0, "7"], [5, "7"], [0, "7"], [7, "7"]], bpm: 112, meter: 4, comp: "guitar", pat: "strum", bass: "oompah", groove: "shuffle", lead: "whistle", swing: true, scale: MINOR_PENT, seed: 509, busy: 0.5, gain: 1.47 },
  },
  shutthebox: {
    felt: ["#2e5566", "#0f2129"],
    theme: { bar: ["#1d3b4a", "#122833"], line: "#d9a85b", ink: "#f3ecdc", muted: "#bfd0d6", card: ["#1d3b4a", "#122833"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
    tune: { key: 50, prog: [[0, "maj"], [5, "maj"], [7, "7"], [0, "maj"], [9, "min"], [5, "maj"], [7, "7"], [0, "maj"]], bpm: 126, meter: 3, comp: "accordion", pat: "waltz", bass: "oompah", groove: "waltz", lead: "violin", scale: MAJOR, seed: 521, busy: 0.55, gain: 2 },
  },
  bingo: {
    felt: ["#bcd7e2", "#d8c3a0"],
    theme: { bar: ["#24405a", "#1a3046"], line: "#f2a07b", ink: "#fbf6ec", muted: "#c8d4de", card: ["#24405a", "#1a3046"], serif: "Fraunces, Georgia, serif", font: "/fonts/letterpress.css" },
    tune: { key: 55, prog: [[0, "add9"], [9, "m7"], [5, "maj7"], [7, "sus"]], bpm: 118, meter: 4, comp: "ep", pat: "offbeat", bass: "pluck", groove: "pop", lead: "flute", scale: MAJOR, seed: 541, busy: 0.55, gain: 1.02 },
  },
  // Seaside Pier's festive versions for the Christmas and New Year Bingo pages (Shoaib, 21 Nov 2026)
  bingoXmas: {
    felt: ["#2c6b45", "#123323"],
    theme: { bar: ["#8a1f2a", "#5e1119"], line: "#e8c26a", ink: "#fbf3e6", muted: "#e6c9c4", card: ["#7a1a24", "#4e0e15"], serif: "Fraunces, Georgia, serif", font: "/fonts/letterpress.css" },
    tune: { key: 53, prog: [[0, "maj"], [9, "min"], [5, "maj"], [7, "7"], [0, "maj"], [4, "min"], [5, "maj"], [7, "7"]], bpm: 132, meter: 3, comp: "vibes", pat: "waltz", bass: "oompah", groove: "waltz", lead: "flute", scale: MAJOR, seed: 557, busy: 0.55, gain: 1.52 },
  },
  bingoNy: {
    felt: ["#2a2466", "#0f0c2e"],
    theme: { bar: ["#1c1840", "#120f2e"], line: "#e2b23a", ink: "#fbf6e6", muted: "#c9c4e4", card: ["#1c1840", "#120f2e"], serif: "Fraunces, Georgia, serif", font: "/fonts/letterpress.css" },
    tune: { key: 50, prog: [[0, "6"], [9, "7"], [2, "m7"], [7, "7"]], bpm: 138, meter: 4, comp: "piano", pat: "stride", bass: "walk", groove: "swing", lead: "trumpet", swing: true, scale: MAJOR, seed: 563, busy: 0.55, gain: 1.6 },
  },
  // word games (Shoaib approved the "Word games: own frame" canvas, 21 Nov 2026); the Christmas / Valentine pages get festive versions
  crossword: {
    felt: ["#b89a74", "#6a5038"],
    theme: { bar: ["#24211d", "#171512"], line: "#c8402e", ink: "#f4f0e6", muted: "#c9c2b2", card: ["#24211d", "#171512"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
    tune: { key: 52, prog: [[0, "maj7"], [9, "m7"], [2, "m7"], [7, "9"]], bpm: 84, meter: 4, comp: "piano", pat: "arp", bass: "walk", groove: "brush", lead: "flute", scale: MAJOR, seed: 601, busy: 0.4, gain: 1.51 },
  },
  crosswordXmas: {
    felt: ["#2c6b45", "#123323"],
    theme: { bar: ["#8a1f2a", "#5e1119"], line: "#e8c26a", ink: "#fbf3e6", muted: "#e6c9c4", card: ["#7a1a24", "#4e0e15"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
    tune: { key: 55, prog: [[0, "maj"], [5, "maj"], [9, "min"], [7, "7"]], bpm: 126, meter: 3, comp: "vibes", pat: "waltz", bass: "oompah", groove: "waltz", lead: "flute", scale: MAJOR, seed: 607, busy: 0.5, gain: 1.57 },
  },
  crosswordVal: {
    felt: ["#f3c6d4", "#c4466e"],
    theme: { bar: ["#8c1238", "#5e0b25"], line: "#f4d27a", ink: "#fff4f6", muted: "#f3c6d4", card: ["#8c1238", "#5e0b25"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
    tune: { key: 50, prog: [[0, "maj7"], [4, "m7"], [5, "maj7"], [7, "sus"]], bpm: 92, meter: 4, comp: "ep", pat: "block", bass: "habanera", groove: "bossa", lead: "violin", scale: MAJOR, seed: 613, busy: 0.45, gain: 0.96 },
  },
  wordladder: {
    felt: ["#3a2616", "#1e130a"],
    theme: { bar: ["#233a2e", "#17271f"], line: "#c9a25a", ink: "#f3ecd8", muted: "#c4cbb8", card: ["#233a2e", "#17271f"], serif: "Marcellus, Georgia, serif", font: "/fonts/boardroom.css" },
    tune: { key: 48, prog: [[0, "add9"], [7, "add9"], [9, "m7"], [5, "maj7"]], bpm: 72, meter: 4, comp: "guitar", pat: "arp", bass: "sub", groove: "none", lead: "flute", pad: true, scale: MAJOR, seed: 617, busy: 0.35, gain: 0.66 },
  },
  wordquad: {
    felt: ["#6e5038", "#2a1c12"],
    theme: { bar: ["#2b2724", "#1c1917"], line: "#d9a441", ink: "#f2ece0", muted: "#c2b9a8", card: ["#2b2724", "#1c1917"], serif: '"Archivo Black", Impact, sans-serif', font: "/fonts/twotruths.css" },
    tune: { key: 50, prog: [[0, "6"], [9, "7"], [2, "m7"], [7, "7"]], bpm: 120, meter: 4, comp: "piano", pat: "stride", bass: "walk", groove: "swing", lead: "clarinet", swing: true, scale: MAJOR, seed: 619, busy: 0.5, gain: 1.55 },
  },
  scramble: {
    felt: ["#cdeadf", "#b4dccd"],
    theme: { bar: ["#c4473d", "#9a332b"], line: "#ffd166", ink: "#fff7ea", muted: "#ffd9d2", card: ["#c4473d", "#9a332b"], serif: '"Baloo 2", system-ui, sans-serif', font: "/fonts/boardroom.css" },
    tune: { key: 55, prog: [[0, "maj"], [9, "min"], [5, "maj"], [7, "7"]], bpm: 116, meter: 4, comp: "marimba", pat: "offbeat", bass: "pluck", groove: "pop", lead: "whistle", scale: MAJOR, seed: 631, busy: 0.55, gain: 1.8 },
  },
  scrambleXmas: {
    felt: ["#2c6b45", "#123323"],
    theme: { bar: ["#8a1f2a", "#5e1119"], line: "#e8c26a", ink: "#fbf3e6", muted: "#e6c9c4", card: ["#7a1a24", "#4e0e15"], serif: '"Baloo 2", system-ui, sans-serif', font: "/fonts/boardroom.css" },
    tune: { key: 53, prog: [[0, "maj"], [7, "7"], [7, "7"], [0, "maj"], [5, "maj"], [0, "maj"], [7, "7"], [0, "maj"]], bpm: 120, meter: 4, comp: "marimba", pat: "offbeat", bass: "oompah", groove: "polka", lead: "whistle", scale: MAJOR, seed: 641, busy: 0.5, gain: 1.8 },
  },
  groups: {
    felt: ["#c4955f", "#9a6a3e"],
    theme: { bar: ["#3a2a1e", "#271b12"], line: "#e8b04a", ink: "#f6eedf", muted: "#d6c6ad", card: ["#3a2a1e", "#271b12"], serif: '"Patrick Hand", cursive', font: "/fonts/mash.css" },
    tune: { key: 52, prog: [[0, "add9"], [5, "maj7"], [9, "m7"], [7, "sus"]], bpm: 88, meter: 4, comp: "guitar", pat: "arp", bass: "pluck", groove: "shaker", lead: "whistle", scale: MAJOR, seed: 643, busy: 0.4, gain: 2.2 },
  },
  // puzzles and quizzes (Shoaib approved the "Puzzle and quiz games: own frame" canvas, 21 Nov 2026)
  minesweeper: {
    felt: ["#b9e08a", "#5c9a3d"],
    theme: { bar: ["#2f5d2a", "#244a20"], line: "#f2c94c", ink: "#f4f7e8", muted: "#cde1b8", card: ["#2f5d2a", "#1f4019"], serif: '"Baloo 2", system-ui, sans-serif', font: "/fonts/boardroom.css" },
    tune: { key: 55, prog: [[0, "add9"], [5, "maj7"], [9, "m7"], [7, "sus"]], bpm: 100, meter: 4, comp: "guitar", pat: "arp", bass: "pluck", groove: "shaker", lead: "whistle", scale: MAJOR, seed: 701, busy: 0.45, gain: 2.0 },
  },
  sudoku: {
    felt: ["#7a5236", "#3a2618"],
    theme: { bar: ["#4a2a1c", "#3a2015"], line: "#d8b26a", ink: "#f6ecd8", muted: "#d4bea0", card: ["#4a2a1c", "#2e1910"], serif: "Fraunces, Georgia, serif", font: "/fonts/letterpress.css" },
  },
  wordsearch: {
    felt: ["#9db49a", "#3f5a44"],
    theme: { bar: ["#2e4a3a", "#22382b"], line: "#d9a95b", ink: "#f3efe2", muted: "#c3d1c2", card: ["#2e4a3a", "#1d3125"], serif: "Marcellus, Georgia, serif", font: "/fonts/boardroom.css" },
    tune: { key: 53, prog: [[0, "maj7"], [9, "m7"], [5, "maj9"], [7, "sus"]], bpm: 70, meter: 4, comp: "mandolin", pat: "arp", bass: "sub", groove: "none", lead: "flute", pad: true, scale: MAJOR, seed: 709, busy: 0.35, gain: 1.3 },
  },
  wordsearchXmas: {
    felt: ["#2c6b45", "#123323"],
    theme: { bar: ["#8a1f2a", "#5e1119"], line: "#e8c26a", ink: "#fbf3e6", muted: "#e6c9c4", card: ["#7a1a24", "#4e0e15"], serif: "Marcellus, Georgia, serif", font: "/fonts/boardroom.css" },
    tune: { key: 57, prog: [[0, "maj"], [5, "maj"], [9, "min"], [7, "7"]], bpm: 112, meter: 3, comp: "vibes", pat: "waltz", bass: "oompah", groove: "waltz", lead: "flute", scale: MAJOR, seed: 711, busy: 0.45, gain: 1.57 },
  },
  wordsearchNy: {
    felt: ["#26305e", "#0c1130"],
    theme: { bar: ["#151a3e", "#0c1030"], line: "#e8c26a", ink: "#f6f0e0", muted: "#c6c4dc", card: ["#151a3e", "#0c1030"], serif: "Marcellus, Georgia, serif", font: "/fonts/boardroom.css" },
    tune: { key: 50, prog: [[0, "6"], [9, "7"], [2, "m7"], [7, "7"]], bpm: 128, meter: 4, comp: "piano", pat: "stride", bass: "walk", groove: "swing", lead: "trumpet", swing: true, scale: MAJOR, seed: 713, busy: 0.5, gain: 1.6 },
  },
  wordsearchVal: {
    felt: ["#f3c6d4", "#c4466e"],
    theme: { bar: ["#8c1238", "#5e0b25"], line: "#f4d27a", ink: "#fff4f6", muted: "#f3c6d4", card: ["#8c1238", "#5e0b25"], serif: "Marcellus, Georgia, serif", font: "/fonts/boardroom.css" },
    tune: { key: 52, prog: [[0, "maj7"], [4, "m7"], [5, "maj7"], [7, "sus"]], bpm: 88, meter: 4, comp: "ep", pat: "block", bass: "habanera", groove: "bossa", lead: "violin", scale: MAJOR, seed: 719, busy: 0.45, gain: 0.96 },
  },
  memory: {
    felt: ["#1d7e78", "#082f2e"],
    theme: { bar: ["#0f4c4a", "#0b3a38"], line: "#e07a4f", ink: "#f6efe2", muted: "#b8d6d0", card: ["#0f4c4a", "#0a3533"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
    tune: { key: 50, prog: [[0, "7"], [1, "maj7"], [10, "m7"], [0, "7"]], bpm: 86, meter: 4, comp: "kanun", pat: "arp", bass: "pluck", groove: "darbuka", lead: "ney", scale: HIJAZ, seed: 727, busy: 0.4, gain: 1.6 },
  },
  nonograms: {
    felt: ["#8a5a86", "#2e1a32"],
    theme: { bar: ["#4a2c4f", "#38203c"], line: "#e6739f", ink: "#fbeef3", muted: "#d9bcd0", card: ["#4a2c4f", "#2e1a32"], serif: '"Patrick Hand", cursive', font: "/fonts/mash.css" },
    tune: { key: 53, prog: [[0, "add9"], [5, "maj7"], [2, "m7"], [7, "sus"]], bpm: 80, meter: 3, comp: "guitar", pat: "waltz", bass: "sub", groove: "none", lead: "flute", pad: true, scale: MAJOR, seed: 733, busy: 0.35, gain: 1.5 },
  },
  flags: {
    felt: ["#2c4479", "#0d1730"],
    theme: { bar: ["#1d2f5a", "#152447"], line: "#d9b45b", ink: "#f5efe0", muted: "#b9c4dc", card: ["#1d2f5a", "#111d3a"], serif: '"Courier Prime", ui-monospace, monospace', font: "/fonts/twotruths.css" },
  },
  mapquiz: {
    felt: ["#4a3420", "#1e140a"],
    theme: { bar: ["#3b2a1a", "#2b1e12"], line: "#d1a24a", ink: "#f6ead2", muted: "#d4c3a3", card: ["#3b2a1a", "#241810"], serif: '"Playfair Display", Georgia, serif', font: "/fonts/boardroom.css" },
  },
  xmasquiz: {
    felt: ["#a31e33", "#2c050c"],
    theme: { bar: ["#6b1020", "#520c18"], line: "#f2c14e", ink: "#fff4e0", muted: "#f0c7c0", card: ["#6b1020", "#460a14"], serif: '"Lilita One", system-ui, sans-serif', font: "/fonts/applegame.css" },
  },
  xmasquizNy: {
    felt: ["#26305e", "#0c1130"],
    theme: { bar: ["#151a3e", "#0c1030"], line: "#e8c26a", ink: "#f6f0e0", muted: "#c6c4dc", card: ["#151a3e", "#0c1030"], serif: '"Lilita One", system-ui, sans-serif', font: "/fonts/applegame.css" },
  },
  // the arcade games (21 Nov 2026, Shoaib approved the "Arcade games: own frame" canvas)
  bubbleshooter: {
    felt: ["#2a2466", "#0e0c2a"],
    theme: { bar: ["#2c2766", "#211d52"], line: "#ffd36e", ink: "#f3f0ff", muted: "#b8b2ea", card: ["#2c2766", "#1a1645"], serif: '"Baloo 2", system-ui, sans-serif', font: "/fonts/boardroom.css" },
    ownMusic: true,
  },
  // Block Puzzle "Stained Glass": jewel glass in lead came, gold every third line, a chapel at dusk
  blockpuzzle: {
    felt: ["#3a2d4a", "#0d0a12"],
    theme: { bar: ["#2a2233", "#1d1824"], line: "#d4a84a", ink: "#f6efe0", muted: "#bfb3c9", card: ["#2a2233", "#1d1824"], serif: '"Cinzel", Georgia, serif', font: "/fonts/boardroom.css" },
    ownMusic: true,
  },
  // Whack-a-Mole "County Fair": red-and-gold stall bar, Rye, a fairground polka on accordion and trumpet
  whackamole: {
    felt: ["#2a2048", "#1d1a3a"],
    theme: { bar: ["#b8282f", "#9a1f26"], line: "#ffe27a", ink: "#fff8ec", muted: "#ffd0c8", card: ["#9a1f26", "#5a1216"], serif: '"Rye", Georgia, serif', font: "/fonts/hangman.css" },
    tune: { key: 57, prog: [[0, "maj"], [0, "maj"], [7, "7"], [7, "7"], [5, "maj"], [0, "maj"], [7, "7"], [0, "maj"]], bpm: 138, meter: 4, comp: "accordion", pat: "offbeat", bass: "oompah", groove: "polka", lead: "trumpet", scale: MAJOR, seed: 241, busy: 0.6, gain: 2.1 },
  },
  // Dino Run "Volcano Sunset": plum bar, amber line, Fredoka; keeps its own gameMusic track (ownMusic)
  dinorun: {
    felt: ["#3a1d40", "#2a1428"],
    theme: { bar: ["#3a1f3f", "#2c1630"], line: "#ffb347", ink: "#fff3e6", muted: "#f0c6b8", card: ["#3a1f3f", "#24122a"], serif: '"Fredoka", system-ui, sans-serif', font: "/fonts/huddleup.css" },
    ownMusic: true,
  },
  // Snake "Sage Garden" (Shoaib picked it, 22 Nov 2026: soft, low contrast): sage bar, honey line, Fraunces; keeps its gameMusic track
  snake: {
    felt: ["#c3cfb3", "#b5c2a4"],
    theme: { bar: ["#5d7457", "#53684d"], line: "#cdbb8a", ink: "#f4f1e6", muted: "#d6dfcb", card: ["#5d7457", "#43573f"], serif: '"Fraunces", Georgia, serif', font: "/fonts/letterpress.css" },
    ownMusic: true,
  },
  // Brick Breaker "Corner Café" (Shoaib picked B, 22 Nov 2026: pleasant for every age): cocoa bar, butter line, Fredoka; café trio from gameMusic
  brickbreaker: {
    felt: ["#F3E8DB", "#E8D9C6"],
    theme: { bar: ["#A58572", "#957563"], line: "#F0D28F", ink: "#FFFAF4", muted: "#F1E2D4", card: ["#A58572", "#7E604F"], serif: '"Fredoka", system-ui, sans-serif', font: "/fonts/huddleup.css" },
    ownMusic: true,
  },
  // Pinball "Starlit Observatory" (Shoaib picked A, 22 Nov 2026): night-navy bar, brass line, Cinzel; keeps its own pinballMusic
  pinball: {
    felt: ["#1a2140", "#0f1428"],
    theme: { bar: ["#1a2140", "#141a33"], line: "#c9a35c", ink: "#f4ead2", muted: "#b9b2a0", card: ["#1a2140", "#10152a"], serif: '"Cinzel", Georgia, serif', font: "/fonts/boardroom.css" },
    ownMusic: true,
  },
  // Air Hockey "Midnight Arena" (Shoaib picked B, 22 Nov 2026: a frame round the table as it is, glowing player plates beside it):
  // night bar, lime line, Orbitron; keeps its own arena music (airMusic)
  airhockey: {
    felt: ["#0f2230", "#08121a"],
    theme: { bar: ["#0f1c26", "#0a141c"], line: "#c8f03c", ink: "#e8f3f6", muted: "#8fb3bd", card: ["#0f1c26", "#08121a"], serif: '"Orbitron", system-ui, sans-serif', font: "/fonts/orbitron.css" },
    ownMusic: true,
  },
  // Ping Pong "Sports Hall" (Shoaib picked B, 22 Nov 2026: the table as it is on a maple gym floor, a flip scoreboard beside it):
  // blue bar, yellow line, Bebas Neue; keeps its own gameMusic track (ownMusic)
  pingpong: {
    felt: ["#d6a066", "#c78c50"],
    theme: { bar: ["#2257ad", "#1f4fa0"], line: "#ffd35a", ink: "#ffffff", muted: "#c9d6ef", card: ["#2257ad", "#173f82"], serif: '"Bebas Neue", system-ui, sans-serif', font: "/fonts/boardroom.css" },
    ownMusic: true,
  },
  // Table Tennis 3D "Neon Sign" (Shoaib picked A, 22 Nov 2026: the Neon Club arena as it is, the score as a neon sign over it):
  // club-purple bar, cyan line, Tilt Neon; keeps its own club music (clubMusic)
  tabletennis: {
    felt: ["#1a0b2e", "#0c0618"],
    theme: { bar: ["#1a0b2e", "#120722"], line: "#3ee6ff", ink: "#f2ecff", muted: "#c9b8ef", card: ["#1d0d33", "#110620"], serif: '"Tilt Neon", system-ui, sans-serif', font: "/fonts/tiltneon.css" },
    ownMusic: true,
  },
  // Space Rocks "Vector Arcade": deep-space navy bar, cyan line, Orbitron; keeps its own gameMusic track (ownMusic)
  spacerocks: {
    felt: ["#0b1030", "#05060f"],
    theme: { bar: ["#0d0f24", "#090a1a"], line: "#38f2ff", ink: "#e8fbff", muted: "#9fb8dd", card: ["#0d0f24", "#070818"], serif: '"Orbitron", system-ui, sans-serif', font: "/fonts/orbitron.css" },
    ownMusic: true,
  },
  // River Crossing "Storybook": meadow-green bar, gold line, Fraunces; keeps its own gameMusic track (ownMusic)
  rivercrossing: {
    felt: ["#5a8a47", "#3c6234"],
    theme: { bar: ["#3d5a3a", "#324b30"], line: "#e9b04a", ink: "#fbf5e6", muted: "#d7e0bd", card: ["#3f5e3b", "#2f4a2d"], serif: '"Fraunces", Georgia, serif', font: "/fonts/letterpress.css" },
    ownMusic: true,
  },
};

/** The festive table for the Christmas pages (Christmas Solitaire …). */
export const XMAS_FELT: [string, string] = ["#2c6b45", "#123323"];
