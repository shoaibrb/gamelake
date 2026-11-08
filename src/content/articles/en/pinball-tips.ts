import type { Article } from "../types";

const article: Article = {
  slug: "pinball-tips",
  game: "pinball",
  title: "Pinball Tips: How to Get Better at Pinball",
  seoTitle: "Pinball Tips: How to Get Better at Pinball | GameLake",
  description:
    "Pinball tips that add up fast: flip one flipper at a time, catch the ball, aim with the flipper, build the multiplier early and make multiball count.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "To get better at pinball, **stop flipping both flippers at once**, **catch the ball** on a raised flipper so you can aim, and learn **where on the flipper** to hit the ball to send it where you want. Then play the rules: **build the multiplier early** on every ball, use ball save to take risks, and save your best shooting for **multiball**, where the jackpots are.",
  sections: [
    {
      heading: "1. Flip one flipper, not both",
      blocks: [
        {
          type: "p",
          text: "The most common beginner habit is hitting both buttons every time the ball comes down. Flipping both raises the flipper on the far side for no reason and leaves a gap where the ball can slip through. Watch which side the ball is coming down and flip only that flipper.",
        },
        {
          type: "p",
          text: "Also: don't flip at the ball as soon as it appears near the bottom. A ball that rolls down an inlane or bounces off a slingshot often comes to you slowly. Wait for it.",
        },
      ],
    },
    {
      heading: "2. Catch the ball, then aim",
      blocks: [
        {
          type: "p",
          text: "A raised flipper is a shelf. If you hold a flipper up as the ball comes down onto it, the ball rolls down the flipper and stops in the corner where the flipper meets the inlane. Players call this a **cradle**, and it's the single most useful skill in pinball: once the ball is still, you can breathe, look at what's lit and choose your shot.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 155, y: 898 }],
            shots: [
              {
                pts: [
                  [89, 700],
                  [89, 845],
                  [120, 863],
                  [146, 882],
                ],
              },
            ],
            labels: ["inlanes"],
          },
          alt: "The bottom of the pinball table. A dotted lime line follows the ball down the left inlane onto the raised left flipper, where the ball rests at the corner between the flipper and the inlane.",
          caption:
            "Hold the flipper up as the ball arrives: it rolls into the corner and stops.",
        },
        {
          type: "tip",
          text: "Press **Teach me** under the table and Hops does the aiming with you: he rings the next shot worth going for, puts a lime dot on the flipper where the ball should be, and shows **FLIP!** at the right moment. The table also runs a little slower. Coached games are practice, so they don't count for best scores.",
        },
        {
          type: "p",
          text: "To shoot from a cradle, let go of the button: the flipper drops, the ball starts rolling down it, and you flip again when it reaches the spot you want (see the next tip). It takes a few tries to get the timing, so practise on Easy.",
        },
      ],
    },
    {
      heading: "3. Where the ball sits on the flipper decides where it goes",
      blocks: [
        {
          type: "p",
          text: "A flipper doesn't send every ball to the same place. On GameLake's table, a ball hit from the left flipper goes:",
        },
        {
          type: "ul",
          items: [
            "**From the base to the middle:** almost straight up, into the three drop targets. Once they're down, the same shot carries on into the Whirlpool.",
            "**Just past the middle:** up and to the right, into the M-O-O-N targets.",
            "**Near the tip:** flatter and right across the table, up the Lighthouse lane on the right side and round the top.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 192, y: 916 },
              { x: 214, y: 930 },
              { x: 229, y: 940 },
            ],
            shots: [
              {
                pts: [
                  [200, 892],
                  [244, 712],
                  [279, 562],
                ],
              },
              {
                pts: [
                  [224, 906],
                  [309, 705],
                  [404, 464],
                ],
              },
              {
                pts: [
                  [244, 916],
                  [366, 741],
                  [478, 558],
                  [480, 330],
                ],
              },
            ],
            labels: ["whirlpool", "light"],
          },
          alt: "The full pinball table with three balls on the resting left flipper: near the pivot, in the middle and near the tip. From the pivot ball a lime arrow points almost straight up at the drop targets, with the Whirlpool beyond them; from the middle ball an arrow points up and right at the M-O-O-N targets; from the tip ball a flatter arrow crosses the table and turns up the Lighthouse lane on the right side.",
          caption:
            "Three shots from the left flipper, traced with the game's own physics.",
        },
        {
          type: "p",
          text: "The right flipper is the mirror image: from the base to the middle it sends the ball up and left into **Reed Bay**, whose mouth faces it (the middle of the flipper is the cleanest shot), and near the tip it goes across the table and up the **left orbit**. Since a cradled ball rolls from the base towards the tip once you drop the flipper, flipping **sooner** gives you the straight-up shot and flipping **later** gives the cross-table shot. Learn the two orbit timings and the missions come much faster.",
        },
      ],
    },
    {
      heading: "4. Build the multiplier first",
      blocks: [
        {
          type: "p",
          text: "Every point on the table is multiplied by the multiplier, from ×1 up to ×5, and it resets when the ball drains. That makes the four **L-A-K-E lanes** at the top the best early target on every ball: light all four to go up one step.",
        },
        {
          type: "tip",
          text: "Each flip moves the lit lanes one step sideways. When the ball is heading back to the top, tap a flipper to slide a dark lane under it.",
        },
        {
          type: "p",
          text: "A jackpot is worth 7,500 at ×1 but 37,500 at ×5, so a minute spent on the lanes before going for multiball pays back many times.",
        },
      ],
    },
    {
      heading: "5. Make the skill shot and use ball save",
      blocks: [
        {
          type: "p",
          text: "While the ball waits on the plunger, one top lane blinks. Hitting it on the launch scores **5,000** and lights a lane for the multiplier at the same time. Note how far you pulled when you get it and repeat that pull: the same pull sends the ball to the same lane.",
        },
        {
          type: "p",
          text: "Right after the launch, **ball save** is running (the light between the flippers blinks): 15 seconds on Easy, 8 on Medium, 4 on Hard. This is the moment for risky shots like the orbits, because a drain costs nothing yet.",
        },
      ],
    },
    {
      heading: "6. Know where balls drain",
      blocks: [
        {
          type: "p",
          text: "Balls are lost straight down the middle between the flippers, and down the **outlanes**, the outer channels on each side (the right one runs beside the shooter lane). The middle you can defend with the flippers. The outlanes you can't, except with the **kickbacks**: a lit light at the foot of an outlane fires the ball back up once. Orbit shots are safe on the way back: a ball coming down an orbit rolls along a guide into the inlane, not the outlane.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [42, 700],
                  [42, 800],
                  [42, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [482, 700],
                  [482, 800],
                  [482, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [262, 800],
                  [262, 890],
                  [262, 975],
                ],
                bad: true,
              },
            ],
            labels: ["outlanes", "kickbacks", "drain"],
          },
          alt: "The bottom of the pinball table with three orange arrows: one down the left outlane beside the cabinet wall, one down the right outlane beside the shooter lane, and one straight down between the flippers into the drain. Labels mark the right outlane, its kickback light and the drain.",
          caption:
            "Where balls are lost. A lit kickback saves one ball from its outlane.",
        },
        {
          type: "p",
          text: "Spelling **M-O-O-N** with the four targets on the right lights both kickbacks, so on Medium and Hard it's worth doing early on every ball. On Easy the kickbacks start lit and relight themselves.",
        },
      ],
    },
    {
      heading: "7. Make multiball count",
      blocks: [
        {
          type: "p",
          text: "Knock down the three drop targets to light the Whirlpool lock, then shoot a ball into the Whirlpool to lock it. Do that three times and multiball starts with the jackpot lit. Shoot the Whirlpool for the **jackpot**; after each one, make an **orbit** or a shot into **Reed Bay** to light it again, then go back to the Whirlpool.",
        },
        {
          type: "p",
          text: "With three balls bouncing around it's easy to panic. Try this: **cradle one ball** on a flipper and keep it there while you play the others with the other flipper. When things calm down, shoot the cradled ball where you need it. The 12-second ball save at the start of multiball means early drains are free.",
        },
      ],
    },
    {
      heading: "8. Follow the missions and string combos",
      blocks: [
        {
          type: "p",
          text: "The bar above the table shows your current mission, and each one pays a bonus from 5,000 up to 50,000. The missions point you at the shots that matter, in a sensible order: lanes first, then Reed Bay, the Whirlpool, the Lighthouse lane, M-O-O-N and finally **Midnight Lake**, where every orbit, Reed Bay and Whirlpool shot is worth 10,000 for 40 seconds. Progress isn't lost when a ball drains, so keep chipping away.",
        },
        {
          type: "p",
          text: "The orbits, Reed Bay, the Whirlpool, M-O-O-N and the drop target bank all count as **big shots**. Make two within 4 seconds of each other and you score a combo worth 500 × the combo count, and the count keeps climbing as long as the chain goes on. The Whirlpool is a good start: it holds the ball for a moment and then shoots it down to the left flipper, ready for the next shot.",
        },
      ],
    },
  ],
  faq: [
    [
      "How can I get better at pinball fast?",
      "Flip only the flipper the ball is coming to, learn to catch the ball on a raised flipper, and then practise one shot until you can hit it on purpose. Those three habits add more to your score than anything else.",
    ],
    [
      "Should you flip both flippers at the same time?",
      "Usually not. Flipping both raises the flipper you don't need and opens a gap for the ball to slip through. Flip only the side the ball is on.",
    ],
    [
      "How do you aim in pinball?",
      "By choosing where on the flipper the ball is when you flip. On GameLake's table, near the base sends it almost straight up and near the tip sends it across the table. Catch the ball first, then drop the flipper and flip again at the right moment.",
    ],
    [
      "What is a cradle in pinball?",
      "Holding a flipper up so the ball comes to rest in the corner between the flipper and the inlane. It stops the action so you can aim your next shot.",
    ],
    [
      "Can you nudge the table on GameLake?",
      "No, there's no nudging or tilt in this game, so you can't save or lose a ball by shaking. The kickback and ball save do that job instead.",
    ],
    [
      "What's a good pinball score on GameLake?",
      "It depends on the level. On Medium, 10,000 earns one star, 50,000 two stars and 150,000 three stars. The Daily table uses the Medium targets.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
