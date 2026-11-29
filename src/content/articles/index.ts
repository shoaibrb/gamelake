import { games, type Game } from "@/lib/games";
import bestStartingWords from "./en/best-starting-words";
import blockPuzzleHowToPlay from "./en/how-to-play-block-puzzle";
import blockPuzzleTips from "./en/block-puzzle-tips";
import bubbleShooterTips from "./en/bubble-shooter-tips";
import castlingEnPassantStalemate from "./en/castling-en-passant-stalemate";
import checkersHowToPlay from "./en/how-to-play-checkers";
import checkersRules from "./en/checkers-rules-jumps-kings";
import checkersWin from "./en/how-to-win-checkers";
import chessBoardSetup from "./en/how-to-set-up-a-chess-board";
import chessPieces from "./en/how-chess-pieces-move";
import connect4Win from "./en/how-to-win-connect-4";
import gomokuHowToPlay from "./en/how-to-play-gomoku";
import gomokuWin from "./en/how-to-win-gomoku";
import hanafudaRules from "./en/hanafuda-rules";
import hanafudaYaku from "./en/hanafuda-yaku";
import hanafudaCards from "./en/hanafuda-cards";
import presidentRules from "./en/president-card-game-rules";
import frenchTarotHowToPlay from "./en/how-to-play-french-tarot";
import hyakuninList from "./en/hyakunin-isshu-list";
import hyakuninMemorize from "./en/how-to-memorize-hyakunin-isshu";
import shogiHowToPlay from "./en/how-to-play-shogi";
import shogiPieces from "./en/shogi-pieces";
import tsumeShogi from "./en/what-is-tsume-shogi";
import goHowToPlay from "./en/how-to-play-go";
import huddleUpHowToPlay from "./en/how-to-play-huddle-up";
import gooSquadHowToPlay from "./en/how-to-play-goo-squad";
import kiteFightHowToPlay from "./en/how-to-play-kite-fight";
import fireflyChoirHowToPlay from "./en/how-to-play-firefly-choir";
import shadowTagHowToPlay from "./en/how-to-play-shadow-tag";
import dominoRushHowToPlay from "./en/how-to-play-domino-rush";
import spotDiffHowToPlay from "./en/how-to-play-spot-the-difference";
import hiddenHowToPlay from "./en/how-to-play-hidden-objects";
import stopHowToPlay from "./en/how-to-play-categories-game";
import stopIdeas from "./en/categories-game-ideas";
import stopAnswers from "./en/categories-game-answers";
import cbnHowToPlay from "./en/how-to-play-color-by-number";
import linesHowToPlay from "./en/how-to-play-color-lines";
import fgridHowToPlay from "./en/how-to-play-football-grid";
import gtfHowToPlay from "./en/how-to-play-guess-the-footballer";
import fbingoHowToPlay from "./en/how-to-play-football-bingo";
import fquizHowToPlay from "./en/how-to-play-football-quiz";
import gkquizHowToPlay from "./en/how-to-play-general-knowledge-quiz";
import gkHowToPlay from "./en/how-to-play-goalkeeper";
import fquizQuestions from "./en/football-quiz-questions";
import gkQuestions from "./en/general-knowledge-questions";
import lingleHowToPlay from "./en/how-to-play-endless-lingle";
import arrowHowToPlay from "./en/how-to-play-arrow-words";
import wordTilesHowToPlay from "./en/how-to-play-word-tiles";
import isolationHowToPlay from "./en/how-to-play-isolation";
import gooseHowToPlay from "./en/how-to-play-goose";
import towerDefenseHowToPlay from "./en/how-to-play-tower-defense";
import dirtFlipHowToPlay from "./en/how-to-play-dirt-flip";
import okey101HowToPlay from "./en/how-to-play-101-okey";
import dashHowToPlay from "./en/how-to-play-three-legged-dash";
import starBattleSolve from "./en/how-to-solve-star-battle";
import logicPuzzlesAdults from "./en/logic-puzzles-for-adults";
import tangramWhat from "./en/what-is-a-tangram";
import tangramShapes from "./en/tangram-shapes";
import pangramWhat from "./en/what-is-a-pangram";
import wordHiveTips from "./en/word-hive-tips";
import watermelonTips from "./en/watermelon-game-tips";
import fruitOrder from "./en/fruit-merge-fruit-order";
import poolHowToPlay from "./en/how-to-play-pool";
import poolRack from "./en/how-to-rack-pool-balls";
import penaltyHowToPlay from "./en/how-to-play-penalty-shootout";
import streetFootballHowToPlay from "./en/how-to-play-street-football";
import hardestHowToPlay from "./en/how-to-play-hardest-game";
import scribbleHowToPlay from "./en/how-to-play-scribble-scuffle";
import puddleHowToPlay from "./en/how-to-play-puddle-to-sea";
import starseedHowToPlay from "./en/how-to-play-starseed";
import candyHowToPlay from "./en/how-to-play-candy-counter";
import lanternHowToPlay from "./en/how-to-play-lantern-night";
import armoryHowToPlay from "./en/how-to-play-armory-range";
import riftPatrolHowToPlay from "./en/how-to-play-rift-patrol";
import bestIdleGames from "./en/best-idle-games";
import dominoesHowToPlay from "./en/how-to-play-dominoes";
import jigsawBeginners from "./en/how-to-do-a-jigsaw-puzzle";
import jigsawFaster from "./en/how-to-do-a-jigsaw-puzzle-faster";
import ludoHowToPlay from "./en/how-to-play-ludo";
import minesweeperRules from "./en/minesweeper-rules-and-history";
import minesweeperPatterns from "./en/minesweeper-patterns";
import minesweeperWin from "./en/how-to-win-minesweeper";
import nonogramsSolve from "./en/how-to-solve-nonograms";
import nonogramsTechniques from "./en/nonogram-techniques";
import reversiWin from "./en/how-to-win-at-reversi";
import scholarsMate from "./en/how-to-win-chess-in-4-moves";
import solitaireHowToPlay from "./en/how-to-play-solitaire";
import solitaireSetup from "./en/how-to-set-up-solitaire";
import solitaireWin from "./en/how-to-win-solitaire";
import sudokuBeginners from "./en/how-to-play-sudoku";
import sudokuBrain from "./en/is-sudoku-good-for-your-brain";
import sudokuStuck from "./en/sudoku-when-stuck";
import tttWin from "./en/how-to-win-tic-tac-toe";
import waterSortHowToPlay from "./en/how-to-play-water-sort-puzzle";
import waterSortTips from "./en/water-sort-puzzle-tips";
import crosswordBeginners from "./en/how-to-do-a-crossword-puzzle";
import g2048HowToPlay from "./en/how-to-play-2048";
import g2048Win from "./en/how-to-win-2048";
import seaBattleHowToPlay from "./en/how-to-play-sea-battle";
import snakeBeat from "./en/how-to-beat-the-snake-game";
import snakeHistory from "./en/snake-game-history";
import wordSearchFast from "./en/how-to-find-words-in-a-word-search";
import wordSearchKids from "./en/word-search-for-kids";
import freecellHowToPlay from "./en/how-to-play-freecell";
import freecellStrategy from "./en/freecell-strategy";
import mahjongHowToPlay from "./en/how-to-play-mahjong-solitaire";
import mahjongStrategy from "./en/mahjong-solitaire-strategy";
import seaBattleStrategy from "./en/sea-battle-strategy";
import spiderHowToPlay from "./en/how-to-play-spider-solitaire";
import spiderStrategy from "./en/spider-solitaire-strategy";
import tttStrategy from "./en/tic-tac-toe-strategy";
import fourInARowHowToPlay from "./en/how-to-play-four-in-a-row";
import dominoesStrategy from "./en/dominoes-strategy";
import dominoesScore from "./en/how-to-keep-score-in-dominoes";
import mexicanTrain from "./en/how-to-play-mexican-train-dominoes";
import reversiHowToPlay from "./en/how-to-play-reversi";
import ludoStrategy from "./en/ludo-strategy";
import wordGameStrategy from "./en/5-letter-word-game-strategy";
import bubbleHowToPlay from "./en/how-to-play-bubble-shooter";
import seaBattleOnline from "./en/play-sea-battle-online-with-friends";
import fourInARowOnline from "./en/play-4-in-a-row-online-with-friends";
import ludoOnline from "./en/play-ludo-online-with-friends";
import chessOnline from "./en/play-chess-online-with-friends";
import spaceRocksHowToPlay from "./en/how-to-play-asteroid-game";
import spaceRocksTips from "./en/asteroid-game-tips";
import miniGolfHowToPlay from "./en/how-to-play-mini-golf";
import miniGolfTips from "./en/mini-golf-tips";
import miniGolfObstacles from "./en/mini-golf-obstacles";
import brickBreakerHowToPlay from "./en/how-to-play-brick-breaker";
import brickBreakerTips from "./en/brick-breaker-tips";
import brickBreakerHistory from "./en/brick-breaker-history";
import pinballHowToPlay from "./en/how-to-play-pinball";
import pinballTips from "./en/pinball-tips";
import whackTips from "./en/whack-a-mole-tips";
import whatIsWhackAMole from "./en/what-is-whack-a-mole";
import airHockeyHowToPlay from "./en/how-to-play-air-hockey";
import airHockeyTips from "./en/air-hockey-tips";
import airHockeyHistory from "./en/air-hockey-history";
import howToDrift from "./en/how-to-drift";
import ragdollFightTips from "./en/ragdoll-fight-tips";
import howToPlayRooftop from "./en/how-to-play-rooftop-scramble";
import parkourRaceTips from "./en/parkour-race-tips";
import endlessRunnerGames from "./en/endless-runner-games";
import playRooftopWithFriends from "./en/play-rooftop-scramble-with-friends";
import whatIsAParry from "./en/what-is-a-parry";
import whatIsRagdollPhysics from "./en/what-is-ragdoll-physics";
import whatIsDrifting from "./en/what-is-drifting";
import bestDriftCars from "./en/best-drift-cars";
import crazyEightsRules from "./en/crazy-eights-rules";
import mauMauRules from "./en/mau-mau-rules";
import makaoRules from "./en/makao-rules";
import dinoHowToPlay from "./en/how-to-play-dinosaur-game";
import dinoTips from "./en/dinosaur-game-high-score-tips";
import pingPongHowToPlay from "./en/how-to-play-ping-pong";
import pingPongTips from "./en/ping-pong-tips";
import pingPongVsTableTennis from "./en/ping-pong-vs-table-tennis";
import mancalaHowToPlay from "./en/how-to-play-mancala";
import mancalaStrategy from "./en/mancala-strategy";
import heartsHowToPlay from "./en/how-to-play-hearts";
import heartsStrategy from "./en/hearts-strategy";
import heartsMoon from "./en/shooting-the-moon-hearts";
import spadesHowToPlay from "./en/how-to-play-spades";
import spadesScoring from "./en/spades-scoring";
import spadesStrategy from "./en/spades-strategy";
import pyramidHowToPlay from "./en/how-to-play-pyramid-solitaire";
import pyramidStrategy from "./en/pyramid-solitaire-strategy";
import golfHowToPlay from "./en/how-to-play-golf-solitaire";
import golfStrategy from "./en/golf-solitaire-strategy";
import tripeaksHowToPlay from "./en/how-to-play-tripeaks-solitaire";
import tripeaksStrategy from "./en/tripeaks-solitaire-strategy";
import scrambleChristmas from "./en/christmas-word-scramble";
import xmasTrivia from "./en/christmas-trivia-questions";
import xmasRiddles from "./en/christmas-riddles-with-answers";
import xmasParty from "./en/christmas-party-games";
import nyParty from "./en/new-years-eve-party-games";
import nyTrivia from "./en/new-year-trivia-questions";
import scrambleThanksgiving from "./en/thanksgiving-word-scramble";
import scrambleHalloween from "./en/halloween-word-scramble";
import scrambleHowTo from "./en/how-to-unscramble-words";
import groupsHowToPlay from "./en/how-to-play-word-groups";
import groupsStrategy from "./en/word-groups-strategy";
import stbHowToPlay from "./en/how-to-play-shut-the-box";
import stbStrategy from "./en/shut-the-box-strategy";
import morrisHowToPlay from "./en/how-to-play-nine-mens-morris";
import morrisStrategy from "./en/nine-mens-morris-strategy";
import pinochleHowToPlay from "./en/how-to-play-pinochle";
import pinochleScoring from "./en/pinochle-scoring-and-meld";
import pinochleBidding from "./en/pinochle-bidding-strategy";
import burracoHowToPlay from "./en/how-to-play-burraco";
import burracoRules from "./en/burraco-rules";
import burracoScoring from "./en/burraco-scoring";
import burracoStrategy from "./en/burraco-strategy";
import scala40HowToPlay from "./en/how-to-play-scala-40";
import scala40Rules from "./en/scala-40-rules";
import scala40Strategy from "./en/scala-40-strategy";
import machiavelliHowToPlay from "./en/how-to-play-machiavelli";
import machiavelliRules from "./en/machiavelli-rules";
import machiavelliStrategy from "./en/machiavelli-strategy";
import briscolaHowToPlay from "./en/how-to-play-briscola";
import briscolaRules from "./en/briscola-rules";
import briscolaStrategy from "./en/briscola-strategy";
import mqAfrica from "./en/countries-of-africa";
import mqCentral from "./en/central-american-countries";
import mqSouth from "./en/south-american-countries";
import flagsLookAlike from "./en/flags-that-look-alike";
import flagsLearn from "./en/how-to-learn-flags-of-the-world";
import flagsByShape from "./en/guess-the-country-by-shape";
import wordquadHowToPlay from "./en/how-to-play-word-guess-quad";
import wordquadStrategy from "./en/word-guess-quad-strategy";
import wordquadEight from "./en/8-word-guess-tips";
import klaverjassenHowToPlay from "./en/how-to-play-klaverjassen";
import toepenHowToPlay from "./en/how-to-play-toepen";
import ohHellHowToPlay from "./en/how-to-play-oh-hell";
import klaverjassenScoring from "./en/klaverjassen-scoring";
import tressetteHowToPlay from "./en/how-to-play-tressette";
import tressetteRules from "./en/tressette-rules";
import tressetteStrategy from "./en/tressette-strategy";
import scopaHowToPlay from "./en/how-to-play-scopa";
import scopaRules from "./en/scopa-rules";
import scopaStrategy from "./en/scopa-strategy";

