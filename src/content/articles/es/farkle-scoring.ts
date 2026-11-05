import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-scoring",
  slug: "puntuacion-farkle",
  game: "farkle",
  title: "Puntuación del Farkle: cuánto vale cada tirada",
  seoTitle: "Puntuación del Farkle: tabla de cada tirada | GameLake",
  description:
    "Tabla de puntuación del Farkle: 1 y 5, tríos, de cuatro a seis iguales, escalera, tres parejas y dos tríos, con ejemplos resueltos y variantes habituales.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "En el Farkle, **cada 1 vale 100** y **cada 5 vale 50**. Un **trío** vale la cara × 100 (tres 4 = 400), salvo **tres 1, que valen 1.000**. Cuatro, cinco y seis iguales valen **1.000, 2.000 y 3.000**. Una **escalera (1–6)**, **tres parejas** o **cuatro iguales con una pareja** valen **1.500** cada una, y **dos tríos** valen **2.500**. Los 2, 3, 4 y 6 sueltos no puntúan.",
  sections: [
    {
      heading: "La tabla completa de puntuación del Farkle",
      blocks: [
        {
          type: "table",
          head: ["Combinación", "Ejemplo", "Puntos"],
          rows: [
            ["Un 1", "1", "100"],
            ["Un 5", "5", "50"],
            ["Tres 1", "1 1 1", "1.000"],
            ["Tres 2", "2 2 2", "200"],
            ["Tres 3", "3 3 3", "300"],
            ["Tres 4", "4 4 4", "400"],
            ["Tres 5", "5 5 5", "500"],
            ["Tres 6", "6 6 6", "600"],
            ["Cuatro iguales", "4 4 4 4", "1.000"],
            ["Cinco iguales", "6 6 6 6 6", "2.000"],
            ["Seis iguales", "2 2 2 2 2 2", "3.000"],
            ["Escalera", "1 2 3 4 5 6", "1.500"],
            ["Tres parejas", "2 2 4 4 6 6", "1.500"],
            ["Cuatro iguales + pareja", "3 3 3 3 5 5", "1.500"],
            ["Dos tríos", "2 2 2 5 5 5", "2.500"],
          ],
          caption: "Puntuación moderna del Farkle, la que usa GameLake. Las combinaciones tienen que salir en una sola tirada.",
        },
      ],
    },
    {
      heading: "Dados sueltos: los 1 y los 5",
      blocks: [
        {
          type: "p",
          text: "Los 1 y los 5 son los únicos dados que puntúan solos. Por eso importan tanto: casi todas las tiradas que no son Farkle tienen un 1 o un 5. Una tirada de 1, 5, 5, 3, 4, 6 vale **200** si apartas los tres (100 + 50 + 50), pero no tienes por qué apartarlos todos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Todos", dice: [1, 5, 5, 3, 4, 6], keep: [0, 1, 2], pts: "200" },
              { label: "Solo el 1", dice: [1, 5, 5, 3, 4, 6], keep: [0], pts: "100" },
            ],
          },
          alt: "Dos filas con la misma tirada: 1, 5, 5, 3, 4, 6. En la primera están rodeados el 1 y los dos 5, 200 puntos. En la segunda solo está rodeado el 1, 100 puntos.",
          caption: "Apártalo todo por 200 y tira tres dados, o aparta solo el 1 por 100 y tira cinco.",
        },
      ],
    },
    {
      heading: "Tríos y más",
      blocks: [
        {
          type: "p",
          text: "Un trío vale la cara × 100, así que tres 6 son 600 y tres 2 son 200. Tres 1 rompen la regla y valen **1.000**. Cuatro, cinco y seis iguales valen una cantidad fija de **1.000, 2.000 y 3.000** con las reglas modernas habituales, sea cual sea la cara.",
        },
        {
          type: "p",
          text: "Una combinación y dados sueltos pueden puntuar juntos en la misma tirada: 4, 4, 4, 1, 5, 2 son 400 + 100 + 50 = **550**, y queda un dado (el 2) para tirar.",
        },
      ],
    },
    {
      heading: "Las combinaciones de seis dados",
      blocks: [
        {
          type: "p",
          text: "Cuatro combinaciones necesitan los seis dados en una sola tirada, y valen mucho:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Escalera", dice: [1, 2, 3, 4, 5, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Tres parejas", dice: [2, 2, 4, 4, 6, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "4 + pareja", dice: [3, 3, 3, 3, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Dos tríos", dice: [2, 2, 2, 5, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "2.500" },
            ],
          },
          alt: "Cuatro filas de seis dados, todos rodeados: una escalera del 1 al 6 por 1.500, tres parejas 2-2-4-4-6-6 por 1.500, cuatro 3 y dos 5 por 1.500, y dos tríos 2-2-2-5-5-5 por 2.500.",
          caption: "Combinaciones de seis dados. Como puntúan los seis, cada una te da también dados calientes: tira los seis otra vez.",
        },
      ],
    },
    {
      heading: "Ejemplos resueltos",
      blocks: [
        {
          type: "table",
          head: ["Tirada", "Mejor puntuación", "Cómo"],
          rows: [
            ["1 1 1 5 2 3", "1.050", "Tres 1 (1.000) + un 5 (50)"],
            ["5 5 5 5 2 6", "1.000", "Cuatro iguales"],
            ["2 3 4 6 6 2", "0", "Farkle: no puntúa nada"],
            ["1 1 5 5 3 3", "1.500", "Tres parejas (mejor que 300 por los 1 y los 5)"],
            ["6 6 6 1 1 1", "2.500", "Dos tríos (mejor que 600 + 1.000)"],
            ["2 2 2 2 1", "1.100", "Cuatro iguales (1.000) + un 1 (100)"],
          ],
          caption: "Busca siempre primero la combinación más grande.",
        },
        {
          type: "tip",
          text: "En GameLake, toca un dado de un trío y se elige el trío entero por ti; el ? junto al total del turno abre la lista completa de puntos.",
        },
      ],
    },
    {
      heading: "Reglas de puntuación que se suelen hacer mal",
      blocks: [
        {
          type: "ul",
          items: [
            "**Las combinaciones no se forman entre tiradas.** Dos 4 ahora y un 4 en la siguiente tirada no son un trío.",
            "**Cada dado que apartas tiene que puntuar.** No puedes apartar un 3 para tirar menos dados.",
            "**Un Farkle borra el turno**, no tu total guardado.",
            "**Los dados calientes conservan los puntos.** Cuando han puntuado los seis dados, vuelves a tirar seis además de lo que ya tienes.",
          ],
        },
      ],
    },
    {
      heading: "Variantes de puntuación",
      blocks: [
        {
          type: "p",
          text: "La puntuación del Farkle cambia un poco de una familia a otra. Diferencias habituales: tres parejas a 750, cuatro iguales al doble del trío (cuatro 4 = 800), cinco y seis iguales que vuelven a doblar, y una penalización de 1.000 puntos por tres Farkles seguidos. Sea cual sea la opción, acuérdala con todos antes de la primera tirada.",
        },
        {
          type: "p",
          text: "Ahora que sabes qué puntúa, lee [cuándo tirar y cuándo guardar](/es/guias/estrategia-farkle/), repasa las [reglas del Farkle](/es/guias/reglas-del-farkle/) o [juega al Farkle](/es/juegos/farkle/) con los puntos ya contados.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuánto vale un trío en el Farkle?",
      "La cara × 100: tres 2 valen 200, tres 6 valen 600. Tres 1 son la excepción y valen 1.000.",
    ],
    [
      "¿Cuánto vale una escalera en el Farkle?",
      "1.500 puntos por 1-2-3-4-5-6 en una sola tirada. Una escalera de cinco dados no puntúa con las reglas habituales.",
    ],
    [
      "¿Cuánto valen tres parejas en el Farkle?",
      "1.500 con las reglas modernas habituales, aunque algunas familias las cuentan a 750.",
    ],
    [
      "¿Puntúan los 2, 3, 4 y 6 en el Farkle?",
      "Solos no. Solo puntúan dentro de un trío o una combinación mayor, o en una combinación de seis dados.",
    ],
    [
      "¿Cuál es la puntuación más alta en una tirada de Farkle?",
      "Seis iguales por 3.000, y después dos tríos por 2.500. Con dados calientes puedes seguir tirando y sumar aún más en un mismo turno.",
    ],
  ],
  related: ["farkle-rules", "farkle-strategy", "how-to-keep-score-in-dominoes"],
};

export default article;
