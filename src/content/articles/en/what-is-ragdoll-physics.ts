import type { Article } from "../types";

const article: Article = {
  "slug": "what-is-ragdoll-physics",
  "game": "stickragdoll",
  "title": "Ragdoll Physics: What It Is and How Games Use It",
  "seoTitle": "What Is Ragdoll Physics? How It Works in Games | GameLake",
  "description": "Ragdoll physics makes game characters go limp and tumble realistically. What it is, how it works (points joined by sticks), its history and why it's funny.",
  "answer": "**Ragdoll physics** is a way of animating characters with a physics simulation instead of hand-made animation: the body is a set of **points (joints) joined by sticks (bones)**, and when it's hit it falls, flops and tumbles like a rag doll. It's used for knockouts and falls in many games, including the stickman fighting game [Ragdoll Ruckus](/games/stickman-ragdoll/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. What ragdoll physics is",
      "blocks": [
        {
          "type": "p",
          "text": "Normally a game character moves with animations made in advance. With ragdoll physics, the computer instead simulates the body as a jointed doll with gravity and collisions, so every fall is different: arms flop, legs fold and the body slides along the floor depending on how it was hit. It started as a way to show characters getting knocked out, and is now used for stumbles, throws and whole games built around floppy bodies."
        }
      ]
    },
    {
      "heading": "2. How it works: points and sticks",
      "blocks": [
        {
          "type": "p",
          "text": "A simple ragdoll is a skeleton of points joined by sticks of fixed length. Each step of the game:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "ruckus",
            "stage": "moon",
            "cols": 2,
            "panels": [
              {
                "a": "Kuro",
                "b": null,
                "steps": [
                  {
                    "s": 0.2
                  }
                ],
                "skeleton": true,
                "tag": "1",
                "label": "The skeleton"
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
                    "s": 0.3,
                    "ghost": true
                  },
                  {
                    "s": 0.15,
                    "ghost": true
                  },
                  {
                    "s": 0.15
                  }
                ],
                "tag": "2",
                "label": "Ragdoll on a throw"
              }
            ]
          },
          "alt": "Two pictures from Ragdoll Ruckus. 1: Kuro with his skeleton drawn over him in lime: 11 joints (head, neck, hip, elbows, hands, knees, feet) joined by 10 sticks. 2: Juno throws Ronin, and faint after-images show his body tumbling limply through the air.",
          "caption": "Ragdoll Ruckus fighters are 11 points and 10 sticks; on a throw or a knockout they go fully ragdoll."
        },
        {
          "type": "ol",
          "items": [
            "**Move every point.** Each point keeps the speed it had and gravity pulls it down (this is called Verlet integration).",
            "**Fix the sticks.** Points that drifted too far apart or too close are pushed back to the right distance, a few times over, so the body holds together.",
            "**Hit the world.** Points that went into the floor or a wall are pushed back out, with some friction.",
            "**Draw it.** The character's shape is drawn around the points."
          ]
        }
      ]
    },
    {
      "heading": "3. A short history",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Year",
            "Milestone"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser is often named the first game with ragdoll physics"
            ],
            [
              "2000",
              "Hitman: Codename 47 uses points and sticks with Verlet integration"
            ],
            [
              "2001",
              "Thomas Jakobsen explains the technique in his talk “Advanced Character Physics”"
            ],
            [
              "2000s",
              "Physics engines make ragdolls standard for knockouts in action games"
            ],
            [
              "2008",
              "Animation and physics are blended, so characters try to catch their fall (“active ragdolls”)"
            ],
            [
              "Today",
              "Whole games are built around floppy, funny ragdolls, from stickman fighters to party games"
            ]
          ]
        }
      ]
    },
    {
      "heading": "4. Ragdolls in Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "[Ragdoll Ruckus](/games/stickman-ragdoll/) mixes both kinds of movement:"
        },
        {
          "type": "ul",
          "items": [
            "**Fighting moves are posed.** Hands and feet are placed for each punch or kick, and knees and elbows are worked out automatically, so attacks are quick and readable.",
            "**Hits become physics.** Knockbacks, wall bounces and throws push the points, so no two falls look the same.",
            "**Knockouts and throws are full ragdoll.** The 11 points and 10 sticks are simulated 120 times a second, five passes per step, until the body settles."
          ]
        }
      ]
    },
    {
      "heading": "5. Why ragdolls are so funny",
      "blocks": [
        {
          "type": "p",
          "text": "Ragdolls are unpredictable: the same hit can send a body cartwheeling or folding in half. That surprise, plus exaggerated knockback, is why stickman ragdoll games are so popular. Try it yourself: throw someone into a wall in [Ragdoll Ruckus](/games/stickman-ragdoll/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "What does ragdoll mean in games?",
      "A ragdoll is a character whose body is moved by a physics simulation instead of an animation, so it goes limp and tumbles like a rag doll when it falls or is knocked out."
    ],
    [
      "What was the first game with ragdoll physics?",
      "Ragdolls arrived in the late 1990s: a 1998 dinosaur adventure is often named the first, and a 2000 stealth game made the points-and-sticks method popular. The history table above has both."
    ],
    [
      "What is an active ragdoll?",
      "A ragdoll that is still physics-driven but also tries to move on its own, such as keeping its balance or putting out its arms when it falls."
    ],
    [
      "Is Ragdoll Ruckus free?",
      "Yes. Play it free in your browser on phone, tablet or computer, with no download and no account."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
