import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "como-jugar-adivina-4-palabras",
  "source": "how-to-play-word-guess-quad",
  "game": "wordquad",
  "title": "Cómo jugar a adivinar 4 palabras: reglas y primeras jugadas",
  "seoTitle": "Cómo jugar a adivinar 4 palabras a la vez | GameLake",
  "description": "Cómo jugar a adivinar 4 palabras: un intento en cuatro tableros, 9 intentos, qué significan los colores y el teclado, y el modo de 8 palabras con 13 intentos.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**En un juego de adivinar 4 palabras buscas cuatro palabras ocultas de 5 letras al mismo tiempo con 9 intentos.** Cada palabra que escribes va a los cuatro tableros, y **cada tablero la colorea según su propia respuesta**: naranja si está en su sitio, turquesa si está en otro sitio de esa palabra, oscuro si no está en esa palabra. Un tablero se detiene cuando lo resuelves; **resuelve los cuatro en 9 intentos para ganar** (con 8 palabras tienes 13 intentos).",
  "sections": [
    {
      "heading": "La idea",
      "blocks": [
        {
          "type": "p",
          "text": "Adivina 4 palabras es un juego de palabras de 5 letras que se juega en **cuatro tableros a la vez** con un solo teclado. Si ya has jugado a algún juego de adivinar palabras de cinco letras, los colores funcionan igual; la novedad es que cada intento cuenta en todos los tableros. El juego más conocido de este tipo es Quordle; en GameLake es gratis, está en 8 idiomas y tiene reto diario."
        },
        {
          "type": "p",
          "text": "Juega aquí: [Adivina 4 palabras](/es/juegos/adivina-4-palabras/)."
        }
      ]
    },
    {
      "heading": "Un intento, cuatro respuestas",
      "blocks": [
        {
          "type": "p",
          "text": "Imagina que las cuatro palabras ocultas son NUEVO, LUGAR, PANEL y HACER, y tu primer intento es PONER. Cada tablero colorea PONER según su propia palabra:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "NUEVO",
            "guesses": [
              "PONER"
            ]
          },
          "alt": "Tablero 1: PONER contra NUEVO. O, N y E son turquesa; P y R son oscuras.",
          "caption": "En NUEVO, la O, la N y la E están en la palabra, pero en otros sitios."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "HACER",
            "guesses": [
              "PONER"
            ]
          },
          "alt": "Tablero 4: PONER contra HACER. E y R son naranjas; las demás letras, oscuras.",
          "caption": "En HACER, la E y la R ya están en su sitio."
        },
        {
          "type": "p",
          "text": "Ese es todo el truco: una palabra te da cuatro grupos de pistas, así que incluso un intento que falla en todas partes es útil."
        }
      ]
    },
    {
      "heading": "Reglas",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Escribe una palabra real de 5 letras y pulsa Enter. Se comprueba en la lista de palabras y luego va a todos los tableros abiertos.",
            "**Naranja**: letra correcta en su sitio. **Turquesa con un punto**: la letra está en la palabra de ese tablero, pero en otro sitio. **Oscuro**: no está en la palabra de ese tablero (o no tantas veces como la escribiste).",
            "Cuando escribes la palabra de un tablero, ese tablero queda resuelto y se detiene; los demás siguen.",
            "Tienes **9 intentos** para cuatro tableros. Resuelve los cuatro para ganar.",
            "En el modo de **8 palabras** tienes 13 intentos para ocho tableros."
          ]
        }
      ]
    },
    {
      "heading": "Cómo leer el teclado",
      "blocks": [
        {
          "type": "p",
          "text": "Cada tecla lleva **un pequeño parche por tablero**: arriba a la izquierda el tablero 1, arriba a la derecha el 2, abajo a la izquierda el 3 y abajo a la derecha el 4 (ocho parches en el modo de 8 palabras). El parche muestra qué hizo esa letra en ese tablero, así que un vistazo a la E te dice si está en naranja en un tablero, en turquesa en otro y oscura en el resto. Los parches se vacían cuando un tablero queda resuelto."
        }
      ]
    },
    {
      "heading": "El Diario",
      "blocks": [
        {
          "type": "p",
          "text": "El **Diario** son cuatro palabras, las mismas para todos los que juegan en tu idioma ese día. Termínalo para mantener tu racha diaria y luego juega todas las partidas de práctica que quieras con 4 u 8 palabras."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántos intentos tienes en un juego de adivinar 4 palabras?",
      "9 intentos para cuatro palabras. En el modo de 8 palabras tienes 13 intentos para ocho palabras."
    ],
    [
      "¿Cada intento cuenta en todos los tableros?",
      "Sí, en todos los tableros que siguen abiertos. Cuando resuelves un tablero, deja de recibir intentos."
    ],
    [
      "¿Qué significan el naranja y el turquesa?",
      "Naranja significa letra correcta en su sitio para la palabra de ese tablero; turquesa (con un punto) significa que la letra está en esa palabra, pero en otro sitio."
    ],
    [
      "¿Pueden compartir letras las cuatro palabras?",
      "Sí. Las palabras se eligen por separado, así que la misma letra puede ser naranja en un tablero y oscura en otro."
    ],
    [
      "¿Hay un reto nuevo cada día?",
      "Sí: el Diario son cuatro palabras, las mismas para todos en tu idioma cada día."
    ]
  ],
  "related": [
    "word-guess-quad-strategy",
    "8-word-guess-tips"
  ]
};

export default article;
