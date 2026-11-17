import type { Article } from "../types";

const RACK = [1, 11, 5, 2, 8, 10, 9, 7, 14, 4, 6, 15, 13, 3, 12];

const article: Article = {
  slug: "how-to-rack-pool-balls",
  game: "pool",
  title: "How to Rack Pool Balls for 8-Ball (Step by Step)",
  seoTitle: "How to Rack Pool Balls: 8-Ball Rack in 5 Steps | GameLake",
  description: "How to rack pool balls for 8-ball: the 8 in the middle, a solid and a stripe in the back corners, the front ball on the foot spot and a tight rack.",
  published: "2026-11-18",
  updated: "2026-11-18",
  answer:
    "To rack pool balls for 8-ball, set the triangle with its tip on the **foot spot**, put the **8-ball in the centre** of the third row, a **solid in one back corner and a stripe in the other**, and mix the rest. Push the balls forward until they all touch, then lift the triangle straight up.",
  sections: [
    {
      heading: "The rack at a glance",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "pool", view: "rack", rack: RACK, triangle: true, spots: true },
          alt: "The 15 pool balls in a triangle: the 1 at the front on the foot spot, the 8 in the middle of the third row, a solid 6 and a striped 12 in the two back corners.",
          caption: "A legal 8-ball rack: 8 in the middle, solid and stripe in the back corners.",
        },
        {
          type: "table",
          head: ["Position", "What goes there"],
          rows: [
            ["Front (apex)", "Any ball, on the foot spot. Many players use the 1."],
            ["Centre of row 3", "The 8-ball, always."],
            ["Back corners", "One solid and one stripe."],
            ["Everywhere else", "Mixed solids and stripes, with no pattern."],
          ],
        },
      ],
    },
    {
      heading: "How to rack, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "**Find the foot spot.** It is the marked spot on the far half of the table, two diamonds in from the short rail.",
            "**Set the triangle** flat on the cloth with its tip pointing at the head of the table and its front corner over the foot spot.",
            "**Place the 8 in the centre** of the third row, and the front ball on the foot spot.",
            "**Put a solid in one back corner and a stripe in the other.** Fill the other spots with the rest, mixing solids and stripes.",
            "**Tighten the rack.** Press the balls forward with your fingers so every ball touches its neighbours, then lift the triangle straight up without touching the balls.",
          ],
        },
        {
          type: "tip",
          text: "A loose rack kills the break: the cue ball's energy stops at the first gap. Check that the front ball touches the two behind it before you lift the triangle.",
        },
      ],
    },
    {
      heading: "Common racking mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "**The 8 on the edge.** It must sit in the middle of row 3, where it is hardest to pot on the break.",
            "**Both back corners the same group.** One solid and one stripe keeps the break fair.",
            "**All solids on one side.** Mix them so the break doesn't hand one group an easy layout.",
            "**Gaps between balls.** Re-rack rather than break a loose triangle.",
          ],
        },
      ],
    },
    {
      heading: "After the rack: the break",
      blocks: [
        {
          type: "p",
          text: "The breaker places the cue ball anywhere behind the head string and drives into the front ball. Hitting the front ball full and square sends the energy through the whole rack. Then the [8-ball rules](/guides/how-to-play-pool/) take over. On GameLake the balls are racked for you every game, so you can practise the break straight away: [play pool online](/games/pool-game/).",
        },
      ],
    },
  ],
  faq: [
    ["Where does the 8-ball go in a pool rack?", "In the centre of the third row, the middle of the triangle."],
    ["Which ball goes at the front of the rack?", "Any ball can go on the foot spot in 8-ball. Many players put the 1 there out of habit; in 9-ball the 1 must go at the front."],
    ["Does the order of the other balls matter?", "Only the 8 in the middle and a solid and a stripe in the back corners are required. Mix the rest."],
    ["Why must the balls touch?", "A tight rack passes the break's energy through every ball, so they spread properly. Gaps make a weak, clumped break."],
  ],
  related: ["how-to-play-pool", "air-hockey-tips", "how-to-play-dominoes"],
};

export default article;
