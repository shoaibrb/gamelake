import type { TranslatedArticle } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: TranslatedArticle = {
  source: "how-to-solve-nonograms",
  slug: "como-resolver-nonogramas",
  game: "nonograms",
  title: "Cómo resolver nonogramas: guía para principiantes",
  seoTitle: "Cómo resolver nonogramas: guía para principiantes | GameLake",
  description:
    "Aprende a resolver nonogramas paso a paso: las pistas, el truco del solapamiento, líneas completas, casillas inalcanzables y bordes. Con diagramas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para resolver un nonograma, trabaja una fila o columna cada vez y marca solo las casillas que puedas demostrar. Empieza por las líneas cuyas pistas suman la línea entera y luego usa el **solapamiento**: desliza cada bloque lo más a la izquierda y lo más a la derecha posible, y pinta las casillas que cubre las dos veces. Tacha las casillas a las que no llega ningún bloque y alterna filas y columnas hasta que aparezca el dibujo.",
  sections: [
    {
      heading: "Cómo funcionan las pistas de un nonograma",
      blocks: [
        {
          type: "p",
          text: "Un nonograma es una cuadrícula con números junto a cada fila y encima de cada columna. Cada número es un **bloque** de casillas pintadas en esa línea, en orden. \"3 1\" significa un bloque de 3, luego al menos una casilla vacía y luego un bloque de 1. Un 0 significa que toda la línea está vacía. Rellena cada línea para que cumpla su pista y aparecerá un dibujo de píxeles.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "Un nonograma de 5 por 5 resuelto que muestra un corazón. Pistas de las filas, de arriba abajo: 1 1, 5, 5, 3, 1. Pistas de las columnas, de izquierda a derecha: 2, 4, 4, 4, 2.",
          caption:
            "Un nonograma de 5×5 resuelto: las pistas describen un corazón. Lo resolveremos paso a paso al final.",
        },
        {
          type: "p",
          text: "Estos rompecabezas se inventaron en Japón a finales de los años ochenta, por Non Ishida y, de forma independiente, por el creador de pasatiempos Tetsuya Nishio. El nombre nonograma viene de \"Non\" más \"diagrama\", y también los verás llamados griddlers, hanjie, pintar por números o picross.",
        },
      ],
    },
    {
      heading: "Técnica 1: líneas que suman exacto",
      blocks: [
        {
          type: "p",
          text: "Suma los números de la pista más un hueco entre cada par de bloques. Si el total es igual a la longitud de la línea, solo hay una forma de colocarla, y puedes rellenar toda la línea de una vez. Una pista igual a la longitud de la línea (como un 5 en una fila de 5) es el caso más sencillo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "Una fila de 10 casillas con la pista 4 5: las cuatro primeras casillas están pintadas, la quinta tachada y las cinco últimas pintadas.",
          caption:
            "4 + 1 hueco + 5 = 10, así que esta fila de 10 se sabe enseguida.",
        },
      ],
    },
    {
      heading: "Técnica 2: el solapamiento (casillas seguras)",
      blocks: [
        {
          type: "p",
          text: "Es el truco más útil de los nonogramas. Empuja un bloque todo lo que puedas hacia un extremo y luego todo lo que puedas hacia el otro. Cualquier casilla que quede cubierta **las dos veces** tiene que ir pintada, esté donde esté de verdad el bloque.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["izq.", "der.", "7"],
          },
          alt: "Tres filas de 10 casillas. La primera muestra un bloque de 7 empujado a la izquierda, la segunda el mismo bloque empujado a la derecha y la tercera las 4 casillas del centro, cubiertas las dos veces, pintadas.",
          caption:
            "Un 7 en una fila de 10: lo empujes a la izquierda o a la derecha, siempre cubre las 4 casillas del centro.",
        },
        {
          type: "p",
          text: "Una forma rápida de calcularlo: el solapamiento es la pista menos el espacio vacío que sobra. Aquí 10 − 7 = 3 casillas de sobra, así que 7 − 3 = 4 casillas son seguras. Cualquier bloque mayor que la mitad de su línea te da algo en una línea vacía.",
        },
        {
          type: "p",
          text: "También funciona con varios bloques. Júntalos todos a la izquierda con un hueco entre cada uno, luego todos a la derecha, y compara cada bloque consigo mismo:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["izq.", "der.", "3 4"],
          },
          alt: "Tres filas de 10 casillas. Bloques de 3 y de 4 juntos a la izquierda y luego a la derecha. En el resultado están pintadas la casilla 3 (cubierta por el 3 las dos veces) y las casillas 7 y 8 (cubiertas por el 4 las dos veces).",
          caption:
            "Pista 3 4 en una fila de 10: el 3 siempre cubre la casilla 3, y el 4 siempre cubre las casillas 7 y 8.",
        },
        {
          type: "tip",
          text: "Compara cada bloque solo **consigo mismo**. Donde el 3 empujado a la derecha se solapa con el 4 empujado a la izquierda no se demuestra nada, porque son bloques distintos.",
        },
      ],
    },
    {
      heading: "Técnica 3: tacha las casillas a las que no llega ningún bloque",
      blocks: [
        {
          type: "p",
          text: "Cuando una línea ya tiene algunas casillas pintadas, los bloques no pueden deslizarse con tanta libertad. Calcula hasta dónde puede llegar todavía cada bloque; cualquier casilla fuera del alcance de todos los bloques tiene que estar vacía, así que táchala.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "Una fila de 10 con la pista 4. La casilla 5 ya está pintada. La casilla 1 y las casillas 9 y 10 están tachadas; las cuatro casillas a cada lado de la casilla 5 siguen abiertas.",
          caption:
            "El único 4 tiene que incluir la casilla pintada, así que llega como mucho a 3 casillas a cada lado. Las casillas 1, 9 y 10 quedan fuera.",
        },
      ],
    },
    {
      heading: "Técnica 4: forzar desde el borde",
      blocks: [
        {
          type: "p",
          text: "Una casilla pintada en el borde de la cuadrícula (o justo al lado de una casilla tachada) solo puede ser **el comienzo del primer bloque**. Así que todo el bloque queda fijado, y la casilla siguiente tiene que estar vacía.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "Una fila de 10 con la pista 3 2. La primera casilla está pintada, así que se pintan las casillas 2 y 3 para completar el 3 y se tacha la casilla 4.",
          caption:
            "La primera casilla está pintada, así que el 3 tiene que empezar ahí: pinta dos más y tacha la siguiente.",
        },
        {
          type: "p",
          text: "Una casilla pintada cerca del borde funciona de forma parecida. En una fila cuya primera pista es 3, si la segunda casilla está pintada, el 3 tiene que cubrir también la tercera, porque el bloque no puede empezar más a la izquierda que el borde.",
        },
      ],
    },
    {
      heading: "Técnica 5: bloques terminados y líneas terminadas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Un bloque completo lleva una cruz a cada lado.** Si un bloque ya es tan largo como su pista, las casillas justo antes y justo después tienen que estar vacías.",
            "**Una línea terminada se tacha.** Cuando todos los bloques de una línea están dibujados, todas las demás casillas están vacías. En GameLake, activa **✕ auto** y el juego las tacha por ti.",
            "**Un 0 vacía toda la línea.** Tacha todas sus casillas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "Una fila de 10 con la pista 1 2. El 1 y el 2 ya están pintados, así que todas las demás casillas están tachadas.",
          caption:
            "El 1 y el 2 ya están dibujados, así que el resto de la fila está vacío.",
        },
        {
          type: "p",
          text: "Las cruces importan tanto como las casillas pintadas. Cada cruz acorta el espacio en el que puede deslizarse un bloque, lo que alimenta directamente las técnicas de solapamiento y alcance en las líneas que la cruzan.",
        },
      ],
    },
    {
      heading: "Todo junto: resuelve un corazón de 5×5",
      blocks: [
        {
          type: "p",
          text: "Aquí tienes el corazón del principio, resuelto solo con las técnicas de arriba, alternando filas y columnas:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "Paso 1: las filas 2 y 3 están completamente pintadas, y la casilla central de la fila 4 está pintada.",
              caption:
                "1. Filas: los dos 5 llenan sus filas, y el solapamiento del 3 da la casilla central de la fila 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "Paso 2: las columnas de los extremos están completas, así que sus demás casillas se tachan. Los 4 de las columnas 2 y 4 llenan la fila 4.",
              caption:
                "2. Columnas: los 2 de los extremos están terminados, así que tacha el resto. Los 4 de las columnas 2 y 4 tienen que cubrir la fila 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "Paso 3: en la fila de arriba, con los dos extremos tachados, el 1 1 tiene que ir en las casillas 2 y 4 con un hueco en medio.",
              caption:
                "3. Filas: en la fila de arriba solo quedan tres casillas para el 1 1, así que tiene que ser pintada, hueco, pintada.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "Paso 4: el 4 de la columna central tiene que llegar a la fila de abajo, y las casillas de abajo de las columnas 2 y 4 se tachan. El corazón está completo.",
              caption:
                "4. Columnas: el 4 del centro tiene que llegar a la fila de abajo; las columnas 2 y 4 están terminadas. ¡Resuelto!",
            },
          ],
        },
      ],
    },
    {
      heading: "Resolver nonogramas en GameLake",
      blocks: [
        {
          type: "p",
          text: "Un programa ha comprobado que cada nonograma de GameLake tiene una única solución a la que se llega **línea a línea**, usando solo el tipo de razonamiento de esta guía, así que nunca tienes que adivinar. Elige **Fácil** (de 5×5 a 8×8), **Medio** (10×10), **Difícil** (15×15) o el dibujo **Diario**, que es de 10×10.",
        },
        {
          type: "ul",
          items: [
            "Toca una casilla para pintarla o arrastra por una línea para pintar varias. Cambia a ✕, o mantén pulsado, para tachar casillas.",
            "Fácil, Medio y el Diario muestran al momento una casilla equivocada; Medio y el Diario te dan tres vidas. Difícil no comprueba nada hasta que el dibujo está bien, así que usa las cruces para no perderte.",
            "¿Atascado? **Enséñame** marca las siguientes casillas que puedes deducir y te dice por qué, con las mismas ideas de arriba: una línea que suma exacto, el solapamiento (para un 7 en una fila de 10: \"empiece donde empiece, las 4 del centro van pintadas\"), casillas a las que no llega ningún bloque, un bloque que solo cabe en un sitio o una línea terminada que hay que tachar.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se resuelve un nonograma?",
      "Trabaja línea a línea. Rellena las líneas cuyas pistas suman la longitud completa, usa el truco del solapamiento con las pistas grandes, tacha las casillas a las que no llega ningún bloque y alterna sin parar entre filas y columnas.",
    ],
    [
      "¿Por dónde empiezo un nonograma?",
      "Por las pistas más grandes y las líneas que suman exacto, como un 5 en una fila de 5 o un 4 5 en una fila de 10. Te dan casillas aunque la cuadrícula esté vacía.",
    ],
    [
      "¿Hay que adivinar en los nonogramas?",
      "En un nonograma bien hecho, no. Todos los nonogramas de GameLake se pueden resolver con lógica, línea a línea, y tienen una única solución.",
    ],
    [
      "¿Qué significa un 0 en un nonograma?",
      "Que esa línea no tiene ninguna casilla pintada, así que puedes tachar todas sus casillas.",
    ],
    [
      "¿Qué otros nombres tienen los nonogramas?",
      "Griddlers, hanjie y pintar por números son otros nombres del mismo tipo de rompecabezas lógico de dibujos.",
    ],
    [
      "¿Quién inventó los nonogramas?",
      "Non Ishida y Tetsuya Nishio, cada uno por su lado, en Japón a finales de los años ochenta. El nombre viene de \"Non\" y \"diagrama\".",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "best-starting-words",
  ],
};

export default article;
