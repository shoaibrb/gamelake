import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's own look: Bauhaus Blocks.
const article: Article = {
  slug: "how-to-play-domino-rush",
  game: "dominorush",
  title: "How to Play Domino Rush: Rules and Tips for the io Domino Game",
  seoTitle: "How to Play Domino Rush: io Game Rules and Tips | GameLake",
  description:
    "How to play Domino Rush, the free io domino game for 16: standing a line of dominoes, toppling it for points, crossing rivals' lines, the red danger ring, packs and tips.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "Domino Rush is an io game for **16 players**, every one for themselves. As you run, **every step stands a domino behind you**: that's your line. **Topple** it and a wave runs down it from the end next to you; **every domino that falls is a point**. A falling domino also knocks over **any standing domino beside it, anyone's**, so cross a rival's line before you topple and their dominoes count for you. The danger: if **a wave someone else started** climbs your line all the way to you, **you're knocked over**. Topple first and you're safe.",
  sections: [
    {
      heading: "Standing your line",
      blocks: [
        {
          type: "p",
          text: "Steer with the **mouse**, the **arrow keys** or **WASD**; on a phone, drag anywhere on the floor. While you hold dominoes, you stand **one behind you every step**, so your path becomes your line. Run over **packs** (the little stacks of dominoes) to refill your hand: each one gives **five**. With an empty hand you leave nothing behind, and you have nothing to topple.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "domino",
            lines: [{ pts: [[60, 190], [150, 190], [220, 120], [290, 120]], look: 0 }],
            runners: [{ x: 312, y: 120, ang: 0, look: 0, label: "You", you: true }],
            packs: [[350, 60], [120, 70]],
          },
          alt: "Your red runner on the paper floor with a line of red dominoes standing along the path behind it. Two packs of dominoes lie nearby.",
          caption: "Every step stands a domino in your colour. Packs refill your hand.",
        },
      ],
    },
    {
      heading: "Toppling and crossing lines",
      blocks: [
        {
          type: "ul",
          items: [
            "**Topple:** press **Space**, click, or tap the big **Topple** button. A wave runs down your line from the end next to you, and **every domino that falls scores a point**. The button shows how many dominoes your line holds right now.",
            "**Chains:** a falling domino knocks over **any standing domino right beside it, whoever it belongs to**. Lines that cross fall together.",
            "**Cross first:** run through a rival's long line, then topple. Your wave jumps across where the lines touch and **their dominoes score for you**.",
            "Your next domino starts a fresh line, so you can topple often.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "domino",
            lines: [
              { pts: [[40, 60], [360, 60]], look: 1, fell: 9, by: 0, tip: true },
              { pts: [[200, 220], [200, 40]], look: 0, fell: 12, tip: false },
            ],
            runners: [
              { x: 200, y: 22, ang: -Math.PI / 2, look: 0, label: "You", you: true },
              { x: 380, y: 60, ang: 0, look: 1, label: "Juno", danger: true },
            ],
            arrows: [[[230, 80], [330, 80]]],
          },
          alt: "Your red line runs straight up across Juno's long blue line. Your wave has knocked over your dominoes and jumped into Juno's line: her dominoes lie flat edged in red, tipping towards her, and a red danger ring circles her runner.",
          caption: "You crossed Juno's line and toppled: your wave jumped into hers. Every blue domino that falls is your point, and she flashes red.",
        },
      ],
    },
    {
      heading: "The red ring and getting knocked over",
      blocks: [
        {
          type: "p",
          text: "When a wave **you didn't start** gets into your line, your runner **flashes red** and a red ring pulses round it. That wave is climbing towards you. If it reaches **the newest domino of your line while you're beside it, you're knocked over** and the run ends.",
        },
        {
          type: "p",
          text: "The answer is almost always the same: **topple at once**. Your own wave runs from your end, so the rival's wave meets fallen dominoes and stops. The dominoes it already knocked over are theirs; everything your wave takes is yours. When you start, you're **shielded** for a few seconds, and Hops leaves brand-new players alone for the first minute.",
        },
        {
          type: "p",
          text: "Knocked over, you see your end card: **points**, your **biggest topple**, your **top place** and your **time**. Play again puts you back on the floor with a fresh hand.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ol",
          items: [
            "**A long line is a long fuse.** It's worth more, but anyone who crosses it can light it. Topple often when other runners are near.",
            "**Hunt lines, not runners.** The big points are in other people's lines: find a long one, cross it, topple.",
            "**Keep your hand full.** Grab packs on the way; without dominoes you leave no line.",
            "**Think before you cross.** Lines that touch fall together, and the first wave in wins them.",
            "**Red means now.** Don't wait to see where a wave goes: topple the moment you flash.",
          ],
        },
        {
          type: "tip",
          text: "The number on the Topple button is what your line holds right now. If it's big and someone is running towards it, cash it in.",
        },
      ],
    },
  ],
  faq: [
    ["Is Domino Rush free?", "Yes. It's free in the browser on phones, tablets and computers, with no download and no sign-up."],
    ["Do I lose my points when I'm knocked over?", "No. Every domino that fell for you stays in your score; the run ends and your end card shows the total."],
    ["Are there teams?", "No. Everyone plays for themselves, and Hops plays every place nobody else is in, so the floor is always busy."],
    ["Can I play with friends?", "Yes. Pick Party room, share the link or code, and choose how many of the 16 seats are for people. Everyone runs on the same floor."],
  ],
  related: ["how-to-play-shadow-tag", "how-to-play-goo-squad", "how-to-play-kite-fight"],
};

export default article;
