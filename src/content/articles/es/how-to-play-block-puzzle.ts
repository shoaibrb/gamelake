import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide, which were checked with the game engine.
 */

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "como-jugar-block-puzzle",
  game: "blockpuzzle",
  title: "Cómo jugar a Block Puzzle: reglas para principiantes",
  seoTitle: "Cómo jugar a Block Puzzle: reglas básicas | GameLake",
  description:
    "Reglas de Block Puzzle para principiantes: colocar, borrar filas, columnas y cuadros de 3×3, cómo funcionan los puntos y las rachas y cuándo termina.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En Block Puzzle arrastras piezas a un tablero de 9×9. Llena una **fila**, una **columna** o un **cuadro de 3×3** entero y se borra, dejando sitio libre. Recibes tres piezas a la vez, no se pueden girar y la partida termina cuando **ninguna de las piezas de tu bandeja cabe** en ningún sitio. Borrar varias líneas a la vez, o borrar jugada tras jugada, es lo que más puntos da.",
  sections: [
    {
      heading: "El tablero y las piezas",
      blocks: [
        {
          type: "p",
          text: "El tablero es una cuadrícula de 9×9, dividida con líneas más gruesas en nueve cuadros de 3×3, como un sudoku. Debajo hay una bandeja con **tres piezas**. Cada pieza es una forma fija de 1 a 5 bloques: bloques sueltos, barras cortas y largas, esquinas pequeñas y grandes, cuadrados, formas de T, L, P, S y cruz, una U e incluso una pareja de bloques que solo se tocan por las esquinas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Un tablero de Block Puzzle de 9 por 9 vacío, dividido en nueve cuadros de 3 por 3. Debajo, la bandeja tiene tres piezas: una barra de tres bloques, un cuadrado de 2 por 2 y una esquina grande en forma de L.",
          caption: "Una partida nueva: el tablero vacío y tres piezas en la bandeja.",
        },
        {
          type: "p",
          text: "Las piezas **no se pueden girar ni voltear**. Una barra tumbada se queda tumbada, así que verás la misma forma en distintas posiciones como piezas diferentes. Esa es buena parte del reto: tienes que encontrar sitio para cada pieza tal como llega.",
        },
      ],
    },
    {
      heading: "Cómo colocar una pieza",
      blocks: [
        {
          type: "ol",
          items: [
            "**Arrastra** una pieza de la bandeja al tablero. Una sombra muestra dónde caerá.",
            "**Suéltala** donde quepa la sombra. Si alguna casilla de debajo ya está ocupada, la pieza vuelve a la bandeja.",
            "**Coloca las tres** piezas, en el orden que quieras, y llegan tres nuevas.",
          ],
        },
        {
          type: "p",
          text: "También puedes tocar una pieza para cogerla y luego tocar el sitio del tablero donde quieres ponerla. En el ordenador, pulsa 1, 2 o 3 para elegir una pieza, muévela con las flechas y pulsa Enter para soltarla.",
        },
      ],
    },
    {
      heading: "Borrar líneas",
      blocks: [
        {
          type: "p",
          text: "Una **línea** es una fila completa, una columna completa o un cuadro de 3×3 completo. En cuanto una pieza completa una, todos sus bloques desaparecen. Las piezas no caen después: el resto del tablero se queda exactamente donde estaba.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Un tablero casi vacío. Una barra de tres bloques, en verde, acaba de llenar las tres últimas casillas de la fila de abajo, y toda la fila de abajo está resaltada porque va a borrarse.",
          caption:
            "Una barra de tres bloques (verde) termina la fila de abajo, que se borra: 3 puntos por los bloques más 20 por la línea.",
        },
        {
          type: "p",
          text: "Las filas, las columnas y los cuadros de 3×3 se pueden borrar a la vez. Completa más de una con una sola pieza y habrás hecho un **combo**, que vale mucho más que las mismas líneas borradas de una en una.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "Un tablero en el que una barra vertical de dos bloques, en verde, llena los últimos huecos de la fila de abajo y del cuadro de 3 por 3 de abajo a la izquierda. Los dos están resaltados porque se borran a la vez.",
          caption:
            "Una barra pequeña completa la fila de abajo y el cuadro de abajo a la izquierda: dos líneas, 50 puntos más 2 por los bloques.",
        },
      ],
    },
    {
      heading: "Puntos y rachas",
      blocks: [
        {
          type: "p",
          text: "Cada bloque que colocas vale 1 punto. Borrar líneas da muchos más, y todavía más cuando se borran a la vez:",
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
        },
        {
          type: "p",
          text: "Borra en varias jugadas seguidas y sumas una **racha**. Tu segunda jugada seguida que borra puntúa ×1,5, la tercera ×2, y sigue subiendo de medio en medio, hasta ×4. La racha te perdona un poco: puedes colocar hasta **dos piezas que no borren nada** entre borrado y borrado, pero la tercera pieza sin borrar la corta.",
        },
      ],
    },
    {
      heading: "Cuándo termina la partida",
      blocks: [
        {
          type: "p",
          text: "No hay reloj ni límite de jugadas. La partida solo termina cuando **ninguna de las piezas que te quedan en la bandeja cabe en ningún sitio** del tablero. Con que quepa una sola pieza sigues jugando, así que una sola casilla vacía puede salvarte si está esperando una pieza de 1 bloque.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Un tablero abarrotado con bloques repartidos por todas partes y solo pequeños huecos entre ellos. La bandeja tiene una barra de cinco bloques, un cuadrado de 2 por 2 y una cruz, y ninguna cabe en ningún hueco.",
          caption:
            "Fin de la partida: hay muchas casillas vacías, pero ninguna fila recta de cinco, ningún 2×2 libre y ningún sitio para la cruz.",
        },
        {
          type: "p",
          text: "Por eso los bloques desperdigados son peligrosos. Este tablero está lleno poco más de la mitad y, aun así, no cabe nada. En Fácil, si todavía te queda tu deshacer, el juego se para y te deja anular tu última jugada antes de terminar.",
        },
      ],
    },
    {
      heading: "Tu primera partida: un plan sencillo",
      blocks: [
        {
          type: "ol",
          items: [
            "**Mira las tres piezas antes de mover.** Pregúntate dónde va a ir cada una, no solo la primera.",
            "**Empieza en una esquina o a lo largo de un borde.** Las piezas pegadas a la pared dejan libre el centro para las formas grandes de después.",
            "**Juega primero las piezas grandes,** mientras haya sitio para ellas, y guarda las pequeñas para rellenar huecos.",
            "**Ve a por líneas que puedas terminar pronto.** Una fila o un cuadro de 3×3 al que le faltan uno o dos huecos es un borrado a punto de llegar.",
            "**Evita los huecos sueltos encerrados.** Una casilla con bloques en sus cuatro lados solo se puede llenar con una pieza de 1 bloque.",
          ],
        },
        {
          type: "p",
          text: "Mantener los bloques juntos a lo largo de los bordes, con el centro libre, es la base de cualquier buena estrategia. Cuando quieras ir a por combos, rachas y puntuaciones altas, lee los [trucos de Block Puzzle](/es/guias/trucos-block-puzzle/).",
        },
      ],
    },
    {
      heading: "Los modos de GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modo", "Piezas", "Ayuda", "Meta"],
          rows: [
            [
              "Fácil",
              "Sobre todo pequeñas; el juego intenta dar bandejas en las que quepan todas",
              "Un deshacer",
              "1000",
            ],
            [
              "Medio",
              "Más grandes; el juego intenta que quepa al menos una",
              "Ninguna",
              "1500",
            ],
            ["Difícil", "Más formas incómodas, al menos una cabe", "Ninguna", "1200"],
            ["Diario", "Las mismas piezas para todos", "Ninguna", "1200"],
          ],
          caption:
            "Alcanza la meta para ganar; duplícala para dos estrellas y triplícala para tres. Enséñame funciona en todos los modos.",
        },
        {
          type: "p",
          text: "La idea te sonará si has jugado a Block Blast o a otros juegos de soltar bloques: colocar formas, llenar líneas y hacer sitio. La versión de GameLake usa un tablero de 9×9 en el que los cuadros de 3×3 también cuentan como líneas. Si alguna vez no sabes dónde ir, toca **Enséñame**: Hops marca un sitio y te explica por qué es bueno, ya sea porque borra una línea, porque deja una casi lista para borrar o porque encaja una pieza grande mientras todavía hay sitio.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega a Block Puzzle?",
      "Arrastra las tres piezas de tu bandeja al tablero de 9×9. Llena una fila, una columna o un cuadro de 3×3 para borrarlo. La partida termina cuando no cabe ninguna de tus piezas.",
    ],
    [
      "¿Se pueden girar las piezas en Block Puzzle?",
      "No. Las piezas mantienen la forma y la orientación con la que llegan, así que tienes que encontrar un sitio donde quepan tal como son.",
    ],
    [
      "¿Los bloques caen después de borrar una línea?",
      "No. Solo desaparece la línea borrada; todos los demás bloques se quedan donde estaban.",
    ],
    [
      "¿Cómo se puntúa en Block Puzzle?",
      "1 punto por cada bloque colocado, 20 puntos por una línea, 50 por dos a la vez, 90 por tres y 140 por cuatro, multiplicado por tu bonus de racha.",
    ],
    [
      "¿Cuándo termina una partida de Block Puzzle?",
      "Cuando ninguna de las piezas que te quedan en la bandeja cabe en ningún sitio del tablero. No hay reloj.",
    ],
    [
      "¿Qué cuenta como línea?",
      "Una fila completa, una columna completa o un cuadro de 3×3 completo. Las tres se borran igual.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
