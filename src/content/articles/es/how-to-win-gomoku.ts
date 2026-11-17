import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-win-gomoku",
  "slug": "como-ganar-gomoku",
  "game": "gomoku",
  "title": "Cómo ganar al gomoku: treses, cuatros y dobles amenazas",
  "seoTitle": "Cómo ganar al gomoku: estrategia y consejos | GameLake",
  "description": "Estrategia de gomoku que gana: empieza en el centro, responde a cada tres abierto, convierte el cuatro abierto en victoria y prepara un cuatro-tres.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Para ganar al gomoku, **juega cerca del centro**, **tapa enseguida cada tres abierto** del rival y ataca con amenazas que tenga que responder. Un **cuatro abierto** (cuatro seguidas con los dos extremos libres) no se puede parar, y una **doble amenaza**, como un cuatro y un tres abierto hechos con una sola piedra, gana porque el rival solo puede tapar una.",
  "sections": [
    {
      "heading": "1. Empieza en el centro y juega cerca",
      "blocks": [
        {
          "type": "p",
          "text": "Una piedra en el centro del tablero puede crecer hacia un cinco en todas las direcciones; una piedra cerca del borde tiene menos líneas. Pon tus primeras piedras cerca unas de otras y del centro, para que cada piedra nueva ayude a **dos o más líneas** a la vez."
        }
      ]
    },
    {
      "heading": "2. Conoce las formas: tres abierto y cuatro abierto",
      "blocks": [
        {
          "type": "p",
          "text": "Un **tres abierto** son tres piedras tuyas seguidas con **los dos extremos vacíos**. Con una piedra más se convierte en un **cuatro abierto**, que tiene dos formas de terminar y no se puede tapar. Por eso un tres abierto es una amenaza que el rival debe responder al momento."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              "..XXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,1",
              "3,5"
            ]
          },
          "alt": "Tres piedras negras seguidas con los dos extremos vacíos; los dos puntos de los extremos están marcados con un círculo rojo.",
          "caption": "Un tres abierto. Las blancas deben jugar ya en uno de los extremos marcados."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".......",
              ".......",
              ".XXXX..",
              ".......",
              ".......",
              "......."
            ],
            "play": [
              "3,0",
              "3,5"
            ]
          },
          "alt": "Cuatro piedras negras seguidas con los dos extremos vacíos; los dos extremos están marcados con un círculo rojo.",
          "caption": "Un cuatro abierto: dos formas de hacer cinco y las blancas solo pueden tapar una. Las negras ya han ganado."
        },
        {
          "type": "tip",
          "text": "Un **cuatro cerrado** (con un extremo tapado) sigue siendo una amenaza: el rival tiene que tapar el otro extremo. Usa los cuatros cerrados para obligarle a poner su piedra donde tú quieras."
        }
      ]
    },
    {
      "heading": "3. Primero defiende: responde a cada tres abierto",
      "blocks": [
        {
          "type": "p",
          "text": "La mayoría de las partidas de principiantes se pierden por un tres abierto que no se tapó. Antes de atacar, mira cada línea de piedras del rival. Si tiene un tres abierto, tapa un extremo ya; si tiene cuatro, tapa el quinto punto. Solo puedes ignorarlo si tú puedes hacer cinco, o un cuatro que él deba responder antes."
        },
        {
          "type": "ol",
          "items": [
            "¿Puedo hacer cinco? Hazlo.",
            "¿Puede el rival hacer cinco en su próxima jugada? Tápalo.",
            "¿Puedo hacer un cuatro abierto? Hazlo: gana.",
            "¿Tiene el rival un tres abierto? Tapa un extremo, mejor el que también ayude a tus líneas.",
            "Si no, construye: haz tu propio tres o pon una piedra que ayude a dos de tus líneas."
          ]
        }
      ]
    },
    {
      "heading": "4. Gana con una doble amenaza",
      "blocks": [
        {
          "type": "p",
          "text": "El ataque más fuerte crea **dos amenazas con una sola piedra**. El clásico es el **cuatro-tres**: una piedra hace a la vez un cuatro (que hay que tapar) y un tres abierto. El rival tapa el cuatro y tu tres se convierte en un cuatro abierto en la siguiente jugada."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              "...O...",
              "...X...",
              "...X...",
              "...X...",
              ".XX....",
              ".......",
              "......."
            ],
            "play": [
              "4,3"
            ]
          },
          "alt": "Las negras tienen tres piedras en una columna (tapada arriba por una piedra roja) y dos piedras en una fila; el punto donde se cruzan las dos líneas está marcado con un círculo rojo.",
          "caption": "Las negras juegan en el punto marcado: un cuatro en la columna y un tres abierto en la fila a la vez."
        },
        {
          "type": "p",
          "text": "Busca puntos donde **se crucen dos de tus líneas**. Así ganan los buenos jugadores: colocan piedras para que aparezcan varios de esos puntos y siguen amenazando hasta que la doble amenaza es inevitable."
        }
      ]
    },
    {
      "heading": "5. Practica contra Hops",
      "blocks": [
        {
          "type": "p",
          "text": "[Juega al gomoku](/es/juegos/gomoku/) contra Hops: en **Fácil** a veces no ve tus treses, en **Medio** tapa cada amenaza que ve y en **Difícil** busca dobles amenazas varias jugadas por delante. ¿Atascado? Pulsa **Enséñame** y Hops marca un buen punto y explica por qué."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Hay una forma de ganar siempre al gomoku?",
      "En un tablero de 15×15, el gomoku libre es una victoria demostrada para el primer jugador si juega perfecto (lo demostró Victor Allis con un ordenador a principios de los años noventa). Las jugadas ganadoras son demasiado largas para memorizarlas, así que en partidas reales gana quien ataca mejor."
    ],
    [
      "¿Cuál es la mejor primera jugada en el gomoku?",
      "El punto central. Forma parte del mayor número de líneas de cinco posibles."
    ],
    [
      "¿Qué es un cuatro-tres en el gomoku?",
      "Una jugada que hace un cuatro y un tres abierto a la vez. Hay que tapar el cuatro, y entonces el tres se convierte en un cuatro abierto imparable."
    ],
    [
      "¿Cómo paro un tres abierto?",
      "Pon una piedra en uno de sus dos extremos libres, mejor en el que también ayude a tus piedras."
    ]
  ],
  "related": [
    "how-to-play-gomoku",
    "how-to-win-connect-4",
    "nine-mens-morris-strategy"
  ]
};

export default article;
