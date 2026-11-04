import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "castling-en-passant-stalemate",
  slug: "enroque-captura-al-paso-ahogado",
  game: "chess",
  title: "Enroque, captura al paso y rey ahogado, explicados",
  seoTitle: "Enroque, captura al paso y ahogado en ajedrez | GameLake",
  description:
    "Las tres reglas del ajedrez que más discusiones causan: cómo y cuándo se puede enrocar, cómo funciona la captura al paso y por qué el ahogado es tablas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El **enroque** mueve tu rey dos casillas hacia una torre, y la torre salta a la casilla que ha cruzado el rey. La **captura al paso** permite a un peón capturar a un peón rival que acaba de avanzar dos casillas y se ha quedado a su lado, como si solo hubiera avanzado una. El **ahogado** se da cuando el jugador al que le toca mover no está en jaque pero no tiene ningún movimiento legal: la partida es tablas.",
  sections: [
    {
      heading: "¿Qué es el enroque?",
      blocks: [
        {
          type: "p",
          text: "El enroque es el único movimiento del ajedrez en el que mueves dos piezas a la vez: tu rey y una de tus torres. Hace dos trabajos útiles en un solo turno: esconde al rey detrás de sus peones y acerca una torre al centro.",
        },
        {
          type: "h3",
          text: "Cómo se enroca",
        },
        {
          type: "ul",
          items: [
            "**Enroque corto (del lado del rey):** el rey se mueve dos casillas hacia la torre de h (de e1 a g1 con blancas) y la torre salta a la casilla de al lado (de h1 a f1). Se escribe **O-O**.",
            "**Enroque largo (del lado de la dama):** el rey se mueve dos casillas hacia la torre de a (de e1 a c1) y la torre salta a d1. Se escribe **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "Las negras enrocan igual en la octava fila: el rey va a g8 o c8 y la torre a f8 o d8. En los torneos, mueve primero el rey y después la torre, con una sola mano.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "Primera fila de las blancas antes de enrocar: torre en a1, rey en e1 y torre en h1, con las casillas de en medio vacías.",
              caption:
                "Antes: rey en e1, torres en a1 y h1, nada en medio.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "Primera fila de las blancas después del enroque corto: rey en g1, torre en f1 y la otra torre todavía en a1. Están marcadas las casillas de salida del rey y de la torre, e1 y h1.",
              caption:
                "Tras el enroque corto (O-O): rey de e1 a g1, torre de h1 a f1. Casillas de salida marcadas.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "Primera fila de las blancas después del enroque largo: rey en c1, torre en d1 y la otra torre todavía en h1. Están marcadas las casillas de salida a1 y e1.",
              caption:
                "Tras el enroque largo (O-O-O): rey de e1 a c1, torre de a1 a d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "Cuándo no se puede enrocar",
        },
        {
          type: "p",
          text: "Solo puedes enrocar si se cumplen **todas** estas condiciones:",
        },
        {
          type: "ol",
          items: [
            "Tu rey **no se ha movido nunca** en la partida.",
            "La torre con la que enrocas **no se ha movido nunca**.",
            "**No hay piezas entre** el rey y esa torre.",
            "Tu rey **no está en jaque** en ese momento.",
            "El rey **no pasa por** ninguna casilla atacada por una pieza rival.",
            "El rey **no termina en jaque**.",
          ],
        },
        {
          type: "p",
          text: "Algunas cosas que mucha gente cree prohibidas y no lo están: la **torre** puede estar atacada y, en el enroque largo, la torre puede pasar por una casilla atacada (b1 o b8), porque solo importa el camino del rey. También puedes enrocar más tarde aunque antes te hayan dado jaque, siempre que salieras de él sin mover el rey.",
        },
      ],
    },
    {
      heading: "¿Qué es la captura al paso?",
      blocks: [
        {
          type: "p",
          text: "La captura al paso (en francés, \"en passant\") existe por culpa del primer movimiento doble del peón. Sin ella, un peón podría colarse junto a un peón rival que lo habría podido capturar si hubiera avanzado solo una casilla.",
        },
        {
          type: "p",
          text: "La regla es esta. Si un peón rival avanza **dos casillas** desde su casilla inicial y queda **justo al lado** de tu peón, tu peón puede capturarlo **como si solo hubiera avanzado una casilla**: te mueves en diagonal a la casilla que se ha saltado y el peón rival sale del tablero.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "El peón negro acaba de ir de d7 a d5 y ha quedado al lado del peón blanco de e5. Las blancas pueden capturar al paso moviendo el peón de e5 a d6 y retirando el peón negro de d5.",
          caption:
            "Las negras acaban de jugar de d7 a d5. El peón blanco de e5 puede capturarlo al paso yendo a d6 (punto); el peón de d5 (marcado) sale del tablero.",
        },
        {
          type: "ul",
          items: [
            "Solo los **peones** pueden capturar al paso, y solo se pueden capturar así **peones**.",
            "Tu peón tiene que estar en su **quinta fila** (la fila 5 para las blancas, la 4 para las negras) para que sea posible.",
            "Hay que hacerlo **en el acto**, en el movimiento siguiente. Si juegas otra cosa, pierdes la oportunidad.",
            "Es opcional, salvo que sea tu único movimiento legal; en ese caso tienes que jugarlo como cualquier otro movimiento.",
          ],
        },
      ],
    },
    {
      heading: "¿Qué es el rey ahogado?",
      blocks: [
        {
          type: "p",
          text: "El ahogado se produce cuando el jugador al que le toca mover **no tiene ningún movimiento legal** pero su rey **no está en jaque**. La partida termina en el acto en **tablas** (empate). No gana nadie, por mucho material que tenga uno de los dos.",
        },
        {
          type: "p",
          text: "Esto sorprende a muchos principiantes que van ganando con facilidad: capturan todas las piezas rivales y, sin querer, dejan al rey solo sin ninguna casilla adonde ir. Este es el ejemplo clásico:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Rey negro en h8, dama blanca en g6 y rey blanco en f6. Mueven las negras. El rey negro no está en jaque, pero g8, g7 y h7 están atacadas, así que las negras no tienen ningún movimiento legal: ahogado.",
          caption:
            "Mueven las negras: el rey de h8 no está en jaque, pero g8, g7 y h7 están controladas. No hay movimiento legal, así que es ahogado y tablas. Dg7 en lugar de Dg6 habría sido jaque mate.",
        },
        {
          type: "table",
          head: ["", "¿Rey en jaque?", "¿Algún movimiento legal?", "Resultado"],
          rows: [
            ["Jaque", "Sí", "Sí", "La partida sigue; hay que salir del jaque"],
            ["Jaque mate", "Sí", "No", "Gana el bando que ataca"],
            ["Ahogado", "No", "No", "Tablas"],
          ],
        },
        {
          type: "tip",
          text: "Cuando vayas muy por delante, antes de cada movimiento pregúntate: \"Después de esto, ¿mi rival tiene algún movimiento legal?\". Si la respuesta es no y su rey no está en jaque, busca otro movimiento.",
        },
      ],
    },
    {
      heading: "Otras formas de hacer tablas en el ajedrez",
      blocks: [
        {
          type: "p",
          text: "El ahogado es una de varias formas de tablas. Las otras que te encontrarás son:",
        },
        {
          type: "ul",
          items: [
            "**Triple repetición:** la misma posición se repite tres veces con el mismo jugador al turno.",
            "**La regla de los 50 movimientos:** 50 movimientos de cada jugador sin ninguna captura ni movimiento de peón.",
            "**Material insuficiente:** ningún bando puede dar mate de ninguna manera, por ejemplo rey contra rey, o rey y alfil contra rey.",
            "**Acuerdo:** los dos jugadores acuerdan las tablas.",
          ],
        },
        {
          type: "p",
          text: "El ajedrez de GameLake aplica todas estas reglas, incluidos el enroque, la captura al paso y la coronación del peón, así que puedes practicarlas contra Hops o con un amigo. ¿Todavía estás aprendiendo las piezas? Empieza por [cómo se mueven las piezas de ajedrez](/es/guias/movimientos-piezas-ajedrez/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Se puede enrocar estando en jaque?",
      "No. No puedes enrocar mientras tu rey está en jaque, y el rey no puede pasar por una casilla atacada ni terminar en ella. Sí puedes enrocar más tarde si saliste del jaque sin mover el rey.",
    ],
    [
      "¿Se puede enrocar si la torre está atacada?",
      "Sí. Solo tienen que estar a salvo la casilla de salida del rey, la casilla que cruza y la casilla donde termina.",
    ],
    [
      "¿La captura al paso es obligatoria?",
      "No, es opcional, y solo se puede hacer en el movimiento inmediatamente posterior al avance doble del peón rival. Solo pasa a ser obligatoria si da la casualidad de que es tu único movimiento legal.",
    ],
    [
      "¿El ahogado es victoria o tablas?",
      "Tablas. Si el jugador al que le toca mover no tiene movimientos legales y no está en jaque, la partida acaba en tablas, aunque el otro bando tenga muchas más piezas.",
    ],
    [
      "¿Qué diferencia hay entre jaque mate y ahogado?",
      "En el jaque mate, el rey está en jaque y no puede escapar, así que gana el que ataca. En el ahogado, el rey no está en jaque pero el jugador no tiene ningún movimiento legal, así que la partida es tablas.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
