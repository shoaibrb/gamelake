import type { CardsDiagram, TranslatedArticle } from "../types";

/** A Golf deal, column by column from the top card to the bottom (playable) one. */
const DEAL = [
  ["K♠", "4♦", "9♣", "2♥", "7♣"],
  ["3♣", "J♥", "6♠", "Q♦", "5♥"],
  ["8♦", "A♠", "10♣", "4♥", "9♦"],
  ["6♦", "Q♣", "2♠", "J♣", "8♠"],
  ["A♥", "7♦", "K♣", "3♥", "10♠"],
  ["5♣", "9♠", "4♣", "7♥", "J♦"],
  ["10♥", "2♣", "8♣", "A♦", "6♥"],
];

const piles: Pick<CardsDiagram, "top" | "topLabels"> = {
  top: [{ backs: 16 }, { card: "6♣" }, null, null, null, null, null],
  topLabels: [
    { from: 0, to: 0, text: "Mazo" },
    { from: 1, to: 1, text: "Montón" },
  ],
};

const article: TranslatedArticle = {
  source: "how-to-play-golf-solitaire",
  slug: "como-jugar-solitario-golf",
  game: "golf",
  title: "Cómo jugar al Solitario Golf: reglas, puntuación y par",
  seoTitle: "Cómo jugar al Solitario Golf: reglas | GameLake",
  description:
    "Reglas del Solitario Golf: siete columnas de cinco, cartas una más alta o más baja al montón, el mazo, reyes y ases, el par y una vuelta de nueve hoyos.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "En el Solitario Golf se reparten **35 cartas boca arriba en siete columnas de cinco** y hay que despejarlas sobre un único montón. La carta de abajo de cualquier columna puede ir al montón si es **una más alta o una más baja** que la carta de arriba, sin importar el palo: un 7 va sobre un 6 o un 8. Si nada encaja, sacas una carta nueva del mazo. Como en el golf de verdad, **menos es mejor**: cada hoyo puntúa las cartas que dejas.",
  sections: [
    {
      heading: "La preparación",
      blocks: [
        {
          type: "p",
          text: "El Golf se juega con una baraja francesa de 52 cartas. Reparte **siete columnas de cinco cartas**, todas boca arriba y solapadas para que se lean todas: 35 cartas en total. Las otras **17 cartas** forman el mazo. Da la vuelta a la primera para empezar el **montón** (también llamado descarte), y quedan 16 cartas en el mazo.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", ...piles, columns: DEAL.map((up) => ({ up })), numbers: true },
          alt: "Un reparto de Solitario Golf: siete columnas de cinco cartas boca arriba. Encima, el mazo boca abajo y el montón con el 6 de tréboles arriba.",
          caption: "Un reparto nuevo: siete columnas de cinco, el mazo y el 6♣ que empieza el montón.",
        },
        {
          type: "p",
          text: "En GameLake el mazo y el montón están debajo de las columnas, y una pequeña etiqueta en el mazo indica cuántas cartas le quedan.",
        },
      ],
    },
    {
      heading: "La regla: una más alta o una más baja",
      blocks: [
        {
          type: "p",
          text: "Solo se puede mover **la carta de abajo de cada columna** (la que no tiene nada encima). Va al montón si está **justo un valor por encima o por debajo** de la carta de arriba. El palo y el color no importan. Entonces pasa a ser la nueva carta de arriba, y la siguiente tiene que encajar con ella.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            ...piles,
            columns: DEAL.map((up) => ({ up })),
            ring: ["c0", "c1"],
            arrows: [["c1", "t1"]],
            numbers: true,
          },
          alt: "El mismo reparto. El 7 de tréboles abajo en la columna 1 y el 5 de corazones abajo en la columna 2 están rodeados en verde lima, y una flecha lleva el 5 de corazones sobre el 6 de tréboles del montón.",
          caption: "Sobre el 6♣ puedes jugar el 7♣ o el 5♥. Cada carta que juegas destapa la que tiene encima.",
        },
        {
          type: "p",
          text: "Así puedes subir y bajar como quieras: 6, 5, 6, 7, 8, 7… Cada carta que juegas es una carta menos en la mesa, y una serie de jugadas seguidas sin tocar el mazo se llama **racha**. Toca una carta libre para jugarla o arrástrala al montón. En **Fácil**, las cartas que encajan se iluminan.",
        },
      ],
    },
    {
      heading: "Reyes y ases en cada nivel",
      blocks: [
        {
          type: "p",
          text: "Los extremos de la baraja son donde más cambian las reglas del Golf de una mesa a otra. GameLake usa una regla del rey distinta en cada nivel, de la más amable a la más estricta de las tradicionales:",
        },
        {
          type: "table",
          head: ["Nivel", "Sobre un rey", "Sobre un as", "La regla"],
          rows: [
            ["Fácil", "Reina o as", "2 o rey", "El rey y el as son vecinos (Q–K–A–2)"],
            ["Medio", "Reina", "2", "No se da la vuelta"],
            ["Difícil", "Nada", "2", "Un rey en el montón corta la racha"],
          ],
          caption: "El hoyo del día usa las reglas de Medio. Un rey siempre puede ir sobre una reina.",
        },
        {
          type: "tip",
          text: "En Difícil, un rey en el montón te obliga a sacar del mazo a continuación. Juega los reyes cuando no encaje nada más.",
        },
      ],
    },
    {
      heading: "El mazo",
      blocks: [
        {
          type: "p",
          text: "Cuando no encaja ninguna carta de abajo, toca el mazo: su carta de arriba pasa boca arriba al montón y es la carta sobre la que jugar. El mazo se recorre **una sola vez**, no se vuelve a repartir. También puedes sacar una carta aunque algo encaje, y a veces es lo más inteligente (mira la [guía de estrategia](/es/guias/estrategia-solitario-golf/)).",
        },
        {
          type: "p",
          text: "El hoyo termina cuando las columnas quedan vacías, o cuando se acaba el mazo y ninguna carta de abajo encaja en el montón.",
        },
      ],
    },
    {
      heading: "La puntuación de un hoyo",
      blocks: [
        {
          type: "p",
          text: "El Golf se puntúa como el golf: **cuanto menos, mejor**. Un hoyo puntúa **un punto por cada carta que queda en las columnas**. Si despejas las 35, puntúa **menos uno por cada carta del mazo que no necesitaste**.",
        },
        {
          type: "table",
          head: ["Cómo terminó el hoyo", "Puntuación"],
          rows: [
            ["Quedan 4 cartas en las columnas", "4"],
            ["Queda 1 carta en las columnas", "1"],
            ["Columnas despejadas con la última carta del mazo", "0"],
            ["Columnas despejadas con 5 cartas de sobra en el mazo", "−5"],
          ],
          caption: "El mejor hoyo posible es −16: todas las cartas fuera sin sacar ni una carta del mazo.",
        },
        {
          type: "p",
          text: "Cada hoyo tiene además un **par de 3, 4 o 5**: más o menos lo que hace un jugador constante en ese reparto. Si lo mejoras en uno, el juego lo llama **Birdie**; en dos, **Eagle**. Uno por encima es un **Bogey** y dos, un **Doble bogey**.",
        },
      ],
    },
    {
      heading: "Una vuelta de nueve hoyos",
      blocks: [
        {
          type: "p",
          text: "Una vuelta son **nueve hoyos**, cada uno con un reparto distinto. La barra de arriba muestra el **Hoyo** (1/9, 2/9…), su **Par** y tu resultado frente al par hasta ahora (E significa que vas al par). La **Tarjeta** de debajo de la mesa se rellena hoyo a hoyo, con los hoyos bajo par en un círculo, los de sobre par en un cuadrado y el **Total** al final. Después de cada hoyo, pulsa **Siguiente hoyo**.",
        },
        {
          type: "ul",
          items: [
            "Termina la vuelta **al par o por debajo** para ganarla. Por encima del par la vuelta también cuenta como terminada.",
            "**Deshacer** anula movimientos durante un hoyo. Si un hoyo se queda sin movimientos, aún puedes deshacer y probar otro camino; un hoyo despejado ya queda apuntado.",
            "**Nueva vuelta** reparte nueve hoyos nuevos.",
          ],
        },
      ],
    },
    {
      heading: "Niveles, el hoyo del día y Enséñame",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Regla del rey", "Repartos"],
          rows: [
            ["Fácil", "El rey y el as son vecinos", "Los repartos más amables; las cartas que encajan se iluminan"],
            ["Medio", "Una reina puede ir sobre un rey", "Todos los repartos que el solucionador puede despejar"],
            ["Difícil", "Nada sobre un rey", "Repartos más duros, par 4 o 5"],
            ["Diario", "Como Medio", "Un hoyo, el mismo para todos cada día"],
          ],
        },
        {
          type: "p",
          text: "Muchos repartos de Golf al azar no se pueden despejar. Todos los de GameLake están **comprobados por un solucionador** con las reglas de su nivel, así que las 35 cartas siempre pueden salir. El **hoyo del día** solo cuenta como hecho si despejas todas las cartas; si te quedas sin movimientos, repite el hoyo o deshaz unas jugadas.",
        },
        {
          type: "p",
          text: "¿Atascado? Pulsa **Enséñame**. Hops le pide al solucionador la jugada que mantiene la mesa despejable, la resalta y explica el motivo en una línea, por ejemplo que empieza la racha más larga o que destapa una carta útil. Si ya no es posible despejarlo todo, te muestra la jugada que deja menos cartas.",
        },
      ],
    },
    {
      heading: "Un primer hoyo, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "Mira la carta de arriba del montón y busca todas las cartas de abajo que estén un valor por encima o por debajo.",
            "Antes de tocar, sigue cada opción unas cartas más allá: ¿cuál mantiene la racha más tiempo?",
            "Juega la racha hasta que nada encaje.",
            "Saca una carta del mazo y vuelve a mirar.",
            "Repite hasta que las columnas queden vacías o se acabe el mazo, y pulsa **Siguiente hoyo**.",
          ],
        },
        {
          type: "p",
          text: "¿Quieres más? La [estrategia del Solitario Golf](/es/guias/estrategia-solitario-golf/) explica cómo planear rachas largas y cuándo sacar del mazo. Si te gusta este tipo de juego, el [Solitario TriPeaks](/es/guias/como-jugar-solitario-tripeaks/) usa la misma regla de una más o una menos en tres picos, y el [solitario Pirámide](/es/guias/como-jugar-solitario-piramide/) junta parejas que suman 13. O [juega al Solitario Golf](/es/juegos/solitario-golf/) ahora.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al Solitario Golf?",
      "Reparte siete columnas de cinco cartas boca arriba y pon una carta del mazo en el montón. Pasa la carta de abajo de cualquier columna al montón si es una más alta o una más baja que la de arriba, sin importar el palo. Si nada encaja, saca otra carta del mazo. Despeja las columnas para la mejor puntuación.",
    ],
    [
      "¿Cómo se puntúa el Solitario Golf?",
      "Menos es mejor. Un hoyo puntúa un punto por cada carta que queda en las columnas. Si las despejas todas, cada carta del mazo que no usaste resta uno. En GameLake una vuelta son nueve hoyos, cada uno con par 3, 4 o 5.",
    ],
    [
      "¿Se puede poner un rey sobre un as en el Solitario Golf?",
      "Solo en Fácil, donde el rey y el as son vecinos. En Medio (y en el Diario) no se da la vuelta, pero una reina puede ir sobre un rey. En Difícil no va nada sobre un rey.",
    ],
    [
      "¿Importa el palo en el Solitario Golf?",
      "No. Solo cuenta el valor: cualquier 8 va sobre cualquier 7 o 9.",
    ],
    [
      "¿Se puede recorrer el mazo más de una vez?",
      "No. En el Golf cada carta del mazo se saca una sola vez. Cuando el mazo está vacío y ninguna carta de abajo encaja, el hoyo termina.",
    ],
    [
      "¿Se pueden ganar todas las partidas de Solitario Golf?",
      "No todos los repartos al azar, sobre todo con reglas estrictas para el rey. Todos los repartos de GameLake están comprobados por un solucionador con las reglas de su nivel, así que siempre se pueden despejar todas las cartas.",
    ],
  ],
  related: ["golf-solitaire-strategy", "how-to-play-tripeaks-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-solitaire"],
};

export default article;
