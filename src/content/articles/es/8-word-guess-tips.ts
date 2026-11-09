import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "adivina-8-palabras-consejos",
  "source": "8-word-guess-tips",
  "game": "wordquad",
  "title": "Adivina 8 palabras: cómo resolver 8 palabras en 13 intentos",
  "seoTitle": "Adivina 8 palabras: trucos para ganar en 13 intentos | GameLake",
  "description": "Consejos para el juego de adivinar 8 palabras: por qué funcionan tres aperturas, cómo elegir el siguiente tablero, usar los parches del teclado y guardar intentos.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Para resolver 8 palabras en 13 intentos, empieza con tres palabras que cubran las letras más comunes (por ejemplo PONER, MITAD y CLUBS) y luego resuelve un tablero por intento.** Eso te deja 10 intentos para ocho tableros, así que solo te sobran dos. Elige siempre a continuación el tablero con menos respuestas posibles y haz que cada intento sea una candidata real para un tablero.",
  "sections": [
    {
      "heading": "El reto",
      "blocks": [
        {
          "type": "p",
          "text": "En el modo de **8 palabras** de [Adivina 4 palabras](/es/juegos/adivina-4-palabras/) tienes **13 intentos para ocho tableros**. Cada intento va a los ocho tableros que siguen abiertos. El juego más conocido de este tipo es Octordle; los colores y las reglas son los mismos que en el juego de 4 palabras."
        }
      ]
    },
    {
      "heading": "1. Tres aperturas, sin repetir",
      "blocks": [
        {
          "type": "p",
          "text": "Usa tres palabras con quince letras comunes distintas, como **PONER, MITAD y CLUBS**. Con ocho tableros, cada intento de exploración es ocho veces más útil, y tres aperturas suelen mostrarte la mayoría de las letras de cada palabra."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "VIAJE",
            "guesses": [
              "PONER",
              "MITAD",
              "CLUBS"
            ]
          },
          "alt": "Aperturas en el tablero VIAJE: E en turquesa con PONER, I en naranja y A en turquesa con MITAD; CLUBS, todo oscuro.",
          "caption": "En VIAJE, las tres aperturas encuentran la I en la posición 2 y muestran que la E y la A están en otro sitio."
        }
      ]
    },
    {
      "heading": "2. Un tablero por intento",
      "blocks": [
        {
          "type": "p",
          "text": "Después de las aperturas tienes 10 intentos para ocho tableros. Intenta **resolver un tablero con cada intento**: elige el tablero con menos palabras posibles y escribe una de ellas. Aunque falles, los nuevos colores ayudan a ese tablero y a los demás."
        }
      ]
    },
    {
      "heading": "3. Usa los parches",
      "blocks": [
        {
          "type": "p",
          "text": "En el teclado de 8 palabras cada tecla tiene ocho pequeños parches, uno por tablero, en dos filas de cuatro. Mira una tecla antes de usarla: una letra oscura en casi todos los tableros solo vale la pena donde está en naranja o turquesa."
        }
      ]
    },
    {
      "heading": "4. Guarda dos intentos de reserva",
      "blocks": [
        {
          "type": "p",
          "text": "Intenta llegar a los tres últimos tableros con al menos cuatro intentos. Si a dos tableros les quedan dos palabras a cada uno, prueba la palabra que también pueda ayudar al otro tablero."
        }
      ]
    },
    {
      "heading": "5. Deja que Hops te lo muestre",
      "blocks": [
        {
          "type": "p",
          "text": "¿Atascado? Pulsa **Enséñame**: Hops resalta el tablero más cerca de resolverse y te sugiere una palabra que encaja con todas sus pistas."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuántos intentos tienes para 8 palabras?",
      "13 intentos. Un tablero se detiene en cuanto lo resuelves."
    ],
    [
      "¿Cuál es un buen comienzo para 8 palabras?",
      "Tres aperturas con quince letras comunes distintas, como PONER, MITAD y CLUBS."
    ],
    [
      "¿Cómo decido qué tablero resolver después?",
      "Elige el que tenga menos palabras posibles, normalmente el que tiene más casillas naranjas."
    ],
    [
      "¿Es más difícil 8 palabras que 4?",
      "Sí: 13 intentos para ocho tableros dejan unos dos intentos de sobra, mientras que 9 intentos para cuatro tableros dejan unos tres."
    ],
    [
      "¿Hay un Diario de 8 palabras?",
      "El Diario son cuatro palabras; 8 palabras es un modo de práctica que puedes jugar tantas veces como quieras."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
