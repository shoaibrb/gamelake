import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Ahrefs US 22 Nov 2026: color by number 75K KD 41.
const article: Article = {
  slug: "how-to-play-color-by-number",
  game: "colorbynumber",
  title: "How to Play Color by Number: Rules and Tips",
  seoTitle: "How to Play Color by Number: Rules | GameLake",
  description:
    "How color by number works: picking a colour, painting its numbered squares, dragging to fill patches, zooming on big pictures, the daily picture and painting with friends.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "In color by number every square of a picture carries a **number**, and every number stands for a **colour** in the list. Pick a colour, then paint **every square with its number**: tap one at a time or **drag across a patch** to fill it in one sweep. Only squares with the right number take the colour, so you can't spoil the picture. When every square is painted, the picture is finished.",
  sections: [
    {
      heading: "The goal: every square in its colour",
      blocks: [
        {
          type: "p",
          text: "A color-by-number picture starts as a grid of pale squares, each with a small number. The list of colours beside or under the picture tells you which colour each number is. Paint them all and the picture appears: a hot-air balloon, a lighthouse at dusk, a sleepy cat and 22 more, all drawn for GameLake.",
        },
        {
          type: "ul",
          items: [
            "Pictures come in **three sizes**: Easy is 20 × 20 squares, Normal 32 × 32 and Hard 48 × 48.",
            "The same picture looks the same at every size; the bigger it is, the more detail it shows (and the longer it takes).",
            "Your progress is **saved on every picture**, so you can stop half way and come back later.",
            "[Play Color by Number](/games/color-by-number/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "How to paint",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pick a colour.** Its squares take on a soft tint so you can find them at a glance.",
            "**Tap a square** with that number to paint it. Tap a different number and it tells you which number that square is.",
            "**Drag** across rows and patches: one sweep paints every matching square under your finger and skips the others.",
            "When a colour is finished, the **next colour is picked for you**.",
          ],
        },
      ],
    },
    {
      heading: "Zooming on big pictures",
      blocks: [
        {
          type: "p",
          text: "On a phone, pinch with two fingers to zoom and slide with two fingers to move around. On a computer, scroll the mouse wheel to zoom where the pointer is, drag with the right mouse button to move, or press + and - (0 shows the whole picture). The numbers appear as soon as the squares are big enough to read. The number keys 1 to 9 pick colours.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Start with the big colours.** Backgrounds like sky and grass go fast with long drags and make the picture appear early.",
            "**Finish one colour before moving on.** The count beside each colour shows how many squares are left.",
            "**Lost a square?** Tap Hops: he points at the nearest square of your colour and brings it into view. (A picture you finish with his help doesn't go on the leaderboard.)",
            "**Try Hard on a computer** or with a zoom on a phone: 2,304 squares make the most detailed pictures.",
          ],
        },
      ],
    },
    {
      heading: "The daily picture and painting together",
      blocks: [
        {
          type: "p",
          text: "Every day everyone gets the same picture at the Normal size, and finishing it keeps your daily streak going. With Paint together, up to four people paint one picture at the same time from their own phones or computers: send the link, pick colours and watch each other's cursors move across the picture. Hops paints along in any empty seat.",
        },
      ],
    },
  ],
  related: ["how-to-play-categories-game"],
  faq: [
    ["Can I paint a square the wrong colour?", "No. A square only takes the colour of its own number, so the picture always comes out right."],
    ["How long does a picture take?", "A 20 × 20 picture takes a few minutes; a 48 × 48 one can take half an hour or more. The clock only runs while you're painting."],
    ["Is color by number free?", "Yes. All 25 pictures in all three sizes are free, with no account and no download."],
    ["Can I play with friends?", "Yes. Choose Paint together on the start card, send the link, and up to four people paint the same picture at once."],
  ],
};

export default article;
