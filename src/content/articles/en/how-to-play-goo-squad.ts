import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's own look: slime on the green mat.
const article: Article = {
  slug: "how-to-play-goo-squad",
  game: "goosquad",
  title: "How to Play Goo Squad: Rules and Tips for the Squad io Game",
  seoTitle: "How to Play Goo Squad: io Game Rules and Tips | GameLake",
  description:
    "How to play Goo Squad, the free io territory game for 16 in squads of two: claiming land with loops, splatting lines, stitches, ghosts and revives, controls and tips.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "Goo Squad is an io game for **16 players in squads of two**. Leave your squad's land to **draw a line**, then come back: the line and **everything it closes off** become your squad's goo. **Touch a rival's line to splat them**, but if anyone touches yours, or you cross your own, you're splatted. When your partner's line meets yours you both claim at once (a **stitch**), and a splatted blob leaves a **ghost for 5 seconds** that your partner can revive.",
  sections: [
    {
      heading: "Claim land with loops",
      blocks: [
        {
          type: "p",
          text: "Every squad starts with a small round patch of goo. While you are on it you are safe. Step off and your blob draws a **line of slime** behind it. Bring the line back to your land and the loop closes: the line, and every square it cuts off from the edge of the mat, turns into your squad's goo. While you are out, a **striped area** in your colour shows what you would get if you headed home right now.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "goo",
            rows: ["..............", ".000..........", ".0000.........", ".0000.........", ".000..........", ".............."],
            lines: [{ team: 0, pts: [[4, 1], [9, 1], [10, 2], [10, 4], [8, 5], [4, 5], [3, 4]] }],
            blobs: [{ team: 0, x: 3, y: 4, label: "You" }],
            stripes: ["..............", ".....xxxx.....", ".....xxxxx....", ".....xxxxx....", "....xxxxx.....", ".............."],
            stripeTeam: 0,
          },
          alt: "A pink blob's line leaves its land, loops round and comes back; the area inside is striped in pink.",
          caption: "Back on your land, the striped loop becomes your squad's goo.",
        },
        {
          type: "ul",
          items: [
            "Short loops are safe and quick; long ones claim more but leave a long line for others to hit.",
            "Your land never shrinks while you are away, but rivals can claim over it with their own loops.",
            "[Play Goo Squad](/games/goo-squad/) now: you drop straight into a room that is already going.",
          ],
        },
      ],
    },
    {
      heading: "Splat: lines are the weak spot",
      blocks: [
        {
          type: "p",
          text: "A blob can only be splatted through its **line**. Touch another squad's line and that blob is splatted, and its line disappears. The same goes for you: if a rival runs into your line, or you **cross your own line**, you are the one splatted. Blobs that are safe on their own land have no line to hit.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "goo",
            rows: ["1111..........", "1111..........", "1111..........", "..........000.", "..........000.", ".........0000."],
            lines: [{ team: 1, pts: [[3, 1], [7, 1], [9, 2], [9, 4], [8, 5]] }],
            blobs: [
              { team: 1, x: 8, y: 5, label: "Mika" },
              { team: 0, x: 10, y: 3, label: "You" },
            ],
          },
          alt: "A teal blob's long line runs close to a pink blob standing on its land.",
          caption: "Mika is far from home with a long line: one touch and the teal blob is splatted.",
        },
      ],
    },
    {
      heading: "Squads of two: stitches and revives",
      blocks: [
        {
          type: "p",
          text: "Your partner wears the same colour and shares your land. When your two lines **touch each other**, both loops close at once: a **stitch**, often the biggest claim of a game. Plan it together: one of you draws one side, the other draws the other side, and you meet in the middle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "goo",
            rows: ["..............", "..00..........", ".000..........", ".000..........", "..00..........", ".............."],
            lines: [
              { team: 0, pts: [[3, 1], [6, 0], [9, 1]] },
              { team: 0, pts: [[3, 4], [6, 5], [9, 4], [9, 2]] },
            ],
            blobs: [
              { team: 0, x: 9, y: 1, label: "You" },
              { team: 0, x: 9, y: 2, label: "Ava" },
            ],
          },
          alt: "Two pink blobs, each with a line, meet each other's line on the right.",
          caption: "Your line meets your partner's: both loops close at once.",
        },
        {
          type: "p",
          text: "A splatted blob leaves a **ghost** for 5 seconds. If its partner touches the ghost in time, the blob comes back right there with a 3-second shield. If an enemy touches it first, the ghost **pops**. A revive can only happen once every 45 seconds, so the ghost after a quick second splat says \"No revive yet\".",
        },
        {
          type: "diagram",
          diagram: {
            kind: "goo",
            rows: ["..............", ".000..........", ".0000.........", ".000..........", "..............", ".............."],
            blobs: [
              { team: 0, x: 8, y: 2, ghost: true, label: "Revive 4s" },
              { team: 0, x: 4, y: 2, label: "You" },
            ],
          },
          alt: "A faded pink ghost with a dashed ring, and the pink partner heading towards it.",
          caption: "Reach your partner's ghost within 5 seconds to revive them.",
        },
      ],
    },
    {
      heading: "Controls",
      blocks: [
        {
          type: "ul",
          items: [
            "**Computer:** point with the mouse (your blob heads towards the pointer), or use the arrow keys or WASD.",
            "**Phone or tablet:** drag anywhere on the mat; your blob heads the way you drag. You never have to cover the mat with your thumb.",
            "Your blob always moves: you only choose where it goes. There is no button to stop.",
          ],
        },
      ],
    },
    {
      heading: "Rooms, party rooms and the leaderboard",
      blocks: [
        {
          type: "p",
          text: "A room holds **16 blobs in 8 squads**. Press **Play** and you drop into a room that is already going, with a partner in your squad. Choose **Party room** to play with friends: invite them with the link or code and pick how many of the 16 seats are for people. Friends in seats next to each other share a squad, and Hops fills every empty seat. There is **no timer**: you play until you are splatted and your ghost is gone, then the splat card shows your biggest share of the mat, your splats and how long you lasted.",
        },
        {
          type: "p",
          text: "Sign in and your **biggest turf** (the most of the mat your squad held during a run) goes on the Goo Squad leaderboard.",
        },
      ],
    },
    {
      heading: "Tips to claim more of the mat",
      blocks: [
        {
          type: "ol",
          items: [
            "**Start small.** A few short loops that leave and come back close together grow your land fast and safely.",
            "**Watch your line, not just your path.** Head home the moment a rival turns towards it.",
            "**Hunt lines far from home.** A rival with a long line and no land nearby is the easiest splat on the mat.",
            "**Stitch with your partner.** Two lines meeting in the middle claim far more than two loops on their own.",
            "**Stay in reach.** Keep close enough to your partner to reach their ghost in 5 seconds.",
            "**Use your shield.** The 3 seconds after you come back are the safest moment to cut across a busy area.",
          ],
        },
        {
          type: "tip",
          text: "Turning back on yourself is the most common way to be splatted: leave room to curve home instead of doubling back over your own line.",
        },
      ],
    },
  ],
  faq: [
    ["Is Goo Squad free?", "Yes. It's free in the browser on phones, tablets and computers, with no download and no sign-up."],
    ["How many players are in a room?", "Sixteen: eight squads of two. In a party room your friends take seats and Hops fills the rest, so every room is full."],
    ["What happens when I get splatted?", "You leave a ghost for 5 seconds that your partner can revive. If nobody does, the splat card shows your best share, splats and time, and Play again drops you back in beside your partner."],
    ["Is Goo Squad like Paper.io?", "If you enjoy territory io games like Paper.io, Goo Squad plays in the same spirit: draw loops to claim land and cut rivals' lines. It's an original GameLake game with squads of two, stitches and revives."],
  ],
  related: ["how-to-play-huddle-up", "how-to-play-three-legged-dash"],
};

export default article;
