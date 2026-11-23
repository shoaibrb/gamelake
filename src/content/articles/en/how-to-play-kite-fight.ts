import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's own look: kites over golden clouds.
const article: Article = {
  slug: "how-to-play-kite-fight",
  game: "kitefight",
  title: "How to Play Kite Fight: Rules and Tips for the Kite-Fighting io Game",
  seoTitle: "How to Play Kite Fight: io Kite Game Rules and Tips | GameLake",
  description:
    "How to play Kite Fight, the free io kite-fighting game for 16 in squads of two: strings and spools, cutting at the gold neck, chopping old ends, Pull, partners and tips.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "Kite Fight is an io game for **16 players in squads of two**. Your kite never stops flying and its **string is the path it leaves behind**. **Reel in spools** to make the string longer. **Cross another kite's string to cut it**: cross the **gold neck** right next to a kite and that kite **flies off**; cross further back and only the **old end falls away** as spools. Keep your own gold neck away from other kites, and hold **Pull** to fly faster at the cost of some string.",
  sections: [
    {
      heading: "Your kite and its string",
      blocks: [
        {
          type: "p",
          text: "You steer the kite; it flies on its own. Wherever it goes it leaves its **string** behind, and the string is exactly as long as the number in the bar at the top of the screen. When the string is longer than that, its oldest end simply lets go, so a kite always trails one string of its own length. Steer with the **mouse**, the **arrow keys** or **WASD**; on a phone, drag anywhere on the sky.",
        },
        {
          type: "p",
          text: "Little wooden **spools** lie on the clouds. Fly over one to reel it in: each adds **one metre** of string. **Gold spools** come from strings that were cut; they are worth the same but fade after half a minute, so grab them while you can.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "kite",
            kites: [
              {
                x: 300,
                y: 78,
                ang: 70,
                paint: 0,
                label: "You",
                path: [[60, 200], [90, 170], [130, 160], [170, 150], [210, 120], [250, 96], [286, 82]],
              },
            ],
            spools: [[330, 92], [356, 104], [252, 190, true], [272, 200, true], [292, 192, true]],
          },
          alt: "A coral kite flies to the right towards two spools; its long string trails behind it, the last part nearest the kite in gold.",
          caption: "Your string is the path you've flown. Its last 15 metres, nearest your kite, are its gold neck.",
        },
      ],
    },
    {
      heading: "Cutting: the gold neck and the old end",
      blocks: [
        {
          type: "p",
          text: "Fly across another kite's string and you cut it. **Where** you cross decides what happens:",
        },
        {
          type: "ul",
          items: [
            "**The gold neck** (the last 15 metres of string nearest a kite, glittering gold): that kite is **cut loose and flies off**. You get a quarter of its string at once, and half of the rest falls along its line as gold spools.",
            "**Anywhere further back**: only the **old end** beyond your cut falls away as spools. That kite keeps flying with a shorter string.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "kite",
            kites: [
              { x: 120, y: 70, ang: 100, paint: 1, label: "You", path: [[20, 40], [60, 52], [104, 66]] },
              { x: 330, y: 150, ang: 115, paint: 4, label: "Rival", path: [[30, 200], [90, 180], [150, 160], [200, 130], [250, 120], [300, 136], [316, 144]] },
            ],
            arrows: [[[150, 78], [268, 122]]],
            marks: [{ x: 272, y: 124, kind: "cut" }, { x: 120, y: 166, kind: "chop" }],
          },
          alt: "Your blue kite heads for the gold part of a teal kite's string near the teal kite; a red mark shows the neck cut, a brown mark further back shows a chop.",
          caption: "Red: cross the gold neck and the kite flies off. Brown: cross further back and only the old end falls.",
        },
        {
          type: "p",
          text: "Your **partner's** string is always safe from you, and yours from them. Your own string never cuts your own kite, so you can loop and curl as much as you like.",
        },
      ],
    },
    {
      heading: "Pull, partners and the edge of the sky",
      blocks: [
        {
          type: "p",
          text: "Hold **Pull** to fly much faster: the **Space** bar, the **left mouse button**, or the round **Pull** button on a phone. Pull spends string while you hold it, so short bursts work best: to escape a kite heading for your neck, or to reach a neck before it turns away.",
        },
        {
          type: "p",
          text: "Every sky has **16 kites in 8 squads of two**. Play drops you into a sky that is already going, next to your partner, with a few seconds of **shield** while you get your bearings: a shielded kite can't cut or be cut. At the edge of the sky the wind turns you back towards the middle, so you can never fly out.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "kite",
            kites: [
              { x: 140, y: 110, ang: 60, paint: 3, label: "You", path: [[20, 210], [50, 180], [80, 150], [110, 126]] },
              { x: 300, y: 130, ang: -100, paint: 5, label: "Rival", path: [[390, 230], [370, 200], [350, 170], [326, 142]] },
            ],
            arrows: [[[168, 96], [230, 50]], [[278, 126], [190, 122]]],
          },
          alt: "A rose kite heads straight for your violet kite's gold neck; you turn hard away and up.",
          caption: "A rival heading for your neck? Turn hard across its path, or Pull away.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ol",
          items: [
            "Watch where rival kites are **heading**, not just where they are. A kite pointed at your gold neck is the one to dodge.",
            "A long string scores well but is a long target. Curl it near your partner, where a rival has to get past two kites.",
            "Chop rivals' old ends when they're close: the spools fall right in front of you.",
            "Attack a neck from the **side**, not head on, so your own neck stays safely behind you.",
            "Use Pull in short bursts. Two seconds at the right moment beat ten seconds of wasted string.",
          ],
        },
        {
          type: "tip",
          text: "Stuck? Tap Hops' face in the bar for a tip, or open a Party room and practise with friends while Hops flies the empty seats.",
        },
      ],
    },
  ],
  faq: [
    ["Is Kite Fight free?", "Yes. It's free in the browser on phones, tablets and computers, with no download and no sign-up."],
    ["What happens when my kite is cut?", "It tumbles away and you see your end card: your longest string, the kites you cut, your time in the sky and your best place. Fly again sends a new kite up beside your partner."],
    ["Is Kite Fight like slither.io?", "If you enjoy io games like slither.io, Kite Fight plays in the same spirit: grow by collecting, and catch rivals with your own path. It's an original GameLake game about kite fighting, with squads of two, a gold neck to protect and Pull."],
    ["Can I play with friends?", "Yes. Pick Party room, share the link or code, and choose how many of the 16 seats are for people. Friends in seats next to each other fly in the same squad, and Hops flies the rest."],
  ],
  related: ["how-to-play-goo-squad", "how-to-play-huddle-up"],
};

export default article;
