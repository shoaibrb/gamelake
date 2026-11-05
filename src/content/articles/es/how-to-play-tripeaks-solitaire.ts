import type { TranslatedArticle } from "../types";

/** One of the three peaks: its top card, then 2, 3 and 4 cards (the last row is part of the bottom row of ten). */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "8c", "7s", "3d"]];
const AFTER = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "", "3d"]];

const article: TranslatedArticle = {
  source: "how-to-play-tripeaks-solitaire",
  slug: "como-jugar-solitario-tripeaks",
  game: "tripeaks",
  title: "Cómo jugar al Solitario TriPeaks: reglas y puntuación",
  seoTitle: "Cómo jugar al Solitario TriPeaks: reglas | GameLake",
  description:
    "Reglas del Solitario TriPeaks: los tres picos, las cartas boca abajo, una más alta o más baja al montón, reyes y ases, el mazo y cómo puntúan las rachas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "En el Solitario TriPeaks, **28 cartas forman tres picos que se solapan** y hay que despejarlos sobre un único montón. Cualquier carta boca arriba que no tenga nada encima puede ir al montón si es **una más alta o una más baja** que la carta de arriba, sin importar el palo. Las cartas se dan la vuelta en cuanto quedan libres, y si nada encaja sacas una carta del mazo. **Despeja los tres picos para ganar**; las rachas largas son las que dan más puntos.",
  sections: [
    {
      heading: "La disposición",
      blocks: [
        {
          type: "p",
          text: "El TriPeaks se juega con una baraja francesa de 52 cartas. La **disposición de 28 cartas** tiene cuatro filas: las **tres cimas**, luego **6** cartas y luego **9**, todas boca abajo, y por último una **fila de abajo de 10** boca arriba. Cada carta queda medio tapada por las dos de debajo, así que parecen tres montañas una al lado de otra que comparten la fila de abajo.",
        },
        {
          type: "p",
          text: "Las otras **24 cartas** forman el mazo. Su primera carta se pone boca arriba para empezar el **montón**, y quedan 23 por sacar.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", labels: ["Mazo", "Montón"] },
          alt: "Un pico de una disposición de TriPeaks: un rey arriba y luego dos, tres y cuatro cartas, con las cartas tapadas más oscuras. Debajo, el mazo boca abajo y el 9 de tréboles en el montón.",
          caption: "Uno de los tres picos. Solo la fila de abajo empieza boca arriba; en el juego, las cartas oscuras están boca abajo hasta que quedan libres.",
        },
      ],
    },
    {
      heading: "Jugar cartas al montón",
      blocks: [
        {
          type: "p",
          text: "Una carta se puede jugar si está **boca arriba y libre**, es decir, si no tiene ninguna carta encima. Va al montón si está **justo un valor por encima o por debajo** de la carta de arriba: un 8 va sobre un 7 o un 9. El palo y el color no importan. Toca la carta o arrástrala al montón; en **Fácil**, las cartas que encajan se iluminan.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", ring: ["8c", "9c"], maxWidth: 300 },
              alt: "El pico con el 9 de tréboles en el montón. El 8 de tréboles de la fila de abajo y el 9 de tréboles están rodeados en verde lima.",
              caption: "El 8♣ encaja sobre el 9♣.",
            },
            {
              diagram: { kind: "pyramid", rows: AFTER, stock: 23, waste: "7s", ring: ["6d", "7s"], maxWidth: 300 },
              alt: "El mismo pico después de jugar el 8 de tréboles y el 7 de picas. Los dos huecos de la fila de abajo están vacíos, y el 6 de diamantes de encima queda libre y rodeado en verde lima, igual que el 7 de picas, ahora en el montón.",
              caption: "Luego el 7♠ sobre el 8♣. El 6♦ queda libre, se da la vuelta y también encaja.",
            },
          ],
        },
        {
          type: "p",
          text: "Una carta boca abajo **se da la vuelta en cuanto desaparecen las dos cartas que la tapan**. Antes no puedes verla, así que cada carta nueva es una sorpresa que puede mantener viva tu racha.",
        },
      ],
    },
    {
      heading: "Reyes y ases",
      blocks: [
        {
          type: "table",
          head: ["Nivel", "Rey y as", "Ejemplo"],
          rows: [
            ["Fácil", "Vecinos (Q–K–A–2)", "Un rey va sobre un as o una reina"],
            ["Medio y Diario", "Vecinos (Q–K–A–2)", "Un as va sobre un rey o un 2"],
            ["Difícil", "No son vecinos", "Un rey solo va sobre una reina, un as solo sobre un 2"],
          ],
          caption: "En la mayoría de las partidas de TriPeaks los valores dan la vuelta. Difícil se juega sin eso.",
        },
      ],
    },
    {
      heading: "El mazo",
      blocks: [
        {
          type: "p",
          text: "Si nada encaja, toca el mazo: su carta de arriba pasa boca arriba al montón y es la carta sobre la que jugar. La etiqueta del mazo indica cuántas cartas quedan. El mazo se recorre **una sola vez**. Sacar una carta también corta tu racha, así que juega antes todo lo que tenga sentido.",
        },
      ],
    },
    {
      heading: "Cómo se puntúa",
      blocks: [
        {
          type: "p",
          text: "Cada carta que juegas desde los picos alarga tu **racha**. La primera carta de una racha vale **10**, la segunda **20**, la tercera **30**, y así sucesivamente, de modo que las rachas largas valen mucho más que las cortas. Sacar una carta del mazo empieza una racha nueva. El contador **Racha** de arriba muestra cuánto llevas.",
        },
        {
          type: "table",
          head: ["Largo de la racha", "Puntos de la racha"],
          rows: [
            ["1 carta", "10"],
            ["3 cartas", "60"],
            ["5 cartas", "150"],
            ["10 cartas", "550"],
          ],
          caption: "Una racha de 10 da 550; dos rachas de 5 dan solo 300.",
        },
        {
          type: "ul",
          items: [
            "**Cimas**: +150 cada una, y **+500** por la última, que gana la partida.",
            "**Cartas de sobra en el mazo**: +25 por cada carta que queda en el mazo al ganar.",
            "**Rapidez**: una bonificación de tiempo si ganas en menos de 4 minutos en Fácil, 6 en Medio y el Diario, u 8 en Difícil.",
            "**Nivel**: el total se dobla en Medio y en el Diario y se triplica en Difícil.",
          ],
        },
        {
          type: "p",
          text: "Las estrellas dependen del mazo: gana con 3 cartas o más de sobra para dos estrellas, con 8 o más para tres. La tarjeta final también muestra tu **Mejor racha**.",
        },
      ],
    },
    {
      heading: "Ganar, perder y Deshacer",
      blocks: [
        {
          type: "p",
          text: "Ganas cuando **los tres picos están despejados**, las 28 cartas. Si el mazo está vacío y ninguna carta libre encaja, te quedas sin movimientos. No todos los repartos de TriPeaks al azar tienen solución, pero todos los de GameLake están **comprobados por un solucionador** con las reglas de su nivel, así que siempre se pueden ganar. **Deshacer** anula movimientos (también la puntuación y la racha), y **Repetir esta mano** vuelve a empezar el mismo reparto.",
        },
      ],
    },
    {
      heading: "Niveles, el Diario y Enséñame",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Rey y as", "Repartos"],
          rows: [
            ["Fácil", "Vecinos", "Los repartos más amables; las cartas que encajan se iluminan"],
            ["Medio", "Vecinos", "Repartos más duros"],
            ["Difícil", "No son vecinos", "Los repartos que un jugador ocasional rara vez despeja"],
            ["Diario", "Vecinos", "Un reparto, el mismo para todos cada día"],
          ],
        },
        {
          type: "p",
          text: "¿Atascado? Pulsa **Enséñame**. Hops le pide al solucionador una jugada que mantenga el reparto ganable, la resalta y explica el motivo en una línea, por ejemplo que da la vuelta a una carta o empieza una racha larga. Nunca te desvela una carta boca abajo. Si los picos ya no se pueden despejar, te dice que deshagas unos movimientos.",
        },
      ],
    },
    {
      heading: "Una primera partida, paso a paso",
      blocks: [
        {
          type: "ol",
          items: [
            "Mira la carta de arriba del montón y busca todas las cartas boca arriba que estén un valor por encima o por debajo.",
            "Da prioridad a las cartas que **dan la vuelta** a una carta boca abajo.",
            "Mantén la racha todo lo que puedas; cada carta vale más que la anterior.",
            "Si nada encaja, saca una carta del mazo y empieza una racha nueva.",
            "Sigue hasta que caigan las tres cimas.",
          ],
        },
        {
          type: "p",
          text: "Para la táctica, lee la [estrategia del Solitario TriPeaks](/es/guias/estrategia-solitario-tripeaks/). El [Solitario Golf](/es/guias/como-jugar-solitario-golf/) usa la misma regla de una más o una menos en una vuelta de nueve hoyos, y el [Solitario Spider](/es/guias/como-jugar-solitario-spider/) y el [solitario Pirámide](/es/guias/como-jugar-solitario-piramide/) son buenos siguientes pasos. O [juega al Solitario TriPeaks](/es/juegos/solitario-tripeaks/) ahora.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega al Solitario TriPeaks?",
      "Pasa al montón cualquier carta boca arriba que no tenga nada encima si es una más alta o una más baja que la de arriba, sin importar el palo. Las cartas se dan la vuelta al quedar libres. Si nada encaja, saca una carta del mazo. Despeja los tres picos para ganar.",
    ],
    [
      "¿Cuántas cartas hay en cada fila del TriPeaks?",
      "Tres cimas, luego 6, luego 9 y una fila de abajo de 10: 28 cartas. Solo la fila de abajo empieza boca arriba. Las otras 24 cartas son el mazo.",
    ],
    [
      "¿Se puede poner un rey sobre un as en el TriPeaks?",
      "En Fácil, Medio y el Diario, sí: el rey y el as son vecinos, así que un rey va sobre un as o una reina. En Difícil los valores no dan la vuelta.",
    ],
    [
      "¿Cómo funciona la puntuación del TriPeaks?",
      "Cada carta de una racha vale 10 más que la anterior (10, 20, 30…), y sacar del mazo empieza una racha nueva. Las cimas suman 150 (la última, 500), cada carta de sobra en el mazo 25, y ganar rápido da una bonificación de tiempo.",
    ],
    [
      "¿Quién inventó el TriPeaks?",
      "El TriPeaks lo creó Robert Hogue en 1989. Es un pariente cercano del Solitario Golf, más antiguo, que se juega en tres picos en vez de siete columnas.",
    ],
  ],
  related: ["tripeaks-solitaire-strategy", "how-to-play-golf-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-spider-solitaire"],
};

export default article;
