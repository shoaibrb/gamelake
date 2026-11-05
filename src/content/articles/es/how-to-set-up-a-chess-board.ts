import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

const article: TranslatedArticle = {
  source: "how-to-set-up-a-chess-board",
  slug: "como-colocar-piezas-ajedrez",
  game: "chess",
  title: "Cómo colocar las piezas de ajedrez en el tablero (con diagramas)",
  seoTitle: "Cómo colocar las piezas de ajedrez, paso a paso | GameLake",
  description:
    "Casilla blanca a la derecha, torres en las esquinas y la dama en su color. Además: quién empieza y cuántas casillas tiene el tablero de ajedrez.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Coloca el tablero de modo que cada jugador tenga una **casilla blanca en la esquina inferior derecha**. Llena la segunda fila con los peones. En la primera fila pon las torres en las esquinas, luego los caballos, luego los alfiles y la **dama en la casilla de su color** (dama blanca en casilla blanca, dama negra en casilla negra), con el rey en la casilla que queda. Las blancas siempre mueven primero.",
  sections: [
    {
      heading: "Paso 1: Pon el tablero en la posición correcta",
      blocks: [
        {
          type: "p",
          text: "Un tablero de ajedrez tiene 8 filas y 8 columnas de casillas claras y oscuras que se alternan. Antes de poner ninguna pieza, gíralo para que cada jugador tenga una **casilla blanca en la esquina de su derecha**. La regla para recordarlo es \"blanca a la derecha\".",
        },
        {
          type: "p",
          text: "Es el error de colocación más habitual, y tiene importancia: con el tablero girado, los reyes y las damas acaban en casillas equivocadas y todas las aperturas que aprendas te parecerán raras.",
        },
      ],
    },
    {
      heading: "Paso 2: Coloca los peones",
      blocks: [
        {
          type: "p",
          text: "Cada jugador tiene ocho peones. Ponlos en la penúltima fila de tu lado: la **segunda fila** para las blancas y la séptima para las negras (contando desde el lado de las blancas). Los peones forman una muralla delante de las piezas grandes.",
        },
      ],
    },
    {
      heading: "Paso 3: Coloca la primera fila",
      blocks: [
        {
          type: "p",
          text: "La primera fila es igual para los dos jugadores, empezando desde cada esquina hacia el centro:",
        },
        {
          type: "ol",
          items: [
            "Las **torres** van en las dos esquinas.",
            "Los **caballos** van al lado de las torres.",
            "Los **alfiles** van al lado de los caballos. Tendrás uno en casilla blanca y otro en casilla negra.",
            "La **dama** va en una de las dos casillas centrales: la que coincide con su color. La dama blanca empieza en casilla blanca y la negra en casilla negra. Recuerda: \"la dama en su color\".",
            "El **rey** ocupa la última casilla libre, al lado de la dama.",
          ],
        },
        {
          type: "p",
          text: "Si lo has hecho bien, los dos reyes quedan frente a frente en la misma columna, y las dos damas también.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: START_POSITION },
          alt: "Posición inicial del ajedrez. Las blancas en las filas 1 y 2: torres en a1 y h1, caballos en b1 y g1, alfiles en c1 y f1, dama en d1, rey en e1 y peones en la fila 2. Las negras igual en las filas 8 y 7, con la dama en d8 y el rey en e8.",
          caption:
            "La posición inicial. La dama blanca está en d1 (casilla blanca) y la negra en d8 (casilla negra). Los reyes se miran en la columna e.",
        },
      ],
    },
    {
      heading: "Dónde empieza cada pieza (chuleta)",
      blocks: [
        {
          type: "p",
          text: "Los ajedrecistas nombran las casillas con una letra para la columna (de la a a la h, desde la izquierda de las blancas) y un número para la fila (del 1 al 8, desde el lado de las blancas). Con ese sistema, la colocación es:",
        },
        {
          type: "table",
          head: ["Pieza", "Por bando", "Casilla de las blancas", "Casilla de las negras"],
          rows: [
            ["Rey", "1", "e1", "e8"],
            ["Dama", "1", "d1", "d8"],
            ["Torres", "2", "a1, h1", "a8, h8"],
            ["Alfiles", "2", "c1, f1", "c8, f8"],
            ["Caballos", "2", "b1, g1", "b8, g8"],
            ["Peones", "8", "de a2 a h2", "de a7 a h7"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ra1", "Nb1", "Bc1", "Qd1", "Ke1", "Bf1", "Ng1", "Rh1"],
            ranks: [1],
            highlight: ["d1", "h1"],
          },
          alt: "Primera fila de las blancas, de a1 a h1: torre, caballo, alfil, dama, rey, alfil, caballo y torre. Están marcadas la casilla de la dama, d1, y la esquina h1, las dos blancas.",
          caption:
            "La primera fila de las blancas. Las dos comprobaciones: h1 (la esquina de la derecha) es blanca y la dama está en casilla blanca.",
        },
      ],
    },
    {
      heading: "¿Quién empieza en el ajedrez?",
      blocks: [
        {
          type: "p",
          text: "**Las blancas siempre mueven primero.** Después, los jugadores se turnan, un movimiento cada uno. En una partida entre amigos, se puede echar a suertes con una moneda o escondiendo un peón en cada mano para decidir quién lleva las blancas, y cambiar de color en la siguiente partida. En los torneos lo deciden los organizadores, que intentan que todos jueguen con blancas un número justo de veces.",
        },
        {
          type: "p",
          text: "Mover primero da una pequeña ventaja, y por eso los jugadores se alternan los colores en una serie de partidas.",
        },
      ],
    },
    {
      heading: "¿Cuántas casillas y piezas hay?",
      blocks: [
        {
          type: "ul",
          items: [
            "**64 casillas:** 8 filas de 8, con 32 claras y 32 oscuras.",
            "**32 piezas:** 16 para cada jugador, que son 1 rey, 1 dama, 2 torres, 2 alfiles, 2 caballos y 8 peones.",
            "**204 cuadrados** es la respuesta a la versión acertijo de la pregunta. Si cuentas todos los cuadrados de todos los tamaños que caben en el tablero (64 de 1×1, 49 de 2×2, y así hasta el único de 8×8), sale 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.",
          ],
        },
      ],
    },
    {
      heading: "Lista rápida para colocar el tablero",
      blocks: [
        {
          type: "ul",
          items: [
            "Casilla blanca en tu esquina derecha.",
            "Peones en la segunda fila.",
            "Torre, caballo y alfil desde cada esquina hacia dentro.",
            "La dama en su color y el rey a su lado.",
            "Rey frente a rey y dama frente a dama.",
            "Empiezan las blancas.",
          ],
        },
        {
          type: "p",
          text: "Con las piezas en su sitio, el siguiente paso es aprender [cómo se mueve cada pieza de ajedrez](/es/guias/movimientos-piezas-ajedrez/). Si solo quieres jugar, GameLake te prepara el tablero, así que puedes empezar una partida contra Hops, la tortuga, en Fácil, Medio o Difícil, o jugar contra un amigo en la misma pantalla.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se pone el tablero de ajedrez?",
      "Gíralo para que cada jugador tenga una casilla blanca en la esquina inferior derecha. La regla es \"blanca a la derecha\".",
    ],
    [
      "¿La dama va a la izquierda o a la derecha del rey?",
      "Depende de tu color. La dama siempre empieza en la casilla de su color: la dama blanca en la casilla blanca d1, a la izquierda del rey vista desde las blancas; la dama negra en la casilla negra d8, a la derecha del rey vista desde las negras.",
    ],
    [
      "¿Quién empieza en el ajedrez, las blancas o las negras?",
      "Las blancas siempre mueven primero. Lo normal es cambiar de color después de cada partida.",
    ],
    [
      "¿Cuántas casillas tiene un tablero de ajedrez?",
      "64 casillas, 32 claras y 32 oscuras. Si cuentas los cuadrados de todos los tamaños (2×2, 3×3, etc.), hay 204.",
    ],
    [
      "¿Cuántas piezas hay en el ajedrez?",
      "32 en total, 16 por jugador: 8 peones, 2 torres, 2 caballos, 2 alfiles, 1 dama y 1 rey.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