import trucoHowToPlay from "./en/how-to-play-truco";
import trucoStrategy from "./en/truco-strategy";
import farkleRules from "./en/farkle-rules";
import missionariesCannibals from "./en/missionaries-and-cannibals-solution";
import farkleScoring from "./en/farkle-scoring";
import farkleStrategy from "./en/farkle-strategy";
import okeyHowToPlay from "./en/how-to-play-okey";
import okeyStrategy from "./en/okey-strategy";
import batakHowToPlay from "./en/how-to-play-batak";
import batakStrategy from "./en/batak-strategy";
import beloteHowToPlay from "./en/how-to-play-belote";
import beloteScoring from "./en/belote-scoring";
import ccHowToPlay from "./en/how-to-play-chinese-checkers";
import ccStrategy from "./en/chinese-checkers-strategy";
import bgHowToPlay from "./en/how-to-play-backgammon";
import bgSetup from "./en/how-to-set-up-backgammon";
import bgStrategy from "./en/backgammon-strategy";
import wlHowToPlay from "./en/how-to-play-word-ladder";
import wlExamples from "./en/word-ladder-examples";
import wlTips from "./en/word-ladder-tips";
import cribHowToPlay from "./en/how-to-play-cribbage";
import cribScoring from "./en/cribbage-scoring";
import cribBest from "./en/best-cribbage-hand-and-strategy";
import cardGamesCouples from "./en/card-games-for-couples";
import thisOrThatQuestions from "./en/this-or-that-questions";
import thisOrThatCouples from "./en/this-or-that-questions-for-couples";
import howWellPartner from "./en/how-well-do-you-know-your-partner";
import hangHard from "./en/hard-hangman-words";
import hangGood from "./en/good-hangman-words";
import hangHowTo from "./en/how-to-play-hangman";
import yatzyHowTo from "./en/how-to-play-yatzy";
import yatzyStrategy from "./en/yatzy-strategy";
import dabHowTo from "./en/how-to-play-dots-and-boxes";
import dabWin from "./en/how-to-win-dots-and-boxes";
import memHowTo from "./en/how-to-play-memory-card-game";
import memTips from "./en/memory-game-tips";
import cwTips from "./en/crossword-tips";
import type { Article } from "./types";
import a_36QuestionsToFallInLove from "./en/36-questions-to-fall-in-love";
import a_anniversaryQuestionsForCouples from "./en/anniversary-questions-for-couples";
import a_dateNightQuestions from "./en/date-night-questions";
import a_deepQuestionsForCouples from "./en/deep-questions-for-couples";
import a_firstDateQuestions from "./en/first-date-questions";
import a_dateNightIdeasAtHome from "./en/date-night-ideas-at-home";
import a_coupleDrawingIdeas from "./en/couple-drawing-ideas";
import a_drawingPrompts from "./en/drawing-prompts";
import a_drawingGameWords from "./en/drawing-game-words";
import a_howToPlayGuessTheDrawing from "./en/how-to-play-guess-the-drawing";
import a_virtualDateIdeas from "./en/virtual-date-ideas";
import a_flirtyQuestionsForCouples from "./en/flirty-questions-for-couples";
import a_neverHaveIEverQuestions from "./en/never-have-i-ever-questions";
import a_wouldYouRatherQuestions from "./en/would-you-rather-questions";
import a_whosMostLikelyToQuestions from "./en/whos-most-likely-to-questions";
import a_flirtyQuestionsToAskAGirl from "./en/flirty-questions-to-ask-a-girl";
import a_flirtyQuestionsToAskAGuy from "./en/flirty-questions-to-ask-a-guy";
import a_hotTakesQuestionsForCouples from "./en/hot-takes-questions-for-couples";
import a_howWellDoYouKnowMeQuestions from "./en/how-well-do-you-know-me-questions";
import a_longDistanceRelationshipQuestions from "./en/long-distance-relationship-questions";
import a_mostLikelyToQuestionsForCouples from "./en/most-likely-to-questions-for-couples";
import a_neverHaveIEverQuestionsForCouples from "./en/never-have-i-ever-questions-for-couples";
import a_redFlagGreenFlagGame from "./en/red-flag-green-flag-game";
import a_truthOrDareQuestionsForCouples from "./en/truth-or-dare-questions-for-couples";
import a_wouldYouRatherQuestionsForCouples from "./en/would-you-rather-questions-for-couples";
import a_longDistanceRelationshipGames from "./en/long-distance-relationship-games";
import a_loveLanguageQuizForCouples from "./en/love-language-quiz-for-couples";
import a_questionsToAskYourBoyfriend from "./en/questions-to-ask-your-boyfriend";
import a_questionsToAskYourCrush from "./en/questions-to-ask-your-crush";
import a_questionsToAskYourGirlfriend from "./en/questions-to-ask-your-girlfriend";
import a_relationshipQuestionsForCouples from "./en/relationship-questions-for-couples";
import a_onlineGamesForCouples from "./en/online-games-for-couples";
import a_seesawGameTips from "./en/seesaw-game-tips";
import a_balanceGames from "./en/balance-games";
import a_rhythmGamesBetter from "./en/how-to-get-better-at-rhythm-games";
import a_ttIdeas from "./en/two-truths-and-a-lie-ideas";
import a_ttHowTo from "./en/how-to-play-two-truths-and-a-lie";
import a_erPuzzles from "./en/escape-room-puzzles";
import a_erTips from "./en/escape-room-tips";

