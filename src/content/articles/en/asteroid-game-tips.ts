import type { Article } from "../types";

const article: Article = {
  slug: "asteroid-game-tips",
  game: "spacerocks",
  title: "Asteroid Game Tips: How to Get a High Score",
  seoTitle: "Asteroid Game Tips: How to Get a High Score | GameLake",
  description:
    "How to score high in an asteroid game: stay central, tap thrust, lead your shots, break one big rock at a time, shoot saucers first and use the edges.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "To get a high score in an asteroid game, **stay near the middle** and let the rocks come to you, use **short taps of thrust** instead of holding it, **aim where a rock is going** rather than where it is, and **break one big rock at a time** so the sky never fills with fast little pieces. Shoot **saucers first**: they fire back and the small one is worth 1,000 points.",
  sections: [
    {
      heading: "1. Stay near the middle, and don't fly fast",
      blocks: [
        {
          type: "p",
          text: "The safest place in the sky is wherever you have the most time to react, and that's usually somewhere near the middle with open space all around. Rocks drift in from every side and wrap across the edges, so a ship parked close to an edge can be hit by something it hasn't seen yet.",
        },
        {
          type: "p",
          text: "The ship keeps its speed after you let go of thrust, and a fast ship has less time to dodge than a slow one. Most lost ships come from flying quickly into a group of rocks. Use **short taps** to nudge into a better spot, then turn and shoot from there. If you're drifting too fast, turn around and give one tap in the other direction.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            wrap: true,
            ship: { at: [500, 500], heading: -30 },
            rocks: [
              { at: [760, 300], size: 2, v: [-110, 85], ring: "orange" },
              { at: [180, 230], size: 3, v: [60, -20] },
              { at: [260, 780], size: 1, v: [-80, 40] },
              { at: [820, 790], size: 3, v: [40, 30] },
            ],
            shots: [[560, 465]],
          },
          alt: "Hop's ship in the middle of the sky. A medium rock up and to the right is ringed in orange, its arrow pointing at the ship. The other rocks are moving away.",
          caption:
            "From the middle you can see everything coming. Deal with the ringed rock first: it's the only one heading your way.",
        },
      ],
    },
    {
      heading: "2. Aim where the rock will be",
      blocks: [
        {
          type: "p",
          text: "Your shots are fast but not instant. A shot covers about a third of the sky in half a second, and in that time a rock keeps moving. Against a rock that's drifting sideways, point a little **ahead of it**, along its path, so the shot and the rock arrive at the same spot. Small rocks move fastest, so they need the most lead.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [300, 150, 600, 520],
            ship: { at: [500, 600], heading: -57 },
            rocks: [{ at: [750, 300], size: 2, v: [-90, 0], ring: "lime" }],
            lines: [
              [
                [500, 600],
                [696, 300],
              ],
            ],
            shots: [[565, 500]],
          },
          alt: "The ship fires up and to the right. A medium rock is moving left; a dashed line runs from the ship to a point just left of the rock, where the shot will meet it.",
          caption:
            "The rock moves left, so the ship aims at the end of the dashed line, not at the rock. That's where they meet.",
        },
        {
          type: "p",
          text: "Close rocks need almost no lead; far ones need more. If you aren't sure, fire a short burst that sweeps across the rock's path: with up to four shots in the air at once, one of them usually connects. On GameLake, **Teach me** draws exactly this dashed line for you, from the ship to the meeting point, which is a quick way to get a feel for it.",
        },
      ],
    },
    {
      heading: "3. Break one big rock at a time",
      blocks: [
        {
          type: "p",
          text: "Each big rock turns into two medium rocks and then four small ones, and every step makes the pieces faster and harder to hit. If you shoot every big rock right away, you'll soon have a sky full of quick little rocks heading in all directions.",
        },
        {
          type: "p",
          text: "Instead, pick one big rock, break it and chase down its pieces before you touch the next one. You keep the sky readable, and the slow big rocks drifting around the edges are easy to keep an eye on. It's also good for your score: the small pieces are worth 100 each, five times a big rock.",
        },
        {
          type: "tip",
          text: "When only one or two small rocks are left, don't rush them. Saucers turn up sooner at the end of a wave, so make sure you can see the whole sky before you finish the wave.",
        },
      ],
    },
    {
      heading: "4. Shoot saucers first",
      blocks: [
        {
          type: "p",
          text: "A saucer is the only thing in the sky that shoots back. The big one fires in random directions, which is dangerous in a crowded sky. The small one aims at you, only a little off, and is worth **1,000 points**, as much as ten small rocks. When either kind slides in from the side, turn and deal with it before going back to the rocks.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "spacerocks",
            window: [100, 200, 800, 560],
            ship: { at: [420, 600], heading: -40 },
            saucer: { at: [760, 330], small: true },
            rocks: [{ at: [250, 330], size: 2, v: [70, 40] }],
            lines: [
              [
                [420, 600],
                [745, 330],
              ],
            ],
            arrows: [{ from: [800, 330], to: [880, 360], color: "orange" }],
          },
          alt: "A small pink saucer on the right moving away. The ship aims a dashed line at it, ignoring a medium rock for now.",
          caption:
            "The small saucer aims at you and is worth 1,000. Get it before it fires again, then go back to the rocks.",
        },
        {
          type: "p",
          text: "Saucer shots and saucer crashes break rocks too, but you don't get points for those. If a saucer flies into a rock, it's gone and so is your chance at its points.",
        },
      ],
    },
    {
      heading: "5. Use the edges to your advantage",
      blocks: [
        {
          type: "p",
          text: "Because the sky wraps, your shots do too. A rock just past the left edge can be hit by firing off the right edge, often a shorter shot than turning all the way round. The same trick saves you when you're in trouble: drifting off one edge takes you to the opposite side, away from a crowd.",
        },
        {
          type: "p",
          text: "Just remember that rocks wrap as well. Before you settle near an edge, glance at the opposite edge for anything about to come through.",
        },
      ],
    },
    {
      heading: "6. Make every ship count",
      blocks: [
        {
          type: "ul",
          items: [
            "**After a crash**, the next ship waits until the middle is clear, then can't be hit for a couple of seconds. Use that time to turn toward the nearest rock, not to fly off.",
            "**Extra ships** come every 10,000 points (5,000 on Easy). Saucers and small rocks are the fast way there.",
            "**Watch your shot count.** Only four shots can be in the air (five on Easy). If you spray at a far rock you may have none left for a close one.",
            "**Bumping a rock** breaks it and gives you its points, but costs a ship. It's never worth it.",
          ],
        },
      ],
    },
    {
      heading: "Practise with the Daily and race a friend",
      blocks: [
        {
          type: "p",
          text: "The **Daily** gives everyone the same rocks in every wave, so it's a fair way to compare scores with friends and to practise the same opening a few times. In a **Race**, you and another player fly the same Medium game for three minutes and the best score wins. A careful player who keeps their ships usually beats one who scores fast and crashes early.",
        },
        {
          type: "p",
          text: "Space Rocks follows the rules of the 1979 arcade game Asteroids, so these tips work in most games of this kind. New to it? Start with [how to play the asteroid game](/guides/how-to-play-asteroid-game/), then [play Space Rocks](/games/asteroid-game/) on Easy with Teach me on.",
        },
      ],
    },
  ],
  faq: [
    [
      "What's the best strategy in an asteroid game?",
      "Stay near the middle, move with short taps of thrust, aim where rocks are going, break one big rock at a time and shoot saucers as soon as they appear.",
    ],
    [
      "Should I keep moving or stay still?",
      "Mostly stay still and turn. Moving fast is the most common way to crash. Move only to get out of a rock's path or into open space, using short taps.",
    ],
    [
      "Why do I keep getting hit from behind?",
      "Rocks and saucer shots wrap around the edges. Something leaving one side comes back on the other, so keep away from the edges and glance across before you settle.",
    ],
    [
      "Which targets are worth the most?",
      "The small saucer (1,000 points), then the big saucer (200) and small rocks (100). Medium rocks are worth 50 and big rocks 20.",
    ],
    [
      "How do I get more lives?",
      "Score 10,000 points for each extra ship (5,000 on Easy). You can hold up to 9 ships.",
    ],
  ],
  related: [
    "how-to-play-asteroid-game",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
