import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-connect-4",
  slug: "como-ganar-4-en-raya",
  game: "connect4",
  title: "Cómo ganar al 4 en raya: la estrategia que funciona de verdad",
  seoTitle: "Cómo ganar al 4 en raya: estrategia ganadora | GameLake",
  description:
    "Empieza por el centro, crea amenazas una encima de otra, nunca juegues bajo la casilla ganadora de tu rival y aprovecha las filas pares e impares.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganar al 4 en raya, **juega pronto en la columna central**, porque forma parte del mayor número de líneas posibles. Bloquea en el acto cada tres en línea, nunca sueltes una ficha **justo debajo** de una casilla que tu rival necesita y crea dos amenazas a la vez, a ser posible **una encima de otra**, para que tu rival no pueda pararlas las dos. Con un juego perfecto, el primer jugador siempre puede ganar si empieza por el centro.",
  sections: [
    {
      heading: "¿Se puede ganar siempre al 4 en raya?",
      blocks: [
        {
          type: "p",
          text: "En el tablero estándar de 7 columnas y 6 filas, sí, si sales tú y juegas a la perfección. El 4 en raya (el juego que muchos conocen como Conecta 4) se resolvió por ordenador en 1988, por separado, por James Dow Allen y por Victor Allis: el **primer jugador puede forzar la victoria empezando en la columna central**. Si empieza en una de las dos columnas de al lado del centro, el juego perfecto lleva al empate; si empieza en cualquiera de las cuatro columnas exteriores, el segundo jugador puede forzar la victoria.",
        },
        {
          type: "p",
          text: "\"Juego perfecto\" significa aquí una secuencia comprobada por ordenador, demasiado larga para memorizarla, así que en las partidas reales contra personas (o contra Hops) gana quien comete menos errores. Los principios de abajo son la forma de cometer menos.",
        },
      ],
    },
    {
      heading: "1. Empieza por el centro",
      blocks: [
        {
          type: "p",
          text: "La columna central forma parte de más cuatro en raya posibles que cualquier otra. Si cuentas todas las líneas de cuatro horizontales, verticales y diagonales del tablero, una casilla de la columna central pertenece a entre 7 y 13 líneas, mientras que una casilla de una columna del borde pertenece solo a entre 3 y 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              ".......",
              "...G...",
            ],
            arrows: [3],
          },
          alt: "Un tablero de 4 en raya vacío con una sola ficha verde en el fondo de la columna central y una flecha encima de esa columna.",
          caption: "La mejor primera jugada: el fondo de la columna central.",
        },
        {
          type: "table",
          caption:
            "Cuántas líneas de cuatro posibles pasan por cada casilla (empezando por la fila de arriba).",
          head: ["Fila", "1", "2", "3", "4", "5", "6", "7"],
          rows: [
            ["6 (arriba)", "3", "4", "5", "7", "5", "4", "3"],
            ["5", "4", "6", "8", "10", "8", "6", "4"],
            ["4", "5", "8", "11", "13", "11", "8", "5"],
            ["3", "5", "8", "11", "13", "11", "8", "5"],
            ["2", "4", "6", "8", "10", "8", "6", "4"],
            ["1 (abajo)", "3", "4", "5", "7", "5", "4", "3"],
          ],
        },
        {
          type: "p",
          text: "Sigue ocupando casillas centrales durante la apertura, sobre todo en las columnas 3, 4 y 5. Las fichas de los bordes solo ayudan a un puñado de líneas.",
        },
      ],
    },
    {
      heading: "2. Busca siempre primero las amenazas",
      blocks: [
        {
          type: "p",
          text: "Antes de cada jugada, hazte dos preguntas, en este orden:",
        },
        {
          type: "ol",
          items: [
            "**¿Puedo ganar ahora mismo?** Busca tres fichas tuyas en línea con un hueco jugable.",
            "**¿Puede ganar mi rival en su próximo turno?** Si es así, bloquéalo, tuvieras lo que tuvieras pensado.",
          ],
        },
        {
          type: "p",
          text: "No te olvides de las diagonales. La mayoría de victorias y bloqueos que se escapan en las partidas informales son en diagonal, porque son las líneas más difíciles de ver.",
        },
      ],
    },
    {
      heading: "3. Nunca juegues debajo de la casilla ganadora de tu rival",
      blocks: [
        {
          type: "p",
          text: "Una amenaza no tiene por qué ser jugable todavía. Si tu rival tiene tres en línea y la cuarta casilla está en el aire, una fila más arriba, la casilla **de debajo** es veneno: quien la ocupe le regala al otro la casilla de encima. No toques esa columna e intenta que sea tu rival quien se vea obligado a jugar ahí.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              ".GOOOo.",
              "GOGGO.G",
            ],
          },
          alt: "Un tablero de 4 en raya. Las naranjas tienen tres fichas en línea en la segunda fila desde abajo, y la cuarta casilla (marcada) está encima de una casilla vacía del fondo de la columna 6. Si las verdes juegan en la columna 6, las naranjas pueden completar cuatro en la jugada siguiente.",
          caption:
            "Las naranjas necesitan la casilla marcada de la columna 6. Si las verdes sueltan ahora una ficha en la columna 6, las naranjas juegan encima y ganan.",
        },
      ],
    },
    {
      heading: "4. Crea dos amenazas a la vez",
      blocks: [
        {
          type: "p",
          text: "Una sola amenaza se bloquea sin más. Se gana creando **dos amenazas que tu rival no pueda tapar con una sola ficha**. Hay dos tipos:",
        },
        {
          type: "ul",
          items: [
            "**Una al lado de otra:** dos casillas distintas que se pueden jugar ya, por ejemplo un tres en línea abierto por los dos extremos en la fila de abajo. Tu rival tapa una y tú juegas la otra.",
            "**Apiladas:** dos de tus casillas ganadoras justo una encima de otra en la misma columna. Cuando alguien juega debajo, tú te quedas la de abajo; si tu rival la tapa, la de arriba pasa a ser jugable y ganas ahí.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              "G.O....",
              "OGGGg..",
              "OGGGg.O",
              "OOGO.OG",
            ],
            arrows: [4],
            rowNumbers: true,
          },
          alt: "Un tablero de 4 en raya en el que las verdes tienen dos tres en línea en las filas 2 y 3, y los dos necesitan la columna 5. Las dos casillas ganadoras están una encima de otra y la columna 5 está vacía.",
          caption:
            "Las dos casillas ganadoras de las verdes están apiladas en la columna 5 (filas 2 y 3). Si las naranjas juegan ahí, las verdes se quedan la fila 2. Si juegan las verdes, las naranjas tienen que tapar la fila 2 y las verdes ganan en la fila 3.",
        },
      ],
    },
    {
      heading: "5. Filas pares e impares (la idea avanzada)",
      blocks: [
        {
          type: "p",
          text: "Numera las filas del 1 al 6 desde abajo. Al final de la partida, el tablero suele llenarse columna a columna mientras los dos jugadores evitan las casillas envenenadas. Como el tablero tiene un número par de casillas (42), cuando todo se reduce a llenar una última columna desde abajo, el **primer jugador suele quedarse las casillas de las filas impares** (1, 3 y 5) y el **segundo, las de las filas pares** (2, 4 y 6).",
        },
        {
          type: "p",
          text: "De ahí sale una regla práctica muy útil de la teoría del juego:",
        },
        {
          type: "ul",
          items: [
            "**Si saliste tú,** busca amenazas en filas **impares**, sobre todo la 3 o la 5.",
            "**Si saliste segundo,** busca amenazas en filas **pares** (2, 4 o 6).",
          ],
        },
        {
          type: "p",
          text: "Una amenaza en la fila \"buena\" para ti suele valer más de lo que parece, porque puede que tu rival acabe obligado a jugar debajo cuando se quede sin jugadas seguras. Es una orientación, no una garantía (varias amenazas en columnas distintas se combinan de formas complicadas), pero explica por qué algunas partidas que parecen igualadas ya están decididas.",
        },
      ],
    },
    {
      heading: "Errores frecuentes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Construir una sola línea cada vez.** Tu rival la bloqueará. Haz jugadas que ayuden a dos líneas.",
            "**Olvidar las diagonales,** tanto al atacar como al defender.",
            "**Llenar una columna sin pensar en lo que va encima.** Cada ficha que sueltas deja jugable para tu rival la casilla de arriba.",
            "**Empezar por el borde.** Regalas el centro, que es lo que necesita el primer jugador.",
          ],
        },
        {
          type: "p",
          text: "Practica contra Hops, la tortuga, en GameLake: en Fácil calcula un par de jugadas por adelantado, en Medio cuatro y en Difícil seis, así que cada nivel pone un poco más a prueba las ideas de arriba. También puedes jugar contra un amigo en un mismo dispositivo. Quien empieza cambia en cada revancha, así que practicas los planes del primer y del segundo jugador. Si te gusta este tipo de juego, prueba [cómo ganar al tres en raya](/es/guias/como-ganar-tres-en-raya/), que se basa en la misma idea de la doble amenaza.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Hay algún truco para ganar siempre al 4 en raya?",
      "Solo para el primer jugador con un juego perfecto, que empieza en la columna central. En la práctica, juega por el centro, bloquea las amenazas, no juegues debajo de las casillas ganadoras de tu rival y crea dos amenazas a la vez.",
    ],
    [
      "¿El primer jugador gana siempre al 4 en raya?",
      "Con un juego perfecto en el tablero estándar de 7×6, sí: el primer jugador puede forzar la victoria empezando en la columna central. Casi nadie juega a la perfección, así que cualquiera de los dos puede ganar.",
    ],
    [
      "¿Cuál es la mejor primera jugada en el 4 en raya?",
      "El fondo de la columna central. Es la única primera jugada que gana contra una defensa perfecta.",
    ],
    [
      "¿Cuándo se resolvió el 4 en raya?",
      "En 1988, por James Dow Allen y, de forma independiente un par de semanas después, por Victor Allis.",
    ],
    [
      "¿Qué es una amenaza apilada en el 4 en raya?",
      "Dos de tus casillas ganadoras justo una encima de otra en la misma columna. Quien juegue debajo te da la de abajo, y si la tapan te dan la de arriba.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-win-chess-in-4-moves",
    "how-to-win-at-reversi",
  ],
};

export default article;
