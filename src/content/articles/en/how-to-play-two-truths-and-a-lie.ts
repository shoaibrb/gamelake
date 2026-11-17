import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-two-truths-and-a-lie",
  game: "twotruths",
  title: "How to Play Two Truths and a Lie: Rules, Scoring and Tips",
  seoTitle: "How to Play Two Truths and a Lie: Rules & Tips | GameLake",
  description: "How to play two truths and a lie: the rules, a simple way to score, tips to fool everyone and to catch a lie, and variations for couples, parties and work.",
  published: "2026-11-17",
  updated: "2026-11-17",
  answer: "**How to play two truths and a lie:** one player says three statements about themself, two true and one a lie. Everyone else guesses which one is the lie, then the teller reveals it. Score 1 point (or 10) for each player who catches the lie, and give the teller a point for every player they fool. Take turns until everyone has told once or twice. You need nothing but each other, or play [Two Truths and a Lie](/games/two-truths-and-a-lie/) free on one phone or online.",
  sections: [
    {
      heading: "The rules, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "**Sit in a circle** (or open a video call). You need at least two players; it's best with three to eight.",
            "**The teller thinks of three statements** about themself: two true, one false. Writing them down first stops you from changing your mind.",
            "**Read all three out** in the same tone. Don't react, don't explain.",
            "**The others may ask one question each**, then everyone picks the statement they think is the lie, at the same time.",
            "**Reveal the lie.** Score the round, then the teller tells the story behind one of the truths.",
            "**Pass to the next player** and keep going until everyone has told the same number of times.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "twotruths",
            title: "Leo's statements",
            lines: ["I've been to Japan twice.", "I can't swim.", "I once won a pie-eating contest."],
            picked: 2,
          },
          alt: "Three cream case-file cards on a dark desk: I've been to Japan twice. I can't swim. I once won a pie-eating contest. Card 3 is ringed in amber as a guesser's pick.",
          caption: "Card 3 sounds made up, so most people pick it. That's exactly what a good teller wants.",
        },
      ],
    },
    {
      heading: "How to keep score",
      blocks: [
        {
          type: "table",
          head: ["What happens", "Points"],
          rows: [
            ["A guesser picks the lie", "+10 for that guesser"],
            ["A guesser picks a truth", "+10 for the teller"],
            ["Everyone catches the lie", "Teller scores nothing this round"],
            ["Nobody catches the lie", "Teller scores 10 per player"],
          ],
        },
        {
          type: "p",
          text: "After everyone has had the same number of turns, the highest score wins. In the GameLake version the results card also names the **Lie Detector** (most lies caught) and the **Poker Face** (most people fooled).",
        },
      ],
    },
    {
      heading: "Tips to fool everyone",
      blocks: [
        {
          type: "ul",
          items: [
            "**Make the lie boring.** Wild lies get caught; dull ones slip through.",
            "**Put your strangest truth in the set.** It draws the guesses away from your lie.",
            "**Mix the order.** Don't always hide the lie in the middle or at the end.",
            "**Add one real-sounding detail** to the lie: a year, a name, a number.",
            "**Answer questions calmly and briefly.** Long answers sound rehearsed.",
          ],
        },
      ],
    },
    {
      heading: "Tips to catch the lie",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ask about details**: when, where, who with. Lies have fewer of them.",
            "**Watch for the one they rushed.** People often say the lie fastest.",
            "**Think about what you already know.** Couples and old friends have an edge here.",
            "**Don't fall for the weird one.** The strangest statement is often true.",
          ],
        },
      ],
    },
    {
      heading: "Variations",
      blocks: [
        {
          type: "ul",
          items: [
            "**Two lies and a truth:** flip it, and find the one that's true.",
            "**Themed rounds:** everyone uses the same topic, like childhood, travel or food.",
            "**For couples:** only things from before you met, or small secrets from your relationship.",
            "**For work:** keep it light, about hobbies, first jobs and places you've lived.",
          ],
        },
        {
          type: "p",
          text: "Need inspiration? See our [two truths and a lie ideas](/guides/two-truths-and-a-lie-ideas/), or find more games for two in [online games for couples](/guides/online-games-for-couples/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play two truths and a lie?",
      "One player says three things about themself, two true and one false. Everyone else guesses which is the lie, then the teller reveals it. Guessers score for catching it; the teller scores for each person fooled.",
    ],
    [
      "How many people do you need for two truths and a lie?",
      "Two is enough, but it's best with three to eight players. Online, everyone can play on their own phone.",
    ],
    [
      "Can you ask questions in two truths and a lie?",
      "Yes, many groups allow one question per guesser before deciding. Keep the answers short so the round keeps moving.",
    ],
    [
      "How do you win two truths and a lie?",
      "Catch as many lies as you can and fool as many people as you can. After everyone has told the same number of times, the highest score wins.",
    ],
  ],
  related: ["two-truths-and-a-lie-ideas", "online-games-for-couples"],
};

export default article;
