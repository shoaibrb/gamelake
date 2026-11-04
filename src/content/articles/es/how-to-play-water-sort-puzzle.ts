import type { TranslatedArticle, WaterSortDiagram } from "../types";

/*
 * The walkthrough level was checked with the game engine (src/games/watersort/engine.ts):
 * every pour is legal, the board ends sorted, and solveBest finds no line shorter than 7 pours.
 * Colours: 0 red heart, 1 yellow star, 2 blue drop.
 */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number): WaterSortDiagram => ({
  kind: "watersort",
  ...steps[i],
});

const article: TranslatedArticle = {
  source: "how-to-play-water-sort-puzzle",
  slug: "como-jugar-ordenar-colores",
  game: "watersort",
  title: "Cómo jugar a ordenar colores (Water Sort): reglas y primeros niveles",
  seoTitle: "Cómo jugar a ordenar colores (Water Sort) | GameLake",
  description:
    "Aprende a ordenar colores en cinco minutos: las reglas para verter, cuánta agua se mueve y un nivel pequeño resuelto vertido a vertido.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "En ordenar colores (water sort) viertes agua de colores entre frascos hasta que **cada frasco tenga un solo color**. Toca un frasco y luego otro para verter: el agua solo puede caer **sobre el mismo color o en un frasco vacío**, y cada frasco tiene 4 capas. Todas las capas iguales de arriba se vierten juntas, tantas como quepan.",
  sections: [
    {
      heading: "Las reglas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Objetivo:** ordena el agua para que cada frasco esté lleno de un solo color (o vacío). Un frasco terminado recibe un tapón de nenúfar.",
            "**Verter:** toca el frasco del que quieres verter y luego el frasco en el que quieres verter.",
            "**Colores iguales:** el agua solo cae sobre el **mismo color** o en un **frasco vacío**. En un frasco lleno no cabe nada.",
            "**Capacidad:** cada frasco tiene **4 capas**.",
            "**Orden:** solo se puede mover el color de arriba. Las capas de debajo esperan hasta que se ha ido todo lo de encima.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Cuatro frascos. El primero tiene verde con amarillo encima. El segundo tiene azul, verde y rojo encima. El tercero está lleno de rojo. El cuarto está vacío y rodeado en verde; el segundo y el tercero están rodeados en naranja.",
          caption:
            "¿Adónde puede ir el amarillo? Al frasco vacío (verde). No sobre el rojo, ni al frasco lleno (naranja).",
        },
        {
          type: "p",
          text: "Cada color lleva su propio símbolo en cada capa (un corazón para el rojo, una estrella para el amarillo, una gota para el azul, etc.), así que puedes jugar por formas si te cuesta distinguir los colores.",
        },
      ],
    },
    {
      heading: "Cuánta agua se mueve",
      blocks: [
        {
          type: "p",
          text: "Un vertido mueve **todas las capas del color de arriba que están juntas**, siempre que haya sitio. Si en el frasco de destino cabe menos, solo pasa lo que cabe y el resto se queda.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "El primer frasco tiene azul con tres capas amarillas encima. El segundo tiene dos rojos y un amarillo, con un hueco libre. Una flecha muestra un vertido del primer frasco al segundo.",
          caption:
            "Tres amarillos arriba, pero solo un hueco: se vierte un amarillo y se quedan dos.",
        },
        {
          type: "p",
          text: "Un vertido parcial así es legal, pero reparte el amarillo entre dos frascos, lo que normalmente te cuesta vertidos más adelante. Vale la pena contar el espacio libre antes de tocar.",
        },
      ],
    },
    {
      heading: "Paso a paso: un calentamiento con tres colores",
      blocks: [
        {
          type: "p",
          text: "Aquí tienes un nivel pequeño resuelto vertido a vertido, con rojo, amarillo y azul y dos frascos vacíos. Numera los frascos del 1 al 5 desde la izquierda. Es más pequeño que cualquier nivel real de GameLake, pero todas sus ideas sirven igual. Lo comprobamos con el solucionador del juego: no hay forma de ordenarlo con menos de 7 vertidos.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Inicio. Frasco 1: rojo, azul, azul y amarillo arriba. Frasco 2: rojo, amarillo, rojo, rojo. Frasco 3: azul, amarillo, amarillo, azul. Los frascos 4 y 5 están vacíos. Flecha del frasco 1 al frasco 4.",
              caption:
                "1. Todavía no hay nada que coincida, así que deja el amarillo del frasco 1 en un frasco vacío. Así quedan a la vista dos azules.",
            },
            {
              diagram: step(1),
              alt: "Ahora el frasco 1 tiene azul arriba y el frasco 4 tiene un amarillo. Flecha del frasco 3 al frasco 1.",
              caption:
                "2. Vierte el azul de arriba del frasco 3 sobre los azules del frasco 1. Así quedan a la vista los amarillos del frasco 3.",
            },
            {
              diagram: step(2),
              alt: "Ahora el frasco 3 tiene dos amarillos arriba. Flecha del frasco 3 al frasco 4.",
              caption:
                "3. Los dos amarillos se vierten juntos sobre el amarillo del frasco 4.",
            },
            {
              diagram: step(3),
              alt: "El frasco 3 tiene un solo azul y el frasco 1 tiene tres azules sobre un rojo. Flecha del frasco 1 al frasco 3.",
              caption:
                "4. Los tres azules se vierten sobre el azul del frasco 3. El frasco azul está terminado.",
            },
            {
              diagram: step(4),
              alt: "El frasco 1 tiene un rojo y el frasco 3 está lleno de azul con un tapón. Flecha del frasco 2 al frasco 1.",
              caption: "5. Los dos rojos de arriba del frasco 2 se unen al rojo que quedaba en el frasco 1.",
            },
            {
              diagram: step(5),
              alt: "Ahora el frasco 2 tiene amarillo arriba. Flecha del frasco 2 al frasco 4.",
              caption: "6. El amarillo completa el frasco 4.",
            },
            {
              diagram: step(6),
              alt: "El frasco 2 tiene un rojo. Flecha del frasco 2 al frasco 1.",
              caption: "7. El último rojo completa el frasco 1.",
            },
            {
              diagram: step(7),
              alt: "Ordenado: el frasco 1 lleno de rojo, el frasco 3 lleno de azul y el frasco 4 lleno de amarillo, cada uno con un tapón, y los frascos 2 y 5 vacíos.",
              caption:
                "Ordenado en 7 vertidos, y el segundo frasco vacío no hizo falta en ningún momento.",
            },
          ],
        },
        {
          type: "p",
          text: "Tres hábitos hicieron el trabajo: el único vertido en un frasco vacío fue el que **dejó a la vista algo útil** (los azules), todos los demás vertidos fueron **sobre un color igual** y cada frasco **se terminó en cuanto se pudo**. Mantener vacío el frasco 5 todo el rato significó que siempre había una salida.",
        },
      ],
    },
    {
      heading: "Cuatro errores de principiante",
      blocks: [
        {
          type: "ol",
          items: [
            "**Llenar pronto los dos frascos vacíos.** Sin ningún frasco vacío, un color enterrado solo puede moverse sobre un color igual de arriba, y a menudo no hay ninguno. Intenta mantener un frasco vacío todo el tiempo que puedas.",
            "**Verter sin mirar debajo.** Antes de cada vertido, mira qué deja a la vista. Si ese color no tiene adónde ir, puede que el vertido solo cambie el problema de frasco.",
            "**Repartir un color.** Los vertidos parciales y verter el mismo color en dos frascos distintos lo dispersan. Volver a juntarlo después cuesta vertidos, y los vertidos cuestan estrellas.",
            "**Explorar con Deshacer.** Los deshacer son limitados, así que piensa uno o dos vertidos por delante en lugar de ir probando. Si un nivel se ha torcido, **Reiniciar** lo devuelve al principio y te devuelve tus deshacer.",
          ],
        },
      ],
    },
    {
      heading: "Tus primeros niveles en GameLake",
      blocks: [
        {
          type: "p",
          text: "Cada nivel se reparte al azar y luego lo comprueba un programa, así que siempre hay una forma de ordenarlo. Todos empiezan con **dos frascos vacíos**, y el número de colores crece a medida que avanzas:",
        },
        {
          type: "table",
          head: ["Modo", "Colores", "Deshacer por nivel", "+ Frasco"],
          rows: [
            ["Fácil", "4 (niveles 1–3), luego 5", "5", "Una vez por nivel"],
            ["Medio", "7 (niveles 1–5), luego 8", "3", "Una vez por nivel"],
            ["Difícil", "10, subiendo hasta 12", "1", "No"],
            ["Diario", "9", "2", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "El **par** es el número de vertidos de la mejor jugada de Hops. Iguálalo para conseguir tres estrellas; con unos pocos vertidos más todavía consigues dos.",
            "**Deshacer** anula un vertido, **+ Frasco** añade un frasco vacío extra y **Reiniciar** te devuelve el nivel y tus deshacer.",
            "**Enséñame** calcula una jugada ganadora desde donde estás y te explica el siguiente vertido, por ejemplo: \"Usa el frasco vacío para liberar el azul de debajo: vierte ahí el amarillo.\" Si ya no queda ninguna jugada ganadora, te lo dice.",
            "El **Diario** es el mismo rompecabezas para todos los jugadores, así que puedes comparar vertidos con tus amigos.",
          ],
        },
        {
          type: "p",
          text: "¿Quieres más? Los [trucos para ordenar colores](/es/guias/trucos-ordenar-colores-water-sort/) explican cómo cuidar tus frascos vacíos, planear unos vertidos por delante y salir de un aprieto.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se juega a ordenar colores (Water Sort)?",
      "Toca un frasco y luego otro para verter. El agua solo cae sobre el mismo color o en un frasco vacío, y cada frasco tiene 4 capas. Pon cada color en su propio frasco para ganar.",
    ],
    [
      "¿Se puede verter agua sobre un color distinto?",
      "No. Solo se puede verter sobre el mismo color de arriba, o en un frasco vacío.",
    ],
    [
      "¿Qué pasa si en el frasco no hay sitio suficiente?",
      "Solo se vierten las capas que caben; el resto se queda en el primer frasco.",
    ],
    [
      "¿Cuántos frascos vacíos te dan?",
      "Todos los niveles de GameLake empiezan con dos. En Fácil y Medio puedes añadir uno más por nivel con + Frasco.",
    ],
    [
      "¿Todos los niveles tienen solución?",
      "Sí. Un programa comprueba cada nivel antes de que lo juegues, y el par sale de su mejor solución.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
