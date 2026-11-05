import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "chinese-checkers-strategy",
  slug: "estrategia-damas-chinas",
  game: "chinesecheckers",
  title: "Estrategia de las damas chinas: 7 consejos para ganar",
  seoTitle: "Estrategia de damas chinas: 7 consejos | GameLake",
  description:
    "Gana más a las damas chinas: construye escaleras para largas cadenas de saltos, muévete en grupo, no dejes rezagados y llena tu meta desde la punta.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La idea clave de las damas chinas es la **escalera**: canicas en fila con un hueco entre cada una te permiten **encadenar saltos largos** por todo el tablero en un solo turno. Mueve tus canicas **en grupo** para que se sigan haciendo escaleras, no dejes ninguna **rezagada**, usa las **canicas rivales como trampolín** y llena tu triángulo de meta **desde la punta del fondo** para que las últimas canicas tengan sitio.",
  sections: [
    {
      heading: "1. Construye escaleras",
      blocks: [
        {
          type: "p",
          text: "Una escalera es una fila de canicas con **un hueco vacío entre cada una**. Una canica en un extremo puede saltar sobre cada peldaño y avanza dos filas por salto. Una escalera de cuatro peldaños lleva una canica ocho filas en un turno; un paso, solo una.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [{ camp: 3, color: 1 }],
            marbles: ["-2,5:0", "-2,4:0", "-2,2:0", "-2,0:0", "-2,-2:0", "-4,5:0", "-3,5:0", "-1,5:0", "-4,6:0", "-3,6:0"],
            path: ["-2,5", "-2,3", "-2,1", "-2,-1", "-2,-3"],
          },
          alt: "El tablero de estrella. Canicas rosas en línea recta por el centro, con un hueco entre cada una. Una canica rosa de abajo salta sobre todas, cuatro saltos; una línea discontinua termina arriba en un anillo lima.",
          caption: "Cuatro peldaños, cuatro saltos: una canica cruza casi todo el tablero en un turno.",
        },
      ],
    },
    {
      heading: "2. Muévete en grupo",
      blocks: [
        {
          type: "p",
          text: "Las canicas que viajan juntas se siguen haciendo escaleras. Un buen ritmo es saltar con la canica **de atrás** por encima de las demás y usarla después como peldaño para la siguiente. Una canica sola muy adelantada no tiene a nadie sobre quien saltar.",
        },
      ],
    },
    {
      heading: "3. No dejes rezagadas",
      blocks: [
        {
          type: "p",
          text: "La forma más común de perder una partida igualada: nueve canicas en casa y una atascada muy atrás, avanzando paso a paso sin nada que saltar. Trae tus últimas canicas pronto, mientras las demás todavía pueden ayudarlas.",
        },
      ],
    },
    {
      heading: "4. Usa las canicas de los demás",
      blocks: [
        {
          type: "p",
          text: "Se puede saltar sobre cualquier color. Los rivales que van en sentido contrario suelen dejar peldaños perfectos en el centro del tablero. Antes de cada jugada, busca cadenas que también usen sus canicas.",
        },
      ],
    },
    {
      heading: "5. No le construyas escaleras al rival",
      blocks: [
        {
          type: "p",
          text: "Tus peldaños sirven para todos. En una partida a dos, una escalera que apunta hacia el lado equivocado puede lanzar a tu rival por el tablero. Si una jugada te ayuda poco a ti y mucho a él, elige otra.",
        },
      ],
    },
    {
      heading: "6. Sal de tu triángulo de salida",
      blocks: [
        {
          type: "p",
          text: "Con la regla moderna, una meta cuenta como llena cuando todos los huecos están ocupados y al menos una canica es del dueño. Así que las canicas que dejas en casa pueden **ayudar a un rival a terminar**. Vacía pronto tu salida.",
        },
      ],
    },
    {
      heading: "7. Llena la meta desde la punta",
      blocks: [
        {
          type: "p",
          text: "Manda tus primeras canicas a la **punta del fondo** del triángulo de meta. Si llenas primero la fila de delante, las de detrás tienen que abrirse paso y los últimos movimientos se vuelven pasos lentos.",
        },
        {
          type: "p",
          text: "Pruébalo todo contra Hops en las [damas chinas de GameLake](/es/juegos/damas-chinas/). **Enséñame** te muestra una buena jugada y cuántas filas avanzas. ¿Eres nuevo? Empieza por [cómo jugar a las damas chinas](/es/guias/como-jugar-damas-chinas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia en las damas chinas?",
      "Construir escaleras (canicas en fila con un hueco entre ellas) para largas cadenas de saltos, moverse en grupo y no dejar ninguna canica muy atrás.",
    ],
    [
      "¿Cómo se avanza más rápido en las damas chinas?",
      "Con cadenas de saltos. Cada salto avanza dos filas, y una cadena puede tener muchos saltos en un turno.",
    ],
    [
      "¿Conviene bloquear a los demás jugadores?",
      "Pocas veces. Con la regla moderna, las canicas en la meta de un rival no lo frenan, y las canicas saltadas nunca se comen.",
    ],
    [
      "¿Cómo se llena rápido el triángulo de meta?",
      "Con las primeras canicas en la punta del fondo, para que las siguientes puedan saltar directamente a los huecos que quedan.",
    ],
  ],
  related: ["how-to-play-chinese-checkers", "how-to-win-checkers", "how-to-win-at-reversi"],
};

export default article;
