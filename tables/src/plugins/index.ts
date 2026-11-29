/** Every game the table server can run. Add a line per game (and its meta in tableProtocol.ts). */
import type { TableGame } from "../../../src/games/shared/tableProtocol";
import { checkers } from "./checkers";
import { chess } from "./chess";
import { connect4 } from "./connect4";
import { gomoku } from "./gomoku";
import { isolation } from "./isolation";
import { crossword } from "./crossword";
import { g2048 } from "./g2048";
import { minesweeper } from "./minesweeper";
import { nonograms } from "./nonograms";
import { ludo } from "./ludo";
import { reversi } from "./reversi";
import { sudoku } from "./sudoku";
import { tictactoe } from "./tictactoe";
import { battleship } from "./battleship";
import { brickbreaker } from "./brickbreaker";
import { dominoes } from "./dominoes";
import { jigsaw } from "./jigsaw";
import type { Plugin } from "./types";
import { couplePlugins } from "./couples";
import { wordguess } from "./wordguess";
import { lingle } from "./lingle";
import { watersort } from "./watersort";
import { wordsearch } from "./wordsearch";
import { spacerocks } from "./spacerocks";
import { minigolf } from "./minigolf";
import { pinball } from "./pinball";
import { whackamole } from "./whackamole";
import { applegame } from "./applegame";
import { puddle } from "./puddle";
import { starseed } from "./starseed";
import { candycounter } from "./candycounter";
import { lanternnight } from "./lanternnight";
import { reaction } from "./reaction";
import { typing } from "./typing";
import { maze } from "./maze";
import { arrowwords } from "./arrowwords";
import { dirtflip } from "./dirtflip";
import { yutnori } from "./yutnori";
import { goose } from "./goose";
import { karuta } from "./karuta";
import { spotdiff } from "./spotdiff";
import { hidden } from "./hidden";
import { janggi } from "./janggi";
import { go } from "./go";
import { wordchain } from "./wordchain";
import { wordtiles } from "./wordtiles";
import { stop } from "./stop";
import { colorbynumber } from "./colorbynumber";
import { colorlines } from "./colorlines";
import { footballgrid } from "./footballgrid";
import { guessfootballer } from "./guessfootballer";
import { footballbingo } from "./footballbingo";
import { footballquiz } from "./footballquiz";
import { gkquiz } from "./gkquiz";
import { goalkeeper } from "./goalkeeper";
import { shogi } from "./shogi";
import { koikoi } from "./koikoi";
import { penalty } from "./penalty";
import { streetfootball } from "./streetfootball";
import { daifugo } from "./daifugo";
import { tarot } from "./tarot";
import { dinorun } from "./dinorun";
import { pingpong } from "./pingpong";
import { airhockey } from "./airhockey";
import { tabletennis } from "./tabletennis";
import { drift } from "./drift";
import { rooftop } from "./rooftop";
import { stickragdoll } from "./stickragdoll";
import { mancala } from "./mancala";
import { scramble } from "./scramble";
import { groups } from "./groups";
import { hearts } from "./hearts";
import { crazyeights } from "./crazyeights";
import { spades } from "./spades";
import { belote } from "./belote";
import { klaverjassen } from "./klaverjassen";
import { toepen } from "./toepen";
import { plump } from "./plump";
import { chinesecheckers } from "./chinesecheckers";
import { batak } from "./batak";
import { farkle } from "./farkle";
import { okey } from "./okey";
import { okey101 } from "./okey101";
import { wordladder } from "./wordladder";
import { backgammon } from "./backgammon";
import { pool } from "./pool";
import { hangman } from "./hangman";
import { yatzy } from "./yatzy";
import { dotsandboxes } from "./dotsandboxes";
import { morris } from "./morris";
import { truco } from "./truco";
import { cribbage } from "./cribbage";
import { thisorthat } from "./thisorthat";
import { lovetester } from "./lovetester";
import { minddial } from "./minddial";
import { twotruths } from "./twotruths";
import { escaperoom } from "./escaperoom";
import { memory } from "./memory";
import { pinochle } from "./pinochle";
import { burraco } from "./burraco";
import { scala40 } from "./scala40";
import { briscola } from "./briscola";
import { scopa } from "./scopa";
import { tressette } from "./tressette";
import { machiavelli } from "./machiavelli";
import { shutthebox } from "./shutthebox";
import { drawtogether } from "./drawtogether";
import { heartstring } from "./heartstring";
import { cindercove } from "./cindercove";
import { scribble } from "./scribble";
import { armory } from "./armory";
import { towerdefense } from "./towerdefense";
import { huddleup } from "./huddleup";
import { goosquad } from "./goosquad";
import { kitefight } from "./kitefight";
import { fireflychoir } from "./fireflychoir";
import { shadowtag } from "./shadowtag";
import { dominorush } from "./dominorush";
import { threelegged } from "./threelegged";
import { seesaw } from "./seesaw";
import { duet } from "./duet";
import { hopsketch } from "./hopsketch";
import { xmasquiz } from "./xmasquiz";
import { bingo } from "./bingo";

export const PLUGINS: Record<TableGame, Plugin> = {
  connect4,
  gomoku,
  isolation,
  checkers,
  chess,
  crossword,
  tictactoe,
  reversi,
  wordguess,
  lingle,
  wordsearch,
  sudoku,
  minesweeper,
  nonograms,
  battleship,
  dominoes,
  ludo,
  watersort,
  jigsaw,
  "2048": g2048,
  spacerocks,
  minigolf,
  brickbreaker,
  pinball,
  whackamole,
  applegame,
  puddle,
  starseed,
  candycounter,
  lanternnight,
  reaction,
  typing,
  maze,
  arrowwords,
  dirtflip,
  yutnori,
  goose,
  karuta,
  spotdiff,
  hidden,
  janggi,
  go,
  wordchain,
  wordtiles,
  stop,
  colorbynumber,
  colorlines,
  footballgrid,
  guessfootballer,
  footballbingo,
  footballquiz,
  gkquiz,
  goalkeeper,
  shogi,
  koikoi,
  penalty,
  streetfootball,
  daifugo,
  tarot,
  dinorun,
  pingpong,
  airhockey,
  tabletennis,
  drift,
  rooftop,
  stickragdoll,
  mancala,
  scramble,
  groups,
  hearts,
  crazyeights,
  spades,
  belote,
  klaverjassen,
  toepen,
  plump,
  chinesecheckers,
  batak,
  farkle,
  okey,
  okey101,
  wordladder,
  backgammon,
  pool,
  hangman,
  yatzy,
  dotsandboxes,
  morris,
  truco,
  cribbage,
  thisorthat,
  lovetester,
  minddial,
  twotruths,
  escaperoom,
  ...couplePlugins,
  memory,
  pinochle,
  burraco,
  scala40,
  machiavelli,
  briscola,
  scopa,
  tressette,
  shutthebox,
  drawtogether,
  heartstring,
  cindercove,
  scribble,
  armory,
  towerdefense,
  huddleup,
  goosquad,
  kitefight,
  fireflychoir,
  shadowtag,
  dominorush,
  threelegged,
  seesaw,
  duet,
  hopsketch,
  xmasquiz,
  bingo,
};
