import type { Article } from "../types";

const article: Article = {
  slug: "shooting-the-moon-hearts",
  game: "hearts",
  title: "Shooting the Moon in Hearts: When and How to Do It",
  seoTitle: "Shooting the Moon in Hearts: How to Do It | GameLake",
  description:
    "What shooting the moon in Hearts means, how it's scored, which hands can do it, how to pass and play for it, and how to stop someone else's moon shot.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Shooting the moon in Hearts means winning **all 13 hearts and the Queen of spades** in a single hand. Instead of taking 26 points, you score **0 and every other player scores 26**. Try it only with a hand full of high cards and long, strong hearts, and give up the moment another player takes a point.",
  sections: [
    {
      heading: "What shooting the moon means",
      blocks: [
        {
          type: "p",
          text: "Every hand of Hearts has 26 penalty points in it: 1 for each heart and 13 for the Queen of spades. Normally you want as few of them as possible. Shooting the moon (also called running the cards) turns that upside down: if one player collects every single one of the 26, the points go to everybody else instead.",
        },
        {
          type: "table",
          head: ["", "You", "Each other player"],
          rows: [
            ["A normal hand where you take 26", "+26", "+0"],
            ["You shoot the moon", "+0", "+26"],
            ["You take 25 of the 26", "+25", "+1 between them"],
          ],
          caption:
            "The same 26 points: shooting the moon swings the whole table by 26 each.",
        },
        {
          type: "p",
          text: "The last row is the danger. Miss by a single heart and you've just had the worst hand possible. That's why the moon is a calculated risk, not something to try every game.",
        },
      ],
    },
    {
      heading: "Which hands can shoot the moon?",
      blocks: [
        {
          type: "p",
          text: "To take every point, you need to win every trick that has a point in it, and usually most of the others as well. That takes a lot of high cards. Look for:",
        },
        {
          type: "ul",
          items: [
            "**Long, high hearts**: five or more hearts including the Ace, King and Queen. Once you lead them, nobody else can win a heart trick.",
            "**Aces and Kings in the other suits**, so you can win the lead back whenever you lose it.",
            "**Few low cards outside hearts.** Every 2, 3 or 4 in clubs, diamonds or spades is a trick someone else might win, perhaps with a heart thrown on it.",
            "**Control of the Queen of spades**: holding her yourself with the Ace or King of spades, or plenty of high spades so you can catch her.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            hand: [
              "Ac",
              "Kc",
              "Qc",
              "Ad",
              "Kd",
              "2s",
              "Ks",
              "8h",
              "10h",
              "Jh",
              "Qh",
              "Kh",
              "Ah",
            ],
            ring: ["10h", "Jh", "Qh", "Kh", "Ah"],
            warn: ["2s"],
          },
          alt: "A hand of 13 cards: Ace, King, Queen of clubs; Ace and King of diamonds; 2 and King of spades; and the 8, 10, Jack, Queen, King and Ace of hearts. The top five hearts are ringed in lime and the 2 of spades in orange.",
          caption:
            "A real moon hand: six hearts headed by the Ace, King and Queen, and top cards in clubs and diamonds. The 2 of spades is its weak spot.",
        },
      ],
    },
    {
      heading: "How to pass when you're going for the moon",
      blocks: [
        {
          type: "p",
          text: "If your 13 cards already look like the hand above, change how you pass. Instead of throwing away high cards, **pass your lowest cards**, especially small cards outside hearts. In the example, passing the 2 of spades removes the trick you'd most likely lose. Keep your hearts: you'll need every one of them.",
        },
        {
          type: "p",
          text: "Remember that the three cards you receive can help or ruin the plan. If you're passed a low heart or a lot of small cards, think again before going ahead.",
        },
      ],
    },
    {
      heading: "How to play a moon shot",
      blocks: [
        {
          type: "ol",
          items: [
            "**Win tricks early** with your safest high cards, so you keep the lead.",
            "**Draw out the hearts** once they're broken: lead your top hearts from the Ace down, so nobody can keep a heart back to win a trick late.",
            "**Collect the Queen of spades.** If you don't hold her, keep high spades to catch her when she's played.",
            "**Hide your plan as long as you can.** Taking a few hearts early looks like bad luck; leading your Ace of hearts on trick two tells everyone what you're doing.",
            "**Know when to quit.** As soon as another player wins a point, the moon is gone. Switch back to normal play straight away and get rid of your high cards before they collect even more points.",
          ],
        },
        {
          type: "tip",
          text: "In the [GameLake Hearts game](/games/hearts/), turn on **Teach me** with a strong hand: if Hops spots a moon shot, he tells you to keep your hearts and pass your smallest cards, then highlights the strongest card to win each trick.",
        },
      ],
    },
    {
      heading: "How to stop someone else's moon",
      blocks: [
        {
          type: "p",
          text: "Watch the points each player has taken during the hand. If **one player has all of them** and there are plenty of hearts still out, a moon shot may be on. To stop it you need just one point to go somewhere else:",
        },
        {
          type: "ul",
          items: [
            "**Win a trick that has a heart in it**, even if it costs you a few points. A few points for you beats 26 for you.",
            "**Keep a high heart back.** One heart higher than the shooter's can be enough to win a heart trick at the end.",
            "**Don't feed them.** When the shooter is winning a trick, throw a non-point card instead of a heart.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            trick: ["9h", "4h", "2h", "8h"],
            lead: 3,
            winner: 0,
            ring: ["9h"],
            points: [0, 0, 0, 19],
          },
          alt: "Shelly on the right has 19 points, everyone else 0. She led the 8 of hearts; you played the 9 of hearts (ringed in lime), Hops the 4 and Pip the 2. An arrow points to you.",
          caption:
            "Shelly has all 19 points so far. Your 9 of hearts wins the trick: you take 4 points, and Shelly can no longer shoot the moon.",
        },
        {
          type: "p",
          text: "Hard bots in GameLake do exactly this: when one player has taken every point so far, they grab a heart to break the run. Medium and Easy bots don't, so moon shots succeed more often against them.",
        },
      ],
    },
    {
      heading: "When is it worth the risk?",
      blocks: [
        {
          type: "p",
          text: "A successful moon gives each opponent 26 points, which is huge in a game to 100. It's most worth trying when you're behind and need a big swing, or when one opponent is close to 100 and 26 more would end the game with you in front. When you're already winning comfortably, a quiet hand with a few points is usually the safer choice.",
        },
        {
          type: "p",
          text: "Some house rules let the shooter choose to subtract 26 from their own score instead of adding 26 to everyone else's, which matters when an extra 26 would push an opponent past 100 before you're in the lead. GameLake uses the common rule: everyone else gets 26.",
        },
      ],
    },
    {
      heading: "Where the moon comes from",
      blocks: [
        {
          type: "p",
          text: "Hearts grew out of older trick-avoiding games such as Reversis, and the Queen of spades as a penalty card arrived with the variant called Black Lady in the early 1900s. The moon came later: card historians trace it to a British version called Hitting the Moon in 1939. Today it's part of the standard game almost everywhere, from kitchen tables to computer versions. For the full rules, read [how to play Hearts](/guides/how-to-play-hearts/), and for everyday play, our [Hearts strategy tips](/guides/hearts-strategy/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What is shooting the moon in Hearts?",
      "Taking all 13 hearts and the Queen of spades in one hand. You score 0 for the hand and each other player scores 26.",
    ],
    [
      "How many points do you get for shooting the moon?",
      "You get 0, and every other player gets 26 points added to their score.",
    ],
    [
      "Do you need the Queen of spades to shoot the moon?",
      "Yes. You must win all 26 points, and the Queen of spades is 13 of them. All the hearts without the Queen is just 13 points for you.",
    ],
    [
      "What happens if you almost shoot the moon?",
      "You keep the points you took. Taking 25 of the 26 points scores 25, which is why a failed moon is so costly.",
    ],
    [
      "How do you stop someone from shooting the moon?",
      "Win a trick with at least one heart in it, or make sure the Queen of spades ends up with someone else. Once two players have points, nobody can shoot the moon that hand.",
    ],
  ],
  related: [
    "hearts-strategy",
    "how-to-play-hearts",
    "spider-solitaire-strategy",
    "mahjong-solitaire-strategy",
  ],
};

export default article;
