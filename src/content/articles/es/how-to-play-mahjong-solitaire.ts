import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-mahjong-solitaire",
  slug: "como-jugar-mahjong",
  game: "mahjong",
  title: "Cómo jugar al Mahjong Solitario",
  seoTitle: "Cómo jugar al Mahjong: reglas y fichas | GameLake",
  description:
    "Reglas del Mahjong Solitario: une fichas libres hasta despejar el tablero: qué fichas están libres, cuáles combinan y en qué se diferencia del Mahjong.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El Mahjong Solitario es un juego de parejas para una persona: despejas un montaje de fichas apiladas quitando **parejas de fichas idénticas**. Solo puedes coger una ficha **libre**, que **no tenga nada encima** y tenga **libre el lado izquierdo o el derecho**. Cualquier flor combina con cualquier flor y cualquier estación con cualquier estación. Usa las fichas del mahjong, pero no tiene nada que ver con las reglas del Mahjong de cuatro jugadores.",
  sections: [
    {
      heading: "El Mahjong Solitario no es el Mahjong",
      blocks: [
        {
          type: "p",
          text: "Los nombres crean mucha confusión. El **Mahjong** es un juego para cuatro jugadores que tomó forma en China en el siglo XIX: robas y descartas fichas para formar una mano ganadora, un poco como el rummy con cartas. El **Mahjong Solitario** solo toma prestadas las fichas. Juegas a solas, no hay manos y todo el juego consiste en encontrar parejas.",
        },
        {
          type: "p",
          text: "Además es mucho más reciente. La primera versión fue un juego de ordenador llamado Mah-Jongg, escrito por Brodie Lockard en 1981 para el sistema PLATO, y se hizo famoso como Shanghai, publicado por Activision en 1986. Hoy a menudo se le llama simplemente Mahjong, y por eso la versión de GameLake se llama así.",
        },
      ],
    },
    {
      heading: "Las reglas",
      blocks: [
        {
          type: "ol",
          items: [
            "Las fichas empiezan apiladas en un montaje de varias capas.",
            "Elige **dos fichas iguales** que estén las dos **libres**. Salen del tablero.",
            "Sigue emparejando hasta que el tablero quede vacío. Eso es una victoria.",
            "Si no queda ninguna pareja libre, te atascas. En las versiones más estrictas ahí se acaba; en muchas, también GameLake, puedes **Mezclar** las fichas que quedan.",
          ],
        },
        {
          type: "p",
          text: "No hay límite de tiempo ni ningún orden obligatorio, así que la única regla de verdad que hay que aprender es qué hace que una ficha esté libre.",
        },
      ],
    },
    {
      heading: "¿Cuándo está libre una ficha?",
      blocks: [
        {
          type: "p",
          text: "Una ficha está libre cuando se cumplen estas dos cosas:",
        },
        {
          type: "ul",
          items: [
            "**No tiene nada encima**, ni siquiera en parte.",
            "**Su lado izquierdo o su lado derecho está libre**: no hay ninguna ficha tocándola en al menos uno de esos dos lados. Las fichas de arriba y de abajo en el dibujo no cuentan.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Dos filas de cinco fichas con una ficha, la estación primavera, encima del centro de la fila de arriba. Las fichas de los extremos de cada fila y la ficha de encima se ven brillantes; las del centro, apagadas. Las dos flores de los extremos de la fila de abajo están rodeadas en verde.",
          caption:
            "Las fichas brillantes están libres: los extremos de las filas y la ficha de encima. Las dos flores de los extremos de la fila de abajo forman pareja, aunque sean flores distintas.",
        },
        {
          type: "p",
          text: "En el dibujo, el 3 de bambú del centro de la fila de arriba está bloqueado dos veces: tiene una ficha encima y sus dos lados están tapados. Las fichas de su lado, como el 2 de círculos, solo están bloqueadas por sus vecinas: quita el 1 de caracteres del extremo de la fila y el 2 de círculos queda libre.",
        },
        {
          type: "tip",
          text: "En el nivel Fácil de GameLake, las fichas bloqueadas se ven apagadas igual que aquí, así que ves de un vistazo qué se puede jugar. En Medio y Difícil eso te toca a ti.",
        },
      ],
    },
    {
      heading: "¿Qué fichas combinan?",
      blocks: [
        {
          type: "p",
          text: "La mayoría de fichas solo combinan con su **gemela exacta**: mismo dibujo y mismo número. Las excepciones son las fichas especiales: las **cuatro flores combinan entre sí**, y las **cuatro estaciones** también.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Todos los tipos de fichas de mahjong de GameLake: caracteres del 1 al 9, círculos del 1 al 9, bambú del 1 al 9, cuatro vientos, tres dragones (rojo, verde y blanco), cuatro flores y cuatro estaciones.",
          caption:
            "Las fichas de GameLake, pintadas como porcelana azul y blanca: tres palos de nueve (caracteres, círculos y bambú), cuatro vientos, tres dragones, cuatro flores y cuatro estaciones.",
        },
        {
          type: "table",
          head: ["Grupo", "Juego clásico", "GameLake", "Combina con"],
          rows: [
            [
              "Palos",
              "Círculos, bambúes y caracteres, del 1 al 9",
              "Caracteres, círculos y bambú, del 1 al 9, con un número pequeño en la esquina",
              "Mismo palo y número",
            ],
            [
              "Vientos",
              "Este, Sur, Oeste y Norte",
              "Los cuatro vientos",
              "El mismo viento",
            ],
            ["Dragones", "Rojo, verde y blanco", "中 rojo, 發 verde, marco blanco", "El mismo dragón"],
            ["Flores", "Cuatro flores", "Cuatro flores", "Cualquier flor"],
            ["Estaciones", "Cuatro estaciones", "Cuatro estaciones", "Cualquier estación"],
          ],
          caption:
            "Un juego completo tiene 144 fichas: cuatro de cada ficha de palo, viento y dragón, más una de cada flor y estación.",
        },
      ],
    },
    {
      heading: "Montajes y niveles",
      blocks: [
        {
          type: "p",
          text: "El montaje clásico es la **tortuga**: las 144 fichas en una forma ancha de varias capas de altura. GameLake usa pirámides más altas y estrechas que caben en la pantalla del móvil:",
        },
        {
          type: "table",
          head: ["Nivel", "Fichas", "Capas", "Ayuda"],
          rows: [
            ["Fácil", "72", "2", "Fichas bloqueadas apagadas"],
            ["Medio (y el Diario)", "108", "3", "Sin apagar"],
            ["Difícil", "144", "3", "Sin apagar"],
          ],
        },
        {
          type: "p",
          text: "Difícil usa el juego completo, así que cada ficha tiene exactamente tres gemelas repartidas. Fácil y Medio usan parte del juego, así que algunas fichas aparecen solo dos veces. Todos los tableros de GameLake se crean jugando una partida al revés, así que siempre se pueden despejar.",
        },
      ],
    },
    {
      heading: "Tu primer tablero",
      blocks: [
        {
          type: "p",
          text: "Empieza en Fácil, donde las fichas apagadas te muestran qué está libre. Antes de cada pareja, mira **todas** las fichas libres en lugar de coger la primera pareja que veas, y prefiere las fichas que están encima de una pila o al final de una fila larga: al quitarlas destapas más fichas nuevas. Si hay tres o cuatro fichas iguales libres a la vez, para y elige las dos que más abran el tablero.",
        },
        {
          type: "p",
          text: "Cuando el tablero parezca atascado, vuelve a mirar la capa de arriba del todo y los extremos de cada fila. A menudo hay una pareja delante de tus narices, y el juego te avisará si de verdad no hay ninguna.",
        },
      ],
    },
    {
      heading: "Mezclar, Deshacer, Enséñame y la puntuación",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mezclar** revuelve las fichas que quedan en una nueva colocación que todavía se puede terminar. Úsalo cuando no queden parejas; cuesta 50 puntos y el resultado de tres estrellas.",
            "**Deshacer** anula tu última pareja (hasta 40 seguidas) por 10 puntos.",
            "Con **Enséñame**, Hops ilumina una pareja y te explica por qué es buena, después de una búsqueda rápida para comprobar que no dejará el tablero atascado.",
            "**Combos:** cada pareja vale 10 puntos, y las parejas hechas a menos de cuatro segundos unas de otras multiplican ese valor, hasta por cinco.",
          ],
        },
        {
          type: "p",
          text: "¿Listo para despejar tableros más rápido y sin mezclar? Lee la [estrategia del Mahjong](/es/guias/estrategia-mahjong/). ¿Te gustan los rompecabezas de emparejar? Los [trucos para ordenar colores](/es/guias/trucos-ordenar-colores-water-sort/) y [cómo ganar al Buscaminas](/es/guias/como-ganar-buscaminas/) son buenas siguientes paradas.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuáles son las reglas del Mahjong Solitario?",
      "Quita todas las fichas emparejando fichas libres idénticas. Una ficha está libre cuando no tiene nada encima y su lado izquierdo o derecho está libre. Cualquier flor combina con cualquier flor y cualquier estación con cualquier estación.",
    ],
    [
      "¿El Mahjong Solitario es lo mismo que el Mahjong?",
      "No. El Mahjong es un juego para cuatro jugadores en el que robas y descartas para formar una mano. El Mahjong Solitario es un rompecabezas de parejas para una persona que solo usa las mismas fichas.",
    ],
    [
      "¿Por qué no puedo seleccionar una ficha en el Mahjong?",
      "Porque no está libre. O tiene otra ficha encima, o hay fichas tocando a la vez su lado izquierdo y su lado derecho. Quita antes una de ellas.",
    ],
    [
      "¿Las flores y las estaciones tienen que ser exactamente iguales?",
      "No. Cualquier flor combina con cualquier otra flor, y cualquier estación con cualquier otra estación.",
    ],
    [
      "¿Se pueden ganar todas las partidas de Mahjong Solitario?",
      "Con repartos al azar, no: algunos tableros no se pueden despejar. Todos los tableros de GameLake se crean para que se puedan despejar, y Mezclar mantiene eso.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
