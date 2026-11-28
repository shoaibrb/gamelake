import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-street-football",
  game: "streetfootball",
  title: "How to Play Street Football: Controls, Cards and Super Shots",
  seoTitle: "How to Play Street Football: Controls and Tips | GameLake",
  description: "How to play Street Football, the 1v1 warehouse football game: the controls, headers and volleys, bicycle kicks, slide tackles and cards, and the Super shot.",
  published: "2026-11-28",
  updated: "2026-11-29",
  answer:
    "Street Football is a **one-against-one** football game on a warehouse court. Move with **A and D**, jump with **W**, head the ball with **E**, kick with **Space** and slide with **S**. A match lasts **90 seconds**; if it ends level, the **next goal wins**. Every good touch fills your **Super bar**; when it is full your next kick or header is a shot on fire that knocks the other player down.",
  sections: [
    {
      heading: "The controls",
      blocks: [
        {
          type: "table",
          head: ["Key", "What it does"],
          rows: [
            ["A / D (or ← →)", "Run left and right"],
            ["W (or ↑)", "Jump"],
            ["E", "Jump and head the ball"],
            ["Space", "Kick: a shot on the ground, a volley in the air"],
            ["S (or ↓)", "Slide tackle"],
          ],
        },
        {
          type: "p",
          text: "On a phone, turn it on its side and use the round buttons on the screen: move on the left, Kick, Jump, Head and Slide on the right. Press **Play** and you are matched with an opponent in a few seconds, or send a friend the link on the start screen. [Play Street Football](/games/street-football/) now.",
        },
      ],
    },
    {
      heading: "Shots, volleys and headers",
      blocks: [
        {
          type: "p",
          text: "Space aims every shot at the goal you attack, so the same touch always does the same thing. Hold **towards the goal** while you kick for a hard, low shot; hold **away from it** for a looping chip. In the air, Space is a **volley**, and E is a **header**: jump early for balls dropping towards you.",
        },
        {
          type: "ul",
          items: [
            "Goals only count when the ball goes in under the bar. The top of each goal is closed with a net, so a ball resting on it rolls back into play.",
            "The ball on fire after a Super shot knocks over anyone it hits, then bounces back off them.",
          ],
        },
      ],
    },
    {
      heading: "When the ball gets behind you",
      blocks: [
        {
          type: "p",
          text: "Press **Space** with the ball behind you. From knee height up you throw yourself back into a **bicycle kick** over your head. On the ground you do a **spin turn** that ends in a shot. Running back onto a rolling ball without pressing anything spins you round with it, so you never have to dribble towards your own goal.",
        },
      ],
    },
    {
      heading: "Slide tackles and cards",
      blocks: [
        {
          type: "p",
          text: "A slide that reaches the ball first fires it away and is fair. A slide that only takes the other player down is a **foul**. The second foul is a **yellow card**; the third is a **red card**, and the other side is given a goal. After a red card your fouls start again from zero.",
        },
        {
          type: "tip",
          text: "Slide only when you will win the ball. A careless slide is the quickest way to give away a goal.",
        },
      ],
    },
  ],
  faq: [
    ["How do you do a bicycle kick in Street Football?", "Get the ball behind you in the air, at knee height or higher, and press Space. Your player throws himself back and kicks it over his head at the goal."],
    ["How do you get a Super shot?", "Every good kick, header and tackle fills your Super bar. When it glows, your next kick or header is a Super shot."],
    ["Can I play Street Football with a friend?", "Yes. The start screen has a link ready for your friend: send it, and the match starts when they open it. Press Play to be matched with an opponent instead."],
    ["What happens after a red card?", "The other side gets a free goal, and the player who was sent off starts again with no cards."],
  ],
  related: ["how-to-play-penalty-shootout", "air-hockey-tips", "how-to-play-pool"],
};

export default article;
