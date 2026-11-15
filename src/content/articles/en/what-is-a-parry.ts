import type { Article } from "../types";

const article: Article = {
  "slug": "what-is-a-parry",
  "game": "stickragdoll",
  "title": "What Is a Parry? How to Block and Parry in Fighting Games",
  "seoTitle": "What Is a Parry? Block vs Parry in Fighting Games | GameLake",
  "description": "A parry is a perfectly timed block that stops a hit and leaves the attacker open. How parrying works, block vs parry, low blocks and why grabs beat blocks.",
  "answer": "A **parry** is a perfectly timed defence: instead of just absorbing a hit like a block, you meet it at the right moment so the attack is knocked aside and **the attacker is left open**. In [Ragdoll Ruckus](/games/stickman-ragdoll/) you parry by **tapping back just as a hit lands**; holding back is an ordinary block.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Block vs parry",
      "blocks": [
        {
          "type": "p",
          "text": "Both stop damage. The difference is timing and what happens next:"
        },
        {
          "type": "table",
          "head": [
            "",
            "Block",
            "Parry"
          ],
          "rows": [
            [
              "How",
              "Hold back before the hit",
              "Tap back right as the hit lands"
            ],
            [
              "Timing",
              "Easy: any time before",
              "Hard: a short window"
            ],
            [
              "Damage",
              "Almost none",
              "None"
            ],
            [
              "Afterwards",
              "You're both ready again",
              "The attacker is stunned: hit back"
            ],
            [
              "Risk",
              "A grab goes straight through it",
              "Mistimed, you take the hit"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. How to block and parry in Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "Defence works the same for every fighter. Here's Syla against Volt:"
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
          "type": "ol",
          "items": [
            "**Block:** hold back, away from your opponent, before the hit arrives. On a phone, push the stick back.",
            "**Parry:** let go, then tap back just as their hit lands. Watch the start of the swing, not the end.",
            "**Low block:** crouch and hold back. A standing block doesn't stop low kicks or sweeps.",
            "**Punish:** after a parry they're stunned for a moment, so hit back straight away: a punch string or a launch."
          ]
        }
      ]
    },
    {
      "heading": "3. Why grabs beat blocks",
      "blocks": [
        {
          "type": "p",
          "text": "A grab goes straight through a block and a parry, so blocking all the time is a trap. If someone grabs you, press Grab quickly to break free. If your opponent keeps blocking, grab them yourself."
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
      "heading": "4. Parry tips",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Learn the last hit.** Strings end in a slow, big hit (the uppercut, the spinning kick). Block the fast early hits and parry that one.",
            "**Don't guess.** A tap too early is just a short block, a tap too late takes the hit.",
            "**Metal parries too.** Holding a frying pan, a well-timed swing clangs a hit away.",
            "**Thrown things.** An open umbrella blocks anything thrown at you."
          ]
        },
        {
          "type": "tip",
          "text": "Switch on **Coach tips** in [Ragdoll Ruckus](/games/stickman-ragdoll/) and a tip on the fight tells you when to block and when to sweep or grab."
        }
      ]
    }
  ],
  "faq": [
    [
      "What does parry mean in fighting games?",
      "A parry is a precisely timed defence that deflects an attack and leaves the attacker briefly open to a counter-attack. It's riskier than a block but rewards good timing."
    ],
    [
      "What's the difference between a block and a parry?",
      "A block is held before the hit and stops most damage; a parry is timed to the moment of the hit, stops all of it and stuns the attacker."
    ],
    [
      "Can you parry everything?",
      "In Ragdoll Ruckus you can parry punches, kicks and weapon swings, but not grabs. Low attacks need a crouching block or parry."
    ],
    [
      "Is a parry the same as a counter?",
      "Not quite. A parry deflects the attack; the counter is the hit you land afterwards while they're open."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
