import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "missionaries-and-cannibals-solution",
  slug: "misioneros-y-canibales-solucion",
  game: "rivercrossing",
  title: "Solución de misioneros y caníbales: 11 travesías paso a paso",
  seoTitle: "Misioneros y caníbales: solución en 11 pasos | GameLake",
  description:
    "La solución de misioneros y caníbales en 11 travesías, paso a paso y con dibujos. Incluye el acertijo del zorro, la gallina y el maíz y barcas más grandes.",
  published: "2026-11-09",
  updated: "2026-11-09",
  answer:
    "En el acertijo clásico, **tres misioneros y tres caníbales** deben cruzar un río en una **barca con capacidad para dos**. Los caníbales **nunca pueden ser más que los misioneros** en una orilla donde haya al menos un misionero. La solución más corta tiene **11 travesías**: pasa a dos caníbales, devuelve a uno, pasa otra vez a dos caníbales, devuelve a uno, pasa a dos misioneros, devuelve a uno de cada y así hasta el final. Abajo tienes la lista completa, con un dibujo de cada travesía.",
  sections: [
    {
      heading: "El acertijo y su única regla",
      blocks: [
        {
          type: "p",
          text: "Tres misioneros y tres caníbales están en una orilla de un río. Hay una sola barca y caben **como máximo dos personas**. Alguien tiene que remar, así que la barca nunca puede cruzar vacía. El objetivo es llevar a los seis a la otra orilla.",
        },
        {
          type: "p",
          text: "La regla: **si en una orilla los caníbales son más que los misioneros, se comen a los misioneros que haya allí**. Una orilla sin misioneros nunca es un problema, y tampoco lo es la propia barca mientras navega. Esa única regla es lo que hace difícil el acertijo, porque los momentos peligrosos ocurren en las *orillas* cuando la barca ya se ha ido.",
        },
        {
          type: "p",
          text: "Los dibujos de abajo usan el mismo acertijo en su versión más amable, la que juegas en [Cruzar el río](/es/juegos/cruzar-el-rio/): **las gallinas son los misioneros y los zorros son los caníbales**. Los zorros nunca pueden ser más que las gallinas en una orilla donde haya gallinas.",
        },
      ],
    },
    {
      heading: "La solución, travesía a travesía",
      blocks: [
        {
          type: "p",
          text: "Cada fila muestra quién está en cada orilla mientras la barca navega, quién va en la barca y hacia dónde va. Son 11 travesías. Estas son las seis primeras:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Orilla de salida",
            safe: "Orilla lejana",
            rows: [
              { l: [3, 1, 0], r: [0, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 1, 0], r: [0, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [3, 0, 0], r: [0, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [3, 0, 0], r: [0, 2, 0], load: [0, 1, 0], dir: "l" },
              { l: [1, 1, 0], r: [0, 2, 0], load: [2, 0, 0], dir: "r", ring: "lime" },
              { l: [1, 1, 0], r: [1, 1, 0], load: [1, 1, 0], dir: "l", ring: "lime" },
            ],
          },
          alt: "Seis filas, una por travesía. Fila 1: tres gallinas y un zorro en la orilla de salida, y dos zorros en la barca navegando hacia la derecha. Fila 2: un zorro en la orilla lejana vuelve solo, un zorro en la barca navegando hacia la izquierda. Fila 3: dos zorros navegan otra vez hacia la derecha. Fila 4: un zorro vuelve hacia la izquierda. Fila 5: dos gallinas navegan hacia la derecha, marcadas en verde lima. Fila 6: una gallina y un zorro vuelven juntos hacia la izquierda, marcados en verde lima.",
          caption: "Travesías 1 a 6: primero van los zorros, después las gallinas, y luego vuelven juntos una gallina y un zorro.",
        },
        {
          type: "p",
          text: "Y las cinco últimas. Tras la travesía 11, todos están en la orilla lejana:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Orilla de salida",
            safe: "Orilla lejana",
            rows: [
              { l: [0, 2, 0], r: [1, 1, 0], load: [2, 0, 0], dir: "r" },
              { l: [0, 2, 0], r: [3, 0, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 1, 0], r: [3, 0, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 1, 0], r: [3, 1, 0], load: [0, 1, 0], dir: "l" },
              { l: [0, 0, 0], r: [3, 1, 0], load: [0, 2, 0], dir: "r" },
              { l: [0, 0, 0], r: [3, 3, 0], load: [0, 0, 0], ring: "lime" },
            ],
          },
          alt: "Seis filas. Fila 1: dos gallinas navegan hacia la derecha. Fila 2: un zorro vuelve hacia la izquierda. Fila 3: dos zorros navegan hacia la derecha. Fila 4: un zorro vuelve hacia la izquierda. Fila 5: los dos últimos zorros navegan hacia la derecha. Fila 6: las tres gallinas y los tres zorros están en la orilla lejana, marcados en verde lima.",
          caption: "Travesías 7 a 11, y el acertijo terminado.",
        },
        {
          type: "p",
          text: "La misma solución en forma de lista (M = misionero, C = caníbal):",
        },
        {
          type: "ol",
          items: [
            "Dos **C** cruzan a la orilla lejana.",
            "Un **C** vuelve remando.",
            "Dos **C** cruzan otra vez. Los tres caníbales ya están en la orilla lejana.",
            "Un **C** vuelve remando.",
            "Dos **M** cruzan. La orilla lejana tiene ahora dos misioneros y dos caníbales; la de salida, uno de cada.",
            "Un **M** y un **C** vuelven remando juntos.",
            "Dos **M** cruzan. Los tres misioneros ya están en la orilla lejana, y en la de salida quedan dos caníbales.",
            "Un **C** vuelve remando.",
            "Dos **C** cruzan.",
            "Un **C** vuelve remando.",
            "Los dos últimos **C** cruzan. Todos han pasado.",
          ],
        },
        {
          type: "tip",
          text: "11 es el **mínimo posible** de travesías. Hay cuatro soluciones distintas de 11 travesías (dos de ellas empiezan pasando juntos a un misionero y un caníbal), pero ninguna es más corta, y las estrellas de Cruzar el río comparan tus travesías con este par.",
        },
      ],
    },
    {
      heading: "Cómo pensarlo",
      blocks: [
        {
          type: "p",
          text: "Casi todos los errores de este acertijo vienen de fijarse solo en la barca. Revisa **las dos orillas después de cada travesía**, la que la barca acaba de dejar y la que acaba de alcanzar.",
        },
        {
          type: "ul",
          items: [
            "**Mover primero a los caníbales es seguro**, porque una orilla sin misioneros admite cualquier número de caníbales. Por eso la solución empieza con tres travesías de caníbales.",
            "**El intercambio del medio es el corazón del acertijo.** La travesía 6 devuelve juntos a un misionero y un caníbal, para que ninguna orilla tenga nunca a los caníbales por delante.",
            "**Devolver a alguien remando no es un error.** Todas las soluciones tienen travesías de vuelta. Una travesía de vuelta sirve para mantener a salvo las dos orillas, no para avanzar.",
            "**Si te atascas, deshaz.** Cuenta los animales de cada orilla. Si hay más zorros que gallinas en una orilla con gallinas, retrocede una travesía y prueba con la otra pareja.",
          ],
        },
      ],
    },
    {
      heading: "Otras versiones del acertijo",
      blocks: [
        {
          type: "h3",
          text: "El zorro, la gallina y el maíz",
        },
        {
          type: "p",
          text: "Un acertijo más antiguo con la misma forma: un granjero debe llevar **un zorro, una gallina y un saco de maíz** al otro lado de un río en una barca donde caben el granjero y **un** pasajero. Si se quedan solos, el zorro se come a la gallina y la gallina se come el maíz. Son **7 travesías**: pasa la gallina, vuelve solo, pasa el maíz, **devuelve la gallina**, pasa el zorro, vuelve solo, pasa la gallina.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "crossing",
            start: "Orilla de salida",
            safe: "Orilla lejana",
            rows: [
              { l: [0, 1, 1], r: [0, 0, 0], load: [1, 0, 0], dir: "r" },
              { l: [0, 1, 1], r: [1, 0, 0], load: [0, 0, 0], dir: "l" },
              { l: [0, 1, 0], r: [1, 0, 0], load: [0, 0, 1], dir: "r" },
              { l: [0, 1, 0], r: [0, 0, 1], load: [1, 0, 0], dir: "l", ring: "lime" },
              { l: [1, 0, 0], r: [0, 0, 1], load: [0, 1, 0], dir: "r" },
              { l: [1, 0, 0], r: [0, 1, 1], load: [0, 0, 0], dir: "l" },
              { l: [0, 0, 0], r: [0, 1, 1], load: [1, 0, 0], dir: "r" },
              { l: [0, 0, 0], r: [1, 1, 1], load: [0, 0, 0] },
            ],
          },
          alt: "Ocho filas. Primero cruza la gallina, el granjero vuelve solo, cruza el maíz, se devuelve la gallina (marcada en verde lima), cruza el zorro, el granjero vuelve solo y cruza la gallina por última vez. En la última fila el zorro, la gallina y el maíz están en la orilla lejana.",
          caption: "Zorro, gallina y maíz: devolver la gallina en la travesía 4 es el truco.",
        },
        {
          type: "h3",
          text: "Grupos mayores necesitan barcas mayores",
        },
        {
          type: "p",
          text: "Con **dos parejas** y una barca de dos plazas, el acertijo se resuelve en solo 5 travesías. Con **tres parejas**, en 11. Con **cuatro o más parejas** y una barca de dos plazas **no hay solución**: por eso los niveles más difíciles te dan una barca mayor. Cuatro parejas necesitan una barca para tres (9 travesías), cinco parejas una barca para tres (11) y seis parejas una barca para cuatro (9).",
        },
        {
          type: "table",
          head: ["Parejas", "Capacidad de la barca", "Mínimo de travesías"],
          rows: [
            ["2", "2", "5"],
            ["3", "2", "11"],
            ["4", "2", "Sin solución"],
            ["4", "3", "9"],
            ["5", "3", "11"],
            ["6", "4", "9"],
          ],
          caption: "Mínimo de travesías con la regla clásica (los caníbales no pueden ser más que los misioneros en una orilla donde hay misioneros).",
        },
      ],
    },
    {
      heading: "Pruébalo tú mismo",
      blocks: [
        {
          type: "p",
          text: "[Cruzar el río](/es/juegos/cruzar-el-rio/) tiene siete niveles, desde el granjero y el zorro hasta seis parejas, un río Diario igual para todos y un botón **Enséñame** que te dice la siguiente travesía cuando te atascas. Tres estrellas significa igualar el mínimo de travesías de arriba.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la solución del acertijo de los misioneros y caníbales?",
      "Once travesías: dos caníbales pasan, uno vuelve, dos caníbales pasan, uno vuelve, dos misioneros pasan, vuelven un misionero y un caníbal, dos misioneros pasan, un caníbal vuelve, dos caníbales pasan, uno vuelve y otros dos caníbales pasan. Arriba tienes cada travesía con su dibujo.",
    ],
    [
      "¿Cuál es el número mínimo de travesías?",
      "Once, con tres misioneros, tres caníbales y una barca para dos. Ninguna solución es más corta.",
    ],
    [
      "¿Por qué los caníbales no pueden ser más que los misioneros?",
      "Es la regla del acertijo: en cualquier orilla con al menos un misionero, los caníbales no pueden ser más que los misioneros, o se los comen. Una orilla sin misioneros es siempre segura.",
    ],
    [
      "¿Puede cruzar la barca sin nadie dentro?",
      "No en el acertijo clásico. Alguien tiene que remar, así que cada travesía lleva a una o dos personas. En la versión del granjero rema el granjero y puede cruzar solo.",
    ],
    [
      "¿Hay solución con cuatro misioneros y cuatro caníbales?",
      "No con una barca de dos plazas. Con cuatro parejas la barca tiene que llevar a tres, y entonces la solución más corta es de 9 travesías.",
    ],
    [
      "¿Cuántas travesías tiene el acertijo del zorro, la gallina y el maíz?",
      "Siete: pasa la gallina, vuelve solo, pasa el maíz, devuelve la gallina, pasa el zorro, vuelve solo y pasa otra vez la gallina.",
    ],
    [
      "¿Puedo jugarlo gratis en línea?",
      "Sí. Cruzar el río en GameLake es gratis en el navegador, con siete niveles, un río Diario y un botón Enséñame. Sin descargas y sin cuenta.",
    ],
  ],
  related: ["how-to-play-water-sort-puzzle", "how-to-solve-nonograms", "how-to-win-minesweeper"],
};

export default article;
