import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-air-hockey",
  game: "airhockey",
  title: "How to Play Air Hockey: Rules, Scoring and Fouls",
  seoTitle: "Air Hockey Rules: How to Play and Score | GameLake",
  description:
    "Air hockey rules made simple: the table, the mallets and puck, how goals count, who serves, the 7-second rule, fouls, and how a game to 7 points is won.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "In air hockey, two players stand at opposite ends of a table and use mallets to hit a puck into the other player's goal. **Every goal scores one point, and the first player to 7 points wins the game.** You may only hit the puck on your own half, the player who was just scored on serves next, and touching the puck with your hand is a foul.",
  sections: [
    {
      heading: "The table, the mallets and the puck",
      blocks: [
        {
          type: "p",
          text: "An air hockey table is a smooth, rail-edged surface full of tiny holes. A fan blows air up through them, so the puck floats on a thin cushion and glides with almost no friction. There's a slot-shaped goal in the middle of each end rail and a **centre line** splitting the table into two halves, one for each player.",
        },
        {
          type: "p",
          text: "Each player holds a **mallet** (also called a striker, paddle or goalie), and the round flat disc you hit is the **puck**. In GameLake's version the table is a glowing neon arena, your mallet is the glossy lime one, Hops plays the pink one and the puck is a pearl-white disc called the pearl, but it plays the same way.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [250, 690],
            hop: [250, 110],
            puck: [250, 560],
            zones: [[6, 404, 488, 390]],
            maxWidth: 300,
          },
          alt: "A portrait air hockey table. The bottom half is shaded lime: that's your half, with your lime mallet in front of your goal. Hops' pink mallet guards the goal at the top, and the pearl sits on your side of the centre line.",
          caption:
            "Your half is the shaded one: you can only play the puck there. Hops defends the goal at the top.",
        },
      ],
    },
    {
      heading: "How a game works",
      blocks: [
        {
          type: "ol",
          items: [
            "**Start.** The first serve is decided by a face-off or a coin toss. On GameLake, you always start with the pearl on your side.",
            "**Hit the puck into the other goal.** Strike it with your mallet, straight or off the side rails. A goal counts when the puck drops into the goal.",
            "**Defend your own goal.** Between shots, keep your mallet between the puck and your goal.",
            "**After a goal, the player who was scored on serves.** They get the puck on their side and play it back into the game.",
            "**First to 7 wins.** Seven points is the standard game in official rules, and it's the length of every match on GameLake too.",
          ],
        },
        {
          type: "tip",
          text: "Want to try it now? [Play Air Hockey free](/games/air-hockey/) against Hops the turtle. On Easy he's slow and often a beat late, which makes it a good place to learn.",
        },
      ],
    },
    {
      heading: "Official air hockey rules, in plain words",
      blocks: [
        {
          type: "p",
          text: "Tournament play in the United States follows rules from the US Air-Table Hockey Association (USAA). You don't need all of them for a friendly game, but these are the ones worth knowing:",
        },
        {
          type: "table",
          head: ["Rule", "What it means"],
          rows: [
            [
              "Game to 7",
              "The first player to score seven points wins the game. Matches are often played as several games.",
            ],
            [
              "Stay on your half",
              "Your mallet may reach over the centre line a little, but never cross it completely.",
            ],
            [
              "Seven-second rule",
              "Once the puck is on your side, you have seven seconds to send it across the centre line. Holding it longer is a foul (the first time in a match is a warning).",
            ],
            [
              "What counts as a goal",
              "The puck has to drop into the goal. A puck that bounces back out of the goal mouth doesn't count.",
            ],
            [
              "Serve after a goal",
              "The player who was scored on gets the puck for the next serve.",
            ],
            [
              "No palming",
              "Touching the puck with your hand, arm or body is a foul.",
            ],
            [
              "No topping",
              "Putting your mallet on top of the puck to trap it is a foul.",
            ],
            [
              "Penalty",
              "A normal foul gives the puck to your opponent. Serious ones (like stopping a goal with your hand) give them a free shot at your goal.",
            ],
          ],
          caption: "The main points of the USAA rules for air hockey.",
        },
        {
          type: "p",
          text: "GameLake keeps the parts that matter on a screen: a game to 7, your own half, goals that count when the pearl crosses into the goal mouth, and a serve to whoever was scored on. There's no hand to palm with and no shot clock, so you can take your time lining up a shot.",
        },
      ],
    },
    {
      heading: "Where to stand: the defending line",
      blocks: [
        {
          type: "p",
          text: "The first habit that wins games is where you wait. Picture a line from the **middle of your goal** to the **puck**, and stand on that line, a short way out from your goal. Any straight shot then has to go through your mallet, and you only need to slide a little to block a bank shot.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [226, 686],
            hop: [104, 186],
            puck: [132, 252],
            guardLine: true,
            spots: [[226, 686]],
            maxWidth: 300,
          },
          alt: "Hops is about to hit the pearl from the top left. A dashed line runs from the middle of your goal to the pearl, and your lime mallet sits on that line a little in front of your goal, inside a lime ring.",
          caption:
            "Stand on the line from the middle of your goal to the puck, a little way out.",
        },
        {
          type: "p",
          text: "Standing too far forward leaves room for a bank shot to get behind you; standing right on the goal line leaves you no time to react. About a mallet or two out from the goal is a good start.",
        },
      ],
    },
    {
      heading: "How to hit the puck",
      blocks: [
        {
          type: "p",
          text: "A mallet hit works like a collision: the puck takes on the mallet's speed. Touching the puck gently just nudges it; **swinging through it** sends it flying. That's true on a real table and in GameLake's physics, where the mallet's movement becomes the pearl's. Hit hard enough and it's a **power shot**: the pearl glows amber, leaves a trail and its speed flashes up in km/h.",
        },
        {
          type: "ul",
          items: [
            "**Line up behind the puck** on the side away from where you want it to go, then move through it towards your target.",
            "**Hit it with the middle of your mallet** for a straight shot. Glancing blows send it off at an angle.",
            "**Swipe sideways as you hit to curve it.** In GameLake's game the sweep puts spin on the pearl and it bends on its way; the spin fades, and a rail takes most of it off.",
            "**Don't chase it across the centre line.** You can't follow it there anyway; hit, then slide back to your defending line.",
            "**Never push the puck towards your own goal.** If it's behind your mallet, go around it first.",
          ],
        },
        {
          type: "tip",
          text: "Not sure where to stand or what to shoot? Switch on **Teach me** in the game: Hops marks the spot for your mallet and draws the pearl's path for a good shot, with one line saying why. Coached matches are practice and don't count for your record.",
        },
      ],
    },
    {
      heading: "Two players, online play and Party mode",
      blocks: [
        {
          type: "p",
          text: "On GameLake you can also play a friend on the same screen. Choose **2 players**: on a phone, one of you drags the bottom mallet and the other the top one; on a computer, player 1 uses the mouse or W A S D and player 2 the arrow keys. The same rules apply, and the first to 7 wins.",
        },
        {
          type: "p",
          text: "To play someone who isn't next to you, choose **Online**. Quick match pairs you with the next person who's looking, or you can invite a friend with a private table link or code. It's real time, one on one, with the same rules and the same first to 7.",
        },
        {
          type: "p",
          text: "For something sillier, try **Party** mode against Hops. Glowing tokens appear on the table, and sending the pearl through one gives you a power-up: **Two pearls** (a second pearl for 12 seconds), **Big goal** (your opponent's goal gets wider for 10 seconds) or **Shield** (a barrier across your goal for 10 seconds that blocks one shot). Normal matches have no power-ups.",
        },
        {
          type: "tip",
          text: "Playing on a phone? Switch to full screen to make the table bigger. And when a match is won, the winning goal plays again in slow motion; tap to skip it.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many points do you need to win air hockey?",
      "Seven. In official rules, the first player to score seven points wins the game, and GameLake matches go to 7 as well.",
    ],
    [
      "What is the 7-second rule in air hockey?",
      "Once the puck is on your side of the centre line, you have seven seconds to hit it back across. Keeping it longer is a foul and gives the puck to your opponent (the first time in a match is only a warning).",
    ],
    [
      "Who serves after a goal in air hockey?",
      "The player who was just scored on. They get the puck on their side for the next serve.",
    ],
    [
      "Can you cross the centre line in air hockey?",
      "Your mallet may reach slightly over it, but it may never cross the centre line completely. In GameLake's game, your mallet stays on your half.",
    ],
    [
      "Is it a foul to touch the puck with your hand?",
      "Yes. That's called palming, and touching the puck with any part of your body is a foul. Putting the mallet on top of the puck (topping) is a foul too.",
    ],
    [
      "Can you play air hockey online with a friend?",
      "Yes. In [GameLake's Air Hockey](/games/air-hockey/), choose Online, then Quick match to play the next person who's looking, or invite a friend with a private table link. Matches are real time and go to 7.",
    ],
  ],
  related: [
    "air-hockey-tips",
    "air-hockey-history",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
