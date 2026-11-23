import type { Article } from "../types";

const article: Article = {
  slug: "bubble-shooter-tips",
  game: "bubbleshooter",
  title: "Bubble Shooter Tips: How to Clear Every Level",
  seoTitle: "Bubble Shooter Tips: How to Clear Every Level | GameLake",
  description:
    "Beat Bubble Shooter levels with fewer shots: drop hanging clusters, bank off the walls, free the lanterns, use special bubbles and boosters, get 3 stars.",
  published: "2026-10-31",
  updated: "2026-11-08",
  answer:
    "To beat a Bubble Shooter level, **aim for the bubbles that hold up big clusters**: pop them and everything hanging underneath falls at once, for far more points. **Bounce shots off the walls** to reach gaps you can't hit straight on, **swap** when the current colour doesn't fit, and **play for the level's goal**, because every level gives you a limited number of shots.",
  sections: [
    {
      heading: "How a level works",
      blocks: [
        {
          type: "p",
          text: "You aim the launcher at the bottom and fire one bubble at a time. It sticks where it touches another bubble or the ceiling. If it joins a group of **three or more of the same colour**, the whole group pops, and any bubbles no longer connected to the ceiling fall into the score pockets below. Each level has a goal (clear the board, free the trapped lanterns, drop a number of bubbles or reach a score) and a set number of shots shown top right. Run out of shots, or let a bubble cross the line at the bottom, and you try the level again.",
        },
        {
          type: "p",
          text: "On GameLake every colour also has its own symbol (heart, star, leaf, drop, moon and flower), so you can match by shape as well as colour.",
        },
      ],
    },
    {
      heading: "1. Drop clusters instead of just popping",
      blocks: [
        {
          type: "p",
          text: "Popping three bubbles removes three. Popping the three that a whole bunch is **hanging from** can remove fifteen. Before every shot, look for small groups of one colour near the top that everything below depends on. Those are your best targets, even if a bigger same-colour group is easier to hit lower down.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "aab..dd..",
              "ab...bff",
              "cc...eecc",
              "d....ab.",
              "......a..",
            ],
            shooter: "d",
            next: "e",
            target: "0,4",
            pop: ["0,4", "0,5", "0,6"],
            fall: [
              "1,5",
              "1,6",
              "1,7",
              "2,5",
              "2,6",
              "2,7",
              "2,8",
              "3,5",
              "3,6",
              "4,6",
            ],
          },
          alt: "A Bubble Shooter field. A blue bubble is fired straight up into the ceiling next to two blue bubbles. A bunch of ten bubbles of other colours hangs from those two blues on the right.",
          caption:
            "Shoot blue straight up next to the two blues on the ceiling. Three pop (lime) and all ten bubbles hanging from them (orange) fall.",
        },
        {
          type: "p",
          text: "It's worth more, too. On GameLake each popped bubble scores 50, while each falling bubble scores 80 **plus** the pocket it lands in (100 to 500). The shot above scores at least 150 for the pops and 1,800 for the ten falling bubbles; popping three loose bubbles somewhere else would be worth 150.",
        },
      ],
    },
    {
      heading: "2. Bank shots off the walls",
      blocks: [
        {
          type: "p",
          text: "The side walls are your best friend. A bubble that bounces off a wall comes in at an angle, so it can reach gaps tucked behind other bubbles or under an overhang. The aim line shows the bounce: on Easy it runs all the way to where the bubble sticks, while on Medium and Hard it's shorter and you judge the rest yourself.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "bubble",
            rows: [
              "bbcceeddf",
              "bcceedfd",
              "baaedeff.",
              "..dfeb..",
              "..edfe...",
              "..ce.d..",
            ],
            shooter: "a",
            next: "c",
            target: "3,1",
            bounce: "left",
            pop: ["2,1", "2,2", "3,1"],
          },
          alt: "A pink bubble bounces off the left wall and flies up into a small gap under two pink bubbles on the left side. A straight shot to that gap would hit the bubbles hanging in the middle.",
          caption:
            "The gap under the two pinks is hidden behind the middle bubbles. Off the left wall, the pink slides in and three pop.",
        },
        {
          type: "tip",
          text: "The closer your target is to the wall, the higher up the wall the bounce has to be. For a target further in, bounce lower down. On a phone, slide your thumb along the strip at the bottom to fine-tune the angle without covering the aim line.",
        },
      ],
    },
    {
      heading: "3. Use swap, and plan two bubbles ahead",
      blocks: [
        {
          type: "p",
          text: "You can always see the next bubble beside the launcher. Tap the launcher (or press S) to fire that one first. Before you shoot, look at both: if the current colour has nowhere good to go but the next one does, swap. If both fit, play the one that sets up the other, for example placing a blue now so the next blue pops a group.",
        },
      ],
    },
    {
      heading: "4. Play for the goal",
      blocks: [
        {
          type: "ul",
          items: [
            "**Free the lanterns:** a lantern bubble never matches a colour, so it only goes free when it falls. Find the bubbles that connect it to the ceiling and cut those. Lanterns usually sit high up, so a bank shot to the top row is often the fastest way.",
            "**Drop bubbles:** only falling bubbles count, not popped ones. Pass up easy pops and go for the links that hold up big bunches.",
            "**Reach a score:** drop bunches over the middle pocket and keep your combo going. Every shot left over when you reach the score pays 150 more.",
            "**Clear the board:** finish off colours. Once the last bubble of a colour is gone, it stops coming in the launcher.",
          ],
        },
      ],
    },
    {
      heading: "5. Make the special bubbles work for you",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bomb:** it goes off when your shot touches it or when a bubble next to it pops, clearing two rings around it. Set it off where it also cuts a bunch loose and you get the drop as well.",
            "**Rainbow:** it joins any colour, so it's a free match for whatever you have in the launcher. Save it for a colour that has nowhere else to go.",
            "**Star:** hit it with the colour there's most of on the board, and every bubble of that colour pops at once.",
            "**Ice:** a frozen bubble won't match until something next to it pops. Thaw it first, or treat it as a wall for now.",
            "**Chained:** it hangs on even when you cut it loose. Pop something next to it to break the chain before you count on a big drop below it.",
          ],
        },
      ],
    },
    {
      heading: "6. Save boosters for the hard levels",
      blocks: [
        {
          type: "p",
          text: "Boosters are earned, never bought: for a first 3-star finish, for every 5th level and for the Daily. So spend them where they count. A **Fireball** fired up through the thickest part of a Boss level burns a whole lane and bounces off the walls. A **Bomb shot** landed in a crowd clears a ring of mixed colours. A **Rainbow shot** placed between several colour groups pops all of them. **Long aim** shows the full aim line and landing spot for 4 shots, which is ideal for a run of tricky bank shots on Medium or Hard.",
        },
        {
          type: "tip",
          text: "On a computer, keys 1 to 4 load the boosters, so you don't have to take your eyes off the board.",
        },
      ],
    },
    {
      heading: "7. Stay ahead of the ceiling",
      blocks: [
        {
          type: "p",
          text: "On later levels the whole field moves down one row every few shots, and **every shot counts**, including the ones that pop something:",
        },
        {
          type: "table",
          head: ["Mode", "Colours", "Ceiling drops", "Aim line"],
          rows: [
            ["Easy", "3, rising to 5", "From level 20, every 14 shots at first", "Full length"],
            ["Medium", "4, rising to 6", "From level 8, every 11 shots at first", "Shorter"],
            ["Hard", "5, rising to 6", "From level 1, every 9 shots at first", "Short"],
          ],
          caption:
            "The ceiling gets a little faster as the levels go on, and faster still on Boss levels.",
        },
        {
          type: "p",
          text: "Watch your **lowest** bubbles, not the average. One long string hanging down the middle reaches the line long before the rest of the field does. When a drop is coming, spend a shot knocking out whatever hangs lowest, even if it isn't your best scoring shot.",
        },
      ],
    },
    {
      heading: "8. More stars: combos, pockets and spare shots",
      blocks: [
        {
          type: "p",
          text: "Winning gives one star; the star bar at the top shows the scores for the second and third. Three things push you up it. **Combos:** every shot in a row that pops something multiplies its points (×1.25, ×1.5 and up to double), so avoid wasted shots. **Pockets:** bunches dropped over the middle land in the 500 pocket. **Spare shots:** each shot left when you win pays 150, and clearing the whole board adds 1,000.",
        },
      ],
    },
    {
      heading: "Common mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Popping the easiest group** instead of the one holding up a cluster.",
            "**Ignoring the goal,** for example popping bubbles at the bottom on a lantern level.",
            "**Firing straight up the middle every time,** which piles bubbles in the centre and brings them down to the line fastest.",
            "**Forgetting to check the next bubble** before shooting the current one.",
            "**Counting on an Ice or Chained bubble** before you've popped something next to it.",
          ],
        },
        {
          type: "p",
          text: "Start on Easy, where the aim line shows exactly where the bubble will stick, to practise bank shots. Then move up to Medium and Hard, where the line gets shorter and you have to judge the bounce yourself. If you're stuck, tap **Teach me** and Hops shows you the best shot. If you like this kind of puzzle, try our [Block Puzzle tips](/guides/block-puzzle-tips/) next.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you win at Bubble Shooter?",
      "Reach the level's goal before your shots run out and before any bubble crosses the line at the bottom. Aim for the bubbles holding up big groups so whole clusters fall at once.",
    ],
    [
      "What is the best Bubble Shooter strategy?",
      "Knock down clusters by popping the bubbles they hang from, use wall bounces to reach hidden gaps, swap when the current colour doesn't fit, and always play for the level's goal.",
    ],
    [
      "How do you bounce shots in Bubble Shooter?",
      "Aim at a side wall instead of the bubbles. The bubble bounces off at the same angle, which lets it reach gaps behind other bubbles. GameLake's dotted aim line shows the bounce.",
    ],
    [
      "Do falling bubbles score more?",
      "Yes. On GameLake a popped bubble scores 50, while a falling bubble scores 80 plus the pocket it lands in, from 100 at the edges to 500 in the middle.",
    ],
    [
      "How do I free the lanterns?",
      "Cut what holds them up. A lantern bubble never matches a colour, so pop the bubbles that connect it to the ceiling and it falls free.",
    ],
    [
      "When should I use a booster?",
      "On levels you can't beat without one, such as Boss levels. Boosters are only earned by playing, so save them for where a Fireball or Bomb shot clears a lot at once.",
    ],
    [
      "Can I play Bubble Shooter without colours?",
      "Yes. Every colour has its own symbol, so colour-blind players can match bubbles by shape.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-do-a-jigsaw-puzzle-faster",
    "how-to-win-minesweeper",
  ],
};

export default article;
