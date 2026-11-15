import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-ragdoll-physics",
  "slug": "ragdoll-physik",
  "game": "stickragdoll",
  "title": "Ragdoll-Physik: Was sie ist und wie Spiele sie nutzen",
  "seoTitle": "Was ist Ragdoll-Physik? So funktioniert sie | GameLake",
  "description": "Ragdoll-Physik lässt Spielfiguren wie Stoffpuppen fallen und purzeln. Was sie ist, wie sie funktioniert (Punkte und Stäbe) und ihre Geschichte.",
  "answer": "**Ragdoll-Physik** bewegt Spielfiguren mit einer Physiksimulation statt mit handgemachten Animationen: Der Körper besteht aus **Punkten (Gelenken), die durch Stäbe (Knochen) verbunden sind**, und wenn er getroffen wird, fällt, knickt und purzelt er wie eine Stoffpuppe. Sie steckt in Stürzen und K.O.s vieler Spiele, auch im Stickman-Kampfspiel [Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/).",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Was Ragdoll-Physik ist",
      "blocks": [
        {
          "type": "p",
          "text": "Normalerweise bewegt sich eine Figur mit vorher erstellten Animationen. Mit Ragdoll-Physik simuliert der Computer den Körper stattdessen als Gliederpuppe mit Schwerkraft und Kollisionen, darum ist jeder Sturz anders: Die Arme schlackern, die Beine knicken ein und der Körper rutscht je nach Treffer über den Boden. Angefangen hat es mit K.O.-Momenten; heute steckt es in Stolpern, Würfen und ganzen Spielen voller wabbeliger Körper."
        }
      ]
    },
    {
      "heading": "2. So funktioniert es: Punkte und Stäbe",
      "blocks": [
        {
          "type": "p",
          "text": "Eine einfache Ragdoll ist ein Skelett aus Punkten, die durch Stäbe fester Länge verbunden sind. In jedem Schritt des Spiels:"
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
                "label": "Das Skelett"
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
                "label": "Ragdoll beim Wurf"
              }
            ]
          },
          "alt": "Zwei Bilder aus Ragdoll Ruckus. 1: Kuro mit seinem Skelett in Limettengrün darüber: 11 Gelenke (Kopf, Hals, Hüfte, Ellbogen, Hände, Knie, Füße), verbunden durch 10 Stäbe. 2: Juno wirft Ronin, und Nachbilder zeigen seinen schlaffen Körper, der durch die Luft purzelt.",
          "caption": "Die Kämpfer in Ragdoll Ruckus sind 11 Punkte und 10 Stäbe; bei einem Wurf oder K.O. werden sie zur vollen Ragdoll."
        },
        {
          "type": "ol",
          "items": [
            "**Jeden Punkt bewegen.** Jeder Punkt behält seine Geschwindigkeit, die Schwerkraft zieht ihn nach unten (das nennt man Verlet-Integration).",
            "**Die Stäbe korrigieren.** Punkte, die zu weit auseinander oder zu nah beieinander sind, werden mehrmals auf den richtigen Abstand geschoben, damit der Körper zusammenhält.",
            "**Mit der Welt kollidieren.** Punkte, die im Boden oder in einer Wand stecken, werden mit etwas Reibung wieder herausgeschoben.",
            "**Zeichnen.** Die Form der Figur wird um die Punkte herum gezeichnet."
          ]
        }
      ]
    },
    {
      "heading": "3. Eine kurze Geschichte",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Jahr",
            "Meilenstein"
          ],
          "rows": [
            [
              "1998",
              "Jurassic Park: Trespasser gilt oft als erstes Spiel mit Ragdoll-Physik"
            ],
            [
              "2000",
              "Hitman: Codename 47 nutzt Punkte und Stäbe mit Verlet-Integration"
            ],
            [
              "2001",
              "Thomas Jakobsen erklärt die Technik in seinem Vortrag „Advanced Character Physics“"
            ],
            [
              "2000er",
              "Physik-Engines machen Ragdolls zum Standard für K.O.s in Actionspielen"
            ],
            [
              "2008",
              "Animation und Physik werden gemischt: Figuren versuchen, ihren Sturz abzufangen („aktive Ragdolls“)"
            ],
            [
              "Heute",
              "Ganze Spiele drehen sich um wabbelige, lustige Ragdolls, vom Stickman-Kampf bis zum Partyspiel"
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
          "text": "[Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) mischt beide Arten von Bewegung:"
        },
        {
          "type": "ul",
          "items": [
            "**Kampfbewegungen sind gestellt.** Hände und Füße werden für jeden Schlag und Tritt platziert, Knie und Ellbogen automatisch berechnet, damit Angriffe schnell und gut lesbar sind.",
            "**Treffer sind Physik.** Rückstoß, Wandabpraller und Würfe schieben die Punkte, darum gleicht kein Sturz dem anderen.",
            "**K.O.s und Würfe sind volle Ragdoll.** Die 11 Punkte und 10 Stäbe werden 120-mal pro Sekunde mit fünf Durchgängen pro Schritt simuliert, bis der Körper liegen bleibt."
          ]
        }
      ]
    },
    {
      "heading": "5. Warum Ragdolls so lustig sind",
      "blocks": [
        {
          "type": "p",
          "text": "Ragdolls sind unberechenbar: Derselbe Treffer kann einen Körper Rad schlagen oder zusammenklappen lassen. Diese Überraschung plus übertriebener Rückstoß macht Stickman-Ragdoll-Spiele so beliebt. Probier es selbst: Wirf jemanden in [Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) gegen eine Wand."
        }
      ]
    }
  ],
  "faq": [
    [
      "Was bedeutet Ragdoll in Spielen?",
      "Eine Ragdoll ist eine Figur, deren Körper von einer Physiksimulation statt von einer Animation bewegt wird; beim Sturz oder K.O. wird sie schlaff und purzelt wie eine Stoffpuppe."
    ],
    [
      "Welches Spiel hatte zuerst Ragdoll-Physik?",
      "Ragdolls kamen Ende der 1990er: Ein Dinosaurier-Abenteuer von 1998 gilt oft als erstes, und ein Schleichspiel von 2000 machte die Methode mit Punkten und Stäben bekannt. Beide stehen in der Geschichtstabelle."
    ],
    [
      "Was ist eine aktive Ragdoll?",
      "Eine Ragdoll, die weiter von der Physik bewegt wird, aber auch selbst etwas tut, etwa das Gleichgewicht halten oder beim Fallen die Arme ausstrecken."
    ],
    [
      "Ist Ragdoll Ruckus kostenlos?",
      "Ja. Spiel kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Konto."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-a-parry",
    "what-is-drifting"
  ]
};

export default article;
