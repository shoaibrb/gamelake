import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "como-jugar-gomoku",
  "game": "gomoku",
  "title": "Cómo jugar al gomoku: reglas del cinco en línea",
  "seoTitle": "Cómo jugar al gomoku: reglas básicas | GameLake",
  "description": "Reglas del gomoku para principiantes: el tablero de 15×15, quién empieza, cómo poner piedras, qué cuenta como cinco en línea, empates y variantes.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "En el gomoku dos jugadores ponen piedras por turnos en los puntos de un **tablero de 15×15**; empiezan las negras. Las piedras no se mueven ni se capturan. Gana el primero que consigue **cinco piedras seguidas sin huecos**, en horizontal, vertical o diagonal. Si el tablero se llena sin un cinco, es empate.",
  "sections": [
    {
      "heading": "El tablero y las piedras",
      "blocks": [
        {
          "type": "p",
          "text": "El gomoku (五目並べ, gomoku narabe, \"cinco piezas en fila\" en japonés) se juega en los **puntos donde se cruzan las líneas**, no dentro de las casillas, igual que el go. El tablero habitual tiene 15 líneas por 15, así que hay 225 puntos. Un jugador lleva piedras negras y el otro blancas; en GameLake las blancas son de color bermellón."
        },
        {
          "type": "ul",
          "items": [
            "Dos jugadores: negras y blancas.",
            "**Empiezan las negras.** Contra Hops los colores se cambian tras cada partida, así os turnáis la primera jugada.",
            "[Juega al gomoku online](/es/juegos/gomoku/) contra Hops, con un amigo en el mismo dispositivo o con alguien online."
          ]
        }
      ]
    },
    {
      "heading": "Cómo es un turno",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "En tu turno, pon **una piedra** de tu color en cualquier punto vacío.",
            "Las piedras se quedan donde están hasta el final: no se mueven, no saltan y no se capturan.",
            "Después le toca al otro jugador. No se puede pasar."
          ]
        },
        {
          "type": "tip",
          "text": "En el móvil, GameLake muestra tu piedra con el primer toque y la coloca con el segundo, así un despiste del dedo nunca pone una piedra en el sitio equivocado."
        }
      ]
    },
    {
      "heading": "Cómo se gana: cinco en línea",
      "blocks": [
        {
          "type": "p",
          "text": "Ganas en cuanto tienes **cinco piedras tuyas seguidas sin huecos**, en cualquiera de las cuatro direcciones: horizontal, vertical o cualquiera de las dos diagonales. Un hueco rompe la línea: cuatro piedras, un punto vacío y otra piedra no son cinco."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Parte de un tablero de gomoku: cinco piedras negras en diagonal desde arriba a la izquierda, unidas por una línea roja de puntos, con algunas piedras rojas alrededor.",
          "caption": "Cinco piedras negras en diagonal: ganan las negras."
        },
        {
          "type": "p",
          "text": "GameLake juega al gomoku **libre**: seis o más seguidas (una \"sobrelínea\") también ganan. En algunos torneos se juega el gomoku estándar, donde solo cuenta un cinco exacto."
        }
      ]
    },
    {
      "heading": "Empates",
      "blocks": [
        {
          "type": "p",
          "text": "Si se llenan los 225 puntos y nadie tiene cinco en línea, la partida es empate. Entre principiantes casi nunca pasa: casi siempre alguien hace un cinco mucho antes de que se llene el tablero."
        }
      ]
    },
    {
      "heading": "Variantes del gomoku",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Variante",
            "Qué cambia"
          ],
          "rows": [
            [
              "Libre (GameLake)",
              "Cinco o más en línea ganan. Sin restricciones."
            ],
            [
              "Gomoku estándar",
              "Solo gana un cinco exacto; seis seguidas no cuentan."
            ],
            [
              "Renju",
              "Las negras no pueden hacer doble tres, doble cuatro ni sobrelínea, para compensar la ventaja de empezar."
            ],
            [
              "Aperturas con cambio (Swap2)",
              "Un jugador pone las primeras piedras y el otro elige con qué color juega. Se usa en torneos."
            ],
            [
              "Cinco en línea en papel",
              "Se juega con X y O en papel cuadriculado sin bordes; también se conoce como gobang o cinco en raya."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Quién empieza en el gomoku?",
      "Siempre empiezan las negras. En el gomoku libre el primer jugador tiene una ventaja real, por eso GameLake cambia los colores tras cada partida."
    ],
    [
      "¿Se juega en las casillas o en las líneas?",
      "En los puntos donde se cruzan las líneas, como en el go. Un tablero de 15×15 tiene 225 puntos."
    ],
    [
      "¿Seis en línea ganan en el gomoku?",
      "En el gomoku libre, como en GameLake, sí. En el gomoku estándar solo gana un cinco exacto, y en el renju las negras no pueden hacer seis en línea."
    ],
    [
      "¿Se pueden capturar piedras en el gomoku?",
      "No. Una vez puesta, la piedra se queda en su sitio hasta el final de la partida."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
