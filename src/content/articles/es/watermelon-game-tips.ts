import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "watermelon-game-tips",
  "slug": "juego-de-la-sandia-trucos",
  "game": "fruitmerge",
  "title": "Trucos para el juego de la sandía: cómo conseguir la sandía",
  "seoTitle": "Juego de la sandía: trucos para conseguirla | GameLake",
  "description": "Trucos para el juego de la sandía: la fruta grande en una esquina, una cadena de mayor a menor, nunca entierres fruta pequeña y mira la siguiente.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Para conseguir la sandía, **deja tu fruta más grande en una esquina de abajo**, coloca las demás **de mayor a menor** a su lado y **nunca sueltes una fruta pequeña donde una grande la vaya a tapar**. Mira la fruta **Siguiente** y suelta cada una **sobre su gemela** o en el hueco más bajo, para que las fusiones ocurran a lo largo de tu cadena y no arriba de la caja.",
  "sections": [
    {
      "heading": "Cómo funciona el juego de la sandía",
      "blocks": [
        {
          "type": "p",
          "text": "Sueltas fruta en una caja. Cuando dos frutas iguales se tocan, se fusionan en la siguiente más grande, y esa puede volver a fusionarse. El objetivo es la fruta más grande, la **sandía**. La partida termina cuando la fruta se queda por encima de la línea roja 2 segundos."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Once frutas en fila de la más pequeña a la más grande: cereza, fresa, uva, limón, naranja, manzana, pera, melocotón, piña, melón y sandía.",
          "caption": "Las 11 frutas, de la más pequeña a la más grande. Dos iguales forman la siguiente."
        },
        {
          "type": "p",
          "text": "Solo sueltas las cinco frutas más pequeñas (de la cereza a la naranja), así que una sandía necesita muchas fusiones: vale **1024 cerezas**."
        }
      ]
    },
    {
      "heading": "1. La fruta grande en una esquina, luego de mayor a menor",
      "blocks": [
        {
          "type": "p",
          "text": "Elige una esquina de abajo para tu fruta más grande y déjala ahí. A su lado, coloca los tamaños siguientes bajando, como una escalera. Así cada fusión avanza hacia la esquina: dos melocotones forman una piña justo al lado de tu piña."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                8,
                16,
                116
              ],
              [
                7,
                45.7,
                118.2
              ],
              [
                6,
                71.7,
                119.8
              ],
              [
                5,
                89.4,
                105.5
              ],
              [
                4,
                91.2,
                86.2
              ],
              [
                2,
                60.7,
                105
              ],
              [
                1,
                33.2,
                104.4
              ],
              [
                0,
                3.6,
                100.8
              ]
            ]
          },
          "alt": "Una caja con una piña abajo a la izquierda y luego un melocotón, una pera y una manzana a lo largo del fondo, cada vez más pequeñas hacia la derecha, con fruta pequeña encima.",
          "caption": "Una buena caja: la fruta más grande en la esquina y el resto cada vez más pequeña a lo largo del fondo."
        },
        {
          "type": "tip",
          "text": "Es la misma idea que dejar tu ficha más alta en una esquina en [2048](/es/guias/como-ganar-2048/)."
        }
      ]
    },
    {
      "heading": "2. Nunca entierres fruta pequeña",
      "blocks": [
        {
          "type": "p",
          "text": "Una cereza debajo de una pera se queda atrapada hasta que la pera se fusione, y ocupa sitio toda la partida. Suelta la fruta pequeña **encima del montón o sobre su gemela**, nunca en un hueco donde va a caer una fruta grande."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                1,
                50,
                127.2
              ],
              [
                6,
                22,
                119.8
              ],
              [
                7,
                74,
                118.2
              ],
              [
                0,
                50,
                118.9
              ],
              [
                5,
                50,
                104.7
              ]
            ],
            "ring": [
              0,
              3
            ]
          },
          "alt": "Una caja donde una fresa y una cereza pequeñas están atrapadas abajo entre una pera y un melocotón, debajo de una manzana; las frutas atrapadas están marcadas con un círculo rojo.",
          "caption": "Mal: la fresa y la cereza están atrapadas bajo la manzana."
        }
      ]
    },
    {
      "heading": "3. Usa la fruta siguiente",
      "blocks": [
        {
          "type": "p",
          "text": "El recuadro **Siguiente** muestra lo que viene después. Si es la gemela de una fruta que está arriba, deja ese sitio libre para ella. Si es una cereza, piensa en una pareja de cerezas, no en una cereza sola en medio."
        }
      ]
    },
    {
      "heading": "4. Pequeños trucos que ayudan",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Suelta una fruta **al lado** de su gemela, no encima de otra fruta distinta en medio: ruedan juntas.",
            "Una fusión puede **empujar** la fruta de al lado, así que piensa en la reacción en cadena antes de soltar.",
            "Deja libre el **centro**: una manzana en medio divide la caja en dos.",
            "Sin prisas: hay una pequeña espera entre frutas, pero no hay límite de tiempo."
          ]
        }
      ]
    },
    {
      "heading": "Practica gratis",
      "blocks": [
        {
          "type": "p",
          "text": "El [Juego de la Sandía](/es/juegos/juego-de-la-sandia/) es la versión gratis de GameLake: **Enséñame** muestra la mejor jugada de Hops (una fusión, el hueco más bajo o el borde) y por qué. La **Caja del día** da a todos la misma fruta y un solo intento."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cómo se consigue la sandía en el juego de la sandía?",
      "Fusionando dos melones. Para llegar, deja tu fruta más grande en una esquina y monta una cadena de mayor a menor para que cada fusión alimente la siguiente."
    ],
    [
      "¿Cuál es el orden de las frutas en el juego de la sandía?",
      "En el Juego de la Sandía: cereza, fresa, uva, limón, naranja, manzana, pera, melocotón, piña, melón y sandía. Mira el [orden completo de las frutas](/es/guias/orden-frutas-juego-sandia/)."
    ],
    [
      "¿Qué pasa cuando se tocan dos sandías?",
      "Explotan y salen de la caja: suman 66 puntos y dejan mucho sitio libre."
    ],
    [
      "¿Cuándo termina la partida?",
      "Cuando la fruta se queda por encima de la línea roja 2 segundos."
    ]
  ],
  "related": [
    "fruit-merge-fruit-order",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
