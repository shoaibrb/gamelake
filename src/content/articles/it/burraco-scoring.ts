import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "punteggio-burraco",
  "source": "burraco-scoring",
  "game": "burraco",
  "title": "Punteggio del Burraco: valore delle carte, bonus e penalità",
  "seoTitle": "Punteggio del Burraco: valori e bonus | GameLake",
  "description": "Punteggio del Burraco: valore delle carte, +200 burraco pulito, +100 sporco, +100 per la chiusura, -100 senza pozzetto e come sommare la mano.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**A Burraco segni il valore di tutte le carte nelle tue combinazioni, più i bonus, meno le carte rimaste in mano.** Le carte valgono: **asso 15, 2 20, jolly 30, dall'8 al re 10 e dal 3 al 7 cinque**. Un burraco pulito aggiunge **200**, uno sporco **100**, la chiusura **100**, e **perdi 100 se non hai mai preso il pozzetto**. Vince chi arriva per primo a 2005 (1005 nella partita veloce).",
  "sections": [
    {
      "heading": "Valore delle carte",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Carta",
            "Punti"
          ],
          "rows": [
            [
              "Jolly",
              "30"
            ],
            [
              "2",
              "20"
            ],
            [
              "Asso",
              "15"
            ],
            [
              "Re, donna, fante, 10, 9, 8",
              "10"
            ],
            [
              "7, 6, 5, 4, 3",
              "5"
            ]
          ],
          "caption": "Gli stessi valori contano a tuo favore in una combinazione e contro di te se restano in mano."
        }
      ]
    },
    {
      "heading": "Bonus e penalità",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Evento",
            "Punti"
          ],
          "rows": [
            [
              "Burraco pulito (7+ carte, senza matte)",
              "+200"
            ],
            [
              "Burraco sporco (7+ carte con una matta)",
              "+100"
            ],
            [
              "Chiusura (finire la smazzata)",
              "+100"
            ],
            [
              "Pozzetto mai preso",
              "−100"
            ],
            [
              "Ogni carta rimasta in mano",
              "− il suo valore"
            ]
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "4♥",
                  "5♥",
                  "6♥",
                  "7♥",
                  "8♥",
                  "9♥",
                  "10♥"
                ]
              }
            ]
          },
          "alt": "Una scala di sette carte di cuori, dal quattro al dieci.",
          "caption": "Un burraco pulito: 5+5+5+5+10+10+10 = 50 per le carte, più 200 = 250."
        }
      ]
    },
    {
      "heading": "Una smazzata calcolata",
      "blocks": [
        {
          "type": "p",
          "text": "Supponi di aver chiuso con un burraco pulito (250 come sopra), un tris di tre re (30) e un'altra combinazione 8♠ 9♠ 10♠ (30). Hai anche preso il pozzetto e non ti restano carte in mano."
        },
        {
          "type": "ul",
          "items": [
            "Carte nelle combinazioni: 50 + 30 + 30 = **110**",
            "Bonus burraco pulito: **+200**",
            "Chiusura: **+100**",
            "Totale: **410**"
          ]
        },
        {
          "type": "p",
          "text": "Il tuo avversario somma le sue combinazioni e i suoi bonus e poi sottrae ogni carta rimasta in mano. Una mano piena di figure e jolly può costargli parecchio."
        }
      ]
    },
    {
      "heading": "Vincere la partita",
      "blocks": [
        {
          "type": "p",
          "text": "I punteggi si sommano da una smazzata all'altra. La partita finisce quando qualcuno arriva a **2005** (o **1005** nella partita veloce); vince il punteggio più alto. Gioca a [Burraco](/it/giochi/burraco/) e leggi [come vincere a Burraco](/it/guide/come-vincere-a-burraco/) per fare punti più in fretta."
        }
      ]
    }
  ],
  "faq": [
    [
      "Quanto vale un burraco?",
      "Un burraco pulito dà +200 e uno sporco +100, oltre al valore delle sue carte."
    ],
    [
      "Quanto vale il jolly a Burraco?",
      "30 punti, la carta di maggior valore. Un 2 vale 20 e un asso 15."
    ],
    [
      "Cosa succede se non prendo mai il pozzetto?",
      "A fine smazzata perdi 100 punti."
    ],
    [
      "Le carte che ho in mano contano contro di me?",
      "Sì, al loro valore. Per questo conviene calare le carte alte prima che la smazzata finisca."
    ],
    [
      "A quanti punti si gioca?",
      "A 2005 per una partita completa, o a 1005 per una partita veloce."
    ]
  ],
  "related": [
    "how-to-play-burraco",
    "burraco-rules",
    "burraco-strategy"
  ]
};

export default article;
