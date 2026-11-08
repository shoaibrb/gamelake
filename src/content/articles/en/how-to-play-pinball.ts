import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-pinball",
  game: "pinball",
  title: "How to Play Pinball: Rules, Controls and Scoring",
  seoTitle: "How to Play Pinball: Rules, Controls & Scoring | GameLake",
  description:
    "How to play pinball: launch with the plunger, keep the ball alive with the flippers, score on bumpers, orbits and targets, and earn multiball. Free online.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "To play pinball, **launch the ball with the plunger**, then keep it in play with the **two flippers** at the bottom. Everything the ball touches (bumpers, targets, lanes, orbits or holes) scores points. If the ball falls past the flippers it **drains**; you usually get **three balls**, and the game ends when the last one drains. The goal is the highest score.",
  sections: [
    {
      heading: "What is pinball?",
      blocks: [
        {
          type: "p",
          text: "Pinball is played on a sloping table with a steel ball. Gravity pulls the ball down towards you, and your only way to send it back up is a pair of flat paddles called **flippers**. Around the table are things to hit, each worth points, and most tables have a set of goals (light these lanes, knock down those targets, make that shot) that unlock bigger rewards.",
        },
        {
          type: "p",
          text: "There's no finish line. Every game is a race against the drain: the longer you keep the ball alive and the better you aim, the higher your score. That's why one game can last 30 seconds and the next ten minutes.",
        },
      ],
    },
    {
      heading: "The parts of a pinball table",
      blocks: [
        {
          type: "p",
          text: "Every table is different, but most share the same basic parts. Here they are on GameLake's Midnight Lake table:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            labels: [
              "lanes",
              "bumpers",
              "bay",
              "whirlpool",
              "light",
              "orbits",
              "scoops",
              "slings",
              "flippers",
              "drain",
            ],
          },
          alt: "GameLake's Midnight Lake pinball table seen from above. At the top, four lanes marked L, A, K and E, with three lantern bumpers below them. On the left, Reed Bay: a walled chamber with three small bumpers inside and a wide mouth that faces the right flipper. A lane runs up each side of the table and round the top: the left orbit, with a spinner in it, and on the right the Lighthouse lane, each with a scoop hole at its foot. Right of centre, the round Whirlpool hole, with four targets marked M, O, O and N on the wall beside it. In the middle, a row of three drop targets. Near the bottom, the multiplier lights, two slingshots above two lime-green flippers, an inlane and an outlane on each side, and the drain between the flippers.",
          caption:
            "The main parts of the table. The shooter lane with the plunger runs up the right-hand side.",
        },
        {
          type: "ul",
          items: [
            "**Plunger and shooter lane:** the spring on the right that launches each new ball.",
            "**Flippers:** your controls. Each one swings up when you press its button.",
            "**Bumpers:** round posts that kick the ball away when it touches them. Here, three glowing lanterns under the top lanes and three small ones inside Reed Bay.",
            "**Slingshots:** the triangles above the flippers. Their rubber sides kick the ball across the table.",
            "**Lanes and rollovers:** narrow channels the ball rolls through. Here, the four L-A-K-E lanes at the top.",
            "**Orbits:** lanes that run up the sides of the table and round the top. The left orbit has a spinner in it; the right one is the Lighthouse lane. At the foot of each sits a **scoop**: a ball that rolls onto its dashed plate drops in and is fired straight up the lane. A ball shot up one orbit comes back down the other, rolling past that lane's scoop.",
            "**Reed Bay:** a walled pocket on the left with three small bumpers inside. Its wide mouth faces the right flipper, and a shot into it is worth a lot.",
            "**Targets:** things to hit. Stand-up targets (M, O, O and N, on the right) stay put; drop targets (the three in the middle) fall down when hit.",
            "**Lock hole:** a hole that holds the ball. On this table it's the Whirlpool, right of centre. It catches the ball every time, holds it for a moment and shoots it back to the left flipper; with all three drop targets down it locks the ball instead.",
            "**Spinner:** the flap across the left orbit. It spins as the ball passes and scores for every turn.",
            "**Inlanes, outlanes and the drain:** the channels at the bottom. Inlanes feed the ball back to a flipper; the outlanes on the outer sides and the gap between the flippers lose it.",
          ],
        },
      ],
    },
    {
      heading: "Launching the ball",
      blocks: [
        {
          type: "p",
          text: "Each ball starts on the plunger in the shooter lane. Pull the plunger back and let go: the further you pull, the harder the ball flies up the lane and around the top of the table.",
        },
        {
          type: "table",
          head: ["Device", "How to launch on GameLake"],
          rows: [
            [
              "Phone or tablet",
              "Drag down anywhere on the table and let go (or tap the shooter lane for a medium shot).",
            ],
            [
              "Computer",
              "Hold Space (or ↓) and release. Holding longer pulls further.",
            ],
          ],
        },
        {
          type: "tip",
          text: "Many tables reward a perfect launch with a **skill shot**. On GameLake one of the four top lanes blinks while the ball waits. Launch with just the right pull to drop through that lane for **5,000 points**.",
        },
      ],
    },
    {
      heading: "Using the flippers",
      blocks: [
        {
          type: "p",
          text: "The left button works the left flipper and the right button the right one. A flipper only stays up while you hold its button, so a quick tap gives a quick swing and holding it keeps the flipper raised.",
        },
        {
          type: "table",
          head: ["Device", "Left flipper", "Right flipper"],
          rows: [
            [
              "Phone or tablet",
              "Touch the left half of the table",
              "Touch the right half",
            ],
            ["Computer", "← or Z", "→ or M"],
          ],
        },
        {
          type: "p",
          text: "Stuck for what to do? Press **Teach me** and Hops marks the next shot and the spot on the flipper to hit it from (coached games don't count for best scores). Two things to know from the start. First, a raised flipper **catches** the ball: let it roll down onto a flipper you're holding up and it comes to rest at the bottom of the flipper, so you can take your time. Second, **where** the ball is on the flipper decides where it goes, which the [pinball tips guide](/guides/pinball-tips/) explains with diagrams.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 155, y: 898 }],
            labels: ["inlanes", "outlanes", "slings"],
          },
          alt: "The bottom of the pinball table. The left flipper is raised and the ball rests where the flipper meets the inlane above it. Labels point to the left inlane, the right outlane beside the shooter lane, and the slingshots.",
          caption:
            "Holding the left flipper up catches the ball where the flipper meets the inlane.",
        },
      ],
    },
    {
      heading: "How scoring works",
      blocks: [
        {
          type: "p",
          text: "Points come from everything the ball hits, but the big scores come from finishing goals. Here's what everything is worth on GameLake's table, before the multiplier:",
        },
        {
          type: "table",
          head: ["What you hit", "Points"],
          rows: [
            ["Slingshot", "30"],
            ["Spinner", "50 for every turn"],
            ["Lantern bumper", "100, 50 or 25 (each lantern pays its own amount)"],
            ["Reed Bay bumper", "50"],
            ["Drop target", "400 (all three: +2,000 and the Whirlpool lock lights)"],
            [
              "M, O, O or N target",
              "500 when it lights (all four: +2,500 and both kickbacks light)",
            ],
            [
              "Top L-A-K-E lane",
              "500 when it lights (all four: +1,500 and the multiplier goes up)",
            ],
            ["Left orbit", "1,000 (3,000 during multiball)"],
            ["Shot into Reed Bay", "1,500 (3,000 during multiball)"],
            ["Lighthouse lane", "2,000 (4,000 during multiball)"],
            [
              "Whirlpool",
              "1,000; with the lock lit, 1,500 for a lock and 5,000 when it starts multiball; 7,500 for a jackpot",
            ],
            ["Skill shot", "5,000"],
            ["Combo (big shots within 4 seconds)", "500 × the combo count"],
          ],
          caption:
            "Every score is multiplied by the current multiplier (×1 to ×5).",
        },
        {
          type: "p",
          text: "The **multiplier** is the most important number on the table. Each time you light all four top lanes it goes up by one, to a maximum of **×5**, and it multiplies everything, jackpots included. It resets to ×1 when the ball drains, so build it early on every ball. Flipping also shifts which top lanes are lit, so you can move a dark lane under a falling ball.",
        },
        {
          type: "p",
          text: "When a ball drains you also get an **end-of-ball bonus**: a little for every lane, target and shot you made with that ball, times the multiplier.",
        },
      ],
    },
    {
      heading: "Missions",
      blocks: [
        {
          type: "p",
          text: "The bar above the table always shows your current **mission**. Finish it for a big bonus and the next one starts. They come in this order:",
        },
        {
          type: "table",
          head: ["Mission", "What to do", "Bonus"],
          rows: [
            ["1", "Light all four L-A-K-E lanes", "5,000"],
            ["2", "Bounce off the Reed Bay bumpers 25 times", "7,500"],
            ["3", "Lock 3 balls in the Whirlpool", "10,000"],
            ["4", "Make the Lighthouse lane 5 times", "15,000"],
            ["5", "Spell M-O-O-N with the targets on the right", "20,000"],
            [
              "6",
              "Midnight Lake: 3 big shots (the orbits, Reed Bay or the Whirlpool) in 40 seconds, each worth 10,000",
              "50,000",
            ],
          ],
          caption:
            "Mission bonuses are multiplied too. After the sixth, the missions start again and pay double, then triple, and so on.",
        },
        {
          type: "p",
          text: "Missions carry on from ball to ball, so a drain doesn't cost you the progress you've made. Only the top lanes are cleared when a ball is lost.",
        },
      ],
    },
    {
      heading: "Draining, ball save and the kickback",
      blocks: [
        {
          type: "p",
          text: "A ball is lost when it falls between the flippers (down the middle) or down an **outlane**, the outer channel on each side, beside the cabinet wall on the left and beside the shooter lane on the right. The inner channels, the **inlanes**, are safe: they roll the ball back onto a flipper. A ball coming back down an orbit rolls along a guide into the inlane, not the outlane.",
        },
        {
          type: "ul",
          items: [
            "**Ball save:** for the first few seconds after each launch, a lost ball is put straight back in play. The light between the flippers blinks while it's on (15 seconds on Easy, 8 on Medium, 4 on Hard).",
            "**Kickback:** each outlane has one. When the light at the foot of an outlane is lit, a ball that falls in is fired back up. Spell M-O-O-N to light both. On Easy they start lit and relight themselves.",
          ],
        },
      ],
    },
    {
      heading: "Multiball and jackpots",
      blocks: [
        {
          type: "p",
          text: "Multiball means more than one ball on the table at once, and it's where the biggest scores are. Knock down the **three drop targets** to light the lock in the **Whirlpool**, then shoot the ball into it to lock it. The targets come back up after each lock. Lock a third ball and two more balls launch, with 12 seconds of ball save to settle in.",
        },
        {
          type: "p",
          text: "Multiball starts with the **jackpot** lit: shoot the Whirlpool for 7,500 points (times your multiplier). After a jackpot, make an orbit or a shot into Reed Bay to light it again. Those shots also pay more while multiball lasts. It ends when you're down to one ball.",
        },
      ],
    },
    {
      heading: "Modes, the Daily table and the online race",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Balls", "Ball save", "What's different"],
          rows: [
            ["Easy", "5", "15 s", "Gentler slope, kickback always on"],
            ["Medium", "3", "8 s", "The standard table"],
            ["Hard", "3", "4 s", "Steeper, faster table"],
            [
              "Daily",
              "3",
              "8 s",
              "Medium, with the same table luck for everyone that day",
            ],
            [
              "Race (online)",
              "3",
              "8 s",
              "3 minutes against another player on the same table; highest score wins",
            ],
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play pinball for beginners?",
      "Launch the ball with the plunger, then press the flipper on the side the ball is coming down. Don't flip both flippers every time; flip only the one the ball is heading for. Hold a flipper up to catch the ball when you need a moment to think.",
    ],
    [
      "What's the goal of pinball?",
      "To score as many points as possible before your last ball drains. There's no level to finish: the score is the result, so you play to beat your own best or someone else's.",
    ],
    [
      "How many balls do you get in pinball?",
      "Most games give you three balls. On GameLake you get three on Medium and Hard, and five on Easy. Ball save and the kickback can give a lost ball back.",
    ],
    [
      "What is a drain in pinball?",
      "A drain is when the ball falls off the bottom of the table, either between the flippers or down an outlane at the side, and that ball is over.",
    ],
    [
      "What is multiball in pinball?",
      "Multiball is a mode with two or more balls in play at once, usually with jackpots worth far more than normal shots. On GameLake you start it by locking three balls in the Whirlpool, which takes a lock while the three drop targets are down.",
    ],
    [
      "Can I play pinball on my phone?",
      "Yes. GameLake's pinball is made for phones: touch the left or right half of the table to flip and drag down to launch. It's free in the browser, with no download.",
    ],
  ],
  related: [
    "pinball-tips",
    "how-to-beat-the-snake-game",
    "how-to-play-bubble-shooter",
  ],
};

export default article;
