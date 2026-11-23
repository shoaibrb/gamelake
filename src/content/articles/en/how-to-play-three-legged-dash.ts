import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's Sports Day look.
const article: Article = {
  slug: "how-to-play-three-legged-dash",
  game: "threelegged",
  title: "How to Play Three-Legged Dash: Win a Three-Legged Race Online",
  seoTitle: "How to Play Three-Legged Dash: Three-Legged Race Rules | GameLake",
  description:
    "How to play Three-Legged Dash: tap Step together on the beat, TIE and OUT steps, wobbles and trips, jumping hurdles together, the three-race cup and the controls.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "Three-Legged Dash is a three-legged race for pairs. Your inner legs are tied, so **both partners tap Step on every beat**: on the beat and together, the pair takes a full stride; off the beat it **wobbles**; a missed beat is a **trip**, and two trips in a row knock you over. Before each hurdle, **press Jump together**. Three races make a cup, with 4, 3, 2 and 1 points for each place.",
  sections: [
    {
      heading: "Step together, on the beat",
      blocks: [
        {
          type: "p",
          text: "A race runs to a beat you can hear and see. The **step track** at the bottom of the screen shows the beats coming: red squares are **TIE** beats (the tied legs step), white squares are **OUT** beats (the outer legs). Each partner taps Step when a square reaches the gold line.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dash",
            view: "beats",
            p1: "ggga",
            p2: "ggmg",
            words: ["TIE", "OUT"],
            notes: ["Stride", "Stride", "Trip", "Wobble"],
            now: 0,
          },
          alt: "The step track: red TIE and white OUT squares for P1 and P2, with green dots for taps on the beat, a grey cross for a missed beat and an amber dot for an early tap.",
          caption: "Green = on the beat, amber = off the beat, grey cross = missed.",
        },
        {
          type: "ul",
          items: [
            "**Stride:** both of you tapped on the beat and close together. The pair moves at full speed, and a long run of strides makes you a little faster.",
            "**Wobble:** both tapped, but one or both were off the beat. You keep going, slower.",
            "**Trip:** someone missed the beat or tapped twice. Two trips in a row and the pair tumbles over for a moment.",
            "Tap **on** the beat, not as fast as you can: extra taps count as stumbles.",
          ],
        },
      ],
    },
    {
      heading: "Jumping the hurdles",
      blocks: [
        {
          type: "p",
          text: "Hurdles stand across every lane. When one is coming up, **both partners press Jump**, within about a quarter of a second of each other. You don't have to time the take-off exactly: a jump pressed together in the last few metres before a hurdle is kept, and the pair leaps when the hurdle is right in front of them.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dash",
            view: "hurdle",
            at: 2.6,
            zone: "Press Jump together here",
            arc: true,
            arcLabel: "The pair leaps over",
          },
          alt: "A pair running in a grass lane towards a red-and-white hurdle, with the last three metres before it shaded yellow and a dotted arc over the hurdle.",
          caption: "Press Jump together anywhere in the yellow stretch.",
        },
        {
          type: "p",
          text: "If only one of you presses Jump, or nobody does, the pair runs into the hurdle, knocks it over and goes down for a moment.",
        },
      ],
    },
    {
      heading: "The Sports Day Cup",
      blocks: [
        {
          type: "ul",
          items: [
            "**Race 1, Warm-up:** 40 metres with one hurdle.",
            "**Race 2, Hurdles:** 60 metres with three hurdles.",
            "**Race 3, The Final:** 80 metres with six hurdles.",
            "Every race pays **4, 3, 2 and 1 points** for first to fourth. The pair with the most points after three races wins the cup.",
            "**Easy, Normal and Hard** change the beat: from about 90 beats a minute on Easy to over 130 in Hard's final.",
          ],
        },
      ],
    },
    {
      heading: "Controls and ways to play",
      blocks: [
        {
          type: "ul",
          items: [
            "**Phone:** one pair on one phone held sideways. Each partner has a STEP and a JUMP button in their own corner.",
            "**Keyboard:** one or two pairs. Pair 1: A to step and W to jump, and L to step and I to jump. Pair 2: V and F, and N and J.",
            "**Online:** 2 to 8 players, each on their own device, two to a pair. Hops runs any empty lane, or partners someone without a partner.",
            "[Play Three-Legged Dash](/games/three-legged-race/) against Hops' pairs on three levels, or online with friends.",
          ],
        },
      ],
    },
    {
      heading: "Tips to win the cup",
      blocks: [
        {
          type: "ul",
          items: [
            "**Count out loud together:** \"tie, out, tie, out\". Pairs who talk stay in step.",
            "**Watch the gold line, not the runners.** The step track tells you exactly when to tap.",
            "**Pick the beat straight back up after a trip.** The next TIE beat gets you moving again.",
            "**Call the jump.** One partner says \"jump!\" as the hurdle comes up and you both press it.",
            "**Turn the music on.** The band plays on the beat, which makes it easier to feel than to watch.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["How many people can play Three-Legged Dash?", "Two on one phone, two or four on one keyboard, and 2 to 8 online. Players race in pairs, and Hops fills any empty lane."],
    ["Can I play Three-Legged Dash alone?", "It is made for pairs. You can still race against Hops' pairs with a friend beside you on the same device or online."],
    ["Why does my pair keep tripping?", "A trip comes from a missed beat or a double tap. Tap once per beat, when the square reaches the gold line, and say the beats out loud together."],
    ["How do you jump over the hurdles?", "Both partners press Jump within about a quarter of a second of each other while the hurdle is coming up. The pair takes off at the right moment by itself."],
    ["Is it free?", "Yes. Three-Legged Dash runs in the browser on phones and computers with nothing to install."],
  ],
  related: ["how-to-get-better-at-rhythm-games", "how-to-play-huddle-up"],
};

export default article;
