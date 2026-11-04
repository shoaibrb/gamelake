import type { TranslatedArticle } from "../types";

const mobility = [
  "........",
  "........",
  "....P...",
  "..PPP...",
  "..PPPGGG",
  "..G.PGG.",
  "...GPG..",
  "...P....",
];

const xBefore = [
  "........",
  "........",
  "..PPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const xAfter = [
  "........",
  ".G......",
  "..GPP...",
  "...GPG..",
  "..GPPP..",
  "...G....",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-win-at-reversi",
  slug: "como-ganar-reversi",
  game: "reversi",
  title: "Cómo ganar al Reversi: esquinas, bordes y movilidad",
  seoTitle: "Cómo ganar al Reversi: esquinas y movilidad | GameLake",
  description:
    "Estrategia de Reversi que funciona: toma las esquinas, evita las casillas X y C, voltea menos fichas para limitar al rival y juega el final con paridad.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para ganar al Reversi, piensa en **esquinas y jugadas, no en cuántas fichas tienes**. Las fichas de las esquinas nunca se pueden voltear, así que toma las esquinas y no juegues en las casillas pegadas a una esquina vacía (las **casillas X y C**), que se la regalan a tu rival. En el medio juego, voltea pocas fichas y deja a tu rival con las menos jugadas posibles; solo importa la cuenta del final.",
  sections: [
    {
      heading: "Repaso rápido de las reglas",
      blocks: [
        {
          type: "p",
          text: "El Reversi (que también se vende con la marca Othello) se juega en un tablero de 8×8 que empieza con cuatro fichas en el centro, dos de cada color. En GameLake tú juegas con los nenúfares verdes y empiezas; Hops juega con las flores de loto rosas.",
        },
        {
          type: "ul",
          items: [
            "Cada jugada debe **encerrar** al menos una línea recta de fichas de tu rival (en horizontal, en vertical o en diagonal) entre la ficha nueva y otra tuya. Todas las fichas encerradas se voltean a tu color.",
            "Si no tienes ninguna jugada legal, **pasas** y tu rival vuelve a jugar.",
            "La partida termina cuando ninguno de los dos puede mover, normalmente con el tablero lleno. Gana quien tenga más fichas; si hay las mismas, es empate.",
          ],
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
            "El comienzo. Las verdes tienen cuatro primeras jugadas (puntos), y cada una voltea exactamente una ficha.",
        },
      ],
    },
    {
      heading: "Por qué contar fichas te engaña",
      blocks: [
        {
          type: "p",
          text: "Los principiantes voltean todas las fichas que pueden. Parece que vas ganando, pero las fichas cambian de manos durante toda la partida, y voltear muchas suele darle a tu rival más objetivos y más jugadas. En realidad, las partidas las decide quién se queda antes sin **jugadas buenas**. Los buenos jugadores suelen tener menos fichas que su rival durante casi toda la partida y aun así ganan con holgura la cuenta final.",
        },
        {
          type: "p",
          text: "Así que, en lugar de preguntarte \"¿cuántas fichas voltea esto?\", hazte dos preguntas antes de cada jugada: ¿regala una esquina? y ¿cuántas respuestas le deja a mi rival?",
        },
      ],
    },
    {
      heading: "Las esquinas: las casillas que no se pueden voltear",
      blocks: [
        {
          type: "p",
          text: "Una ficha solo se puede voltear si queda encerrada en línea entre dos fichas rivales. Una ficha en la esquina no tiene casillas más allá en ninguna dirección, así que **nunca** se puede voltear. Mejor aún, una esquina te permite construir una fila de fichas seguras por los dos bordes de al lado. Toma una esquina siempre que puedas y planea tus jugadas para que tu rival se vea obligado a regalarte una.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
              "........",
            ],
            good: ["a1", "h1", "a8", "h8"],
            bad: ["b2", "g2", "b7", "g7"],
            labels: {
              a1: "★",
              h1: "★",
              a8: "★",
              h8: "★",
              b2: "X",
              g2: "X",
              b7: "X",
              g7: "X",
              b1: "C",
              a2: "C",
              g1: "C",
              h2: "C",
              a7: "C",
              b8: "C",
              h7: "C",
              g8: "C",
            },
          },
          alt: "Un tablero de Reversi vacío. Las cuatro esquinas están rodeadas en verde y marcadas con estrellas. Las casillas en diagonal junto a cada esquina (b2, g2, b7, g7) están marcadas con X y rodeadas en naranja. Las casillas del borde junto a cada esquina están marcadas con C.",
          caption:
            "Las esquinas (★) son las mejores casillas del tablero. Las casillas X están en diagonal junto a una esquina, y las casillas C a su lado, en el borde.",
        },
      ],
    },
    {
      heading: "Casillas X y casillas C: no regales esquinas",
      blocks: [
        {
          type: "p",
          text: "Las **casillas X** (b2, g2, b7 y g7) son las más peligrosas del tablero mientras su esquina está vacía. Si pones una ficha ahí, tu rival suele conseguir una línea desde la esquina que pasa justo por ella. Las **casillas C** (las del borde pegadas a una esquina, como b1 y a2) tienen el mismo riesgo a lo largo del borde, aunque con algo menos de frecuencia.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "reversi", rows: xBefore, bad: ["b2"] },
              alt: "Una posición de Reversi. La esquina a1 está vacía. Las verdes podrían jugar en b2, la casilla X, que voltearía la ficha rosa de c3.",
              caption: "Mueven las verdes. b2 voltea c3, así que parece inofensiva...",
            },
            {
              diagram: {
                kind: "reversi",
                rows: xAfter,
                good: ["a1"],
                flips: ["b2", "c3", "d4"],
              },
              alt: "La misma posición después de que las verdes jueguen en b2. Ahora las rosas pueden jugar en la esquina a1 y voltear las fichas verdes de b2, c3 y d4 a lo largo de la diagonal hasta su ficha de e5.",
              caption:
                "...pero ahora las rosas toman la esquina a1 y les dan la vuelta a b2, c3 y d4.",
            },
          ],
        },
        {
          type: "p",
          text: "Cuando una esquina ya está ocupada, sus casillas X y C dejan de ser peligrosas, y a menudo son buenas casillas para rellenar. Al final de la partida, jugar en una casilla C también puede estar bien si tu rival no puede usarla para llegar a la esquina. Si dudas, compruébalo: después de mi jugada, ¿puede jugar en la esquina?",
        },
      ],
    },
    {
      heading: "Movilidad: voltea menos y deja menos respuestas",
      blocks: [
        {
          type: "p",
          text: "La **movilidad** es el número de jugadas legales que tienes. Si tu rival solo tiene una o dos jugadas, puede que tenga que hacer una que no quiere, como una casilla X. Le quitas movilidad con **jugadas tranquilas**: jugadas que voltean pocas fichas, a ser posible rodeadas de otras fichas en lugar de mirando a casillas vacías.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: mobility,
            dots: ["b3", "c3", "d3", "f3", "b5", "d6"],
            good: ["d6"],
            bad: ["c3"],
          },
          alt: "Una posición de medio juego de Reversi en la que mueven las verdes, con seis jugadas legales marcadas. c3 está rodeada en naranja y d6 en verde.",
          caption:
            "Mueven las verdes. c3 voltea 4 fichas pero le deja a las rosas 15 respuestas. d6 voltea solo 1 y le deja solo 6.",
        },
        {
          type: "p",
          text: "Las fichas que tocan casillas vacías se llaman **fichas de frontera**. Cada una de las tuyas es un posible punto de apoyo para la siguiente jugada de tu rival, así que intenta mantener tus fichas en un grupo compacto con pocas casillas vacías al lado y deja que tu rival se quede con los muros largos y abiertos.",
        },
      ],
    },
    {
      heading: "Los bordes: útiles, pero no seguros por sí solos",
      blocks: [
        {
          type: "p",
          text: "Las fichas del borde solo se pueden voltear a lo largo del borde, lo que las hace más difíciles de atacar que las del centro. Pero una ficha del borde con casillas vacías a los dos lados puede quedar encerrada, y lanzarse pronto a por un borde suele costar movilidad. Una buena jugada en el borde es una que tu rival no pueda atacar enseguida desde el otro lado y que no abra camino hacia una esquina.",
        },
      ],
    },
    {
      heading: "La paridad y el final",
      blocks: [
        {
          type: "p",
          text: "Cerca del final, el tablero se divide en pequeñas zonas de casillas vacías. Quien hace la **última jugada en una zona** voltea fichas que ya no se pueden recuperar, así que te interesa cerrar tú las zonas. Esta idea se llama **paridad**: si ninguno de los dos pasa, el jugador que mueve segundo hace la última jugada de la partida y, en general, compensa responder a tu rival dentro de la misma zona y dejar zonas con un número impar de casillas donde puedas jugar el último.",
        },
        {
          type: "ol",
          items: [
            "Cuenta las casillas vacías de cada zona antes de elegir en cuál jugar.",
            "Prefiere jugadas que dejen a tu rival sin una buena jugada en una zona, o sin ninguna jugada. Que pase te regala un turno extra.",
            "Cuando queden unas diez casillas, deja de pensar en estrategia y cuenta: ¿qué jugada te da más fichas al final del todo?",
          ],
        },
      ],
    },
    {
      heading: "Practica en GameLake",
      blocks: [
        {
          type: "p",
          text: "Juega contra Hops en **Fácil**, **Medio** o **Difícil**, o contra un amigo en la misma pantalla. En Fácil solo mira una jugada por delante y regala esquinas a menudo, así que es un buen sitio para practicar cómo tomarlas. En Medio mira dos jugadas por delante, y en Difícil cinco, y juega a la perfección las últimas diez casillas.",
        },
        {
          type: "p",
          text: "Pulsa **Enséñame** para pedir una pista cuando quieras. Hops rodea una jugada fuerte y te da el motivo más sencillo: tomar una esquina, bloquear una, evitar una casilla junto a una esquina vacía (aro naranja), dejar a tu rival con menos respuestas o, cerca del final, el margen exacto de victoria que ha calculado.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia en el Reversi?",
      "Toma las esquinas, evita las casillas junto a las esquinas vacías y deja a tu rival con pocas jugadas volteando pocas fichas en el medio juego. Cuenta fichas solo al final.",
    ],
    [
      "¿Es bueno voltear muchas fichas en el Reversi?",
      "Normalmente no, antes del final. Voltear muchas le da a tu rival más jugadas y más objetivos. Las jugadas tranquilas que voltean una o dos fichas suelen ser más fuertes.",
    ],
    [
      "¿Qué son las casillas X y las casillas C?",
      "Las casillas X (b2, g2, b7, g7) están en diagonal junto a una esquina; las casillas C están junto a una esquina, en el borde. Mientras esa esquina esté vacía, jugar ahí suele permitir que tu rival la tome.",
    ],
    [
      "¿Quién empieza en el Reversi?",
      "Tradicionalmente empiezan las fichas oscuras. En GameLake empiezan los nenúfares verdes (tú).",
    ],
    [
      "¿El Reversi puede terminar en empate?",
      "Sí. Si los dos jugadores tienen el mismo número de fichas cuando nadie puede mover, la partida es empate.",
    ],
    [
      "¿Quién inventó el Reversi?",
      "El Reversi nació en Inglaterra en la década de 1880. Dos ingleses, Lewis Waterman y John W. Mollett, afirmaron cada uno haberlo inventado en 1883.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "how-to-win-checkers",
    "how-to-win-tic-tac-toe",
  ],
};

export default article;
