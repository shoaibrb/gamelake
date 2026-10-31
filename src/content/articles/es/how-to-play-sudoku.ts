import type { TranslatedArticle } from "../types";
import { PUZZLE } from "../en/how-to-play-sudoku";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "como-jugar-sudoku",
  game: "sudoku",
  title: "Cómo jugar al sudoku: guía para principiantes",
  seoTitle: "Cómo jugar sudoku: reglas y trucos, paso a paso | GameLake",
  description:
    "Las reglas del sudoku en una frase y las dos técnicas que resuelven los sudokus fáciles: el barrido y los únicos. Con ejemplos resueltos y consejos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El sudoku es una cuadrícula de 9×9 dividida en nueve cajas de 3×3. Rellena las casillas vacías de modo que **cada fila, cada columna y cada caja de 3×3 contenga los números del 1 al 9 una sola vez**. No hace falta hacer cuentas ni adivinar: cada número se puede deducir a partir de los que ya están, empezando por las filas, columnas y cajas más llenas.",
  sections: [
    {
      heading: "Las reglas del sudoku",
      blocks: [
        {
          type: "p",
          text: "Esa única regla es todo lo que hay. Algunas palabras que verás en cualquier guía:",
        },
        {
          type: "table",
          head: ["Palabra", "Significado"],
          rows: [
            ["Casilla", "Un cuadrado de la cuadrícula. Hay 81."],
            ["Fila / columna", "Una línea horizontal / vertical de 9 casillas."],
            ["Caja", "Uno de los nueve bloques de 3×3, marcados con líneas más gruesas."],
            [
              "Pistas",
              "Los números que vienen impresos al principio. No se pueden cambiar.",
            ],
            [
              "Candidatos (notas)",
              "Pequeñas anotaciones a lápiz con los números que todavía puede llevar una casilla.",
            ],
          ],
        },
        {
          type: "p",
          text: "Un sudoku bien hecho tiene **una única solución**, y por eso nunca hace falta adivinar. Los números son solo símbolos: podrías jugar con nueve letras o nueve colores y no cambiaría nada.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "Un sudoku de 9×9 con 30 pistas. Unas líneas más gruesas lo dividen en nueve cajas de 3×3.",
          caption:
            "El sudoku de ejemplo de esta guía. Cada fila, columna y caja debe acabar con los números del 1 al 9 una vez cada uno.",
        },
      ],
    },
    {
      heading: "Técnica 1: barre una caja buscando un número",
      blocks: [
        {
          type: "p",
          text: "Esta es la técnica que resuelve la mayoría de sudokus fáciles, a menudo llamada **barrido** o **cruce de líneas**. Elige un número y una caja que todavía no lo tenga. Luego mira las filas y columnas que pasan por esa caja: donde ya aparezca ese número, queda descartada toda la línea. Si solo queda una casilla vacía en la caja, ahí va el número.",
        },
        {
          type: "p",
          text: "Toma la caja de arriba al centro y el número 7. Hay un 7 en la fila 2 (a la izquierda del todo), así que el 7 no puede ir en esa fila de la caja. Hay un 7 en la columna del centro, más abajo, y otro al final de la columna izquierda de la caja. Eso descarta todas las casillas vacías menos una.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "La caja de arriba al centro está sombreada. Unas líneas desde los 7 de la fila 2, la columna 5 y la columna 4 descartan todas las casillas vacías de esa caja menos la de abajo a la derecha, donde se coloca un 7 verde.",
          caption:
            "Barrido del 7 en la caja de arriba al centro: tres 7 que ya están (líneas discontinuas) dejan una sola casilla, así que el 7 va ahí.",
        },
        {
          type: "tip",
          text: "Repasa los números en orden, del 1 al 9, barriendo cada caja. Luego vuelve a hacerlo: cada número que colocas puede desbloquear otro.",
        },
      ],
    },
    {
      heading: "Técnica 2: el último número que le queda a una casilla",
      blocks: [
        {
          type: "p",
          text: "A veces es más fácil empezar por una casilla que por un número. Mira todo lo que hay en su fila, su columna y su caja. Si ya aparecen ocho números distintos, el noveno es el único que encaja. Esto se llama **único desnudo**.",
        },
        {
          type: "p",
          text: "La casilla central del sudoku es un buen ejemplo. Su fila tiene 1, 2, 3, 4, 8 y 9. Su columna añade el 6 y el 7. Solo falta el 5, así que el centro es un 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "La fila, la columna y la caja de la casilla central están sombreadas. Entre las tres contienen todos los números menos el 5, así que en el centro va un 5 verde.",
          caption:
            "La casilla central ve el 1, 2, 3, 4, 6, 7, 8 y 9 en su fila, su columna y su caja. Solo puede ir un 5.",
        },
      ],
    },
    {
      heading: "Técnica 3: lo que le falta a una fila",
      blocks: [
        {
          type: "p",
          text: "Cuando a una fila, columna o caja le quedan pocos huecos, apunta lo que falta y comprueba cada hueco. En la fila de arriba del ejemplo faltan el 1, el 7, el 8 y el 9. Anota a lápiz lo que puede ir en cada casilla vacía y verás que **el 1 solo cabe en una de ellas**, así que va ahí aunque esa casilla tenga también otras opciones. Esto es un **único oculto**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "La fila de arriba del sudoku con los candidatos anotados: 8 o 9 en la tercera casilla; 1, 7 o 9 en la séptima; 7 u 8 en la octava; y 7, 8 o 9 en la última. Solo la séptima casilla puede llevar un 1.",
          caption:
            "A la fila de arriba le faltan el 1, el 7, el 8 y el 9. Solo la casilla marcada puede llevar el 1.",
        },
      ],
    },
    {
      heading: "Un método paso a paso para principiantes",
      blocks: [
        {
          type: "ol",
          items: [
            "**Empieza donde más números haya.** Busca la fila, columna o caja con más pistas. Menos huecos significa menos opciones.",
            "**Barre los números del 1 al 9** por las nueve cajas (técnica 1). Coloca todos los números de los que estés seguro.",
            "**Revisa las líneas casi llenas.** En cualquier fila, columna o caja con dos o tres huecos, apunta lo que falta (técnica 3).",
            "**Revisa casillas sueltas** en las zonas más llenas (técnica 2).",
            "**Repite.** Cada número que colocas te da información nueva, así que vuelve a dar otra vuelta.",
            "**Cuando ya no quede nada,** anota los candidatos y busca parejas. Ahí es donde sigue [qué hacer cuando te atascas en un sudoku](/es/guias/trucos-sudoku/).",
          ],
        },
      ],
    },
    {
      heading: "Cómo mejorar en el sudoku",
      blocks: [
        {
          type: "ul",
          items: [
            "**No adivines nunca.** Si no puedes demostrar un número, deja la casilla vacía. Una suposición equivocada puede estropear el resto de la cuadrícula sin que te des cuenta.",
            "**Usa notas en los sudokus difíciles,** pero solo cuando ya estén puestos los números fáciles. Anotar todas las casillas demasiado pronto es lento y esconde las jugadas obvias.",
            "**Mantén las notas ordenadas.** Cada vez que colocas un número, bórralo de las notas de su fila, su columna y su caja.",
            "**Juega un poco cada día.** Un sudoku diario es un buen hábito: el Sudoku Diario de GameLake es el mismo para todos, con una racha que crece cada día que lo resuelves.",
            "**Sube de nivel cuando Fácil se te haga corto.** En GameLake, Fácil se resuelve con únicos, Medio exige parejas y Difícil técnicas de caja-línea, así que cada nivel te enseña la siguiente idea.",
            "**Usa las pistas para aprender, no para terminar.** Las pistas de GameLake te explican el siguiente paso lógico en lugar de rellenar un número sin más.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuáles son las reglas básicas del sudoku?",
      "Rellena la cuadrícula de 9×9 para que cada fila, cada columna y cada caja de 3×3 contenga los números del 1 al 9 una sola vez.",
    ],
    [
      "¿Hay que ser bueno en matemáticas para el sudoku?",
      "No. El sudoku usa los números solo como símbolos. No hay que sumar nada; es pura lógica.",
    ],
    [
      "¿Por dónde debe empezar un principiante en el sudoku?",
      "Por la fila, columna o caja más llena. Barre cada número del 1 al 9 por las cajas y coloca los que solo puedan ir en una casilla.",
    ],
    [
      "¿Cuántos números necesita un sudoku para tener una sola solución?",
      "Al menos 17 pistas. Una búsqueda por ordenador terminada en 2012 demostró que ningún sudoku estándar con 16 pistas o menos tiene solución única. La mayoría de sudokus que encontrarás tienen bastantes más.",
    ],
    [
      "¿Está bien adivinar en el sudoku?",
      "Mejor no. Un sudoku bien hecho siempre se puede resolver con lógica, y una suposición equivocada puede estropear la cuadrícula. En GameLake, un número equivocado además te cuesta una de tus tres vidas.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
