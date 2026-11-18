import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mahjong-solitaire-strategy",
  slug: "estrategia-mahjong",
  game: "mahjong",
  title: "Estrategia del Mahjong Solitario: cómo despejar el tablero",
  seoTitle: "Trucos de Mahjong: cómo despejar el tablero | GameLake",
  description:
    "Despeja más tableros de Mahjong: libera primero las pilas altas y las filas largas, elige bien dos de tres, no dejes gemelas atrapadas y guarda la mezcla.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Para despejar un tablero de Mahjong Solitario, elige las parejas por **lo que liberan**, no solo porque combinan. Quita primero las fichas que están **encima de las pilas** y en los **extremos de las filas largas**. Cuando haya tres fichas iguales libres, coge las dos que más liberen, y quita siempre una ficha que esté **encima de su propia gemela**. Lleva la cuenta de lo que ya ha salido y guarda Mezclar para cuando de verdad estés atascado.",
  sections: [
    {
      heading: "Por qué se atascan los tableros",
      blocks: [
        {
          type: "p",
          text: "Emparejar la primera pareja que ves parece productivo, pero así es como acaban sin movimientos la mayoría de tableros. Un tablero se atasca cuando las fichas que necesitas están todas **debajo o al lado** de fichas que no puedes quitar. Cada pareja que quitas abre fichas nuevas o no las abre, y la habilidad del Mahjong Solitario consiste sobre todo en distinguir unas de otras. (¿Eres nuevo en el juego? Empieza por [cómo jugar al Mahjong Solitario](/es/guias/como-jugar-mahjong/).)",
        },
      ],
    },
    {
      heading: "Las estrategias",
      blocks: [
        {
          type: "h3",
          text: "1. Mira todo el tablero antes de cada pareja",
        },
        {
          type: "p",
          text: "Tómate un segundo para encontrar **todas** las parejas libres, no solo la primera. A menudo hay tres o cuatro opciones, y no son igual de buenas. El tiempo que pasas mirando lo recuperas con creces al no atascarte.",
        },
        {
          type: "h3",
          text: "2. Libera primero las pilas altas y las filas largas",
        },
        {
          type: "p",
          text: "Las fichas del centro de una fila larga siguen bloqueadas hasta que la fila se va comiendo desde un extremo, y las fichas del fondo de una pila esperan hasta que se ha ido todo lo de encima. Así que una ficha encima de una pila, o en el extremo de una fila larga, **retiene** más fichas que una en el extremo de una fila corta. Quita esas primero.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "Una fila larga de siete fichas con una flor encima de su primera ficha, una flor en su extremo derecho y una fila corta debajo que empieza con una tercera flor. La flor de encima y la del extremo de la fila larga están rodeadas en verde; la flor de la fila corta, en naranja.",
          caption:
            "Hay tres flores libres. La pareja verde libera dos fichas (el 1 de caracteres bajo la flor de encima y el 5 de bambú del extremo de la fila). La naranja no libera nada, así que guárdala para la cuarta flor.",
        },
        {
          type: "h3",
          text: "3. Con tres libres, elige bien las dos",
        },
        {
          type: "p",
          text: "Cuando hay tres fichas de un tipo libres, la cuarta sigue enterrada en algún sitio. Coge las dos que más liberen al quitarlas y deja la tercera esperando a su última gemela. Cuando las **cuatro** están libres, da igual: quita las dos parejas.",
        },
        {
          type: "h3",
          text: "4. No dejes nunca una ficha atrapada sobre su gemela",
        },
        {
          type: "p",
          text: "Es la trampa clásica. Si una ficha está encima de su propia gemela, la de debajo solo puede quedar libre cuando se haya ido la de arriba. Empareja la de arriba **ahora**, mientras todavía haya otra gemela libre con la que emparejarla. Si emparejas antes las otras dos, las dos últimas nunca podrán encontrarse.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "Seis fichas en dos filas con un 5 de bambú encima de otro 5 de bambú a la derecha de la fila de arriba. Otros dos 5 de bambú libres, en el extremo izquierdo de la fila de arriba y en el extremo derecho de la fila de abajo, están rodeados en naranja.",
              caption:
                "Trampa: si emparejas estas dos, el 5 de bambú de arriba se queda encima de su única gemela.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "Las mismas fichas con el 5 de bambú de encima de la pila y el 5 de bambú del extremo izquierdo de la fila de arriba rodeados en verde.",
              caption:
                "Bien: quita ahora el 5 de bambú de arriba. El de debajo queda libre para la última gemela.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Lleva la cuenta de lo que ya ha salido",
        },
        {
          type: "p",
          text: "En Difícil, cada ficha tiene exactamente cuatro copias. En cuanto hayan salido dos 7 de caracteres, los otros dos son una pareja segura cuando estén libres los dos, y puedes quitarlos en cualquier momento. Lo mismo vale para cualquier tipo en el que todas las fichas que quedan estén libres: emparejarlas nunca puede hacer daño. En Fácil y Medio solo se usa parte del juego, así que un tipo puede tener solo dos fichas.",
        },
        {
          type: "h3",
          text: "6. No te des prisa con las parejas fáciles del borde",
        },
        {
          type: "p",
          text: "Dos fichas libres en los extremos de filas cortas seguirán libres más tarde. Si no abren nada, no corren prisa. Quitarlas pronto incluso puede desperdiciarlas, porque una de ellas podría ser la única compañera de una ficha que estás a punto de desenterrar.",
        },
        {
          type: "h3",
          text: "7. Guarda Mezclar y usa Deshacer",
        },
        {
          type: "p",
          text: "Cuando no queda ninguna pareja libre, Mezclar revuelve las fichas que quedan en un tablero que todavía se puede despejar. En GameLake cuesta 50 puntos y el resultado de tres estrellas, así que antes de mezclar prueba **Deshacer** (hasta 40 parejas atrás, 10 puntos cada una): a menudo una elección distinta unas parejas antes evita el callejón sin salida.",
        },
        {
          type: "h3",
          text: "8. La velocidad, lo último",
        },
        {
          type: "p",
          text: "Las parejas hechas a menos de cuatro segundos unas de otras forman un combo que vale hasta cinco veces más puntos. Pero una pareja rápida y equivocada cuesta más que una lenta y correcta. Planea unas cuantas parejas por adelantado y luego júgalas rápido seguidas.",
        },
      ],
    },
    {
      heading: "Una lista para elegir pareja",
      blocks: [
        {
          type: "ol",
          items: [
            "Si una ficha está sobre su propia gemela, quítala con otra gemela libre.",
            "Si no, quita la pareja que libere más fichas nuevas.",
            "Si ninguna libera una ficha, quita la pareja que más retiene (encima de pilas, extremos de filas largas).",
            "Si hay tres de un tipo libres, guarda la que menos libere.",
            "¿No hay ninguna pareja? Deshaz unos pasos primero; mezcla solo si eso no ayuda.",
          ],
        },
        {
          type: "p",
          text: "Así es también como elige **Enséñame** en GameLake: Hops ilumina la pareja que más fichas libera y te explica por qué, te avisa si hay una gemela atrapada debajo y hace una búsqueda rápida para que su elección nunca deje el tablero atascado. Para más rompecabezas que premian pensar un paso por delante, mira los [trucos para ordenar colores](/es/guias/trucos-ordenar-colores-water-sort/) y [cómo ganar al Buscaminas](/es/guias/como-ganar-buscaminas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia para el Mahjong Solitario?",
      "Elige las parejas por lo que liberan: primero las fichas encima de las pilas y en los extremos de las filas largas. Quita antes que nada una ficha que esté sobre su propia gemela y, con tres fichas libres de un tipo, guarda la que menos libere.",
    ],
    [
      "¿Qué fichas hay que quitar primero en el Mahjong Solitario?",
      "Las fichas de encima de las pilas más altas y de los extremos de las filas más largas, porque son las que más fichas bloquean.",
    ],
    [
      "¿Qué hago cuando hay tres fichas iguales libres?",
      "Quita las dos que más fichas liberan y guarda la tercera para la cuarta ficha. Si una de las tres está encima de la cuarta, tiene que ser una de las dos que quites.",
    ],
    [
      "¿Es malo mezclar en el Mahjong Solitario?",
      "Es el último recurso. Mezclar te deja seguir jugando, pero en GameLake cuesta 50 puntos y el resultado de tres estrellas, así que prueba antes Deshacer.",
    ],
    [
      "¿Se pueden despejar todos los tableros de Mahjong Solitario?",
      "Los tableros al azar a veces no. Todos los tableros de GameLake se crean jugando una partida al revés, así que siempre se pueden despejar, y al mezclar eso se sigue cumpliendo.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
