import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide, where each one was checked by brute force.
 */

const article: TranslatedArticle = {
  source: "minesweeper-patterns",
  slug: "patrones-buscaminas",
  game: "minesweeper",
  title: "Patrones del Buscaminas: 1-2-1, 1-2-2-1 y más",
  seoTitle: "Patrones del Buscaminas: 1-2-1, 1-2-2-1 y más | GameLake",
  description:
    "Chuleta de patrones del Buscaminas con diagramas: 1-2, 1-2-1, 1-2-2-1, 1-1 desde la pared, restar banderas y la trampa del 1-2-2-2-1.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Los patrones del Buscaminas son atajos para leer números vecinos a lo largo de una línea recta de casillas cerradas. **1-2-1** significa minas junto a los dos 1 y una casilla segura junto al 2; **1-2-2-1** significa minas junto a los dos 2 y casillas seguras junto a los 1. Resta primero a cada número las minas que ya tienen bandera, y muchos bordes complicados se convierten en uno de estos.",
  sections: [
    {
      heading: "Cómo usar esta chuleta de patrones",
      blocks: [
        {
          type: "p",
          text: "Los patrones se leen a lo largo de un **borde**: una fila recta de números con una línea recta de casillas cerradas al lado. En todos los diagramas de abajo, los números rodeados son los que demuestran el resultado, un marcador naranja con pinchos es una casilla que **tiene que** ser una mina y una marca verde es una casilla que **tiene que** ser segura. Salvo que el pie diga otra cosa, el dibujo es un trozo corto de un borde más largo, así que el tablero continúa por los dos extremos.",
        },
        {
          type: "p",
          text: "Si todavía estás aprendiendo a leer los números, a poner banderas y a usar la apertura rápida, empieza por [cómo ganar al Buscaminas](/es/guias/como-ganar-buscaminas/). Esta página es la chuleta para tener abierta al lado del tablero.",
        },
        {
          type: "table",
          head: ["Patrón", "Qué te dice"],
          rows: [
            [
              "1-2",
              "La casilla que solo toca el 2 es una mina; la casilla que solo toca el 1 es segura.",
            ],
            [
              "1-2-1",
              "Minas junto a los dos 1; la casilla junto al 2 es segura.",
            ],
            [
              "1-2-2-1",
              "Minas junto a los dos 2; las casillas junto a los 1 son seguras.",
            ],
            [
              "1-1 desde la pared",
              "Empezando en el borde del tablero, la tercera casilla es segura.",
            ],
            [
              "Primero las banderas",
              "Resta las minas con bandera: un 2-3-2 junto a una bandera puede ser un 1-2-1 disfrazado.",
            ],
            [
              "1-2-2-2-1",
              "Solo la casilla del centro es segura de saber (una mina); el resto necesita otros números.",
            ],
          ],
          caption:
            "Todos los patrones funcionan también girados o del revés, siempre que el borde sea recto.",
        },
      ],
    },
    {
      heading: "1-2: la regla detrás de todos los patrones",
      blocks: [
        {
          type: "p",
          text: "Toma un 1 y un 2 juntos a lo largo del borde. Cada uno toca tres casillas cerradas, y **comparten dos**. El 1 permite como mucho una mina en esas casillas compartidas, así que el 2 tiene que encontrar su segunda mina en la casilla que solo toca él. Ese mismo 1 tiene su única mina en algún sitio de la pareja compartida, así que la casilla que solo toca el 1 es segura.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "Un borde de casillas cerradas encima de los números 1, 1, 1, 1, 2, 1, 1. El 1 y el 2 rodeados comparten dos casillas cerradas. La casilla de arriba a la derecha del 2 está marcada como mina y la de arriba a la izquierda del 1, como segura.",
          caption:
            "Lee el 1-2 rodeado: la casilla del otro lado del 2 es una mina, y la del otro lado del 1 es segura.",
        },
        {
          type: "p",
          text: "Todos los demás patrones de esta página son esta misma comparación hecha dos veces, una desde cada extremo. Cuando te encuentres una forma que no está en ninguna lista, haz lo mismo: elige dos números vecinos, busca las casillas que solo toca uno de ellos y pregúntate cuántas minas tiene que tener cada uno.",
        },
      ],
    },
    {
      heading: "1-2-1: minas junto a los 1",
      blocks: [
        {
          type: "p",
          text: "Lee la regla del 1-2 desde la izquierda y luego desde la derecha. Cada pareja 1-2 pone una mina al otro lado del 2, así que las minas caen junto a los dos 1. El 2 ya tiene sus dos minas, lo que hace segura la casilla que tiene justo al lado, y cada 1 está completo, así que las casillas de los extremos también son seguras.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "Un borde de casillas cerradas encima de los números 1, 1, 1, 2, 1, 1, 1. Alrededor del 1-2-1 rodeado, las casillas junto a cada 1 son minas y las casillas junto al 2 y justo fuera del patrón son seguras.",
          caption:
            "1-2-1 resuelto: dos minas y tres casillas seguras a partir de tres números.",
        },
      ],
    },
    {
      heading: "1-2-2-1: minas junto a los 2",
      blocks: [
        {
          type: "p",
          text: "Añade otro 2 y la respuesta se invierte. La pareja 1-2 de la izquierda pone una mina junto al segundo 2; la de la derecha pone una junto al primer 2. Así que **las dos minas están junto a los 2**, y los 1, ya completos, hacen seguras las casillas de su lado.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Un borde de casillas cerradas encima de los números 1, 1, 1, 2, 2, 1, 1, 1. Alrededor del 1-2-2-1 rodeado, las dos casillas junto a los 2 son minas y las dos casillas de cada lado son seguras.",
          caption:
            "1-2-2-1 resuelto: minas junto a los 2 y cuatro casillas seguras a su alrededor.",
        },
        {
          type: "tip",
          text: "Una forma fácil de recordar los dos: en el 1-2-1 las minas están bajo los **1**, en el 1-2-2-1 están bajo los **2**.",
        },
      ],
    },
    {
      heading: "1-1 desde la pared",
      blocks: [
        {
          type: "p",
          text: "Un número pegado al borde del tablero toca menos casillas, y eso lo hace muy útil. Un 1 en el extremo toca solo dos casillas cerradas. El 1 de su lado toca esas mismas dos más una. Su mina ya está entre las dos primeras, así que **la tercera casilla es segura**. Ábrela, y el número nuevo suele resolver toda la esquina.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "El borde izquierdo del tablero. Hay casillas cerradas a lo largo de la parte de arriba, encima de una fila de 1. Los dos primeros 1 están rodeados, y la tercera casilla cerrada desde el borde está marcada como segura.",
          caption:
            "El lado izquierdo de este dibujo es el borde del tablero: el 1-1 pegado a él hace segura la tercera casilla.",
        },
        {
          type: "p",
          text: "Lo mismo pasa junto a cualquier casilla abierta, no solo en el borde del tablero: lo que importa es que el primer número toque solo dos casillas cerradas.",
        },
      ],
    },
    {
      heading: "Primero las banderas: patrones disfrazados",
      blocks: [
        {
          type: "p",
          text: "Los tableros de verdad son más desordenados que una chuleta de patrones. A menudo los números de un borde también tocan una mina que ya encontraste al otro lado. Antes de buscar un patrón, **resta las banderas**: un 3 que toca una bandera es en realidad un 2 para las casillas que quedan. Esto se suele llamar **reducción**, y destapa patrones ocultos constantemente.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "Un borde de casillas cerradas encima de los números 1, 1, 1, 2, 3, 2, 1, 1, 1, con una mina con bandera justo debajo del 3. El 2-3-2 rodeado toca la bandera; al restarla se lee 1-2-1, así que las casillas encima de los 2 son minas y las casillas encima del 3 y a los dos lados son seguras.",
          caption:
            "El 2-3-2 rodeado toca la bandera de abajo. Réstala y se lee 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Un borde encima de los números 1, 1, 2, 3, 3, 1, 1, 1, con una mina con bandera debajo del primer 3. El 2-3-3-1 rodeado: los tres primeros tocan la bandera, así que se leen 1-2-2-1, lo que pone las minas junto a los 3.",
          caption:
            "Aquí la bandera toca el 2 y los dos 3, pero no el último 1: el 2-3-3-1 se convierte en 1-2-2-1.",
        },
        {
          type: "p",
          text: "Comprueba qué números toca de verdad la bandera. En el segundo dibujo el último 1 está demasiado lejos, así que mantiene su valor; solo los tres primeros números bajan uno.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: el patrón que solo se resuelve a medias",
      blocks: [
        {
          type: "p",
          text: "No todas las formas dan una respuesta completa. Un 1-2-2-2-1 a lo largo de un borde recto tiene exactamente dos formas de colocar sus minas, y solo coinciden en tres casillas: la que está junto al **2 del centro siempre es una mina**, y las casillas que hay más allá de cada extremo del patrón siempre son seguras. Las otras cuatro casillas van por parejas: o son minas la segunda y la quinta, o la tercera y la sexta.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Un borde de casillas cerradas encima de los números 1, 1, 2, 2, 2, 1, 1. Alrededor del 1-2-2-2-1 rodeado, la casilla junto al 2 del centro es una mina, las dos casillas justo fuera del patrón son seguras y las cuatro casillas de en medio se quedan cerradas porque todavía no se pueden decidir.",
          caption:
            "Solo son seguras la mina del centro y las dos casillas seguras de fuera. Las cuatro casillas cerradas necesitan ayuda de otro sitio.",
        },
        {
          type: "p",
          text: "Así que quédate con lo que es seguro (pon la bandera en la mina del centro y abre las dos casillas seguras) y deja que los números nuevos decidan el resto. La lección va más allá de esta forma: un patrón solo es un patrón si obliga a una respuesta. Cuando una forma te resulte familiar pero puedas dibujar dos colocaciones de minas distintas que encajan, sigue buscando en otro sitio.",
        },
      ],
    },
    {
      heading: "Practica los patrones",
      blocks: [
        {
          type: "p",
          text: "En GameLake cada tablero se genera para que se pueda resolver con lógica desde el primer toque, así que es un buen sitio para practicar estas formas: cuando te atascas, siempre hay una deducción. Toca **Enséñame** y Hops rodea los números que debes leer y las casillas que deciden, y luego te explica por qué con palabras sencillas, igual que los diagramas de esta página.",
        },
        {
          type: "ol",
          items: [
            "Juega en **Fácil** (9×9, 10 minas) hasta que veas el 1-2-1 y el 1-2-2-1 sin contar.",
            "Pasa a **Medio** (14×10, 21 minas) y acostúmbrate a restar las banderas antes de buscar cualquier patrón.",
            "En **Difícil** (18×12, 36 minas), busca primero las parejas 1-2: son las más comunes y desbloquean el resto.",
          ],
        },
        {
          type: "p",
          text: "Para las reglas completas y de dónde viene el juego, mira [cómo jugar al Buscaminas: reglas e historia](/es/guias/como-jugar-buscaminas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Qué significa 1-2-1 en el Buscaminas?",
      "A lo largo de una línea recta de casillas cerradas, las minas están junto a los dos 1 y la casilla junto al 2 es segura.",
    ],
    [
      "¿Qué significa 1-2-2-1 en el Buscaminas?",
      "A lo largo de una línea recta de casillas cerradas, las dos minas están junto a los 2, y las casillas junto a los 1 son seguras.",
    ],
    [
      "¿Qué es la reducción en el Buscaminas?",
      "Restar a cada número las minas que ya conoces. Un 3 que toca una bandera funciona como un 2 para sus otras casillas, lo que a menudo destapa un patrón conocido.",
    ],
    [
      "¿Los patrones del Buscaminas funcionan en vertical?",
      "Sí. Los patrones funcionan en cualquier dirección a lo largo de un borde recto: filas, columnas y junto al borde del tablero.",
    ],
    [
      "¿Todos los patrones se resuelven por completo?",
      "No. Un 1-2-2-2-1, por ejemplo, solo demuestra la mina del centro y las casillas que hay más allá de sus extremos. Las demás casillas necesitan información de otros números.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
