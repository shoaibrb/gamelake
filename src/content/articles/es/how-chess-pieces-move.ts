import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "movimientos-piezas-ajedrez",
  game: "chess",
  title: "Cómo se mueven las piezas de ajedrez: guía para principiantes",
  seoTitle: "Movimientos de las piezas de ajedrez | GameLake",
  description:
    "Cómo se mueven y capturan el rey, la dama, la torre, el alfil, el caballo y el peón, con un diagrama de cada pieza, cuántas hay y cuánto vale cada una.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Cada pieza de ajedrez se mueve a su manera. La **torre** va en línea recta, el **alfil** en diagonal, la **dama** en cualquier línea recta o diagonal y el **rey** una casilla en cualquier dirección. El **caballo** salta en forma de L por encima de otras piezas, y el **peón** avanza una casilla (dos en su primer movimiento), pero captura en diagonal.",
  sections: [
    {
      heading: "Lo básico, que vale para todas las piezas",
      blocks: [
        {
          type: "ul",
          items: [
            "Mueves una pieza por turno. Las blancas mueven primero.",
            "Ninguna pieza, salvo el caballo, puede saltar por encima de otras. Si algo se interpone, la línea se corta ahí.",
            "Para **capturar**, mueves tu pieza a la casilla que ocupa una pieza rival, que sale del tablero. Nunca puedes caer sobre una pieza tuya.",
            "Todas las piezas, menos el peón, capturan igual que se mueven.",
            "Nunca puedes hacer un movimiento que deje a tu propio rey en jaque.",
          ],
        },
        {
          type: "p",
          text: "Cada jugador empieza con **16 piezas** (32 en total): 1 rey, 1 dama, 2 torres, 2 alfiles, 2 caballos y 8 peones. Si todavía no has preparado el tablero, mira [cómo colocar las piezas de ajedrez](/es/guias/como-colocar-piezas-ajedrez/).",
        },
        {
          type: "p",
          text: "En los diagramas, los puntos verdes muestran adónde puede ir la pieza desde su casilla.",
        },
      ],
    },
    {
      heading: "La torre",
      blocks: [
        {
          type: "p",
          text: "La torre se mueve todas las casillas que quiera en línea recta: hacia delante, hacia atrás, a la izquierda o a la derecha. No puede moverse en diagonal. Las torres son más fuertes en columnas abiertas, sin peones que estorben, y dos torres juntas en la misma fila o columna forman un equipo muy poderoso.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Una torre en d4 puede ir a cualquier casilla de la columna d y de la cuarta fila: 14 casillas.",
          caption: "Una torre en d4 llega a 14 casillas por su fila y su columna.",
        },
      ],
    },
    {
      heading: "El alfil",
      blocks: [
        {
          type: "p",
          text: "El alfil se mueve todas las casillas que quiera en diagonal. Como solo va en diagonal, un alfil se queda en el mismo color toda la partida: cada bando tiene un alfil de casillas blancas y otro de casillas negras.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Un alfil en d4 puede moverse por las dos diagonales que pasan por d4, de a1 a h8 y de a7 a g1: 13 casillas.",
          caption:
            "Un alfil en d4 cubre las dos diagonales, 13 casillas, todas oscuras como la suya.",
        },
      ],
    },
    {
      heading: "La dama",
      blocks: [
        {
          type: "p",
          text: "La dama (o reina) combina la torre y el alfil: se mueve todas las casillas que quiera en línea recta o en diagonal. Por eso es la pieza más poderosa del tablero. Los principiantes suelen sacarla muy pronto, pero es fácil perseguirla, así que normalmente conviene desarrollar antes los caballos y los alfiles.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Una dama en d4 puede moverse por la columna d, la cuarta fila y las dos diagonales: 27 casillas.",
          caption: "Una dama en el centro controla 27 casillas.",
        },
      ],
    },
    {
      heading: "El rey",
      blocks: [
        {
          type: "p",
          text: "El rey se mueve una casilla en cualquier dirección. Es la pieza más importante: si tu rey está en jaque y no puede escapar, es **jaque mate** y se acaba la partida. Un rey nunca puede ir a una casilla atacada por una pieza rival, así que los dos reyes nunca pueden estar uno al lado del otro.",
        },
        {
          type: "p",
          text: "Una vez por partida, el rey también puede **enrocar**: se mueve dos casillas hacia una torre y la torre salta por encima de él. Las condiciones están explicadas en [enroque, captura al paso y ahogado](/es/guias/enroque-captura-al-paso-ahogado/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Un rey en e4 puede ir a cualquiera de las ocho casillas que lo rodean: d3, d4, d5, e3, e5, f3, f4 y f5.",
          caption:
            "El rey se mueve una casilla en cualquier dirección: ocho casillas desde el centro del tablero.",
        },
      ],
    },
    {
      heading: "El caballo",
      blocks: [
        {
          type: "p",
          text: "El caballo se mueve en **forma de L**: dos casillas en línea recta y luego una hacia un lado (o una y luego dos). Es la única pieza que puede **saltar por encima** de otras, así que da igual lo que haya en medio; solo importa que en la casilla de llegada no haya una pieza tuya.",
        },
        {
          type: "p",
          text: "Un truco útil: el caballo siempre cae en una casilla del color contrario a la de salida. Los caballos son más fuertes en el centro del tablero, donde llegan a ocho casillas; en una esquina solo llegan a dos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Un caballo en d4, rodeado de peones en c3, d3, e3, c5, d5 y e5, puede saltar igualmente a b3, b5, c2, c6, e2, e6, f3 y f5.",
          caption:
            "Las piezas de alrededor no detienen al caballo: desde d4 salta a cualquiera de ocho casillas.",
        },
      ],
    },
    {
      heading: "El peón",
      blocks: [
        {
          type: "p",
          text: "El peón es la pieza más sencilla, pero la que tiene más reglas especiales:",
        },
        {
          type: "ul",
          items: [
            "Avanza **una casilla en línea recta**, nunca hacia atrás ni hacia los lados.",
            "**Solo en su primer movimiento** puede avanzar dos casillas.",
            "**Captura en diagonal**, una casilla hacia delante a la izquierda o a la derecha. No puede capturar de frente, así que un peón con una pieza justo delante se queda bloqueado.",
            "Cuando un peón llega al otro extremo del tablero, **corona**: lo cambias por una dama, una torre, un alfil o un caballo de tu color (casi siempre una dama). Puedes coronar aunque todavía tengas tu dama original.",
            "Hay una captura especial más, la **captura al paso**, que explicamos en [nuestra guía de enroque, captura al paso y ahogado](/es/guias/enroque-captura-al-paso-ahogado/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "Un peón blanco en e2 puede ir a e3 o e4. Un peón blanco en c4 está bloqueado por un peón negro en c5, pero puede capturar en diagonal el peón negro de d5.",
          caption:
            "El peón de e2 puede avanzar una o dos casillas. El de c4 está bloqueado de frente, pero puede capturar en d5.",
        },
      ],
    },
    {
      heading: "Cuánto vale cada pieza",
      blocks: [
        {
          type: "p",
          text: "Para valorar los cambios, los jugadores usan una escala aproximada de puntos. Es una orientación más que una regla (un caballo bien colocado puede valer más que una torre encerrada), pero evita que regales una torre por un alfil sin darte cuenta.",
        },
        {
          type: "table",
          head: ["Pieza", "Movimiento", "Valor habitual"],
          rows: [
            [
              "Peón",
              "Avanza 1 (2 en su primer movimiento), captura en diagonal",
              "1",
            ],
            ["Caballo", "En forma de L, salta por encima de las piezas", "3"],
            ["Alfil", "Cualquier distancia en diagonal", "3"],
            ["Torre", "Cualquier distancia en línea recta", "5"],
            ["Dama", "Cualquier distancia, en recta o en diagonal", "9"],
            [
              "Rey",
              "Una casilla en cualquier dirección",
              "No se puede cambiar: si lo pierdes, pierdes la partida",
            ],
          ],
        },
      ],
    },
    {
      heading: "Jaque, jaque mate y cómo se gana",
      blocks: [
        {
          type: "p",
          text: "Cuando una pieza ataca al rey rival, el rey está **en jaque**, y ese jugador tiene que salir del jaque en su siguiente movimiento: moviendo el rey, tapando el ataque o capturando la pieza que ataca. Si no hay salida, es **jaque mate** y gana el que ataca. En realidad, los reyes nunca se capturan.",
        },
        {
          type: "p",
          text: "¿Listo para probar? En GameLake tocas una pieza y se iluminan sus movimientos legales, una forma rápida de aprender los movimientos de verdad. Para ver un jaque mate rápido en acción, lee [el mate del pastor: jaque mate en 4 movimientos](/es/guias/mate-del-pastor/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas piezas hay en el ajedrez?",
      "32 en total. Cada jugador tiene 16: 8 peones, 2 torres, 2 caballos, 2 alfiles, 1 dama y 1 rey.",
    ],
    [
      "¿Cuál es la pieza más poderosa del ajedrez?",
      "La dama, porque puede moverse cualquier distancia en línea recta o en diagonal. El rey es la pieza más importante, ya que si lo pierdes pierdes la partida.",
    ],
    [
      "¿El caballo puede saltar por encima de otras piezas?",
      "Sí. El caballo es la única pieza que puede saltar por encima de otras, sean del color que sean.",
    ],
    [
      "¿El peón puede ir hacia atrás?",
      "No. Los peones solo avanzan. Capturan en diagonal hacia delante y, cuando llegan a la última fila, coronan y se convierten en otra pieza.",
    ],
    [
      "¿El rey puede capturar?",
      "Sí. El rey puede capturar una pieza rival en cualquier casilla de al lado, siempre que esa pieza no esté protegida, porque el rey nunca puede ponerse en jaque.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
