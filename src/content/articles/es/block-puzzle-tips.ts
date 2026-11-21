import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "block-puzzle-tips",
  slug: "trucos-block-puzzle",
  game: "blockpuzzle",
  title: "Trucos de Block Puzzle: cómo conseguir una puntuación alta",
  seoTitle: "Trucos de Block Puzzle para hacer más puntos | GameLake",
  description:
    "Haz más puntos en Block Puzzle: deja libre el centro, planea las tres piezas, coloca primero las grandes, evita huecos sueltos y encadena combos y rachas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para conseguir una puntuación alta en Block Puzzle, **deja libre el centro del tablero** para que siempre quepan las piezas grandes, **mira las tres piezas antes de colocar ninguna** y normalmente juega primero la más grande, y **no dejes nunca casillas sueltas** encerradas. Los puntos salen de borrar líneas, así que prepara **combos** (varias líneas con una pieza) y sigue borrando jugada tras jugada para sumar un multiplicador de **racha**.",
  sections: [
    {
      heading: "Cómo se puntúa en Block Puzzle",
      blocks: [
        {
          type: "p",
          text: "El tablero es de 9×9, dividido en nueve cuadros de 3×3. Recibes tres piezas a la vez y las arrastras al tablero; las piezas no se pueden girar. Llena una **fila** entera, una **columna** entera o un **cuadro de 3×3** entero y esos bloques se borran. Cuando colocas las tres piezas, te llegan tres nuevas. La partida termina cuando **ninguna** de las piezas que te quedan en la bandeja cabe en ningún sitio.",
        },
        {
          type: "p",
          text: "En GameLake cada bloque que colocas vale 1 punto, pero los puntos de verdad salen de borrar líneas, y crecen deprisa cuando borras varias a la vez:",
        },
        {
          type: "table",
          head: ["Líneas borradas con una pieza", "Puntos"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
          caption:
            "Las filas, las columnas y los cuadros de 3×3 cuentan todos como líneas. Una racha multiplica estos puntos.",
        },
        {
          type: "p",
          text: "Borra en una jugada tras otra y sumas una **racha**: la segunda jugada seguida que borra puntúa ×1,5, la tercera ×2, y así hasta ×4. Puedes colocar hasta dos piezas que no borren nada entre medias sin perder la racha; la tercera la corta.",
        },
      ],
    },
    {
      heading: "1. Deja libre el centro",
      blocks: [
        {
          type: "p",
          text: "El problema son las piezas más grandes. La barra de 5 necesita cinco casillas vacías en línea recta, y la esquina grande, la cruz y la T larga necesitan cada una una zona de 3×3. El centro del tablero es el único sitio donde siempre caben, y el más difícil de despejar cuando se llena. Construye desde los bordes y las esquinas hacia dentro, y deja el cuadro central para lo último.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "Un tablero de Block Puzzle con bloques a lo largo de los bordes y el cuadro central de 3×3 vacío. Debajo, la bandeja tiene una barra de cinco, una esquina grande en forma de L y un cuadrado de 2×2, y las tres cabrían.",
          caption:
            "Un tablero sano: los bloques van pegados a los bordes, el centro (sombreado) está libre e incluso la barra de 5 y la esquina grande caben sin problema.",
        },
      ],
    },
    {
      heading: "2. Mira primero las tres piezas",
      blocks: [
        {
          type: "p",
          text: "Antes de colocar nada, mira toda la bandeja y pregúntate: **¿dónde va a ir cada una de estas tres?** El orden importa. Una pieza pequeña soltada sin pensar puede quitarle a una grande el único sitio que le quedaba, y entonces te quedas con una pieza que no cabe y se acaba la partida.",
        },
        {
          type: "ul",
          items: [
            "**Coloca primero la pieza más grande o más incómoda,** mientras todavía tenga sitio.",
            "**Las piezas pequeñas son tu relleno.** Guárdalas para los huecos que las grandes no pueden usar.",
            "**Si una jugada borra una línea,** calcula el espacio que libera: a veces jugar primero una pieza pequeña para borrar una fila es lo que hace sitio para la grande.",
          ],
        },
      ],
    },
    {
      heading: "3. No dejes huecos sueltos",
      blocks: [
        {
          type: "p",
          text: "Una casilla vacía con bloques en sus cuatro lados solo se puede llenar con la pieza de un solo bloque (o borrando una línea que pase por ella). Con dos o tres de esas repartidas, cada fila y columna en la que están se vuelve casi imposible de completar.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "Un tablero de Block Puzzle desordenado, con piezas repartidas por todas partes y tres casillas vacías sueltas, rodeadas en naranja, encerradas por sus cuatro lados.",
          caption:
            "Un tablero en apuros: bloques repartidos por el centro y tres huecos encerrados (rodeados) que solo puede llenar un bloque suelto.",
        },
        {
          type: "p",
          text: "Coloca las piezas bien encajadas contra el borde del tablero o contra otros bloques, con los lados planos tocándose. Un tablero ordenado con bordes rectos deja sitio para cualquier forma; uno irregular, para casi ninguna.",
        },
      ],
    },
    {
      heading: "4. Prepara combos",
      blocks: [
        {
          type: "p",
          text: "Borrar una línea cada vez te mantiene vivo, pero suma despacio. En lugar de eso, construye dos líneas a las que les falten casillas **en el mismo sitio**, una fila y una columna que se crucen, o una fila y un cuadro de 3×3, y luego termina las dos con una sola pieza.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "Un tablero de Block Puzzle en el que una pequeña pieza en esquina de tres bloques, en verde, acaba de llenar los últimos huecos de la fila de abajo y de la columna central. Los bloques de esa fila y esa columna están resaltados porque van a borrarse.",
          caption:
            "Una pequeña pieza en esquina (verde) completa a la vez la fila de abajo y la columna central: dos líneas, 50 puntos en lugar de 20.",
        },
        {
          type: "p",
          text: "No te olvides de los cuadros de 3×3. Suelen ser las líneas más rápidas de completar, y una pieza que termina un cuadro y una fila a la vez es un combo barato.",
        },
      ],
    },
    {
      heading: "5. Mantén viva tu racha",
      blocks: [
        {
          type: "p",
          text: "Como la racha aguanta dos jugadas sin borrar, el mejor ritmo es: borrar, colocar, colocar, borrar. Ten siempre al menos una línea a una pieza de completarse, para que cuando tu racha necesite borrar tengas una lista. Varias líneas a medio hacer repartidas por el tablero son mejores que una línea perfecta que necesita una barra de 5.",
        },
      ],
    },
    {
      heading: "6. Borra antes de que se llene el tablero",
      blocks: [
        {
          type: "p",
          text: "Cuando el tablero esté lleno más o menos a la mitad, deja de construir combos y empieza a borrar lo que puedas. Un combo no vale nada si te quedas sin sitio antes de terminarlo. En ese momento, borrar líneas del centro del tablero vale especialmente la pena, porque vuelve a abrir el espacio que necesitan las piezas grandes.",
        },
      ],
    },
    {
      heading: "Fácil, Medio, Difícil y el Diario",
      blocks: [
        {
          type: "ul",
          items: [
            "**Fácil** da sobre todo piezas pequeñas, intenta darte bandejas en las que quepan todas y te deja deshacer una jugada. Meta: 1000 puntos.",
            "**Medio** da piezas más grandes y se asegura de que al menos una pieza de cada bandeja nueva quepa. Meta: 1500 puntos.",
            "**Difícil** da más formas incómodas, pero también se asegura de que al menos una pieza de cada bandeja quepa. Meta: 1200 puntos.",
            "**El Diario** da a todos las mismas piezas en el mismo orden, así que las puntuaciones se pueden comparar con justicia. Meta: 1200 puntos.",
          ],
        },
        {
          type: "p",
          text: "Alcanza la meta para que la partida cuente como victoria, y duplícala o triplícala para conseguir más estrellas. Si no ves una buena jugada, toca **Enséñame**: Hops marca un sitio y te explica por qué es bueno, por ejemplo porque borra una línea, casi completa una o coloca una pieza grande mientras aún hay sitio. ¿Te gustan estos juegos? Prueba nuestros [trucos de Bubble Shooter](/es/guias/trucos-bubble-shooter/) o el [sudoku para principiantes](/es/guias/como-jugar-sudoku/), que usa la misma cuadrícula de 9×9 con cajas de 3×3.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se consigue una puntuación alta en Block Puzzle?",
      "Borra varias líneas con una pieza para hacer combos y sigue borrando jugada tras jugada para sumar un multiplicador de racha. Deja libre el centro y evita los huecos sueltos para poder seguir mucho tiempo.",
    ],
    [
      "¿Cuándo termina una partida de Block Puzzle?",
      "Cuando ninguna de las piezas de tu bandeja cabe en ningún sitio del tablero. Dejar sitio para las piezas grandes es la clave de las partidas largas.",
    ],
    [
      "¿Se pueden girar las piezas en Block Puzzle?",
      "No. Las piezas mantienen su forma, así que tienes que planear dónde va a caber cada una antes de colocarla.",
    ],
    [
      "¿Qué cuenta como línea en Block Puzzle?",
      "Una fila completa, una columna completa o un cuadro de 3×3 completo. Las tres se borran igual, y borrar varias con una pieza es un combo.",
    ],
    [
      "¿Cómo funciona la racha?",
      "Cada jugada seguida que borra sube el multiplicador: ×1,5 la segunda, ×2 la tercera, hasta ×4. Hasta dos jugadas sin borrar entre medias mantienen la racha.",
    ],
    [
      "¿Debo colocar primero la pieza más grande?",
      "Normalmente sí. Las piezas grandes necesitan más sitio, así que colócalas mientras todavía caben y guarda las pequeñas para rellenar huecos.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
