import type { Game } from "@/lib/games";
import { GameIdProvider } from "@/games/shared/SponsorContext";
import { coverAlt } from "@/lib/games";
import { getDictionary, type Locale } from "@/lib/i18n";
import { guideSet } from "@/content/guides";
import { CoachProvider } from "@/games/shared/Coach";
import { quickStart } from "@/content/quickstart";
import { Minesweeper } from "@/games/minesweeper/Minesweeper";
import { Sudoku } from "@/games/sudoku/Sudoku";
import { WordSearch } from "@/games/wordsearch/WordSearch";
import { TicTacToe } from "@/games/tictactoe/TicTacToe";
import { Connect4 } from "@/games/connect4/Connect4";
import { Snake } from "@/games/snake/Snake";
import { Chess } from "@/games/chess/Chess";
import { Checkers } from "@/games/checkers/Checkers";
import { Dominoes } from "@/games/dominoes/Dominoes";
import { Crossword } from "@/games/crossword/Crossword";
import { Solitaire } from "@/games/solitaire/Solitaire";
import { Spider } from "@/games/spider/Spider";
import { FreeCell } from "@/games/freecell/FreeCell";
import { Mahjong } from "@/games/mahjong/Mahjong";
import { G2048 } from "@/games/g2048/G2048";
import { BlockPuzzle } from "@/games/blockpuzzle/BlockPuzzle";
import { Jigsaw } from "@/games/jigsaw/Jigsaw";
import { Nonograms } from "@/games/nonograms/Nonograms";
import { Battleship } from "@/games/battleship/Battleship";
import { BubbleShooter } from "@/games/bubbleshooter/BubbleShooter";
import { WordGuess } from "@/games/wordguess/WordGuess";
import { Reversi } from "@/games/reversi/Reversi";
import { Ludo } from "@/games/ludo/Ludo";
import { WaterSort } from "@/games/watersort/WaterSort";
import { SpaceRocks } from "@/games/spacerocks/SpaceRocks";
import { MiniGolf } from "@/games/minigolf/MiniGolf";
import { BrickBreaker } from "@/games/brickbreaker/BrickBreaker";
import { Pinball } from "@/games/pinball/Pinball";
import { WhackAMole } from "@/games/whackamole/WhackAMole";
import { AirHockey } from "@/games/airhockey/AirHockey";
import { DinoRun } from "@/games/dinorun/DinoRun";
import { PingPong } from "@/games/pingpong/PingPong";
import { Mancala } from "@/games/mancala/Mancala";
import { Scramble } from "@/games/scramble/Scramble";
import { Groups } from "@/games/groups/Groups";
import { Hearts } from "@/games/hearts/Hearts";
import { Spades } from "@/games/spades/Spades";
import { Belote } from "@/games/belote/Belote";
import { Batak } from "@/games/batak/Batak";
import { Pinochle } from "@/games/pinochle/Pinochle";
import { Farkle } from "@/games/farkle/Farkle";
import { Yatzy } from "@/games/yatzy/Yatzy";
import { Okey } from "@/games/okey/Okey";
import { Pyramid } from "@/games/pyramid/Pyramid";
import { ChineseCheckers } from "@/games/chinesecheckers/ChineseCheckers";
import { DotsAndBoxes } from "@/games/dotsandboxes/DotsAndBoxes";
import { Morris } from "@/games/morris/Morris";
import { Truco } from "@/games/truco/Truco";
import { WordLadder } from "@/games/wordladder/WordLadder";
import { RiverCrossing } from "@/games/rivercrossing/RiverCrossing";
import { Hangman } from "@/games/hangman/Hangman";
import { Memory } from "@/games/memory/Memory";
import { ThisOrThat } from "@/games/thisorthat/ThisOrThat";
import { CoupleGame } from "@/games/couples/CoupleGame";
import { isDeck } from "@/games/couples/registry";
import { ShutTheBox } from "@/games/shutthebox/ShutTheBox";
import { Golf } from "@/games/golf/Golf";
import { TriPeaks } from "@/games/tripeaks/TriPeaks";
import { Backgammon } from "@/games/backgammon/Backgammon";
import { Cribbage } from "@/games/cribbage/Cribbage";
import { GameArt } from "./GameArt";
import s from "./site.module.css";
import type { Variant } from "@/lib/variants";

/**
 * The game itself (with its short first-time "How to play" card), as shown inside the
 * player on the game page and inside the embed frame. A server component: each page
 * only loads the code of the one game it renders.
 */
