import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-penalty-shootout",
  game: "penalty",
  title: "How to Play Penalty Shootout: Shoot, Curl and Save",
  seoTitle: "How to Play Penalty Shootout: Shooting and Saving Tips | GameLake",
  description: "How to play Penalty Shootout online: swipe to shoot, curl and chip the ball, read the run-up and dive in goal. The rules, sudden death and tips that win.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "In Penalty Shootout you take **five penalties each**, then **sudden death** if it is level. To shoot, **swipe through the ball** towards the spot you want: a faster swipe hits harder and a **bent swipe curls** the ball. In goal, **swipe to where you dive** at the moment of the strike. You shoot and you keep goal, so you win by scoring more and saving more.",
  sections: [
    {
      heading: "The rules of a penalty shootout",
      blocks: [
        {
          type: "p",
          text: "A shootout is played in turns. One side shoots while the other keeps goal, then they swap. Each side takes **five kicks**. If one side can no longer catch up, the shootout ends early. If it is still level after five each, it goes to **sudden death**: one kick each, and the first time one side scores while the other misses, the match is over.",
        },
        {
          type: "ul",
          items: [
            "A kick is a goal only if the whole ball crosses the line between the posts and under the bar.",
            "Shots that hit the post or the bar and stay out count as misses, like shots that go wide or high.",
            "[Play Penalty Shootout](/games/penalty-kick/) against Hops on Easy, Normal or Hard, or send a friend a link and play online.",
          ],
        },
      ],
    },
    {
      heading: "How to shoot: swipe through the ball",
      blocks: [
        {
          type: "p",
          text: "Put your finger (or the mouse) on the ball and **swipe towards the spot** in the goal where you want it to go. Let go while your finger is still moving: only the **last flick** counts, so shaking the finger back and forth does nothing, and a finger that stops before letting go doesn't shoot at all.",
        },
        {
          type: "diagram",
          diagram: { kind: "penalty", swipes: [{ from: [50, 58], to: [27, 30] }], rings: [[24, 26]], keeper: { x: 50 } },
          alt: "The goal seen from behind the ball at night. An amber arrow swipes from the ball up and to the left, towards an amber ring in the upper left of the goal.",
          caption: "Swipe from the ball towards your target.",
        },
        {
          type: "table",
          head: ["Your swipe", "What the ball does"],
          rows: [
            ["Short and slow", "A soft side-foot, easy to place but easy to save"],
            ["Long and fast", "A hard strike: more speed, less time for the keeper"],
            ["Straight line", "Flies straight at the spot you chose"],
            ["Bowed to one side", "Curls that way in the air"],
          ],
        },
        {
          type: "tip",
          text: "The power and curl meters show your shot while you swipe, and the speed in km/h appears after every goal.",
        },
      ],
    },
    {
      heading: "Curl it and chip it",
      blocks: [
        {
          type: "p",
          text: "Bend your swipe and the ball **curls** the same way, like a shot struck with the inside of the foot. A curled shot can start outside the keeper's reach and bend back inside the post. The more your swipe bows, the more it curls.",
        },
        {
          type: "diagram",
          diagram: { kind: "penalty", swipes: [{ from: [50, 58], to: [74, 28], bend: -7 }], flights: [{ from: [50, 60], to: [78, 18], bend: 8 }], corners: true, keeper: { x: 50 } },
          alt: "An amber swipe that bows to the left on its way up to the right, and a dashed ball path that curls into the highlighted top right corner.",
          caption: "A bowed swipe curls the ball into the top corner.",
        },
        {
          type: "p",
          text: "The **Chip** button (or holding Shift on a computer) turns your shot into a lob: the ball rises over a keeper who dives early and drops under the bar. Against a keeper who stays standing it is easy to catch, so save it for when you think he will guess.",
        },
      ],
    },
    {
      heading: "How to save a penalty",
      blocks: [
        {
          type: "p",
          text: "When you keep goal, the camera moves behind the net. **Swipe to the spot where you want to dive**. The timing matters as much as the side: dive at the moment of the strike. Go early and a smart kicker sees you move and puts it the other way.",
        },
        {
          type: "diagram",
          diagram: { kind: "penalty", keeper: { x: 50, dive: "left" }, kicker: { x: 70 }, flights: [{ from: [50, 60], to: [24, 40] }], labels: [{ x: 76, y: 66, text: "wide run-up", small: true }] },
          alt: "The keeper stretched out low to the left as the ball flies low into the left of the goal, with a dashed run-up line coming from the right.",
          caption: "A wide run-up from one side usually goes across the keeper.",
        },
        {
          type: "ul",
          items: [
            "**Watch the run-up.** Hops starts wide on the side away from where he will shoot most of the time. Most of the time, not always.",
            "**Fast feet mean high and hard.** A quick run-up usually ends in a powerful shot.",
            "**Tap Hops' face** for Teach me: he tells you what the run-up gives away (it makes that match practice).",
          ],
        },
      ],
    },
    {
      heading: "Where to aim",
      blocks: [
        {
          type: "p",
          text: "The goal splits into six areas: low and high, left, centre and right. The **top corners** are the hardest for any keeper to reach, but a high shot also risks the bar. **Low and hard into a corner** is the safest good penalty.",
        },
        {
          type: "diagram",
          diagram: { kind: "penalty", zones: true, corners: true, labels: [{ x: 21, y: 21, text: "Top corner", small: true }, { x: 79, y: 21, text: "Top corner", small: true }, { x: 50, y: 40, text: "Low centre", small: true }] },
          alt: "The goal divided into six dashed areas, with both top corners lit amber.",
          caption: "Six areas, and the two hardest to save.",
        },
        {
          type: "table",
          head: ["Difficulty", "How Hops keeps goal"],
          rows: [
            ["Easy", "He guesses a side, so any firm shot into a corner beats him"],
            ["Normal", "He reads your run-up and notices if you keep shooting the same way"],
            ["Hard", "He reads you closely, and the wind starts to move the ball"],
          ],
        },
      ],
    },
  ],
  faq: [
    ["How many penalties does each team take in a shootout?", "Five each. If it is still level, it goes to sudden death, one kick each until one side scores and the other misses."],
    ["How do you curl the ball in Penalty Shootout?", "Bend your swipe. A swipe that bows to the right curls the ball to the right, one that bows left curls it left."],
    ["Should the keeper dive early?", "No. Dive at the strike. If you dive during the run-up, a smart kicker can see it and shoot the other way."],
    ["Can I play penalties against a friend online?", "Yes. Choose Play online and send the link. You both choose at once, then the kick plays out on both screens."],
    ["Is Penalty Shootout a betting game?", "No. It is a free football game with no money, bets or prizes."],
  ],
  related: ["how-to-play-pool", "air-hockey-tips", "how-to-play-dominoes"],
};

export default article;
