import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-ping-pong",
  game: "tabletennis",
  title: "How to Play Ping Pong: Rules, Scoring and Serving",
  seoTitle: "How to Play Ping Pong: Rules, Scoring, Serves | GameLake",
  description:
    "Learn how to play ping pong: the basic rules, how scoring to 11 works, who serves when, how to serve legally and how the online game plays.",
  published: "2026-11-01",
  updated: "2026-11-13",
  answer:
    "To play ping pong, two players hit a light ball back and forth over a net with paddles. You win a point when your opponent misses, hits the ball into the net or off the table. A game goes to **11 points, and you must win by 2**; the serve passes to the other player **every two points**, and every point once the score reaches 10–10.",
  sections: [
    {
      heading: "What you need and the aim of the game",
      blocks: [
        {
          type: "p",
          text: "Ping pong (the official sport is called table tennis) is played on a table split in half by a low net. Each player has a paddle, sometimes called a bat or racket, and there is one small, light ball. The aim is simple: keep hitting the ball back onto your opponent's half until they can't return it.",
        },
        {
          type: "p",
          text: "Just want quick rallies, no rules to learn? Play [Ping Pong](/games/ping-pong-game/), our arcade game: slide your paddle, angle the ball off its edge and play Hops, a friend on the same device or someone online.",
        },
        {
          type: "p",
          text: "A full-size table is 2.74 m long and 1.525 m wide (9 ft by 5 ft), the net is 15.25 cm (6 in) high, and the ball is 40 mm across. You don't need any of that to play a casual game on a kitchen table, though, and you don't need a table at all to practise: the [GameLake table tennis game](/games/table-tennis-game/) works on a phone or a computer.",
        },
      ],
    },
    {
      heading: "The basic rules",
      blocks: [
        {
          type: "ol",
          items: [
            "The server starts each point. The ball must bounce once on the server's side, clear the net, and bounce on the receiver's side.",
            "After the serve, each player must let the ball bounce **once** on their own side, then hit it back so it lands on the other side. You can't volley it (hit it before it bounces).",
            "You win the point if your opponent misses the ball, lets it bounce twice, hits it into the net, or hits it so it doesn't land on your half.",
            "A ball that clips the top of the net during a rally and still lands on the other side is in. Play on.",
            "If a serve touches the net and then lands correctly, it's a **let**: nobody scores and the server serves again.",
            "You can't touch the table with your free hand or move it during a point.",
          ],
        },
        {
          type: "tip",
          text: "The GameLake game plays by these rules too: the ball has to bounce on the other side, a shot into the net or off the table loses the point, and so do two bounces on your side. Only Ping Pong, our separate arcade game, keeps the simpler version, where the ball comes straight to you and you score when it gets past the other paddle.",
        },
      ],
    },
    {
      heading: "How scoring works",
      blocks: [
        {
          type: "p",
          text: "Every rally scores a point, whoever served. The first player to **11 points** wins the game, but only with a lead of **two points**. At 10–10 (called deuce) play goes on until someone is two points ahead, so a game can end 12–10, 13–11 or even later.",
        },
        {
          type: "table",
          head: ["Score", "What happens"],
          rows: [
            ["11–9", "Game over: 11 points with a two-point lead."],
            ["11–10", "Not over yet: the lead is only one point."],
            ["10–10", "Deuce: the next player to get two points ahead wins."],
            ["12–10", "Game over after deuce."],
          ],
          caption: "When a game of ping pong ends.",
        },
        {
          type: "p",
          text: "Competitive matches are best of three, five or seven games. Older rules played games to 21 points with five serves each; the international rules changed to 11 points in 2001, and that is what almost everyone plays today, GameLake included.",
        },
      ],
    },
    {
      heading: "Who serves, and when",
      blocks: [
        {
          type: "p",
          text: "Players take turns serving **two points each**. After every two points, the serve switches to the other player, no matter who won them. Once the score reaches **10–10**, the serve switches after **every** point instead, so nobody gets two serves in a row while the game is on a knife's edge.",
        },
        {
          type: "table",
          head: ["Points", "Who serves"],
          rows: [
            ["1st and 2nd", "Player A"],
            ["3rd and 4th", "Player B"],
            ["5th and 6th", "Player A"],
            ["… and so on …", "two serves each"],
            ["From 10–10", "one serve each, alternating"],
          ],
          caption: "Serve order in a game where player A serves first.",
        },
        {
          type: "p",
          text: "The player who received first in one game serves first in the next. On GameLake the same two-and-two rule, with single serves from 10–10, is built in.",
        },
      ],
    },
    {
      heading: "How to serve legally",
      blocks: [
        {
          type: "ol",
          items: [
            "Stand behind your end of the table. Hold the ball still on your **open, flat palm**, above the height of the table.",
            "Toss it **straight up at least 16 cm (about 6 in)** without spinning it with your fingers.",
            "Hit it on the way down, from behind your end line, so it bounces **once on your side** and then once on your opponent's side.",
            "Keep the ball visible to your opponent the whole time; don't hide it behind your body or arm.",
          ],
        },
        {
          type: "p",
          text: "In singles you can serve from and to anywhere on the table. In doubles the serve must go diagonally, from your right half to your opponent's right half, which is what the centre line is for.",
        },
        {
          type: "tip",
          text: "Beginners lose most serves by tossing the ball and swinging hard. A gentle, low serve that bounces close to the net is harder to attack than a fast one.",
        },
      ],
    },
    {
      heading: "How the GameLake version plays",
      blocks: [
        {
          type: "p",
          text: "On GameLake, ping pong is played the real way, in a neon club seen in 3D from behind your paddle. You move your paddle across and forward or back (on a phone, slide up the screen to step forward and down to step back; on a computer, use the mouse or arrow keys), and it hits the ball wherever it meets it after the bounce, so you can step in to take the ball early. The ball has height, bounces on the table, can clip the net or go out, and two bounces on your side lose the point. First to 11, win by 2, with serves switching every two points.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "tabletennis",
            zones: true,
            rival: null,
            maxWidth: 360,
          },
          alt: "The game's 3D view from behind your red paddle: five dotted shots leave it. The middle one (lime) lands in the middle of the far half, two (cyan) land further out, and the two outermost (orange) land beyond the sidelines, marked with ✕. Rings mark where each lands.",
          caption:
            "Traced with the game's physics: the middle of your paddle is a safe return; the further out the ball meets it, the wider it goes, and the very edge misses the table.",
        },
        {
          type: "ul",
          items: [
            "**Paddle**: the middle of the paddle is a safe return; the edge sends the ball wide, and can miss the table.",
            "**Spin**: push your paddle forward into the ball as you hit for topspin, faster, lower and deeper; pull back for backspin, slower, with a higher arc, and shorter. Moving the paddle sideways as you hit curves the ball.",
            "**Smash**: swipe diagonally (forward and to one side) as you hit and you smash it. Your returns in a rally also fill a power meter: when it's full, tap SMASH (or press S) and your next hit is a fast, deep smash.",
            "**Modes**: the Tour, a ladder of rivals with their own styles and a boss every 5th match; Easy, Medium or Hard against Hops.",
          ],
        },
        {
          type: "p",
          text: "New to it? Turn on **Teach me** and Hops shows where the ball will bounce and a glowing ring where to put your paddle, and explains the safe middle, the edge and spin. For ways to win more points, read our [ping pong tips](/guides/ping-pong-tips/).",
        },
        {
          type: "p",
          text: "Want something quicker? [Ping Pong](/games/ping-pong-game/) is the arcade version: no bounces to count, just fast rallies seen from above. Play Hops on Easy, Medium or Hard, or a friend.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many points is a game of ping pong?",
      "A game goes to 11 points, and you must win by two. At 10–10 the game continues until one player leads by two points.",
    ],
    [
      "How often do you switch serves in ping pong?",
      "Every two points. From 10–10 onwards the serve switches after every point.",
    ],
    [
      "Do you have to win by 2 in ping pong?",
      "Yes. You need at least 11 points and a two-point lead, so a game can finish 11–9, 12–10, 13–11 and so on.",
    ],
    [
      "Can the ball hit the net in ping pong?",
      "In a rally, yes: if it clips the net and lands on the other side, play continues. On a serve, a ball that touches the net and lands correctly is a let and is served again.",
    ],
    [
      "Can you play ping pong online with a friend?",
      "Yes. On GameLake, choose Online, then Play a friend, and send the link. Online matches use the arcade version of the game: you both play at the same time on your own screens, and the table referees every hit.",
    ],
  ],
  related: [
    "ping-pong-tips",
    "ping-pong-vs-table-tennis",
    "how-to-play-brick-breaker",
    "how-to-play-four-in-a-row",
  ],
};

export default article;
