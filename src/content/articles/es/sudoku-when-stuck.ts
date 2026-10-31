import type { TranslatedArticle } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: TranslatedArticle = {
  source: "sudoku-when-stuck",
  slug: "trucos-sudoku",
  game: "sudoku",
  title: "¿Atascado en un sudoku? 6 técnicas para seguir avanzando",
  seoTitle: "Trucos de sudoku para cuando te atascas | GameLake",
  description:
    "¿Atascado en un sudoku medio o difícil? Busca únicos, anota candidatos y usa parejas desnudas, parejas ocultas y parejas apuntadoras. Con diagramas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Cuando un sudoku deja de darte números fáciles, **anota todos los candidatos** de las casillas vacías y busca patrones en las notas: un **único oculto** (un número que solo cabe en una casilla de una fila, columna o caja), una **pareja desnuda** (dos casillas que solo pueden ser los mismos dos números), una **pareja oculta** o una **pareja apuntadora** (un número limitado a una sola línea dentro de una caja). Cada una elimina candidatos hasta que aparece un único.",
  sections: [
    {
      heading: "Primero: asegúrate de que de verdad estás atascado",
      blocks: [
        {
          type: "p",
          text: "Casi todos los atascos son una jugada fácil que se te ha pasado. Antes de recurrir a técnicas avanzadas, haz un repaso con calma:",
        },
        {
          type: "ol",
          items: [
            "**Barre todos los números del 1 al 9** por las nueve cajas. Es fácil saltarse un número que ya revisaste antes, pero cada número nuevo lo cambia todo.",
            "**Revisa las filas, columnas y cajas con dos o tres huecos.** Apunta lo que falta y prueba cada hueco.",
            "**Fíjate en el número que más has colocado.** Si hay ocho 4 en el tablero, el noveno suele encontrarse rápido.",
          ],
        },
        {
          type: "p",
          text: "Si juegas en papel, busca también errores: un solo número equivocado puede hacer que la cuadrícula parezca imposible. Si todavía estás aprendiendo lo básico (el barrido y los únicos), empieza por [cómo jugar al sudoku](/es/guias/como-jugar-sudoku/).",
        },
      ],
    },
    {
      heading: "1. Anota los candidatos",
      blocks: [
        {
          type: "p",
          text: "Los candidatos (también llamados notas o anotaciones a lápiz) son los numeritos que indican lo que todavía puede llevar cada casilla vacía. En cada casilla vacía, escribe todos los números que no estén ya en su fila, su columna o su caja. Parece lento, pero en los sudokus medios y difíciles casi todas las técnicas consisten en ver patrones en estas notas.",
        },
        {
          type: "ul",
          items: [
            "Escribe cada nota siempre en la misma posición (el 1 arriba a la izquierda, el 9 abajo a la derecha) para que los patrones se vean fácilmente.",
            "Cuando coloques un número, bórralo **enseguida** de las notas de todas las casillas de su fila, su columna y su caja. Las notas sin actualizar causan la mayoría de errores.",
            "En GameLake, activa **Notas** para anotar candidatos.",
          ],
        },
      ],
    },
    {
      heading: "2. Únicos ocultos en las notas",
      blocks: [
        {
          type: "p",
          text: "Con las notas puestas, repasa cada fila, columna y caja buscando un número que aparezca **en las notas de una sola casilla**. Ese número tiene que ir ahí, aunque la casilla tenga otros candidatos. Los únicos ocultos suelen ser invisibles sin notas y evidentes con ellas.",
        },
      ],
    },
    {
      heading: "3. Parejas desnudas",
      blocks: [
        {
          type: "p",
          text: "Si dos casillas de la misma fila, columna o caja tienen **exactamente los mismos dos candidatos**, por ejemplo el 2 y el 7, esos dos números tienen que ir en esas dos casillas, uno en cada una. Todavía no sabes cuál va en cada una, pero sí sabes que **ninguna otra casilla de esa fila puede ser 2 o 7**. Táchalos en el resto de la fila.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Una fila de un sudoku con candidatos. Dos casillas marcadas solo pueden ser 2 o 7. En las demás casillas vacías de la fila, los 2 y los 7 están tachados.",
          caption:
            "Las dos casillas marcadas se reparten el 2 y el 7, así que el 2 y el 7 salen del resto de la fila (tachados en naranja).",
        },
        {
          type: "p",
          text: "La misma lógica funciona con tres casillas que comparten tres candidatos (un **trío desnudo**), por ejemplo {3,4}, {4,7} y {3,7}: entre las tres se quedan el 3, el 4 y el 7.",
        },
      ],
    },
    {
      heading: "4. Parejas ocultas",
      blocks: [
        {
          type: "p",
          text: "Una pareja oculta es la imagen en el espejo. Si dos números aparecen en las notas de **solo las mismas dos casillas** de una fila, columna o caja, esas casillas tienen que llevar esos dos números, así que puedes **borrar todos los demás candidatos** de esas dos casillas.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "Una caja de 3×3 con cinco casillas vacías. Los números 1 y 6 solo aparecen en dos casillas marcadas, así que sus otros candidatos (3 y 7, y 4 y 7) están tachados y en cada una quedan el 1 y el 6.",
          caption:
            "En esta caja, el 1 y el 6 solo pueden ir en las dos casillas marcadas, así que esas casillas no pueden ser otra cosa.",
        },
      ],
    },
    {
      heading: "5. Parejas apuntadoras (caja y línea)",
      blocks: [
        {
          type: "p",
          text: "Mira dentro de una caja dónde puede ir un número concreto. Si todas sus casillas posibles están en la **misma fila** (o en la misma columna), ese número tiene que estar en esa fila dentro de esta caja, así que **no puede aparecer en ningún otro sitio de esa fila** fuera de la caja.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "Las tres filas de arriba de un sudoku con candidatos. En la caja izquierda, el 4 solo es candidato en dos casillas de la fila de arriba. Así que el 4 se tacha de las demás casillas de la fila de arriba en las cajas del centro y de la derecha.",
          caption:
            "En la caja izquierda, el 4 solo puede ir en la fila de arriba. Así que el 4 de la fila de arriba está en esa caja, y todos los demás 4 de la fila de arriba se pueden tachar.",
        },
        {
          type: "p",
          text: "También funciona al revés (a veces se llama **reclamación** o reducción caja-línea): si los candidatos de un número en una **fila** caen todos dentro de una caja, quita ese número del resto de la caja.",
        },
      ],
    },
    {
      heading: "6. Una rutina para sudokus difíciles",
      blocks: [
        {
          type: "ol",
          items: [
            "Pon primero todos los números fáciles, sin notas.",
            "Anota los candidatos de cada casilla vacía.",
            "Busca únicos ocultos y únicos desnudos en las notas.",
            "Busca parejas desnudas y luego parejas ocultas en cada fila, columna y caja.",
            "Busca parejas apuntadoras y reducciones caja-línea para cada número.",
            "Cada vez que elimines algo, vuelve al paso 3: las eliminaciones suelen crear únicos nuevos.",
          ],
        },
        {
          type: "p",
          text: "Los sudokus muy difíciles a veces necesitan patrones más avanzados, como el **X-Wing** (un número limitado a las mismas dos columnas en dos filas distintas), pero domina antes las técnicas de arriba: son las que usarás en casi todos los sudokus medios y difíciles.",
        },
        {
          type: "tip",
          text: "Tómate un descanso. Volver al cabo de unos minutos suele hacer que un único que se te escapaba salte a la vista, porque dejas de releer las mismas casillas en el mismo orden.",
        },
        {
          type: "p",
          text: "En GameLake, los sudokus Medio están pensados para necesitar parejas y los Difícil para necesitar técnicas de caja-línea como las de arriba, así que puedes practicar cada paso en el nivel adecuado. Si de verdad te atascas, el botón **Enséñame** te explica el siguiente paso lógico en lugar de rellenar un número sin más.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Qué hago cuando me atasco en un sudoku?",
      "Vuelve a barrer todos los números del 1 al 9, anota los candidatos y busca únicos ocultos, parejas desnudas, parejas ocultas y parejas apuntadoras. Cada técnica elimina opciones hasta que a una casilla solo le queda una.",
    ],
    [
      "¿Hay que adivinar en el sudoku cuando te atascas?",
      "Mejor no. Un sudoku bien hecho tiene una solución que se encuentra con lógica. Adivinar te arriesga a un error que no notarás hasta mucho después.",
    ],
    [
      "¿Qué es una pareja desnuda en el sudoku?",
      "Dos casillas de la misma fila, columna o caja con los mismos dos candidatos y ninguno más. Esos dos números se pueden borrar de todas las demás casillas de esa fila, columna o caja.",
    ],
    [
      "¿Qué es una pareja apuntadora?",
      "Cuando las únicas casillas posibles de un número en una caja están todas en una fila o columna, el número tiene que ir ahí, así que se puede borrar del resto de esa fila o columna fuera de la caja.",
    ],
    [
      "¿Cómo se resuelven los sudokus difíciles?",
      "Anota todos los candidatos y trabaja de forma sistemática con parejas, parejas apuntadoras y reducciones caja-línea. Vuelve a buscar únicos después de cada eliminación.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
