import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "burraco-scoring",
  "slug": "puntuacion-burraco",
  "game": "burraco",
  "title": "Puntuación del Burraco: valor de las cartas, bonos y penalizaciones",
  "seoTitle": "Puntuación del Burraco: cartas y bonos | GameLake",
  "description": "Cómo se puntúa el Burraco: valor de las cartas, +200 por burraco limpio, +100 por sucio, +100 por cerrar, −100 si no coges el pozzetto y el total.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**En el Burraco sumas el valor de todas las cartas de tus combinaciones, más los bonos, menos las cartas que te quedan en la mano.** Las cartas valen **As 15, 2 20, joker 30, de 8 a Rey 10 y de 3 a 7 cinco**. Un burraco limpio suma **200**, uno sucio **100**, cerrar **100**, y pierdes **100 si nunca cogiste tu pozzetto**. Gana quien llegue primero a 2005 (1005 en una partida rápida).",
  "sections": [
    {
      "heading": "Valor de las cartas",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Carta",
            "Puntos"
          ],
          "rows": [
            [
              "Joker",
              "30"
            ],
            [
              "2",
              "20"
            ],
            [
              "As",
              "15"
            ],
            [
              "Rey, Reina, Jota, 10, 9, 8",
              "10"
            ],
            [
              "7, 6, 5, 4, 3",
              "5"
            ]
          ],
          "caption": "Los mismos valores cuentan a tu favor en una combinación y en tu contra en la mano."
        }
      ]
    },
    {
      "heading": "Bonos y penalizaciones",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Suceso",
            "Puntos"
          ],
          "rows": [
            [
              "Burraco limpio (7+ cartas, sin comodín)",
              "+200"
            ],
            [
              "Burraco sucio (7+ cartas con comodín)",
              "+100"
            ],
            [
              "Cerrar (terminar la mano)",
              "+100"
            ],
            [
              "No haber cogido tu pozzetto",
              "−100"
            ],
            [
              "Cada carta que queda en tu mano",
              "− su valor"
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
          "alt": "Una escalera de siete corazones, del cuatro al diez.",
          "caption": "Un burraco limpio: 5+5+5+5+10+10+10 = 50 por las cartas, más 200 = 250."
        }
      ]
    },
    {
      "heading": "Una mano calculada",
      "blocks": [
        {
          "type": "p",
          "text": "Supón que cerraste con un burraco limpio (250 como arriba), un trío de tres reyes (30) y una combinación extra de 8♠ 9♠ 10♠ (30). Además cogiste tu pozzetto y no te quedan cartas."
        },
        {
          "type": "ul",
          "items": [
            "Cartas en combinaciones: 50 + 30 + 30 = **110**",
            "Bono de burraco limpio: **+200**",
            "Cerrar: **+100**",
            "Total: **410**"
          ]
        },
        {
          "type": "p",
          "text": "Tu rival suma sus propias combinaciones y bonos y después resta cada carta que aún tenga en la mano. Una mano llena de figuras y jokers puede costarle muchos puntos."
        }
      ]
    },
    {
      "heading": "Ganar la partida",
      "blocks": [
        {
          "type": "p",
          "text": "Las puntuaciones se acumulan de mano en mano. La partida termina cuando alguien llega a **2005** (o **1005** en la partida rápida); gana quien tenga más puntos. Juégalo en [Burraco](/es/juegos/burraco/) y mira [cómo ganar al Burraco](/es/guias/como-ganar-al-burraco/) para sumar puntos más deprisa."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuánto vale un burraco?",
      "Un burraco limpio da +200 y uno sucio +100, además del valor de sus cartas."
    ],
    [
      "¿Cuánto vale un joker en el Burraco?",
      "30 puntos, la carta de más valor. Un 2 vale 20 y un as 15."
    ],
    [
      "¿Qué pasa si nunca cojo el pozzetto?",
      "Pierdes 100 puntos al final de la mano."
    ],
    [
      "¿Cuentan en mi contra las cartas de la mano?",
      "Sí, por su valor. Por eso conviene bajar las cartas altas antes de que termine la mano."
    ],
    [
      "¿A cuántos puntos se juega?",
      "A 2005 en una partida completa, o a 1005 en una partida rápida."
    ]
  ],
  "related": [
    "how-to-play-burraco",
    "burraco-rules",
    "burraco-strategy"
  ]
};

export default article;
