import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "estrategia-adivina-4-palabras",
  "source": "word-guess-quad-strategy",
  "game": "wordquad",
  "title": "Estrategia para adivinar 4 palabras: mejores palabras iniciales y trucos",
  "seoTitle": "Mejores palabras de 5 letras para empezar: 4 a la vez | GameLake",
  "description": "Cómo ganar al juego de adivinar 4 palabras en 9 intentos: las mejores palabras iniciales, qué tablero terminar primero, cómo leer el teclado y cómo guardar intentos.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Empieza con dos o tres palabras que prueben letras comunes distintas, como PONER, MITAD y CLUBS, y termina primero el tablero con menos respuestas posibles.** Esas tres aperturas prueban 15 letras, justo las quince más comunes, en los cuatro tableros a la vez. Después, haz que cada intento sea una palabra que pueda ser la respuesta de un tablero, para no desperdiciar ninguno.",
  "sections": [
    {
      "heading": "1. Gasta tus primeros intentos en letras",
      "blocks": [
        {
          "type": "p",
          "text": "Con cuatro tableros puedes permitirte explorar más que en un juego de una sola palabra. En la lista de palabras en español de GameLake las letras más comunes son **A, O, R, E, L, I, N, T, C, U, S, D, M, P y B**. **PONER, MITAD y CLUBS** prueban las quince, sin repetir ninguna letra."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "PANEL",
            "guesses": [
              "PONER",
              "MITAD",
              "CLUBS"
            ]
          },
          "alt": "Tres aperturas en el tablero PANEL: PONER encuentra P, N y E en las posiciones 1, 3 y 4, MITAD muestra que la A está en la palabra y CLUBS muestra que la L está en la palabra.",
          "caption": "Tras tres aperturas, el tablero de PANEL ya tiene P, N y E en su sitio y la A y la L en otro lugar."
        },
        {
          "type": "p",
          "text": "Dos aperturas (PONER, MITAD) bastan si quieres guardar más intentos para resolver; con tres tienes una idea clara de las cuatro palabras en el intento 4."
        }
      ]
    },
    {
      "heading": "2. Termina primero el tablero más fácil",
      "blocks": [
        {
          "type": "p",
          "text": "Después de las aperturas, busca el tablero con más naranja: aquel en el que solo encajan una o dos palabras. Resuélvelo, y las letras que confirmes ahí suelen ayudar en los demás."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "PANEL",
            "guesses": [
              "PONER",
              "MITAD",
              "CLUBS",
              "PANEL"
            ]
          },
          "alt": "El cuarto intento, PANEL, resuelve ese tablero: las cinco casillas en naranja.",
          "caption": "Un tablero resuelto en cuatro intentos; quedan cinco intentos para tres tableros."
        }
      ]
    },
    {
      "heading": "3. Que cada intento sea una respuesta posible",
      "blocks": [
        {
          "type": "p",
          "text": "Cuando ya sabes mucho, deja de explorar. Cada intento debería ser una palabra que **pueda ser la respuesta de uno de los tableros abiertos**: si aciertas, resuelves un tablero; si no, igualmente colorea los demás."
        }
      ]
    },
    {
      "heading": "4. Lee los parches del teclado",
      "blocks": [
        {
          "type": "p",
          "text": "Cada tecla tiene un parche por tablero. Una letra oscura en tres tableros y turquesa en uno te dice exactamente qué tablero la necesita. Antes de cada intento, revisa los parches de las letras que piensas usar."
        }
      ]
    },
    {
      "heading": "5. Planifica los últimos intentos",
      "blocks": [
        {
          "type": "p",
          "text": "Con 9 intentos para cuatro tableros, intenta dejar cada tablero con una sola palabra posible hacia el intento 6. Si al final dos tableros aún tienen varias opciones, resuelve primero el más seguro: perder un tablero, sea cual sea, es perder la partida."
        }
      ]
    },
    {
      "heading": "6. Practica con Enséñame",
      "blocks": [
        {
          "type": "p",
          "text": "Pulsa **Enséñame** y Hops elige el tablero abierto con menos palabras posibles, te dice lo que sabes de él y te sugiere una palabra que encaja con todas las pistas. Las partidas con ayuda también cuentan como victorias."
        }
      ]
    }
  ],
  "faq": [
    [
      "¿Cuál es la mejor palabra para empezar en un juego de adivinar 4 palabras?",
      "Una palabra con cinco letras comunes distintas, como PONER, seguida de otra con cinco letras comunes nuevas, como MITAD. Una tercera apertura como CLUBS completa las quince letras más comunes."
    ],
    [
      "¿Debo usar tres palabras iniciales?",
      "Es una buena costumbre con cuatro tableros: aún te quedan seis intentos para resolver cuatro palabras y conocerás la mayoría de las letras de todas ellas."
    ],
    [
      "¿Qué tablero debo resolver primero?",
      "El que tenga menos palabras posibles, normalmente el que tiene más casillas naranjas."
    ],
    [
      "¿Cómo evito quedarme sin intentos?",
      "Después de las aperturas, prueba solo palabras que puedan ser la respuesta de uno de los tableros abiertos y usa los parches del teclado para evitar letras ya descartadas."
    ],
    [
      "¿La estrategia es la misma con 8 palabras?",
      "Casi: empieza con tres palabras y luego resuelve los tableros uno a uno. Con 13 intentos para ocho tableros tienes más o menos un intento de sobra por tablero."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "8-word-guess-tips"
  ]
};

export default article;