export function GameBody({ locale, game, variant }: { locale: Locale; game: Game; variant?: Variant }) {
  const t = getDictionary(locale);
  const gs = guideSet(locale);
  const guide = gs.games[variant ? variant.id : game.id] ?? gs.games[game.id];
  const v = variant?.id;
  return (
    <GameIdProvider id={game.id}>
    <CoachProvider
      locale={locale}
      coach={
        guide
          ? {
              id: v ?? game.id,
              title: variant ? variant.name[locale] : game.name[locale],
              kicker: gs.labels.howToPlay.replace(/\?$/, ""),
              // three short lines for the first-time card; the full guide stays on the page
              steps: quickStart(locale, v ?? game.id, game.id) ?? guide.howTo.slice(0, 3),
            }
          : null
      }
    >
      {game.id === "minesweeper" ? (
        <Minesweeper locale={locale} />
      ) : game.id === "sudoku" ? (
        <Sudoku locale={locale} />
      ) : game.id === "wordsearch" ? (
        <WordSearch locale={locale} variant={v === "wordsearch-hard" ? "hard" : v === "wordsearch-kids" ? "kids" : undefined} />
      ) : game.id === "tictactoe" ? (
        <TicTacToe locale={locale} />
      ) : game.id === "connect4" ? (
        <Connect4 locale={locale} />
      ) : game.id === "snake" ? (
        <Snake locale={locale} />
      ) : game.id === "reversi" ? (
        <Reversi locale={locale} />
      ) : game.id === "chess" ? (
        <Chess locale={locale} />
      ) : game.id === "checkers" ? (
        <Checkers locale={locale} />
      ) : game.id === "dominoes" ? (
        <Dominoes locale={locale} />
      ) : game.id === "solitaire" ? (
        <Solitaire locale={locale} turn3={v === "solitaire-turn-3"} />
      ) : game.id === "spider" ? (
        <Spider locale={locale} suits={v === "spider-4-suits" ? 4 : v === "spider-1-suit" ? 1 : undefined} />
      ) : game.id === "freecell" ? (
        <FreeCell locale={locale} />
      ) : game.id === "mahjong" ? (
        <Mahjong locale={locale} />
      ) : game.id === "jigsaw" ? (
        <Jigsaw locale={locale} />
      ) : game.id === "2048" ? (
        <G2048 locale={locale} />
      ) : game.id === "bubbleshooter" ? (
        <BubbleShooter locale={locale} />
      ) : game.id === "pinball" ? (
        <Pinball locale={locale} />
      ) : game.id === "watersort" ? (
        <WaterSort locale={locale} />
      ) : game.id === "blockpuzzle" ? (
        <BlockPuzzle locale={locale} />
      ) : game.id === "nonograms" ? (
        <Nonograms locale={locale} />
      ) : game.id === "battleship" ? (
        <Battleship locale={locale} />
      ) : game.id === "ludo" ? (
        <Ludo locale={locale} />
      ) : game.id === "crossword" ? (
        <Crossword locale={locale} />
      ) : game.id === "whackamole" ? (
        <WhackAMole locale={locale} />
      ) : game.id === "wordguess" ? (
        <WordGuess locale={locale} />
      ) : game.id === "spacerocks" ? (
        <SpaceRocks locale={locale} />
      ) : game.id === "minigolf" ? (
        <MiniGolf locale={locale} />
      ) : game.id === "brickbreaker" ? (
        <BrickBreaker locale={locale} />
      ) : game.id === "airhockey" ? (
        <AirHockey locale={locale} />
      ) : game.id === "dinorun" ? (
        <DinoRun locale={locale} />
      ) : game.id === "pingpong" ? (
        <PingPong locale={locale} />
      ) : game.id === "mancala" ? (
        <Mancala locale={locale} />
      ) : game.id === "scramble" ? (
        <Scramble locale={locale} />
      ) : game.id === "groups" ? (
        <Groups locale={locale} />
      ) : game.id === "hearts" ? (
        <Hearts locale={locale} />
      ) : game.id === "spades" ? (
        <Spades locale={locale} />
      ) : game.id === "wordladder" ? (
        <WordLadder locale={locale} />
      ) : game.id === "rivercrossing" ? (
        <RiverCrossing locale={locale} />
      ) : game.id === "hangman" ? (
        <Hangman locale={locale} />
      ) : game.id === "memory" ? (
        <Memory locale={locale} />
      ) : isDeck(game.id) ? (
        <CoupleGame id={game.id} locale={locale} />
      ) : game.id === "thisorthat" ? (
        <ThisOrThat locale={locale} />
      ) : game.id === "shutthebox" ? (
        <ShutTheBox locale={locale} />
      ) : game.id === "pyramid" ? (
        <Pyramid locale={locale} />
      ) : game.id === "belote" ? (
        <Belote locale={locale} />
      ) : game.id === "chinesecheckers" ? (
        <ChineseCheckers locale={locale} />
      ) : game.id === "batak" ? (
        <Batak locale={locale} />
      ) : game.id === "pinochle" ? (
        <Pinochle locale={locale} />
      ) : game.id === "farkle" ? (
        <Farkle locale={locale} />
      ) : game.id === "okey" ? (
        <Okey locale={locale} />
      ) : game.id === "golf" ? (
        <Golf locale={locale} />
      ) : game.id === "tripeaks" ? (
        <TriPeaks locale={locale} />
      ) : game.id === "backgammon" ? (
        <Backgammon locale={locale} />
      ) : game.id === "yatzy" ? (
        <Yatzy locale={locale} />
      ) : game.id === "morris" ? (
        <Morris locale={locale} />
      ) : game.id === "truco" ? (
        <Truco locale={locale} />
      ) : game.id === "dotsandboxes" ? (
        <DotsAndBoxes locale={locale} />
      ) : game.id === "cribbage" ? (
        <Cribbage locale={locale} />
      ) : (
        <div className={s.stage}>
          <div className={s.stageArt}>
            <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
          </div>
          <div className={s.stageMessage}>
            <span className={s.badge}>
              {t.comingSoon.toUpperCase()}
            </span>
            <p style={{ margin: 0, maxWidth: 420 }}>
              {t.comingSoonBody}
            </p>
          </div>
        </div>
      )}
    </CoachProvider>
    </GameIdProvider>
  );
}
