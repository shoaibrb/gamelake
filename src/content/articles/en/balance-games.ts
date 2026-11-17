import type { Article } from "../types";

const article: Article = {
  slug: "balance-games",
  game: "seesaw",
  title: "Balance Games: Free Balancing Games to Play Online (and at Home)",
  seoTitle: "Balance Games: Free Balancing Games Online | GameLake",
  description: "Free balance games to play online, alone or for two, plus easy balance games for kids at home. What balancing games teach and how to win them.",
  published: "2026-11-17",
  updated: "2026-11-17",
  answer: "A **balance game** is any game where you win by keeping something level or by using weight to tip it on purpose. Online, the classic is a seesaw: in [Seesaw](/games/seesaw-game/) two players stand on opposite ends, and landing hard on one end launches the other up to the treats. It's free in the browser, made for two and has 36 levels. Below are more balancing games to play online, easy balance games for kids at home, and the few rules that help you win any of them.",
  sections: [
    {
      heading: "Balance games to play online",
      blocks: [
        {
          type: "ol",
          items: [
            "**[Seesaw](/games/seesaw-game/)**: the balancing game for two. Weight decides everything: where you stand, how hard you land and which end a crate sits on. Three worlds of 12 levels with penguins, bunnies or salt and pepper.",
            "**[Heartstring](/games/heartstring/)**: two characters tied by one string. Whoever stands on solid ground holds the one hanging in the air, so you take turns being the anchor.",
            "**[Mini Golf](/games/mini-golf-game/)**: not a balance game, but reading slopes and ramps is the same skill: how far will gravity carry the ball?",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seesaw",
            panels: [{ tilt: 0, riders: [{ p: 0, side: "l", at: 0.6 }, { p: 1, side: "r", at: 0.6 }], fish: [{ x: 0.5, y: 0.18 }] }],
            maxWidth: 380,
          },
          alt: "A wooden seesaw balanced level on an ice peak over the sea at night, with a penguin in a pink scarf on the left end, a penguin in a blue scarf on the right end and a fish floating high above the middle.",
          caption: "Level now, but not for long: one jump decides who flies to the fish.",
        },
      ],
    },
    {
      heading: "How balancing games work",
      blocks: [
        {
          type: "p",
          text: "Almost every balance game runs on one idea from the playground seesaw: **weight times distance**. A light player far from the middle can balance a heavy one close to it, and the further out a weight sits, the more it turns the plank. That gives you three tricks that work in every balancing game:",
        },
        {
          type: "ul",
          items: [
            "**Move further out to win the tilt.** Distance from the pivot counts as much as weight.",
            "**Speed is weight for a moment.** Landing fast on one end hits harder than standing on it. In Seesaw that's the slam.",
            "**Use extra weights.** Crates, blocks or a partner standing still can hold one side down while you work on the other.",
          ],
        },
        {
          type: "tip",
          text: "In a stacking game, it's the opposite: keep everything over the middle. The closer each block is to the centre, the smaller the tipping force.",
        },
      ],
    },
    {
      heading: "Balance games for kids at home",
      blocks: [
        {
          type: "p",
          text: "Balance games are great for kids because they practise focus and body control without feeling like exercise. Here are a few that need nothing but a bit of floor space:",
        },
        {
          type: "ol",
          items: [
            "**Flamingo:** stand on one foot as long as you can. Then try it with your eyes closed.",
            "**Tightrope:** lay a line of tape or string on the floor and walk along it, heel to toe, without stepping off.",
            "**Book walk:** walk across the room with a book (or a beanbag) on your head.",
            "**Freeze statues:** dance to music and freeze in a one-legged pose when it stops.",
            "**Spoon race:** carry a ball or a small potato on a spoon from one end of the room to the other.",
            "**Pillow stepping stones:** cross the room on cushions without touching the floor.",
          ],
        },
        {
          type: "p",
          text: "When it's time to sit down, Seesaw is a gentle next step: two kids (or a kid and a parent) share one keyboard and have to cooperate to finish each level. It needs very little reading and has no fail screen, just a quick restart. More ideas in [Seesaw game tips](/guides/seesaw-game-tips/) and [online games for couples](/guides/online-games-for-couples/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What is a balance game?",
      "A game where you win by keeping something level, or by using weight to tip it on purpose. Seesaws, stacking towers and standing on one foot are all balance games.",
    ],
    [
      "What is a good free balancing game online?",
      "**Seesaw** on GameLake: two players on a seesaw, launching each other up to the treats over 36 levels. It runs in the browser with no download.",
    ],
    [
      "What are some balance games for kids?",
      "Flamingo (stand on one foot), tightrope on a line of tape, walking with a book on your head, freeze statues and a spoon race. Online, Seesaw is a gentle co-op game for two kids.",
    ],
    [
      "How do you win at balancing games?",
      "Remember weight times distance: further from the middle tips more, and a fast landing hits harder than standing still. In stacking games, keep each piece over the centre.",
    ],
  ],
  related: ["seesaw-game-tips", "online-games-for-couples"],
};

export default article;
