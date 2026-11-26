import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). No question term reaches 900 (Ahrefs 23 Nov 2026:
// JP タワーディフェンスとは 300, US "what is a tower defense game" 80), so this is the only one.
const article: Article = {
  slug: "how-to-play-tower-defense",
  game: "towerdefense",
  title: "How to Play Tower Defense: Towers, Waves and Strategy",
  seoTitle: "How to Play Tower Defense: Rules and Tips | GameLake",
  description:
    "How GameLake's Tower Defense works: the four towers, the skeletons and their tricks, gold, upgrades, stars, and the strategy that holds the castle to the last wave.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "In Tower Defense, enemies walk a road to your castle and you **build towers beside the road** to stop them. Every enemy that falls **pays gold**, which buys **new towers and upgrades**; every one that reaches the castle **costs a life**. Survive **every wave** to win the map, and keep most of your lives for **three stars**.",
  sections: [
    {
      heading: "The map and the road",
      blocks: [
        {
          type: "p",
          text: "Each map is a small island of hexagons. Skeletons come out of ruined gates at the edge and follow the road to the castle; on the later maps two or three roads join on the way. You build on the grass and the hills beside the road, never on the road itself, on trees, rocks or water. Hills give a tower 20% more range.",
        },
        {
          type: "ul",
          items: [
            "Twelve maps open one after another: win a map to open the next.",
            "Easy gives 20 lives and more gold, Normal is the classic game, Hard gives 10 lives and tougher waves.",
            "[Play Tower Defense](/games/tower-defense/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "The four towers",
      blocks: [
        {
          type: "ul",
          items: [
            "**Archers** (70 gold) shoot fast at one skeleton at a time. Cheap and steady: the backbone of every defence.",
            "**Catapult** (110 gold) throws a slow stone that hits everything where it lands. Best where skeletons bunch up, at a bend or behind your knights.",
            "**Mage** (100 gold) casts magic that goes straight through shields, sometimes slows its target, and hits necromancers twice as hard.",
            "**Knights** (90 gold) come out of their barracks onto the nearest road, stop skeletons and fight them. They don't shoot, but every second a skeleton stands still is a second your other towers hit it.",
            "Every tower can be upgraded twice for more damage and range, and sold for 70% of what you spent on it.",
          ],
        },
      ],
    },
    {
      heading: "The skeletons",
      blocks: [
        {
          type: "ul",
          items: [
            "**Skeletons** walk at a steady pace and are the bulk of every wave.",
            "**Shield bearers** are slow and tough: arrows, stones and swords lose almost half their damage on them. Magic doesn't.",
            "**Sprinters** run nearly twice as fast. Don't let a long straight road go uncovered.",
            "**Necromancers** raise a fallen skeleton next to them every few seconds. Take them down first.",
            "**The Bone Lord** comes at the end of The Last Wall. Knights can't stop him, but while they fight him he walks at half speed. He costs five lives if he reaches the castle.",
          ],
        },
      ],
    },
    {
      heading: "Waves, gold and stars",
      blocks: [
        {
          type: "p",
          text: "Nothing moves until you start the first wave, so build first. After that each wave walks in on its own after a short break; sending it early pays a little bonus gold for the time you saved. A map is won when the last wave is gone and the castle still stands. Lose no more than a tenth of your lives (two on Easy or Normal, one on Hard) for three stars.",
        },
      ],
    },
    {
      heading: "Three worlds",
      blocks: [
        {
          type: "p",
          text: "The twelve maps sit in three worlds of four, each with one rule of its own. In Green Meadows (maps 1 to 4) a tower on a hill reaches 20% further. Frost Pass (maps 5 to 8) is snowed in: skeletons move 8% faster on the icy roads, but you start each map with a fifth more gold, so build more on the first wave. In the Autumn Highlands (maps 9 to 12) a tower on a hill reaches 40% further, so the brown hill hexes next to the road are the best spots on the map.",
        },
      ],
    },
    {
      heading: "Strategy",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cover the bends.** A tower on the inside of a curve sees the same skeletons for twice as long as one beside a straight stretch.",
            "**One tower on every road first.** On maps with two or three gates, an uncovered road is how castles fall.",
            "**Upgrade before you spread out.** A level 3 tower does more than two new ones and keeps room free for later.",
            "**Mix the towers.** Shield bearers and necromancers arrive in the middle waves: have a Mage ready before they do.",
            "**Ask Hops.** Tap his face and he lights the hex or tower worth your gold right now (the map then counts as practice).",
          ],
        },
      ],
    },
    {
      heading: "Defend together",
      blocks: [
        {
          type: "p",
          text: "Choose Defend together on the start card and send the link to a friend. You both build on the same island with shared gold, either of you can upgrade, sell or send the next wave, and when a map is won you move on to the next one together.",
        },
      ],
    },
    {
      heading: "Endless and Race a friend",
      blocks: [
        {
          type: "p",
          text: "Endless keeps the waves coming on any map you have opened: every wave is a little bigger, a Bone Lord walks in every tenth wave (one more every ten waves), and the game counts how many waves you held. Race a friend puts you both on the same map against the same endless waves, each with your own castle. The castle that holds more waves wins, so build carefully rather than fast.",
        },
      ],
    },
  ],
  related: ["how-to-play-isolation"],
  faq: [
    ["What is a tower defense game?", "A strategy game where enemies follow a fixed path to your base and you place towers along it to stop them. You earn money for every enemy defeated and spend it on more and stronger towers."],
    ["Which tower is best?", "None on its own. Archers are the cheapest damage, catapults handle crowds, mages beat shields and necromancers, and knights hold skeletons in place. A mix wins the later maps."],
    ["Can I move a tower?", "No, but you can sell it for 70% of what it cost and build again somewhere else."],
    ["Is Tower Defense free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
