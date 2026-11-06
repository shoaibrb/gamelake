import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-shut-the-box",
  "slug": "como-jugar-cierra-la-caja",
  "game": "shutthebox",
  "title": "Cómo jugar a Cierra la Caja (Shut the Box): reglas",
  "seoTitle": "Cómo jugar a Cierra la Caja: reglas | GameLake",
  "description": "Reglas de Cierra la Caja (Shut the Box): tira dos dados, baja fichas que sumen la tirada, cuándo usar un dado, cómo se puntúa y cómo ganar.",
  "answer": "Para jugar a Cierra la Caja (Shut the Box), **tira dos dados y baja fichas abiertas que sumen el total**: un 8 puede bajar el 8, o el 6 y el 2, o el 5, el 2 y el 1. Sigue tirando hasta que ninguna combinación de fichas abiertas sume tu tirada; tu puntuación es la **suma de las fichas que quedan abiertas** y gana la más baja. **Si bajas todas, ganas al instante.** Con el 7, el 8 y el 9 bajados puedes tirar un solo dado.",
  "sections": [
    {
      "heading": "Qué necesitas",
      "blocks": [
        {
          "type": "p",
          "text": "Una caja con nueve fichas (del 1 al 9) y dos dados. [Juega a Cierra la Caja online](/es/juegos/cierra-la-caja/) y la caja, los dados y la puntuación los lleva el juego."
        },
        {
          "type": "ul",
          "items": [
            "Juegan los que quieran, por turnos, una ronda cada uno.",
            "Al empezar todas las fichas están abiertas.",
            "Cada uno juega hasta atascarse; entonces se cuentan las fichas abiertas."
          ]
        }
      ]
    },
    {
      "heading": "Un turno, paso a paso",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Tira los dos dados y suma.",
            "Baja **las fichas abiertas que quieras, siempre que sumen exactamente** la tirada.",
            "Vuelve a tirar y repite.",
            "Cuando **ninguna combinación** de fichas abiertas suma tu tirada, se acaba tu turno."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "",
                "dice": [
                  5,
                  3
                ],
                "pts": "= 8"
              }
            ]
          },
          "alt": "Dos dados con 5 y 3, total 8.",
          "caption": "Un 8: puedes bajar el 8, o 7 + 1, 6 + 2, 5 + 3, o 5 + 2 + 1."
        }
      ]
    },
    {
      "heading": "Tirar un solo dado",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando el **7, el 8 y el 9 están bajados**, puedes tirar **un dado en vez de dos**. Con solo fichas pequeñas suele ser mejor, porque dos dados nunca suman 1 y rara vez 2 o 3."
        }
      ]
    },
    {
      "heading": "Puntuación y cómo ganar",
      "blocks": [
        {
          "type": "p",
          "text": "Al terminar tu turno suma las fichas abiertas: con el 1, el 2 y el 4 abiertos tienes 7 puntos. **Gana la puntuación más baja.**"
        },
        {
          "type": "p",
          "text": "Si bajas **todas las fichas**, has cerrado la caja: ganas al momento con 0 puntos."
        },
        {
          "type": "table",
          "head": [
            "Regla",
            "GameLake"
          ],
          "rows": [
            [
              "Fichas",
              "1 a 9"
            ],
            [
              "Dados",
              "Dos; uno cuando el 7, 8 y 9 están bajados"
            ],
            [
              "Por tirada",
              "Fichas abiertas que sumen exacto"
            ],
            [
              "Fin del turno",
              "Ninguna combinación suma la tirada"
            ],
            [
              "Puntos",
              "Suma de fichas abiertas, gana la menor"
            ],
            [
              "Cerrar la caja",
              "Todas bajadas: victoria inmediata"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Qué pasa si cierras la caja?",
      "Ganas al instante con 0 puntos. Jugando bien pasa más o menos en 1 de cada 10 partidas."
    ],
    [
      "¿Se pueden bajar más de dos fichas a la vez?",
      "Sí, siempre que sumen exacto: un 10 puede ser 4 + 3 + 2 + 1."
    ],
    [
      "¿Cuándo se puede tirar un solo dado?",
      "Cuando el 7, el 8 y el 9 están bajados. También puedes seguir con dos."
    ],
    [
      "¿Cuántos pueden jugar?",
      "Los que quieran, por turnos. En GameLake solo, contra Hops, con amigos en el mismo dispositivo o hasta cuatro online."
    ]
  ],
  "related": [
    "shut-the-box-strategy",
    "farkle-rules",
    "farkle-strategy"
  ],
  "published": "2026-11-06",
  "updated": "2026-11-06"
};

export default article;