/** English strategy guides, in the order they're listed on /guides/. */
export const articles: Article[] = [
  tttWin,
  tttStrategy,
  chessBoardSetup,
  chessPieces,
  castlingEnPassantStalemate,
  scholarsMate,
  chessOnline,
  solitaireHowToPlay,
  solitaireSetup,
  solitaireWin,
  spiderHowToPlay,
  spiderStrategy,
  freecellHowToPlay,
  freecellStrategy,
  mahjongHowToPlay,
  mahjongStrategy,
  minesweeperWin,
  minesweeperRules,
  minesweeperPatterns,
  sudokuBeginners,
  sudokuStuck,
  sudokuBrain,
  fourInARowHowToPlay,
  connect4Win,
  gomokuHowToPlay,
  gomokuWin,
  hanafudaRules,
  hanafudaYaku,
  hanafudaCards,
  presidentRules,
  frenchTarotHowToPlay,
  hyakuninList,
  hyakuninMemorize,
  shogiHowToPlay,
  shogiPieces,
  goHowToPlay,
  huddleUpHowToPlay,
  gooSquadHowToPlay,
  kiteFightHowToPlay,
  fireflyChoirHowToPlay,
  shadowTagHowToPlay,
  dominoRushHowToPlay,
  spotDiffHowToPlay,
  hiddenHowToPlay,
  stopHowToPlay,
  stopIdeas,
  stopAnswers,
  cbnHowToPlay,
  linesHowToPlay,
  fgridHowToPlay,
  gtfHowToPlay,
  fbingoHowToPlay,
  fquizHowToPlay,
  gkquizHowToPlay,
  gkHowToPlay,
  fquizQuestions,
  gkQuestions,
  lingleHowToPlay,
  arrowHowToPlay,
  wordTilesHowToPlay,
  isolationHowToPlay,
  gooseHowToPlay,
  towerDefenseHowToPlay,
  dirtFlipHowToPlay,
  okey101HowToPlay,
  dashHowToPlay,
  tsumeShogi,
  starBattleSolve,
  logicPuzzlesAdults,
  tangramWhat,
  tangramShapes,
  pangramWhat,
  wordHiveTips,
  watermelonTips,
  fruitOrder,
  poolHowToPlay,
  poolRack,
  penaltyHowToPlay,
  streetFootballHowToPlay,
  hardestHowToPlay,
  scribbleHowToPlay,
  puddleHowToPlay,
  starseedHowToPlay,
  candyHowToPlay,
  lanternHowToPlay,
  armoryHowToPlay,
  riftPatrolHowToPlay,
  bestIdleGames,
  fourInARowOnline,
  seaBattleStrategy,
  seaBattleOnline,
  checkersHowToPlay,
  checkersRules,
  checkersWin,
  jigsawBeginners,
  jigsawFaster,
  bubbleHowToPlay,
  bubbleShooterTips,
  blockPuzzleHowToPlay,
  blockPuzzleTips,
  bestStartingWords,
  wordGameStrategy,
  ludoHowToPlay,
  ludoStrategy,
  ludoOnline,
  reversiHowToPlay,
  reversiWin,
  waterSortHowToPlay,
  missionariesCannibals,
  waterSortTips,
  nonogramsSolve,
  nonogramsTechniques,
  dominoesHowToPlay,
  g2048HowToPlay,
  g2048Win,
  seaBattleHowToPlay,
  snakeBeat,
  snakeHistory,
  wordSearchFast,
  wordSearchKids,
  crosswordBeginners,
  dominoesStrategy,
  dominoesScore,
  mexicanTrain,
  spaceRocksHowToPlay,
  spaceRocksTips,
  miniGolfHowToPlay,
  miniGolfTips,
  miniGolfObstacles,
  brickBreakerHowToPlay,
  brickBreakerTips,
  brickBreakerHistory,
  pinballHowToPlay,
  pinballTips,
  whatIsWhackAMole,
  whackTips,
  airHockeyHowToPlay,
  airHockeyTips,
  airHockeyHistory,
  howToDrift,
  whatIsDrifting,
  bestDriftCars,
  ragdollFightTips,
  howToPlayRooftop,
  parkourRaceTips,
  endlessRunnerGames,
  playRooftopWithFriends,
  whatIsAParry,
  whatIsRagdollPhysics,
  crazyEightsRules,
  mauMauRules,
  makaoRules,
  dinoHowToPlay,
  dinoTips,
  pingPongHowToPlay,
  pingPongTips,
  pingPongVsTableTennis,
  mancalaHowToPlay,
  mancalaStrategy,
  heartsHowToPlay,
  heartsStrategy,
  heartsMoon,
  spadesHowToPlay,
  spadesScoring,
  spadesStrategy,
  pyramidHowToPlay,
  pyramidStrategy,
  golfHowToPlay,
  golfStrategy,
  tripeaksHowToPlay,
  tripeaksStrategy,
  scrambleHowTo,
  scrambleChristmas,
  xmasTrivia,
  xmasRiddles,
  xmasParty,
  nyParty,
  nyTrivia,
  scrambleThanksgiving,
  scrambleHalloween,
  groupsHowToPlay,
  groupsStrategy,
  farkleRules,
  farkleScoring,
  farkleStrategy,
  okeyHowToPlay,
  okeyStrategy,
  batakHowToPlay,
  batakStrategy,
  beloteHowToPlay,
  beloteScoring,
  ccHowToPlay,
  ccStrategy,
  bgHowToPlay,
  bgSetup,
  bgStrategy,
  wlHowToPlay,
  wlExamples,
  wlTips,
  stbHowToPlay,
  stbStrategy,
  morrisHowToPlay,
  morrisStrategy,
  pinochleHowToPlay,
  pinochleScoring,
  pinochleBidding,
  burracoHowToPlay,
  burracoRules,
  burracoScoring,
  burracoStrategy,
  scala40HowToPlay,
  scala40Rules,
  scala40Strategy,
  machiavelliHowToPlay,
  machiavelliRules,
  machiavelliStrategy,
  scopaHowToPlay,
  scopaRules,
  scopaStrategy,
  klaverjassenHowToPlay,
  toepenHowToPlay,
  ohHellHowToPlay,
  klaverjassenScoring,
  tressetteHowToPlay,
  tressetteRules,
  tressetteStrategy,
  wordquadHowToPlay,
  wordquadStrategy,
  wordquadEight,
  flagsLookAlike,
  flagsLearn,
  flagsByShape,
  mqAfrica,
  mqCentral,
  mqSouth,
  briscolaHowToPlay,
  briscolaRules,
  briscolaStrategy,
  trucoHowToPlay,
  trucoStrategy,
  cribHowToPlay,
  cribScoring,
  cribBest,
  cardGamesCouples,
  thisOrThatQuestions,
  thisOrThatCouples,
  howWellPartner,
  hangHowTo,
  hangHard,
  hangGood,
  yatzyHowTo,
  yatzyStrategy,
  dabHowTo,
  dabWin,
  memHowTo,
  memTips,
  cwTips,
  a_36QuestionsToFallInLove,
  a_anniversaryQuestionsForCouples,
  a_dateNightQuestions,
  a_deepQuestionsForCouples,
  a_firstDateQuestions,
  a_flirtyQuestionsForCouples,
  a_hotTakesQuestionsForCouples,
  a_howWellDoYouKnowMeQuestions,
  a_longDistanceRelationshipQuestions,
  a_mostLikelyToQuestionsForCouples,
  a_neverHaveIEverQuestionsForCouples,
  a_redFlagGreenFlagGame,
  a_truthOrDareQuestionsForCouples,
  a_wouldYouRatherQuestionsForCouples,
  a_longDistanceRelationshipGames,
  a_loveLanguageQuizForCouples,
  a_questionsToAskYourBoyfriend,
  a_questionsToAskYourCrush,
  a_questionsToAskYourGirlfriend,
  a_relationshipQuestionsForCouples,
  a_dateNightIdeasAtHome,
  a_coupleDrawingIdeas,
  a_drawingPrompts,
  a_howToPlayGuessTheDrawing,
  a_drawingGameWords,
  a_virtualDateIdeas,
  a_neverHaveIEverQuestions,
  a_wouldYouRatherQuestions,
  a_whosMostLikelyToQuestions,
  a_flirtyQuestionsToAskAGirl,
  a_flirtyQuestionsToAskAGuy,
  a_onlineGamesForCouples,
  a_seesawGameTips,
  a_balanceGames,
  a_rhythmGamesBetter,
  a_ttIdeas,
  a_ttHowTo,
  a_erPuzzles,
  a_erTips,
];

export const guidesPath = "/guides/";

export function articlePath(a: Article) {
  return `/guides/${a.slug}/`;
}

export function findArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** English guides published for a game (sources marked `noEn` are left out). */
export function articlesForGame(gameId: string): Article[] {
  return articles.filter((a) => a.game === gameId && !a.noEn);
}

export function gameOf(a: Article): Game {
  const g = games.find((x) => x.id === a.game);
  if (!g) throw new Error(`Guide ${a.slug} points to unknown game ${a.game}`);
  return g;
}

/** Games that have guides, in the site's game order. */
export function gamesWithGuides(): Game[] {
  return games.filter((g) => articles.some((a) => a.game === g.id && !a.noEn));
}
