import type { Article } from "../types";

const article: Article = {
  "slug": "parkour-race-tips",
  "game": "rooftop",
  "title": "Parkour Race Tips: How to Win at Rooftop Scramble",
  "seoTitle": "Parkour Race Tips: How to Win Rooftop Scramble | GameLake",
  "description": "How to win a parkour race in Rooftop Scramble: stay ahead of the flock, read the roof early, time pushes and counters, throw well and team up in Duos.",
  "answer": "To win a parkour race in [Rooftop Scramble](/games/rooftop-scramble/), **don't be last**: the pigeon flock knocks out the back of the race, so the winner is whoever is still running at the end. **Look a roof ahead**, turn early, save your shield for gaps, **counter pushes with Q**, throw bread at the runner just ahead, and in Duos **launch your teammate** past the pack.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. Winning means not being last",
      "blocks": [
        {
          "type": "p",
          "text": "There's no finish line in [Rooftop Scramble](/games/rooftop-scramble/). The pigeon flock chases the back of the race, a little slower than you at first and faster as the round goes on, and whoever it reaches is out. So a race is won by staying clear of the back, round after round, until you're the last runner (or team) left. A big lead is nice; a safe one is better."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "flock": 2,
            "runners": [
              {
                "lane": 1,
                "d": 34,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 24,
                "tone": "you",
                "label": "You"
              },
              {
                "lane": -1,
                "d": 11,
                "tone": "rival"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 7,
                "text": "The flock takes the back"
              },
              {
                "lane": 0,
                "d": 17,
                "text": "Keep someone behind you"
              }
            ]
          },
          "alt": "A roof with three runners: a rival far ahead, you in the middle, and a second rival near the back. The pigeon flock is at the bottom of the roof, just behind the last runner.",
          "caption": "The flock takes the last runner. You don't have to lead, just stay ahead of someone."
        }
      ]
    },
    {
      "heading": "2. Read the roof a second ahead",
      "blocks": [
        {
          "type": "p",
          "text": "Most crashes happen because you look at your runner instead of the roof ahead. Watch the next obstacle, not the one you're on."
        },
        {
          "type": "ul",
          "items": [
            "**Pick your lane early.** Crates and drum racks block a lane completely, so be in another lane before you reach them.",
            "**Turn early.** Swipe for the corner as soon as you see it coming; the arrow turns green when the turn has counted. A swipe toward the turn on the run-up still moves you a lane too.",
            "**Slide across skylights.** Sliding over the glass gives you a speed boost; running on it makes you slip.",
            "**Outer lanes for ziplines.** On wide gaps the zipline only runs over the left and right lanes."
          ]
        }
      ]
    },
    {
      "heading": "3. Keep a shield for the gaps",
      "blocks": [
        {
          "type": "p",
          "text": "A Bubble Shield takes one hit for you: a barrier, a pallet, a steam vent, even a fall into a gap, which bounces you back out. If you're near the back, keep it rather than using it on the first barrier, and give a spare to a teammate who's in trouble."
        },
        {
          "type": "tip",
          "text": "Someone trapped in a washing line or a roof hatch? Run through them to pull them free. It earns good sport points, and in Duos it might be your teammate."
        }
      ]
    },
    {
      "heading": "4. Pushes and counters",
      "blocks": [
        {
          "type": "p",
          "text": "Press Q (or the Push button) next to a runner or just behind one. A push shoves them one lane sideways, away from you, so it's strongest when that lane has something nasty in it:"
        },
        {
          "type": "table",
          "head": [
            "Push them when…",
            "What happens"
          ],
          "rows": [
            [
              "a barrier, bar or crate is just ahead in the lane they're shoved into",
              "they crash into it and go down"
            ],
            [
              "they're riding a zipline",
              "they drop off into the gap"
            ],
            [
              "nothing is in the way",
              "they stagger and slow down"
            ],
            [
              "they press Q in time (a red COUNTER! button)",
              "you fall instead"
            ]
          ]
        }
      ]
    },
    {
      "heading": "5. Throw at the runner just ahead",
      "blocks": [
        {
          "type": "p",
          "text": "Bread Bag and Water Balloon are thrown at someone ahead of you. A water balloon soaks them and slows them, and into a wall if one is close. Bread brings the pigeons down on whoever it hits, which is best on the runner just ahead of you when you're near the back. Throwing slows you a little, so throw on a clear stretch. If a red ring lands in your lane, change lane."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "crumbs",
                "lane": 1,
                "d": 30,
                "len": 3
              }
            ],
            "runners": [
              {
                "lane": 1,
                "d": 30,
                "tone": "rival"
              },
              {
                "lane": 0,
                "d": 8,
                "tone": "you",
                "label": "You"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  11
                ],
                "to": [
                  0.9,
                  26
                ],
                "tone": "you"
              }
            ],
            "tags": [
              {
                "lane": -1,
                "d": 24,
                "text": "Throw at the one just ahead"
              }
            ]
          },
          "alt": "You near the bottom of the roof throwing a bread bag along an arrow at a rival further up in the right lane, who is standing on a patch of crumbs.",
          "caption": "Bread on the runner ahead of you; a red ring in your lane means change lane."
        }
      ]
    },
    {
      "heading": "6. Duos: launch your teammate",
      "blocks": [
        {
          "type": "p",
          "text": "In Duos you race as a team of two. You pass through each other and your pushes never hit your teammate. Run right behind your teammate and press Q: you launch them into a long leap ahead."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "runners": [
              {
                "lane": 0,
                "d": 15,
                "tone": "mate",
                "label": "Teammate"
              },
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "label": "You"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  18
                ],
                "to": [
                  0,
                  36
                ],
                "tone": "mate"
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 4,
                "text": "Right behind: press Q"
              }
            ]
          },
          "alt": "Your teammate just ahead of you in the middle lane, with a long arrow from them up the roof showing the leap after you press Q.",
          "caption": "Right behind your teammate, Q launches them far ahead."
        },
        {
          "type": "ul",
          "items": [
            "Launch the one who's further back when the flock is close: your team only needs one runner left.",
            "Keep to the same lane on straights so a launch is always ready.",
            "Give power-ups (R) to whoever needs them more."
          ]
        }
      ]
    },
    {
      "heading": "7. Practise, then race your friends",
      "blocks": [
        {
          "type": "p",
          "text": "Race Hops on your own with 4, 6 or 8 runners to learn the roofs, then tap **Play with friends** and share the invite. Up to 8 people can race in one party, and Hops runs the empty seats. [Play Rooftop Scramble](/games/rooftop-scramble/) and see who's last off the roof."
        }
      ]
    }
  ],
  "faq": [
    [
      "How do you win Rooftop Scramble?",
      "Be the last runner (or team) still running. The pigeon flock knocks out whoever is at the back, so staying clear of the back is what wins."
    ],
    [
      "How do you counter a push?",
      "When someone pushes you, a red COUNTER! button appears. Press Q or tap it in time and the pusher falls instead of you."
    ],
    [
      "What does bread do?",
      "A Bread Bag brings the pigeons down on whoever it hits. They get mobbed and slowed. Don't run through your own crumbs."
    ],
    [
      "How do you boost your teammate in Duos?",
      "Get right behind your teammate and press Q. Instead of a push, you launch them into a long leap ahead."
    ]
  ],
  "related": [
    "how-to-play-rooftop-scramble",
    "dinosaur-game-high-score-tips",
    "ragdoll-fight-tips"
  ]
};

export default article;
