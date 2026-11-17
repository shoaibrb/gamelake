import type { Article } from "../types";

const RACK = [1, 11, 5, 2, 8, 10, 9, 7, 14, 4, 6, 15, 13, 3, 12];

const article: Article = {
  slug: "how-to-play-pool",
  game: "pool",
  title: "How to Play Pool: 8-Ball Rules for Beginners",
  seoTitle: "How to Play Pool: 8-Ball Rules Explained | GameLake",
  description: "How to play pool (8-ball): the rack, the break, solids and stripes, calling the 8, scratches and every foul, explained simply with diagrams.",
  published: "2026-11-18",
  updated: "2026-11-18",
  answer:
    "In 8-ball pool one player takes the **solids (1–7)** and the other the **stripes (9–15)**. You keep shooting as long as you pot one of your own balls. When your group is cleared, you call a pocket and sink the **8-ball** to win. Pot the 8 early, in the wrong pocket, or scratch while sinking it, and you lose.",
  sections: [
    {
      heading: "What you need to know first",
      blocks: [
        {
          type: "p",
          text: "Pool is played on a table with **six pockets**: four in the corners and two in the middle of the long sides. There are 15 numbered object balls and one white **cue ball**, the only ball you ever hit with the cue. Balls 1 to 7 are solid colours, 9 to 15 have a coloured stripe, and the black 8-ball is the one that decides the game.",
        },
        {
          type: "diagram",
          diagram: { kind: "pool", kitchen: true, spots: true, rack: RACK, balls: [[0, 18, 25]], labels: [{ x: 12.5, y: 46, text: "Kitchen" }, { x: 25, y: 4.5, text: "Head string" }, { x: 75, y: 4.5, text: "Foot spot" }] },
          alt: "A pool table seen from above: the kitchen shaded behind the head string on the left, the cue ball in the kitchen, and the 15 balls racked in a triangle on the foot spot on the right.",
          caption: "Ready to break: cue ball in the kitchen, rack on the foot spot.",
        },
        {
          type: "ul",
          items: [
            "**Kitchen**: the end of the table behind the head string. You break from here.",
            "**Foot spot**: where the front ball of the rack sits.",
            "[Play pool online](/games/pool-game/) against Hops, a friend on the same device, or someone online, to try every rule below.",
          ],
        },
      ],
    },
    {
      heading: "The break",
      blocks: [
        {
          type: "ol",
          items: [
            "Rack the balls in a tight triangle with the 8 in the middle (see [how to rack pool balls](/guides/how-to-rack-pool-balls/)).",
            "Place the cue ball anywhere in the kitchen.",
            "Hit the front ball as hard and as straight as you can control. A good break spreads the balls and often pots one.",
          ],
        },
        {
          type: "p",
          text: "If you pot a ball on the break, you shoot again. **The table is still open after the break**: potting a solid on the break does not make you solids. If the 8 drops on the break, it goes back on the foot spot and play carries on.",
        },
      ],
    },
    {
      heading: "Solids or stripes: choosing your group",
      blocks: [
        {
          type: "p",
          text: "While the table is open you may hit any ball. The **first ball you legally pot after the break decides your group**: sink the 3 and you are solids, your opponent stripes. From then on you must hit one of your own balls first on every shot.",
        },
        {
          type: "table",
          head: ["Group", "Balls"],
          rows: [
            ["Solids", "1, 2, 3, 4, 5, 6, 7"],
            ["Stripes", "9, 10, 11, 12, 13, 14, 15"],
            ["Nobody's", "8, the last ball for whoever clears their group first"],
          ],
        },
      ],
    },
    {
      heading: "Taking turns",
      blocks: [
        {
          type: "ul",
          items: [
            "Pot one of your balls without a foul and **you shoot again**.",
            "Miss, or pot only your opponent's ball, and **the turn passes**.",
            "Potting an opponent's ball together with one of yours still counts: you keep shooting, and their ball stays down.",
          ],
        },
      ],
    },
    {
      heading: "Fouls and ball in hand",
      blocks: [
        {
          type: "p",
          text: "A foul ends your turn and gives your opponent **ball in hand**: they may put the cue ball anywhere on the table before shooting. These are fouls:",
        },
        {
          type: "table",
          head: ["Foul", "What happened"],
          rows: [
            ["Scratch", "The cue ball went into a pocket."],
            ["No hit", "The cue ball touched no object ball at all."],
            ["Wrong ball first", "The first ball the cue ball hit was not one of yours (or the 8 before your group is cleared)."],
            ["No rail", "Nothing was potted and no ball touched a cushion after the contact."],
            ["Off the table", "A ball jumped off the table."],
          ],
        },
        {
          type: "tip",
          text: "**What is a scratch in pool?** Sinking the cue ball. On a normal shot it is just a foul (ball in hand for your opponent); on the shot that sinks the 8 it loses the game.",
        },
      ],
    },
    {
      heading: "Winning with the 8-ball",
      blocks: [
        {
          type: "p",
          text: "Once all seven of your balls are down, the 8 is your ball. **Call the pocket** you are aiming for, then sink it there to win.",
        },
        {
          type: "diagram",
          diagram: { kind: "pool", balls: [[0, 58, 32], [8, 80, 14], [11, 30, 40], [14, 42, 10]], lines: [{ from: [58, 32], to: [78.2, 15.2], ghost: true }, { from: [81.5, 12.8], to: [98, 1.5] }], pocket: 2 },
          alt: "The cue ball aimed at the 8-ball, which rolls into the circled top-right corner pocket, with two striped balls still on the table.",
          caption: "Call the pocket, then sink the 8 in it.",
        },
        {
          type: "p",
          text: "You **lose** the game if you:",
        },
        {
          type: "ul",
          items: [
            "pot the 8 before your group is cleared,",
            "pot the 8 in a pocket you did not call,",
            "scratch or commit any other foul on the shot that pots the 8.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["What happens if you scratch on the 8-ball?", "You lose the game. Sinking the cue ball, or any other foul, on the shot that pots the 8 counts as a loss, even if the 8 went in the right pocket."],
    ["Can you hit the 8-ball on the break?", "Yes, and if it goes in it is not a loss: it comes back out onto the foot spot and the game goes on."],
    ["Do you have to call every shot in 8-ball?", "Casual and online games, including GameLake, only ask you to call the pocket for the 8. Some leagues make you call every ball and pocket."],
    ["What does 'table open' mean in pool?", "Nobody has a group yet, so you may hit solids or stripes first. The table stays open after the break until someone legally pots a ball."],
    ["What is ball in hand?", "After a foul, the other player may place the cue ball anywhere on the table before taking their shot."],
  ],
  related: ["how-to-rack-pool-balls", "air-hockey-tips", "how-to-play-dominoes"],
};

export default article;
