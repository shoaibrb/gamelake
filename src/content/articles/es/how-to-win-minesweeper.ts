import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "como-ganar-buscaminas",
  game: "minesweeper",
  title: "Cómo ganar al Buscaminas: patrones, banderas y apertura rápida",
  seoTitle: "Cómo ganar al Buscaminas: patrones y trucos | GameLake",
  description:
    "Lee los números, aprende los patrones 1-1, 1-2, 1-2-1 y 1-2-2-1, usa banderas y la apertura rápida para ir más deprisa y sabe cuándo toca adivinar.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El Buscaminas es sobre todo lógica. Cada número te dice cuántas minas tocan esa casilla, así que compara los números vecinos para encontrar casillas que **tienen que** ser minas o **tienen que** ser seguras. Aprende los patrones más comunes (1-1, 1-2, 1-2-1, 1-2-2-1), pon banderas en las minas de las que estés seguro y usa la **apertura rápida** (pulsar un número ya completo) para abrir deprisa las casillas seguras.",
  sections: [
    {
      heading: "Cómo leer los números",
      blocks: [
        {
          type: "p",
          text: "Un número cuenta las minas de las **ocho casillas que lo rodean**, diagonales incluidas. Todas las deducciones del Buscaminas salen de dos preguntas sencillas sobre un número:",
        },
        {
          type: "ul",
          items: [
            "**¿Tiene exactamente tantas casillas cerradas alrededor como su valor?** Entonces todas son minas. Un 1 con una sola casilla cerrada al lado ya ha encontrado su mina.",
            "**¿Tiene ya tantas banderas como su valor?** Entonces todas las demás casillas cerradas de alrededor son seguras.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Una esquina de 3 por 3 del tablero. La casilla de arriba a la izquierda está cerrada y todas las demás abiertas. El 1 de al lado solo tiene esa casilla cerrada alrededor, así que es una mina.",
          caption:
            "El 1 marcado solo toca una casilla cerrada, así que esa casilla es una mina.",
        },
        {
          type: "p",
          text: "Los patrones son solo atajos para estas dos preguntas aplicadas a dos o tres números seguidos. En los diagramas, los marcadores naranjas con pinchos son casillas que seguro que son minas y las marcas verdes son casillas que seguro que son seguras.",
        },
      ],
    },
    {
      heading: "Patrón 1-1: empieza desde la pared",
      blocks: [
        {
          type: "p",
          text: "Cuando una fila de números recorre una línea de casillas cerradas y el primer número está pegado al **borde del tablero**, mira los dos primeros números. Si los dos son 1, la mina del primer 1 está en una de sus dos casillas, y esas dos casillas también tocan el segundo 1. Eso agota el segundo 1, así que **la tercera casilla de la fila es segura**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Una fila de cuatro casillas cerradas encima de cuatro 1, con agua abierta debajo, entre los bordes izquierdo y derecho del tablero.",
              caption: "Una fila de 1 entre dos paredes.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "La misma fila resuelta: desde la pared izquierda, la tercera casilla cerrada es segura; desde la pared derecha, la segunda es segura; así que las minas están en las dos casillas de los extremos.",
              caption:
                "1-1 desde cada pared: las dos del medio son seguras, así que las de los extremos son minas.",
            },
          ],
        },
      ],
    },
    {
      heading: "Patrón 1-2: la casilla del otro lado del 2 es una mina",
      blocks: [
        {
          type: "p",
          text: "Cuando un 1 y un 2 están juntos a lo largo de una línea de casillas cerradas, el 2 toca una casilla que el 1 no toca (la del otro lado). El 1 permite como mucho una mina en las casillas que comparten, así que el 2 necesita su otra mina en esa **casilla del otro lado**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Casillas cerradas encima de los números 1, 1, 2, 1, 1. La pareja marcada es el segundo 1 y el 2. La casilla cerrada de arriba a la derecha del 2, que el 1 no toca, está marcada como mina.",
          caption:
            "Lee el 1-2 marcado: el 1 comparte dos casillas con el 2, así que la tercera casilla del 2 es una mina.",
        },
      ],
    },
    {
      heading: "Patrón 1-2-1: minas junto a los 1",
      blocks: [
        {
          type: "p",
          text: "Es el patrón más famoso. A lo largo de una línea recta de casillas cerradas, un 1-2-1 siempre significa: **minas junto a los 1 y casilla segura junto al 2.** Puedes comprobarlo con la regla del 1-2 desde los dos lados: cada pareja 1-2 obliga a que haya una mina al otro lado del 2.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Cinco casillas cerradas encima de los números 1, 1, 2, 1, 1. El 1-2-1 del medio está marcado.",
              caption: "Un 1-2-1 junto a una pared de casillas cerradas.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Resuelto: las casillas encima de cada 1 del 1-2-1 son minas, la casilla encima del 2 es segura y las casillas de los extremos también son seguras.",
              caption:
                "Resuelto: minas encima de los 1, y la casilla encima del 2 es segura.",
            },
          ],
        },
      ],
    },
    {
      heading: "Patrón 1-2-2-1: minas junto a los 2",
      blocks: [
        {
          type: "p",
          text: "Alárgalo una casilla y la respuesta se invierte: a lo largo de una línea recta, **el 1-2-2-1 pone las dos minas junto a los 2**, y las casillas junto a los 1 son seguras. Otra vez son dos lecturas de 1-2, una desde cada extremo.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Una fila de ocho casillas cerradas encima de los números 1, 1, 1, 2, 2, 1, 1, 1, con el 1-2-2-1 del medio marcado.",
              caption: "Un 1-2-2-1 en mitad de una fila más larga.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Resuelto: las dos casillas encima de los 2 son minas, y las casillas encima de los 1 de cada lado son seguras.",
              caption: "Resuelto: minas encima de los 2, seguras encima de los 1.",
            },
          ],
        },
      ],
    },
    {
      heading: "Banderas y apertura rápida",
      blocks: [
        {
          type: "p",
          text: "**Poner una bandera** marca una casilla que sabes con seguridad que es una mina. En el ordenador suele ser con el botón derecho; en GameLake también puedes mantener pulsada una casilla o cambiar el botón de modo a Bandera. Las banderas son opcionales (ganas abriendo todas las casillas seguras, no marcando todas las minas), pero hacen posible el siguiente paso.",
        },
        {
          type: "p",
          text: "La **apertura rápida** (en inglés, chording) abre de una vez todas las casillas cerradas que le quedan a un número. Cuando un número ya tiene a su alrededor tantas banderas como su valor, haz clic en él (o tócalo en GameLake) y se abren todas las demás casillas cerradas de alrededor. Así despejan el tablero los jugadores rápidos, pero confía por completo en tus banderas: con una sola bandera mal puesta, la apertura destapa una mina.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Un 2 rodeado de ocho casillas cerradas, dos de ellas con bandera. Como el 2 ya tiene dos banderas, las otras seis casillas son seguras y llevan una marca verde.",
          caption:
            "El 2 ya tiene sus dos banderas, así que al tocarlo se abren a la vez las otras seis casillas.",
        },
      ],
    },
    {
      heading: "¿El Buscaminas es suerte? Cuándo hay que adivinar de verdad",
      blocks: [
        {
          type: "p",
          text: "En el Buscaminas clásico, casi nunca, pero a veces sí. El tablero se genera al azar y, de vez en cuando, los números no pueden decirte dónde está una mina. El caso típico son dos casillas cerradas que comparten exactamente los mismos números, con una mina entre las dos: un 50/50 de verdad. Ninguna lógica puede distinguirlas.",
        },
        {
          type: "p",
          text: "Antes de resignarte a adivinar, asegúrate de que de verdad no hay otra opción:",
        },
        {
          type: "ol",
          items: [
            "Revisa todos los números del borde, no solo el que estás mirando. A menudo una deducción en otro sitio acaba llegando hasta ahí.",
            "Usa el **contador de minas**. Cerca del final, el número de minas que quedan puede resolver una zona que los números por sí solos no resuelven.",
            "Si tienes que adivinar, hazlo pronto y no al final, y elige la casilla que más información abriría si es segura.",
          ],
        },
        {
          type: "p",
          text: "En GameLake nunca tienes que adivinar. Cada tablero se genera para que se pueda resolver con lógica desde el primer toque, así que si te atascas, siempre hay una deducción por encontrar. Toca **Enséñame** y Hops, la tortuga, ilumina los números que debes leer y las casillas que deciden, y te explica por qué con palabras sencillas. Además tienes un salvavidas que te rescata una vez por partida.",
        },
      ],
    },
    {
      heading: "Una rutina para cualquier tablero",
      blocks: [
        {
          type: "ol",
          items: [
            "Empieza por el centro del tablero; en GameLake el primer toque siempre es seguro y suele abrir una buena zona.",
            "Recorre los bordes del agua abierta buscando 1 con una sola casilla cerrada al lado.",
            "Pon banderas en lo que tengas claro y luego usa la apertura rápida en los números completos.",
            "Busca en los bordes rectos los patrones 1-1, 1-2, 1-2-1 y 1-2-2-1. Nuestra chuleta de [patrones del Buscaminas](/es/guias/patrones-buscaminas/) muestra más, incluidos los patrones escondidos detrás de las banderas.",
            "¿Sigues atascado? Compara dos números vecinos y pregúntate qué casillas toca solo uno de ellos. En el fondo, eso es lo que hay detrás de todos los patrones.",
          ],
        },
        {
          type: "p",
          text: "¿Quieres las reglas completas y la historia de dónde viene el juego? Lee [cómo jugar al Buscaminas: reglas e historia](/es/guias/como-jugar-buscaminas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿El Buscaminas es de suerte?",
      "Es sobre todo lógica. Los tableros aleatorios clásicos a veces obligan a un 50/50, pero casi todo el juego es deducción. Los tableros de GameLake nunca te obligan a adivinar.",
    ],
    [
      "¿Cómo se pone una bandera en el Buscaminas?",
      "Con el botón derecho en el ordenador. En GameLake también puedes mantener pulsada una casilla, o cambiar el botón de modo a Bandera y tocar.",
    ],
    [
      "¿Qué significa 1-2-1 en el Buscaminas?",
      "A lo largo de una línea recta de casillas cerradas, las minas están junto a los dos 1 y la casilla junto al 2 es segura.",
    ],
    [
      "¿Qué es la apertura rápida en el Buscaminas?",
      "Pulsar un número que ya tiene a su alrededor el número correcto de banderas, lo que abre a la vez todas sus demás casillas vecinas.",
    ],
    [
      "¿Hay que marcar todas las minas para ganar?",
      "No. Ganas abriendo todas las casillas que no son minas. Las banderas solo te ayudan a llevar la cuenta y a usar la apertura rápida.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
