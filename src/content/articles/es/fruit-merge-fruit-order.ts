import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "orden-frutas-juego-sandia",
  "game": "fruitmerge",
  "title": "Orden de las frutas en el juego de la sandía: las 11 frutas",
  "seoTitle": "Orden de las frutas del juego de la sandía | GameLake",
  "description": "El orden de las frutas en el juego de la sandía, de la cereza a la sandía, con los puntos de cada fusión y qué frutas puedes soltar.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "El orden de las frutas en el juego de la sandía de GameLake, de la más pequeña a la más grande, es: **cereza, fresa, uva, limón, naranja, manzana, pera, melocotón, piña, melón y sandía**. Dos frutas iguales se fusionan en la siguiente. Solo sueltas las cinco primeras (de la cereza a la naranja); todo lo más grande sale de fusionar.",
  "sections": [
    {
      "heading": "Las 11 frutas en orden",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Las once frutas en fila, numeradas del 1 al 11, de la cereza a la sandía.",
          "caption": "1 cereza → 11 sandía."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Fruta",
            "Puntos al formarla"
          ],
          "rows": [
            [
              "1",
              "Cereza",
              "1 (se suelta)"
            ],
            [
              "2",
              "Fresa",
              "3"
            ],
            [
              "3",
              "Uva",
              "6"
            ],
            [
              "4",
              "Limón",
              "10"
            ],
            [
              "5",
              "Naranja",
              "15"
            ],
            [
              "6",
              "Manzana",
              "21"
            ],
            [
              "7",
              "Pera",
              "28"
            ],
            [
              "8",
              "Melocotón",
              "36"
            ],
            [
              "9",
              "Piña",
              "45"
            ],
            [
              "10",
              "Melón",
              "55"
            ],
            [
              "11",
              "Sandía",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Qué frutas caen en la caja",
      "blocks": [
        {
          "type": "p",
          "text": "La fruta que sueltas siempre es una de las **cinco más pequeñas**: cereza, fresa, uva, limón o naranja (las pequeñas salen más a menudo). La manzana y todas las de arriba solo aparecen al fusionar."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "Las cinco frutas que puedes soltar: cereza, fresa, uva, limón y naranja.",
          "caption": "Las cinco frutas que pueden caer."
        }
      ]
    },
    {
      "heading": "¿Cuántas fusiones hacen una sandía?",
      "blocks": [
        {
          "type": "p",
          "text": "Cada fruta son dos de la anterior, así que una sandía son **2 melones**, 4 piñas, 8 melocotones… **1024 cerezas**. Por eso los [trucos para conseguir la sandía](/es/guias/juego-de-la-sandia-trucos/) consisten en mantener una cadena ordenada."
        }
      ]
    },
    {
      "heading": "Otras versiones, otras frutas",
      "blocks": [
        {
          "type": "p",
          "text": "La idea viene de un juego chino de navegador y se hizo famosa como el japonés **Suika Game**, cuyo orden tiene un dekopon (un cítrico) y un caqui donde GameLake tiene el limón y la naranja. La regla es la misma en todas las versiones: dos iguales forman la siguiente. Juega gratis a la versión de GameLake, el [Juego de la Sandía](/es/juegos/juego-de-la-sandia/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Qué viene después del melocotón?",
      "La piña, luego el melón y luego la sandía."
    ],
    [
      "¿Cuál es la fruta más grande del juego de la sandía?",
      "La sandía, la número 11. Dos sandías que se tocan explotan y salen de la caja en lugar de crecer."
    ],
    [
      "¿Qué frutas puedes soltar?",
      "Solo cereza, fresa, uva, limón y naranja."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
