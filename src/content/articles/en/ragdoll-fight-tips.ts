import type { Article } from "../types";

const article: Article = {
  "slug": "ragdoll-fight-tips",
  "game": "stickragdoll",
  "title": "Ragdoll Fight Tips: How to Win Stickman Ragdoll Fights",
  "seoTitle": "Ragdoll Fight Tips: Win Stickman Fights | GameLake",
  "description": "How to win ragdoll fights: block and parry, beat blockers with grabs, chain punches into launches, use weapons and save your Special. Tips with pictures.",
  "answer": "To win a ragdoll fight, **block first and hit back second**: hold back to block, tap back just as a hit lands to parry, then punish. **Grab anyone who keeps blocking**, chain punches into a launch for juggles, and **save your Special** for an opening. In [Ragdoll Ruckus](/games/stickman-ragdoll/) you win the fight by taking 2 rounds.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. How a ragdoll fight is won",
      "blocks": [
        {
          "type": "p",
          "text": "Every fight in [Ragdoll Ruckus](/games/stickman-ragdoll/) is best of 3 rounds. You take a round by knocking your opponent out, or by having more health left when the 60-second timer runs out. Three meters matter:"
        },
        {
          "type": "ul",
          "items": [
            "**Health.** Every clean hit takes some; blocked hits take almost none.",
            "**Chi.** It fills as you hit and get hit. When it glows, your Special is ready (Samon's snack needs two bars).",
            "**Rounds.** Two round wins take the fight, so a big lead late in a round is worth protecting: block and wait for the timer."
          ]
        }
      ]
    },
    {
      "heading": "2. Combos: punch, launch, juggle",
      "blocks": [
        {
          "type": "p",
          "text": "Punch again and again for a jab, jab, straight and uppercut; the uppercut launches. Kick ends any string with a spinning kick that bounces them off the wall. Launch knocks them straight up, so you can jump after them and keep hitting in the air."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "street",
            "cols": 3,
            "panels": [
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.22,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.25,
                    "ghost": true
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Punch ×4"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Launch"
              },
              {
                "a": "Script",
                "b": "Trickster",
                "gap": 120,
                "steps": [
                  {
                    "a": [
                      "launch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  },
                  {
                    "a": [
                      "up"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.15
                  },
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.12
                  }
                ],
                "words": true,
                "tag": "3",
                "label": "Jump after them"
              }
            ]
          },
          "alt": "Three pictures from the game. 1: Script throws four punches in a row, faint after-images showing each step forward, and Trickster reels back. 2: Script's launch knocks Trickster high into the air. 3: Script jumps after him to hit him again in the air.",
          "caption": "A basic combo: punch, punch, punch, launch, then jump after them and keep hitting."
        },
        {
          "type": "ul",
          "items": [
            "**Start with a jab.** It's the fastest hit, and the string continues on its own as long as you keep pressing Punch.",
            "**Finish with Kick near a wall.** The spinning kick bounces them off it and back to you.",
            "**Launch when they're close and stunned.** In the air they can't block, so every hit lands."
          ]
        }
      ]
    },
    {
      "heading": "3. Block, parry and low block",
      "blocks": [
        {
          "type": "p",
          "text": "Hold back (away from your opponent) to block. Tap back just as a hit lands and you **parry** it instead: they're left stunned and wide open. Crouch and hold back to block low kicks; standing blocks miss them."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "dusk",
            "cols": 3,
            "panels": [
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "a": [
                      "block"
                    ],
                    "s": 0.06
                  }
                ],
                "words": true,
                "label": "Hold back: block"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "punch"
                    ],
                    "s": 0.04
                  },
                  {
                    "a": [
                      "back"
                    ],
                    "b": [
                      "punch"
                    ],
                    "s": 0.06
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Tap back on the hit: parry"
              },
              {
                "a": "Syla",
                "b": "Volt",
                "gap": 80,
                "steps": [
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.3
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down",
                      "kick"
                    ],
                    "s": 0.12
                  },
                  {
                    "a": [
                      "down",
                      "block"
                    ],
                    "b": [
                      "down"
                    ],
                    "s": 0.1
                  }
                ],
                "words": true,
                "label": "Crouch + back: low"
              }
            ]
          },
          "alt": "Three pictures from the game. Syla blocks Volt's punch standing; then she taps back just as it lands and the word PARRY! appears while Volt staggers; then she crouches and blocks his low kick.",
          "caption": "Block, parry and low block, played out with the game's own moves."
        },
        {
          "type": "tip",
          "text": "Most strings end in a big, slow hit you can see coming. Block the first hits, then time a parry on the last one, and hit back while they're stunned."
        }
      ]
    },
    {
      "heading": "4. Grab anyone who blocks too much",
      "blocks": [
        {
          "type": "p",
          "text": "A grab goes straight through a block. Get close and press Grab: you put them in a headlock, knee them, then throw them the way you face. If you get caught, press Grab quickly to break free. A grab is slow to start, though, so don't try it against someone who's swinging."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "garden",
            "cols": 2,
            "panels": [
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  }
                ],
                "words": true,
                "tag": "1",
                "label": "Grab"
              },
              {
                "a": "Juno",
                "b": "Ronin",
                "gap": 80,
                "steps": [
                  {
                    "b": [
                      "back"
                    ],
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "b": [
                      "back"
                    ],
                    "s": 0.5
                  },
                  {
                    "a": [
                      "grab"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.35,
                    "ghost": true
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "tag": "2",
                "label": "Throw"
              }
            ]
          },
          "alt": "Two pictures from the game. Juno grabs Ronin while he's blocking and holds him in a headlock; then she throws him and he flies away tumbling.",
          "caption": "Grab beats block: headlock, then throw."
        }
      ]
    },
    {
      "heading": "5. Use the weapons",
      "blocks": [
        {
          "type": "p",
          "text": "With weapons on, they drop onto the stage now and then. Stand on one and press Grab to pick it up, Punch or Kick to swing it, and Grab again to throw it. Each one breaks after a few hits, so throw it when it's nearly done."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Ronin",
                "b": "Script",
                "gap": 130,
                "weapon": "bat",
                "steps": [
                  {
                    "a": [
                      "kick"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.3
                  }
                ],
                "words": true,
                "label": "Bat"
              },
              {
                "a": "Script",
                "b": "Volt",
                "gap": 130,
                "weapon": "pan",
                "steps": [
                  {
                    "a": [
                      "punch"
                    ],
                    "s": 0.1
                  },
                  {
                    "s": 0.2
                  }
                ],
                "words": true,
                "label": "Pan"
              }
            ]
          },
          "alt": "Two pictures from the game on the Blood Moon Gate stage. Ronin swings a baseball bat at Script; Script hits Volt with a frying pan and the word BONK! appears.",
          "caption": "Weapons hit harder than fists, but they wear out."
        },
        {
          "type": "table",
          "head": [
            "Weapon",
            "What it's good for"
          ],
          "rows": [
            [
              "Baseball bat",
              "Kick swing is a home run that bounces them off the wall"
            ],
            [
              "Frying pan",
              "Makes them dizzy; a metal pan can also parry"
            ],
            [
              "Nunchucks",
              "Very fast, small hits"
            ],
            [
              "Rubber chicken",
              "Barely hurts, but sends them flying"
            ],
            [
              "Folding chair",
              "One huge hit, then it breaks"
            ],
            [
              "Banana",
              "Swing it to drop the peel in front of them so they slip (Samon just eats it)"
            ],
            [
              "Traffic cone",
              "Bonk, and it can end up on their head (Back Alley)"
            ],
            [
              "Umbrella",
              "Open it to block thrown things and to float down (Back Alley)"
            ],
            [
              "Rake",
              "Long reach; step on one lying on the ground and it hits you (Tea House)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Know your fighter's Special",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Fighter",
            "Special",
            "How to use it"
          ],
          "rows": [
            [
              "Script",
              "Lag Spike",
              "Freezes, teleports and the cut lands late: use it when they're close"
            ],
            [
              "Trickster",
              "Hat Trick",
              "The hat shrinks them, and a shrunk fighter can't attack"
            ],
            [
              "Syla",
              "Inner Peace",
              "Heals her and makes the other fighter sit down"
            ],
            [
              "Samon",
              "Snack Break",
              "Heals while he eats; hit him mid-snack and he belly-bops you for double damage"
            ],
            [
              "Kuro",
              "Vanishing Act",
              "A long, silly magic combo"
            ],
            [
              "Volt",
              "Thunder Call",
              "Three bolts land where you were standing: keep moving"
            ],
            [
              "Ronin",
              "Thunder Palm",
              "One big palm strike"
            ],
            [
              "Juno",
              "Rising Fang",
              "A fast rising uppercut"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Practise with **Coach tips** on: a tip on the fight tells you when to block, sweep, grab or use your Special. Then [play Ragdoll Ruckus](/games/stickman-ragdoll/) on Easy, Medium or Hard, or fight a friend online."
        }
      ]
    }
  ],
  "faq": [
    [
      "How do you win at ragdoll fighting games?",
      "Block first and hit back when they miss or stop. Use grabs against blockers, chain punches into launches, and save your Special for a clear opening. In Ragdoll Ruckus, win 2 rounds to win the fight."
    ],
    [
      "How do you do combos in Ragdoll Ruckus?",
      "Keep pressing Punch for a four-hit string that ends in an uppercut, finish strings with Kick to bounce them off the wall, or Launch them and jump after them to juggle in the air."
    ],
    [
      "Why can't I attack after Trickster's hat hits me?",
      "The Hat Trick shrinks you for a few seconds, and a shrunk fighter is too scared to attack. Run away and block until you're back to full size."
    ],
    [
      "How do you parry?",
      "Tap back (away from your opponent) just as the hit lands. A held block stops damage; a well-timed tap parries it and leaves them stunned."
    ],
    [
      "Can I play ragdoll fights with a friend?",
      "Yes. In Ragdoll Ruckus choose Online, then Play a friend and send the link, or Quick match to fight whoever is looking."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
