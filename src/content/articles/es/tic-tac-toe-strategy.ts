import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "tic-tac-toe-strategy",
  slug: "estrategia-tres-en-raya",
  game: "tictactoe",
  title: "Estrategia del tres en raya: todas las aperturas explicadas",
  seoTitle: "Estrategia del tres en raya: todas las aperturas | GameLake",
  description:
    "Esquina, centro o lateral: cada primera jugada del tres en raya, las respuestas que aguantan y las que pierden, y cómo hacer y frenar jugadas dobles.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El tres en raya tiene tres tipos de primera jugada: una **esquina**, el **centro** o un **lateral**. Las tres acaban en empate con un juego perfecto, pero se diferencian en cuántas respuestas pierden. Contra una esquina, 7 de las 8 respuestas pierden y solo aguanta el centro. Contra el centro, pierden las 4 respuestas en lateral. Contra un lateral, pierden 4 de las 8. Toda victoria sale de una **jugada doble**, y toda defensa segura la frena antes de que se forme.",
  sections: [
    {
      heading: "Las tres aperturas de un vistazo",
      blocks: [
        {
          type: "p",
          text: "Por simetría solo hay tres primeras jugadas distintas: las cuatro esquinas son la misma jugada girada, y lo mismo pasa con los cuatro laterales. Comprobamos todas las respuestas a cada una con un programa minimax, el mismo tipo de búsqueda completa que usa Hops, la tortuga, en Difícil, y separamos las respuestas que aguantan el empate de las que pierden contra un juego correcto.",
        },
        {
          type: "table",
          head: [
            "La X abre en…",
            "Respuestas de la O que aguantan el empate",
            "Respuestas de la O que pierden",
          ],
          rows: [
            ["**Una esquina**", "El centro (1 de 8)", "Las otras 7"],
            ["**El centro**", "Cualquier esquina (4 de 8)", "Cualquier lateral (4)"],
            [
              "**Un lateral**",
              "El centro, las dos esquinas junto a la X o el lateral opuesto (4 de 8)",
              "Los dos laterales junto a la X o las dos esquinas lejanas (4)",
            ],
          ],
          caption:
            "Comprobado con una búsqueda por ordenador de todas las posiciones. La X siempre sale primero.",
        },
        {
          type: "p",
          text: "Así que la esquina es la mejor apertura en la práctica: es igual de segura que el centro y le deja a tu rival el camino más estrecho. Si juegas segundo, la tabla es todo tu plan de defensa en tres líneas. Esta guía repasa cada apertura una por una. Para la versión corta, mira [cómo ganar siempre al tres en raya](/es/guias/como-ganar-tres-en-raya/).",
        },
      ],
    },
    {
      heading: "Apertura en esquina: cómo pierden las malas respuestas",
      blocks: [
        {
          type: "p",
          text: "Todas las respuestas perdedoras a una esquina caen igual: la X crea una amenaza, la O tiene que tapar y la siguiente jugada de la X amenaza dos líneas a la vez. Dos ejemplos que no verás en casi ninguna guía:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 en la esquina superior izquierda, O2 en la superior derecha, X3 en la inferior izquierda, O4 en el lateral izquierdo y X5 en la esquina inferior derecha. El centro y el lateral de abajo están marcados como las dos casillas ganadoras de la X.",
              caption:
                "La O ocupa la **otra esquina** del mismo lado. X3 amenaza la columna izquierda, O4 tapa y X5 hace una jugada doble con la fila de abajo y la diagonal.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 en la esquina superior izquierda, O2 en el lateral derecho, X3 en el centro, O4 en la esquina inferior derecha y X5 en la superior derecha. El lateral de arriba y la esquina inferior izquierda están marcados como las dos casillas ganadoras de la X.",
              caption:
                "La O ocupa un **lateral lejano**. X3 en el centro amenaza la diagonal, O4 tapa y X5 hace una jugada doble con la fila de arriba y la otra diagonal.",
            },
          ],
        },
        {
          type: "p",
          text: "Las demás respuestas perdedoras funcionan igual. Contra la esquina opuesta, la X ocupa una tercera esquina, obliga a tapar en el lateral de en medio y hace la jugada doble con la última esquina. Contra un lateral junto a la X, la X ocupa el centro, obliga a tapar en la esquina lejana y hace la jugada doble por el lado.",
        },
        {
          type: "tip",
          text: "Con la O, la apertura en esquina es sencilla: **ocupa el centro, siempre**. Después, si la X ocupa la esquina opuesta, responde con un lateral, nunca con una esquina.",
        },
      ],
    },
    {
      heading: "Apertura en el centro: la respuesta en esquina y una trampa en espejo",
      blocks: [
        {
          type: "p",
          text: "Si la X empieza en el centro, la O tiene que responder en una esquina, y eso aguanta el empate. La continuación más exigente de la X es la **esquina opuesta**. Ahora el consejo se invierte: en esta posición la O tiene que ocupar **otra esquina**. Cualquier lateral pierde.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 en el centro, O2 en la esquina superior izquierda, X3 en la inferior derecha, O4 en el lateral de arriba y X5 en la esquina superior derecha. El lateral derecho y la esquina inferior izquierda están marcados como las dos casillas ganadoras de la X.",
          caption:
            "O4 en un lateral amenaza la fila de arriba, pero X5 la tapa y en el mismo movimiento hace una jugada doble con la columna derecha y la diagonal.",
        },
        {
          type: "p",
          text: "Compáralo con la apertura en esquina, donde la O está en el centro entre dos esquinas de la X y tiene que jugar un lateral. Las posiciones se parecen, pero quién tiene el centro decide la respuesta correcta. La prueba es la misma en los dos casos: después de tu jugada, ¿puede la X hacer un movimiento que te tape **y** cree dos amenazas? Si es así, elige otra casilla.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 en el centro, O2 en la esquina superior izquierda y X3 en la inferior derecha. Las dos esquinas libres están rodeadas en verde como seguras; los cuatro laterales, en naranja como perdedores.",
          caption:
            "Le toca a la O después de centro, esquina y esquina opuesta. Cualquiera de las dos esquinas libres (verde) aguanta. Todos los laterales (naranja) pierden.",
        },
      ],
    },
    {
      heading: "Apertura en lateral: rara, y ese es el peligro",
      blocks: [
        {
          type: "p",
          text: "Casi nadie abre en un lateral, así que casi nadie sabe cómo responder. La mitad de las respuestas de la O son seguras: el centro, cualquiera de las esquinas que tocan la X o el lateral justo enfrente. La otra mitad pierde, y entre ellas están las dos que parecen más naturales, los laterales justo al lado de la X.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 en el lateral de arriba. Aros verdes en las esquinas de arriba, el centro y el lateral de abajo; aros naranjas en los laterales izquierdo y derecho y en las dos esquinas de abajo.",
              caption:
                "Contra una apertura en el lateral de arriba, las respuestas verdes aguantan el empate y las naranjas pierden.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 en el lateral de arriba, O2 en el lateral izquierdo, X3 en la esquina superior izquierda, O4 en la superior derecha y X5 en el centro. El lateral de abajo y la esquina inferior derecha están marcados como las dos casillas ganadoras de la X.",
              caption:
                "O2 en el lateral junto a la X pierde: X3 amenaza la fila de arriba, O4 tapa y X5 hace una jugada doble con la columna central y la diagonal.",
            },
          ],
        },
        {
          type: "p",
          text: "Las mismas tres jugadas (esquina, bloqueo obligado y centro) también ganan contra una respuesta en cualquiera de las esquinas lejanas. Vale la pena recordarlo con la X: una apertura en lateral es un buen arma sorpresa contra alguien que solo conoce las reglas de la esquina y el centro.",
        },
      ],
    },
    {
      heading: "Jugadas dobles: así se gana cualquier partida",
      blocks: [
        {
          type: "p",
          text: "Una jugada doble es un solo movimiento que te deja dos líneas a las que les falta una ficha. Tu rival puede tapar una, así que completas la otra. En una partida entre dos jugadores cuidadosos, la jugada doble es la única forma de que alguien gane.",
        },
        {
          type: "p",
          text: "Las jugadas dobles salen de las casillas que están en muchas líneas. El centro está en 4 de las 8 líneas, cada esquina en 3 y cada lateral solo en 2, y por eso casi todas las jugadas dobles usan el centro o dos esquinas. Vuelve a mirar los diagramas: cada X5 ganadora está donde se cruzan dos líneas de la X.",
        },
        {
          type: "p",
          text: "El otro ingrediente es la **jugada que obliga**. Una jugada doble necesita dos movimientos libres para prepararse, y tu rival juega uno entre medias. Una amenaza lo resuelve: decide su respuesta por él y pone su ficha en una casilla que no estropea tu plan.",
        },
      ],
    },
    {
      heading: "Cómo frenar una jugada doble antes de que ocurra",
      blocks: [
        {
          type: "p",
          text: "Tapar una línea de dos es fácil de recordar. Ver una jugada doble un movimiento antes es la verdadera habilidad defensiva. Cuando tu rival podría hacer una jugada doble en su siguiente turno, tienes dos salidas:",
        },
        {
          type: "ol",
          items: [
            "**Ocupa tú la casilla de la jugada doble**, si solo hay una.",
            "**Crea una amenaza propia** que le obligue a tapar en una casilla que **no** sea una casilla de jugada doble para él.",
          ],
        },
        {
          type: "p",
          text: "La segunda tiene truco. En la posición esquina, centro y esquina opuesta, que la O ocupe una esquina sí crea una amenaza, pero el bloqueo obligado de la X cae en la última esquina, que es justo la casilla de la jugada doble. La X tapa y hace la jugada doble en el mismo movimiento. Una amenaza desde un lateral, en cambio, obliga a la X a ir a un lateral, donde no hace nada.",
        },
      ],
    },
    {
      heading: "Una lista que nunca pierde",
      blocks: [
        {
          type: "p",
          text: "Repasa esta lista antes de cada jugada y haz lo primero que se cumpla. La probamos contra todas las secuencias posibles de jugadas del rival, saliendo primero y segundo, y no perdió ni una partida.",
        },
        {
          type: "ol",
          items: [
            "**Ganar**: completa tu propia línea de tres.",
            "**Tapar**: frena su línea de dos.",
            "**Jugada doble**: crea dos amenazas a la vez.",
            "**Frenar su jugada doble**: ocupa la casilla de la jugada doble, o crea una amenaza cuyo bloqueo no sea una casilla de jugada doble para él.",
            "**El centro**, si está libre.",
            "**La esquina opuesta** a una de las suyas.",
            "**Cualquier esquina libre.**",
            "**Cualquier lateral libre.**",
          ],
        },
      ],
    },
    {
      heading: "Practica las aperturas contra Hops",
      blocks: [
        {
          type: "p",
          text: "En el [tres en raya de GameLake](/es/juegos/tres-en-raya/) tú juegas con la X de tiza blanca y Hops con la O de tiza amarilla, y la primera jugada cambia después de cada partida, así que practicas los dos lados de cada apertura. En **Fácil** Hops hace una jugada al azar más veces que no, y en **Medio** más o menos una de cada cuatro jugadas es al azar, así que esos niveles son donde dan fruto las trampas de esta guía. En **Difícil** explora todas las posiciones, así que un empate ahí significa que te has defendido a la perfección. También puedes elegir **2 jugadores** para probar la apertura en lateral con un amigo.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor primera jugada en el tres en raya?",
      "Una esquina. Como todas las aperturas, acaba en empate con un juego perfecto, pero 7 de las 8 respuestas pierden, así que le da a tu rival más oportunidades de equivocarse.",
    ],
    [
      "¿Qué hago si mi rival empieza en una esquina?",
      "Ocupa el centro. Es la única respuesta que no pierde. Si después ocupa la esquina opuesta, juega un lateral, no una esquina.",
    ],
    [
      "¿Qué hago si mi rival empieza en el centro?",
      "Ocupa una esquina; cualquier lateral pierde. Si después ocupa la esquina opuesta a la tuya, ocupa una de las dos esquinas que quedan.",
    ],
    [
      "¿Y si el primer jugador empieza en un lateral?",
      "Ocupa el centro, una esquina que toque su ficha o el lateral justo enfrente. Los dos laterales junto a su ficha y las dos esquinas lejanas pierden.",
    ],
    [
      "¿Cuántas partidas posibles de tres en raya hay?",
      "255 168 partidas distintas si cuentas todos los órdenes de jugadas y paras cuando alguien gana. Los giros y las simetrías reducen mucho esa cifra, y con un juego perfecto las tres aperturas acaban en empate.",
    ],
    [
      "¿Puede ganar el segundo jugador al tres en raya?",
      "Solo si el primer jugador se equivoca. El primer jugador siempre puede asegurarse al menos el empate, y el segundo también.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
