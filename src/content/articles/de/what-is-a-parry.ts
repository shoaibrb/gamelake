import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "was-ist-ein-parry",
  "game": "stickragdoll",
  "title": "Was ist ein Parry? Blocken und Parieren in Kampfspielen",
  "seoTitle": "Was ist ein Parry? Blocken oder Parieren | GameLake",
  "description": "Ein Parry ist eine perfekt getimte Abwehr, die den Treffer stoppt und den Angreifer offen lässt. So funktioniert's, Block oder Parry, tiefer Block, Griffe.",
  "answer": "Ein **Parry** ist eine perfekt getimte Abwehr: Statt den Treffer wie beim Block nur abzufangen, triffst du genau den richtigen Moment, der Angriff wird abgelenkt und **der Angreifer steht offen da**. In [Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) parierst du, indem du **genau beim Treffer zurück tippst**; Zurückhalten ist ein normaler Block.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Block oder Parry",
      "blocks": [
        {
          "type": "p",
          "text": "Beide stoppen den Schaden. Der Unterschied liegt im Timing und darin, was danach passiert:"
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
              "Wie",
              "Vor dem Treffer zurückhalten",
              "Genau beim Treffer zurück tippen"
            ],
            [
              "Timing",
              "Leicht: jederzeit vorher",
              "Schwer: ein kurzes Fenster"
            ],
            [
              "Schaden",
              "Fast keiner",
              "Keiner"
            ],
            [
              "Danach",
              "Beide sind wieder bereit",
              "Der Angreifer ist benommen: schlag zurück"
            ],
            [
              "Risiko",
              "Ein Griff geht durch",
              "Falsch getimt, kassierst du den Treffer"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Blocken und Parieren in Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "Die Abwehr funktioniert bei allen Kämpfern gleich. Hier Syla gegen Volt:"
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
          "type": "ol",
          "items": [
            "**Block:** Halt zurück, vom Gegner weg, bevor der Treffer kommt. Am Handy den Stick nach hinten drücken.",
            "**Parry:** loslassen und genau beim Treffer zurück tippen. Achte auf den Anfang der Bewegung, nicht aufs Ende.",
            "**Tiefer Block:** duck dich und halt zurück. Im Stehen hältst du weder tiefe Tritte noch Feger auf.",
            "**Bestrafen:** Nach einem Parry ist er kurz benommen, also schlag sofort zurück: eine Schlagkette oder ein Hochwurf."
          ]
        }
      ]
    },
    {
      "heading": "3. Warum Griffe Blocks schlagen",
      "blocks": [
        {
          "type": "p",
          "text": "Ein Griff geht durch Block und Parry, also ist Dauerblocken eine Falle. Wirst du gepackt, drück schnell Greifen, um dich zu befreien. Blockt dein Gegner nur noch, pack du ihn."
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
      "heading": "4. Tipps fürs Parieren",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Lern den letzten Treffer.** Ketten enden mit einem großen, langsamen Treffer (Aufwärtshaken, Drehtritt). Block die schnellen am Anfang und parier den.",
            "**Rate nicht.** Zu früh getippt ist nur ein kurzer Block, zu spät kassierst du den Treffer.",
            "**Metall pariert auch.** Mit einer Pfanne in der Hand macht ein gut getimter Schlag KLONG! und lenkt den Angriff ab.",
            "**Geworfenes.** Ein aufgespannter Schirm hält alles ab, was nach dir geworfen wird."
          ]
        },
        {
          "type": "tip",
          "text": "Schalte in [Ragdoll Ruckus](/de/spiele/stickman-kampfspiel/) die **Trainer-Tipps** ein, und ein Tipp im Kampf sagt dir, wann du blocken und wann du fegen oder greifen sollst."
        }
      ]
    }
  ],
  "faq": [
    [
      "Was bedeutet Parry in Kampfspielen?",
      "Ein Parry ist eine genau getimte Abwehr, die einen Angriff ablenkt und den Angreifer kurz für einen Konter offen lässt. Riskanter als ein Block, belohnt aber gutes Timing."
    ],
    [
      "Was ist der Unterschied zwischen Block und Parry?",
      "Ein Block wird vor dem Treffer gehalten und stoppt fast allen Schaden; ein Parry kommt genau im Moment des Treffers, stoppt alles und macht den Angreifer benommen."
    ],
    [
      "Kann man alles parieren?",
      "In Ragdoll Ruckus kannst du Schläge, Tritte und Waffenschläge parieren, aber keine Griffe. Tiefe Angriffe blockst oder parierst du geduckt."
    ],
    [
      "Ist ein Parry dasselbe wie ein Konter?",
      "Nicht ganz. Der Parry lenkt den Angriff ab; der Konter ist der Treffer, den du danach landest, solange er offen ist."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
