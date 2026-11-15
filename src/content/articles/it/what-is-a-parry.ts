import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "what-is-a-parry",
  "slug": "cos-e-il-parry",
  "game": "stickragdoll",
  "title": "Cos'è il parry? Parare e deviare nei giochi di combattimento",
  "seoTitle": "Cos'è il parry? Parata o deviazione | GameLake",
  "description": "Il parry è una difesa al momento esatto che ferma il colpo e lascia scoperto l'attaccante. Come funziona, parata o parry e perché la presa vince.",
  "answer": "Il **parry** (deviazione) è una difesa perfettamente sincronizzata: invece di incassare il colpo come con una parata, lo prendi al momento giusto, l'attacco viene deviato e **l'attaccante resta scoperto**. In [Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/) devii **toccando indietro proprio quando arriva il colpo**; tenere indietro è una parata normale.",
  "published": "2026-11-15",
  "updated": "2026-11-15",
  "sections": [
    {
      "heading": "1. Parata o parry",
      "blocks": [
        {
          "type": "p",
          "text": "Entrambi fermano il danno. La differenza è il tempismo e cosa succede dopo:"
        },
        {
          "type": "table",
          "head": [
            "",
            "Parata",
            "Parry"
          ],
          "rows": [
            [
              "Come",
              "Tieni indietro prima del colpo",
              "Tocca indietro quando arriva il colpo"
            ],
            [
              "Tempismo",
              "Facile: in qualsiasi momento prima",
              "Difficile: una finestra breve"
            ],
            [
              "Danno",
              "Quasi nessuno",
              "Nessuno"
            ],
            [
              "Dopo",
              "Siete di nuovo pronti tutti e due",
              "L'attaccante è stordito: rispondi"
            ],
            [
              "Rischio",
              "Una presa la supera",
              "Se sbagli il tempo, prendi il colpo"
            ]
          ]
        }
      ]
    },
    {
      "heading": "2. Come parare e deviare in Ragdoll Ruckus",
      "blocks": [
        {
          "type": "p",
          "text": "La difesa funziona allo stesso modo per tutti i lottatori. Ecco Syla contro Volt:"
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
                "label": "Indietro: parata"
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
                "label": "Tocco sul colpo: parry"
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
                "label": "Abbassato + indietro"
              }
            ]
          },
          "alt": "Tre immagini dal gioco. Syla para in piedi il pugno di Volt; poi tocca indietro proprio quando arriva e compare DEVIATO! mentre Volt barcolla; poi si abbassa e para il suo calcio basso.",
          "caption": "Parata, deviazione e parata bassa, con le mosse del gioco."
        },
        {
          "type": "ol",
          "items": [
            "**Parata:** tieni indietro, lontano dall'avversario, prima che arrivi il colpo. Sul telefono spingi indietro lo stick.",
            "**Parry:** lascia e tocca indietro proprio quando arriva il colpo. Guarda l'inizio del movimento, non la fine.",
            "**Parata bassa:** abbassati e tieni indietro. In piedi non fermi né i calci bassi né gli sgambetti.",
            "**Punisci:** dopo un parry è stordito per un attimo, quindi rispondi subito con una serie di pugni o un lancio."
          ]
        }
      ]
    },
    {
      "heading": "3. Perché la presa batte la parata",
      "blocks": [
        {
          "type": "p",
          "text": "Una presa supera sia la parata sia il parry, quindi parare sempre è una trappola. Se ti afferrano, premi Afferra in fretta per liberarti. Se l'avversario para di continuo, afferralo tu."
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
                "label": "Afferra"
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
                "label": "Proiezione"
              }
            ]
          },
          "alt": "Due immagini dal gioco. Juno afferra Ronin mentre para e lo tiene in una presa al collo; poi lo proietta e lui vola via rotolando.",
          "caption": "La presa batte la parata: presa al collo, poi proiezione."
        }
      ]
    },
    {
      "heading": "4. Consigli per il parry",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Impara l'ultimo colpo.** Le serie finiscono con un colpo grosso e lento (il montante, il calcio girato). Para i colpi veloci iniziali e devia quello.",
            "**Non tirare a indovinare.** Troppo presto è solo una parata breve; troppo tardi prendi il colpo.",
            "**Anche il metallo devia.** Con una padella in mano, un colpo al momento giusto fa CLANG! e allontana l'attacco.",
            "**Oggetti lanciati.** Un ombrello aperto ferma tutto quello che ti tirano."
          ]
        },
        {
          "type": "tip",
          "text": "Attiva i **Consigli del coach** in [Ragdoll Ruckus](/it/giochi/gioco-di-combattimento-stickman/) e un consiglio sul combattimento ti dice quando parare e quando fare lo sgambetto o afferrare."
        }
      ]
    }
  ],
  "faq": [
    [
      "Cosa vuol dire parry nei giochi di combattimento?",
      "Il parry è una difesa al momento esatto che devia un attacco e lascia l'attaccante scoperto per un attimo, pronto per il contrattacco. È più rischioso della parata ma premia il buon tempismo."
    ],
    [
      "Che differenza c'è tra parata e parry?",
      "La parata si tiene prima del colpo e ferma quasi tutto il danno; il parry si fa nell'istante del colpo, ferma tutto e stordisce l'attaccante."
    ],
    [
      "Si può deviare tutto?",
      "In Ragdoll Ruckus puoi deviare pugni, calci e colpi d'arma, ma non le prese. Gli attacchi bassi si parano o deviano da abbassati."
    ],
    [
      "Il parry è uguale al contrattacco?",
      "Non proprio. Il parry devia l'attacco; il contrattacco è il colpo che dai dopo, mentre l'avversario è scoperto."
    ]
  ],
  "related": [
    "ragdoll-fight-tips",
    "what-is-ragdoll-physics",
    "ping-pong-tips"
  ]
};

export default article;
