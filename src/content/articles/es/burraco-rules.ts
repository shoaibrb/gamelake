import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "burraco-rules",
  "slug": "reglas-del-burraco",
  "game": "burraco",
  "title": "Reglas del Burraco: combinaciones, comodines, la pila y cómo cerrar",
  "seoTitle": "Reglas del Burraco: combinaciones y cierre | GameLake",
  "description": "Las reglas del Burraco para dos jugadores: el reparto, escaleras y tríos, jokers y 2, coger la pila de descartes, el pozzetto y cómo acaba una mano.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**El Burraco se juega con 108 cartas (dos barajas y cuatro jokers).** Cada jugador recibe 13 cartas y un pozzetto de 11. En tu turno robas o coges la pila de descartes, puedes bajar combinaciones y debes descartar. Las combinaciones son tríos del mismo valor o escaleras del mismo palo, **de al menos 3 cartas y con un comodín como máximo** (jokers y 2). Solo puedes cerrar después de coger tu pozzetto y con un burraco (7 o más cartas) en la mesa.",
  "sections": [
    {
      "heading": "El reparto",
      "blocks": [
        {
          "type": "p",
          "text": "Baraja juntas las dos barajas y los cuatro jokers. Reparte **13 cartas a cada jugador** y después dos montones separados de **11 cartas** (los pozzetti). Vuelve una carta boca arriba para empezar la pila de descartes. El resto forma el mazo. Empieza el jugador que no repartió."
        }
      ]
    },
    {
      "heading": "Un turno",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Roba** una carta del mazo, o coge toda la pila de descartes.",
            "**Baja** todas las combinaciones que quieras, o ninguna.",
            "**Descarta** exactamente una carta (salvo que fuera tu última carta y cierres)."
          ]
        },
        {
          "type": "p",
          "text": "Si se acaba el mazo y no se puede usar el descarte de arriba, la mano termina y se puntúa."
        }
      ]
    },
    {
      "heading": "Combinaciones válidas",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Combinación",
            "Regla",
            "Ejemplo"
          ],
          "rows": [
            [
              "Trío",
              "3 o más cartas del mismo valor, de cualquier palo",
              "7♠ 7♥ 7♦"
            ],
            [
              "Escalera",
              "3 o más cartas del mismo palo en orden; as bajo (A-2-3) o alto (Q-K-A), no los dos",
              "8♣ 9♣ 10♣ J♣"
            ],
            [
              "Comodín",
              "Un joker o un 2 puede sustituir a cualquier carta; solo uno por combinación",
              "9♥ 10♥ 2♠ Q♥"
            ]
          ],
          "caption": "Un 2 en su sitio natural dentro de una escalera de su propio palo es una carta normal."
        },
        {
          "type": "p",
          "text": "Puedes añadir cartas a tus propias combinaciones en cualquier momento de tu turno. No puedes añadir a las de tu rival. Una escalera puede crecer hasta 14 cartas."
        }
      ]
    },
    {
      "heading": "Coger la pila de descartes",
      "blocks": [
        {
          "type": "p",
          "text": "Puedes coger toda la pila **solo si su carta de arriba se puede usar de inmediato**: añadida a una combinación que ya tienes, o combinada con dos cartas de tu mano. Tienes que hacer esa combinación en el mismo turno. Si la carta de arriba es un comodín, tiene que acabar igualmente en una combinación legal."
        },
        {
          "type": "tip",
          "text": "Una pila grande son muchas cartas, pero cogerla le da a tu rival un descarte nuevo desde cero. Mira cuántas cartas ganas antes de llevártela."
        }
      ]
    },
    {
      "heading": "Burracos",
      "blocks": [
        {
          "type": "p",
          "text": "Una combinación de **7 o más cartas es un burraco**. Sin ningún comodín es un **burraco limpio**; con uno, es un **burraco sucio**. Mira la [puntuación del Burraco](/es/guias/puntuacion-burraco/) para ver los bonos."
        }
      ]
    },
    {
      "heading": "El pozzetto",
      "blocks": [
        {
          "type": "p",
          "text": "Cada bando tiene un pozzetto. La primera vez que te quedas sin cartas en la mano (al bajar o al descartar tu última carta), lo coges y sigues jugando. Si una mano termina y nunca cogiste tu pozzetto, pierdes **100 puntos**."
        }
      ]
    },
    {
      "heading": "Cerrar",
      "blocks": [
        {
          "type": "p",
          "text": "Para terminar la mano tienes que haber **cogido tu pozzetto** y tener **al menos un burraco** en la mesa. Baja o descarta tu última carta para cerrar. Mientras no tengas un burraco no puedes vaciar tu mano: el juego no te deja bajar ni descartar de forma que te quedes sin carta para tirar."
        },
        {
          "type": "p",
          "text": "Cuando termina la mano, cada uno puntúa sus combinaciones, suma los bonos y resta las cartas que le quedan en la mano. Gana quien llegue primero a la meta (2005, o 1005 en una partida rápida). Pruébalo contra Hops en [Burraco](/es/juegos/burraco/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántas cartas tiene la baraja del Burraco?",
      "108: dos barajas estándar de 52 cartas más cuatro jokers."
    ],
    [
      "¿Puede una combinación tener dos comodines?",
      "No. Cada combinación puede llevar como máximo un joker o un 2 haciendo de comodín."
    ],
    [
      "¿Puedo añadir cartas a las combinaciones de mi rival?",
      "No. En esta versión solo se añade a las combinaciones propias."
    ],
    [
      "¿Puede el as ser bajo y alto en la misma escalera?",
      "No. Una escalera puede usar el as bajo (A-2-3) o alto (Q-K-A), pero no puede dar la vuelta pasando por el rey."
    ],
    [
      "¿Cuándo termina una mano?",
      "Cuando un jugador cierra con un burraco y el pozzetto cogido, o cuando el mazo se acaba y no se puede usar el descarte de arriba."
    ]
  ],
  "related": [
    "how-to-play-burraco",
    "burraco-scoring",
    "burraco-strategy"
  ]
};

export default article;
