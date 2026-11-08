import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "como-jugar-machiavelli",
  "source": "how-to-play-machiavelli",
  "game": "machiavelli",
  "title": "Cómo jugar Machiavelli: cartas repartidas y tus primeros turnos",
  "seoTitle": "Cómo jugar Machiavelli: cartas y primeros turnos | GameLake",
  "description": "Cómo jugar Machiavelli paso a paso: cuántas cartas recibes, qué hacer en tu primer turno, cómo funciona reorganizar la mesa y cómo jugar online.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**En Machiavelli recibes 13 cartas de una baraja de 108 y compites por quedarte sin cartas en la mano.** Todas las combinaciones están en una mesa compartida. En tu turno añades al menos una carta de tu mano y puedes reorganizar la mesa siempre que, al terminar, todas las combinaciones sean válidas. Si no puedes jugar, robas una carta. Gana el primer jugador que se queda sin cartas.",
  "sections": [
    {
      "heading": "¿Cuántas cartas recibes?",
      "blocks": [
        {
          "type": "p",
          "text": "**13 cada uno**, de dos barajas más cuatro comodines (108 cartas). El resto forma el mazo y la mesa empieza vacía. Se puede jugar de 2, 3 o 4 jugadores."
        }
      ]
    },
    {
      "heading": "Tus primeros turnos",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Busca en tu mano **grupos** (tres cartas del mismo valor de palos distintos) y **escaleras** (tres cartas seguidas de un mismo palo).",
            "Si tienes alguno, ponlo en la mesa: es un turno válido.",
            "Si no tienes ninguna combinación, roba una carta y pasa el turno."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "7♠",
                  "7♥",
                  "7♦"
                ]
              }
            ]
          },
          "alt": "Tres sietes de palos distintos.",
          "caption": "Tu primera combinación puede ser tan sencilla como este grupo."
        }
      ]
    },
    {
      "heading": "Añadir cartas a la mesa",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando ya hay combinaciones en la mesa, busca cartas que encajen: un 9♦ alarga la escalera de 5♦ a 8♦, y un cuarto palo completa un grupo de tres. Los turnos más fáciles consisten en añadir una sola carta."
        }
      ]
    },
    {
      "heading": "Reorganizar la mesa",
      "blocks": [
        {
          "type": "p",
          "text": "Esto es lo que hace especial a Machiavelli. Puedes tomar cartas de una combinación para formar otra, dividir una escalera larga y mover comodines, siempre que todas las combinaciones sean válidas cuando termines y hayas añadido una carta de tu mano."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "3♣",
                  "4♣",
                  "5♣",
                  "6♣",
                  "7♣",
                  "8♣",
                  "9♣"
                ]
              }
            ]
          },
          "alt": "Una escalera de siete tréboles.",
          "caption": "Siete cartas seguidas se pueden cortar en dos."
        }
      ]
    },
    {
      "heading": "Jugar Machiavelli online",
      "blocks": [
        {
          "type": "p",
          "text": "En [Machiavelli en GameLake](/es/juegos/machiavelli/) puedes jugar contra Hops, Shelly y Pip, o abrir una **mesa online** para hasta 4 amigos: comparte el enlace de invitación y Hops ocupa los asientos vacíos. Durante la partida, toca las cartas (de tu mano o de la mesa), luego pulsa **Nueva combinación** o el **+** junto a una combinación, y **Terminar turno** cuando la mesa sea válida. **Enséñame** te muestra la siguiente jugada. Consulta las [reglas](/es/guias/reglas-machiavelli/) para ver todos los detalles."
        }
      ]
    },
    {
      "heading": "Errores comunes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Terminar el turno con una combinación que todavía no es válida.",
            "Usar un comodín cuando bastaba con una carta normal.",
            "Esperar demasiado para jugar las cartas que encajan en la mesa."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántas cartas se reparten en Machiavelli?",
      "13 a cada jugador, de una baraja de 108 cartas (dos barajas y cuatro comodines)."
    ],
    [
      "¿Quién empieza en Machiavelli?",
      "Los jugadores juegan por turnos en orden. Contra Hops empiezas tú; en las mesas online el primer jugador cambia en cada partida."
    ],
    [
      "¿Puedo jugar Machiavelli online gratis?",
      "Sí. Puedes jugar Machiavelli en GameLake contra Hops o en una mesa online con amigos."
    ],
    [
      "¿Cuántos pueden jugar Machiavelli?",
      "De 2 a 4 jugadores."
    ],
    [
      "¿Puedo mover cartas entre combinaciones?",
      "Sí, siempre que todas las combinaciones sean válidas al final de tu turno y hayas añadido al menos una carta de tu mano."
    ]
  ],
  "related": [
    "machiavelli-rules",
    "machiavelli-strategy"
  ]
};

export default article;
