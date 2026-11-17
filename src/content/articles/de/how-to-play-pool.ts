import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-pool",
  "slug": "billard-regeln",
  "game": "pool",
  "title": "Billard-Regeln: So spielst du 8-Ball Pool",
  "seoTitle": "Billard-Regeln für Anfänger: 8-Ball erklärt | GameLake",
  "description": "Billard-Regeln für 8-Ball Pool: Aufbau, Anstoß, Volle und Halbe, die 8 ansagen, Weiße versenkt und alle Fouls, einfach erklärt mit Grafiken.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Beim 8-Ball Pool spielt ein Spieler die **Vollen (1–7)**, der andere die **Halben (9–15)**. Du bleibst am Tisch, solange du eine deiner eigenen Kugeln versenkst. Sind alle deine Kugeln weg, sagst du eine Tasche an und versenkst dort die **8** zum Sieg. Fällt die 8 zu früh, in die falsche Tasche oder mit einem Foul, hast du verloren.",
  "sections": [
    {
      "heading": "Das solltest du zuerst wissen",
      "blocks": [
        {
          "type": "p",
          "text": "Pool wird auf einem Tisch mit **sechs Taschen** gespielt: vier in den Ecken und zwei in der Mitte der langen Banden. Es gibt 15 nummerierte Objektkugeln und eine weiße **Spielkugel**, die einzige Kugel, die du mit dem Queue spielst. Die Kugeln 1 bis 7 sind einfarbig (Volle), 9 bis 15 haben einen Farbstreifen (Halbe), und die schwarze 8 entscheidet das Spiel."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "pool",
            "kitchen": true,
            "spots": true,
            "rack": [
              1,
              11,
              5,
              2,
              8,
              10,
              9,
              7,
              14,
              4,
              6,
              15,
              13,
              3,
              12
            ],
            "balls": [
              [
                0,
                18,
                25
              ]
            ],
            "labels": [
              {
                "x": 12.5,
                "y": 46,
                "text": "Kopffeld"
              },
              {
                "x": 25,
                "y": 4.5,
                "text": "Kopflinie"
              },
              {
                "x": 75,
                "y": 4.5,
                "text": "Fußpunkt"
              }
            ]
          },
          "alt": "Ein Pooltisch von oben: links das Kopffeld hinter der Kopflinie mit der weißen Kugel, rechts die 15 Kugeln im Dreieck auf dem Fußpunkt.",
          "caption": "Bereit zum Anstoß: Weiße im Kopffeld, Dreieck auf dem Fußpunkt."
        },
        {
          "type": "ul",
          "items": [
            "**Kopffeld**: das Tischende hinter der Kopflinie. Von hier stößt du an.",
            "**Fußpunkt**: hier liegt die vorderste Kugel des Dreiecks.",
            "[Spiel Billard online](/de/spiele/billard-spielen/) gegen Hops, zu zweit am selben Gerät oder gegen jemanden online und probier jede Regel aus."
          ]
        }
      ]
    },
    {
      "heading": "Der Anstoß",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Bau die Kugeln eng im Dreieck auf, die 8 in der Mitte der dritten Reihe, eine Volle und eine Halbe in den hinteren Ecken.",
            "Leg die Weiße irgendwo ins Kopffeld.",
            "Spiel die vorderste Kugel so hart und gerade, wie du sie kontrollieren kannst. Ein guter Anstoß verteilt die Kugeln und versenkt oft eine."
          ]
        },
        {
          "type": "p",
          "text": "Versenkst du beim Anstoß eine Kugel, bleibst du am Tisch. **Nach dem Anstoß ist der Tisch noch offen**: Eine Volle beim Anstoß macht dich noch nicht zum Spieler der Vollen. Fällt die 8 beim Anstoß, kommt sie zurück auf den Fußpunkt und es geht weiter."
        }
      ]
    },
    {
      "heading": "Volle oder Halbe: deine Gruppe",
      "blocks": [
        {
          "type": "p",
          "text": "Solange der Tisch offen ist, darfst du jede Kugel anspielen. **Die erste Kugel, die du nach dem Anstoß korrekt versenkst, bestimmt deine Gruppe**: Versenkst du die 3, hast du die Vollen, dein Gegner die Halben. Danach musst du bei jedem Stoß zuerst eine eigene Kugel treffen."
        },
        {
          "type": "table",
          "head": [
            "Gruppe",
            "Kugeln"
          ],
          "rows": [
            [
              "Volle",
              "1, 2, 3, 4, 5, 6, 7"
            ],
            [
              "Halbe",
              "9, 10, 11, 12, 13, 14, 15"
            ],
            [
              "Keiner",
              "8, die letzte Kugel für den, der zuerst seine Gruppe abräumt"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Wer ist dran?",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Versenkst du ohne Foul eine eigene Kugel, **spielst du weiter**.",
            "Triffst du nichts oder versenkst nur eine gegnerische Kugel, **ist der andere dran**.",
            "Fällt eine gegnerische Kugel zusammen mit einer eigenen, zählt das: Du spielst weiter, und seine Kugel bleibt drin."
          ]
        }
      ]
    },
    {
      "heading": "Fouls und Ball in der Hand",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Foul beendet deine Aufnahme, und dein Gegner bekommt **Ball in der Hand**: Er darf die Weiße vor seinem Stoß überall auf den Tisch legen. Fouls sind:"
        },
        {
          "type": "table",
          "head": [
            "Foul",
            "Was passiert ist"
          ],
          "rows": [
            [
              "Weiße versenkt",
              "Die Spielkugel ist in eine Tasche gefallen."
            ],
            [
              "Keine Kugel getroffen",
              "Die Weiße hat keine Objektkugel berührt."
            ],
            [
              "Falsche Kugel zuerst",
              "Die erste getroffene Kugel war keine eigene (oder die 8, bevor deine Gruppe weg ist)."
            ],
            [
              "Keine Bande",
              "Nichts versenkt, und nach dem Kontakt hat keine Kugel eine Bande berührt."
            ],
            [
              "Vom Tisch",
              "Eine Kugel ist vom Tisch gesprungen."
            ]
          ]
        },
        {
          "type": "tip",
          "text": "**Weiße versenkt** ist bei einem normalen Stoß nur ein Foul (Ball in der Hand für den Gegner). Beim Stoß, der die 8 versenkt, verlierst du damit das Spiel."
        }
      ]
    },
    {
      "heading": "Gewinnen mit der 8",
      "blocks": [
        {
          "type": "p",
          "text": "Sind alle sieben deiner Kugeln weg, gehört dir die 8. **Sag die Tasche an**, auf die du zielst, und versenk die 8 dort, um zu gewinnen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "pool",
            "balls": [
              [
                0,
                58,
                32
              ],
              [
                8,
                80,
                14
              ],
              [
                11,
                30,
                40
              ],
              [
                14,
                42,
                10
              ]
            ],
            "lines": [
              {
                "from": [
                  58,
                  32
                ],
                "to": [
                  78.2,
                  15.2
                ],
                "ghost": true
              },
              {
                "from": [
                  81.5,
                  12.8
                ],
                "to": [
                  98,
                  1.5
                ]
              }
            ],
            "pocket": 2
          },
          "alt": "Die Weiße zielt auf die 8, die in die markierte Ecktasche oben rechts läuft; zwei Halbe liegen noch auf dem Tisch.",
          "caption": "Tasche ansagen, dann die 8 dort versenken."
        },
        {
          "type": "p",
          "text": "Du **verlierst**, wenn du:"
        },
        {
          "type": "ul",
          "items": [
            "die 8 versenkst, bevor deine Gruppe abgeräumt ist,",
            "die 8 in eine nicht angesagte Tasche spielst,",
            "beim Stoß auf die 8 die Weiße versenkst oder ein anderes Foul machst."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Was passiert, wenn die Weiße mit der 8 fällt?",
      "Du verlierst. Ein Foul beim Stoß, der die 8 versenkt, zählt als Niederlage, auch wenn die 8 in die richtige Tasche ging."
    ],
    [
      "Darf die 8 beim Anstoß fallen?",
      "Ja. Sie kommt zurück auf den Fußpunkt und das Spiel geht weiter."
    ],
    [
      "Muss man jeden Stoß ansagen?",
      "Im lockeren Spiel und online, auch auf GameLake, sagst du nur die Tasche für die 8 an. Manche Ligen verlangen Ansagen bei jeder Kugel."
    ],
    [
      "Was heißt offener Tisch?",
      "Noch hat niemand eine Gruppe, du darfst Volle oder Halbe zuerst anspielen. Der Tisch bleibt nach dem Anstoß offen, bis jemand korrekt eine Kugel versenkt."
    ],
    [
      "Was ist Ball in der Hand?",
      "Nach einem Foul darf der Gegner die Weiße vor seinem Stoß überall auf den Tisch legen."
    ]
  ],
  "related": [
    "how-to-rack-pool-balls",
    "air-hockey-tips",
    "how-to-play-dominoes"
  ]
};

export default article;
