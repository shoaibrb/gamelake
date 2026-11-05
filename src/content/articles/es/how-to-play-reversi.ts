import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "como-jugar-reversi",
  game: "reversi",
  title: "Cómo jugar al Reversi: reglas para principiantes",
  seoTitle: "Cómo jugar al Reversi: reglas para principiantes | GameLake",
  description:
    "Reglas del Reversi fáciles: las cuatro fichas iniciales, cómo encerrar y voltear, cuándo se pasa, cómo termina la partida y cómo se cuenta, con diagramas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El Reversi se juega en un tablero de 8×8 que empieza con **cuatro fichas en el centro**, dos de cada color. Los jugadores colocan por turnos una ficha de modo que **encierre una línea recta** de fichas rivales entre la ficha nueva y otra propia; todas las fichas encerradas se voltean a su color. Si no puedes encerrar nada, pasas. Cuando ninguno de los dos puede mover, gana quien tenga **más fichas**.",
  sections: [
    {
      heading: "El tablero y el comienzo",
      blocks: [
        {
          type: "p",
          text: "Necesitas un tablero de 8×8 (64 casillas) y 64 fichas con un color distinto en cada cara. Las columnas van de la a a la h y las filas del 1 al 8, así que cada casilla tiene un nombre, como d3.",
        },
        {
          type: "p",
          text: "La partida empieza con cuatro fichas en las cuatro casillas centrales, colocadas en diagonal: las dos fichas de cada jugador solo se tocan por una esquina. Empieza el color más oscuro. En el [Reversi de GameLake](/es/juegos/reversi/) tú juegas con los nenúfares verdes y empiezas, y Hops, la tortuga, juega con las flores de loto rosas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "La posición inicial del Reversi: fichas rosas en d4 y e5, fichas verdes en e4 y d5. Unos puntos marcan las cuatro primeras jugadas legales de las verdes: d3, c4, f5 y e6.",
          caption:
            "La posición inicial. Las cuatro primeras jugadas posibles de las verdes están marcadas con puntos, y cada una voltea una ficha rosa.",
        },
      ],
    },
    {
      heading: "Cómo funciona una jugada",
      blocks: [
        {
          type: "p",
          text: "En tu turno, coloca una ficha en una casilla vacía. La jugada solo es legal si **encierra** al menos una ficha de tu rival:",
        },
        {
          type: "ul",
          items: [
            "Mira las ocho direcciones desde la ficha nueva: izquierda, derecha, arriba, abajo y las cuatro diagonales.",
            "Una línea queda encerrada cuando una o más fichas rivales están en fila, sin huecos, entre tu ficha nueva y otra de tus fichas.",
            "Sin huecos: una casilla vacía en medio corta la línea.",
          ],
        },
        {
          type: "p",
          text: "Todas las fichas encerradas se voltean a tu color, **en todas las direcciones a la vez**. No puedes elegir voltear solo algunas.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Una posición de medio juego de Reversi en la que mueven las verdes. Unos puntos marcan las jugadas legales de las verdes; f6 está rodeada en verde.",
              caption:
                "Mueven las verdes. Los puntos son todas las jugadas legales; jugaremos f6 (rodeada).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "La misma posición después de que las verdes jueguen f6. Tres fichas que acaban de pasar a verde están remarcadas: d4 y e5 en la diagonal, y e6 al lado de la ficha nueva.",
              caption:
                "f6 encierra dos líneas: e5 y d4 en la diagonal hasta c3, y e6 en la fila hasta d6. Se voltean las tres.",
            },
          ],
        },
        {
          type: "p",
          text: "Los volteos no se encadenan. Solo cuentan las líneas que salen de la ficha que acabas de colocar, así que una ficha que se voltea no encierra nada más, aunque ahora cierre una línea por su cuenta.",
        },
      ],
    },
    {
      heading: "Cuando no puedes mover: pasar",
      blocks: [
        {
          type: "p",
          text: "Si ninguna casilla vacía te permite encerrar una ficha, **pasas** y tu rival vuelve a mover. Pasar no es opcional: si tienes una jugada legal, tienes que hacerla. En GameLake los puntos muestran tus jugadas legales y, si no hay ninguna, el juego pasa por ti.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Una posición de Reversi con ocho fichas verdes y cuatro rosas. Unos puntos marcan tres casillas, a3, b4 y d6, que son las jugadas legales de las rosas.",
          caption:
            "Las verdes tienen el doble de fichas pero ninguna jugada legal, porque ninguna casilla vacía encierra una ficha rosa. Las verdes pasan y las rosas juegan en una de las casillas con punto.",
        },
        {
          type: "p",
          text: "Esa posición ya es una buena lección: tener más fichas no significa que vayas ganando. Lo que cuenta es tener **jugadas**. Nuestra [guía de estrategia de Reversi](/es/guias/como-ganar-reversi/) se basa en esa idea.",
        },
      ],
    },
    {
      heading: "Cómo termina la partida y quién gana",
      blocks: [
        {
          type: "p",
          text: "La partida termina cuando **ninguno de los dos puede mover**. Normalmente es porque las 64 casillas están llenas, pero puede pasar antes, por ejemplo cuando un jugador se queda sin ninguna ficha.",
        },
        {
          type: "p",
          text: "Cuenta las fichas de cada color. Gana quien tenga más, y 32–32 es empate. En los torneos, las casillas que quedan vacías al final se suman a la cuenta del ganador. GameLake simplemente cuenta las fichas del tablero.",
        },
      ],
    },
    {
      heading: "Las reglas en resumen",
      blocks: [
        {
          type: "table",
          head: ["Regla", "Qué significa"],
          rows: [
            [
              "Comienzo",
              "Cuatro fichas en el centro, colocadas en diagonal. Empieza el color más oscuro (las verdes en GameLake).",
            ],
            [
              "Jugada legal",
              "Tiene que encerrar al menos una línea recta de fichas rivales.",
            ],
            [
              "Voltear",
              "Se voltean todas las fichas encerradas en todas las direcciones. Sin elegir y sin reacciones en cadena.",
            ],
            [
              "Pasar",
              "Solo cuando no tienes ninguna jugada legal. Entonces tu rival vuelve a jugar.",
            ],
            ["Final", "Cuando ninguno de los dos puede mover, normalmente con el tablero lleno."],
            ["Ganador", "Quien tenga más fichas. Si hay las mismas, es empate."],
          ],
        },
      ],
    },
    {
      heading: "El Reversi, antes y ahora",
      blocks: [
        {
          type: "p",
          text: "El Reversi se remonta a la Inglaterra victoriana, donde dos hombres, Lewis Waterman y John W. Mollett, afirmaron cada uno haberlo inventado en la década de 1880. En las primeras versiones el tablero empezaba vacío y los jugadores colocaban ellos mismos sus primeras fichas en las cuatro casillas centrales. El comienzo fijo en diagonal que se usa hoy viene de la versión lanzada en Japón en los años setenta con la marca Othello. Las reglas de GameLake son las modernas estándar.",
        },
      ],
    },
    {
      heading: "Jugar al Reversi en GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Toca un punto** para colocar tu nenúfar. Los puntos siempre muestran todas las jugadas legales.",
            "**Fácil, Medio o Difícil.** En Fácil comete muchos errores y suele regalar esquinas, en Medio mira dos jugadas por delante y en Difícil cinco, y juega a la perfección las últimas diez casillas.",
            "**2 jugadores.** Pasa el dispositivo entre turnos para jugar contra un amigo.",
            "**Enséñame.** Púlsalo para pedir una pista: Hops marca una buena jugada y te explica por qué con palabras sencillas.",
          ],
        },
      ],
    },
    {
      heading: "Tres consejos para tus primeras partidas",
      blocks: [
        {
          type: "ol",
          items: [
            "**Toma las esquinas.** Una ficha en una esquina nunca se puede voltear.",
            "**No juegues en las casillas junto a una esquina vacía**, sobre todo la diagonal. Suelen regalarle la esquina a tu rival.",
            "**No voltees todas las que puedas.** Voltear muchas al principio suele darle más jugadas a tu rival. Mejor déjale pocas opciones.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al Reversi?",
      "Se empieza con cuatro fichas en el centro. Por turnos, coloca una ficha que encierre una línea recta de fichas de tu rival contra una de las tuyas; las fichas encerradas pasan a tu color. Cuando ninguno de los dos puede mover, gana quien tenga más fichas.",
    ],
    [
      "¿Quién empieza en el Reversi?",
      "El color más oscuro, tradicionalmente las negras. En GameLake empiezan los nenúfares verdes.",
    ],
    [
      "¿Se puede pasar en el Reversi?",
      "Solo cuando no tienes ninguna jugada legal. Si alguna jugada encierra una ficha, tienes que jugar.",
    ],
    [
      "¿Hay que voltear todas las fichas que encierras?",
      "Sí. Se voltean todas las fichas encerradas en todas las direcciones. No puedes elegir.",
    ],
    [
      "¿Qué pasa si ninguno de los dos puede mover?",
      "La partida termina, aunque queden casillas vacías. Se cuentan las fichas y gana quien tenga más.",
    ],
    [
      "¿El Reversi siempre ha empezado con cuatro fichas en el centro?",
      "No. En las primeras versiones el tablero empezaba vacío y los jugadores colocaban ellos mismos sus primeras fichas en las cuatro casillas centrales. El comienzo fijo en diagonal llegó después y hoy es el estándar, también en GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
