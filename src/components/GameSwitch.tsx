"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { Region } from "@/games/mapquiz/engine";
import { loadSlices, setSliceLocale, slicesReady, withSlices } from "@/lib/localeSlices";

const Upright = dynamic(() => import("@/games/shared/Upright").then((m) => m.Upright));
/**
 * Games that play better upright on a phone (boards, word games with a keyboard, tall fields; Shoaib, 21 Nov 2026): a phone
 * on its side gets "Turn your phone upright". Pool, Gomoku, Hangman, Star Battle, Word Hive, Tangram and Fruit Merge draw
 * their own card. Games that also play well sideways (card tables, Mahjong, Jigsaw, racers, Mini Golf …) are not listed.
 */
const UPRIGHT = new Set([
  "hopsketch", "mancala", "goose", "puddle", "starseed", "candycounter", "lanternnight",
  "koikoi",
  "daifugo",
  "tarot",
  "karuta",
  "crossword", "arrowwords", "2048", "blockpuzzle", "nonograms", "wordchain", "wordtiles", "stop", "colorbynumber", "colorlines", "maze", "sudoku", "chess", "checkers", "bubbleshooter",
  "penalty", "tictactoe", "wordguess", "lingle", "wordquad", "flags", "wordsearch", "scramble", "groups", "wordladder", "battleship", "ludo",
  "chinesecheckers", "yutnori", "janggi", "shogi", "go", "connect4", "reversi", "isolation", "brickbreaker", "pinball", "airhockey", "pingpong", "tabletennis", "whackamole", "spacerocks", "rivercrossing", "snake", "yatzy", "morris", "dotsandboxes",
  "farkle", "shutthebox", "bingo",
  "minesweeper", "xmasquiz", "mapquiz", "typing",
  "footballgrid", "guessfootballer", "footballbingo", "footballquiz", "gkquiz",
]);

/**
 * Picks the game by id. Each game is loaded on demand (next/dynamic from a client component), so a game
 * page downloads only its own game's code instead of all of them. `v` is the page variant id.
 */
