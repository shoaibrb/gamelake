import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-keep-score-in-dominoes",
  slug: "como-contar-puntos-domino",
  game: "dominoes",
  title: "Cómo contar los puntos en el dominó",
  seoTitle: "Cómo contar los puntos en el dominó: guía fácil | GameLake",
  description:
    "Cómo se cuentan los puntos del dominó: lo que queda en la mano, quién suma si se tranca, redondear a cinco, el dominó de cincos y las metas de 100 o 61.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En el dominó clásico de robar y de bloqueo, solo suma el ganador de la ronda: se lleva el total de **puntos que quedan en las manos de los demás**. Si la ronda se tranca, gana el jugador con la **mano más ligera**, que suma las otras manos (o, según las reglas, la diferencia). Lleva un total acumulado para cada jugador; el primero que llega a la meta, normalmente **100** con dos jugadores o **61** con tres o cuatro, gana la partida.",
  sections: [
    {
      heading: "Paso 1: cuenta los puntos",
      blocks: [
        {
          type: "p",
          text: "Cada ficha vale la suma de los puntos de sus dos mitades. Una mitad en blanco vale 0, así que el 6-0 vale 6 y el doble blanco no vale nada. Cuando termina una ronda, cada jugador al que le quedan fichas las pone boca arriba y las suma.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 4],
              [5, 5],
              [2, 0],
            ],
            handLabel: "10 + 10 + 2 = 22 puntos",
          },
          alt: "Tres fichas de dominó que quedan en una mano: 6-4, 5-5 y 2-0, que suman 22 puntos.",
          caption:
            "Una mano pillada con el 6-4, el 5-5 y el 2-0 tiene 22 puntos. Los dobles cuentan las dos mitades: el 5-5 vale 10.",
        },
        {
          type: "tip",
          text: "Cuenta de diez en diez. Busca fichas que juntas sumen 10, como el 6-4 por sí solo o el 3-2 con el 4-1, y luego suma el resto. Así hasta una mano grande se cuenta enseguida.",
        },
      ],
    },
    {
      heading: "Paso 2: puntúa la ronda",
      blocks: [
        {
          type: "h3",
          text: "Cuando alguien domina",
        },
        {
          type: "p",
          text: "El jugador que pone su última ficha (y canta \"¡dominó!\") gana la ronda y suma los puntos que quedan en **todas** las demás manos. Con dos jugadores es una mano. Con tres o cuatro, se suman todas las manos perdedoras. Las parejas de una partida de cuatro por equipos comparten una sola puntuación.",
        },
        {
          type: "h3",
          text: "Cuando la ronda se tranca",
        },
        {
          type: "p",
          text: "Una ronda se tranca cuando nadie puede jugar y, en el dominó de robar, el pozo no puede ayudar. Cada uno cuenta su mano y **gana el total más bajo**. Lo que suma el ganador depende de las reglas:",
        },
        {
          type: "table",
          head: ["Regla", "La mano más ligera suma…", "Ejemplo: tú 8, Hops 19"],
          rows: [
            [
              "**Todas las demás manos**",
              "el total de todas las demás manos",
              "Sumas 19",
            ],
            [
              "**La diferencia**",
              "las demás manos menos sus propios puntos",
              "Sumas 11",
            ],
          ],
          caption:
            "Las dos reglas son habituales. Elige una con los demás antes de empezar. Si los totales más bajos empatan, lo normal es que no sume nadie.",
        },
        {
          type: "p",
          text: "Algunos reglamentos aplican la regla de la diferencia en todas las rondas, también cuando alguien domina. En ese caso no cambia nada, porque el jugador que dominó tiene 0 puntos.",
        },
      ],
    },
    {
      heading: "Paso 3: lleva un total acumulado",
      blocks: [
        {
          type: "p",
          text: "Escribe el nombre de cada jugador arriba de una hoja y suma los puntos de cada ronda bajo el nombre que corresponda. En cada ronda solo cambia la columna del ganador. Aquí tienes una partida corta a 50 puntos, la meta de Fácil en GameLake, con la regla de \"todas las demás manos\":",
        },
        {
          type: "table",
          head: ["Ronda", "Qué pasó", "Tú", "Hops"],
          rows: [
            ["1", "Dominas tú; a Hops le quedan 14", "14", "0"],
            ["2", "Domina Hops; a ti te quedan 9", "14", "9"],
            ["3", "Tranque: tú 12, Hops 21", "35", "9"],
            ["4", "Domina Hops; a ti te quedan 23", "35", "32"],
            ["5", "Dominas tú; a Hops le quedan 17", "**52**", "32"],
          ],
          caption:
            "Totales acumulados después de cada ronda. Pasas de 50 en la ronda 5 y ganas la partida.",
        },
      ],
    },
    {
      heading: "¿A cuántos puntos se juega?",
      blocks: [
        {
          type: "ul",
          items: [
            "**100 puntos** es la meta habitual para dos jugadores y para las partidas por parejas.",
            "**61 puntos** es habitual con tres o cuatro jugadores. Es una vuelta a un tablero de cribbage, que sirve muy bien para llevar la cuenta con clavijas.",
            "**Partidas más cortas**: 50 puntos va bien para niños o para una partida rápida, y es lo que usa GameLake en Fácil.",
          ],
        },
        {
          type: "p",
          text: "¿Cuánto se tarda? En nuestras simulaciones de dos jugadores decentes, una partida a 100 duró unas **10 rondas** en el dominó de robar y unas **17** en el de bloqueo, donde las rondas trancadas y las puntuaciones bajas son más frecuentes.",
        },
      ],
    },
    {
      heading: "Redondear a cinco",
      blocks: [
        {
          type: "p",
          text: "Algunos grupos solo puntúan en múltiplos de cinco, lo que simplifica las cuentas y encaja con un tablero de cribbage (un agujero por cada cinco puntos). Lo habitual es redondear al cinco más cercano:",
        },
        {
          type: "table",
          head: ["Puntos contados", "Puntos que se suman"],
          rows: [
            ["0–2", "0"],
            ["3–7", "5"],
            ["8–12", "10"],
            ["13–17", "15"],
            ["…y así sucesivamente", "el múltiplo de 5 más cercano"],
          ],
        },
        {
          type: "p",
          text: "Así, una mano de 22 suma 20 y una de 23 suma 25. Redondear es lo normal en el dominó de cincos que explicamos abajo; en el dominó de robar o de bloqueo de siempre es una regla de casa, así que conviene acordarlo antes.",
        },
      ],
    },
    {
      heading: "El dominó de cincos, en resumen",
      blocks: [
        {
          type: "p",
          text: "El dominó de cincos (en inglés, All Fives o Muggins) suma puntos **durante** el juego. Cada vez que tu ficha deja las puntas sumando un múltiplo de cinco, sumas ese total en el acto: 5, 10, 15, etc. En la mayoría de reglamentos, un doble atravesado en una punta cuenta sus dos mitades.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 2],
              [2, 6],
            ],
            ends: true,
          },
          alt: "Dos fichas de dominó en línea: 4-2 y luego 2-6. Las puntas están marcadas con 4 y 6.",
          caption:
            "El 2-6 deja las puntas en 4 y 6. Suman 10, así que en el dominó de cincos esa jugada vale 10 puntos.",
        },
        {
          type: "p",
          text: "Al final de la ronda, el jugador que domina suma además las otras manos, redondeadas al cinco más cercano. Como los puntos llegan muy deprisa, el dominó de cincos se suele jugar a 200 (algunos grupos usan 150 o 250). GameLake no tiene dominó de cincos: su dominó es el clásico de robar y de bloqueo, que se puntúa con los puntos que quedan en la mano.",
        },
      ],
    },
    {
      heading: "Cómo lleva la cuenta GameLake",
      blocks: [
        {
          type: "p",
          text: "El [dominó de GameLake](/es/juegos/domino/) cuenta por ti, con las reglas de arriba:",
        },
        {
          type: "ul",
          items: [
            "Si dominas primero, sumas los puntos de la mano de Hops.",
            "En una ronda trancada gana la mano más ligera y suma **todos** los puntos de la otra mano. Si las manos empatan, nadie suma.",
            "Sin redondeo: cuenta cada punto.",
            "La partida es a **100** en Medio y Difícil, y a **50** en Fácil. El marcador muestra los dos totales frente a la meta.",
          ],
        },
        {
          type: "p",
          text: "¿Quieres que esos puntos caigan de tu lado? Nuestra [guía de estrategia de dominó](/es/guias/estrategia-domino/) te enseña a mantener la mano ligera y dejar a Hops con las fichas pesadas.",
        },
      ],
    },
    {
      heading: "En el tren mexicano se puntúa al revés",
      blocks: [
        {
          type: "p",
          text: "En el tren mexicano sumas **tus propios** puntos sobrantes como penalización, el jugador que domina suma 0 y gana el total **más bajo** después de todas las rondas. Algunos reglamentos además hacen que ahí el doble blanco valga 50. Mira [cómo jugar al tren mexicano](/es/guias/como-jugar-tren-mexicano/) para ver las reglas completas.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se cuentan los puntos en el dominó?",
      "Suma los puntos de las dos mitades de cada ficha que queda en una mano. El jugador que domina, o la mano más ligera en una ronda trancada, suma los totales de los demás jugadores.",
    ],
    [
      "¿Quién suma cuando se tranca el dominó?",
      "Gana la ronda el jugador con menos puntos en la mano. Según las reglas, suma todas las demás manos o las demás manos menos la suya. Si las manos más bajas empatan, normalmente no suma nadie.",
    ],
    [
      "¿Las blancas cuentan en el dominó?",
      "Una mitad en blanco vale 0, así que el doble blanco no vale nada en el dominó clásico. Algunos reglamentos del tren mexicano hacen que valga 50 de penalización.",
    ],
    [
      "¿A cuántos puntos se juega al dominó?",
      "Normalmente a 100 puntos para dos jugadores o parejas y a 61 para tres o cuatro jugadores. El dominó de cincos se suele jugar a 200. En GameLake es a 100, o a 50 en Fácil.",
    ],
    [
      "¿Se redondean los puntos en el dominó?",
      "Solo si tus reglas lo dicen. En el dominó de cincos los totales de las manos se redondean al cinco más cercano (de 3 a 7 suma 5, de 8 a 12 suma 10). En el dominó clásico de robar y de bloqueo normalmente cuenta cada punto.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "dominoes-strategy",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
