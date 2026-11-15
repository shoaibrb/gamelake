import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-play-rooftop-scramble",
  "game": "rooftop",
  "title": "How to Play Rooftop Scramble: Parkour Game Controls and Moves",
  "seoTitle": "How to Play Rooftop Scramble: Parkour Controls | GameLake",
  "description": "How to play Rooftop Scramble, a free parkour game: change lanes, jump, slide, turn at corners, cross gaps and ziplines, and use power-ups. With pictures.",
  "answer": "To play [Rooftop Scramble](/games/rooftop-scramble/), **swipe left or right to change lane, up to jump and down to slide** (arrow keys or WASD on a computer). Every roof ends in a corner: **swipe toward the turn as you run up to it**. Jump low barriers and gaps, slide under bars and washing lines, step round crates, and stay ahead of the pigeon flock. The last runner still going wins.",
  "published": "2026-11-16",
  "updated": "2026-11-16",
  "sections": [
    {
      "heading": "1. The basics: three lanes and a flock behind you",
      "blocks": [
        {
          "type": "p",
          "text": "[Rooftop Scramble](/games/rooftop-scramble/) is a parkour game and an endless runner in one: up to 8 runners race across the city roofs at the same time, and there is no finish line. A flock of pigeons chases the back of the race and speeds up as the round goes on; whoever it reaches is out. The last runner (or, in Duos, the last team) still running wins."
        },
        {
          "type": "ul",
          "items": [
            "**Three lanes.** Each roof has a left, middle and right lane. Most obstacles block one or two lanes, so there is always a way through.",
            "**Corners.** Every roof ends in a corner that turns left or right. You have to turn there or you run into the wall.",
            "**Coins and boxes.** Coins buy hoodies, shoes and trails in Looks. A yellow box gives you a power-up."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "low",
                "lane": -1,
                "d": 10
              },
              {
                "k": "block",
                "lane": 1,
                "d": 13
              },
              {
                "k": "high",
                "lane": 0,
                "d": 19
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 24
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 26
              },
              {
                "k": "coin",
                "lane": 1,
                "d": 28
              },
              {
                "k": "box",
                "lane": 0,
                "d": 31
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 4,
                "tone": "you",
                "label": "You"
              }
            ],
            "path": [
              [
                0,
                6
              ],
              [
                0,
                36
              ]
            ],
            "tags": [
              {
                "lane": -1,
                "d": 6.5,
                "text": "Jump the barrier"
              },
              {
                "lane": 1,
                "d": 9.5,
                "text": "Step round crates"
              },
              {
                "lane": 0,
                "d": 22,
                "text": "Slide under the bar"
              },
              {
                "lane": 0,
                "d": 35,
                "text": "Power-up box"
              }
            ]
          },
          "alt": "A roof from above with three lanes: a striped barrier in the left lane, crates in the right lane, a bar across the middle lane, coins on the right and a power-up box in the middle. Your runner is at the bottom in the middle lane.",
          "caption": "Read the roof ahead: jump the striped barrier, step round crates and slide under the yellow bar."
        }
      ]
    },
    {
      "heading": "2. Controls: jump, slide or change lane",
      "blocks": [
        {
          "type": "p",
          "text": "On a phone you play with swipes: left and right change lane, up jumps, down slides (and pulls you down fast if you're in the air). On a computer use ← → or A D to move, ↑, W or Space to jump, and ↓, S or Shift to slide. Each obstacle wants one of those moves:"
        },
        {
          "type": "table",
          "head": [
            "What's on the roof",
            "What to do"
          ],
          "rows": [
            [
              "Striped barrier (low)",
              "Jump"
            ],
            [
              "Yellow bar, washing line or the spinning billboard",
              "Slide under"
            ],
            [
              "Crates, AC units or a rack of drums",
              "Change lane (a normal jump is too low; only a Double Jump clears them)"
            ],
            [
              "Rolling drum or a sweeping turbine arm",
              "Jump it, or move to another lane"
            ],
            [
              "Gap between roofs",
              "Jump, or use the plank or zipline (below)"
            ],
            [
              "Roof hatch or a steam vent",
              "Jump over (vents burst on a beat, so you can also wait for a gap)"
            ],
            [
              "Glass skylight",
              "Slide across it for a speed boost; run on it and you slip"
            ]
          ]
        },
        {
          "type": "tip",
          "text": "Pressed jump a moment too early? The game keeps the press for a split second and jumps as soon as you land, so a quick double tap over a run of barriers works."
        }
      ]
    },
    {
      "heading": "3. Turning at corners",
      "blocks": [
        {
          "type": "p",
          "text": "Every roof ends in a square corner with the next roof going off to the left or right. Swipe (or press) toward the turn as you run up to it. When the turn has counted, the arrow on screen turns green with a tick. A swipe right at the corner turns you on the spot; one made earlier waits for the corner. You come out of the corner in the same lane you went in: left stays left, middle stays middle, right stays right."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 30,
            "turn": "R",
            "window": 18,
            "runners": [
              {
                "lane": -1,
                "d": 5,
                "tone": "you",
                "label": "You"
              }
            ],
            "path": [
              [
                -1,
                7
              ],
              [
                -1,
                35.900000000000006
              ],
              [
                2.7,
                35.900000000000006
              ]
            ],
            "tags": [
              {
                "lane": 0,
                "d": 21,
                "text": "Swipe right here"
              },
              {
                "lane": 0,
                "d": 9,
                "text": "You can still change lane"
              }
            ]
          },
          "alt": "A roof ending in a corner that turns right. The last 18 metres before the corner are shaded. Your runner is in the left lane, and a dashed line goes up to the corner and turns right, staying in the left lane of the next roof.",
          "caption": "Swipe toward the turn anywhere in the shaded run-up. You keep your lane through the corner."
        },
        {
          "type": "ul",
          "items": [
            "**You can still change lane on the run-up.** A swipe toward the turn moves you one lane that way and counts as the turn too. In the lane on the turning side it's just the turn.",
            "**Missed it?** You run into the wall at the end of the corner, fall over and get up facing the right way, but it costs you time and the flock gets closer."
          ]
        }
      ]
    },
    {
      "heading": "4. Gaps, planks, ziplines and drainpipes",
      "blocks": [
        {
          "type": "p",
          "text": "Roofs are split by gaps you jump. Some gaps have a **plank** across one lane: run over it, no jump needed. Wide gaps have **ziplines** over the two outer lanes: run into an outer lane and you ride across fast; the middle lane has no line, so you fall. When the roof on the far side is higher, run at the wall and you grab the drainpipe and climb up. Fall into a gap and you climb back up behind it, slower."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "rooftop",
            "len": 40,
            "things": [
              {
                "k": "gap",
                "d": 13,
                "len": 5
              },
              {
                "k": "plank",
                "lane": 1,
                "d": 13,
                "len": 5
              },
              {
                "k": "gap",
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": -1,
                "d": 30,
                "len": 6
              },
              {
                "k": "zip",
                "lane": 1,
                "d": 30,
                "len": 6
              }
            ],
            "runners": [
              {
                "lane": 0,
                "d": 10,
                "tone": "you",
                "jump": true
              }
            ],
            "tags": [
              {
                "lane": 0,
                "d": 5,
                "text": "Jump the gap"
              },
              {
                "lane": 1,
                "d": 20,
                "text": "Plank: just run"
              },
              {
                "lane": 0,
                "d": 37,
                "text": "Ziplines on the outer lanes"
              }
            ]
          },
          "alt": "Two gaps across a roof. The first has a plank in the right lane and your runner jumping it in the middle lane. The second, wider gap has ziplines over the left and right lanes.",
          "caption": "Jump gaps, or take the plank. On wide gaps, pick an outer lane for the zipline."
        }
      ]
    },
    {
      "heading": "5. Power-ups, pushes and playing with friends",
      "blocks": [
        {
          "type": "p",
          "text": "Run through a yellow box to get a power-up. Press E (or tap its button) to use it, or R to give it to someone else."
        },
        {
          "type": "ul",
          "items": [
            "**Speed Boost, Bubble Shield, Double Jump:** a burst of speed, a shield that takes one hit for you, and a second jump in the air that clears what others can't.",
            "**Sticky Grenade, Ice Rink:** dropped behind you to trip whoever follows.",
            "**Bread Bag, Water Balloon:** thrown at someone ahead. A red ring shows where it will land, so the target can change lane.",
            "**Push (Q):** knocks the runner next to you or just ahead off balance. They can press Q in time to counter, and then you fall instead."
          ]
        },
        {
          "type": "p",
          "text": "To race friends, tap **Play with friends** and share the invite. Everyone taps a seat (side-by-side seats are a team in Duos) and the host starts the race; Hops runs any empty seats. Ready? [Play Rooftop Scramble](/games/rooftop-scramble/), or read the [parkour race tips](/guides/parkour-race-tips/) to start winning."
        }
      ]
    }
  ],
  "faq": [
    [
      "How do you turn in Rooftop Scramble?",
      "Swipe (or press the arrow key) toward the turn as you run up to a corner. The arrow turns green when the turn has counted, and you come out in the same lane you went in."
    ],
    [
      "How do you get over crates and drums?",
      "You don't jump them: a normal jump is too low. Change lane, or use a Double Jump power-up, whose second jump goes high enough."
    ],
    [
      "What happens if you fall into a gap?",
      "You climb back up just past the gap, but you lose time and the pigeon flock gets closer. A Bubble Shield bounces you out instead."
    ],
    [
      "Can I play Rooftop Scramble with a keyboard?",
      "Yes. Use ← → or A D to move and turn, ↑, W or Space to jump, ↓, S or Shift to slide, Q to push, E to use a power-up and R to give it."
    ]
  ],
  "related": [
    "parkour-race-tips",
    "dinosaur-game-high-score-tips",
    "how-to-drift"
  ]
};

export default article;