const GameIdProvider = dynamic(() => import("@/games/shared/SponsorContext").then((m) => m.GameIdProvider));
const CoachProvider = dynamic(() => import("@/games/shared/Coach").then((m) => m.CoachProvider));
const Minesweeper = dynamic(() => withSlices(import("@/games/minesweeper/Minesweeper")).then((m) => m.Minesweeper));
const Sudoku = dynamic(() => withSlices(import("@/games/sudoku/Sudoku")).then((m) => m.Sudoku));
const WordSearch = dynamic(() => withSlices(import("@/games/wordsearch/WordSearch")).then((m) => m.WordSearch));
const TicTacToe = dynamic(() => withSlices(import("@/games/tictactoe/TicTacToe")).then((m) => m.TicTacToe));
const Connect4 = dynamic(() => withSlices(import("@/games/connect4/Connect4")).then((m) => m.Connect4));
const Karuta = dynamic(() => withSlices(import("@/games/karuta/Karuta")).then((m) => m.Karuta));
const Daifugo = dynamic(() => withSlices(import("@/games/daifugo/Daifugo")).then((m) => m.Daifugo));
const Tarot = dynamic(() => withSlices(import("@/games/tarot/Tarot")).then((m) => m.Tarot));
const KoiKoi = dynamic(() => withSlices(import("@/games/koikoi/KoiKoi")).then((m) => m.KoiKoi));
const Gomoku = dynamic(() => withSlices(import("@/games/gomoku/Gomoku")).then((m) => m.Gomoku));
const Snake = dynamic(() => withSlices(import("@/games/snake/Snake")).then((m) => m.Snake));
const Chess = dynamic(() => withSlices(import("@/games/chess/Chess")).then((m) => m.Chess));
const Checkers = dynamic(() => withSlices(import("@/games/checkers/Checkers")).then((m) => m.Checkers));
const Dominoes = dynamic(() => withSlices(import("@/games/dominoes/Dominoes")).then((m) => m.Dominoes));
const CrosswordSwitch = dynamic(() => import("@/games/crossword/CrosswordSwitch").then((m) => m.CrosswordSwitch));
const Solitaire = dynamic(() => withSlices(import("@/games/solitaire/Solitaire")).then((m) => m.Solitaire));
const Spider = dynamic(() => withSlices(import("@/games/spider/Spider")).then((m) => m.Spider));
const FreeCell = dynamic(() => withSlices(import("@/games/freecell/FreeCell")).then((m) => m.FreeCell));
const Mahjong = dynamic(() => withSlices(import("@/games/mahjong/Mahjong")).then((m) => m.Mahjong));
const G2048 = dynamic(() => withSlices(import("@/games/g2048/G2048")).then((m) => m.G2048));
const BlockPuzzle = dynamic(() => withSlices(import("@/games/blockpuzzle/BlockPuzzle")).then((m) => m.BlockPuzzle));
const Jigsaw = dynamic(() => withSlices(import("@/games/jigsaw/Jigsaw")).then((m) => m.Jigsaw));
const StarBattle = dynamic(() => withSlices(import("@/games/starbattle/StarBattle")).then((m) => m.StarBattle));
const WordHive = dynamic(() => withSlices(import("@/games/wordhive/WordHive")).then((m) => m.WordHive));
const Tangram = dynamic(() => withSlices(import("@/games/tangram/Tangram")).then((m) => m.Tangram));
const Typing = dynamic(() => withSlices(import("@/games/typing/Typing")).then((m) => m.Typing));
const WordChain = dynamic(() => withSlices(import("@/games/wordchain/WordChain")).then((m) => m.WordChain));
const WordTiles = dynamic(() => withSlices(import("@/games/wordtiles/WordTiles")).then((m) => m.WordTiles));
const Stop = dynamic(() => withSlices(import("@/games/stop/Stop")).then((m) => m.Stop));
const ColorByNumber = dynamic(() => withSlices(import("@/games/colorbynumber/ColorByNumber")).then((m) => m.ColorByNumber));
const DirtFlip = dynamic(() => withSlices(import("@/games/dirtflip/DirtFlip")).then((m) => m.DirtFlip));
const TowerDefense = dynamic(() => withSlices(import("@/games/towerdefense/TowerDefense")).then((m) => m.TowerDefense));
const Goose = dynamic(() => withSlices(import("@/games/goose/Goose")).then((m) => m.Goose), { ssr: false });
const Isolation = dynamic(() => withSlices(import("@/games/isolation/Isolation")).then((m) => m.Isolation));
const ArrowWords = dynamic(() => withSlices(import("@/games/arrowwords/ArrowWords")).then((m) => m.ArrowWords));
const GuessFootballer = dynamic(() => withSlices(import("@/games/guessfootballer/GuessFootballer")).then((m) => m.GuessFootballer));
const FootballBingo = dynamic(() => withSlices(import("@/games/footballbingo/FootballBingo")).then((m) => m.FootballBingo));
const Goalkeeper = dynamic(() => withSlices(import("@/games/goalkeeper/Goalkeeper")).then((m) => m.Goalkeeper));
const FootballQuiz = dynamic(() => withSlices(import("@/games/footballquiz/FootballQuiz")).then((m) => m.FootballQuiz));
const GkQuiz = dynamic(() => withSlices(import("@/games/gkquiz/GkQuiz")).then((m) => m.GkQuiz));
const FootballGrid = dynamic(() => withSlices(import("@/games/footballgrid/FootballGrid")).then((m) => m.FootballGrid));
const ColorLines = dynamic(() => withSlices(import("@/games/colorlines/ColorLines")).then((m) => m.ColorLines));
const Maze = dynamic(() => withSlices(import("@/games/maze/Maze")).then((m) => m.Maze));
const Hardest = dynamic(() => withSlices(import("@/games/hardest/Hardest")).then((m) => m.Hardest));
const Puddle = dynamic(() => withSlices(import("@/games/puddle/Puddle")).then((m) => m.Puddle));
const Scribble = dynamic(() => withSlices(import("@/games/scribble/Scribble")).then((m) => m.Scribble));
const RiftPatrol = dynamic(() => withSlices(import("@/games/riftpatrol/RiftPatrol")).then((m) => m.RiftPatrol));
const Armory = dynamic(() => withSlices(import("@/games/armory/Armory")).then((m) => m.Armory));
const Starseed = dynamic(() => withSlices(import("@/games/starseed/Starseed")).then((m) => m.Starseed));
const CandyCounter = dynamic(() => withSlices(import("@/games/candycounter/CandyCounter")).then((m) => m.CandyCounter));
const LanternNight = dynamic(() => withSlices(import("@/games/lanternnight/LanternNight")).then((m) => m.LanternNight));
const YutNori = dynamic(() => withSlices(import("@/games/yutnori/YutNori")).then((m) => m.YutNori));
const Janggi = dynamic(() => withSlices(import("@/games/janggi/Janggi")).then((m) => m.Janggi));
const GoGame = dynamic(() => withSlices(import("@/games/go/Go")).then((m) => m.Go));
const Shogi = dynamic(() => withSlices(import("@/games/shogi/Shogi")).then((m) => m.Shogi));
const Reaction = dynamic(() => withSlices(import("@/games/reaction/Reaction")).then((m) => m.Reaction));
const AppleGame = dynamic(() => withSlices(import("@/games/applegame/AppleGame")).then((m) => m.AppleGame));
const SpotDiff = dynamic(() => withSlices(import("@/games/spotdiff/SpotDiff")).then((m) => m.SpotDiff));
const Hidden = dynamic(() => withSlices(import("@/games/hidden/Hidden")).then((m) => m.Hidden));
const FruitMerge = dynamic(() => withSlices(import("@/games/fruitmerge/FruitMerge")).then((m) => m.FruitMerge));
const Nonograms = dynamic(() => withSlices(import("@/games/nonograms/Nonograms")).then((m) => m.Nonograms));
const Battleship = dynamic(() => withSlices(import("@/games/battleship/Battleship")).then((m) => m.Battleship));
const BubbleShooter = dynamic(() => withSlices(import("@/games/bubbleshooter/BubbleShooter")).then((m) => m.BubbleShooter));
const WordGuess = dynamic(() => withSlices(import("@/games/wordguess/WordGuess")).then((m) => m.WordGuess));
const Lingle = dynamic(() => withSlices(import("@/games/lingle/Lingle")).then((m) => m.Lingle));
const WordQuad = dynamic(() => withSlices(import("@/games/wordquad/WordQuad")).then((m) => m.WordQuad));
const Flags = dynamic(() => withSlices(import("@/games/flags/Flags")).then((m) => m.Flags));
const MapQuiz = dynamic(() => withSlices(import("@/games/mapquiz/MapQuiz")).then((m) => m.MapQuiz));
const Reversi = dynamic(() => withSlices(import("@/games/reversi/Reversi")).then((m) => m.Reversi));
const Ludo = dynamic(() => withSlices(import("@/games/ludo/Ludo")).then((m) => m.Ludo));
const WaterSort = dynamic(() => withSlices(import("@/games/watersort/WaterSort")).then((m) => m.WaterSort));
const SpaceRocks = dynamic(() => withSlices(import("@/games/spacerocks/SpaceRocks")).then((m) => m.SpaceRocks));
const MiniGolf = dynamic(() => withSlices(import("@/games/minigolf/MiniGolf")).then((m) => m.MiniGolf));
const BrickBreaker = dynamic(() => withSlices(import("@/games/brickbreaker/BrickBreaker")).then((m) => m.BrickBreaker));
const Pinball = dynamic(() => withSlices(import("@/games/pinball/Pinball")).then((m) => m.Pinball));
const WhackAMole = dynamic(() => withSlices(import("@/games/whackamole/WhackAMole")).then((m) => m.WhackAMole));
const AirHockey = dynamic(() => withSlices(import("@/games/airhockey/AirHockey")).then((m) => m.AirHockey));
const DinoRun = dynamic(() => withSlices(import("@/games/dinorun/DinoRun")).then((m) => m.DinoRun));
const PingPong = dynamic(() => withSlices(import("@/games/pingpong/PingPong")).then((m) => m.PingPong));
const Drift = dynamic(() => withSlices(import("@/games/drift/Drift")).then((m) => m.Drift), { ssr: false });
const Rooftop = dynamic(() => withSlices(import("@/games/rooftoprush/Playtest")).then((m) => m.RooftopRushPlaytest), { ssr: false });
const Ruckus = dynamic(() => withSlices(import("@/games/stickragdoll/Ruckus")).then((m) => m.Ruckus), { ssr: false });
const TableTennis = dynamic(() => withSlices(import("@/games/tabletennis/TableTennis")).then((m) => m.TableTennis));
const Mancala = dynamic(() => withSlices(import("@/games/mancala/Mancala")).then((m) => m.Mancala));
const Scramble = dynamic(() => withSlices(import("@/games/scramble/Scramble")).then((m) => m.Scramble));
const Groups = dynamic(() => withSlices(import("@/games/groups/Groups")).then((m) => m.Groups));
const Hearts = dynamic(() => withSlices(import("@/games/hearts/Hearts")).then((m) => m.Hearts));
const CrazyEights = dynamic(() => withSlices(import("@/games/crazyeights/CrazyEights")).then((m) => m.CrazyEights));
const Spades = dynamic(() => withSlices(import("@/games/spades/Spades")).then((m) => m.Spades));
const Belote = dynamic(() => withSlices(import("@/games/belote/Belote")).then((m) => m.Belote));
const Klaverjassen = dynamic(() => withSlices(import("@/games/klaverjassen/Klaverjassen")).then((m) => m.Klaverjassen));
const Toepen = dynamic(() => withSlices(import("@/games/toepen/Toepen")).then((m) => m.Toepen));
const Plump = dynamic(() => withSlices(import("@/games/plump/Plump")).then((m) => m.Plump));
const Batak = dynamic(() => withSlices(import("@/games/batak/Batak")).then((m) => m.Batak));
const Burraco = dynamic(() => withSlices(import("@/games/burraco/Burraco")).then((m) => m.Burraco));
const Scala40 = dynamic(() => withSlices(import("@/games/scala40/Scala40")).then((m) => m.Scala40));
const Machiavelli = dynamic(() => withSlices(import("@/games/machiavelli/Machiavelli")).then((m) => m.Machiavelli));
const Briscola = dynamic(() => withSlices(import("@/games/briscola/Briscola")).then((m) => m.Briscola));
const Scopa = dynamic(() => withSlices(import("@/games/scopa/Scopa")).then((m) => m.Scopa));
const Tressette = dynamic(() => withSlices(import("@/games/tressette/Tressette")).then((m) => m.Tressette));
const Pinochle = dynamic(() => withSlices(import("@/games/pinochle/Pinochle")).then((m) => m.Pinochle));
const Farkle = dynamic(() => withSlices(import("@/games/farkle/Farkle")).then((m) => m.Farkle));
const Yatzy = dynamic(() => withSlices(import("@/games/yatzy/Yatzy")).then((m) => m.Yatzy));
const Okey = dynamic(() => withSlices(import("@/games/okey/Okey")).then((m) => m.Okey));
const Okey101 = dynamic(() => withSlices(import("@/games/okey101/Okey101")).then((m) => m.Okey101));
const Pyramid = dynamic(() => withSlices(import("@/games/pyramid/Pyramid")).then((m) => m.Pyramid));
const ChineseCheckers = dynamic(() => withSlices(import("@/games/chinesecheckers/ChineseCheckers")).then((m) => m.ChineseCheckers));
const DotsAndBoxes = dynamic(() => withSlices(import("@/games/dotsandboxes/DotsAndBoxes")).then((m) => m.DotsAndBoxes));
const Morris = dynamic(() => withSlices(import("@/games/morris/Morris")).then((m) => m.Morris));
const Truco = dynamic(() => withSlices(import("@/games/truco/Truco")).then((m) => m.Truco));
const WordLadder = dynamic(() => withSlices(import("@/games/wordladder/WordLadder")).then((m) => m.WordLadder));
const RiverCrossing = dynamic(() => withSlices(import("@/games/rivercrossing/RiverCrossing")).then((m) => m.RiverCrossing));
const Hangman = dynamic(() => withSlices(import("@/games/hangman/Hangman")).then((m) => m.Hangman));
const Memory = dynamic(() => withSlices(import("@/games/memory/Memory")).then((m) => m.Memory));
const Bingo = dynamic(() => withSlices(import("@/games/bingo/Bingo")).then((m) => m.Bingo));
const XmasQuiz = dynamic(() => withSlices(import("@/games/xmasquiz/XmasQuiz")).then((m) => m.XmasQuiz));
const ThisOrThat = dynamic(() => withSlices(import("@/games/thisorthat/ThisOrThat")).then((m) => m.ThisOrThat));
const DrawTogether = dynamic(() => withSlices(import("@/games/drawtogether/DrawTogether")).then((m) => m.DrawTogether));
const Hopsketch = dynamic(() => withSlices(import("@/games/hopsketch/Hopsketch")).then((m) => m.Hopsketch));
const LoveTester = dynamic(() => withSlices(import("@/games/lovetester/LoveTester")).then((m) => m.LoveTester));
const Heartstring = dynamic(() => withSlices(import("@/games/heartstring/Heartstring")).then((m) => m.Heartstring));
const CinderCove = dynamic(() => withSlices(import("@/games/cindercove/CinderCove")).then((m) => m.CinderCove));
const GooSquad = dynamic(() => withSlices(import("@/games/goosquad/GooSquad")).then((m) => m.GooSquad));
const KiteFight = dynamic(() => withSlices(import("@/games/kitefight/KiteFight")).then((m) => m.KiteFight));
const DominoRush = dynamic(() => withSlices(import("@/games/dominorush/DominoRush")).then((m) => m.DominoRush));
const ShadowTag = dynamic(() => withSlices(import("@/games/shadowtag/ShadowTag")).then((m) => m.ShadowTag));
const FireflyChoir = dynamic(() => withSlices(import("@/games/fireflychoir/FireflyChoir")).then((m) => m.FireflyChoir));
const HuddleUp = dynamic(() => withSlices(import("@/games/huddleup/HuddleUp")).then((m) => m.HuddleUp));
const ThreeLegged = dynamic(() => withSlices(import("@/games/threelegged/ThreeLegged")).then((m) => m.ThreeLegged));
const Pool = dynamic(() => withSlices(import("@/games/pool/Pool")));
const Penalty = dynamic(() => withSlices(import("@/games/penalty/Penalty")).then((m) => m.Penalty));
const StreetFootball = dynamic(() => withSlices(import("@/games/streetfootball/StreetFootball")).then((m) => m.StreetFootball));
const Seesaw = dynamic(() => withSlices(import("@/games/seesaw/Seesaw")).then((m) => m.Seesaw));
const Duet = dynamic(() => withSlices(import("@/games/duet/Duet")).then((m) => m.Duet));
const MindDial = dynamic(() => withSlices(import("@/games/minddial/MindDial")).then((m) => m.MindDial));
const Fortune = dynamic(() => withSlices(import("@/games/fortune/Fortune")).then((m) => m.Fortune));
const CoupleShow = dynamic(() => withSlices(import("@/games/coupleshow/CoupleShow")).then((m) => m.CoupleShow));
const TwoTruths = dynamic(() => withSlices(import("@/games/twotruths/TwoTruths")).then((m) => m.TwoTruths));
const EscapeRoom = dynamic(() => withSlices(import("@/games/escaperoom/EscapeRoom")).then((m) => m.EscapeRoom));
const Mash = dynamic(() => withSlices(import("@/games/mash/Mash")).then((m) => m.Mash));
const CoupleGame = dynamic(() => withSlices(import("@/games/couples/CoupleGame")).then((m) => m.CoupleGame));
const ShutTheBox = dynamic(() => withSlices(import("@/games/shutthebox/ShutTheBox")).then((m) => m.ShutTheBox));
const Golf = dynamic(() => withSlices(import("@/games/golf/Golf")).then((m) => m.Golf));
const TriPeaks = dynamic(() => withSlices(import("@/games/tripeaks/TriPeaks")).then((m) => m.TriPeaks));
const Backgammon = dynamic(() => withSlices(import("@/games/backgammon/Backgammon")).then((m) => m.Backgammon));
const Cribbage = dynamic(() => withSlices(import("@/games/cribbage/Cribbage")).then((m) => m.Cribbage));

