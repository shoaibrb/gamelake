import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-goalkeeper",
  game: "goalkeeper",
  title: "How to Play Goalkeeper: Dives, Catches and Fingertip Saves",
  seoTitle: "How to Play Goalkeeper | GameLake",
  description:
    "How the Goalkeeper game works: read each shooter's run-up, swipe or use the keys to dive, catch or tip the ball wide, and keep out as many shots as you can before three goals.",
  published: "2026-11-29",
  updated: "2026-11-29",
  answer:
    "In Goalkeeper **you keep goal and a line of shooters take turns at you**. **Swipe towards the ball** (or use the **arrow keys, WASD or a click** on a computer) to dive, and **tap or press Space to stand big**. **Two gloves on the ball hold it**, one glove or a fingertip pushes it away. **Three goals and your run is over**; PLAY finds an opponent who faces **the same shots**, and whoever saves more wins.",
  sections: [
    {
      heading: "Diving at the right moment",
      blocks: [
        {
          type: "p",
          text: "You can pick your side before the shooter kicks: the keeper waits and sets off the moment the ball is struck, timed to meet it, so a good read of the run-up is the strongest save there is. If you wait for the kick instead, he goes at once and throws himself a little faster when the ball is already close, but there is a limit: a hard shot into the corner needs a read before it.",
        },
      ],
    },
    {
      heading: "Reading the shooters",
      blocks: [
        {
          type: "ul",
          items: [
            "**The Powerhouse**: a long run-up and a hard shot. His hips tell the truth most of the time.",
            "**The Playmaker**: a slow run-up, then a placed shot or a chip over you.",
            "**The Curler**: runs in at an angle, and the ball bends away from you.",
            "**The Trickster**: his hips lie more often than not. Wait for the kick.",
            "**The Poacher**: close in, quick and low near the post. Go down early.",
            "**The Long-Ranger**: from 25 metres, a ball that wobbles and dips late.",
            "[Play Goalkeeper](/games/goalkeeper-game/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Saves and points",
      blocks: [
        {
          type: "p",
          text: "Every save scores 100 points. A ball you hold (a catch, a diving catch or a low scoop) adds 30, a fingertip save adds 50 and a save in the top corner adds 50. Saves in a row build a streak that multiplies your points, up to five times. A shot that hits the post or goes wide on its own doesn't count against you, and a ball you push round the post or over the bar is a save.",
        },
      ],
    },
    {
      heading: "Daily save and matches",
      blocks: [
        {
          type: "p",
          text: "Daily save gives everyone the same fifteen shots once a day, and your points go on the daily leaderboard. Hops can mark where each shot will cross the line, but using his ring turns the run into practice. PLAY finds an opponent who keeps goal against exactly your shots: three goals end each run, and more saves win. Play a friend gives you a code to send someone you know.",
        },
      ],
    },
  ],
  related: ["how-to-play-penalty-shootout", "how-to-play-football-quiz", "how-to-play-guess-the-footballer", "how-to-play-football-bingo"],
  faq: [
    ["Can I play Goalkeeper on my phone?", "Yes. Hold your phone sideways: swipe to dive and tap to stand big."],
    ["Is there a new challenge every day?", "Yes, fifteen new shots at midnight, the same for everyone."],
    ["Is Goalkeeper free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
