import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-bubble-shooter",
  game: "bubbleshooter",
  title: "How to Play Bubble Shooter: Rules and Tips",
  seoTitle: "How to Play Bubble Shooter: Rules and Tips | GameLake",
  description:
    "Bubble Shooter rules for beginners: aiming, matching three, falling bubbles and score pockets, level goals, special bubbles, boosters and stars.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "In Bubble Shooter you aim a launcher at the bottom of the screen and fire coloured bubbles up at the field. A bubble sticks where it touches, and when it joins **three or more of the same colour**, they pop. Bubbles left with nothing holding them up **fall** into score pockets for bonus points. Each level gives you a **limited number of shots** and a **goal**: clear the board, free the trapped baby turtles, drop a number of bubbles or reach a score.",
  sections: [
    {
      heading: "The goal",
      blocks: [
        {
          type: "p",
          text: "A field of bubbles hangs from the top of the screen, and each level tells you what to do with it. The idea goes back to the 1994 arcade game Puzzle Bobble, and countless versions have followed. This guide explains the rules of [GameLake's Bubble Shooter](/games/bubble-shooter/), played on a calm midnight-blue board with endless levels. The goal and your shots left are shown at the top:",
        },
        {
          type: "ul",
          items: [
            "**Clear the board:** pop or drop every bubble.",
            "**Free the turtles:** baby turtles are trapped in bubbles. Make each one fall by cutting away what holds it up.",
            "**Drop bubbles:** knock a set number of bubbles loose.",
            "**Reach a score:** get to the points shown before your shots run out.",
          ],
        },
        {
          type: "p",
          text: "Clearing the whole board always wins, whatever the goal. You lose the level if your shots run out first, or if a bubble ends up below the line near the launcher. Shots you still have when you win pay a bonus.",
        },
      ],
    },
    {
      heading: "Aiming and shooting",
      blocks: [
        {
          type: "ul",
          items: [
            "**Aim** by dragging anywhere above the launcher. A dotted line shows where the bubble will travel.",
            "**Shoot** by letting go. On a touch screen you can also slide sideways along the strip at the very bottom and let go there, so your thumb never covers the aim line. On a computer, aim with the arrow keys and fire with Space.",
            "**Bounce** shots off the side walls to reach bubbles you can't hit straight on. The aim line shows the bounce.",
            "The bubble flies until it touches another bubble or the ceiling, then sticks in the nearest gap.",
          ],
        },
        {
          type: "p",
          text: "The field is packed like a honeycomb: rows of 9 bubbles alternate with rows of 8 that sit half a bubble to the right, so every bubble can touch up to six others.",
        },
      ],
    },
    {
      heading: "Matching three: how bubbles pop",
      blocks: [
        {
          type: "p",
          text: "When your bubble lands touching others of the **same colour**, count the whole connected group, including the new bubble. Three or more and the group pops. Two is not enough: the bubble just stays there, which can still be useful as the start of a future three.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: ["abcabcabc", "bcadcabc", "ca.d.bca.", "e......."],
            shooter: "d",
            next: "a",
            target: "2,4",
            pop: ["1,3", "2,3", "2,4"],
            depth: 9,
          },
          alt: "A field of coloured bubbles. The launcher holds a blue drop bubble, aimed at a gap beside two blue bubbles. The new bubble and the two blue bubbles it touches are ringed in lime.",
          caption:
            "The blue bubble lands next to two blues. That makes a group of three, so all three pop.",
        },
        {
          type: "p",
          text: "On GameLake the bubbles glow softly against the night board, and every colour has its own symbol: a rose heart, honey star, lime leaf, sky-blue drop, lilac moon and peach flower, so you can match by shape as well as colour.",
        },
      ],
    },
    {
      heading: "Falling bubbles and the score pockets",
      blocks: [
        {
          type: "p",
          text: "After a pop, any bubbles that are no longer connected to the ceiling, through a chain of other bubbles, fall off the field. Their colour doesn't matter. Falling bubbles are worth more than popped ones, and they're how big levels get cleared quickly.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "abc.d.cab",
              "ab.ed.ab",
              "c..be...c",
              "..aa....",
              "..bb.....",
            ],
            shooter: "d",
            next: "c",
            target: "2,5",
            pop: ["0,4", "1,4", "2,5"],
            fall: ["1,3", "2,3", "2,4", "3,2", "3,3", "4,2", "4,3"],
            depth: 9,
          },
          alt: "A field where a bunch of seven bubbles hangs from two blue bubbles at the top. The shot completes a blue group of three, ringed in lime, and the seven bubbles hanging below are ringed with dashed orange lines.",
          caption:
            "Popping the three blues (lime) cuts the seven bubbles below loose (dashed orange). Each of them scores, and each lands in a pocket for extra points.",
        },
        {
          type: "p",
          text: "Falling bubbles drop into **five score pockets** along the bottom, worth **100, 250, 500, 250 and 100** points from left to right. A bubble lands roughly below where it was hanging, give or take a bounce, so bunches dropped over the middle tend to score the most.",
        },
      ],
    },
    {
      heading: "Shots, the ceiling and the line",
      blocks: [
        {
          type: "p",
          text: "Every level has a fixed number of **shots**, shown top right. Every shot counts, including the ones that pop something, so plan for the goal rather than firing at whatever is easiest.",
        },
        {
          type: "p",
          text: "On later levels the **ceiling drops**: every few shots the whole field moves down one row. On Easy that starts at level 20, on Medium at level 8, and on Hard it happens from the very first level. If a bubble ends up below the line, the level is lost. So keep an eye on your **lowest** bubbles, not the average height of the field: a single string hanging down the middle reaches the line first.",
        },
      ],
    },
    {
      heading: "Swapping and the next bubble",
      blocks: [
        {
          type: "p",
          text: "You can always see the **next** bubble beside the launcher. Tap the launcher (or press S on a keyboard) to switch them. Swapping is free and you can do it as often as you like before you shoot.",
        },
        {
          type: "p",
          text: "The launcher only loads colours that are **still on the field**. When you clear the last bubble of a colour, that colour stops coming, so the end of a level gets easier as colours disappear.",
        },
      ],
    },
    {
      heading: "Special bubbles",
      blocks: [
        {
          type: "p",
          text: "Special bubbles arrive a few at a time as you go through the levels, in the same order on every difficulty:",
        },
        {
          type: "table",
          head: ["Bubble", "What it does", "First seen"],
          rows: [
            ["Bomb", "Blows up two rings of bubbles around it when your shot touches it or a bubble next to it pops", "Level 2"],
            ["Rainbow", "Joins any colour group, so it completes a match of any colour", "Level 4"],
            ["Star", "Pops every bubble of the colour you hit it with, all over the board", "Level 6"],
            ["Ice", "Frozen: doesn't match anything until a bubble next to it pops, which thaws it", "Level 8"],
            ["Chained", "Holds on by itself even when it's cut loose, until a bubble next to it pops", "Level 14"],
          ],
          caption: "Boss levels and the Daily usually have more of them.",
        },
      ],
    },
    {
      heading: "Boosters",
      blocks: [
        {
          type: "p",
          text: "Boosters are special shots you load in place of a bubble. They sit in a tray under the board: tap one to load it, or press 1 to 4 on a computer. You start with a few, and you only ever earn more by playing. There is nothing to buy.",
        },
        {
          type: "table",
          head: ["Booster", "What it does"],
          rows: [
            ["Fireball", "Burns straight through every bubble in its path, bouncing off the walls"],
            ["Bomb shot", "Blows up the bubbles where it lands"],
            ["Rainbow shot", "Pops every colour group it touches"],
            ["Long aim", "Shows the full aim line and where the bubble will land, for 4 shots"],
          ],
        },
        {
          type: "p",
          text: "You earn boosters for finishing a level with **3 stars** for the first time, for finishing **every 5th level**, and for winning the **Daily**.",
        },
      ],
    },
    {
      heading: "Endless levels, difficulty and the Daily",
      blocks: [
        {
          type: "p",
          text: "There is no last level. Easy, Medium and Hard are each their own journey of levels 1, 2, 3 and on, and your progress and stars are saved separately for each. Every level is built from a shape (rows, heart, diamond, arch, columns, zigzag, funnel, rings or wings) and is the same for every player, so you can compare scores with friends. Difficulty rises step by step: more colours, more rows, more special bubbles and, later, a dropping ceiling. **Every 10th level is a Boss level** with an extra colour, an extra row, a faster ceiling and trapped turtles to free.",
        },
        {
          type: "table",
          head: ["Mode", "Colours", "Ceiling", "Aim line"],
          rows: [
            ["Easy", "3, rising to 5", "Stays still until level 20", "Full, to where it sticks"],
            ["Medium", "4, rising to 6", "Drops from level 8", "Shorter"],
            ["Hard", "5, rising to 6", "Drops from level 1", "Short"],
            ["Daily", "A mid-journey Medium level", "Medium", "Shorter"],
          ],
          caption:
            "The Daily is one special level a day, the same for every player, with its own leaderboard.",
        },
      ],
    },
    {
      heading: "Scoring, combos and stars",
      blocks: [
        {
          type: "table",
          head: ["What happens", "Points"],
          rows: [
            ["Each bubble that pops", "50"],
            ["Each bubble that falls", "80, plus its pocket (100 to 500)"],
            ["Each turtle you free", "500"],
            ["Each shot left when you win", "150"],
            ["Clearing the whole board", "1,000 bonus"],
          ],
          caption:
            "Thawing ice, breaking chains and burning bubbles with a Fireball also score a little.",
        },
        {
          type: "p",
          text: "Shots that pop something in a row build a **combo**: the second scores ×1.25, the third ×1.5, and so on up to double points. A shot that pops nothing ends the combo.",
        },
        {
          type: "p",
          text: "Each level gives **one to three stars**. Winning earns the first; the star bar at the top shows the scores you need for the second and third. Big drops, the middle pocket, long combos and shots saved for the end are what get you three.",
        },
      ],
    },
    {
      heading: "Five beginner tips",
      blocks: [
        {
          type: "ol",
          items: [
            "**Read the goal first.** On a turtle level, only the bubbles holding the turtles up really matter.",
            "**Aim for what holds things up.** Popping three bubbles near the top can drop a whole bunch, for far more points than popping three at the bottom.",
            "**Use the walls.** A bank shot gets your bubble behind blockers and under overhangs.",
            "**Check the next bubble before you shoot.** If the current one has nowhere good to go, swap.",
            "**Stuck? Tap Teach me.** Hops the turtle, sitting beside the launcher, shows you the best shot and explains why.",
          ],
        },
        {
          type: "p",
          text: "For more on bank shots, special bubbles, boosters and earning three stars, read our [Bubble Shooter tips guide](/guides/bubble-shooter-tips/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play Bubble Shooter?",
      "Aim the launcher and fire bubbles at the field. When a bubble joins three or more of the same colour, they pop, and any bubbles left hanging fall into the score pockets. Reach the level's goal before your shots run out and before any bubble crosses the line at the bottom.",
    ],
    [
      "How many bubbles do you need to match?",
      "Three or more of the same colour, counting the bubble you just shot. Two of a colour stay on the field. A Rainbow bubble counts as any colour.",
    ],
    [
      "How many levels are there?",
      "They never end. Easy, Medium and Hard each have their own endless run of levels, built from shapes and the same for everyone, with a Boss level every 10th level.",
    ],
    [
      "How do I free the turtles?",
      "Make their bubbles fall. Turtle bubbles don't match any colour, so pop or cut away the bubbles that connect each turtle to the ceiling and it drops free.",
    ],
    [
      "How do I get boosters?",
      "By playing: finish a level with 3 stars for the first time, finish every 5th level, or win the Daily. Boosters can't be bought.",
    ],
    [
      "How do you get three stars in Bubble Shooter?",
      "Score past the third mark on the star bar. Drop big bunches over the middle pocket, keep combos going and win with shots to spare, since every shot left pays 150 points.",
    ],
    [
      "Is Bubble Shooter free on GameLake?",
      "Yes. It's free in your browser on phone, tablet or computer, with no download, no account and nothing to buy.",
    ],
  ],
  related: [
    "bubble-shooter-tips",
    "block-puzzle-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
