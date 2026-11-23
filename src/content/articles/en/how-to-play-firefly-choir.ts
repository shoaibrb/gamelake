import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's own look: the Moon Garden at night.
const article: Article = {
  slug: "how-to-play-firefly-choir",
  game: "fireflychoir",
  title: "How to Play Firefly Choir: Rules and Tips for the Rhythm io Game",
  seoTitle: "How to Play Firefly Choir: Rhythm io Game Rules and Tips | GameLake",
  description:
    "How to play Firefly Choir, the free rhythm io game for 16: the garden's beat, blinking in time, streaks, songs that bring in wild fireflies, taking fireflies from other choirs, and tips.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "Firefly Choir is an io game for **16 players** played **to a beat**. You lead a choir of fireflies through a night garden. **Blink on the beat** and your choir **sings**: a ring of light that brings in **every wild firefly inside it**. Blink in time beat after beat to build a **streak**: the longer it is, the **stronger your song**, and a stronger song near another choir **takes some of its fireflies**. A blink **off the beat** breaks your streak and **mutes you for a beat**, so fast tapping never helps. Out-sung when your choir is almost gone, you're **scattered**.",
  sections: [
    {
      heading: "The beat and your blink",
      blocks: [
        {
          type: "p",
          text: "The whole garden keeps **one beat**, about a hundred to the minute. Everyone hears and sees the same beat: a soft tick (turn the sound on), the **dotted ring** round your choir that closes on you at every beat, and the **eight dots** at the bottom of the screen that count the beats of each phrase.",
        },
        {
          type: "p",
          text: "Blink with **Space**, a **click**, or the round **Blink** button on a phone. A blink close to the beat counts; a very close one is **Perfect** and makes a slightly bigger ring. Steer with the **mouse**, the **arrow keys** or **WASD**; on a phone, drag anywhere on the garden.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "firefly",
            choirs: [{ x: 200, y: 98, n: 12, glow: 0, label: "You", ring: 66, perfect: true }],
            wild: [[248, 70], [150, 128], [236, 140]],
            beats: { now: 5, sung: [true, true, true, true, true, false, false, false] },
          },
          alt: "Your gold choir in the night garden with a ring of light round it; three wild fireflies sit inside the ring. Below, the beat meter: five gold dots sung, the sixth glowing now.",
          caption: "Blink as the ring closes: your choir sings, and the wild fireflies inside the light join you.",
        },
      ],
    },
    {
      heading: "Streaks, songs and taking fireflies",
      blocks: [
        {
          type: "p",
          text: "Every blink in time adds one to your **streak**, and each one plays a higher note. A longer streak makes your ring **reach further** and your song **stronger**. Skipping a few beats in a row lets the streak fall back to zero, and a choir that stops singing for long starts to **drift apart**, a firefly at a time.",
        },
        {
          type: "ul",
          items: [
            "**Wild fireflies** inside your ring join your choir whatever your streak. More appear around the garden as others are taken.",
            "**Another choir** inside your ring loses some of its fireflies to you, **if your song is stronger**: a longer streak, or the same streak and a Perfect blink. A choir more than twice your size is a big, slow target, and an equal song is enough to take from it.",
            "**A blink off the beat**, or a second blink on a beat you've already sung, **costs one step of your streak** and **hushes** you for a moment. That's why tapping fast never works.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "firefly",
            choirs: [
              { x: 140, y: 124, n: 16, glow: 0, label: "You", ring: 112 },
              { x: 252, y: 112, n: 22, glow: 1, label: "Rival" },
            ],
            arrows: [[[232, 100], [166, 112]], [[236, 128], [170, 132]]],
          },
          alt: "Your gold choir sings and its ring reaches a bigger blue choir; arrows show some blue fireflies flying over to your choir.",
          caption: "Your streak is longer, so your song is stronger: some of the rival's fireflies change sides.",
        },
      ],
    },
    {
      heading: "Scattered, shields and the hedge",
      blocks: [
        {
          type: "p",
          text: "If a stronger song takes your last few fireflies, your choir **scatters** and the run ends. Your end card shows your **biggest choir**, how much of the garden **you lit** (every song leaves a soft glow on the lawn for a while), your **best streak** and how long you sang. Fly again and you start over with a small choir somewhere quiet.",
        },
        {
          type: "p",
          text: "A new choir has a few seconds of **shield** while you find the beat: it can't take or lose fireflies. A tall **hedge** runs round the garden, and flying into it turns you back towards the middle. Every garden has **16 choirs**: people drop in at any time, and Hops leads every choir nobody else is leading.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "firefly",
            choirs: [
              { x: 175, y: 140, n: 3, glow: 0, label: "You", dim: true },
              { x: 268, y: 108, n: 26, glow: 2, label: "Rival", ring: 104 },
            ],
            beats: { now: 4, sung: [true, true, false, false, false, false, false, false], off: 2 },
          },
          alt: "A big rose choir sings with a long streak; your small, dim gold choir has lost its rhythm with an off-beat blink and sits inside its ring.",
          caption: "An off-beat blink cost you your rhythm just as a stronger choir came close: time to fly away and find the beat again.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ol",
          items: [
            "**Count along**: one, two, three, four. A steady blink on every beat is worth far more than fast tapping.",
            "Only fly at another choir when **your streak is longer**. If a choir with a long streak comes at you, turn away.",
            "**Big choirs are slow.** A small choir with a long streak can take fireflies from a giant, so don't get careless at the top.",
            "**Keep blinking** even with nothing in reach: your streak stays ready and your choir doesn't drift apart.",
            "Turn the **sound on**: the beat ticks softly and your notes climb with your streak, so you can hear when you're in time.",
          ],
        },
        {
          type: "tip",
          text: "Losing the beat? Tap Hops' face in the bar for a tip, or watch the dotted ring: blink the moment it closes on your choir.",
        },
      ],
    },
  ],
  faq: [
    ["Is Firefly Choir free?", "Yes. It's free in the browser on phones, tablets and computers, with no download and no sign-up."],
    ["What happens when my choir is scattered?", "You see your end card: your biggest choir, how much of the garden you lit, your best streak and your time. Fly again starts a new small choir somewhere quiet."],
    ["Is Firefly Choir a rhythm game or an io game?", "Both. Like other io games, many players share one big room and you grow by gathering and by taking from others; unlike them, everything you do happens on the garden's beat."],
    ["Can I play with friends?", "Yes. Pick Party room, share the link or code, and choose how many of the 16 seats are for people. Everyone leads their own choir, and Hops leads the rest."],
  ],
  related: ["how-to-play-kite-fight", "how-to-play-goo-squad"],
};

export default article;
