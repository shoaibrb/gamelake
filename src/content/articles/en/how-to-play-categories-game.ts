import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Ahrefs US 23 Nov 2026: categories game 12K KD 24.
const article: Article = {
  slug: "how-to-play-categories-game",
  game: "stop",
  title: "How to Play the Categories Game (Stop!): Rules and Tips",
  seoTitle: "How to Play the Categories Game: Rules | GameLake",
  description:
    "How to play the categories game, also called Stop, Stadt Land Fluss or Petit Bac: the letter, the eight categories, calling STOP, scoring 10 and 5, and tips to win.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "In the categories game a **letter** is drawn and everyone writes **one answer per category** that starts with it: a country, a city, an animal, a first name and so on. The first player to fill **every category** calls **STOP**, and everyone puts their pens down. An answer **nobody else wrote scores 10**, an answer **two or more people wrote scores 5**, and an empty or wrong answer scores 0. Most points after five letters wins.",
  sections: [
    {
      heading: "The goal: a word for every category",
      blocks: [
        {
          type: "p",
          text: "Each round has one letter and eight categories. Your job is to fill all eight with real answers that start with that letter, faster than everyone else, and with answers the others didn't think of. The game is known by many names: Stop, Stadt Land Fluss in Germany, Petit Bac in France, Nomi Cose Città in Italy, İsim Şehir in Turkey and Adedonha in Brazil. The board game Scattergories was built on the same idea.",
        },
        {
          type: "ul",
          items: [
            "Our rounds draw **8 of 10 categories**: country, city, animal, fruit or veg, first name, job, food, clothing, thing at home and colour.",
            "A round lasts up to **90 seconds**. When someone calls STOP, the others get **3 seconds** to finish the word they're writing.",
            "A game is **5 letters** against Hops, and 3 or 5 letters online.",
            "[Play the categories game](/games/categories-game/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Calling STOP",
      blocks: [
        {
          type: "p",
          text: "You can only call STOP when all eight answers start with the letter (a green tick shows next to each one). Calling it early is the biggest weapon in the game: everyone else loses the answers they hadn't written yet. If nobody calls STOP, the pens go down when the clock runs out.",
        },
      ],
    },
    {
      heading: "Scoring",
      blocks: [
        {
          type: "ul",
          items: [
            "**10 points**: a good answer nobody else gave.",
            "**5 points**: a good answer someone else also gave (Mexico and Mexico).",
            "**0 points**: an empty line, an answer that starts with the wrong letter, or one the table struck out.",
            "Accents don't matter (é counts as e), and capital letters don't matter either.",
          ],
        },
        {
          type: "p",
          text: "Hops checks answers against his notebook of words. If you write a real answer he doesn't know, tap Count it: it scores, and that game is marked as practice so the leaderboards stay fair. Online, answers the notebook doesn't know count unless at least half of the other players strike them.",
        },
      ],
    },
    {
      heading: "Tips to win",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fill the easy lines first.** First names, countries and animals come fast; leave colours and things at home for last.",
            "**Go unusual.** A rare answer is worth twice a common one. If everyone writes Mexico for M, Malta scores double.",
            "**Watch the table.** When someone is close to eight, write *something* in every line instead of hunting for the perfect word.",
            "**Shades and types count.** Magenta and mint are colours; moose and mole are animals as much as monkey is.",
            "**Call STOP the moment you can.** Unless you're far behind, finishing first takes points away from everyone else.",
          ],
        },
      ],
    },
    {
      heading: "Playing with friends online",
      blocks: [
        {
          type: "p",
          text: "Press Online on the start card, make a table and send your friends the link. 2 to 8 people get the same letter, and nobody sees anyone else's words until the pens are down. Then every answer is shown side by side, so you can laugh at the shared ones and strike the made-up ones. Hops takes any empty seat.",
        },
      ],
    },
  ],
  related: ["best-starting-words"],
  faq: [
    ["How many players can play the categories game?", "Any number. Against Hops it's you and him; online, 2 to 8 people play at one table."],
    ["What categories are used?", "Country, city, animal, fruit or veg, first name, job, food, clothing, thing at home and colour. Each letter uses eight of them."],
    ["Which letters come up?", "Common starting letters only, so every category has answers. Hard letters like Q, X and Z are left out."],
    ["Is there a daily categories game?", "Yes. Everyone gets the same letter and categories each day, with 90 seconds to fill them alone."],
  ],
};

export default article;