/**
 * A game already loaded keeps its module when the page moves to another language inside the site (the language menu), so
 * withSlices never runs again: this waits for the new language's text before the game renders (it crashed reading a record
 * that held only the first language, 26 Nov 2026).
 */
let firstLocale: string | null = null;
function SliceGate({ locale, fallback, children }: { locale: Locale; fallback: ReactNode; children: ReactNode }) {
  const [, bump] = useState(0);
  // only after a switch: the page's first language came in with the game (withSlices), and gating the first render would
  // differ from the server's HTML. Module-level, because a page in another language mounts a new GameSwitch.
  if (typeof window !== "undefined" && firstLocale === null) firstLocale = locale;
  const ready = locale === firstLocale || typeof window === "undefined" || slicesReady(locale);
  useEffect(() => {
    if (ready) return;
    let on = true;
    loadSlices(locale).then(
      () => on && bump((n) => n + 1),
      () => location.reload(),
    );
    return () => {
      on = false;
    };
  }, [ready, locale]);
  return <>{ready ? children : fallback}</>;
}

export function GameSwitch(props: { id: string; locale: Locale; v?: string; deck: boolean; fallback: ReactNode }) {
  // before any game below loads: its text comes in this language only (withSlices, src/lib/localeSlices.ts)
  setSliceLocale(props.locale);
  return (
    <SliceGate locale={props.locale} fallback={props.fallback}>
      <GameSwitchInner {...props} />
    </SliceGate>
  );
}

