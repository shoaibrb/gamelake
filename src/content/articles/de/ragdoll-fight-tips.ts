import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "ragdoll-fight-tips",
  "slug": "ragdoll-kampf-tipps",
  "game": "stickragdoll",
  "title": "Ragdoll-Kampf-Tipps: So gewinnst du Stickman-Ragdoll-Kämpfe",
  "seoTitle": "Ragdoll-Kampf-Tipps: Stickman-Kämpfe gewinnen | GameLake",
  "description": "So gewinnst du Ragdoll-Kämpfe: blocken und parieren, Blocker greifen, Schläge mit Hochwürfen verbinden, Waffen nutzen, Spezial aufsparen. Mit Bildern.",
  "answer": "Um einen Ragdoll-Kampf zu gewinnen, **erst blocken, dann zurückschlagen**: Halt zurück, um zu blocken, tipp genau beim Treffer zurück, um zu parieren, und bestraf dann. **Greif jeden, der nur blockt**, verbinde Schläge mit einem Hochwurf, um in der Luft weiterzuschlagen, und **heb dir dein Spezial** für eine Lücke auf. In [Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) gewinnst du den Kampf mit 2 Runden.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Wie man einen Ragdoll-Kampf gewinnt",
      "blocks": [
        {
          "type": "p",
          "text": "Jeder Kampf in [Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) geht über bis zu 3 Runden. Eine Runde gewinnst du per K.O. oder mit mehr Leben, wenn die 60 Sekunden um sind. Drei Leisten zählen:"
        },
        {
          "type": "ul",
          "items": [
            "**Leben.** Jeder saubere Treffer kostet etwas; geblockte Treffer fast nichts.",
            "**Chi.** Füllt sich, wenn du triffst und getroffen wirst. Leuchtet die Leiste, ist dein Spezial bereit (Samons Snack braucht zwei Balken).",
            "**Runden.** Zwei Runden gewinnen den Kampf; liegst du kurz vor Schluss klar vorn, schütz den Vorsprung: block und lass die Zeit laufen."
          ]
        }
      ]
    },
    {
      "heading": "2. Combos: Schlag, Hochwurf, Jonglieren",
      "blocks": [
        {
          "type": "p",
          "text": "Mehrmals Schlag ergibt Jab, Jab, Gerade und Aufwärtshaken; der Haken hebt ihn aus. Tritt beendet jede Kette mit einem Drehtritt, der ihn von der Wand abprallen lässt. Hoch schleudert ihn nach oben, du springst hinterher und schlägst in der Luft weiter."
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
                "label": "Schlag ×4"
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
                "label": "Hoch"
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
                "label": "Hinterherspringen"
              }
            ]
          },
          "alt": "Drei Bilder aus dem Spiel. 1: Script schlägt viermal hintereinander, Nachbilder zeigen jeden Schritt, Trickster taumelt zurück. 2: Scripts Hochwurf schleudert Trickster in die Luft. 3: Script springt hinterher, um ihn in der Luft noch mal zu treffen.",
          "caption": "Ein einfacher Combo: Schlag, Schlag, Schlag, Hoch, dann hinterherspringen und weiterschlagen."
        },
        {
          "type": "ul",
          "items": [
            "**Fang mit einem Jab an.** Er ist der schnellste Schlag, und die Kette läuft weiter, solange du Schlag drückst.",
            "**Beende mit Tritt nahe der Wand.** Der Drehtritt lässt ihn abprallen und zu dir zurückfliegen.",
            "**Wirf ihn hoch, wenn er nah und benommen ist.** In der Luft kann er nicht blocken, jeder Treffer sitzt."
          ]
        }
      ]
    },
    {
      "heading": "3. Blocken, parieren und tief blocken",
      "blocks": [
        {
          "type": "p",
          "text": "Halt zurück (vom Gegner weg), um zu blocken. Tippst du genau beim Treffer zurück, **parierst** du ihn: Er ist benommen und offen. Duck dich und halt zurück, um tiefe Tritte zu blocken; im Stehen gehen sie durch."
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
                "label": "Zurück: Block"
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
                "label": "Tipp beim Treffer: Parry"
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
                "label": "Ducken + zurück"
              }
            ]
          },
          "alt": "Drei Bilder aus dem Spiel. Syla blockt Volts Schlag im Stehen; dann tippt sie genau beim Treffer zurück und PARIERT! erscheint, während Volt taumelt; dann duckt sie sich und blockt seinen tiefen Tritt.",
          "caption": "Block, Parry und tiefer Block, mit den Moves aus dem Spiel."
        },
        {
          "type": "tip",
          "text": "Fast jede Kette endet mit einem großen, langsamen Treffer, den man kommen sieht. Block die ersten Treffer, parier den letzten und schlag zurück, solange er benommen ist."
        }
      ]
    },
    {
      "heading": "4. Greif den, der zu viel blockt",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Griff geht durch jeden Block. Komm nah ran und drück Greifen: Schwitzkasten, Knie, dann Wurf in deine Blickrichtung. Wirst du gepackt, drück schnell Greifen, um dich zu befreien. Der Griff braucht aber einen Moment: Versuch ihn nicht gegen jemanden, der gerade zuschlägt."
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
                "label": "Greifen"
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
                "label": "Wurf"
              }
            ]
          },
          "alt": "Zwei Bilder aus dem Spiel. Juno packt Ronin, während er blockt, und nimmt ihn in den Schwitzkasten; dann wirft sie ihn und er fliegt purzelnd davon.",
          "caption": "Griff schlägt Block: Schwitzkasten, dann Wurf."
        }
      ]
    },
    {
      "heading": "5. Nutz die Waffen",
      "blocks": [
        {
          "type": "p",
          "text": "Sind Waffen an, fällt ab und zu eine auf den Schauplatz. Stell dich drauf und drück Greifen zum Aufheben, Schlag oder Tritt zum Zuschlagen und noch mal Greifen zum Werfen. Jede geht nach ein paar Treffern kaputt, also wirf sie, wenn sie fast hin ist."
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
                "label": "Schläger"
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
                "label": "Pfanne"
              }
            ]
          },
          "alt": "Zwei Bilder aus dem Spiel am Blutmondtor. Ronin schlägt mit einem Baseballschläger nach Script; Script trifft Volt mit einer Pfanne und BONK! erscheint.",
          "caption": "Waffen treffen härter als Fäuste, nutzen sich aber ab."
        },
        {
          "type": "table",
          "head": [
            "Waffe",
            "Wofür sie gut ist"
          ],
          "rows": [
            [
              "Baseballschläger",
              "Mit Tritt ein Home Run, der ihn von der Wand abprallen lässt"
            ],
            [
              "Pfanne",
              "Macht ihn schwindlig; eine Metallpfanne kann auch parieren"
            ],
            [
              "Nunchakus",
              "Sehr schnelle, kleine Treffer"
            ],
            [
              "Gummihuhn",
              "Tut kaum weh, schleudert ihn aber weg"
            ],
            [
              "Klappstuhl",
              "Ein riesiger Treffer, dann ist er kaputt"
            ],
            [
              "Banane",
              "Beim Zuschlagen lässt du die Schale vor ihm fallen, damit er ausrutscht (Samon isst sie einfach)"
            ],
            [
              "Leithütchen",
              "Bonk, und es kann auf seinem Kopf landen (Hinterhof)"
            ],
            [
              "Schirm",
              "Aufgespannt hält er Geworfenes ab und lässt dich langsam fallen (Hinterhof)"
            ],
            [
              "Rechen",
              "Große Reichweite; wer auf einen am Boden tritt, kriegt eins ab (Teehaus)"
            ]
          ]
        }
      ]
    },
    {
      "heading": "6. Kenn das Spezial deines Kämpfers",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Kämpfer",
            "Spezial",
            "So setzt du es ein"
          ],
          "rows": [
            [
              "Script",
              "Lag-Spitze",
              "Friert ein, teleportiert, der Schnitt kommt zu spät: aus der Nähe einsetzen"
            ],
            [
              "Trickster",
              "Huttrick",
              "Der Hut schrumpft den Gegner, und geschrumpft kann er nicht angreifen"
            ],
            [
              "Syla",
              "Innerer Frieden",
              "Heilt Syla und zwingt den anderen, sich hinzusetzen"
            ],
            [
              "Samon",
              "Snackpause",
              "Heilt beim Essen; wer ihn beim Snacken trifft, kassiert einen Bauchstoß mit doppeltem Schaden"
            ],
            [
              "Kuro",
              "Verschwindenummer",
              "Ein langer, alberner Zauber-Combo"
            ],
            [
              "Volt",
              "Donnerruf",
              "Drei Blitze schlagen ein, wo du standest: bleib in Bewegung"
            ],
            [
              "Ronin",
              "Donnerhand",
              "Ein gewaltiger Handballenstoß"
            ],
            [
              "Juno",
              "Steigender Fang",
              "Ein schneller, steigender Aufwärtshaken"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Üb mit **Trainer-Tipps**: Ein Tipp im Kampf sagt dir, wann du blocken, fegen, greifen oder dein Spezial einsetzen sollst. Dann [spiel Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) auf Leicht, Mittel oder Schwer oder kämpf online gegen Freunde."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie gewinnt man Ragdoll-Kampfspiele?",
      "Erst blocken, dann zurückschlagen, wenn der Gegner danebenhaut oder stoppt. Blocker greifen, Schläge mit Hochwürfen verbinden und das Spezial für eine klare Lücke aufheben. In Ragdoll Ruckus gewinnst du mit 2 Runden."
    ],
    [
      "Wie macht man Combos in Ragdoll Ruckus?",
      "Drück mehrmals Schlag für eine Viererkette, die mit einem Aufwärtshaken endet, beende Ketten mit Tritt, damit er von der Wand abprallt, oder nutz Hoch und spring hinterher, um ihn in der Luft zu jonglieren."
    ],
    [
      "Warum kann ich nach Tricksters Hut nicht angreifen?",
      "Der Huttrick schrumpft dich für ein paar Sekunden, und ein geschrumpfter Kämpfer hat zu viel Angst zum Angreifen. Lauf weg und block, bis du wieder groß bist."
    ],
    [
      "Wie pariert man?",
      "Tipp genau beim Treffer zurück (vom Gegner weg). Halten blockt; ein gut getimter Tipp pariert und macht den Gegner benommen."
    ],
    [
      "Kann ich Ragdoll-Kämpfe mit Freunden spielen?",
      "Ja. Wähl in Ragdoll Ruckus Online, dann Mit Freunden spielen und schick den Link, oder Schnelles Spiel, um gegen jemanden zu kämpfen, der gerade sucht."
    ]
  ],
  "related": [
    "what-is-a-parry",
    "what-is-ragdoll-physics",
    "air-hockey-tips"
  ]
};

export default article;
