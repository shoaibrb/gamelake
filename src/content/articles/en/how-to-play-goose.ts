import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-the-game-of-the-goose",
  game: "goose",
  title: "How to Play the Game of the Goose: Rules of Every Square",
  seoTitle: "Game of the Goose Rules: How to Play | GameLake",
  description:
    "The rules of the Game of the Goose: two dice, 63 squares, the geese that fly you on, the bridge, inn, well, maze, tower and the death square, and how the race finishes on 63.",
  published: "2026-11-25",
  updated: "2026-11-25",
  answer:
    "In the Game of the Goose each player rolls **two dice** and walks that many squares along a spiral of **63**. Landing on a **goose** flies you on by the same roll again. Special squares help or hurt: the **bridge** (6) moves you to 12, the **inn** (19) costs a turn, the **well** (31) and the **tower** (52) hold you, the **maze** (42) sends you back to 30 and **58** is the dreaded death square. The classic rules ask you to land **exactly on 63**; on GameLake the first to **reach or pass 63** wins.",
  sections: [
    {
      heading: "The board and the dice",
      blocks: [
        {
          type: "p",
          text: "The Game of the Goose is one of Europe's oldest race games: the French play the jeu de l'oie, the Spanish the juego de la oca, the Italians the gioco dell'oca. The board is a spiral of 63 squares that winds inward to a goal in the middle. Everyone starts off the board and moves one pawn with two six-sided dice. There are no choices: the dice decide everything, which is why children and grown-ups win just as often.",
        },
        {
          type: "ul",
          items: [
            "Roll both dice and walk the total, one square at a time.",
            "Players take turns in order. Two pawns can share a square only for a moment: see bumping below.",
            "[Play Goose Road](/games/game-of-the-goose/) free, the Game of the Goose in 3D.",
          ],
        },
      ],
    },
    {
      heading: "The geese",
      blocks: [
        {
          type: "p",
          text: "Geese stand on squares 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 and 59, every fourth and fifth square. Land on one and you fly on by the number you rolled. If that lands on another goose you fly again, so a single roll can carry you a long way. In Spain the rhyme \"de oca a oca y tiro porque me toca\" (from goose to goose, and I roll again) comes from this rule.",
        },
      ],
    },
    {
      heading: "The special squares",
      blocks: [
        {
          type: "ul",
          items: [
            "**6, the bridge.** Cross straight to 12.",
            "**19, the inn.** Stop for a rest: miss one turn.",
            "**31, the well.** You fall in and stay until another player falls in and takes your place. On GameLake you also climb out after three turns, so a game for two can't stall.",
            "**42, the maze.** You get lost and go back to 30.",
            "**52, the tower (the prison).** Locked in. Traditionally you wait for someone to come and swap with you; on GameLake you miss two turns.",
            "**58, death.** Traditionally back to the very start. On GameLake it's a storm that blows your pawn back to 46, so the end of the race stays winnable.",
          ],
        },
      ],
    },
    {
      heading: "Bumping, the lucky first roll and the finish",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bumping.** Land on a square where another pawn stands and that pawn goes back to the square you started your roll from.",
            "**The lucky first roll.** On your very first roll, 6 and 3 jumps straight to 26, and 5 and 4 jumps to 53.",
            "**The finish.** The classic rule is an exact landing on 63, walking back by any extra. That can leave a game stuck for a long time, so on GameLake reaching or passing 63 wins.",
          ],
        },
      ],
    },
    {
      heading: "Playing on GameLake",
      blocks: [
        {
          type: "p",
          text: "Goose Road is the Game of the Goose on a 3D hill island, with the castle at square 63. Play against one to three rivals played by Hops, pass one phone round with two to four people, or choose Online and send a link: up to four people play, the table rolls the dice so everyone sees the same game, and Hops fills any empty seat. The target button shows the whole board at any time.",
        },
      ],
    },
  ],
  related: ["how-to-play-isolation"],
  faq: [
    ["How many players can play the Game of the Goose?", "Two or more. On GameLake two to four pawns race, against Hops, on one device or online."],
    ["What happens if you roll past 63?", "In the classic rules you walk to 63 and back by the extra squares. On GameLake passing 63 wins, so every game reaches an end."],
    ["Is the Game of the Goose a game of skill?", "No, it's pure luck. Nobody can change the dice, Hops included, so every game is fair."],
    ["Is it free?", "Yes. Goose Road is free on phone, tablet and computer, with no account and no download."],
  ],
};

export default article;