function GameSwitchInner({ id, locale, v, deck, fallback }: { id: string; locale: Locale; v?: string; deck: boolean; fallback: ReactNode }) {
  return (
    <>
      {UPRIGHT.has(id) && <Upright locale={locale} />}
      {id === "minesweeper" ? (
        <Minesweeper locale={locale} />
      ) : id === "sudoku" ? (
        <Sudoku locale={locale} />
      ) : id === "wordsearch" ? (
        <WordSearch locale={locale} variant={v === "wordsearch-hard" ? "hard" : v === "wordsearch-kids" ? "kids" : v === "wordsearch-christmas" ? "xmas" : v === "wordsearch-newyear" ? "ny" : v === "wordsearch-valentine" ? "val" : undefined} />
      ) : id === "tictactoe" ? (
        <TicTacToe locale={locale} />
      ) : id === "connect4" ? (
        <Connect4 locale={locale} />
      ) : id === "daifugo" ? (
        <Daifugo locale={locale} />
      ) : id === "tarot" ? (
        <Tarot locale={locale} />
      ) : id === "karuta" ? (
        <Karuta locale={locale} />
      ) : id === "koikoi" ? (
        <KoiKoi locale={locale} />
      ) : id === "gomoku" ? (
        <Gomoku locale={locale} />
      ) : id === "snake" ? (
        <Snake locale={locale} />
      ) : id === "towerdefense" ? (
        <TowerDefense locale={locale} />
      ) : id === "dirtflip" ? (
        <DirtFlip locale={locale} />
      ) : id === "goose" ? (
        <Goose locale={locale} />
      ) : id === "isolation" ? (
        <Isolation locale={locale} />
      ) : id === "reversi" ? (
        <Reversi locale={locale} />
      ) : id === "chess" ? (
        <Chess locale={locale} />
      ) : id === "checkers" ? (
        <Checkers locale={locale} />
      ) : id === "dominoes" ? (
        <Dominoes locale={locale} />
      ) : id === "solitaire" ? (
        <Solitaire locale={locale} turn3={v === "solitaire-turn-3"} xmas={v === "solitaire-christmas"} />
      ) : id === "spider" ? (
        <Spider locale={locale} suits={v === "spider-4-suits" ? 4 : v === "spider-1-suit" ? 1 : undefined} />
      ) : id === "freecell" ? (
        <FreeCell locale={locale} />
      ) : id === "mahjong" ? (
        <Mahjong locale={locale} xmas={v === "mahjong-christmas"} />
      ) : id === "jigsaw" ? (
        <Jigsaw locale={locale} xmas={v === "jigsaw-christmas"} />
      ) : id === "2048" ? (
        <G2048 locale={locale} />
      ) : id === "bubbleshooter" ? (
        <BubbleShooter locale={locale} />
      ) : id === "pinball" ? (
        <Pinball locale={locale} />
      ) : id === "watersort" ? (
        <WaterSort locale={locale} />
      ) : id === "blockpuzzle" ? (
        <BlockPuzzle locale={locale} />
      ) : id === "nonograms" ? (
        <Nonograms locale={locale} />
      ) : id === "starbattle" ? (
        <StarBattle locale={locale} />
      ) : id === "wordhive" ? (
        <WordHive locale={locale} />
      ) : id === "tangram" ? (
        <Tangram locale={locale} />
      ) : id === "fruitmerge" ? (
        <FruitMerge locale={locale} />
      ) : id === "applegame" ? (
        <AppleGame locale={locale} />
      ) : id === "spotdiff" ? (
        <SpotDiff locale={locale} hard={v === "spotdiff-hard"} />
      ) : id === "hidden" ? (
        <Hidden locale={locale} />
      ) : id === "reaction" ? (
        <Reaction locale={locale} />
      ) : id === "typing" ? (
        <Typing locale={locale} />
      ) : id === "wordchain" ? (
        <WordChain locale={locale} />
      ) : id === "wordtiles" ? (
        <WordTiles locale={locale} />
      ) : id === "stop" ? (
        <Stop locale={locale} />
      ) : id === "colorbynumber" ? (
        <ColorByNumber locale={locale} math={v === "colorbynumber-math"} />
      ) : id === "arrowwords" ? (
        <ArrowWords locale={locale} />
      ) : id === "footballgrid" ? (
        <FootballGrid locale={locale} />
      ) : id === "footballbingo" ? (
        <FootballBingo locale={locale} />
      ) : id === "goalkeeper" ? (
        <Goalkeeper locale={locale} />
      ) : id === "footballquiz" ? (
        <FootballQuiz locale={locale} />
      ) : id === "gkquiz" ? (
        <GkQuiz locale={locale} />
      ) : id === "guessfootballer" ? (
        <GuessFootballer locale={locale} />
      ) : id === "colorlines" ? (
        <ColorLines locale={locale} />
      ) : id === "maze" ? (
        <Maze locale={locale} />
      ) : id === "hardest" ? (
        <Hardest locale={locale} />
      ) : id === "puddle" ? (
        <Puddle locale={locale} />
      ) : id === "scribble" ? (
        <Scribble locale={locale} />
      ) : id === "riftpatrol" ? (
        <RiftPatrol locale={locale} />
      ) : id === "armory" ? (
        <Armory locale={locale} />
      ) : id === "starseed" ? (
        <Starseed locale={locale} />
      ) : id === "candycounter" ? (
        <CandyCounter locale={locale} />
      ) : id === "lanternnight" ? (
        <LanternNight locale={locale} />
      ) : id === "yutnori" ? (
        <YutNori locale={locale} />
      ) : id === "janggi" ? (
        <Janggi locale={locale} />
      ) : id === "shogi" ? (
        <Shogi locale={locale} tsume={v === "shogi-tsume"} />
      ) : id === "go" ? (
        <GoGame locale={locale} />
      ) : id === "battleship" ? (
        <Battleship locale={locale} />
      ) : id === "ludo" ? (
        <Ludo locale={locale} />
      ) : id === "crossword" ? (
        <CrosswordSwitch locale={locale} variant={v} />
      ) : id === "whackamole" ? (
        <WhackAMole locale={locale} />
      ) : id === "wordguess" ? (
        <WordGuess locale={locale} />
      ) : id === "lingle" ? (
        <Lingle locale={locale} />
      ) : id === "wordquad" ? (
        <WordQuad locale={locale} />
      ) : id === "flags" ? (
        <Flags locale={locale} kind={v === "flags-capitals" ? "capitals" : v === "flags-capitals-europe" ? "capitals-eu" : undefined} />
      ) : id === "mapquiz" ? (
        <MapQuiz locale={locale} region={v?.startsWith("mapquiz-") ? (v.slice(8) as Region) : undefined} />
      ) : id === "spacerocks" ? (
        <SpaceRocks locale={locale} />
      ) : id === "minigolf" ? (
        <MiniGolf locale={locale} />
      ) : id === "brickbreaker" ? (
        <BrickBreaker locale={locale} />
      ) : id === "airhockey" ? (
        <AirHockey locale={locale} />
      ) : id === "dinorun" ? (
        <DinoRun locale={locale} />
      ) : id === "pingpong" ? (
        <PingPong locale={locale} />
      ) : id === "drift" ? (
        <Drift locale={locale} />
      ) : id === "rooftop" ? (
        <Rooftop locale={locale} />
      ) : id === "stickragdoll" ? (
        <Ruckus locale={locale} />
      ) : id === "tabletennis" ? (
        <TableTennis locale={locale} />
      ) : id === "mancala" ? (
        <Mancala locale={locale} />
      ) : id === "scramble" ? (
        <Scramble locale={locale} xmas={v === "scramble-christmas"} />
      ) : id === "groups" ? (
        <Groups locale={locale} />
      ) : id === "crazyeights" ? (
        <CrazyEights locale={locale} />
      ) : id === "hearts" ? (
        <Hearts locale={locale} />
      ) : id === "spades" ? (
        <Spades locale={locale} />
      ) : id === "wordladder" ? (
        <WordLadder locale={locale} />
      ) : id === "rivercrossing" ? (
        <RiverCrossing locale={locale} />
      ) : id === "hangman" ? (
        <Hangman locale={locale} />
      ) : id === "memory" ? (
        <Memory locale={locale} />
      ) : deck ? (
        <CoupleGame id={id} locale={locale} />
      ) : id === "heartstring" ? (
        <Heartstring locale={locale} />
      ) : id === "cindercove" ? (
        <CinderCove locale={locale} />
      ) : id === "goosquad" ? (
        <GooSquad locale={locale} />
      ) : id === "kitefight" ? (
        <KiteFight locale={locale} />
      ) : id === "fireflychoir" ? (
        <FireflyChoir locale={locale} />
      ) : id === "shadowtag" ? (
        <ShadowTag locale={locale} />
      ) : id === "dominorush" ? (
        <DominoRush locale={locale} />
      ) : id === "huddleup" ? (
        <HuddleUp locale={locale} />
      ) : id === "threelegged" ? (
        <ThreeLegged locale={locale} />
      ) : id === "pool" ? (
        <Pool locale={locale} />
      ) : id === "penalty" ? (
        <Penalty locale={locale} />
      ) : id === "streetfootball" ? (
        <StreetFootball locale={locale} />
      ) : id === "seesaw" ? (
        <Seesaw locale={locale} />
      ) : id === "duet" ? (
        <Duet locale={locale} />
      ) : id === "fortune" ? (
        <Fortune locale={locale} />
      ) : id === "coupleshow" ? (
        <CoupleShow locale={locale} />
      ) : id === "twotruths" ? (
        <TwoTruths locale={locale} />
      ) : id === "escaperoom" ? (
        <EscapeRoom locale={locale} />
      ) : id === "mash" ? (
        <Mash locale={locale} />
      ) : id === "minddial" ? (
        <MindDial locale={locale} />
      ) : id === "lovetester" ? (
        <LoveTester locale={locale} />
      ) : id === "thisorthat" ? (
        <ThisOrThat locale={locale} />
      ) : id === "drawtogether" ? (
        <DrawTogether locale={locale} />
      ) : id === "hopsketch" ? (
        <Hopsketch locale={locale} xmas={v === "hopsketch-christmas"} />
      ) : id === "bingo" ? (
        <Bingo locale={locale} xmas={v === "bingo-christmas"} ny={v === "bingo-newyear"} startCaller={v === "bingo-caller"} />
      ) : id === "xmasquiz" ? (
        <XmasQuiz locale={locale} pack={v === "xmasquiz-movies" ? "movies" : v === "xmasquiz-riddles" ? "riddles" : v === "xmasquiz-emoji" ? "emoji" : v === "xmasquiz-newyear" ? "newyear" : undefined} />
      ) : id === "shutthebox" ? (
        <ShutTheBox locale={locale} />
      ) : id === "pyramid" ? (
        <Pyramid locale={locale} />
      ) : id === "belote" ? (
        <Belote locale={locale} />
      ) : id === "toepen" ? (
        <Toepen locale={locale} />
      ) : id === "plump" ? (
        <Plump locale={locale} />
      ) : id === "klaverjassen" ? (
        <Klaverjassen locale={locale} amsterdam={v === "klaverjassen-amsterdam"} />
      ) : id === "chinesecheckers" ? (
        <ChineseCheckers locale={locale} />
      ) : id === "batak" ? (
        <Batak locale={locale} />
      ) : id === "pinochle" ? (
        <Pinochle locale={locale} />
      ) : id === "burraco" ? (
        <Burraco locale={locale} />
      ) : id === "scala40" ? (
        <Scala40 locale={locale} />
      ) : id === "machiavelli" ? (
        <Machiavelli locale={locale} />
      ) : id === "briscola" ? (
        <Briscola locale={locale} />
      ) : id === "scopa" ? (
        <Scopa locale={locale} />
      ) : id === "tressette" ? (
        <Tressette locale={locale} />
      ) : id === "farkle" ? (
        <Farkle locale={locale} />
      ) : id === "okey" ? (
        <Okey locale={locale} />
      ) : id === "okey101" ? (
        <Okey101 locale={locale} />
      ) : id === "golf" ? (
        <Golf locale={locale} />
      ) : id === "tripeaks" ? (
        <TriPeaks locale={locale} />
      ) : id === "backgammon" ? (
        <Backgammon locale={locale} />
      ) : id === "yatzy" ? (
        <Yatzy locale={locale} />
      ) : id === "morris" ? (
        <Morris locale={locale} />
      ) : id === "truco" ? (
        <Truco locale={locale} />
      ) : id === "dotsandboxes" ? (
        <DotsAndBoxes locale={locale} />
      ) : id === "cribbage" ? (
        <Cribbage locale={locale} />
      ) : (
        fallback
      )}
    </>
  );
}
