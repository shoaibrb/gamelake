import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "como-jugar-damas-chinas",
  game: "chinesecheckers",
  title: "Cómo jugar a las damas chinas: reglas y preparación",
  seoTitle: "Cómo jugar a las damas chinas: reglas | GameLake",
  description:
    "Reglas de las damas chinas para 2 a 6 jugadores: la estrella, pasos y saltos, cadenas de saltos, el triángulo de meta, los bloqueos y cómo se gana.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Las damas chinas se juegan en una **estrella de seis puntas** entre **2, 3, 4 o 6 jugadores**, cada uno con **10 canicas** en una punta de la estrella. En tu turno mueves una canica: o **un paso** a un hueco vecino vacío, o un **salto** sobre una sola canica (de cualquier color) hasta el hueco vacío que hay justo detrás, y puedes **encadenar saltos** mientras puedas. No se come nada. Gana el primero que **llena el triángulo opuesto a su salida**.",
  sections: [
    {
      heading: "El tablero y la preparación",
      blocks: [
        {
          type: "p",
          text: "El tablero es una estrella de **121 huecos**: un hexágono en el centro con un triángulo de 10 huecos en cada uno de sus seis lados. Cada jugador elige un color y llena un triángulo con sus **10 canicas**. Tu meta es el triángulo **justo enfrente**.",
        },
        {
          type: "table",
          head: ["Jugadores", "Triángulos de salida"],
          rows: [
            ["2", "Dos puntas opuestas"],
            ["3", "Una punta sí y otra no, así nadie empieza frente a otro"],
            ["4", "Dos parejas de puntas opuestas"],
            ["6", "Las seis puntas"],
          ],
          caption: "Con cinco no se puede jugar de forma justa: uno no tendría a nadie enfrente.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Un tablero de estrella de seis puntas con diez canicas rosas en la punta de abajo y diez verde lima en la de arriba. La punta de meta de cada jugador está teñida de su color: rosa arriba, lima abajo.",
          caption: "Una partida a dos: rosa sale de abajo y corre hacia arriba; lima, al revés.",
        },
      ],
    },
    {
      heading: "Cómo se mueve: pasos y saltos",
      blocks: [
        {
          type: "p",
          text: "Se juega por turnos, moviendo **una canica** por turno. Un movimiento es:",
        },
        {
          type: "ul",
          items: [
            "**Un paso:** a cualquiera de los seis huecos de al lado, si está vacío.",
            "**Un salto:** por encima de **una** canica vecina, tuya o de otro, hasta el hueco vacío que hay justo detrás.",
          ],
        },
        {
          type: "p",
          text: "Después de un salto puedes **volver a saltar** desde donde caes, en cualquier dirección y tantas veces como puedas. Estas cadenas son el corazón del juego: una buena cadena cruza medio tablero en un solo turno. No se pueden mezclar pasos y saltos: un paso termina tu turno.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "El tablero de estrella. Una canica rosa de la primera fila de la punta de abajo salta sobre una canica rosa que tiene delante y después sobre una lima; una línea discontinua termina en un anillo lima.",
          caption: "Dos saltos en un turno: sobre tu propia canica y luego sobre la de un rival. No se come nada: las dos se quedan donde están.",
        },
      ],
    },
    {
      heading: "No se come nada",
      blocks: [
        {
          type: "p",
          text: "A diferencia de las damas, las canicas saltadas **se quedan en el tablero**. Las canicas de los demás son simples trampolines, y las tuyas también. Por eso el centro del tablero se llena y se anima en las partidas con más jugadores.",
        },
      ],
    },
    {
      heading: "Llegar al triángulo de meta",
      blocks: [
        {
          type: "p",
          text: "Cuando una canica llega a tu triángulo de meta, puede moverse dentro de él pero ya no puede salir. Gana el primero que llena **los 10 huecos** de su meta.",
        },
        {
          type: "p",
          text: "**Regla contra el bloqueo:** un rival podría dejar una canica en tu meta para frenarte. Con la regla moderna más habitual, la que usa GameLake, ganas en cuanto **todos los huecos de tu meta están ocupados** y **al menos una** de esas canicas es tuya. Así que nunca compensa quedarse en el triángulo de otro.",
        },
      ],
    },
    {
      heading: "Jugar en GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Juega a las [damas chinas](/es/juegos/damas-chinas/) contra Hops la tortuga en **Fácil, Medio o Difícil**, con sus amigos de la charca en mesas más grandes.",
            "Elige **Amigos** para pasarse un solo dispositivo, o **En línea** y envía un enlace: 2, 3, 4 o 6 jugadores.",
            "Toca una canica (o arrástrala) y luego un hueco que brille: un punto pequeño es un paso, un anillo es un salto.",
            "¿Atascado? **Enséñame** te muestra una buena jugada y te dice por qué.",
          ],
        },
        {
          type: "p",
          text: "Para tácticas como las escaleras y no dejar canicas rezagadas, lee nuestra [guía de estrategia de las damas chinas](/es/guias/estrategia-damas-chinas/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas canicas tiene cada jugador en las damas chinas?",
      "Diez, que llenan una punta de la estrella.",
    ],
    [
      "¿Se puede saltar sobre las propias canicas?",
      "Sí. Puedes saltar sobre cualquier canica suelta, tuya o de un rival, siempre que el hueco justo detrás esté vacío.",
    ],
    [
      "¿Se puede saltar más de una vez?",
      "Sí. Después de un salto puedes seguir saltando desde donde caes, en cualquier dirección, mientras cada salto sea válido.",
    ],
    [
      "¿Pueden jugar 5 personas a las damas chinas?",
      "No de forma justa: uno no tendría a nadie enfrente. Se juega a 2, 3, 4 o 6.",
    ],
    [
      "¿Y si alguien deja canicas en mi triángulo?",
      "Con la regla moderna ganas en cuanto todos los huecos de tu meta están ocupados y al menos una canica de ahí es tuya.",
    ],
    [
      "¿Las damas chinas son de China?",
      "No. Se inventaron en Alemania en 1892 con el nombre de Stern-Halma. El nombre de damas chinas viene de vendedores estadounidenses de finales de los años veinte.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
