import type { Article } from "../types";

const article: Article = {
  slug: "air-hockey-tips",
  game: "airhockey",
  title: "Air Hockey Tips: How to Win More Games",
  seoTitle: "Air Hockey Tips and Strategy: How to Win | GameLake",
  description:
    "Air hockey tips that win games: defend from the right spot, control the puck before you shoot, aim for the open side, use bank shots, curve shots and power shots.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "To win at air hockey, **defend first**: keep your mallet on the line between the puck and the middle of your goal, a little way out. Then **control the puck before you shoot**, and aim for the side of the goal your opponent isn't covering, or **bank it off a side rail** when they block the middle. Shoot, then get straight back to your defending spot.",
  sections: [
    {
      heading: "1. Defend from the right spot",
      blocks: [
        {
          type: "p",
          text: "Most goals in casual air hockey come from a mallet that's out of position, not from an unstoppable shot. Good players spend most of the game in one place: **on the line from the middle of their goal to the puck**, about a mallet or two out from the goal. From there a straight shot hits your mallet, and you only have to slide a little to meet a bank shot.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [276, 688],
            hop: [400, 214],
            puck: [372, 270],
            guardLine: true,
            spots: [[276, 688]],
            window: [160, 800],
            maxWidth: 320,
          },
          alt: "Hops is about to shoot from the right. A dashed line runs from the middle of your goal to the pearl, and your lime mallet waits on that line, a little in front of your goal.",
          caption:
            "As the puck moves, slide so you stay on the line between it and the middle of your goal.",
        },
        {
          type: "ul",
          items: [
            "**Move with the puck.** When it drifts left, slide left; the line moves with it.",
            "**Don't stand on the goal line.** Too deep and you have no time to react; too far forward and a bank shot slips behind you.",
            "**Block, don't swing, when a fast shot comes.** A still mallet in the right place stops more shots than a wild swipe.",
          ],
        },
      ],
    },
    {
      heading: "2. Control the puck, then shoot",
      blocks: [
        {
          type: "p",
          text: "Hitting every puck the moment it reaches you feels busy but rarely scores. A puck coming back fast off your mallet goes wherever the bounce sends it. Instead, **let it slow down on your side**, then line up behind it and shoot with a purpose. In official rules you have seven seconds to send it back across, which is plenty of time.",
        },
        {
          type: "p",
          text: "To line up, move your mallet to the far side of the puck from where you want it to go, then swing through the puck towards the target. The puck takes on your mallet's speed and direction, so a straight, quick swing makes a straight, quick shot.",
        },
      ],
    },
    {
      heading: "3. Aim for the open side of the goal",
      blocks: [
        {
          type: "p",
          text: "Your opponent can't cover the whole goal. Look where their mallet is and shoot **past the side it isn't on**. A straight shot is the fastest way to the goal, so it's the best choice whenever the path is clear.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [168, 640],
            hop: [318, 112],
            puck: [184, 570],
            shot: { aim: [205, 0], speed: 1300 },
            window: [0, 700],
            maxWidth: 320,
          },
          alt: "Hops guards the right side of his goal. A dotted lime line runs straight from the pearl on your side into the left part of Hops' goal.",
          caption:
            "Traced with the game's physics: Hops is on the right, so a straight shot to the left side goes in.",
        },
      ],
    },
    {
      heading: "4. Use bank shots when the middle is blocked",
      blocks: [
        {
          type: "p",
          text: "When your opponent sits right in front of their goal, bounce the puck off a **side rail** instead. It comes at the goal from an angle and from the side, which is much harder to block than a shot straight down the middle.",
        },
        {
          type: "p",
          text: "Here's the trick to aiming one: imagine the goal **reflected on the other side of the rail**, like in a mirror. Aim at that mirror goal and the puck bounces off the rail into the real one. (On a real table a rail softens the bounce a little, so aim a touch past the mirror goal's middle.)",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            you: [232, 640],
            hop: [250, 116],
            puck: [250, 560],
            shot: { aim: [706, 0], speed: 1300 },
            mirror: "right",
            window: [-30, 700],
            maxWidth: 420,
          },
          alt: "Hops blocks the middle of his goal. A dashed cream line runs from the pearl to a copy of the goal drawn beyond the right rail. The dotted lime path of the pearl hits the right rail halfway up the table and bounces into Hops' real goal, past his pink mallet.",
          caption:
            "Aim at the goal's mirror image beyond the rail: the bounce takes the puck into the real goal (traced with the game's physics).",
        },
        {
          type: "tip",
          text: "Banks are slower than straight shots because the puck travels further, so a good goalie can read them. Mix the two: a few bank shots pull your opponent to the side, and then the straight shot is open.",
        },
      ],
    },
    {
      heading: "5. Curve the puck with spin",
      blocks: [
        {
          type: "p",
          text: "On a real table a spinning puck barely bends, but in [GameLake's Air Hockey](/games/air-hockey/) spin is a weapon. **Swipe sideways as you hit** and the sweep sets the pearl spinning, so it curves on its way. A shot that starts towards your opponent's mallet can swing around it and into the goal.",
        },
        {
          type: "ul",
          items: [
            "**Shoot from closer in.** The spin fades as the pearl travels, so the bend is strongest just after the hit.",
            "**Rails take the spin off.** A bank shot bounces straight; it doesn't keep its curve after the rail.",
            "**Swipe across, not just forwards.** The more sideways your mallet moves at the moment of the hit, the more spin you get.",
            "**Mix it in.** A goalie who has seen two straight shots leans the wrong way when the third one curves.",
          ],
        },
      ],
    },
    {
      heading: "6. Save power shots for an open corner",
      blocks: [
        {
          type: "p",
          text: "Hit the pearl really hard and it becomes a **power shot**: it glows amber, leaves a trail and its speed flashes up in km/h, while the meter on the right rail shows how hard you hit. Power shots are very hard to stop, but they have a catch: if one hits your opponent's mallet, it comes back at you just as fast.",
        },
        {
          type: "ul",
          items: [
            "**Shoot hard when the path is clear**, at the side of the goal your opponent isn't covering.",
            "**Shoot with control when they're in the way.** A softer bank or curve is better than a rocket into their mallet.",
            "**Get back after a big hit.** The faster the shot, the faster any rebound reaches your goal.",
          ],
        },
        {
          type: "tip",
          text: "To learn how hard a swing has to be, watch the speed meter on the right rail as you hit: once it nearly fills up, the pearl lights up as a power shot.",
        },
      ],
    },
    {
      heading: "7. Don't over-commit",
      blocks: [
        {
          type: "p",
          text: "After you shoot, the puck may come straight back. The most common way to concede is to follow your shot up the table and leave your goal empty. **Shoot, then slide straight back** to your defending spot before the puck returns.",
        },
        {
          type: "p",
          text: "Never push the puck from in front of it towards your own goal either. If it gets behind your mallet, go around it first. Many own goals happen when a player tries to scoop a puck that's between them and their goal.",
        },
      ],
    },
    {
      heading: "8. Practise against Hops",
      blocks: [
        {
          type: "p",
          text: "[GameLake's Air Hockey](/games/air-hockey/) is a good place to practise these habits. Hops plays differently on each level:",
        },
        {
          type: "table",
          head: ["Level", "How Hops plays", "What beats him"],
          rows: [
            [
              "Easy",
              "Slow, a beat late, and he can't read bank shots",
              "Steady shots to the open side; any bank",
            ],
            [
              "Medium",
              "Quicker, reads one bounce, aims better",
              "Controlled shots and well-aimed banks",
            ],
            [
              "Hard",
              "Fast, reads banks, uses them himself",
              "Good defence first, then mixing straight shots and banks",
            ],
          ],
          caption:
            "How Hops the turtle plays on each level of GameLake's Air Hockey.",
        },
        {
          type: "p",
          text: "Switch on **Teach me** and Hops shows you, as you play, where to stand and which shot to take, straight or off a rail, with a dotted line for the pearl and a sentence saying why. The game slows down a little while he teaches, and coached matches are practice, so they don't count for your record.",
        },
        {
          type: "p",
          text: "When you're ready for a different test, try **Party** mode, where power-up tokens on the table give you a second pearl, a wider goal to aim at or a shield for your own, or choose **Online** to play another person in real time.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best strategy in air hockey?",
      "Defend first and shoot with control. Keep your mallet on the line between the puck and the middle of your goal, let the puck slow down on your side, then shoot to the side of the goal your opponent isn't covering or bank it off a rail.",
    ],
    [
      "How do you do a bank shot in air hockey?",
      "Hit the puck at a side rail so it bounces into the goal. To aim, imagine the goal reflected on the far side of the rail and aim at that reflection; the bounce takes the puck into the real goal.",
    ],
    [
      "Where should I hold my mallet when defending?",
      "On the line from the middle of your goal to the puck, a little way out from your goal. Move along with the puck so you stay on that line.",
    ],
    [
      "How do you hit the puck harder?",
      "Swing through it. The puck takes on your mallet's speed, so a quick, straight movement through the middle of the puck makes a fast shot, while a gentle touch only nudges it.",
    ],
    [
      "Why do I keep scoring own goals?",
      "Usually because the puck got behind your mallet and you pushed it from the front. When the puck is between you and your goal, go around it before you hit it.",
    ],
    [
      "How do you curve the puck in air hockey?",
      "Move your mallet sideways as you hit. In GameLake's game that puts spin on the pearl and it curves on its way. The spin fades with distance and a rail takes most of it off, so curve shots work best from close in.",
    ],
    [
      "What is a power shot?",
      "A hit close to the top speed. The pearl glows amber, leaves a trail and shows its speed in km/h. It's very hard to stop, but it rebounds just as fast if it hits a mallet, so save it for an open corner.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-history",
    "brick-breaker-tips",
    "mini-golf-tips",
  ],
};

export default article;
