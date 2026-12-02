import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's own look: the Chalk Schoolyard.
const article: Article = {
  slug: "how-to-play-shadow-tag",
  game: "shadowtag",
  title: "How to Play Shadow Tag: Rules and Tips for the io Game of Shadows",
  seoTitle: "How to Play Shadow Tag: io Game Rules and Tips | GameLake",
  description:
    "How to play Shadow Tag, the free io game of tag for 16: the sun and which way shadows fall, draining glow, tagging smaller players out, tree shade, night, dashing, and tips.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "Shadow Tag is an io game of tag for **16 players**, every one for themselves. The **sun crosses the sky** and every player casts a **shadow away from it**: long in the morning and at sunset, short at noon, longer the **bigger** you are. Your shadow lying on a rival **drains their glow into yours**. Keep **a smaller player** in your shadow for a moment and they're **tagged out**: half their glow is yours. Pick up **sun motes** to grow, hide in **tree shade** (it's safe), and remember that at **night** nobody can be tagged.",
  sections: [
    {
      heading: "The sun and your shadow",
      blocks: [
        {
          type: "p",
          text: "A day in the schoolyard lasts about **two minutes**. The little sun at the top of the screen rises on the left, is highest at noon and sets on the right. Every shadow points **away from the sun**: west in the morning, north at noon, east at sunset. Shadows are **longest at the two ends of the day** and short at noon, and a bigger player casts a longer shadow.",
        },
        {
          type: "p",
          text: "Steer with the **mouse**, the **arrow keys** or **WASD**; on a phone, drag anywhere on the yard. Your own shadow has a **dashed chalk edge** so you always know which one is yours. Run over the **sun motes** lying about the yard to pick them up: every one adds to your **glow**, and more glow makes you bigger.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shadow",
            sun: 0.08,
            kids: [
              { x: 250, y: 120, r: 18, look: 0, label: "You", you: true, face: Math.PI },
              { x: 120, y: 150, r: 12, look: 1, label: "Kit", face: 0 },
            ],
            motes: [[180, 70], [210, 190], [330, 160]],
            chalk: [320, 70],
          },
          alt: "Early morning in the schoolyard: the sun is low on the left of its arc, and your red player's long shadow with a dashed edge stretches west towards a smaller blue player. Sun motes lie on the asphalt.",
          caption: "Morning: the sun is in the east, so shadows lie long towards the west. Yours has the dashed edge.",
        },
      ],
    },
    {
      heading: "Draining and tagging",
      blocks: [
        {
          type: "ul",
          items: [
            "**Drain:** while your shadow lies on another player, their glow flows into yours a little every second. Anyone's shadow can drain anyone, big or small.",
            "**Tag:** while a smaller player's **middle** is in your shadow, a ring fills round them. After **one second** in all they're **tagged out**: you take **half their glow**, and the rest drops as motes where they stood. If they slip out, the ring only drains slowly, so keep chasing: every pass adds to it.",
            "**Only bigger beats smaller:** a shadow is only a little wider than the player who casts it, so only a bigger player's shadow can tag a smaller one. If the ring is filling round you, get out and stay out: it drains slowly.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "shadow",
            sun: 0.9,
            kids: [
              { x: 110, y: 120, r: 22, look: 0, label: "You", you: true, face: 0 },
              { x: 210, y: 122, r: 11, look: 4, label: "Ama", held: 0.65, face: 0.3 },
            ],
            arrows: [[[200, 112], [128, 112]]],
            trees: [[330, 70, 34]],
          },
          alt: "Sunset: your big red player's long shadow stretches east and covers all of a small teal player, whose tag ring is two thirds full; an arrow shows glow flowing from her to you. A tree stands to the right.",
          caption: "Sunset, and a smaller player is wholly in your shadow: her glow flows to you and her tag ring fills.",
        },
      ],
    },
    {
      heading: "Tree shade, night and dashing",
      blocks: [
        {
          type: "p",
          text: "The **shade under a tree is safe**: while you stand in it, nothing can drain or tag you. Tree shade moves with the sun too, a little the way shadows fall. There are **no sun motes in the shade**, though, so you can't grow there.",
        },
        {
          type: "p",
          text: "At the end of every day the sun sets for a few seconds of **night**. There are no shadows at night, so **everyone is safe** until the next morning. **Dash** with **Space**, a **click** or the round **Dash** button on a phone: a quick burst of speed that needs a moment to come back, to slip out of a shadow or to lay yours on someone before they get away.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shadow",
            sun: 0.5,
            kids: [
              { x: 150, y: 140, r: 20, look: 5, label: "Nico", face: -0.4 },
              { x: 268, y: 116, r: 12, look: 0, label: "You", you: true, face: 0.2 },
            ],
            trees: [[280, 100, 40]],
            motes: [[90, 80], [60, 170]],
          },
          alt: "Noon: shadows are short and point north. A bigger orange player comes close, and your small red player stands in the shade under a tree, where you can't be drained or tagged.",
          caption: "Noon: shadows are short. A bigger player is near, so you wait in the tree shade, where you're safe.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ol",
          items: [
            "**Hunt at sunrise and sunset.** Long shadows reach far; that's when the big players catch the small ones, and when you should hide if you're small.",
            "**Gather at noon.** Shadows are short, so it's the safest time to pick up motes in the open.",
            "**Don't stand still** next to other players: even a smaller one's shadow drains you.",
            "**Watch the tree shade move.** Check where it falls before you run for it.",
            "**Keep catching.** A very big glow slowly spills behind you as motes, so the top spot needs work.",
          ],
        },
        {
          type: "tip",
          text: "Not sure which way your shadow falls? Look for the dashed edge, or glance at the little sun: your shadow always points the other way.",
        },
      ],
    },
  ],
  faq: [
    ["Is Shadow Tag free?", "Yes. It's free in the browser on phones, tablets and computers, with no download and no sign-up."],
    ["What happens when I'm tagged out?", "You see your end card: your brightest glow, how many you tagged, your best place and your time in the sun. Play again starts you somewhere quiet with a little glow."],
    ["Are there teams?", "No. Everyone plays for themselves, and Hops plays every place nobody else is in, so the yard is always full."],
    ["Can I play with friends?", "Yes. Pick Party room, share the link or code, and choose how many of the 16 seats are for people. Everyone runs in the same yard."],
  ],
  related: ["how-to-play-firefly-choir", "how-to-play-goo-squad", "how-to-play-kite-fight"],
};

export default article;
