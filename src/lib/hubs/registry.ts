import { getDictionary, type Locale } from "../i18n";
import { categoryPath } from "../categories";
import { quizNav, quizPath } from "../quizHub";
import { footballNav, footballPath } from "../footballHub";
import { twoPath, twoWords } from "../twoPlayerGames";
import { friendsPath, friendsWords } from "../friendsGames";
import { parkourPath, parkourWords } from "../parkour";
import { couplesPath, couplesWords } from "../couples";
import { dailyHubPath } from "../dailyRoute";
import { christmasPath, christmasWords } from "../christmas";
import { newYearPath, newYearWords } from "../newyear";
import { valentinePath, valentineWords } from "../valentine";
import { NEW_HUBS, newHubPath } from "./newHubs";

/** Every hub and category page the "Keep exploring" cards can point at: where it is, what it's called, its covers and colour. */
export type HubLink = "quiz" | "football" | "cards" | "puzzle" | "board" | "word" | "arcade" | "io" | "idle" | "couples" | "two" | "friends" | "parkour" | "daily" | "christmas" | "newyear" | "valentine" | "multi" | "solitaire" | "sports";

type Entry = { path: (l: Locale) => string | undefined; name: (l: Locale) => string; covers: string[]; color: string };

const cat = (c: Parameters<typeof categoryPath>[1]): Pick<Entry, "path" | "name"> => ({
  path: (l) => categoryPath(l, c),
  name: (l) => getDictionary(l).footer.cats[c as keyof ReturnType<typeof getDictionary>["footer"]["cats"]],
});

export const HUB_LINKS: Record<HubLink, Entry> = {
  quiz: { path: quizPath, name: (l) => quizNav[l], covers: ["gkquiz", "flags", "mapquiz"], color: "#e58fd0" },
  football: { path: footballPath, name: (l) => footballNav[l], covers: ["penalty", "streetfootball", "footballgrid"], color: "#3ecf8e" },
  cards: { ...cat("cards"), covers: ["solitaire", "spider", "freecell"], color: "#83ee80" },
  puzzle: { ...cat("puzzle"), covers: ["sudoku", "2048", "mahjong"], color: "#7cc4ff" },
  board: { ...cat("board"), covers: ["chess", "ludo", "battleship"], color: "#f2b84b" },
  word: { ...cat("word"), covers: ["wordguess", "crossword", "hangman"], color: "#f2b84b" },
  arcade: { ...cat("arcade"), covers: ["snake", "bubbleshooter", "towerdefense"], color: "#ff9b7a" },
  io: { ...cat("io"), covers: ["goosquad", "kitefight", "fireflychoir"], color: "#7cc4ff" },
  idle: { ...cat("idle"), covers: ["puddle", "starseed", "candycounter"], color: "#b9a6ff" },
  couples: { path: couplesPath, name: (l) => couplesWords[l].nav, covers: ["deepquestions", "heartstring", "coupleshow"], color: "#e58fd0" },
  two: { path: twoPath, name: (l) => twoWords[l]?.nav ?? "", covers: ["chess", "pool", "connect4"], color: "#83ee80" },
  friends: { path: friendsPath, name: (l) => friendsWords[l].nav, covers: ["hopsketch", "stop", "minigolf"], color: "#e58fd0" },
  parkour: { path: parkourPath, name: (l) => parkourWords[l].nav, covers: ["rooftop", "stickragdoll", "dirtflip"], color: "#ff9b7a" },
  daily: { path: dailyHubPath, name: (l) => getDictionary(l).nav.daily, covers: ["sudoku", "crossword", "wordguess"], color: "#83ee80" },
  christmas: { path: christmasPath, name: (l) => christmasWords[l].nav, covers: ["xmasquiz", "solitaire", "jigsaw"], color: "#e94b4b" },
  newyear: { path: newYearPath, name: (l) => newYearWords[l].nav, covers: ["xmasquiz", "bingo", "wordsearch"], color: "#ffd36b" },
  multi: { path: (l) => newHubPath("multi", l), name: (l) => NEW_HUBS.multi[l].nav, covers: ["goosquad", "ludo", "hopsketch"], color: "#7cc4ff" },
  solitaire: { path: (l) => newHubPath("solitaire", l), name: (l) => NEW_HUBS.solitaire[l].nav, covers: ["solitaire", "spider", "freecell"], color: "#83ee80" },
  sports: { path: (l) => newHubPath("sports", l), name: (l) => NEW_HUBS.sports[l].nav, covers: ["pool", "airhockey", "tabletennis"], color: "#3ecf8e" },
  valentine: { path: valentinePath, name: (l) => valentineWords[l].nav, covers: ["lovetester", "datenight", "drawtogether"], color: "#f59ac8" },
};
