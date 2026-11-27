import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). "Candy clicker" questions are about another game, so this
// is the one guide for Candy Counter.
const article: Article = {
  slug: "how-to-play-candy-counter",
  game: "candycounter",
  title: "How to Play Candy Counter: Machines, Mixes and New Shops",
  seoTitle: "How to Play Candy Counter: Candy Idle Clicker Guide and Tips | GameLake",
  description:
    "How to play Candy Counter, the sweet-shop idle clicker: tap for sugar, buy candy machines, put flavours side by side to find all 21 mixes, serve orders, start Rush hour and open shops in bigger towns.",
  published: "2026-11-27",
  updated: "2026-11-27",
  answer:
    "In Candy Counter you **tap the counter to pull sugar**, spend it on **candy machines that make sugar by themselves**, and **drag the machines along the counter** so good flavours stand side by side: two neighbours make a **mix**, and both make more. Every mix you find goes in the **recipe book for +4% sugar for good**. Serve customers' orders, start **Rush hour for ×5**, grow the corner stall into an **emporium**, then **open a shop in a bigger town** for sugar stars that make every next shop faster.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "p",
          text: "Sugar is two things at once: the money you spend, and how much the shop has **made**. Made counts every sweet the shop ever sold, so spending never shrinks it, and the shop grows through its stages as it climbs.",
        },
        {
          type: "ul",
          items: [
            "Tap the counter, or press **Space** or **Enter**, to pull sugar by hand.",
            "Buy **machines** in the Machines tab: each makes sugar every second, and every 25 levels it doubles.",
            "**Drag a machine** left or right along the counter to change its neighbours. A keyboard can move a selected machine with the arrow keys.",
            "Tap **Serve** when an order's two flavours stand side by side.",
            "[Play Candy Counter](/games/candy-counter/) and press Play. Your shop is saved in the browser every few seconds.",
          ],
        },
      ],
    },
    {
      heading: "The shop's stages",
      blocks: [
        {
          type: "table",
          head: ["Stage", "Sugar made", "Room on the counter", "What opens"],
          rows: [
            ["Corner stall", "from 0", "2 machines", "Taffy hook (strawberry), copper kettle (lemon)"],
            ["Sweet shop", "10K", "4 machines", "Gumdrop tray (orange), lollipop stand (blueberry)"],
            ["Candy store", "3M", "5 machines", "Candy floss bowl (vanilla)"],
            ["Confectionery", "1B", "7 machines", "Chocolate bowl, peppermint jar"],
            ["Emporium", "500B", "7 machines", "Open a shop in a bigger town"],
          ],
        },
        {
          type: "p",
          text: "Each later shop asks for three times as much, but sugar stars and your recipe book more than make up for it, so every shop comes faster than the one before.",
        },
      ],
    },
    {
      heading: "Mixes and the recipe book",
      blocks: [
        {
          type: "p",
          text: "Every machine has a flavour, and two machines side by side make a mix: strawberry and lemon make **pink lemonade**, orange and chocolate make **chocolate orange**. A mix multiplies **both** machines, from ×1.25 for a mild pair up to ×2 for chocolate orange and mint chocolate. A machine in the middle of the counter counts the mixes on **both** of its sides, so the best spot for your biggest machine is between its two best partners.",
        },
        {
          type: "table",
          head: ["Strongest mixes", "Flavours", "Each machine ×"],
          rows: [
            ["Chocolate orange", "Orange + chocolate", "2"],
            ["Mint chocolate", "Chocolate + peppermint", "2"],
            ["Strawberries and cream", "Strawberry + vanilla", "1.75"],
            ["Chocolate strawberry", "Strawberry + chocolate", "1.75"],
            ["Lemon meringue", "Lemon + vanilla", "1.75"],
            ["Orange cream", "Orange + vanilla", "1.75"],
            ["Marble fudge", "Vanilla + chocolate", "1.75"],
          ],
        },
        {
          type: "tip",
          text: "The first time two flavours stand together the mix goes in the recipe book for good: +4% sugar in every shop, even after you move the machines apart. Try a new pair whenever a mix is missing; there are 21 in all.",
        },
      ],
    },
    {
      heading: "Orders and Rush hour",
      blocks: [
        {
          type: "ul",
          items: [
            "About once a minute a **customer orders a mix** of two flavours you have. Put those machines side by side and tap **Serve** within 20 seconds: an order pays about 40 seconds of sugar. The **Shop sign** upgrade brings orders sooner and pays more.",
            "**Rush hour** fills over two and a half minutes of play. Start it and everything sells for **five times as much for 30 seconds**: best right after a big buy.",
          ],
        },
      ],
    },
    {
      heading: "Upgrades",
      blocks: [
        {
          type: "ul",
          items: [
            "**Strong arms** make every tap bigger. The **Apprentice** taps for you, up to five times a second.",
            "**Shop sign**: more orders, better pay. **Old recipes**: every mix a little stronger. **Sugar sacks**: more hours of away time.",
            "Upgrades stay when you open a shop in a bigger town, so they pay off again and again.",
          ],
        },
      ],
    },
    {
      heading: "Tips for a faster emporium",
      blocks: [
        {
          type: "ul",
          items: [
            "Tap a lot at the very start: the taffy hook costs only 15 sugar.",
            "Buy the kettle next and put it beside the hook: pink lemonade makes both of them 1.5 times stronger.",
            "When a new stage opens, buy the new machine and look for the spot where its mixes are best.",
            "Sort the counter so the strongest mixes surround the biggest machines. Teach me works out the best order for you.",
            "Waiting a little past 500B gives more sugar stars; more stars make the next shop much faster.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Is Candy Counter free?", "Yes. It plays in the browser with no download and no sign-up. Make an account to carry your shop to another device and to put your sugar stars on the leaderboard."],
    ["Does it keep going when I close the game?", "Yes. Your machines make sugar at half speed for up to eight hours while you are away, longer with Sugar sacks."],
    ["What do I keep when I open a new shop?", "Sugar stars (+50% sugar each, for good), the recipe book and the shop upgrades."],
    ["Can I play Candy Counter on my phone?", "Yes. Tap the counter for sugar, drag a machine to move it, and slide the shop sideways to see the whole counter. The shop dock sits at the bottom."],
    ["Can I play against a friend?", "Yes. Challenge a friend: you both start the same new stall for three minutes, and whoever makes the most sugar wins."],
    ["Is the game the same for everyone?", "Yes. Prices, orders and Rush hour follow fixed rules; nothing changes based on how much or how often you play."],
  ],
  related: ["best-idle-games", "how-to-play-lantern-night", "how-to-play-starseed", "how-to-play-puddle-to-sea"],
};

export default article;
